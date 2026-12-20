/* ============ LANDING + LOGIN ============ */
function landing() {
  return `<div class="landing"><div class="blob" style="width:520px;height:520px;background:var(--or);opacity:.12;top:-180px;right:-140px"></div><div class="blob" style="width:420px;height:420px;background:var(--sky);bottom:-160px;left:-120px;opacity:.7"></div>
 <div style="position:relative;z-index:1;text-align:center"><div class="logo" style="justify-content:center;color:var(--br);margin-bottom:18px"><b style="width:52px;height:52px;font-size:22px;border-radius:14px">26</b></div>
 <h1 style="font-size:40px">26 STAFF</h1><p class="muted s16" style="margin:6px 0 32px">ระบบจัดการตารางเวลาพนักงาน · ร้านชาบู & ร้านปิ้งย่าง</p>
 <div class="row g20 wrap" style="justify-content:center">${[
   ["exec", "ผู้บริหาร", "ดูภาพรวม 2 ร้าน ยอดค่าแรง และอนุมัติขึ้นค่าแรง", "shield"],
   ["mgr", "ผู้จัดการ", "จัดตาราง ตรวจเข้างาน รับแจ้งลา ประเมิน และค่าแรง", "users"],
   ["emp", "พนักงาน", "บันทึกเข้างานด้วยกล้อง ดูตาราง และแจ้งลา", "user"],
 ]
   .map(
     ([r, t, d, i]) =>
       `<button class="rolecard" onclick="set({role:'${r}',page:'login'})"><span class="icn" style="margin:0">${ic(i, 24)}</span><h3 class="k" style="font-size:22px;font-weight:600">${t}</h3><span class="muted">${d}</span><span class="link mt8">เข้าสู่ระบบ ${ic("arrow", 16)}</span></button>`,
   )
   .join("")}</div>
 <p class="notice">Prototype · ข้อมูลทั้งหมดเป็นข้อมูลตัวอย่าง · กรอกอะไรก็ได้เพื่อเข้าสู่ระบบ</p></div></div>`;
}
function login() {
  const r = S.role;
  const L = {
    exec: ["ผู้บริหาร", "สำหรับเจ้าของร้านและผู้บริหาร", "อีเมล", "owner@26staff.co", "รหัสผ่าน"],
    mgr: ["ผู้จัดการ", "ดูแลร้านชาบูและร้านปิ้งย่าง", "ชื่อผู้ใช้", "kamonchanok.j", "รหัสผ่าน"],
    emp: ["พนักงาน", "บันทึกเข้างาน · ดูตาราง · แจ้งลา", "รหัสพนักงาน", "SB-0103", "PIN 6 หลัก"],
  }[r];
  return `<div class="login"><div class="side"><div class="blob" style="width:420px;height:420px;background:var(--or);opacity:.25;bottom:-160px;right:-120px"></div>
 <div class="logo" style="position:relative"><b>26</b><div class="k" style="font-size:20px">26 STAFF</div></div>
 <div style="position:relative"><span class="badge b-or mb12">เข้าสู่ระบบ · ${L[0]}</span><h1 style="font-size:40px;margin-top:12px">${r === "emp" ? "พร้อมเริ่มกะ<br>วันนี้หรือยัง?" : r === "mgr" ? "จัดคนให้ครบ<br>ทุกตำแหน่ง ทุกร้าน" : "เห็นภาพรวม<br>ทั้ง 2 ร้านในที่เดียว"}</h1><p style="opacity:.8;margin-top:12px;max-width:380px">${L[1]}</p>
 <div class="row g8 mt12">${tag("shabu")}${tag("bbq")}</div></div><p class="s12" style="opacity:.6;position:relative">© 2569 26 STAFF</p></div>
 <div class="form"><div style="width:380px;max-width:100%"><button class="link mb" onclick="set({role:null})">${ic("chevL", 16)} เลือกประเภทผู้ใช้ใหม่</button>
 <h1 style="font-size:30px">เข้าสู่ระบบ${L[0]}</h1><p class="muted mb">${L[1]}</p>
 <label class="l">${L[2]}</label><input class="inp mb12" value="${L[3]}">
 <label class="l">${L[4]}</label>${r === "emp" ? `<div class="pin mb12">${[1, 2, 3, 4, 5, 6].map(() => `<input type="password" maxlength="1" value="•">`).join("")}</div>` : `<input class="inp mb12" type="password" value="password">`}
 <div class="row jb ac mb"><label class="chk s13"><input type="checkbox" checked> จดจำฉันไว้</label><button class="link s13" onclick="M({t:'forgot'})">ลืม${r === "emp" ? " PIN" : "รหัสผ่าน"}?</button></div>
 <button class="btn bp wfull" style="padding:13px" onclick="go('${r === "emp" ? "home" : "ov"}')">เข้าสู่ระบบ</button>
 <p class="notice">Prototype · กดเข้าสู่ระบบได้เลย</p></div></div></div>`;
}
