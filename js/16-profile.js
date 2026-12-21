/* ============ PROFILE ============ */
function profile() {
  const r = S.role,
    [n, role] = WHO[r];
  const extra =
    r === "emp"
      ? [
          ["รหัสพนักงาน", "SB-0103"],
          ["ร้านต้นสังกัด", "ร้านชาบู (ช่วยร้านปิ้งย่างได้)"],
          ["ตำแหน่งหลัก", "เสิร์ฟ · พาร์ทไทม์"],
          ["อัตราค่าแรง", "38 ฿/ชม."],
          ["อายุงาน", "9 เดือน"],
        ]
      : r === "mgr"
        ? [
            ["ชื่อผู้ใช้", "kamonchanok.j"],
            ["ร้านที่ดูแล", "ร้านชาบู · ร้านปิ้งย่าง"],
            ["สิทธิ์", "จัดตาราง · รับแจ้งลา · ประเมิน · ค่าแรง"],
          ]
        : [
            ["อีเมล", "owner@26staff.co"],
            ["ร้าน", "ร้านชาบู · ร้านปิ้งย่าง"],
            ["สิทธิ์", "ดูภาพรวม · อนุมัติขึ้นค่าแรง"],
          ];
  return (
    hdr("ข้อมูลส่วนตัวและการตั้งค่าบัญชี", "โปรไฟล์ & ตั้งค่า") +
    `<div class="row g20" style="align-items:flex-start"><div class="card col g12 f1"><div class="row ac g12 mb12"><span class="av o" style="width:64px;height:64px;font-size:26px">${n[0]}</span><div><h2 class="k" style="font-size:24px">${n}</h2><span class="muted">${role}</span></div></div>
 <div class="row g12"><div class="f1"><label class="l">ชื่อ-นามสกุล</label><input id="pn" class="inp" value="${n}"></div><div class="f1"><label class="l">เบอร์โทร</label><input class="inp" value="08${r === "emp" ? "1-234-5678" : r === "mgr" ? "9-876-5432" : "2-555-0101"}"></div></div>
 ${extra.map(([k, v]) => `<div class="row jb divi" style="padding:8px 0"><span class="muted">${k}</span><b>${v}</b></div>`).join("")}
 ${r === "emp" ? `<div style="background:var(--soft);border-radius:14px;padding:14px"><b>ฟีดแบ็กล่าสุดจากผู้จัดการ</b><div class="s13 mt8">"${esc(EV[ME].fb)}"</div><div class="s12 muted mt8">รอบ ${EV[ME].st === "done" ? "ธ.ค." : "พ.ย."} 2569 · คะแนนเฉลี่ย ${evalScore(ME, "shabu").toFixed(1)}</div></div>` : ""}
 <div class="row je"><button class="btn bp" onclick="M({t:'ok',title:'บันทึกข้อมูลแล้ว',desc:'ข้อมูลโปรไฟล์ถูกอัปเดตเรียบร้อย'})">บันทึก</button></div></div>
 <div class="col" style="width:380px;flex:none"><div class="card col g12"><h3>การแจ้งเตือน</h3>${(r === "emp"
   ? [
       ["ตารางงานเปลี่ยนแปลง", 1],
       ["ผลการแจ้งลา", 1],
     ]
   : r === "mgr"
     ? [
         ["ลา / ขาด / ตำแหน่งว่าง (ด่วน)", 1],
         ["ผลอนุมัติจากผู้บริหาร", 1],
         ["ข้อความจากผู้บริหาร", 1],
       ]
     : [
         ["คำขออนุมัติจากผู้จัดการ", 1],
         ["สรุปรายวันทางอีเมล", 1],
       ]
 )
   .map(([l, on]) => `<label class="chk row jb" style="justify-content:space-between"><span>${l}</span><input type="checkbox" ${on ? "checked" : ""}></label>`)
   .join(
     "",
   )}${r === "emp" ? `<div class="divi"></div><b class="s14">เตือนก่อนเข้ากะอัตโนมัติ</b><div class="s12 muted" style="margin-top:-6px">ระบบส่งแจ้งเตือนให้เองเมื่อใกล้ถึงเวลาเข้างาน</div>${REM.map((m) => `<label class="chk row jb" style="justify-content:space-between"><span>ครั้งที่ ${REM.indexOf(m) + 1} · ก่อนเข้ากะ ${m} นาที</span><input type="checkbox" ${REMON[m] ? "checked" : ""} onchange="REMON[${m}]=this.checked;render()"></label>`).join("")}<div class="s12 muted">ผู้จัดการเป็นผู้กำหนดเวลาเตือน</div>` : r === "mgr" ? `<div class="divi"></div><div class="row jb ac"><div><b class="s14">เตือนพนักงานก่อนเข้ากะอัตโนมัติ</b><div class="s12 muted">${REM.length} ครั้ง · ก่อนเข้ากะ ${remTxt()}</div></div><button class="btn bo sm" onclick="S.remDraft=[...REM];M({t:'remset'})">${ic("edit", 14)} แก้ไข</button></div><div class="row jb ac"><div><b class="s14">กฎของร้าน (มาสาย / ขาด / ลา)</b><div class="s12 muted">เตือนเมื่อเสี่ยงโดนหักเงิน / เลิกจ้าง</div></div><button class="btn bo sm" onclick="M({t:'rules'})">${ic("edit", 14)} แก้ไข</button></div>` : ""}</div>
 <div class="card col g10"><h3>ความปลอดภัย</h3><button class="btn bo" onclick="M({t:'pw'})">${ic("lock", 16)} เปลี่ยน${r === "emp" ? " PIN" : "รหัสผ่าน"}</button><button class="btn bo" style="color:var(--rin)" onclick="M({t:'logout'})">${ic("logout", 16)} ออกจากระบบ</button></div></div></div>`
  );
}
