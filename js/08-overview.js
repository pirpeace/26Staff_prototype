/* ============ UC1 OVERVIEW ============ */
function rosterRows(stores) {
  const R = [];
  stores.forEach((s) =>
    Object.keys(SCH[s]).forEach((p) => {
      const x = SCH[s][p];
      x.a.forEach((id) => {
        const e = E(id),
          a = ATT[id] || { st: "none" };
        let st = a.st,
          act = null,
          u = 3,
          go = null;
        if (isLeave(id)) {
          const ev = EVENTS.find((v) => v.emp === id && !v.done);
          st = ev.kind.includes("ขาด") ? "absent" : "leave";
          act = "หาคนแทน";
          u = 1;
          go = `go('sched',{schedStore:'${s}',schedTab:'adjust'})`;
        } else if (st === "late" && !a.ok) {
          act = "ตรวจสอบเวลา";
          u = 2;
          go = `go('att',{store:'${s}'})`;
        } else if (st === "none" && shiftOf(x.time) === "เช้า") {
          act = "ติดตามการเข้างาน";
          u = 2;
          go = `go('att',{store:'${s}'})`;
        }
        R.push({
          id,
          n: e.n,
          s,
          p,
          sh: shiftOf(x.time),
          time: x.time,
          in: a.in || "—",
          st,
          act,
          u,
          go,
          min: a.min,
        });
      });
      for (let k = eff(s, p).length + x.a.filter(isLeave).length; k < x.need; k++)
        R.push({
          id: 0,
          n: "— ตำแหน่งว่าง —",
          s,
          p,
          sh: shiftOf(x.time),
          time: x.time,
          in: "—",
          st: "vacant",
          act: "จัดคนเพิ่ม",
          u: 1,
          go: `go('sched',{schedStore:'${s}',schedTab:'alloc'})`,
        });
    }),
  );
  return R;
}
const STL = {
  ok: ["ok", "มาแล้ว"],
  late: ["warn", "มาสาย"],
  none: ["mu", "ยังไม่เข้างาน"],
  leave: ["info", "ลา"],
  absent: ["warn", "ขาดงาน"],
  vacant: ["warn", "ตำแหน่งว่าง"],
};
const URG = ["", '<span class="badge b-or">ด่วนมาก</span>', bd("warn", "ปานกลาง"), bd("mu", "ทั่วไป")];
function ovSet(k, v) {
  S[k] = v;
  render();
}
/* pagination */
function pg(k, arr, n, sig = "", np = false) {
  S.pg = S.pg || {};
  S.pgs = S.pgs || {};
  if (S.pgs[k] !== sig) {
    S.pgs[k] = sig;
    S.pg[k] = 1;
  }
  const pages = Math.max(1, Math.ceil(arr.length / n));
  const p = Math.min(Math.max(1, S.pg[k] || 1), pages);
  S.pg[k] = p;
  return { items: arr.slice((p - 1) * n, p * n), bar: pager(k, p, pages, arr.length, n, np) };
}
function pager(k, p, pages, tot, n, np) {
  if (!tot) return "";
  const c = "pgr" + (np ? " np" : "");
  if (tot <= n) return `<div class="${c}"><span class="s13 muted">ทั้งหมด ${tot} รายการ</span></div>`;
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - p) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== "…") nums.push("…");
  }
  return `<div class="${c}"><span class="s13 muted">แสดง ${(p - 1) * n + 1}–${Math.min(p * n, tot)} จาก ${tot} รายการ</span><div class="row ac g6"><button class="pb" ${p === 1 ? "disabled" : ""} onclick="pgGo('${k}',${p - 1})" title="หน้าก่อน">${ic("chevL", 15)}</button>${nums.map((i) => (i === "…" ? '<span class="muted s13">…</span>' : `<button class="pb ${i === p ? "on" : ""}" onclick="pgGo('${k}',${i})">${i}</button>`)).join("")}<button class="pb" ${p === pages ? "disabled" : ""} onclick="pgGo('${k}',${p + 1})" title="หน้าถัดไป">${ic("chevR", 15)}</button></div></div>`;
}
function pgGo(k, p) {
  S.pg[k] = p;
  if (S.modal && ["sug", "asg", "sub", "lvsub"].includes(k)) renderModal();
  else {
    render();
    const t = document.querySelector("main .tbl, main .card");
  }
}
function overview() {
  const role = S.role,
    st = S.store,
    stores = st === "all" ? STORES : [st];
  const rows = rosterRows(stores);
  const sched = rows.filter((r) => r.st !== "vacant");
  const cnt = (k) => sched.filter((r) => r.st === k).length;
  let K;
  if (S.period === "today") {
    const scheduled = sched.length + rows.filter((r) => r.st === "vacant").length;
    K = [
      Math.round(((cnt("ok") + cnt("late")) / Math.max(1, scheduled - cnt("none"))) * 100),
      Math.round((cnt("ok") / Math.max(1, cnt("ok") + cnt("late"))) * 100),
      Math.round(((cnt("leave") + cnt("absent")) / Math.max(1, sched.length)) * 100),
      coverage(stores),
    ];
  } else {
    const P = PERIOD[S.period];
    K = [0, 1, 2, 3].map((i) => Math.round(avg(stores.map((s) => P[s][i]))));
  }
  const KL = [
    ["กำลังคน", "มาทำงาน / ตามตาราง (ไม่รวมกะที่ยังไม่เริ่ม)", "users"],
    ["ตรงเวลา", "เข้างานตรงเวลา / ที่มาแล้ว", "clock"],
    ["ลา / ขาด", "ของพนักงานที่มีตาราง", "file"],
    ["ความครบตำแหน่ง", "ตำแหน่งที่จัดคนครบ", "check"],
  ];
  const posData = {};
  stores.forEach((s) => {
    posData[s] = [];
    Object.keys(SCH[s]).forEach((p) =>
      posData[s].push({
        l: p,
        v: Math.round(Math.min(1, eff(s, p).length / SCH[s][p].need) * 100),
        c: eff(s, p).length < SCH[s][p].need ? "var(--or)" : ST[s].c === "#FA4E00" ? "#49251E" : "#49251E",
      }),
    );
  });
  const tr = (k) => DAYS.map((d, i) => (i < 6 ? Math.round(avg(stores.map((s) => TR[s][k][i]))) : null));
  const man = tr("man");
  man[6] = S.period === "today" ? K[0] : man[5];
  const on = tr("on");
  on[6] = S.period === "today" ? K[1] : on[5];
  const lv = tr("lv");
  lv[6] = Math.round((cnt("leave") / Math.max(1, sched.length)) * 100);
  const ab = tr("ab");
  ab[6] = Math.round((cnt("absent") / Math.max(1, sched.length)) * 100);
  // filters
  const allPos = [...new Set(stores.flatMap((s) => Object.keys(SCH[s])))];
  let list = rows.filter(
    (r) =>
      (!S.q || r.n.includes(S.q) || r.p.includes(S.q)) &&
      (S.fPos === "all" || r.p === S.fPos) &&
      (S.fShift === "all" || r.sh === S.fShift) &&
      (S.fStatus === "all" || r.st === S.fStatus) &&
      (!S.onlyAct || r.act),
  );
  list.sort((a, b) =>
    S.sort === "urg"
      ? (a.act ? a.u : 9) - (b.act ? b.u : 9)
      : S.sort === "name"
        ? a.n.localeCompare(b.n, "th")
        : a.s.localeCompare(b.s) || a.p.localeCompare(b.p, "th"),
  );
  const actN = rows.filter((r) => r.act).length;
  const PG = pg(
    "ov",
    list,
    10,
    [st, S.q, S.fPos, S.fShift, S.fStatus, S.onlyAct, S.sort, S.period].join("|"),
  );
  const shortcut = (r) =>
    role === "mgr"
      ? r.act
        ? `<button class="btn bs sm" onclick="${r.go}">${r.act} ${ic("arrow", 14)}</button>`
        : '<span class="muted s12">—</span>'
      : r.act
        ? `<button class="btn bo sm" onclick="M({t:'notify',row:'${esc(r.n)} · ${r.p} (${ST[r.s].name})',act:'${r.act}',s:'${r.s}'})">${ic("send", 14)} แจ้งผู้จัดการ</button>`
        : '<span class="muted s12">—</span>';
  return (
    hdr(
      `${role === "exec" ? "ผู้บริหาร" : "ผู้จัดการ"} · ข้อมูล ณ ${DATE} · ซิงก์เวลาเซิร์ฟเวอร์ล่าสุด ${S.lastSync}`,
      "ภาพรวม" + (st === "all" ? " · ทั้ง 2 ร้าน" : " · " + ST[st].name),
      storeSeg(st, "ovStore") +
        seg(
          [
            ["today", "วันนี้"],
            ["week", "สัปดาห์นี้"],
            ["month", "เดือนนี้"],
          ],
          S.period,
          "ovPeriod",
        ) +
        `<button class="btn bo" onclick="M({t:'date'})">${ic("cal", 17)} ${DATE}</button><button class="btn bo" onclick="syncTime()">${ic("sync", 17)} ซิงก์เวลา</button>` +
        (role === "exec"
          ? `<button class="btn bp" onclick="M({t:'report'})">${ic("download", 17)} รายงาน</button>`
          : ""),
    ) +
    (role === "mgr" && MSGS.some((m) => m.st === "unread")
      ? `<div class="alert mb" style="background:var(--br);color:var(--cr)">${ic("bell", 20)}<span class="f1">ข้อความใหม่จากผู้บริหาร ${MSGS.filter((m) => m.st === "unread").length} ข้อความ · ${esc(MSGS.find((m) => m.st === "unread").text)}</span><button class="btn bp sm" onclick="M({t:'inbox'})">เปิดดู</button></div>`
      : "") +
    `<div class="grid4 mb">${K.map((v, i) => `<div class="card kpi col g8"><div class="row jb ac"><span class="muted b">${KL[i][0]}</span><span class="ink">${ic(KL[i][2], 20)}</span></div><div class="v">${v}%</div>${bar(i === 2 ? v * 5 : v, i === 2 ? "var(--br)" : "")}<span class="s12 muted">${KL[i][1]}${S.period !== "today" ? " · เฉลี่ย" + (S.period === "week" ? "สัปดาห์" : "เดือน") : ""}</span></div>`).join("")}</div>` +
    (st === "all" ? compareCard() : "") +
    `<div class="card mb"><div class="row jb ac mb12"><h3>ความครบตำแหน่ง</h3><div class="legend"><span><i style="background:var(--or)"></i>ขาดคน</span><span><i style="background:var(--br)"></i>ครบ</span></div></div><div class="col g16">${stores.map((s, k) => `<div style="min-width:0${k ? ";border-top:1px solid var(--ln);padding-top:16px" : ""}">${stores.length > 1 ? `<div class="mb8">${tag(s)}</div>` : ""}${bars(posData[s], { h: stores.length > 1 ? 170 : 200 })}</div>`).join("")}</div></div>
 <div class="grid3 mb"><div class="card"><h3 class="mb12">สถานะพนักงานวันนี้</h3>${donut(
   [
     { l: "มาแล้ว (ตรงเวลา)", v: cnt("ok"), c: "#24572E" },
     { l: "มาสาย", v: cnt("late"), c: "#FA4E00" },
     { l: "ยังไม่เข้างาน (กะยังไม่เริ่ม)", v: cnt("none"), c: "#CBE7F7" },
     { l: "ลา / ขาด", v: cnt("leave") + cnt("absent"), c: "#49251E" },
   ],
   sched.length,
   "คนตามตาราง",
 )}</div>
 <div class="card"><div class="row jb ac mb12"><h3>กำลังคน & ตรงเวลา</h3><div class="legend"><span><i style="background:var(--or)"></i>กำลังคน</span><span><i style="background:var(--br)"></i>ตรงเวลา</span></div></div>${line(
   [
     { c: "#FA4E00", d: man },
     { c: "#49251E", d: on },
   ],
   DAYS.map((d) => d + " ธ.ค."),
 )}</div>
 <div class="card"><div class="row jb ac mb12"><h3>ลา & ขาด</h3><div class="legend"><span><i style="background:#CBE7F7"></i>ลา</span><span><i style="background:var(--br)"></i>ขาด</span></div></div>${gbars(
   [
     { l: "ลา", c: "#CBE7F7", d: lv },
     { l: "ขาด", c: "#49251E", d: ab },
   ],
   DAYS.map((d) => d + " ธ.ค."),
 )}</div></div>` +
    `<div class="card tbl"><div style="padding:18px 20px" class="col g12"><div class="row jb ac wrap g10"><h3>รายการพนักงาน & สิ่งที่ต้องดำเนินการ <span class="badge b-or" style="vertical-align:middle">${actN} รายการ</span></h3>
 <div class="row ac g8"><span class="s13 muted">เรียงตาม</span>${seg(
   [
     ["urg", "ความเร่งด่วน"],
     ["name", "ชื่อ"],
     ["store", "ร้าน"],
   ],
   S.sort,
   "ovSort",
 )}</div></div>
 <div class="row g10 wrap ac"><div class="search f1" style="min-width:220px">${ic("search", 17)}<input id="q" class="inp" placeholder="ค้นหาชื่อพนักงานหรือตำแหน่ง" value="${esc(S.q)}" oninput="S.q=this.value;render()"></div>
 <select class="inp" style="width:170px" onchange="ovSet('fPos',this.value)"><option value="all">ทุกตำแหน่ง</option>${allPos.map((p) => `<option ${S.fPos === p ? "selected" : ""}>${p}</option>`).join("")}</select>
 <select class="inp" style="width:130px" onchange="ovSet('fShift',this.value)">${[
   ["all", "ทุกกะ"],
   ["เช้า", "กะเช้า"],
   ["เย็น", "กะเย็น"],
 ]
   .map(([v, l]) => `<option value="${v}" ${S.fShift === v ? "selected" : ""}>${l}</option>`)
   .join("")}</select>
 <select class="inp" style="width:160px" onchange="ovSet('fStatus',this.value)"><option value="all">ทุกสถานะ</option>${Object.entries(
   STL,
 )
   .map(([k, v]) => `<option value="${k}" ${S.fStatus === k ? "selected" : ""}>${v[1]}</option>`)
   .join("")}</select>
 <label class="chk s13"><input type="checkbox" ${S.onlyAct ? "checked" : ""} onchange="ovSet('onlyAct',this.checked)"> เฉพาะรายการที่ต้องดำเนินการ</label></div></div>
 <table><tr><th>ความเร่งด่วน</th><th>พนักงาน</th><th>ร้าน</th><th>ตำแหน่ง</th><th>กะ</th><th>เวลาเข้า</th><th>สถานะ</th><th>${role === "mgr" ? "ทางลัด" : "การดำเนินการ"}</th></tr>
 ${PG.items.map((r) => `<tr class="${r.act && r.u === 1 ? "hl" : ""}"><td>${r.act ? URG[r.u] : '<span class="muted s12">—</span>'}</td><td><div class="row ac g8">${r.id ? av(r.n) : `<span class="av" style="background:var(--rbg);color:var(--rin)">!</span>`}<b class="${r.id ? "" : "rin"}">${r.n}</b></div></td><td>${tag(r.s)}</td><td>${r.p}</td><td><span class="s13">${r.sh} · ${r.time}</span></td><td>${r.in}</td><td>${bd(...STL[r.st])}${r.min ? ` <span class="s12 rin">${r.min} นาที</span>` : ""}</td><td>${shortcut(r)}</td></tr>`).join("") || `<tr><td colspan="8" class="center muted" style="padding:30px">ไม่พบรายการตามตัวกรอง</td></tr>`}</table>${PG.bar}</div>`
  );
}
// fix seg callbacks for overview (inline names)
function compareCard() {
  const c = (s) => {
    const rows = rosterRows([s]);
    const sc = rows.filter((r) => r.st !== "vacant");
    const pres = sc.filter((r) => ["ok", "late"].includes(r.st)).length;
    return {
      cov: coverage([s]),
      staff: sc.length,
      pres,
      short: shortCount(s),
      ev: openEvents(s),
      late: sc.filter((r) => r.st === "late").length,
    };
  };
  const A = c("shabu"),
    B = c("bbq");
  const r = (l, a, b, u = "") =>
    `<tr><td class="muted">${l}</td><td class="b">${a}${u}</td><td class="b">${b}${u}</td></tr>`;
  return `<div class="card mb"><div class="row jb ac mb12"><h3>เปรียบเทียบ 2 ร้าน · วันนี้</h3><div class="row g8"><button class="btn bo sm" onclick="ovSet('store','shabu')">ดูร้านชาบู ${ic("arrow", 14)}</button><button class="btn bo sm" onclick="ovSet('store','bbq')">ดูร้านปิ้งย่าง ${ic("arrow", 14)}</button></div></div>
 <table><tr><th style="width:40%">ตัวชี้วัด</th><th>${tag("shabu")}</th><th>${tag("bbq")}</th></tr>${r("ความครบตำแหน่ง", A.cov, B.cov, "%")}${r("พนักงานตามตาราง", A.staff, B.staff, " คน")}${r("มาทำงานแล้ว", A.pres, B.pres, " คน")}${r("มาสาย", A.late, B.late, " คน")}${r("ตำแหน่งที่ยังขาดคน", A.short, B.short, " ตำแหน่ง")}${r("ลา/ขาดที่ยังไม่มีคนแทน", A.ev, B.ev, " คน")}${r("ค่าแรงพาร์ทไทม์สัปดาห์นี้ (ประมาณ)", fm(ptTotal("shabu")), fm(ptTotal("bbq")))}</table></div>`;
}
function syncTime() {
  S.lastSync = nowS();
  render();
  M({
    t: "ok",
    title: "ซิงก์เวลาเซิร์ฟเวอร์แล้ว",
    desc: "เวลาบันทึกเข้า-ออกงานทุกเครื่องตรงกับเซิร์ฟเวอร์ (" + S.lastSync + ")",
  });
}
