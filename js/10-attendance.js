/* ============ UC5 MANAGER ATTENDANCE ============ */
const photo = (id) =>
  id === ME && S.photo
    ? `<div class="thumb"><img src="${S.photo}"></div>`
    : `<div class="thumb"><div class="fake"><div class="hd"></div><div class="bd"></div></div></div>`;
function att() {
  const st = S.store,
    stores = st === "all" ? STORES : [st];
  const rows = [];
  stores.forEach((s) =>
    Object.keys(SCH[s]).forEach((p) => SCH[s][p].a.forEach((id) => rows.push({ id, s, p, time: SCH[s][p].time, a: ATT[id] || { st: "none" } }))),
  );
  const c = (k) => rows.filter((r) => r.a.st === k).length;
  const allPos = [...new Set(rows.map((r) => r.p))];
  const grp = (st) => (st === "leave" || st === "absent" ? "off" : st);
  const need = (r) => (r.a.st === "late" && !r.a.ok) || r.a.st === "none" || r.a.st === "absent" || !!MISS[r.id];
  const list = rows.filter(
    (r) =>
      (!S.attQ || E(r.id).n.includes(S.attQ) || r.p.includes(S.attQ)) &&
      (S.attSt === "all" || grp(r.a.st) === S.attSt) &&
      (S.attPos === "all" || r.p === S.attPos) &&
      (S.attSh === "all" || shiftOf(r.time) === S.attSh) &&
      (!S.attNeed || need(r)),
  );
  const pri = (r) => (r.a.st === "none" ? 0 : r.a.st === "late" && !r.a.ok ? 1 : r.a.st === "absent" ? 2 : 3);
  list.sort((a, b) => pri(a) - pri(b));
  const stM = (t) => {
    const [h, m] = t.split("–")[0].split(":").map(Number);
    return h * 60 + m;
  };
  const noneR = rows.filter((r) => r.a.st === "none");
  const until = (r) => stM(r.time) - NOWM;
  const PG = pg("att", list, 10, [st, S.attQ, S.attSt, S.attPos, S.attSh, S.attNeed].join("|"));
  const kp = (l, v, k, f) =>
    `<button class="card kpi ${f === "none" && v ? "alarm" : ""}" style="text-align:left;${S.attSt === f ? "outline:2px solid var(--or);outline-offset:-2px" : ""}" onclick="attSet('attSt','${S.attSt === f ? "all" : f}')"><span class="muted b">${l}</span><div class="v ${k}">${v} คน</div><span class="s12 ${f === "none" && v ? "rin b" : "muted"}">${S.attSt === f ? "กำลังกรอง · กดอีกครั้งเพื่อล้าง" : f === "none" && v ? "ต้องตรวจสอบ · กดเพื่อดูรายชื่อ" : "กดเพื่อกรอง"}</span></button>`;
  const filt = `<div style="padding:18px 20px" class="col g12"><div class="row jb ac wrap g10"><h3>รายการเข้า-ออกงาน <span class="badge b-mu" style="vertical-align:middle">${list.length} คน</span></h3>${S.attQ || S.attSt !== "all" || S.attPos !== "all" || S.attSh !== "all" || S.attNeed ? `<button class="link s13" onclick="attClear()">${ic("x", 14)} ล้างตัวกรอง</button>` : ""}</div>
 <div class="row g10 wrap ac"><div class="search f1" style="min-width:220px">${ic("search", 17)}<input id="attq" class="inp" placeholder="ค้นหาชื่อพนักงานหรือตำแหน่ง" value="${esc(S.attQ)}" oninput="S.attQ=this.value;render()"></div>
 <select class="inp" style="width:170px" onchange="attSet('attPos',this.value)"><option value="all">ทุกตำแหน่ง</option>${allPos.map((p) => `<option ${S.attPos === p ? "selected" : ""}>${p}</option>`).join("")}</select>
 <select class="inp" style="width:130px" onchange="attSet('attSh',this.value)">${[
   ["all", "ทุกกะ"],
   ["เช้า", "กะเช้า"],
   ["เย็น", "กะเย็น"],
 ]
   .map(([v, l]) => `<option value="${v}" ${S.attSh === v ? "selected" : ""}>${l}</option>`)
   .join("")}</select>
 <select class="inp" style="width:170px" onchange="attSet('attSt',this.value)">${[
   ["all", "ทุกสถานะ"],
   ["ok", "มาแล้ว · ตรงเวลา"],
   ["late", "มาสาย"],
   ["none", "ยังไม่เข้างาน"],
   ["off", "ลา / ขาด"],
 ]
   .map(([v, l]) => `<option value="${v}" ${S.attSt === v ? "selected" : ""}>${l}</option>`)
   .join("")}</select>
 <label class="chk s13"><input type="checkbox" ${S.attNeed ? "checked" : ""} onchange="attSet('attNeed',this.checked)"> เฉพาะที่ต้องตรวจ / ติดตาม</label></div></div>`;
  return (
    hdr(
      "ผู้จัดการ · ตรวจสอบรูปถ่ายและเวลาเข้า-ออกงาน (UC5)",
      "ตรวจสอบการเข้างาน",
      storeSeg(st, "attStore") +
        `<button class="btn bo" onclick="S.remDraft=[...REM];M({t:'remset'})">${ic("bell", 16)} เตือนอัตโนมัติ ${remTxt()}</button><button class="btn bo" onclick="M({t:'date'})">${ic("cal", 17)} ${DATE}</button>`,
    ) +
    (noneR.length
      ? `<div class="alert a-alarm mb">${ic("alert", 22)}<span class="f1"><b style="font-size:16px">ยังไม่เข้างาน ${noneR.length} คน · ต้องตรวจสอบก่อน</b><div class="s13" style="font-weight:400">${(() => {
          const late = noneR.filter((r) => until(r) <= 0).length,
            soon = noneR.filter((r) => until(r) > 0);
          return (
            (late ? `<b>เลยเวลาเข้ากะแล้ว ${late} คน</b> · ` : "") + (soon.length ? `อีก ${Math.min(...soon.map(until))} นาทีถึงเวลาเข้ากะ ${soon.length} คน` : "")
          );
        })()} · ${noneR
          .slice(0, 4)
          .map((r) => E(r.id).n.split(" ")[0])
          .join(
            ", ",
          )}${noneR.length > 4 ? " ฯลฯ" : ""}<div class="s12" style="margin-top:2px">${ic("bell", 12)} ระบบเตือนอัตโนมัติให้แล้ว (${remTxt()} ก่อนเข้ากะ) · ไม่ต้องกดเตือนเอง</div></div></span><button class="btn bp sm" onclick="attSet('attSt','none')">ดูรายชื่อ</button></div>`
      : "") +
    `<div class="grid4 mb">${kp("มาแล้ว · ตรงเวลา", c("ok"), "gin", "ok")}${kp("มาสาย", c("late"), "ink", "late")}${kp("ยังไม่เข้างาน", c("none"), "", "none")}${kp("ลา / ขาด", c("leave") + c("absent"), "rin", "off")}</div>${(() => {
      const L = riskList().filter((e) => stores.includes(e.s));
      return L.length
        ? `<div class="alert mb" style="background:var(--rbg);color:var(--rin)">${ic("alert", 20)}<span class="f1"><b>พนักงานเกินกฎของร้าน ${L.length} คน</b> · ${L.map((e) => `<button class="link" style="color:inherit;text-decoration:underline" onclick="M({t:'rulecase',id:${e.id}})">${e.n}</button> (${RLB[riskOf(e.id)][1]})`).join(", ")}</span><button class="btn bo sm" onclick="M({t:'rules'})">กฎของร้าน</button></div>`
        : "";
    })()}
 <div class="card tbl">${filt}<table><tr><th>พนักงาน</th><th>ร้าน · ตำแหน่ง</th><th>กะ</th><th>รูปเข้างาน</th><th>เวลาเข้า</th><th>เวลาออก</th><th>สถานะ</th><th></th></tr>
 ${
   PG.items
     .map(
       (
         r,
       ) => `<tr class="${r.a.st === "none" ? "nrow" : r.a.st === "late" && !r.a.ok ? "hl" : ""}"><td><div class="row ac g8">${av(E(r.id).n)}<b>${E(r.id).n}</b>${riskBd(r.id)}</div></td><td><div class="row ac g6">${tag(r.s)}<span class="s13">${r.p}</span></div></td><td class="s13">${r.time}</td><td>${["ok", "late"].includes(r.a.st) ? `<button onclick="M({t:'photo',id:${r.id}})" title="ดูรูป">${photo(r.id)}</button>` : '<span class="muted">—</span>'}</td><td class="b">${r.a.in || "—"}</td><td>${r.a.out || "—"}</td><td>${r.a.st === "none" ? bd("red", "ยังไม่เข้างาน") + `<div class="s12 rin b" style="margin-top:4px">${until(r) <= 0 ? "เลยเวลาเข้า " + -until(r) + " นาที" : "อีก " + until(r) + " นาทีเข้ากะ"}</div>` : bd(...STL[r.a.st])}${r.a.min ? ` <span class="s12 rin">${r.a.min} นาที</span>` : ""}${r.a.ok ? " " + bd("info", "ตรวจแล้ว") : ""}</td>
 <td><div class="row g6 je">${["ok", "late"].includes(r.a.st) ? `<button class="btn bo sm" onclick="M({t:'edittime',id:${r.id}})">${ic("edit", 14)} แก้เวลา</button>` : ""}${r.a.st === "late" && !r.a.ok ? `<button class="btn bs sm" onclick="ATT[${r.id}].ok=true;render();toast('ยืนยันการมาสายแล้ว',{undo:'ATT[${r.id}].ok=false;render()'})">ยืนยัน</button>` : ""}${r.a.st === "none" ? `<span class="s12 muted row ac g6" title="ระบบเตือนอัตโนมัติ ${remTxt()} ก่อนเข้ากะ" style="white-space:nowrap">${ic("bell", 13)} เตือนอัตโนมัติแล้ว ${REM.filter((x) => until(r) <= x).length}/${REM.length}</span>` : ""}</div></td></tr>`,
     )
     .join("") || `<tr><td colspan="8" class="center muted" style="padding:30px">ไม่พบรายการตามตัวกรอง</td></tr>`
 }</table>${PG.bar}</div>`
  );
}
function attSet(k, v) {
  S[k] = v;
  render();
}
function attClear() {
  Object.assign(S, { attQ: "", attSt: "all", attPos: "all", attSh: "all", attNeed: false });
  render();
}
function attStore(v) {
  set({ store: v });
}
