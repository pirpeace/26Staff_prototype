/* ============ NAV ============ */
const NAVS = {
  exec: [
    ["ov", "ภาพรวม", "home"],
    ["pay", "ค่าแรง · สรุป", "wallet"],
  ],
  mgr: [
    ["ov", "ภาพรวม", "home"],
    ["sched", "จัดตาราง", "cal"],
    ["att", "ตรวจเข้างาน", "camera"],
    ["leave", "การแจ้งลา", "file"],
    ["eval", "ประเมิน", "star"],
    ["pay", "ค่าแรง", "wallet"],
  ],
  emp: [
    ["home", "หน้าหลัก", "home"],
    ["clock", "บันทึกเข้างาน", "camera"],
    ["mysch", "ตารางงานของฉัน", "cal"],
    ["myleave", "แจ้งลา", "file"],
  ],
};
const WHO = { exec: ["สมชาย เจริญกิจ", "ผู้บริหาร · เจ้าของร้าน"], mgr: ["กมลชนก ใจดี", "ผู้จัดการ · ดูแล 2 ร้าน"], emp: ["ธนพล ศรีสุข", "พนักงานเสิร์ฟ · ร้านชาบู"] };
function nav() {
  const r = S.role;
  const cnt = { leave: LEAVES.filter((l) => l.st === "new").length, sched: STORES.reduce((a, s) => a + openEvents(s), 0) };
  return `<nav class="nav"><div class="logo"><b>26</b><div class="k" style="font-size:18px">26 STAFF<small style="font-family:'IBM Plex Sans Thai'">ชาบู & ปิ้งย่าง</small></div></div>
 <div class="items">${NAVS[r].map(([p, l, i]) => `<button class="it ${S.page === p ? "on" : ""}" onclick="go('${p}')">${ic(i, 17)}${l}${cnt[p] && r === "mgr" ? `<span class="cnt">${cnt[p]}</span>` : ""}</button>`).join("")}</div>
 ${(() => {
   const bc = (n) => (n ? `<span class="bcnt">${n}</span>` : "");
   return r === "emp"
     ? `<button class="iconbtn" title="การแจ้งเตือน" onclick="M({t:'noti'})">${ic("bell", 20)}${bc(myRem().filter((x) => x.sent && !x.skip).length + ruleRisk(ME).length)}</button>`
     : r === "mgr"
       ? `<button class="iconbtn" title="การแจ้งเตือน" onclick="S.mnTab='alert';M({t:'mnoti'})">${ic("bell", 20)}${bc(mgrBell())}</button>`
       : `<button class="iconbtn" title="การแจ้งเตือน" onclick="M({t:'xnoti'})">${ic("bell", 20)}${bc(execNoti().length)}</button><button class="iconbtn" title="ข้อความที่ส่งถึงผู้จัดการ" onclick="M({t:'sent'})">${ic("send", 19)}</button>`;
 })()}
 <button class="user" onclick="go('profile')">${av(WHO[r][0], "o")}<span><b>${WHO[r][0]}</b><small>${WHO[r][1]}</small></span></button>
 <button class="iconbtn" title="ออกจากระบบ" onclick="M({t:'logout'})">${ic("logout", 20)}</button></nav>`;
}
