/* ============ EMPLOYEE ============ */
const myShift = { s: "shabu", p: "เสิร์ฟ", time: "16:00–22:00", lead: "ปวีณา ทองดี" };
function home() {
  const a = ATT[ME],
    inn = ["ok", "late"].includes(a.st);
  const mine = LEAVES.filter((l) => l.emp === ME);
  return (
    hdr(DATE, "สวัสดี ธนพล 👋") +
    `${ruleRisk(ME)
      .map(
        (x) =>
          `<div class="alert mb rk-${x.lv}">${ic("alert", 20)}<div class="f1"><b>${x.lv === "fire" ? "เสี่ยงโดนเลิกจ้าง" : x.lv === "ded" ? "เสี่ยงโดนหักเงิน" : "ระวัง · ใกล้เกินกฎของร้าน"}</b><div class="s13">${x.msg}</div></div><button class="btn bo sm" onclick="M({t:'rules'})">ดูกฎของร้าน</button></div>`,
      )
      .join(
        "",
      )}<div class="row g20 mb" style="align-items:stretch"><div class="prof f1" style="padding:26px;flex-direction:column;align-items:flex-start;gap:10px"><div class="row ac g8"><span style="opacity:.85">กะของวันนี้</span>${tag("shabu")}</div><div class="k" style="font-size:34px">กะเย็น ${myShift.time}</div><span style="opacity:.9">ตำแหน่ง: ${myShift.p} · หัวหน้ากะ: ${myShift.lead}</span>
 ${
   !inn
     ? `<div class="remstrip">${ic("bell", 15)}<span>เตือนอัตโนมัติก่อนเข้ากะ</span>${myRem()
         .map((x) => `<span class="rchip ${x.sent ? "on" : ""}">${x.m} นาที · ${x.at}${x.sent ? " ✓" : ""}</span>`)
         .join("")}</div>`
     : ""
 }<div class="row ac g12 mt8 wrap">${!inn ? `<button class="btn bp" style="padding:13px 22px" onclick="go('clock',{camStep:'off',camMode:'in'})">${ic("camera", 18)} บันทึกเข้างาน</button><span style="opacity:.85">ต้องถ่ายรูปยืนยันตัวตนก่อนบันทึกเวลา</span>` : S.clockOut ? `<span class="badge b-ok">เข้า ${a.in} · ออก ${S.clockOut}</span><span style="opacity:.85">จบกะวันนี้แล้ว ขอบคุณที่ตั้งใจทำงาน</span>` : `<span class="badge ${a.st === "ok" ? "b-ok" : "b-warn"}">${ic("check", 13)} เข้างานแล้ว ${a.in} · ${a.st === "ok" ? "ตรงเวลา" : "มาสาย " + a.min + " นาที"}</span><button class="btn bout" style="padding:13px 22px" onclick="go('clock',{camStep:'off',camMode:'out'})">${ic("logout", 17)} บันทึกออกงาน</button>`}</div></div>
 <div class="card col g10" style="width:360px;flex:none"><h3>สรุปเดือนนี้</h3>${[
   ["ตรงเวลา", "20 วัน", "gin"],
   ["มาสาย", ATS[ME].late + " / " + RULES.late.lim + " ครั้ง", "ink"],
   ["เวลาทำงานเดือนนี้", "128 ชม. 40 นาที", ""],
   ["แต้มเข้างาน", points(ME) + " / 100", ""],
 ]
   .map(([l, v, c]) => `<div class="row jb divi" style="padding:8px 0"><span class="muted">${l}</span><b class="${c}">${v}</b></div>`)
   .join("")}<button class="link s13" onclick="go('clock',{camStep:'off'});S.page='clockhist';render()">ดูประวัติการลงเวลา ${ic("arrow", 14)}</button></div></div>
 <div class="row g20" style="align-items:flex-start"><div class="card f1"><div class="row jb ac mb12"><h3>ตารางสัปดาห์นี้</h3><button class="link s13" onclick="go('mysch')">ดูทั้งหมด ${ic("arrow", 14)}</button></div><div class="row g8">${WEEK.map((d) => `<div class="f1 center" style="border-radius:14px;padding:10px 4px;${d.today ? "background:var(--or);color:#fff" : d.sh && d.sh.startsWith("เย็น") ? "background:var(--cus)" : d.sh ? "background:var(--sky)" : "background:var(--cr)"}"><div class="s12">${d.d}</div><div class="k s16">${d.n}</div><div class="s11">${d.sh ? d.sh.split(" ")[0] : "หยุด"}</div></div>`).join("")}</div></div>
 <div class="card" style="width:360px;flex:none"><div class="row jb ac mb12"><h3>การลาของฉัน</h3><button class="link s13" onclick="go('myleave')">แจ้งลา ${ic("plus", 14)}</button></div>${mine
   .slice(-3)
   .reverse()
   .map(
     (l) =>
       `<div class="row jb ac divi" style="padding:8px 0"><div><b class="s13">${l.date}</b><div class="s12 muted">${l.time}</div></div>${bd(l.st === "ack" ? "ok" : "info", l.st === "ack" ? "ผู้จัดการรับทราบ" : "แจ้งแล้ว")}</div>`,
   )
   .join("")}</div></div>`
  );
}
const WEEK = [
  { d: "จ.", n: 14, sh: "เย็น 16:00–22:00", s: "shabu" },
  { d: "อ.", n: 15, sh: "เย็น 16:00–22:00", s: "shabu" },
  { d: "พ.", n: 16 },
  { d: "พฤ.", n: 17, sh: "เช้า 10:00–16:00", s: "shabu" },
  { d: "ศ.", n: 18, sh: "เช้า 10:00–16:00", s: "shabu" },
  { d: "ส.", n: 19, sh: "เย็น 16:00–22:00", s: "shabu", today: 1 },
  { d: "อา.", n: 20, sh: "เย็น 17:00–23:00", s: "bbq", help: 1 },
];
const NEXT = [
  { d: "จ.", n: 21, sh: "เย็น 16:00–22:00", s: "shabu" },
  { d: "อ.", n: 22, sh: "เย็น 16:00–22:00", s: "shabu" },
  { d: "พ.", n: 23, sh: "เช้า 10:00–16:00", s: "shabu" },
  { d: "พฤ.", n: 24 },
  { d: "ศ.", n: 25, sh: "เย็น 17:00–23:00", s: "bbq", help: 1 },
  { d: "ส.", n: 26, sh: "เย็น 16:00–22:00", s: "shabu" },
  { d: "อา.", n: 27 },
];
function myschWeek() {
  const W = S.wk === "next" ? NEXT : WEEK;
  return (
    hdr(
      "ตารางงานของฉัน · ต้นสังกัดร้านชาบู (ไปช่วยร้านปิ้งย่างได้)",
      "ตารางงานของฉัน",
      viewSeg() +
        seg(
          [
            ["this", "14–20 ธ.ค."],
            ["next", "21–27 ธ.ค."],
          ],
          S.wk || "this",
          "wkSet",
        ) +
        `<button class="btn bo" onclick="go('myleave')">${ic("file", 17)} แจ้งลา</button>`,
    ) +
    `<div class="wk mb">${W.map((d) => {
      const lv = LEAVES.find((l) => l.emp === ME && l.date.includes(d.n + " ธ.ค."));
      return `<div class="day ${d.today ? "today" : ""}"><div class="row jb ac"><b>${d.d} ${d.n}</b>${d.today ? bd("or", "วันนี้") : ""}</div>${lv ? `<div class="chipS cs-l"><b>ลา</b><div class="s12">${lv.st === "ack" ? "ผู้จัดการรับทราบ" : "แจ้งแล้ว"}</div></div>` : ""}${d.sh ? `<div class="chipS ${d.sh.startsWith("เช้า") ? "cs-m" : "cs-e"}"><b>กะ${d.sh.split(" ")[0]}</b><div class="s12">${d.sh.split(" ")[1]}</div><div class="s12">${d.help ? "ช่วย" : ""}${ST[d.s].name}</div></div>${d.help ? `<span class="tag bbq">ช่วยอีกร้าน</span>` : ""}` : `<div class="chipS cs-off center">วันหยุด</div>`}</div>`;
    }).join("")}</div>
 <div class="card row g20 wrap ac"><div class="legend s13"><span><i style="background:var(--sky)"></i>กะเช้า</span><span><i style="background:var(--cus)"></i>กะเย็น</span><span><i style="background:var(--rbg)"></i>ลา</span><span><i style="background:var(--cr)"></i>วันหยุด</span></div><span class="f1"></span><span class="s13 muted">รวมสัปดาห์นี้ ${W.filter((d) => d.sh).length} กะ · ${hm(W.filter((d) => d.sh).length * 6)} · ประมาณ ${fm(W.filter((d) => d.sh).length * 6 * RATE)}</span></div>`
  );
}

const viewSeg = () =>
  seg(
    [
      ["week", "รายสัปดาห์"],
      ["month", "ปฏิทินรายเดือน"],
    ],
    S.schView || "week",
    "schViewSet",
  );
function schViewSet(v) {
  set({ schView: v });
}
function mysch() {
  return (S.schView === "month" ? myschCal : myschWeek)();
}
const MONTHS = [
  { y: 2026, m: 10, th: "พฤศจิกายน 2569" },
  { y: 2026, m: 11, th: "ธันวาคม 2569" },
  { y: 2027, m: 0, th: "มกราคม 2570" },
];
const DN = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."];
function shiftOn(y, m, d) {
  if (y === 2026 && m === 11) {
    const w = [...WEEK, ...NEXT].find((x) => x.n === d);
    if (w) return w.sh ? { t: w.sh.startsWith("เช้า") ? "m" : "e", time: w.sh.split(" ")[1], s: w.s, help: !!w.help } : null;
  }
  const k = (d * 5 + m * 3 + y) % 7;
  if (k === 0 || k === 4) return null;
  const morning = (d + m) % 3 === 0;
  const help = (d * 7 + m) % 13 === 0;
  return { t: morning ? "m" : "e", time: morning ? "10:00–16:00" : help ? "17:00–23:00" : "16:00–22:00", s: help ? "bbq" : "shabu", help };
}
function leaveOn(y, m, d) {
  if (y !== 2026 || m !== 11) return null;
  return LEAVES.find(
    (l) =>
      l.emp === ME && l.st !== "rejected" && new RegExp("(^|\\s)" + d + "(\\s|\\s–)").test(l.date.replace("ธ.ค.", "").trim() + " ") && l.date.includes("ธ.ค."),
  );
}
function myschCal() {
  const idx = S.calM ?? 1,
    M0 = MONTHS[idx];
  const first = new Date(M0.y, M0.m, 1).getDay(),
    days = new Date(M0.y, M0.m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  let nS = 0,
    nM = 0,
    nE = 0,
    nH = 0,
    nOff = 0,
    nL = 0;
  for (let d = 1; d <= days; d++) {
    const sh = shiftOn(M0.y, M0.m, d),
      lv = leaveOn(M0.y, M0.m, d);
    if (lv) nL++;
    if (sh) {
      nS++;
      sh.t === "m" ? nM++ : nE++;
      if (sh.help) nH++;
    } else nOff++;
  }
  const isToday = (d) => M0.y === 2026 && M0.m === 11 && d === 19;
  const past = (d) => M0.y < 2026 || (M0.y === 2026 && (M0.m < 11 || (M0.m === 11 && d < 19)));
  return (
    hdr(
      "ปฏิทินตารางงานของฉัน · กดวันเพื่อดูรายละเอียด",
      "ปฏิทินตารางงาน",
      viewSeg() +
        `<div class="row ac g6"><button class="btn bo" style="padding:10px" ${idx === 0 ? "disabled" : ""} onclick="set({calM:${idx - 1}})">${ic("chevL", 16)}</button><div class="card" style="padding:9px 16px;border-radius:12px;min-width:170px;text-align:center"><b>${M0.th}</b></div><button class="btn bo" style="padding:10px" ${idx === MONTHS.length - 1 ? "disabled" : ""} onclick="set({calM:${idx + 1}})">${ic("chevR", 16)}</button></div>${idx !== 1 ? `<button class="btn bo" onclick="set({calM:1})">วันนี้</button>` : ""}<button class="btn bo" onclick="go('myleave')">${ic("file", 17)} แจ้งลา</button>`,
    ) +
    `<div class="grid4 mb">${[
      ["กะทั้งเดือน", nS + " กะ", hm(nS * 6)],
      ["กะเช้า / กะเย็น", nM + " / " + nE, "กะเช้า 10:00–16:00"],
      ["ช่วยร้านปิ้งย่าง", nH + " กะ", "ไปช่วยอีกร้าน"],
      ["วันหยุด / ลา", nOff + " / " + nL + " วัน", "รวมวันลาที่ยื่นไว้"],
    ]
      .map(
        ([l, v, sub]) => `<div class="card kpi col g6"><span class="muted b">${l}</span><div class="v">${v}</div><span class="s12 muted">${sub}</span></div>`,
      )
      .join("")}</div>
 <div class="card" style="padding:16px"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px">${DN.map((x, i) => `<div class="center b s13 ${i === 0 || i === 6 ? "ink" : "muted"}" style="padding:4px 0">${x}</div>`).join("")}
 ${cells
   .map((d) => {
     if (!d) return "<div></div>";
     const sh = shiftOn(M0.y, M0.m, d),
       lv = leaveOn(M0.y, M0.m, d);
     return `<button onclick="M({t:'calday',y:${M0.y},m:${M0.m},d:${d}})" style="min-height:108px;border-radius:14px;padding:8px;text-align:left;display:flex;flex-direction:column;gap:5px;background:#fff;border:${isToday(d) ? "2px solid var(--or)" : "1px solid #E6E1D8"};${past(d) ? "opacity:.6" : ""}"><div class="row jb ac"><b class="${isToday(d) ? "ink" : ""}">${d}</b>${isToday(d) ? '<span class="badge b-or" style="padding:1px 7px;font-size:11px">วันนี้</span>' : ""}</div>
  ${lv ? `<div class="chipS cs-l" style="padding:5px 7px;font-size:12px"><b>ลา</b></div>` : ""}
  ${sh ? `<div class="chipS ${sh.t === "m" ? "cs-m" : "cs-e"}" style="padding:5px 7px;font-size:12px;line-height:1.3"><b>กะ${sh.t === "m" ? "เช้า" : "เย็น"}</b><div>${sh.time}</div></div>${sh.help ? '<span class="tag bbq" style="font-size:11px">ช่วยปิ้งย่าง</span>' : ""}` : `<span class="s12 muted">วันหยุด</span>`}</button>`;
   })
   .join("")}</div></div>
 <div class="card row g20 wrap ac mt12"><div class="legend s13"><span><i style="background:var(--sky)"></i>กะเช้า</span><span><i style="background:var(--cus)"></i>กะเย็น</span><span><i style="background:var(--rbg)"></i>ลา</span><span><i style="background:#F3E9E6;border:1px solid #E4D2CC"></i>ช่วยร้านปิ้งย่าง</span></div><span class="f1"></span><span class="s13 muted">ประมาณค่าแรงเดือนนี้ ${fm(nS * 6 * RATE)} (${hm(nS * 6)} × 38 ฿)</span></div>`
  );
}
function wkSet(v) {
  set({ wk: v });
}
function myleave() {
  const mine = LEAVES.filter((l) => l.emp === ME);
  const subs = EMP.filter((e) => e.s === "shabu" && e.id !== ME && (e.sk["เสิร์ฟ"] || 0) > 0);
  return (
    hdr("แจ้งลา · ไม่ต้องรออนุมัติ ระบบบันทึกการลาทันที (UC6)", "แจ้งลา") +
    `<div class="row g20" style="align-items:flex-start"><div class="card col g12 f1"><h3>แจ้งลาใหม่</h3>
 <div class="row g12"><div class="f1"><label class="l">วันที่</label><input id="ld" type="date" class="inp" value="2026-12-26" min="2026-12-19"></div></div>
 <div><label class="l">ช่วงเวลา</label>${seg(
   [
     ["full", "ทั้งกะ"],
     ["part", "ระบุเวลา"],
   ],
   S.myLeaveTime,
   "lvTime",
 )}</div>
 ${S.myLeaveTime === "part" ? `<div class="row g12"><div class="f1"><label class="l">ตั้งแต่</label><input id="lf" type="time" class="inp" value="16:00"></div><div class="f1"><label class="l">ถึง</label><input id="lto" type="time" class="inp" value="19:00"></div></div>` : ""}
 <div><label class="l">เหตุผล</label><textarea id="lr" class="inp" placeholder="เช่น ไปหาหมอ / ธุระที่มหาวิทยาลัย"></textarea></div>
 <div><label class="l">คนแทน (แนะนำเพื่อนร่วมร้านที่ทักษะตำแหน่งเสิร์ฟถึงเกณฑ์)</label><select id="ls" class="inp"><option value="">— ให้ผู้จัดการเลือก —</option>${subs.map((e) => `<option value="${e.id}">${e.n} · ${e.p} · ทักษะเสิร์ฟ ${e.sk["เสิร์ฟ"]}${e.sk["เสิร์ฟ"] < 3 ? " (ต่ำกว่าเกณฑ์)" : ""}</option>`).join("")}</select></div>
 <div class="row je"><button class="btn bp" onclick="submitLeave()">${ic("send", 17)} แจ้งลา</button></div></div>
 <div class="card col g10" style="width:420px;flex:none"><h3>การลาของฉัน</h3>${mine
   .slice()
   .reverse()
   .map(
     (l) =>
       `<div class="divi col g6" style="padding:10px 0"><div class="row jb ac"><b>${l.date}</b>${bd(l.st === "ack" ? "ok" : "info", l.st === "ack" ? "ผู้จัดการรับทราบแล้ว" : "แจ้งแล้ว")}</div><span class="s13 muted">${l.time} · คนแทน: ${l.sub ? E(l.sub).n : "ผู้จัดการเลือก"}</span><span class="s13">${esc(l.reason)}</span></div>`,
   )
   .join("")}
 <div class="alert a-sky s13" style="font-weight:400">${ic("info", 16)} แจ้งแล้วมีผลทันที ไม่ต้องรออนุมัติ · ควรแจ้งล่วงหน้าอย่างน้อย 3 วัน ลาป่วยกะทันหันให้โทรแจ้งหัวหน้ากะด้วย</div></div></div>`
  );
}
function lvTime(v) {
  set({ myLeaveTime: v });
}
function submitLeave() {
  const r = val("lr"),
    d = val("ld");
  if (!r) {
    document.getElementById("lr").classList.add("err");
    return toast("กรุณากรอกเหตุผลการลา");
  }
  const dt = new Date(d);
  const dn = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."][dt.getDay()];
  const time = S.myLeaveTime === "full" ? "ทั้งกะ" : val("lf") + "–" + val("lto");
  LEAVES.push({ id: LEAVES.length + 1, emp: ME, date: `${dn} ${dt.getDate()} ธ.ค. 2569`, time, reason: r, sub: val("ls") ? +val("ls") : null, st: "new" });
  render();
  M({ t: "ok", title: "แจ้งลาแล้ว", desc: "บันทึกการลาเรียบร้อย ไม่ต้องรออนุมัติ · ผู้จัดการได้รับแจ้งเตือนแล้ว" });
}

/* ---- UC5 camera ---- */
function stopCam() {
  if (STREAM) {
    STREAM.getTracks().forEach((t) => t.stop());
    STREAM = null;
  }
}
async function openCam() {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw 0;
    STREAM = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
    S.realCam = true;
  } catch (e) {
    S.realCam = false;
    toast("เปิดกล้องจริงไม่ได้ · ใช้ภาพจำลองแทน");
  }
  S.camStep = "live";
  render();
}
function shoot() {
  if (S.realCam && STREAM) {
    const v = document.getElementById("vid");
    const c = document.createElement("canvas");
    c.width = v.videoWidth || 640;
    c.height = v.videoHeight || 400;
    c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
    S.photo = c.toDataURL("image/jpeg", 0.8);
    stopCam();
  } else S.photo = null;
  const t = now();
  if (S.camMode === "in") {
    const mins = +t.slice(0, 2) * 60 + +t.slice(3) - 16 * 60;
    ATT[ME] = mins > 5 ? { in: t, st: "late", min: mins } : { in: t, st: "ok" };
    HIST3.unshift({ d: DATE, sh: "เย็น", in: t, out: "—", h: "—", st: ATT[ME].st, min: ATT[ME].min, me: 1 });
  } else {
    S.clockOut = t;
    ATT[ME].out = t;
    if (HIST3[0].me) HIST3[0].out = t;
  }
  S.camStep = "done";
  S.camAt = nowS();
  render();
}
function clock() {
  const st = S.camStep,
    a = ATT[ME],
    out = S.camMode === "out";
  const camBox =
    st === "off"
      ? `<div class="cam"><div class="col ac g8 center">${ic("camera", 48)}<b class="k s16">กล้องยังไม่เปิด</b><span class="s13" style="opacity:.75">กดปุ่ม "เปิดกล้องสด" เพื่อเริ่ม${out ? "บันทึกออกงาน" : "บันทึกการเข้างาน"}</span></div></div>`
      : st === "live"
        ? `<div class="cam">${S.realCam ? '<video id="vid" autoplay playsinline muted></video>' : '<div class="fake"><div class="hd"></div><div class="bd"></div></div>'}<div class="guide"></div><span class="chip" style="top:16px;left:16px;background:var(--rin);color:#fff">● LIVE</span><span class="chip" style="top:16px;right:16px;background:rgba(73,37,30,.8)">จัดใบหน้าให้อยู่ในกรอบ</span><span class="chip" style="bottom:16px;left:16px;background:rgba(73,37,30,.8)">${ic("pin", 13)} ${DATE} · <span id="clk">${nowS()}</span> · ร้านชาบู</span></div>`
        : `<div class="cam shot">${S.photo ? `<img src="${S.photo}">` : '<div class="fake"><div class="hd"></div><div class="bd"></div></div>'}<span class="chip" style="top:16px;left:16px;background:var(--gbg);color:var(--gin)">${ic("check", 13)} ถ่ายแล้ว ${S.camAt}</span><span class="chip" style="bottom:16px;left:16px;background:rgba(73,37,30,.8)">${ic("pin", 13)} ${DATE} · ร้านชาบู</span></div>`;
  const tabs = seg(
    [
      ["clock", "บันทึกเวลา"],
      ["clockhist", "ประวัติการลงเวลา"],
    ],
    "clock",
    "clkTab",
  );
  const already = !out && ["ok", "late"].includes(a.st) && st !== "done";
  const stepN = st === "off" ? 1 : st === "live" ? 2 : 4;
  const steps = `<div class="card col g8"><h3 class="mb8" style="font-size:17px">ขั้นตอน${out ? "บันทึกออกงาน" : "บันทึกการเข้างาน"}</h3>${[
    ["เปิดกล้องสด", "เบราว์เซอร์จะขออนุญาตใช้กล้อง"],
    ["จัดใบหน้าให้อยู่ในกรอบ", "ถ่ายรูปเพื่อยืนยันตัวตน"],
    [out ? 'กด "บันทึกเวลาออก"' : 'กด "บันทึกเวลาเข้า"', "ระบบแจ้งผลตรงเวลา / มาสาย"],
  ]
    .map(([t, d], i) => {
      const on = i + 1 === stepN,
        dn = i + 1 < stepN;
      return `<div class="row ac g10" style="padding:9px 12px;border-radius:12px;${on ? "background:var(--soft);border:1.5px solid var(--or)" : ""}"><span class="num" style="background:${dn ? "var(--gin)" : on ? "var(--or)" : "var(--cr)"};color:${dn || on ? "#fff" : "var(--br)"}">${dn ? ic("check", 14) : i + 1}</span><div><b class="s13">${t}</b><div class="s12 muted">${d}</div></div></div>`;
    })
    .join("")}</div>`;
  let right;
  if (st === "done") {
    const A = ATT[ME];
    right = `<div class="card col g12" style="border:2px solid var(--gin)"><span class="icn g" style="margin:0">${ic("check", 26)}</span><h2 class="k" style="font-size:24px">${out ? "บันทึกเวลาออกเรียบร้อย" : "บันทึกเวลาเข้าเรียบร้อย"}</h2><div class="row ae g8"><span class="k ink" style="font-size:48px;line-height:1">${out ? S.clockOut : A.in}</span><span class="muted">น.</span></div>
  ${out ? bd("ok", "ทำงานครบกะ") : A.st === "ok" ? bd("ok", "ตรงเวลา · ก่อนเข้ากะ 16:00") : bd("warn", "มาสาย " + A.min + " นาที · ระบบแจ้งผู้จัดการแล้ว")}
  ${[
    ["กะ", "เย็น 16:00 – 22:00"],
    ["ร้าน", "ร้านชาบู"],
    ["รูปถ่าย", S.photo ? "ถ่ายจากกล้องจริง · ใช้ยืนยันตัวตน" : "ภาพจำลอง · ใช้ยืนยันตัวตน"],
    ["ตำแหน่งที่บันทึก", "ในร้าน (Wi-Fi ร้าน)"],
  ]
    .map(([k, v]) => `<div class="row jb divi" style="padding:7px 0"><span class="muted">${k}</span><b>${v}</b></div>`)
    .join("")}
  <div class="row g8"><button class="btn bo f1" onclick="go('clockhist')">ดูประวัติ</button><button class="btn bp f1" onclick="go('home')">กลับหน้าหลัก</button></div></div>`;
  } else
    right = `<div class="prof" style="flex-direction:column;align-items:flex-start;gap:6px"><div class="row ac g8"><span style="opacity:.85">กะของวันนี้</span>${tag("shabu")}</div><div class="k" style="font-size:26px">กะเย็น 16:00 – 22:00</div><span class="s13">ตำแหน่ง: เสิร์ฟ · หัวหน้ากะ: ปวีณา</span></div>${steps}<span class="badge b-ok" style="align-self:flex-start;padding:6px 12px">${ic("pin", 14)} อยู่ในพื้นที่ร้านชาบู · ห่าง 12 ม.</span>`;
  return (
    hdr(
      out ? "บันทึกเวลาออกงานพร้อมรูปถ่าย" : 'เลือกเมนู "บันทึกการเข้างาน" → เปิดกล้องสด → บันทึกเวลาเข้า',
      out ? "บันทึกออกงาน" : "บันทึกการเข้างาน",
      `<div class="card row ac g8" style="padding:8px 14px;border-radius:12px">${ic("clock", 18)}<span class="s13 muted">เวลาปัจจุบัน</span><b class="k s16" id="clk2">${nowS()}</b></div>`,
    ) +
    `<div class="mb">${tabs}</div>` +
    (already
      ? `<div class="alert a-ok mb">${ic("check", 20)} วันนี้บันทึกเข้างานแล้วเวลา ${a.in} ${S.clockOut ? "· ออกงาน " + S.clockOut : `<button class="btn bs sm" style="margin-left:auto" onclick="set({camMode:'out',camStep:'off'})">บันทึกออกงาน</button>`}</div>`
      : "") +
    `<div class="row g20" style="align-items:flex-start"><div class="col f1">${camBox}${already ? "" : st === "off" ? `<div class="row ac g12"><button class="btn bp" onclick="openCam()">${ic("camera", 17)} เปิดกล้องสด</button><span class="s13 muted">เบราว์เซอร์จะขออนุญาตใช้กล้องก่อนเปิด</span></div>` : st === "live" ? `<div class="row ac g12"><button class="btn bo" onclick="stopCam();set({camStep:'off'})">ปิดกล้อง</button><button class="btn ${out ? "bout" : "bp"}" onclick="shoot()">${ic("camera", 17)} ${out ? "บันทึกเวลาออก" : "บันทึกเวลาเข้า"}</button></div>` : ""}</div><div class="col" style="width:400px;flex:none">${right}</div></div>`
  );
}
function clkTab(v) {
  go(v);
}
function clockhist() {
  return (
    hdr(
      "ประวัติการลงเวลาเข้า-ออกงาน พร้อมรูปถ่ายและสถานะ",
      "ประวัติการลงเวลา",
      seg(
        [
          ["w", "สัปดาห์นี้"],
          ["m", "เดือนนี้"],
          ["p", "เดือนก่อน"],
        ],
        "m",
        "histP",
      ),
    ) +
    `<div class="mb">${seg(
      [
        ["clock", "บันทึกเวลา"],
        ["clockhist", "ประวัติการลงเวลา"],
      ],
      "clockhist",
      "clkTab",
    )}</div>
 <div class="grid4 mb">${[
   ["ตรงเวลา", HIST3.filter((h) => h.st === "ok").length + 18 + " วัน", "gin"],
   ["มาสาย", HIST3.filter((h) => h.st === "late").length + " ครั้ง", "ink"],
   ["ขาดงาน", "0 ครั้ง", ""],
   ["เวลาทำงานเดือนนี้", "128 ชม. 40 นาที", ""],
 ]
   .map(([l, v, c]) => `<div class="card kpi"><span class="muted b">${l}</span><div class="v ${c}">${v}</div></div>`)
   .join("")}</div>
 <div class="card tbl"><table><tr><th>วันที่</th><th>กะ</th><th>รูปเข้า</th><th>เวลาเข้า</th><th>รูปออก</th><th>เวลาออก</th><th>เวลาทำงาน</th><th>สถานะ</th></tr>${HIST3.map((h) => `<tr><td class="b">${h.d}</td><td>${h.sh}</td><td>${h.in ? (h.me ? photo(ME) : photo(0)) : '<span class="muted">—</span>'}</td><td class="b">${h.in || "—"}</td><td>${h.out && h.out !== "—" ? (h.me ? photo(ME) : photo(0)) : '<span class="muted">—</span>'}</td><td>${h.out || "—"}</td><td class="b">${hm(dur(h.in, h.out))}</td><td>${h.st === "ok" ? bd("ok", "ตรงเวลา") : h.st === "late" ? bd("warn", "มาสาย " + h.min + " นาที") : bd("info", "วันหยุด")}</td></tr>`).join("")}</table></div>`
  );
}
function histP() {
  toast("ตัวอย่างแสดงข้อมูลเดือนนี้");
}
