/* ============ UC2 EVALUATION ============ */
function evalScore(id, st) {
  return avg(EV[id][st].cur.filter((v) => v > 0));
}
function points(id) {
  const a = ATS[id];
  return Math.max(0, 100 - a.late * 3 - a.abs * 15);
}
function criteria(id) {
  const e = E(id),
    sc = evalScore(id, e.s),
    pt = points(id),
    c = [sc >= 4, pt >= 90, e.ten >= 6 && !EV[id].warn];
  return { sc, pt, c, n: c.filter(Boolean).length };
}
function evalPage() {
  if (S.evView === "hist") return evalHist();
  const id = S.evSel,
    e = E(id),
    ev = EV[id],
    st = S.evStore,
    sk = ev[st],
    cr = criteria(id);
  const list = EMP.filter(
    (x) =>
      (!S.evQ || x.n.includes(S.evQ)) &&
      (S.evTab === "all" ||
        (S.evTab === "prio" && PRIO.has(x.id) && EV[x.id].st !== "done") ||
        (S.evTab === "done" && EV[x.id].st === "done") ||
        (S.evTab === "pass" && criteria(x.id).n === 3)),
  );
  const PG = pg("ev", list, 8, [S.evQ, S.evTab].join("|"), true);
  const done = EMP.filter((x) => EV[x.id].st === "done").length;
  const lowered = sk.prev ? sk.cur.map((v, i) => (v < sk.prev[i] ? i : -1)).filter((i) => i >= 0) : [];
  return (
    hdr(
      "ผู้จัดการ · เลือกพนักงาน → ให้คะแนนทักษะ → ระบบเช็กเกณฑ์ขึ้นค่าแรงอัตโนมัติ",
      "ประเมินพนักงาน",
      `<select class="inp" style="width:220px" onchange="toast('เปลี่ยนเป็น '+this.value+' (ข้อมูลตัวอย่างแสดงรอบปัจจุบัน)')"><option>รอบประเมิน: ธันวาคม 2569</option><option>พฤศจิกายน 2569 (ปิดรอบแล้ว)</option><option>ตุลาคม 2569 (ปิดรอบแล้ว)</option></select><div class="card row ac g10" style="padding:8px 14px;border-radius:12px"><span class="s13">ประเมินแล้ว</span><div style="width:110px">${bar((done / EMP.length) * 100)}</div><b>${done}/${EMP.length}</b></div>`,
    ) +
    `<div class="alert a-sky mb wrap" style="font-weight:400"><div style="min-width:220px"><b class="k s16">เกณฑ์ขึ้นค่าแรง 3 ข้อ</b><div class="s12">ผ่านครบ 3/3 → ส่งพิจารณาขึ้นค่าแรงในหน้าค่าแรงอัตโนมัติ</div></div>${[
      ["คะแนนทักษะเฉลี่ย ≥ 4.0", "จากการประเมินร้านต้นสังกัด"],
      ["แต้มเข้างาน ≥ 90", "คำนวณจากการลงเวลาอัตโนมัติ"],
      ["อายุงาน ≥ 6 เดือน", "และไม่มีใบเตือนในรอบนี้"],
    ]
      .map(
        ([t, d], i) =>
          `<div class="crit"><span class="num">${i + 1}</span><div><b class="s13">${t}</b><div class="s12 muted">${d}</div></div></div>`,
      )
      .join("")}</div>
 <div class="row g20" style="align-items:flex-start"><div class="card col g10" style="width:380px;flex:none;padding:18px"><div class="search">${ic("search", 17)}<input id="evq" class="inp" placeholder="ค้นหาชื่อพนักงาน" value="${esc(S.evQ)}" oninput="S.evQ=this.value;render()"></div>
 ${seg(
   [
     ["all", "ทั้งหมด"],
     ["prio", "ควรประเมินก่อน"],
     ["done", "ประเมินแล้ว"],
     ["pass", "ผ่าน 3/3"],
   ],
   S.evTab,
   "evTabSet",
 )}
 <span class="s12 muted">ควรประเมินก่อน = ครบกำหนดหรือมีผลต่อการขึ้นค่าแรง</span><div class="col g6" style="max-height:760px;overflow:auto">
 ${
   PG.items
     .map((x) => {
       const c = criteria(x.id),
         s = EV[x.id].st;
       return `<button class="li ${x.id === id ? "on" : ""}" onclick="set({evSel:${x.id},evStore:'${x.s}'})">${av(x.n)}<div class="f1"><b class="s13">${x.n}</b><div class="row ac g6"><span class="s12 muted">${x.p}</span>${tag(x.s)}</div></div><div class="col" style="align-items:flex-end;gap:3px">${bd(c.n === 3 ? "ok" : c.n === 2 ? "info" : "warn", "ผ่าน " + c.n + "/3")}<span class="s11 b ${s === "done" ? "gin" : PRIO.has(x.id) ? "ink" : "muted"}">${s === "done" ? "ประเมินแล้ว" : s === "draft" ? "ร่าง" : PRIO.has(x.id) ? "ควรประเมินก่อน" : "ยังไม่ประเมิน"}</span></div></button>`;
     })
     .join("") || '<p class="muted s13 center" style="padding:20px">ไม่พบพนักงาน</p>'
 }${PG.bar}</div></div>
 <div class="col f1"><div class="prof">${av(e.n, "o").replace('class="av o"', 'class="av o" style="width:60px;height:60px;font-size:24px"')}<div class="f1"><div class="k" style="font-size:24px">${e.n}</div><div class="s13" style="opacity:.9">${e.p} · ${e.t === "pt" ? "พาร์ทไทม์" : "พนักงานประจำ"} · อายุงาน ${e.ten} เดือน</div><div class="row g6 mt8">${tag(e.s)}${ATS[id].help ? `<span class="tag ${e.s === "shabu" ? "bbq" : ""}">ช่วย${e.s === "shabu" ? "ร้านปิ้งย่าง" : "ร้านชาบู"}</span>` : ""}</div></div>
 <div class="row g20">${[
   ["ผลรอบก่อน", ev.hist[0].avg],
   ["แต้มเข้างาน", cr.pt],
   ["ใบเตือน", ev.warn],
 ]
   .map(
     ([l, v]) =>
       `<div><div class="s12" style="opacity:.8">${l}</div><div class="k" style="font-size:22px;${l === "แต้มเข้างาน" ? "color:#FA4E00" : ""}">${v}</div></div>`,
   )
   .join("")}</div></div>
 ${seg(
   [
     ["score", "ให้คะแนนรอบนี้"],
     ["att", "แต้มเข้างาน"],
     ["hist", "ประวัติการประเมิน"],
   ],
   S.evView,
   "evViewSet",
 )}
 <div class="card col g0" id="skills"><div class="row jb ac wrap g10 mb12"><div><h3>คะแนนทักษะ · ${ST[st].name}</h3><span class="s13 muted">ทักษะต่างกันตามร้าน · สลับร้านเพื่อประเมินอีกร้าน · 1 = ต้องปรับปรุง 5 = ดีเยี่ยม</span></div>${storeSeg(st, "evStoreSet", false)}</div>
 ${SKN[st]
   .map(
     (
       n,
       i,
     ) => `<div class="row ac g12 divi" style="padding:12px 0"><div class="f1"><b class="s15">${n}</b><div class="s12 muted">${sk.prev ? "รอบก่อน " + sk.prev[i] : "ยังไม่เคยประเมินที่ร้านนี้"}</div></div><div class="rate">${[1, 2, 3, 4, 5].map((v) => `<button class="${sk.cur[i] === v ? "on" : ""}" onclick="rate(${i},${v})">${v}</button>`).join("")}</div></div>
 ${lowered.includes(i) ? `<div style="background:var(--rbg);border-radius:12px;padding:12px 14px;margin:8px 0"><div class="row ac g6 s13 b rin mb8">${ic("alert", 15)} ลดจากรอบก่อน ${sk.prev[i]} → ${sk.cur[i]} · ต้องระบุเหตุผล</div><input id="rs${i}" class="inp ${S.reasonErr && !ev.reason[st + i] ? "err" : ""}" placeholder="เหตุผลที่ลดคะแนน (จำเป็น)" value="${esc(ev.reason[st + i] || "")}" oninput="EV[${id}].reason['${st}${i}']=this.value"></div>` : ""}`,
   )
   .join("")}
 <div class="row jb ac mt12"><b class="s15">คะแนนทักษะเฉลี่ย · ${ST[st].name}</b><div class="row ae g6"><span class="k ink" style="font-size:30px">${evalScore(id, st) ? evalScore(id, st).toFixed(1) : "–"}</span><span class="muted">/ 5</span></div></div></div>
 <div class="card col g10" id="attcard"><div class="row jb ac"><h3>แต้มเข้างาน</h3>${bd("info", "คำนวณอัตโนมัติจากการลงเวลา")}</div><div class="row ae g8"><span class="k ink" style="font-size:42px">${cr.pt}</span><span class="muted">/ 100 แต้ม · รอบ ธ.ค. 2569</span></div>${bar(cr.pt)}
 ${[
   ["เข้างานตรงเวลา", ATS[id].on + " วัน", "0"],
   ["มาสาย", ATS[id].late + " ครั้ง", ATS[id].late ? "−" + ATS[id].late * 3 : "0"],
   ["ลาป่วย (มีคนแทน)", ATS[id].sick + " ครั้ง", "0"],
   ["ขาดงาน", ATS[id].abs + " ครั้ง", ATS[id].abs ? "−" + ATS[id].abs * 15 : "0"],
   ["ช่วยงานอีกร้าน", ATS[id].help + " กะ", "0"],
 ]
   .map(
     ([a, b, c]) =>
       `<div class="row g12 divi" style="padding:8px 0"><span class="f1">${a}</span><span class="muted">${b}</span><b class="${c.startsWith("−") ? "rin" : ""}" style="width:40px;text-align:right">${c}</b></div>`,
   )
   .join("")}</div>
 <div class="card col g10"><h3>ฟีดแบ็ก</h3><textarea class="inp" placeholder="เขียนฟีดแบ็กให้พนักงาน (พนักงานจะเห็นในโปรไฟล์)" oninput="EV[${id}].fb=this.value">${esc(ev.fb)}</textarea></div>
 <div class="card col g10" style="border:2px solid ${cr.n === 3 ? "var(--gin)" : "var(--ln2)"}"><div class="row jb ac"><h3>ผลการเช็กเกณฑ์ขึ้นค่าแรง</h3>${bd(cr.n === 3 ? "ok" : cr.n === 2 ? "info" : "warn", "ผ่าน " + cr.n + "/3")}</div>
 ${[`คะแนนทักษะเฉลี่ย (${ST[e.s].name}) ${cr.sc.toFixed(1)} ${cr.c[0] ? "≥" : "<"} 4.0`, `แต้มเข้างาน ${cr.pt} ${cr.c[1] ? "≥" : "<"} 90`, `อายุงาน ${e.ten} เดือน · ${ev.warn ? "มีใบเตือน " + ev.warn + " ใบ" : "ไม่มีใบเตือน"}`].map((t, i) => `<div class="row ac g8 ${cr.c[i] ? "gin" : "rin"}">${ic(cr.c[i] ? "check" : "x", 18)}<span style="color:var(--br)">${t}</span></div>`).join("")}
 <span class="s13 ${cr.n === 3 ? "gin" : "muted"}">${cr.n === 3 ? "เมื่อกดบันทึก ระบบจะส่งไปพิจารณาขึ้นค่าแรงในหน้าค่าแรงอัตโนมัติ" : "ยังไม่ผ่านครบ 3 ข้อ บันทึกผลได้ แต่จะไม่ส่งพิจารณาขึ้นค่าแรง"}</span></div>
 <div class="row je g10"><button class="btn bo" onclick="saveEval(true)">บันทึกร่าง</button><button class="btn bp" onclick="saveEval(false)">${ic("check", 17)} บันทึกผลประเมิน</button></div></div></div>`
  );
}
function evTabSet(v) {
  set({ evTab: v });
}
function evStoreSet(v) {
  set({ evStore: v });
}
function evViewSet(v) {
  if (v === "att") {
    S.evView = "score";
    render();
    document.getElementById("attcard").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  set({ evView: v });
}
function rate(i, v) {
  EV[S.evSel][S.evStore].cur[i] = v;
  render();
}
function saveEval(draft) {
  const id = S.evSel,
    ev = EV[id];
  if (draft) {
    ev.st = "draft";
    render();
    return M({ t: "ok", title: "บันทึกร่างแล้ว", desc: "กลับมาแก้ไขต่อได้ก่อนปิดรอบ 31 ธ.ค. 2569" });
  }
  for (const st of STORES) {
    const sk = ev[st];
    if (!sk.prev) continue;
    const miss = sk.cur.some((v, i) => v < sk.prev[i] && !(ev.reason[st + i] || "").trim());
    if (miss) {
      S.reasonErr = true;
      S.evStore = st;
      render();
      return toast("กรุณาระบุเหตุผลทุกข้อที่ลดคะแนน");
    }
  }
  if (ev[E(id).s].cur.some((v) => !v)) return toast("กรุณาให้คะแนนทักษะร้านต้นสังกัดให้ครบทุกข้อ");
  S.reasonErr = false;
  M({ t: "evalConfirm", id });
}
function evalHist() {
  const id = S.evSel,
    e = E(id),
    ev = EV[id];
  const pts = [...ev.hist]
    .reverse()
    .concat(ev.st === "done" ? [{ m: "ธ.ค. 2569", avg: evalScore(id, e.s).toFixed(1) }] : []);
  return (
    hdr(
      "ประเมินพนักงาน / ประวัติการประเมิน",
      "ประวัติการประเมิน · " + e.n,
      `<button class="btn bo" onclick="set({evView:'score'})">${ic("chevL", 16)} กลับไปหน้าประเมิน</button>`,
    ) +
    seg(
      [
        ["score", "ให้คะแนนรอบนี้"],
        ["att", "แต้มเข้างาน"],
        ["hist", "ประวัติการประเมิน"],
      ],
      "hist",
      "evViewSet",
    ) +
    `<div class="grid2 mt12"><div class="card"><h3 class="mb12">คะแนนทักษะเฉลี่ยย้อนหลัง</h3>${bars(
      pts.map((p, i) => ({ l: p.m, v: +p.avg, c: i === pts.length - 1 ? "var(--or)" : "var(--br)" })),
      { max: 5, unit: "" },
    )}</div>
 <div class="card tbl"><table><tr><th>รอบ</th><th>ร้าน</th><th>คะแนน</th><th>แต้มเข้างาน</th><th>ผล</th></tr>${pts
   .slice()
   .reverse()
   .map(
     (p, i) =>
       `<tr><td class="b">${p.m}</td><td>${tag(e.s)}</td><td>${p.avg}</td><td>${points(id) - i * 2}</td><td>${+p.avg >= 4 ? bd("ok", "ผ่านเกณฑ์ทักษะ") : bd("mu", "ยังไม่ผ่าน")}</td></tr>`,
   )
   .join("")}</table></div></div>`
  );
}
