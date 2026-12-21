/* ============ UC3 SCHEDULING ============ */
function suggest(s, p, exclude = [], any = false) {
  const b = busy();
  return EMP.filter((e) => !b.has(e.id) && !exclude.includes(e.id) && !isLeave(e.id) && e.id !== 2 && e.id !== 16 && (any || (e.sk[p] || 0) > 0)).sort(
    (a, b2) => (b2.sk[p] || 0) - (a.sk[p] || 0) || (a.s === s ? -1 : 1),
  );
}
const skB = (v) => (v >= 3 ? bd("ok", ic("check", 12) + " ทักษะถึงเกณฑ์") : `<span class="badge b-warn">${ic("alert", 12)} ต่ำกว่าเกณฑ์</span>`);
function sched() {
  const s = S.schedStore,
    tab = S.schedTab;
  const ev = openEvents(s);
  const tabs = `<div class="seg"><button class="${tab === "alloc" ? "on" : ""}" onclick="set({schedTab:'alloc'})">${ic("users", 16)} จัดสรรพนักงาน <span class="n">${shortCount(s)}</span></button><button class="${tab === "adjust" ? "on" : ""}" onclick="set({schedTab:'adjust'})">${ic("swap", 16)} ปรับเปลี่ยนหน้างาน <span class="n">${ev}</span></button></div>`;
  return (
    hdr(
      "ผู้จัดการ · จัดสรรตำแหน่งงานรายวัน",
      "จัดตาราง & ตำแหน่ง · " + ST[s].name,
      storeSeg(s, "schedStoreSet", false) +
        `<div class="row ac g6"><button class="btn bo" style="padding:10px" onclick="toast('ตัวอย่างนี้แสดงเฉพาะวันที่ ${DATE}')">${ic("chevL", 16)}</button><button class="btn bo" onclick="M({t:'date'})">${ic("cal", 17)} ${DATE}</button><button class="btn bo" style="padding:10px" onclick="toast('ตัวอย่างนี้แสดงเฉพาะวันที่ ${DATE}')">${ic("chevR", 16)}</button></div>`,
    ) +
    `<div class="row jb ac mb wrap g10">${tabs}<span class="s13 muted">${ic("info", 14)} การบันทึกจะอัปเดตตารางของวันนั้นทันที และแจ้งพนักงานที่เกี่ยวข้อง</span></div>` +
    (tab === "alloc" ? alloc(s) : adjust(s))
  );
}
function schedStoreSet(v) {
  set({ schedStore: v });
}
function alloc(s) {
  const sh = Object.keys(SCH[s]).filter((p) => eff(s, p).length < SCH[s][p].need);
  return (
    (sh.length
      ? `<div class="alert a-red mb">${ic("alert", 20)}<span class="f1">ยังขาดคน ${sh.length} ตำแหน่ง: ${sh.map((p) => `${p} ขาด ${SCH[s][p].need - eff(s, p).length}`).join(" · ")}</span><button class="btn bp sm" onclick="M({t:'pos',s:'${s}',p:'${sh[0]}'})">จัดคนตอนนี้</button></div>`
      : `<div class="alert a-ok mb">${ic("check", 20)} จัดคนครบทุกตำแหน่งแล้ว</div>`) +
    `<div class="grid3 mb">${Object.keys(SCH[s])
      .map((p) => {
        const x = SCH[s][p],
          f = eff(s, p).length,
          ok = f >= x.need;
        return `<button class="pcard ${ok ? "" : "short"}" onclick="M({t:'pos',s:'${s}',p:'${p}'})"><div class="row jb ac"><span class="k" style="font-size:20px">${p}</span>${ok ? bd("ok", "ครบ") : `<span class="badge b-or">ขาด ${x.need - f}</span>`}</div><span class="s13 muted">${shiftOf(x.time) === "เช้า" ? "กะเช้า" : "กะเย็น"} ${x.time} · จัดแล้ว ${f}/${x.need}</span>${bar((f / x.need) * 100, ok ? "var(--gin)" : "")}
 <div class="row g6 wrap">${x.a.map((id) => `<span class="badge ${isLeave(id) ? "b-warn" : "b-mu"}">${E(id).n.split(" ")[0]}${isLeave(id) ? " (ลา)" : ""}${E(id).s !== s ? " · อีกร้าน" : ""}</span>`).join("") || '<span class="s12 muted">ยังไม่มีคน</span>'}</div><span class="link s13">จัดการตำแหน่ง ${ic("arrow", 14)}</span></button>`;
      })
      .join("")}</div>
 <div class="row je g10"><button class="btn bo" onclick="M({t:'ok',title:'บันทึกร่างแล้ว',desc:'ตารางร้าน'+ST['${s}'].name+'ยังไม่ส่งแจ้งพนักงาน'})">บันทึกร่าง</button><button class="btn bp" onclick="M({t:'ok',title:'อัปเดตตาราง${ST[s].name}แล้ว',desc:'ตารางวันที่ ${DATE} มีผลทันที และส่งแจ้งเตือนให้พนักงานแล้ว'})">${ic("check", 17)} บันทึกตารางวันนี้</button></div>`
  );
}
function adjBoard(s) {
  const evs = EVENTS.filter((e) => e.s === s);
  const FI = fixItems(s);
  const P = [...FI.map((x) => x.p), ...Object.keys(SCH[s]).filter((p) => !FI.some((x) => x.p === p))];
  const sel = S.adjSel && S.adjSel.s === s ? S.adjSel : null;
  const fn = (i) => E(i).n.split(" ")[0];
  const shortP = P.filter((p) => eff(s, p).length < SCH[s][p].need);
  const undoN = (S.adjUndo || []).filter((u) => u.s === s).length;
  const surplus = (p) => {
    const out = [];
    P.forEach((q) => {
      if (q === p) return;
      const x = SCH[s][q];
      if (eff(s, q).length > x.need) x.a.filter((i) => !isLeave(i)).forEach((i) => out.push({ i, q, k: E(i).sk[p] || 0 }));
    });
    return out.filter((o) => o.k >= 3).sort((a, b) => b.k - a.k)[0];
  };
  const card = (p) => {
    const x = SCH[s][p],
      f = eff(s, p).length,
      short = f < x.need,
      over = f > x.need,
      isSrc = sel && sel.p === p,
      isT = sel && !isSrc,
      k = sel ? E(sel.i).sk[p] || 0 : 0;
    const sug = !sel && short ? surplus(p) : null;
    return `<div class="adjc ${short ? "short" : ""} ${isT ? "tgt" : ""} ${isSrc ? "src" : ""}" ondragover="event.preventDefault();this.classList.add('dov')" ondragleave="this.classList.remove('dov')" ondrop="adjDrop(event,'${s}','${p}')" ${isT ? `onclick="adjMoveTo('${s}',${sel.i},'${p}')"` : ""}>
  <div class="row jb ac"><b>${short && FI[0].p === p ? '<span class="badge b-or" style="margin-right:6px">ทำก่อน</span>' : ""}${p}</b><span class="badge ${short ? "b-red" : over ? "b-info" : "b-ok"}">${f}/${x.need}${short ? " · ขาด " + (x.need - f) : over ? " · เกิน " + (f - x.need) : ""}</span></div>
  <div class="s12 muted" style="margin:2px 0 8px">${x.time.replace("–", "–")}</div>
  <div class="row wrap g6">${
    x.a
      .map((i) => {
        const lv = isLeave(i);
        return `<span class="pchip ${sel && sel.i === i ? "on" : ""} ${lv ? "lv" : ""}" data-i="${i}" draggable="${!lv}" ondragstart="adjDrag(event,${i})" onclick="event.stopPropagation();adjChip('${s}',${i},'${p}')" title="${E(i).n} · ทักษะ${p} ${E(i).sk[p] || 0}">${fn(i)}<i>${lv ? "ลา" : E(i).sk[p] || 0}</i></span>`;
      })
      .join("") || '<span class="s12 muted">— ว่าง —</span>'
  }</div>
  ${isT ? `<div class="adjgo ${k >= 3 ? "ok" : "low"}">${ic("move", 14)} ย้ายมาที่นี่<span style="margin-left:auto">ทักษะ ${k}${k < 3 ? " · ต่ำ" : ""}</span></div>` : ""}
  ${sug ? `<button class="adjsug" onclick="adjMoveTo('${s}',${sug.i},'${p}')">${ic("plus", 13)} ดึง <b>${fn(sug.i)}</b> จาก${sug.q} (ทักษะ ${sug.k})</button>` : ""}${short && !sel ? `<button class="btn bp sm mt8" style="width:100%" onclick="event.stopPropagation();M({t:'fixpos',s:'${s}',p:'${p}'})">${ic("search", 14)} หาคนเข้า${p} (ขาด ${x.need - f})</button>` : ""}</div>`;
  };
  return `<div class="row g20" style="align-items:flex-start"><div class="col f1" style="min-width:0">
 <div class="card"><div class="row ac g10 mb12"><span class="icn r" style="margin:0;width:40px;height:40px">${ic("alert", 20)}</span><div><h3>ลา / ขาดงานกะทันหัน · หาคนแทน</h3><span class="s13 muted">แนะนำคนในกะเดียวกันที่ย้ายมาได้ และคนที่สะดวกมาทำวันนี้</span></div></div>
 ${evs.map((ev) => `<div class="row ac g12 divi" style="padding:12px 0">${av(E(ev.emp).n)}<div class="f1"><b>${E(ev.emp).n}</b> · ${ev.p}<div class="s12 muted">${ev.kind} · ${ev.note}</div></div>${ev.done ? `<div class="col" style="align-items:flex-end;gap:4px">${bd("ok", "จัดคนแทนแล้ว")}<span class="s12">แทนโดย <b>${E(ev.sub).n}</b></span></div>` : `<button class="btn bp sm" onclick="M({t:'fixpos',s:'${s}',p:'${ev.p}'})">เลือกคนแทน</button>`}</div>`).join("") || '<p class="muted">ไม่มีรายการลา/ขาดวันนี้</p>'}</div>
 <div class="card"><div class="row jb ac wrap g10 mb12"><div class="row ac g10"><span class="icn" style="margin:0;width:40px;height:40px">${ic("swap", 20)}</span><div><h3>ย้าย / สลับตำแหน่ง</h3><span class="s13 muted">${FI.length ? "ตำแหน่งที่ขาดอยู่บนสุด เรียงตามกะที่เริ่มก่อน" : "ทุกตำแหน่งครบแล้ว"}</span></div></div>
  <button class="btn bo sm" ${undoN ? "" : "disabled"} onclick="adjUndo('${s}')">${ic("undo", 14)} ย้อนกลับ${undoN ? " (" + undoN + ")" : ""}</button></div>
  <div class="adjhelp ${sel ? "on" : ""}">${sel ? `${ic("check", 16)} เลือก <b>${E(sel.i).n}</b> (${sel.p}) แล้ว — แตะ<b>ตำแหน่งปลายทาง</b>เพื่อย้าย หรือแตะ<b>ชื่อคนอื่น</b>เพื่อสลับกัน <button class="link s13" style="margin-left:auto" onclick="S.adjSel=null;render()">ยกเลิก</button>` : `${ic("info", 16)} <span><b>1.</b> แตะชื่อพนักงาน &nbsp; <b>2.</b> แตะตำแหน่งที่จะย้ายไป หรือแตะชื่ออีกคนเพื่อสลับ &nbsp;·&nbsp; ลากชื่อไปวางก็ได้ &nbsp;·&nbsp; ตัวเลขข้างชื่อ = ทักษะในตำแหน่งนั้น</span>`}</div>
  <div class="adjgrid">${P.map(card).join("")}</div></div>
 <div class="row je g10"><button class="btn bp" onclick="M({t:'ok',title:'อัปเดตตาราง${ST[s].name}แล้ว',desc:'การปรับเปลี่ยนหน้างานมีผลทันที และแจ้งพนักงานที่เกี่ยวข้องแล้ว'})">${ic("check", 17)} บันทึกการปรับเปลี่ยน</button></div></div>
 <div class="card" style="width:300px;flex:none"><h3 class="mb12">ประวัติการปรับวันนี้</h3>${
   LOG.filter((l) => l.s === s)
     .slice()
     .reverse()
     .map((l) => `<div class="s13 divi" style="padding:8px 0">${l.t}<div class="muted s12">${l.at}</div></div>`)
     .join("") || '<p class="s13 muted">ยังไม่มีการปรับเปลี่ยน</p>'
 }</div></div>`;
}
const stMin = (t) => {
  const [h, m] = t.split("–")[0].split(":").map(Number);
  return h * 60 + m;
};
function fixItems(s) {
  return Object.keys(SCH[s])
    .filter((p) => eff(s, p).length < SCH[s][p].need)
    .map((p) => {
      const x = SCH[s][p];
      return { p, x, miss: x.need - eff(s, p).length, evs: EVENTS.filter((e) => e.s === s && e.p === p && !e.done), u: stMin(x.time) - NOWM };
    })
    .sort((a, b) => a.u - b.u || b.miss - a.miss);
}
function fixCands(s, p) {
  const sh = shiftOf(SCH[s][p].time);
  const inS = [];
  Object.keys(SCH[s]).forEach((q) => {
    if (q === p || shiftOf(SCH[s][q].time) !== sh) return;
    const ef = eff(s, q);
    const spare = ef.length > SCH[s][q].need;
    ef.forEach((i) => {
      const k = E(i).sk[p] || 0;
      if (k > 0) inS.push({ i, q, k, spare });
    });
  });
  inS.sort((a, b) => b.spare - a.spare || (b.k >= 3) - (a.k >= 3) || b.k - a.k);
  const out = suggest(s, p)
    .filter((e) => avOn(e.id, DATE))
    .map((e) => ({ i: e.id, k: e.sk[p] || 0, other: e.s !== s }));
  return { inS, out };
}
function adjust(s) {
  const FI = fixItems(s);
  return (
    (FI.length
      ? `<div class="alert a-alarm mb">${ic("alert", 20)}<span class="f1"><b>ต้องจัดการ ${FI.length} ตำแหน่ง</b> <span class="s13" style="font-weight:400">· กดเพื่อหาคนเข้าได้ทันที (แนะนำคนในกะเดียวกันและคนที่สะดวกมาทำ)</span><div class="row g6 wrap mt8">${FI.map((it, n) => `<button class="btn ${n ? "bo" : "bp"} sm" onclick="M({t:'fixpos',s:'${s}',p:'${it.p}'})">${n + 1}. ${it.p} · ขาด ${it.miss}${it.evs.length ? " (" + it.evs.map((e) => E(e.emp).n.split(" ")[0] + " " + e.kind.replace("กะทันหัน", "")).join(", ") + ")" : ""}</button>`).join("")}</div></span></div>`
      : `<div class="alert a-ok mb">${ic("check", 20)} ทุกตำแหน่งของ${ST[s].name}ครบแล้ว · ไม่มีเรื่องด่วน</div>`) + adjBoard(s)
  );
}
function fixDo(s, p, i, mode) {
  const from = posOf(i);
  adjSnap(s);
  if (from) SCH[from.s][from.p].a = SCH[from.s][from.p].a.filter((x) => x !== i);
  const ev = EVENTS.find((e) => e.s === s && e.p === p && !e.done);
  const A = SCH[s][p].a;
  if (ev && A.includes(ev.emp)) {
    A[A.indexOf(ev.emp)] = i;
    ev.done = true;
    ev.sub = i;
  } else A.push(i);
  ATT[i] = ATT[i] || { st: "none" };
  const k = E(i).sk[p] || 0,
    nm = E(i).n.split(" ")[0];
  LOG.push({
    s,
    t: mode === "move" ? `ย้าย ${nm} ${from.p} → ${p}` : `เรียก ${nm} มาเข้า ${p}${ev ? " (แทน " + E(ev.emp).n.split(" ")[0] + ")" : ""}`,
    at: now(),
  });
  const left = SCH[s][p].need - eff(s, p).length;
  render();
  toast(
    (left <= 0 ? `${p} ครบแล้ว` : `${mode === "move" ? "ย้าย" : "เรียก"} ${nm} แล้ว · ${p} ยังขาด ${left}`) +
      (k < 3 ? " · ทักษะต่ำกว่าเกณฑ์" : "") +
      (mode === "call" ? " · ส่งแจ้งเตือนแล้ว" : ""),
    { undo: `adjUndo('${s}')` },
  );
}
function adjSnap(s) {
  S.adjUndo = S.adjUndo || [];
  const a = {};
  for (const p in SCH[s]) a[p] = [...SCH[s][p].a];
  const o = {};
  STORES.filter((x) => x !== s).forEach((x) => {
    o[x] = {};
    for (const p in SCH[x]) o[x][p] = [...SCH[x][p].a];
  });
  S.adjUndo.push({ s, a, o, ev: EVENTS.map((e) => [e.done, e.sub]), log: LOG.length });
}
function adjUndo(s) {
  const L = S.adjUndo || [];
  let k = -1;
  for (let j = L.length - 1; j >= 0; j--)
    if (L[j].s === s) {
      k = j;
      break;
    }
  if (k < 0) return;
  const u = L.splice(k, 1)[0];
  for (const p in u.a) SCH[s][p].a = u.a[p];
  if (u.o) for (const x in u.o) for (const p in u.o[x]) SCH[x][p].a = u.o[x][p];
  if (u.ev)
    EVENTS.forEach((e, j) => {
      [e.done, e.sub] = u.ev[j];
    });
  LOG.length = u.log;
  S.adjSel = null;
  render();
  toast("ย้อนกลับแล้ว");
}
function adjChip(s, i, p) {
  if (isLeave(i)) return toast(E(i).n.split(" ")[0] + ' ลา/ขาดวันนี้ · ใช้ "เลือกคนแทน" ด้านบน');
  const sel = S.adjSel && S.adjSel.s === s ? S.adjSel : null;
  if (!sel || sel.i === i || sel.p === p) {
    S.adjSel = sel && sel.i === i ? null : { s, i, p };
    return render();
  }
  adjSwap(s, sel.i, i);
}
function adjMoveTo(s, i, to) {
  const from = posOf(i).p;
  if (from === to) return;
  const k = E(i).sk[to] || 0;
  adjSnap(s);
  SCH[s][from].a = SCH[s][from].a.filter((x) => x !== i);
  SCH[s][to].a.push(i);
  LOG.push({ s, t: `ย้าย ${E(i).n.split(" ")[0]} ${from} → ${to}`, at: now() });
  S.adjSel = null;
  render();
  toast(k < 3 ? `ย้ายแล้ว · ทักษะ${to}ต่ำกว่าเกณฑ์ (${k})` : `ย้าย ${E(i).n.split(" ")[0]} ไป${to}แล้ว`, { undo: `adjUndo('${s}')` });
}
function adjSwap(s, a, b) {
  const pa = posOf(a).p,
    pb = posOf(b).p;
  if (pa === pb) {
    S.adjSel = null;
    return render();
  }
  adjSnap(s);
  const A = SCH[s][pa].a,
    B = SCH[s][pb].a;
  A[A.indexOf(a)] = b;
  B[B.indexOf(b)] = a;
  LOG.push({ s, t: `สลับ ${E(a).n.split(" ")[0]} (${pa}) ↔ ${E(b).n.split(" ")[0]} (${pb})`, at: now() });
  S.adjSel = null;
  render();
  const low = (E(a).sk[pb] || 0) < 3 || (E(b).sk[pa] || 0) < 3;
  toast(low ? "สลับแล้ว · มีคนทักษะต่ำกว่าเกณฑ์" : "สลับตำแหน่งแล้ว", { undo: `adjUndo('${s}')` });
}
function adjDrag(e, i) {
  e.dataTransfer.setData("text/plain", String(i));
  e.dataTransfer.effectAllowed = "move";
}
function adjDrop(e, s, p) {
  e.preventDefault();
  const i = +e.dataTransfer.getData("text/plain");
  if (!i) return;
  const t = e.target.closest("[data-i]");
  if (t && +t.dataset.i !== i && !isLeave(+t.dataset.i)) adjSwap(s, i, +t.dataset.i);
  else adjMoveTo(s, i, p);
}
function lvSubOk(id) {
  const L = LEAVES.find((x) => x.id === id);
  L.sub = S.modal.pick;
  L.st = "ack";
  render();
  M({ t: "ok", title: "จัดคนแทนแล้ว", desc: "แจ้งพนักงานทั้งสองคนแล้ว และบันทึกว่ารับทราบการลา" });
}
function doSwap(s) {
  const a = +val("sw1"),
    b = +val("sw2");
  if (a === b) return toast("เลือกคนละคนกัน");
  const pa = posOf(a),
    pb = posOf(b);
  if (pa.p === pb.p) return toast("ทั้งสองคนอยู่ตำแหน่งเดียวกันแล้ว");
  const A = SCH[s][pa.p].a,
    B = SCH[s][pb.p].a;
  A[A.indexOf(a)] = b;
  B[B.indexOf(b)] = a;
  LOG.push({ s, t: `สลับ ${E(a).n.split(" ")[0]} (${pa.p}) ↔ ${E(b).n.split(" ")[0]} (${pb.p})`, at: now() });
  render();
  toast("สลับตำแหน่งแล้ว");
}
function doMove(s) {
  const a = +val("mv1"),
    to = val("mv2");
  const pa = posOf(a);
  if (pa.p === to) return toast("อยู่ตำแหน่งนี้อยู่แล้ว");
  if ((E(a).sk[to] || 0) < 3 && !confirm(E(a).n + " ทักษะตำแหน่ง " + to + " ต่ำกว่าเกณฑ์ ต้องการย้ายต่อหรือไม่?")) return;
  SCH[s][pa.p].a = SCH[s][pa.p].a.filter((i) => i !== a);
  SCH[s][to].a.push(a);
  LOG.push({ s, t: `ย้าย ${E(a).n.split(" ")[0]} ${pa.p} → ${to}`, at: now() });
  render();
  toast("ย้ายตำแหน่งแล้ว");
}
