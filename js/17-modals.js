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
          .map(
            ([a, b]) =>
              `<div class="row jb divi" style="padding:8px 0"><span class="muted">${a}</span><b>${b}</b></div>`,
          )
          .join("")
      : '<p class="muted">ไม่มีกะในวันนี้</p>'
  }
  ${lv ? `<div class="alert a-red s13 mt12">${ic("file", 16)} ลา · ${lv.time} · ${lv.st === "ack" ? "ผู้จัดการรับทราบแล้ว" : "แจ้งลาแล้ว"}</div>` : ""}
  <div class="acts"><button class="btn bo" onclick="CM()">ปิด</button>${sh && !lv ? `<button class="btn bp" onclick="CM();go('myleave')">แจ้งลาวันนี้</button>` : ""}</div>`);
      break;
    }
    case "noti":
      h = dlg(
        `<h2>การแจ้งเตือน</h2><div class="col g6 mt12">${NOTI.map((n, i) => `<div class="row g10" style="padding:12px;border-radius:12px;${i === 0 ? "background:var(--soft)" : ""}"><span class="icn" style="width:38px;height:38px;margin:0">${ic("bell", 18)}</span><div class="f1"><b>${n.t}</b><div class="s13 muted">${n.d}</div><div class="s12 muted">${n.time}</div></div></div>`).join("")}</div><div class="acts"><button class="btn bo" onclick="CM()">ปิด</button><button class="btn bp" onclick="CM();go('mysch')">ดูตารางงาน</button></div>`,
      );
      break;
    case "pos": {
      const { s, p } = m;
      if (!m.d) {
        m.d = { need: SCH[s][p].need, a: [...SCH[s][p].a] };
      }
      const d = m.d;
      const sug = suggest(s, p, d.a);
      const f = d.a.filter((i) => !isLeave(i)).length;
      const PA = pg("asg", d.a, 6, s + "|" + p, true),
        PS = pg("sug", sug, 5, s + "|" + p, true);
      h = dlg(
        `<div class="row g8 mb8">${tag(s)}</div><h2>จัดการตำแหน่ง · ${p}</h2><p class="muted mb12">${shiftOf(SCH[s][p].time) === "เช้า" ? "กะเช้า" : "กะเย็น"} ${SCH[s][p].time} · ${DATE}</p>
  <div class="row jb ac" style="background:var(--soft);border-radius:14px;padding:14px"><div><b>จำนวนคนที่ต้องการ</b><div class="s12 muted">กด − / + เพื่อปรับตามยอดจอง</div></div><div class="steprow"><button class="step" onclick="S.modal.d.need=Math.max(1,S.modal.d.need-1);renderModal()">−</button><b class="k" style="font-size:22px;width:24px;text-align:center">${d.need}</b><button class="step p" onclick="S.modal.d.need=Math.min(15,S.modal.d.need+1);renderModal()">+</button></div></div>
  <div class="row jb ac mt12 mb8"><b>จัดแล้ว (${f}/${d.need})</b>${f >= d.need ? bd("ok", "ครบ") : `<span class="badge b-or">ขาด ${d.need - f}</span>`}</div>
  ${PA.items.map((i) => `<div class="row ac g10 divi" style="padding:8px 0">${av(E(i).n)}<div class="f1"><b class="s13">${E(i).n}</b><div class="row ac g6"><span class="s12 muted">${E(i).p}</span>${E(i).s !== s ? `<span class="tag ${E(i).s}">จาก${ST[E(i).s].name}</span>` : ""}${isLeave(i) ? bd("warn", "ลา") : ""}</div></div>${skB(E(i).sk[p] || 0)}<button class="step" style="width:30px;height:30px;font-size:14px" title="นำออก" onclick="S.modal.d.a=S.modal.d.a.filter(x=>x!==${i});renderModal()">${ic("x", 14)}</button></div>`).join("") || '<p class="s13 muted">ยังไม่มีคน</p>'}${PA.bar}
  <div class="mt12 mb8"><b>รายชื่อแนะนำ</b> <span class="s12 muted">ว่างในกะนี้ · เรียงตามทักษะตำแหน่ง${p} · ${sug.length} คน</span></div>
  <div class="col g8">${PS.items.map((e) => `<div class="row ac g10" style="border:1px solid var(--ln);border-radius:14px;padding:10px 12px">${av(e.n)}<div class="f1"><b class="s13">${e.n}</b><div class="s12 muted">ว่างกะนี้ · ทักษะ${p} ${e.sk[p]}.0</div>${e.s !== s ? `<span class="tag ${e.s} mt8">จาก${ST[e.s].name}</span>` : ""}</div>${skB(e.sk[p])}${e.sk[p] >= 3 ? `<button class="btn bo sm" style="color:var(--ink);border-color:var(--or)" onclick="S.modal.d.a.push(${e.id});renderModal()">${ic("plus", 14)} เพิ่ม</button>` : `<span class="s12 muted">เพิ่มไม่ได้</span>`}</div>`).join("") || '<p class="s13 muted">ไม่มีคนว่างที่มีทักษะตำแหน่งนี้ · ลองดูแท็บ "ปรับเปลี่ยนหน้างาน" เพื่อย้ายคน</p>'}</div>${PS.bar}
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
        `<span class="icn">${ic("bell", 24)}</span><h2>เตือนให้บันทึกเข้างาน</h2><p class="muted">ส่งแจ้งเตือนถึง ${E(m.id).n} ให้บันทึกเข้างานด้วยกล้องเมื่อถึงร้าน</p><div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" onclick="M({t:'ok',title:'ส่งการเตือนแล้ว',desc:'พนักงานจะได้รับแจ้งเตือนทันที'})">ส่งเตือน</button></div>`,
      );
      break;
    case "lvsub": {
      const l = LEAVES.find((x) => x.id === m.id);
      const e = E(l.emp);
      const cands = EMP.filter((c) => c.id !== e.id && (c.sk[e.p] || 0) > 0).sort(
        (x, y) => (y.sk[e.p] || 0) - (x.sk[e.p] || 0) || (x.s === e.s ? -1 : 1),
      );
      const PC = pg("lvsub", cands, 5, "l" + l.id, true);
      h = dlg(
        `<div class="row g8 mb8">${tag(e.s)}</div><h2>จัดคนแทน</h2><p class="muted mb12">${e.n} · ${e.p} · ${l.date} · ${l.time}</p><div class="col g8">${PC.items
          .map((c) => {
            const ok = c.sk[e.p] >= 3;
            return `<button class="li" ${ok ? "" : "disabled"} style="border:1.5px solid ${m.pick === c.id ? "var(--or)" : "var(--ln)"};${m.pick === c.id ? "background:var(--soft)" : ""}" onclick="S.modal.pick=${c.id};renderModal()">${av(c.n)}<div class="f1"><b class="s13">${c.n}</b><div class="s12 muted">${c.p} · ทักษะ${e.p} ${c.sk[e.p]}.0 ${c.s !== e.s ? "· จาก" + ST[c.s].name : ""}</div></div>${skB(c.sk[e.p])}</button>`;
          })
          .join(
            "",
          )}</div>${PC.bar}<div class="acts"><button class="btn bo" onclick="CM()">ยกเลิก</button><button class="btn bp" ${m.pick ? "" : "disabled"} onclick="lvSubOk(${l.id})">ยืนยันคนแทน</button></div>`,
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
  <div style="background:var(--cr);border-radius:14px;padding:12px 16px">${[[pt ? `เวลาทำงาน ${hm(r.h)} × 38 ฿/ชม.` : "เงินเดือน", fm(r.gross)], ["หักมาสาย", r.late ? "−" + fm(r.late) : "฿0"], ...(BRK[m.id] || []).map((b) => ["หักของแตก · " + b.item, "−" + fm(b.amt)]), ...(BRK[m.id] ? [] : [["หักของแตก", "฿0"]])].map(([a, b]) => `<div class="row jb" style="padding:6px 0"><span>${a}</span><b class="${b.startsWith("−") ? "ink" : ""}">${b}</b></div>`).join("")}<div class="row jb ac" style="padding-top:10px;border-top:1px solid var(--ln2);margin-top:6px"><b>ยอดสุทธิ</b><span class="k ink" style="font-size:24px">${fm(r.net)}</span></div></div>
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
          .map(
            ([a, b]) => `<div class="row jb divi" style="padding:8px 0"><span>${a}</span><b>${b}</b></div>`,
          )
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
  MSGS.unshift({
    id: Date.now(),
    text: t,
    row: m.row,
    act: m.act,
    s: m.s || "shabu",
    at: now(),
    st: "unread",
  });
  S.modal = {
    t: "ok",
    title: "ส่งข้อความแล้ว",
    desc: 'ผู้จัดการจะเห็นที่ไอคอนกระดิ่งบนแถบเมนู ติดตามสถานะได้ที่ไอคอน "ข้อความที่ส่ง" มุมขวาบน',
    btn: "ดูข้อความที่ส่ง",
    fn: "M({t:'sent'})",
  };
  render();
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
  if (added.length)
    LOG.push({ s, t: `เพิ่ม ${added.map((i) => E(i).n.split(" ")[0]).join(", ")} → ${p}`, at: now() });
  S.modal = {
    t: "ok",
    title: "อัปเดตตาราง" + ST[s].name + "แล้ว",
    desc: `${p}: จัดแล้ว ${eff(s, p).length}/${d.need} · แจ้งพนักงานที่เกี่ยวข้องแล้ว`,
  };
  render();
}
function doSub(evId, pick) {
  const ev = EVENTS.find((x) => x.id === evId);
  const A = SCH[ev.s][ev.p].a;
  A[A.indexOf(ev.emp)] = pick;
  ev.done = true;
  ev.sub = pick;
  LOG.push({
    s: ev.s,
    t: `${E(pick).n.split(" ")[0]} แทน ${E(ev.emp).n.split(" ")[0]} (${ev.p})`,
    at: now(),
  });
  ATT[pick] = ATT[pick] || { st: "none" };
  S.modal = {
    t: "ok",
    title: "อัปเดตตาราง" + ST[ev.s].name + "แล้ว",
    desc: `${E(pick).n} เข้าแทน ${E(ev.emp).n} ตำแหน่ง${ev.p} · ส่งแจ้งเตือนแล้ว`,
  };
  render();
}
function saveTime(id) {
  const i = val("ti"),
    o = val("to");
  const a = ATT[id];
  a.in = i;
  if (o) a.out = o;
  const mins =
    +i.slice(0, 2) * 60 + +i.slice(3) - parseInt(posOf(id) ? SCH[posOf(id).s][posOf(id).p].time : "16") * 60;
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
      from: pt ? "38 ฿/ชม." : SAL[id].toLocaleString() + " ฿/เดือน",
      to: pt ? "42 ฿/ชม. (+10.5%)" : Math.round((SAL[id] * 1.06) / 100) * 100 + " ฿/เดือน (+6%)",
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
  } else
    S.modal = {
      t: "ok",
      title: "บันทึกผลประเมินแล้ว",
      desc: cr.n === 3 ? "อยู่ในรายการพิจารณาขึ้นค่าแรงแล้ว" : `ผ่าน ${cr.n}/3 · ยังไม่ส่งพิจารณาขึ้นค่าแรง`,
    };
  render();
}
