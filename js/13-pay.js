/* ============ UC4 PAY ============ */
function payRows(type, store) {
  return EMP.filter((e) => e.t === type && (store === "all" || e.s === store)).map((e) => {
    const h = type === "pt" ? PH[e.id] || 0 : RH[e.id] || 0;
    const rt = prate(e.id);
    const gross = type === "pt" ? h * rt : SAL[e.id];
    const brk = (BRK[e.id] || []).reduce((a, b) => a + b.amt, 0);
    const late = LATE[e.id] || 0;
    const r = RAISES.find((x) => x.emp === e.id && x.st !== "rejected");
    return { e, h, rt, gross, late, brk, ded: late + brk, net: gross - late - brk, miss: MISS[e.id], raise: !!r };
  });
}
const ptTotal = (s) => payRows("pt", s).reduce((a, r) => a + r.net, 0);
const flag = (r) => (r.miss ? bd("warn", "เวลาไม่ครบ") : r.raise ? bd("ok", "ขึ้นค่าแรง") : r.ded ? bd("info", "มีหัก") : bd("mu", "พร้อมจ่าย"));
function pay() {
  const T = S.payType,
    rows = payRows(T, S.payStore),
    pt = T === "pt";
  const tot = (k) => rows.reduce((a, r) => a + r[k], 0);
  const miss = rows.filter((r) => r.miss),
    ded = rows.filter((r) => r.ded),
    rs = rows.filter((r) => r.raise);
  const list = rows.filter(
    (r) =>
      (!S.payQ || r.e.n.includes(S.payQ)) &&
      (S.payTab === "all" || (S.payTab === "miss" && r.miss) || (S.payTab === "ded" && r.ded) || (S.payTab === "raise" && r.raise)),
  );
  const PG = pg("pay", list, 10, [S.payType, S.payStore, S.payQ, S.payTab].join("|"));
  const hist = PAYHIST[T].concat([[pt ? "13–19 ธ.ค." : "ธ.ค.", tot("net")]]);
  const mx = Math.max(...hist.map((h) => h[1])),
    mn = Math.min(...hist.map((h) => h[1])) * 0.92;
  const rq = RAISES.filter((r) => r.st === "mgr" && E(r.emp).t === T);
  return (
    hdr(
      "คำนวณจากเวลาเข้า-ออกงานจริง · " + (pt ? "ชั่วโมง × อัตราค่าแรงของแต่ละคน − ยอดหัก" : "เงินเดือน − ยอดหัก"),
      "จัดการค่าแรง",
      storeSeg(S.payStore, "payStoreSet") +
        `<select class="inp" style="width:210px" onchange="toast('ย้อนดูรอบ '+this.value+' (ตัวอย่าง)')"><option>${pt ? "รอบ 13–19 ธ.ค. 2569" : "รอบ ธันวาคม 2569"}</option>${PAYHIST[
          T
        ].slice()
          .reverse()
          .map((h) => `<option>${h[0]} (จ่ายแล้ว)</option>`)
          .join(
            "",
          )}</select><button class="btn bo" onclick="exportCSV()">${ic("download", 17)} ส่งออก Excel</button><button class="btn bp" onclick="confirmPay()">${ic("wallet", 17)} ยืนยันจ่าย</button>`,
    ) +
    `<div class="row jb ac mb wrap g10"><div class="seg"><button class="${pt ? "on" : ""}" onclick="set({payType:'pt',payTab:'all'})">พาร์ทไทม์ · รายสัปดาห์ <span class="n">${payRows("pt", S.payStore).length}</span></button><button class="${!pt ? "on" : ""}" onclick="set({payType:'reg',payTab:'all'})">ประจำ · รายเดือน <span class="n">${payRows("reg", S.payStore).length}</span></button></div>${PAID[T] ? bd("ok", "ยืนยันจ่ายรอบนี้แล้ว") : bd("warn", "รอยืนยันจ่าย")}</div>
 <div class="grid4 mb"><div class="card kpi dark col g6"><span class="b">ยอดจ่ายรอบนี้ (สุทธิ)</span><div class="v">${fm(tot("net"))}</div><span class="s12 muted">${rows.length} คน</span></div><div class="card kpi col g6"><span class="muted b">ชั่วโมงรวม</span><div class="v">${hm(tot("h"))}</div><span class="s12 muted">${pt ? "อัตรา " + Math.min(...rows.map((r) => r.rt)) + "–" + Math.max(...rows.map((r) => r.rt)) + " ฿/ชม. (ตามรายคน)" : "เฉลี่ย " + hm(tot("h") / Math.max(1, rows.length)) + "/คน"}</span></div><div class="card kpi col g6"><span class="muted b">ยอดหัก</span><div class="v ink">${fm(tot("ded"))}</div><span class="s12 muted">มาสาย ${fm(tot("late"))} · ของแตก ${fm(tot("brk"))}</span></div><div class="card kpi col g6"><span class="muted b">ขึ้นค่าแรง</span><div class="v">${rs.length} คน</div><span class="s12 muted">ผ่านเกณฑ์ 3/3</span></div></div>
 ${miss.length ? `<div class="alert a-red mb">${ic("alert", 20)}<span class="f1">เวลาไม่ครบ ${miss.length} คน: ${miss.map((r) => r.e.n).join(", ")} · ต้องแก้ก่อนยืนยันจ่าย</span><button class="btn bs sm" onclick="M({t:'fix',id:${miss[0].e.id}})">${ic("edit", 14)} แก้เวลา</button></div>` : `<div class="alert a-ok mb">${ic("check", 20)} เวลาเข้า-ออกงานครบทุกคนแล้ว พร้อมยืนยันจ่าย</div>`}
 <div class="row jb ac mb12 wrap g10"><div class="row ac g10 wrap"><div class="search" style="width:240px">${ic("search", 17)}<input id="pq" class="inp" placeholder="ค้นหาชื่อพนักงาน" value="${esc(S.payQ)}" oninput="S.payQ=this.value;render()"></div>${seg(
   [
     ["all", "ทั้งหมด", rows.length],
     ["miss", "เวลาไม่ครบ", miss.length],
     ["ded", "มีหัก", ded.length],
     ["raise", "ขึ้นค่าแรง", rs.length],
   ],
   S.payTab,
   "payTabSet",
 )}</div><button class="btn bo" onclick="M({t:'brk'})">${ic("box", 17)} บันทึกของแตก</button></div>
 <div class="card tbl mb"><table><tr><th>พนักงาน (กดชื่อเพื่อดูที่มาของยอด)</th><th>ร้าน</th><th>เวลาทำงาน</th><th>${pt ? "ค่าแรง (เวลา × อัตรา/ชม.)" : "เงินเดือน"}</th><th>ยอดหัก</th><th>สุทธิ</th><th>สถานะ</th></tr>
 ${PG.items.map((r) => `<tr class="${r.miss ? "hl" : ""}"><td><button class="link" onclick="M({t:'paydet',id:${r.e.id}})">${r.e.n} ${ic("arrow", 14)}</button></td><td>${tag(r.e.s)}</td><td class="${r.miss ? "rin b" : ""}">${hm(r.h)}${r.miss ? " *" : ""}</td><td>${fm(r.gross)}<div class="s11 muted">${pt ? hm(r.h) + " × " + r.rt + " ฿/ชม." : "รายเดือน"}</div></td><td class="ink">${r.ded ? "−" + fm(r.ded) : "–"}</td><td class="bb">${fm(r.net)}</td><td>${flag(r)}</td></tr>`).join("") || '<tr><td colspan="7" class="center muted" style="padding:28px">ไม่พบรายการ</td></tr>'}
 <tr style="background:var(--cr)"><td class="bb">รวม ${rows.length} คน</td><td></td><td class="bb">${hm(tot("h"))}</td><td class="bb">${fm(tot("gross"))}</td><td class="bb ink">−${fm(tot("ded"))}</td><td class="bb ink s16">${fm(tot("net"))}</td><td></td></tr></table>${PG.bar}</div>
 <div class="row g20" style="align-items:flex-start"><div class="card col g12 f1"><div class="row ac g10"><h3>พิจารณาขึ้นค่าแรง</h3>${bd("info", "มาจากหน้าประเมิน · ผ่าน 3/3")}</div>
 ${
   rq
     .map((r) => {
       const e = E(r.emp);
       return `<div style="border:1px solid var(--ln);border-radius:16px;padding:16px" class="col g10"><div class="row ac g10">${av(e.n)}<div class="f1"><b>${e.n}</b><div class="row ac g6"><span class="s12 muted">${e.p} · ${e.t === "pt" ? "พาร์ทไทม์" : "ประจำ"}</span>${tag(e.s)}</div></div>${bd("ok", "ผ่านเกณฑ์ 3/3")}</div>
 <div class="row g6 wrap">${r.crit.map((c) => `<span class="badge b-ok">${ic("check", 12)} ${c}</span>`).join("")}</div><div class="row ac g10" style="background:var(--cr);border-radius:12px;padding:10px 14px"><span>ปัจจุบัน ${r.from}</span><span class="ink">${ic("arrow", 16)}</span><b class="ink">เสนอ ${r.to}</b></div>
 <div><label class="l">เหตุผลประกอบ</label><input id="why${r.id}" class="inp" value="${esc(r.why)}"></div><div class="row je g8"><button class="btn bo sm" onclick="M({t:'raiseMgr',id:${r.id},ok:false})">ไม่อนุมัติ</button><button class="btn bs sm" onclick="RAISES.find(x=>x.id===${r.id}).why=val('why${r.id}');M({t:'raiseMgr',id:${r.id},ok:true})">อนุมัติ & ส่งผู้บริหาร</button></div></div>`;
     })
     .join("") || `<p class="muted">ยังไม่มีพนักงาน${pt ? "พาร์ทไทม์" : "ประจำ"}ที่รอพิจารณา · ส่งมาจากหน้าประเมินเมื่อผ่านครบ 3/3</p>`
 }
 ${RAISES.filter((r) => r.st !== "mgr" && E(r.emp).t === T)
   .map(
     (r) =>
       `<div class="row ac g10 s13"><span class="f1">${E(r.emp).n} · ${r.to}</span>${r.st === "exec" ? bd("info", "รอผู้บริหารอนุมัติ") : r.st === "approved" ? bd("ok", "อนุมัติแล้ว") : bd("warn", "ไม่อนุมัติ")}</div>`,
   )
   .join("")}</div>
 <div class="card" style="width:440px;flex:none"><div class="row jb ac mb12"><h3>ย้อนดูรอบจ่าย · 6 รอบ</h3><button class="link s13" onclick="M({t:'payhist'})">ดูทั้งหมด</button></div>${`<div class="bars" style="height:190px">${hist.map((h, i) => `<div class="bc"><span class="s11 b">${(h[1] / 1000).toFixed(1)}k</span><i style="height:${Math.max(8, ((h[1] - mn) / (mx - mn)) * 120 + 10)}px;background:${i === hist.length - 1 ? "var(--or)" : "var(--br)"}"></i><span class="s11 muted" style="text-align:center;line-height:1.2">${h[0]}</span></div>`).join("")}</div>`}</div></div>`
  );
}
function payStoreSet(v) {
  set({ payStore: v });
}
function payTabSet(v) {
  set({ payTab: v });
}
function confirmPay() {
  const rows = payRows(S.payType, "all");
  if (rows.some((r) => r.miss)) return M({ t: "ok", err: true, title: "ยังยืนยันจ่ายไม่ได้", desc: 'มีพนักงานที่เวลาไม่ครบ กรุณาแก้เวลาก่อน (กดปุ่ม "แก้เวลา" ที่แถบเตือนสีแดง)' });
  if (PAID[S.payType]) return toast("รอบนี้ยืนยันจ่ายไปแล้ว");
  M({ t: "payconfirm" });
}
function exportCSV() {
  const rows = payRows(S.payType, S.payStore);
  const csv = "\uFEFFพนักงาน,ร้าน,ชั่วโมง,ค่าแรง,ยอดหัก,สุทธิ\n" + rows.map((r) => [r.e.n, ST[r.e.s].name, r.h, r.gross, r.ded, r.net].join(",")).join("\n");
  try {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `payroll_${S.payType}_2569-12.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } catch (e) {}
  M({ t: "ok", title: "ส่งออกไฟล์แล้ว", desc: `payroll_${S.payType}_2569-12.csv · ${rows.length} รายการ (เปิดด้วย Excel ได้)` });
}
