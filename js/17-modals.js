/* ============ MODALS ============ */
function dlg(inner, cls = "") {
  return `<div class="ov" onclick="if(event.target===this)CM()"><div class="dlg ${cls}"><button class="x" onclick="CM()">${ic("x", 16)}</button>${inner}</div></div>`;
}
const okD = (title, desc, btn = "ตกลง", fn = "CM()", err) =>
  dlg(
    `<div class="center"><span class="icn ${err ? "r" : "g"}">${ic(err ? "alert" : "check", 26)}</span><h2>${title}</h2><p class="muted">${desc || ""}</p><div class="acts"><button class="btn bp" onclick="${fn}">${btn}</button></div></div>`,
  );
function renderModal() {
  const m = S.modal,
    el = document.getElementById("modal");
  if (!m) {
    el.innerHTML = "";
    return;
  }
  let h = "";
  switch (m.t) {
    case "ok":
      h = okD(m.title, m.desc, m.btn, m.fn, m.err);
      break;
    case "logout":
      h = dlg(
        `<span class="icn r">${ic("logout", 24)}</span><h2>ออกจากระบบ?</h2><p class="muted">ข้อมูลที่ทำใน prototype จะยังอยู่จนกว่าจะรีเฟรชหน้า</p><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="stopCam();S.modal=null;set({role:null,page:'login'})">ออกจากระบบ</button></div>`,
      );
      break;
    case "forgot":
      h = dlg(
        `<span class="icn">${ic("lock", 24)}</span><h2>ลืม${S.role === "emp" ? " PIN" : "รหัสผ่าน"}</h2><p class="muted mb12">${S.role === "emp" ? "กรอกรหัสพนักงาน ระบบจะแจ้งผู้จัดการให้รีเซ็ต PIN" : "กรอกอีเมลที่ลงทะเบียน ระบบจะส่งลิงก์ตั้งรหัสผ่านใหม่"}</p><input class="inp" placeholder="${S.role === "emp" ? "SB-0103" : "อีเมล"}"><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="M({t:'ok',title:'ส่งคำขอแล้ว',desc:'${S.role === "emp" ? "ผู้จัดการจะติดต่อกลับเพื่อรีเซ็ต PIN" : "ตรวจสอบอีเมลเพื่อตั้งรหัสผ่านใหม่ภายใน 30 นาที"}'})">ส่ง</button></div>`,
      );
      break;
    case "pw":
      h = dlg(
        `<h2>เปลี่ยน${S.role === "emp" ? " PIN" : "รหัสผ่าน"}</h2><p class="muted mb12">ตั้งให้จำง่ายแต่เดายาก</p><label class="l">ปัจจุบัน</label><input type="password" class="inp mb12"><label class="l">ใหม่</label><input type="password" class="inp mb12"><label class="l">ยืนยันใหม่</label><input type="password" class="inp"><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="M({t:'ok',title:'เปลี่ยนเรียบร้อย',desc:'ใช้รหัสใหม่ในการเข้าสู่ระบบครั้งถัดไป'})">บันทึก</button></div>`,
      );
      break;
    case "date": {
      const d = [...Array(31)].map((_, i) => i + 1);
      h = dlg(
        `<h2>เลือกวันที่</h2><p class="muted mb12">ธันวาคม 2569</p><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center" class="s13">${["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"].map((x) => `<b class="muted">${x}</b>`).join("")}<span></span><span></span>${d.map((n) => `<button style="padding:8px 0;border-radius:10px;${n === 19 ? "background:var(--or);color:#fff;font-weight:700" : ""}" onclick="${n === 19 ? "CM()" : `toast('ตัวอย่างนี้มีข้อมูลเฉพาะ 19 ธ.ค.')`}">${n}</button>`).join("")}</div><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="CM()">วันนี้ (19 ธ.ค.)</button></div>`,
      );
      break;
    }
    case "report":
      h = dlg(
        `<span class="icn">${ic("download", 24)}</span><h2>ดาวน์โหลดรายงาน</h2><p class="muted mb12">เลือกช่วงเวลาและรูปแบบไฟล์</p><label class="l">ช่วงเวลา</label><select class="inp mb12"><option>สัปดาห์นี้ (13–19 ธ.ค.)</option><option>เดือนนี้ (ธ.ค. 2569)</option></select><label class="l">ร้าน</label><select class="inp mb12"><option>ทั้ง 2 ร้าน</option><option>ร้านชาบู</option><option>ร้านปิ้งย่าง</option></select><label class="l">รูปแบบ</label>${`<select class="inp"><option>PDF</option><option>Excel (.xlsx)</option></select>`}<div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="M({t:'ok',title:'ดาวน์โหลดสำเร็จ',desc:'รายงาน_26STAFF_ธ.ค.2569 พร้อมแล้ว'})">ดาวน์โหลด</button></div>`,
      );
      break;
    case "notify":
      h = dlg(
        `<span class="icn">${ic("send", 24)}</span><h2>แจ้งผู้จัดการ</h2><p class="muted mb12">ส่งข้อความถึง กมลชนก ใจดี (ผู้จัดการ)</p><div class="alert a-sky s13 mb12" style="font-weight:500">${m.row} · ${m.act}</div><label class="l">ข้อความ</label><textarea id="nmsg" class="inp">รบกวนช่วยดำเนินการ "${m.act}" ด่วนครับ</textarea><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="sendMsg()">ส่ง</button></div>`,
      );
      break;
    case "inbox":
      h = dlg(
        `<h2>ข้อความจากผู้บริหาร</h2><p class="muted mb12">สมชาย เจริญกิจ · กดเพื่อไปยังหน้าที่ต้องดำเนินการ</p><div class="col g8">${MSGS.map(
          (
            x,
          ) => `<div style="border:1.5px solid ${x.st === "unread" ? "var(--or)" : "var(--ln)"};${x.st === "unread" ? "background:var(--soft);" : ""}border-radius:14px;padding:14px" class="col g8"><div class="row jb ac"><div class="row ac g8">${av("สมชาย", "o")}<div><b class="s13">สมชาย เจริญกิจ</b><div class="s12 muted">${x.at}</div></div></div>${bd(...MST[x.st])}</div><div>${esc(x.text)}</div><div class="row ac g6 wrap"><span class="badge b-mu">${esc(x.row)}</span>${x.act !== "แจ้งทราบ" ? `<span class="badge b-or">${x.act}</span>` : ""}</div>
 <div class="row je g8">${x.st === "unread" ? `<button class="btn bo sm" onclick="msgSet(${x.id},'read');M({t:'inbox'})">รับทราบ</button>` : ""}${x.st !== "done" ? `<button class="btn bo sm" onclick="msgSet(${x.id},'done');M({t:'inbox'})">${ic("check", 14)} ดำเนินการแล้ว</button>` : ""}${msgGo(x) ? `<button class="btn bs sm" onclick="openMsg(${x.id})">ไปที่หน้า ${ic("arrow", 14)}</button>` : ""}</div></div>`,
        ).join("")}</div><div class="acts"><button class="btn bo" onclick="CM()">ปิด</button></div>`,
        "w",
      );
      break;
    case "rules": {
      const ed = S.role === "mgr";
      const D = S.ruleDraft || (S.ruleDraft = JSON.parse(JSON.stringify(RULES)));
      h = dlg(
        `<span class="icn">${ic("shield", 24)}</span><h2>กฎของร้าน · ต่อเดือน</h2><p class="muted mb12">${ed ? "กำหนดจำนวนครั้งที่ยอมรับได้ · ระบบจะเตือนพนักงานและผู้จัดการอัตโนมัติเมื่อใกล้หรือเกินกำหนด" : "ระบบจะเตือนเมื่อใกล้หรือเกินกำหนด · กฎนี้กำหนดโดยผู้จัดการ"}</p>
 <div class="col g10">${Object.entries(D)
   .map(
     ([k, r]) =>
       `<div class="rulebox"><div class="row jb ac"><b>${r.l}</b>${ed ? "" : `<span class="s13 muted">คุณ: ${rcnt(ME, k)} ${r.u}</span>`}</div><div class="rgrid"><div><label class="l">ยอมรับได้ (${r.u}/เดือน)</label>${ed ? `<input class="inp" type="number" min="0" value="${r.lim}" onchange="S.ruleDraft.${k}.lim=+this.value">` : `<div class="b">${r.lim} ${r.u}</div>`}</div><div><label class="l">เกินกำหนด</label>${ed ? `<input class="inp" value="${esc(r.pen)}" onchange="S.ruleDraft.${k}.pen=this.value">` : `<div class="b">${r.pen}</div>`}</div><div><label class="l">พิจารณาเลิกจ้างเมื่อครบ</label>${ed ? `<input class="inp" type="number" min="1" value="${r.fire}" onchange="S.ruleDraft.${k}.fire=+this.value">` : `<div class="b rin">${r.fire} ${r.u}</div>`}</div></div></div>`,
   )
   .join("")}</div>
 <div class="acts">${ed ? `<button class="btn bo" onclick="S.ruleDraft=null;CM()">ยกเลิก</button><button class="btn bp" onclick="ruleSave()">บันทึกกฎ</button>` : `<button class="btn bp" onclick="S.ruleDraft=null;CM()">ปิด</button>`}</div>`,
        "w",
      );
      break;
    }
    case "rulecase": {
      const e = E(m.id),
        R2 = Object.entries(RULES).map(([k, r]) => {
          const c = rcnt(m.id, k);
          const x = ruleRisk(m.id).find((y) => y.k === k);
          return { k, r, c, x };
        });
      h = dlg(
        `<div class="row ac g10 mb12">${av(e.n, "o")}<div><h2 style="margin:0">${e.n}</h2><div class="muted s13">${ST[e.s].name} · ${e.p} · สถิติเดือนนี้</div></div><span class="f1"></span><span style="margin-right:44px">${riskOf(m.id) !== "ok" ? bd(...RLB[riskOf(m.id)]) : bd("ok", "อยู่ในเกณฑ์")}</span></div>
 <div class="col g8">${R2.map(({ r, c, x }) => `<div class="rulebox ${x ? "rk-" + x.lv : ""}"><div class="row jb ac"><b>${r.l}</b><span class="k" style="font-size:20px">${c} <small class="s13 muted">/ ยอมรับ ${r.lim} ${r.u}</small></span></div><div class="rbar"><i style="width:${Math.min(100, (c / r.fire) * 100)}%"></i><span style="left:${(r.lim / r.fire) * 100}%"></span></div><div class="s12 muted">${x ? x.msg : "อยู่ในเกณฑ์"} · เลิกจ้างเมื่อครบ ${r.fire} ${r.u}</div></div>`).join("")}</div>
 <div class="acts"><button class="btn bo" onclick="M({t:'rules'})">${ic("shield", 16)} กฎของร้าน</button><button class="btn bp" onclick="M({t:'ok',title:'ส่งแจ้งเตือนถึงพนักงานแล้ว',desc:'${e.n} ได้รับแจ้งเรื่องเกินกฎของร้านและบทลงโทษ'})">${ic("send", 16)} แจ้งพนักงาน</button></div>`,
        "w",
      );
      break;
    }
    case "remset": {
      const d = S.remDraft;
      h =
        dlg(`<span class="icn">${ic("bell", 24)}</span><h2>ตั้งเวลาเตือนก่อนเข้ากะ</h2><p class="muted mb12">ระบบจะส่งแจ้งเตือนให้พนักงานอัตโนมัติก่อนเวลาเข้ากะ · ตั้งได้ 2–3 ครั้ง ใช้กับพนักงานทุกคน</p>
 <div class="col g10">${d.map((m, i) => `<div class="row ac g10"><b class="s14" style="width:70px">ครั้งที่ ${i + 1}</b><select class="inp f1" onchange="S.remDraft[${i}]=+this.value;M({t:'remset'})">${REMOPT.map((o) => `<option value="${o}" ${o == m ? "selected" : ""}>ก่อนเข้ากะ ${o} นาที</option>`).join("")}</select>${d.length > 2 ? `<button class="btn bo sm" title="ลบ" onclick="S.remDraft.splice(${i},1);M({t:'remset'})">${ic("x", 14)}</button>` : '<span style="width:38px"></span>'}</div>`).join("")}
 ${d.length < 3 ? `<button class="btn bo sm" style="align-self:flex-start" onclick="S.remDraft.push(${REMOPT.find((o) => !d.includes(o))});M({t:'remset'})">${ic("plus", 14)} เพิ่มการเตือน</button>` : ""}</div>
 <div class="alert mt12" style="background:var(--soft)">${ic("info", 16)}<span class="s13">ตัวอย่าง กะ 16:00 → เตือนเวลา ${[...d]
   .map(Number)
   .sort((a, b) => b - a)
   .map((m) => fromM(960 - m))
   .join(" · ")}</span></div>
 <div class="acts"><button class="btn bo" onclick="S.remDraft=null;CM()">ยกเลิก</button><button class="btn bp" onclick="remSave()">บันทึก</button></div>`);
      break;
    }
    case "mnoti": {
      const U = mgrUrgent(),
        A = mgrAppr(),
        un = MSGS.filter((x) => x.st === "unread").length,
        tb = S.mnTab || "alert";
      const body =
        tb === "alert"
          ? `<div class="nsec">ด่วน · ลา / ขาด / ตำแหน่งว่าง <span class="n">${U.length}</span></div>${U.map(nItem).join("") || '<div class="muted s13">ไม่มีเรื่องด่วน</div>'}<div class="nsec mt12">เกินกฎของร้าน · เสี่ยงหักเงิน / เลิกจ้าง <span class="n">${mgrRules().length}</span><button class="link s12" style="margin-left:auto" onclick="M({t:'rules'})">ดูกฎของร้าน</button></div>${mgrRules().map(nItem).join("") || '<div class="muted s13">ไม่มีพนักงานที่เกินกฎ</div>'}<div class="nsec mt12">การอนุมัติ</div>${A.map(nItem).join("") || '<div class="muted s13">ไม่มีรายการ</div>'}`
          : MSGS.map(
              (x) =>
                `<div class="nitem" style="${x.st === "unread" ? "border-color:var(--or);background:var(--soft)" : ""}"><div class="row jb ac"><div class="row ac g8">${av("สมชาย", "o")}<div><b class="s13">สมชาย เจริญกิจ</b><div class="s12 muted">${x.at}</div></div></div>${bd(...MST[x.st])}</div><div>${esc(x.text)}</div><div class="row ac g6 wrap"><span class="badge b-mu">${esc(x.row)}</span><span class="badge b-or">${x.act}</span></div><div class="row je g8">${x.st === "unread" ? `<button class="btn bo sm" onclick="msgSet(${x.id},'read');M({t:'mnoti'})">รับทราบ</button>` : ""}${x.st !== "done" ? `<button class="btn bo sm" onclick="msgSet(${x.id},'done');M({t:'mnoti'})">${ic("check", 14)} ดำเนินการแล้ว</button>` : ""}<button class="btn bs sm" onclick="openMsg(${x.id})">ไปที่หน้า ${ic("arrow", 14)}</button></div></div>`,
            ).join("");
      h = dlg(
        `<h2>การแจ้งเตือน</h2><p class="muted mb12 s13">แสดงเฉพาะเรื่องด่วนและผลการอนุมัติ</p><div class="seg mb12"><button class="${tb === "alert" ? "on" : ""}" onclick="S.mnTab='alert';M({t:'mnoti'})">แจ้งเตือนระบบ <span class="n">${U.length + riskList().length + A.filter((a) => a.k === "รอพิจารณา").length}</span></button><button class="${tb === "msg" ? "on" : ""}" onclick="S.mnTab='msg';M({t:'mnoti'})">ข้อความจากผู้บริหาร${un ? ` <span class="n">${un}</span>` : ""}</button></div><div class="col g8 nlist">${body}</div><div class="acts"><button class="btn bo" onclick="CM()">ปิด</button></div>`,
        "w",
      );
      break;
    }
    case "xnoti": {
      const X = execNoti();
      h = dlg(
        `<h2>การแจ้งเตือน</h2><p class="muted mb12 s13">คำขออนุมัติที่ผู้จัดการยื่นเข้ามา</p><div class="col g8 nlist">${X.map(nItem).join("") || '<div class="muted s13">ไม่มีคำขอรออนุมัติ</div>'}</div><div class="acts"><button class="btn bo" onclick="CM()">ปิด</button></div>`,
        "w",
      );
      break;
    }
    case "sent":
      h = dlg(
        `<h2>ข้อความที่ส่งถึงผู้จัดการ</h2><p class="muted mb12">ติดตามว่าผู้จัดการอ่านหรือดำเนินการแล้วหรือยัง</p><div class="col g8">${MSGS.map((x) => `<div style="border:1px solid var(--ln);border-radius:14px;padding:12px 14px" class="col g6"><div class="row jb ac"><span class="s12 muted">ส่งเมื่อ ${x.at}</span>${bd(...MST[x.st])}</div><div class="s13">${esc(x.text)}</div><span class="badge b-mu" style="align-self:flex-start">${esc(x.row)}</span></div>`).join("")}</div><div class="acts"><button class="btn bp" onclick="CM()">ปิด</button></div>`,
        "w",
      );
      break;
    case "calday": {
      const sh = shiftOn(m.y, m.m, m.d),
        lv = leaveOn(m.y, m.m, m.d);
      const dt = new Date(m.y, m.m, m.d);
      const th = MONTHS.find((x) => x.y === m.y && x.m === m.m).th;
      h =
        dlg(`<p class="muted">${DN[dt.getDay()]} ${m.d} ${th}</p><h2>${sh ? "กะ" + (sh.t === "m" ? "เช้า" : "เย็น") + " " + sh.time : "วันหยุด"}</h2><div class="row g8 mt8 mb12">${sh ? tag(sh.s) : ""}${sh && sh.help ? '<span class="tag bbq">ไปช่วยอีกร้าน</span>' : ""}</div>
  ${
    sh
      ? [
          ["ตำแหน่ง", "เสิร์ฟ"],
          ["ร้าน", ST[sh.s].name],
          ["หัวหน้ากะ", sh.s === "bbq" ? "ธีรภัทร มั่นคง" : "ปวีณา ทองดี"],
          ["เวลาทำงาน", hm(6)],
          ["ค่าแรงโดยประมาณ", fm(6 * RATE)],
        ]
          .map(([a, b]) => `<div class="row jb divi" style="padding:8px 0"><span class="muted">${a}</span><b>${b}</b></div>`)
          .join("")
      : '<p class="muted">ไม่มีกะในวันนี้</p>'
  }
  ${lv ? `<div class="alert a-red s13 mt12">${ic("file", 16)} ลา · ${lv.time} · ${lv.st === "ack" ? "ผู้จัดการรับทราบแล้ว" : "แจ้งลาแล้ว"}</div>` : ""}
  <div class="acts"><button class="btn bo" onclick="CM()">ปิด</button>${sh && !lv ? `<button class="btn bp" onclick="CM();go('myleave')">แจ้งลาวันนี้</button>` : ""}</div>`);
      break;
    }
    case "noti":
      h = dlg(
        `<h2>การแจ้งเตือน</h2><p class="muted s13">ระบบเตือนก่อนเข้ากะอัตโนมัติ ${REM.filter((m) => REMON[m]).join(" / ")} นาที · ตั้งค่าได้ที่โปรไฟล์</p><div class="col g6 mt12">${empNoti()
          .map(
            (n, i) =>
              `<div class="row g10" style="padding:12px;border-radius:12px;${n.risk ? "background:var(--rbg)" : n.rem ? "background:var(--soft)" : ""}"><span class="icn${n.risk ? " r" : ""}" style="width:38px;height:38px;margin:0">${ic(n.risk ? "alert" : n.rem ? "clock" : "bell", 18)}</span><div class="f1"><b>${n.t}</b><div class="s13 muted">${n.d}</div><div class="s12 muted">${n.time}</div></div>${n.rem && i === 0 ? `<button class="btn bp sm" style="align-self:center" onclick="CM();go('clock',{camStep:'off',camMode:'in'})">${ic("camera", 14)} บันทึกเข้างาน</button>` : ""}</div>`,
          )
          .join(
            "",
          )}</div><div class="acts"><button class="btn bo" onclick="CM()">ปิด</button><button class="btn bp" onclick="CM();go('mysch')">ดูตารางงาน</button></div>`,
      );
      break;
    case "fixpos": {
      const { s, p } = m;
      const x = SCH[s][p];
      const f = eff(s, p).length,
        miss = x.need - f;
      const evs = EVENTS.filter((e) => e.s === s && e.p === p && !e.done);
      const C = fixCands(s, p);
      const fn = (i) => E(i).n.split(" ")[0];
      const nx = fixItems(s).find((it) => it.p !== p);
      const lim = (a, k) => (m["more" + k] ? a : a.slice(0, 4)),
        more = (a, k) =>
          a.length > 4 && !m["more" + k] ? `<button class="link s13 mt8" onclick="S.modal.more${k}=1;renderModal()">ดูเพิ่มอีก ${a.length - 4} คน</button>` : "";
      const r1 = (c) =>
        `<div class="fxs ${c.k >= 3 && c.spare ? "best" : ""}">${av(E(c.i).n)}<div class="f1"><b class="s13">${E(c.i).n}</b><div class="s12 muted">ตอนนี้อยู่<b>${c.q}</b> · ทักษะ${p} ${c.k}.0</div><div class="s12 ${c.spare ? "gin" : "rin"}">${c.spare ? ic("check", 11) + " " + c.q + "ยังครบหลังย้าย" : ic("alert", 11) + " " + c.q + "จะขาด 1 คน"}</div></div>${skB(c.k)}<button class="btn ${c.k >= 3 && c.spare ? "bp" : "bo"} sm" onclick="fixDo('${s}','${p}',${c.i},'move')">${ic("move", 14)} ย้ายมา</button></div>`;
      const r2 = (c) =>
        `<div class="fxs ${c.k >= 3 ? "best" : ""}">${av(E(c.i).n)}<div class="f1"><b class="s13">${E(c.i).n}</b><div class="s12 muted">ไม่มีกะวันนี้ · แจ้งสะดวกมาทำ · ทักษะ${p} ${c.k}.0</div>${c.other ? `<span class="tag ${E(c.i).s} mt8">จาก${ST[E(c.i).s].name}</span>` : ""}</div>${skB(c.k)}<button class="btn ${c.k >= 3 ? "bp" : "bo"} sm" onclick="fixDo('${s}','${p}',${c.i},'call')">${ic("bell", 14)} เรียกมา</button></div>`;
      h = dlg(
        `<div class="row g8 mb8">${tag(s)}<span class="s13 muted">กะ${shiftOf(x.time)} ${x.time}</span></div><h2>หาคนเข้า ${p}</h2>
  ${
    miss > 0
      ? `<div class="alert a-alarm mt12">${ic("alert", 18)}<span class="f1"><b>ยังขาด ${miss} คน</b> (มี ${f}/${x.need})${evs.length ? " · " + evs.map((e) => E(e.emp).n + " " + e.kind).join(", ") : ""}</span></div>
  <div class="fxh"><b class="s15">1. ย้ายคนในกะเดียวกัน</b><span class="s12 muted">เร็วสุด · อยู่ที่ร้านแล้ว · สีเขียว = ย้ายแล้วตำแหน่งเดิมยังครบ</span></div><div class="col g8">${lim(C.inS, 1).map(r1).join("") || '<p class="s13 muted">ไม่มีคนในกะเดียวกันที่ทำตำแหน่งนี้ได้</p>'}</div>${more(C.inS, 1)}
  <div class="fxh"><b class="s15">2. เรียกคนที่ไม่มีกะวันนี้</b><span class="s12 muted">แสดงเฉพาะคนที่แจ้งว่าสะดวกมาทำวันนี้</span></div><div class="col g8">${lim(C.out, 2).map(r2).join("") || '<p class="s13 muted">ไม่มีคนที่สะดวกมาทำวันนี้</p>'}</div>${more(C.out, 2)}
  <p class="s12 muted mt12">${ic("info", 12)} เลือกคนทักษะต่ำกว่าเกณฑ์ได้ (มีป้ายเตือน) · ทุกการย้าย/เรียกจะแจ้งพนักงานทันที และกดย้อนกลับได้</p>
  <div class="acts"><button class="btn bo" onclick="CM()">ปิด</button></div>`
      : `<div class="center" style="padding:20px 0"><span class="icn g" style="margin:0 auto 12px">${ic("check", 26)}</span><h3>${p}ครบแล้ว (${f}/${x.need})</h3><p class="muted s13 mt8">${nx ? "ยังมีอีก " + fixItems(s).length + " ตำแหน่งที่ขาด" : "ไม่มีตำแหน่งที่ขาดแล้ว"}</p></div>
  <div class="acts"><button class="btn bo" onclick="CM()">ปิด</button>${nx ? `<button class="btn bp" onclick="M({t:'fixpos',s:'${s}',p:'${nx.p}'})">ไปเรื่องถัดไป · ${nx.p} ${ic("arrow", 15)}</button>` : ""}</div>`
  }`,
        "w",
      );
      break;
    }
    case "pos": {
      const { s, p } = m;
      if (!m.d) {
        m.d = { need: SCH[s][p].need, a: [...SCH[s][p].a] };
      }
      const d = m.d;
      const sug = suggest(s, p, d.a, true);
      const f = d.a.filter((i) => !isLeave(i)).length;
      const PA = pg("asg", d.a, 6, s + "|" + p, true),
        PS = pg("sug", sug, 5, s + "|" + p, true);
      h = dlg(
        `<div class="row g8 mb8">${tag(s)}</div><h2>จัดการตำแหน่ง · ${p}</h2><p class="muted mb12">${shiftOf(SCH[s][p].time) === "เช้า" ? "กะเช้า" : "กะเย็น"} ${SCH[s][p].time} · ${DATE}</p>
  <div class="row jb ac" style="background:var(--soft);border-radius:14px;padding:14px"><div><b>จำนวนคนที่ต้องการ</b><div class="s12 muted">กด − / + เพื่อปรับตามยอดจอง</div></div><div class="steprow"><button class="step" onclick="S.modal.d.need=Math.max(1,S.modal.d.need-1);renderModal()">−</button><b class="k" style="font-size:22px;width:24px;text-align:center">${d.need}</b><button class="step p" onclick="S.modal.d.need=Math.min(15,S.modal.d.need+1);renderModal()">+</button></div></div>
  <div class="row jb ac mt12 mb8"><b>จัดแล้ว (${f}/${d.need})</b>${f > d.need ? bd("info", "เกิน " + (f - d.need) + " คน") : f === d.need ? bd("ok", "ครบ") : `<span class="badge b-or">ขาด ${d.need - f}</span>`}</div>
  ${PA.items.map((i) => `<div class="row ac g10 divi" style="padding:8px 0">${av(E(i).n)}<div class="f1"><b class="s13">${E(i).n}</b><div class="row ac g6"><span class="s12 muted">${E(i).p}</span>${E(i).s !== s ? `<span class="tag ${E(i).s}">จาก${ST[E(i).s].name}</span>` : ""}${isLeave(i) ? bd("warn", "ลา") : ""}</div></div>${skB(E(i).sk[p] || 0)}<button class="step" style="width:30px;height:30px;font-size:14px" title="นำออก" onclick="S.modal.d.a=S.modal.d.a.filter(x=>x!==${i});renderModal()">${ic("x", 14)}</button></div>`).join("") || '<p class="s13 muted">ยังไม่มีคน</p>'}${PA.bar}
  <div class="mt12 mb8"><b>รายชื่อแนะนำ</b> <span class="s12 muted">ว่างในกะนี้ · เรียงตามทักษะตำแหน่ง${p} · ${sug.length} คน</span></div>
  <div class="col g8">${PS.items.map((e) => `<div class="row ac g10" style="border:1px solid var(--ln);border-radius:14px;padding:10px 12px">${av(e.n)}<div class="f1"><b class="s13">${e.n}</b><div class="s12 muted">ว่างกะนี้ · ทักษะ${p} ${e.sk[p] || 0 ? e.sk[p] + ".0" : "— ยังไม่เคยทำ"}</div>${e.s !== s ? `<span class="tag ${e.s} mt8">จาก${ST[e.s].name}</span>` : ""}</div>${skB(e.sk[p] || 0)}${(e.sk[p] || 0) >= 3 ? `<button class="btn bo sm" style="color:var(--ink);border-color:var(--or)" onclick="posAdd(${e.id})">${ic("plus", 14)} เพิ่ม</button>` : `<button class="btn bo sm" title="ทักษะต่ำกว่าเกณฑ์ · เพิ่มเพื่อฝึกงานได้" onclick="posAdd(${e.id})">${ic("plus", 14)} เพิ่ม (ฝึกงาน)</button>`}</div>`).join("") || '<p class="s13 muted">ไม่มีคนว่างในกะนี้ · ลองดูแท็บ "ปรับเปลี่ยนหน้างาน" เพื่อย้ายคน</p>'}</div>${PS.bar}<p class="s12 muted mt8">${ic("info", 12)} คนที่ทักษะต่ำกว่าเกณฑ์ยังเพิ่มได้ (เช่น ให้มาฝึกงาน) · ระบบจะแสดงป้ายเตือนไว้ให้</p>
  <div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="savePos()">บันทึก</button></div>`,
        "w",
      );
      break;
    }
    case "sub": {
      const ev = EVENTS.find((x) => x.id === m.ev);
      const cands = suggest(ev.s, ev.p);
      const PC = pg("sub", cands, 5, "ev" + ev.id, true);
      h = dlg(
        `<div class="row g8 mb8">${tag(ev.s)}</div><h2>เลือกคนแทน</h2><p class="muted mb12">${E(ev.emp).n} · ${ev.p} · ${ev.kind}</p><div class="col g8">${
          PC.items
            .map((e) => {
              const ok = e.sk[ev.p] >= 3;
              return `<button class="li" ${ok ? "" : "disabled"} style="border:1.5px solid ${m.pick === e.id ? "var(--or)" : "var(--ln)"};${m.pick === e.id ? "background:var(--soft)" : ""}" onclick="S.modal.pick=${e.id};renderModal()">${av(e.n)}<div class="f1"><b class="s13">${e.n}</b><div class="s12 muted">${e.p} · ทักษะ${ev.p} ${e.sk[ev.p]}.0 ${e.s !== ev.s ? "· จาก" + ST[e.s].name : ""}</div></div>${skB(e.sk[ev.p])}</button>`;
            })
            .join("") || '<p class="muted">ไม่มีคนว่างที่ทักษะถึงเกณฑ์</p>'
        }</div>${PC.bar}<p class="s12 muted mt12">${ic("info", 12)} ระบบให้เลือกได้เฉพาะคนที่ทักษะถึงเกณฑ์</p><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" ${m.pick ? "" : "disabled"} onclick="doSub(${ev.id},${m.pick})">ยืนยันคนแทน</button></div>`,
      );
      break;
    }
    case "photo": {
      const e = E(m.id),
        a = ATT[m.id];
      h = dlg(
        `<h2>${e.n}</h2><p class="muted mb12">รูปบันทึกเข้างาน · ${DATE} ${a.in}</p><div class="cam" style="margin-bottom:12px">${m.id === ME && S.photo ? `<img src="${S.photo}">` : '<div class="fake"><div class="hd"></div><div class="bd"></div></div>'}<span class="chip" style="bottom:12px;left:12px;background:rgba(73,37,30,.8)">${ic("pin", 13)} ${ST[e.s].name} · ${a.in}</span></div>${bd(...STL[a.st])}<div class="acts"><button class="btn bo" onclick="M({t:'edittime',id:${m.id}})">แก้เวลา</button><button class="btn bp" onclick="CM()">ปิด</button></div>`,
        "w",
      );
      break;
    }
    case "edittime": {
      const a = ATT[m.id];
      h = dlg(
        `<span class="icn">${ic("edit", 24)}</span><h2>แก้เวลาเข้า-ออก</h2><p class="muted mb12">${E(m.id).n} · ${DATE}</p><div class="row g12 mb12"><div class="f1"><label class="l">เวลาเข้า</label><input id="ti" type="time" class="inp" value="${a.in || "16:00"}"></div><div class="f1"><label class="l">เวลาออก</label><input id="to" type="time" class="inp" value="${a.out || ""}"></div></div><label class="l">เหตุผล</label><input id="tr" class="inp" placeholder="เช่น เครื่องบันทึกขัดข้อง ตรวจจากกล้องหน้าร้านแล้ว"><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="saveTime(${m.id})">บันทึก</button></div>`,
      );
      break;
    }
    case "remind":
      h = dlg(
        `<span class="icn">${ic("bell", 24)}</span><h2>เตือนให้บันทึกเข้างาน</h2><p class="muted">ระบบส่งแจ้งเตือนอัตโนมัติถึง ${E(m.id).n} แล้ว ${REM.length} ครั้ง (${remTxt()}ก่อนเข้ากะ) · กดส่งเพื่อเตือนซ้ำอีกครั้ง</p><button class="link s13 mt8" onclick="S.remDraft=[...REM];M({t:'remset'})">${ic("edit", 14)} แก้ไขเวลาเตือนอัตโนมัติ</button><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="M({t:'ok',title:'ส่งการเตือนแล้ว',desc:'พนักงานจะได้รับแจ้งเตือนทันที'})">ส่งเตือน</button></div>`,
      );
      break;
    case "lvsub": {
      const l = LEAVES.find((x) => x.id === m.id);
      const e = E(l.emp);
      const today = l.date === DATE,
        b = busy();
      const cands = EMP.filter(
        (c) =>
          c.id !== e.id &&
          (c.sk[e.p] || 0) > 0 &&
          avOn(c.id, l.date) &&
          !LEAVES.some((o) => o.emp === c.id && o.date === l.date) &&
          !(today && (b.has(c.id) || isLeave(c.id))),
      ).sort((x, y) => (y.sk[e.p] || 0) - (x.sk[e.p] || 0) || (x.s === e.s ? -1 : 1));
      const PC = pg("lvsub", cands, 5, "l" + l.id, true);
      h = dlg(
        `<div class="row g8 mb8">${tag(e.s)}</div><h2>จัดคนแทน</h2><p class="muted mb12">${e.n} · ${e.p} · ${l.date} · ${l.time}</p><div class="alert a-sky s13 mb12" style="font-weight:400">${ic("info", 16)}<span>แสดงเฉพาะคนที่<b>แจ้งว่าสะดวกมาทำ</b>ในวันที่ลา (${wdays(
          l.date,
        )
          .map((w) => "วัน" + w + ".")
          .join(" + ")}) ไม่ได้ลาเองในวันนั้น${today ? " และไม่มีกะวันนี้" : ""} · ${cands.length} คน</span></div><div class="col g8">${
          PC.items
            .map((c) => {
              const ok = c.sk[e.p] >= 3;
              return `<button class="li" style="border:1.5px solid ${m.pick === c.id ? "var(--or)" : "var(--ln)"};${m.pick === c.id ? "background:var(--soft)" : ""}" onclick="S.modal.pick=${c.id};renderModal()">${av(c.n)}<div class="f1"><b class="s13">${c.n}</b><div class="s12 muted">${ic("check", 12)} สะดวกมาทำ · ${c.p} · ทักษะ${e.p} ${c.sk[e.p]}.0 ${c.s !== e.s ? "· จาก" + ST[c.s].name : ""}</div></div>${skB(c.sk[e.p])}</button>`;
            })
            .join("") || '<p class="muted s13">ยังไม่มีพนักงานที่แจ้งว่าสะดวกในวันนั้น · ลองส่งข้อความถามในกลุ่มพนักงาน</p>'
        }</div>${PC.bar}${m.pick && E(m.pick).sk[e.p] < 3 ? `<p class="s12 rin mt8">${ic("alert", 12)} ${E(m.pick).n} ทักษะ${e.p}ต่ำกว่าเกณฑ์ · เลือกได้ แต่ควรมีคนช่วยดูหน้างาน</p>` : ""}<div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" ${m.pick ? "" : "disabled"} onclick="lvSubOk(${l.id})">ยืนยันคนแทน</button></div>`,
      );
      break;
    }
    case "evalConfirm": {
      const cr = criteria(m.id);
      h = dlg(
        `<span class="icn ${cr.n === 3 ? "g" : ""}">${ic("star", 24)}</span><h2>บันทึกผลประเมิน?</h2><p class="muted">ระบบเช็กเกณฑ์ 3 ข้อแล้ว: ${E(m.id).n} ผ่าน ${cr.n}/3 ${cr.n === 3 ? "ผลจะถูกส่งไปพิจารณาขึ้นค่าแรงในหน้าค่าแรง" : ""} และพนักงานจะเห็นฟีดแบ็กในโปรไฟล์</p><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="commitEval(${m.id})">บันทึก</button></div>`,
      );
      break;
    }
    case "paydet": {
      const r = payRows(E(m.id).t, "all").find((x) => x.e.id === m.id);
      const pt = r.e.t === "pt";
      h =
        dlg(`<div class="row g8 mb8">${tag(r.e.s)}${bd("mu", pt ? "พาร์ทไทม์ · 13–19 ธ.ค. 2569" : "ประจำ · ธ.ค. 2569")}</div><h2>${r.e.n}</h2><p class="muted mb12">ที่มาของยอดจ่ายรอบนี้</p>
  <div style="background:var(--cr);border-radius:14px;padding:12px 16px">${[[pt ? `เวลาทำงาน ${hm(r.h)} × ${r.rt} ฿/ชม.` : "เงินเดือน", fm(r.gross)], ["หักมาสาย", r.late ? "−" + fm(r.late) : "฿0"], ...(BRK[m.id] || []).map((b) => ["หักของแตก · " + b.item, "−" + fm(b.amt)]), ...(BRK[m.id] ? [] : [["หักของแตก", "฿0"]])].map(([a, b]) => `<div class="row jb" style="padding:6px 0"><span>${a}</span><b class="${b.startsWith("−") ? "ink" : ""}">${b}</b></div>`).join("")}<div class="row jb ac" style="padding-top:10px;border-top:1px solid var(--ln2);margin-top:6px"><b>ยอดสุทธิ</b><span class="k ink" style="font-size:24px">${fm(r.net)}</span></div></div>
  ${r.miss ? `<div class="alert a-red s13 mt12">${ic("alert", 16)} ${r.miss} · ชั่วโมงอาจไม่ครบ</div>` : ""}${r.raise ? `<div class="alert a-ok s13 mt12">${ic("check", 16)} ผ่านเกณฑ์ 3/3 · อยู่ในรายการพิจารณาขึ้นค่าแรง</div>` : ""}
  <div class="acts">${r.miss ? `<button class="btn bo" onclick="M({t:'fix',id:${m.id}})">แก้เวลา</button>` : ""}<button class="btn bp" onclick="CM()">ปิด</button></div>`);
      break;
    }
    case "fix": {
      const miss = Object.keys(MISS).map(Number);
      h = dlg(
        `<span class="icn">${ic("edit", 24)}</span><h2>แก้เวลาที่ไม่ครบ</h2><p class="muted mb12">${miss.length} รายการต้องแก้ก่อนยืนยันจ่าย · ตรวจสอบจากรูปบันทึกเข้างานได้</p><label class="l">พนักงาน</label><select id="fe" class="inp mb12">${miss.map((i) => `<option value="${i}" ${i === m.id ? "selected" : ""}>${E(i).n} · ${MISS[i]}</option>`).join("")}</select><div class="row g12 mb12"><div class="f1"><label class="l">เวลาเข้า</label><input type="time" class="inp" value="15:58"></div><div class="f1"><label class="l">เวลาออก</label><input type="time" class="inp" value="22:04"></div></div><label class="l">เหตุผล</label><input class="inp" value="ลืมกดออกงาน ตรวจสอบจากกล้องหน้าร้านแล้ว"><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="fixTime()">บันทึกเวลา</button></div>`,
        "w",
      );
      break;
    }
    case "brk":
      h = dlg(
        `<span class="icn">${ic("box", 24)}</span><h2>บันทึกของแตก / เสียหาย</h2><p class="muted mb12">ยอดจะถูกหักจากค่าแรงรอบนี้ของพนักงาน</p><label class="l">พนักงาน</label><select id="be" class="inp mb12">${EMP.map((e) => `<option value="${e.id}">${e.n} · ${ST[e.s].name}</option>`).join("")}</select><label class="l">รายการ</label><input id="bi" class="inp mb12" placeholder="เช่น หม้อชาบูสแตนเลส 1 ใบ"><div class="row g12"><div class="f1"><label class="l">มูลค่า (บาท)</label><input id="ba" type="number" class="inp" placeholder="0"></div><div class="f1"><label class="l">วันที่</label><input class="inp" value="19 ธ.ค. 2569"></div></div><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="saveBrk()">บันทึก</button></div>`,
        "w",
      );
      break;
    case "raiseMgr": {
      const r = RAISES.find((x) => x.id === m.id);
      h = m.ok
        ? dlg(
            `<div class="center"><span class="icn g">${ic("check", 24)}</span><h2>อนุมัติและส่งผู้บริหาร?</h2><p class="muted">ข้อเสนอขึ้นค่าแรง ${E(r.emp).n} (${r.to}) พร้อมเหตุผลผ่านเกณฑ์ 3/3 จะถูกส่งให้ผู้บริหารอนุมัติขั้นสุดท้าย</p></div><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bs" onclick="RAISES.find(x=>x.id===${r.id}).st='exec';render();M({t:'ok',title:'ส่งให้ผู้บริหารแล้ว',desc:'ลองเข้าสู่ระบบเป็นผู้บริหารเพื่ออนุมัติ เมื่ออนุมัติ ค่าแรงใหม่จะมีผลรอบถัดไป'})">อนุมัติ & ส่ง</button></div>`,
          )
        : dlg(
            `<span class="icn r">${ic("x", 24)}</span><h2>ไม่อนุมัติขึ้นค่าแรง</h2><p class="muted mb12">${E(r.emp).n} · ระบุเหตุผลเพื่อบันทึกในประวัติ</p><textarea class="inp" placeholder="เช่น รอครบรอบประเมินถัดไป"></textarea><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bs" onclick="RAISES.find(x=>x.id===${r.id}).st='rejected';render();M({t:'ok',title:'บันทึกผลแล้ว',desc:'ระบบบันทึกเหตุผลไว้ในประวัติ'})">ยืนยัน</button></div>`,
          );
      break;
    }
    case "raiseExec": {
      const r = RAISES.find((x) => x.id === m.id);
      h = dlg(
        `<div class="center"><span class="icn ${m.ok ? "g" : "r"}">${ic(m.ok ? "check" : "x", 24)}</span><h2>${m.ok ? "อนุมัติขึ้นค่าแรง?" : "ไม่อนุมัติขึ้นค่าแรง?"}</h2><p class="muted mb12">${E(r.emp).n} · ${r.from} → ${r.to}</p></div>${m.ok ? "" : '<textarea class="inp" placeholder="เหตุผล (แจ้งกลับผู้จัดการ)"></textarea>'}<div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn ${m.ok ? "bp" : "bs"}" onclick="RAISES.find(x=>x.id===${r.id}).st='${m.ok ? "approved" : "rejected"}';render();M({t:'ok',title:'${m.ok ? "อนุมัติขึ้นค่าแรงแล้ว" : "แจ้งผลแล้ว"}',desc:'${m.ok ? "ค่าแรงใหม่มีผลรอบจ่ายถัดไป และแจ้งผู้จัดการแล้ว" : "ผู้จัดการได้รับเหตุผลแล้ว"}'})">${m.ok ? "อนุมัติ" : "ยืนยัน"}</button></div>`,
      );
      break;
    }
    case "payconfirm": {
      const rows = payRows(S.payType, "all");
      const tot = (k) => rows.reduce((a, r) => a + r[k], 0);
      h = dlg(
        `<span class="icn">${ic("wallet", 24)}</span><h2>ยืนยันจ่ายค่าแรง?</h2><p class="muted mb12">${S.payType === "pt" ? "พาร์ทไทม์ · รอบ 13–19 ธ.ค. 2569" : "ประจำ · รอบ ธันวาคม 2569"} · ทั้ง 2 ร้าน</p>${[
          ["จำนวนพนักงาน", rows.length + " คน"],
          ["เวลาทำงานรวม", hm(tot("h"))],
          ["ยอดหักรวม", "−" + fm(tot("ded"))],
        ]
          .map(([a, b]) => `<div class="row jb divi" style="padding:8px 0"><span>${a}</span><b>${b}</b></div>`)
          .join(
            "",
          )}<div class="row jb ac" style="padding:10px 0"><b>ยอดจ่ายสุทธิ</b><span class="k ink" style="font-size:24px">${fm(tot("net"))}</span></div><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="PAID[S.payType]=true;render();M({t:'ok',title:'บันทึกเป็นประวัติรอบจ่ายแล้ว',desc:'ส่งยอดสรุปให้ผู้บริหารแล้ว'})">ยืนยันจ่าย</button></div>`,
      );
      break;
    }
    case "payhist": {
      const T = S.payType;
      h = dlg(
        `<h2>ประวัติรอบจ่าย</h2><p class="muted mb12">${T === "pt" ? "พาร์ทไทม์ · รายสัปดาห์" : "ประจำ · รายเดือน"}</p><div class="col g8">${[
          [T === "pt" ? "13–19 ธ.ค." : "ธ.ค.", payRows(T, "all").reduce((a, r) => a + r.net, 0), !PAID[T]],
          ...PAYHIST[T].slice()
            .reverse()
            .map((x) => [x[0], x[1], false]),
        ]
          .map(
            ([l, v, cur]) =>
              `<div class="row ac g10" style="border:1px solid var(--ln);border-radius:12px;padding:10px 14px;${cur ? "background:var(--soft)" : ""}"><b class="f1">${l}</b><span>${fm(v)}</span>${cur ? bd("warn", "รอยืนยัน") : bd("ok", "จ่ายแล้ว")}</div>`,
          )
          .join("")}</div><div class="acts"><button class="btn bp" onclick="CM()">ปิด</button></div>`,
      );
      break;
    }
  }
  el.innerHTML = h;
}
function sendMsg() {
  const m = S.modal;
  const t = val("nmsg");
  if (!t) return toast("กรุณาพิมพ์ข้อความ");
  MSGS.unshift({ id: Date.now(), text: t, row: m.row, act: m.act, s: m.s || "shabu", at: now(), st: "unread" });
  S.modal = {
    t: "ok",
    title: "ส่งข้อความแล้ว",
    desc: 'ผู้จัดการจะเห็นที่ไอคอนกระดิ่งบนแถบเมนู ติดตามสถานะได้ที่ไอคอน "ข้อความที่ส่ง" มุมขวาบน',
    btn: "ดูข้อความที่ส่ง",
    fn: "M({t:'sent'})",
  };
  render();
}
function posUnadd(i) {
  const m = S.modal;
  if (!m || m.t !== "pos") return;
  m.d.a = m.d.a.filter((x) => x !== i);
  renderModal();
  toast("นำ " + E(i).n.split(" ")[0] + " ออกแล้ว", { ty: "info" });
}
function posAdd(i) {
  const m = S.modal,
    d = m.d;
  if (d.a.includes(i)) return;
  d.a.push(i);
  renderModal();
  const f = d.a.filter((x) => !isLeave(x)).length,
    k = E(i).sk[m.p] || 0,
    nm = E(i).n.split(" ")[0];
  if (f > d.need) toast(`คนเกินแล้ว · ${m.p} ${f}/${d.need} คน (เกิน ${f - d.need})` + (k < 3 ? ` · ${nm} ฝึกงาน` : ""), { ty: "over", undo: `posUnadd(${i})` });
  else if (f === d.need) toast(`จัดคนครบแล้ว · ${m.p} ${f}/${d.need} คน` + (k < 3 ? ` (${nm} ฝึกงาน)` : ""), { undo: `posUnadd(${i})` });
  else if (k < 3) toast(`เพิ่ม ${nm} แล้ว · ทักษะต่ำกว่าเกณฑ์ (ฝึกงาน) · ยังขาด ${Math.max(0, d.need - f)}`, { undo: `posUnadd(${i})` });
  else toast(`เพิ่ม ${nm} แล้ว · ยังขาด ${Math.max(0, d.need - f)} คน`, { undo: `posUnadd(${i})` });
}
function savePos() {
  const { s, p, d } = S.modal;
  SCH[s][p].need = d.need;
  const before = SCH[s][p].a;
  d.a.forEach((i) => {
    const o = posOf(i);
    if (o && !(o.s === s && o.p === p)) SCH[o.s][o.p].a = SCH[o.s][o.p].a.filter((x) => x !== i);
  });
  SCH[s][p].a = d.a;
  const added = d.a.filter((i) => !before.includes(i));
  if (added.length) LOG.push({ s, t: `เพิ่ม ${added.map((i) => E(i).n.split(" ")[0]).join(", ")} → ${p}`, at: now() });
  S.modal = { t: "ok", title: "อัปเดตตาราง" + ST[s].name + "แล้ว", desc: `${p}: จัดแล้ว ${eff(s, p).length}/${d.need} · แจ้งพนักงานที่เกี่ยวข้องแล้ว` };
  render();
  if (!shortCount(s)) toast("จัดคนครบทุกตำแหน่งแล้ว · " + ST[s].name);
}
function doSub(evId, pick) {
  const ev = EVENTS.find((x) => x.id === evId);
  const A = SCH[ev.s][ev.p].a;
  A[A.indexOf(ev.emp)] = pick;
  ev.done = true;
  ev.sub = pick;
  LOG.push({ s: ev.s, t: `${E(pick).n.split(" ")[0]} แทน ${E(ev.emp).n.split(" ")[0]} (${ev.p})`, at: now() });
  ATT[pick] = ATT[pick] || { st: "none" };
  S.modal = { t: "ok", title: "อัปเดตตาราง" + ST[ev.s].name + "แล้ว", desc: `${E(pick).n} เข้าแทน ${E(ev.emp).n} ตำแหน่ง${ev.p} · ส่งแจ้งเตือนแล้ว` };
  render();
}
function saveTime(id) {
  const i = val("ti"),
    o = val("to");
  const a = ATT[id];
  a.in = i;
  if (o) a.out = o;
  const mins = +i.slice(0, 2) * 60 + +i.slice(3) - parseInt(posOf(id) ? SCH[posOf(id).s][posOf(id).p].time : "16") * 60;
  if (mins <= 5) {
    a.st = "ok";
    delete a.min;
  } else {
    a.st = "late";
    a.min = mins;
  }
  S.modal = { t: "ok", title: "แก้เวลาแล้ว", desc: "ระบบคำนวณสถานะและชั่วโมงใหม่ให้อัตโนมัติ" };
  render();
}
function fixTime() {
  const id = +val("fe");
  delete MISS[id];
  if (PH[id] != null) PH[id] += 6;
  S.modal = { t: "ok", title: "แก้เวลาแล้ว", desc: `${E(id).n} · ระบบคำนวณชั่วโมงและค่าแรงใหม่ให้อัตโนมัติ` };
  render();
}
function saveBrk() {
  const id = +val("be"),
    it = val("bi"),
    amt = +val("ba");
  if (!it || !amt) return toast("กรอกรายการและมูลค่า");
  (BRK[id] = BRK[id] || []).push({ item: it, amt, date: "19 ธ.ค." });
  S.modal = { t: "ok", title: "บันทึกของแตกแล้ว", desc: `หัก ${fm(amt)} จาก ${E(id).n} · แสดงในรายการจ่ายแล้ว` };
  render();
}
function commitEval(id) {
  const ev = EV[id];
  ev.st = "done";
  const cr = criteria(id);
  const e = E(id);
  if (cr.n === 3 && !RAISES.some((r) => r.emp === id && r.st !== "rejected")) {
    const pt = e.t === "pt";
    RAISES.push({
      id: RAISES.length + 1,
      emp: id,
      from: pt ? prate(id) + " ฿/ชม." : SAL[id].toLocaleString() + " ฿/เดือน",
      to: pt ? prate(id) + 4 + " ฿/ชม. (+" + (400 / prate(id)).toFixed(1) + "%)" : Math.round((SAL[id] * 1.06) / 100) * 100 + " ฿/เดือน (+6%)",
      why: `ผ่านเกณฑ์ครบ 3 ข้อ ทักษะ ${cr.sc.toFixed(1)} แต้มเข้างาน ${cr.pt}`,
      st: "mgr",
      crit: ["ทักษะ " + cr.sc.toFixed(1), "แต้มเข้างาน " + cr.pt, "อายุงาน " + e.ten + " เดือน"],
    });
    S.modal = {
      t: "ok",
      title: "บันทึกผลประเมินแล้ว",
      desc: "ผ่านเกณฑ์ 3/3 · ส่งไปพิจารณาขึ้นค่าแรงในหน้าค่าแรงแล้ว",
      btn: "ไปหน้าค่าแรง",
      fn: `CM();go('pay',{payType:'${e.t}',payTab:'raise'})`,
    };
  } else S.modal = { t: "ok", title: "บันทึกผลประเมินแล้ว", desc: cr.n === 3 ? "อยู่ในรายการพิจารณาขึ้นค่าแรงแล้ว" : `ผ่าน ${cr.n}/3 · ยังไม่ส่งพิจารณาขึ้นค่าแรง` };
  render();
}
