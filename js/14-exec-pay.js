/* ============ EXEC PAY SUMMARY ============ */
function execPay() {
  const t = (s) =>
    payRows("pt", s).reduce((a, r) => a + r.net, 0) + payRows("reg", s).reduce((a, r) => a + r.net, 0) / 4.3;
  const all = t("shabu") + t("bbq");
  const H = [
    ["8–14 พ.ย.", Math.round(all * 0.94)],
    ["15–21 พ.ย.", Math.round(all * 0.97)],
    ["22–28 พ.ย.", Math.round(all * 0.99)],
    ["29 พ.ย.–5 ธ.ค.", Math.round(all * 0.95)],
    ["6–12 ธ.ค.", Math.round(all * 0.98)],
    ["13–19 ธ.ค.", Math.round(all)],
  ];
  const mx = Math.max(...H.map((h) => h[1])),
    mn = Math.min(...H.map((h) => h[1])) * 0.95;
  const pend = RAISES.filter((r) => r.st === "exec");
  return (
    hdr(
      "ผู้บริหาร · ยอดสรุปค่าแรงทั้ง 2 ร้าน",
      "ค่าแรง · ยอดสรุป",
      `<button class="btn bo" onclick="M({t:'report'})">${ic("download", 17)} ดาวน์โหลดรายงาน</button>`,
    ) +
    `<div class="alert a-sky mb" style="font-weight:500">${ic("info", 20)} ผู้บริหารดูยอดสรุปและอนุมัติการขึ้นค่าแรงเท่านั้น · การแก้ไขยอดจ่ายทำโดยผู้จัดการ</div>
 <div class="grid4 mb"><div class="card kpi dark col g6"><span class="b">ค่าแรงรวมสัปดาห์นี้</span><div class="v">${fm(all)}</div><span class="s12 muted">พาร์ทไทม์ + ประจำ (เฉลี่ยต่อสัปดาห์)</span></div><div class="card kpi col g6"><span class="muted b">${ST.shabu.name}</span><div class="v">${fm(t("shabu"))}</div>${bar((t("shabu") / all) * 100)}</div><div class="card kpi col g6"><span class="muted b">${ST.bbq.name}</span><div class="v">${fm(t("bbq"))}</div>${bar((t("bbq") / all) * 100, "var(--br)")}</div><div class="card kpi col g6"><span class="muted b">รออนุมัติขึ้นค่าแรง</span><div class="v ink">${pend.length} คน</div><span class="s12 muted">ส่งมาจากผู้จัดการ</span></div></div>
 <div class="row g20 mb" style="align-items:flex-start"><div class="card col g12 f1"><h3>อนุมัติขึ้นค่าแรง</h3>${
   pend
     .map((r) => {
       const e = E(r.emp);
       return `<div style="border:1px solid var(--ln);border-radius:16px;padding:16px" class="col g10"><div class="row ac g10">${av(e.n)}<div class="f1"><b>${e.n}</b><div class="row ac g6"><span class="s12 muted">${e.p} · ${e.t === "pt" ? "พาร์ทไทม์" : "ประจำ"}</span>${tag(e.s)}</div></div>${bd("ok", "ผ่านเกณฑ์ 3/3")}</div><div class="row g6 wrap">${r.crit.map((c) => `<span class="badge b-ok">${ic("check", 12)} ${c}</span>`).join("")}</div>
 <div class="row ac g10" style="background:var(--cr);border-radius:12px;padding:10px 14px"><span>${r.from}</span><span class="ink">${ic("arrow", 16)}</span><b class="ink">${r.to}</b></div><div class="s13"><span class="muted">เหตุผลจากผู้จัดการ (${r.by || "กมลชนก ใจดี"}):</span> ${esc(r.why)}</div><div class="row je g8"><button class="btn bo sm" onclick="M({t:'raiseExec',id:${r.id},ok:false})">ไม่อนุมัติ</button><button class="btn bp sm" onclick="M({t:'raiseExec',id:${r.id},ok:true})">อนุมัติ</button></div></div>`;
     })
     .join("") || '<p class="muted">ไม่มีรายการรออนุมัติ</p>'
 }
 ${RAISES.filter((r) => ["approved", "rejected"].includes(r.st))
   .map(
     (r) =>
       `<div class="row ac g10 s13"><span class="f1">${E(r.emp).n} · ${r.to}</span>${r.st === "approved" ? bd("ok", "อนุมัติแล้ว · มีผลรอบถัดไป") : bd("warn", "ไม่อนุมัติ")}</div>`,
   )
   .join("")}</div>
 <div class="card" style="width:460px;flex:none"><h3 class="mb12">ค่าแรงรวม 6 รอบล่าสุด</h3><div class="bars" style="height:200px">${H.map((h, i) => `<div class="bc"><span class="s11 b">${(h[1] / 1000).toFixed(1)}k</span><i style="height:${Math.max(8, ((h[1] - mn) / (mx - mn)) * 130 + 10)}px;background:${i === 5 ? "var(--or)" : "var(--br)"}"></i><span class="s11 muted" style="text-align:center;line-height:1.2">${h[0]}</span></div>`).join("")}</div></div></div>
 <div class="card tbl"><div style="padding:18px 20px"><h3>สรุปรายร้าน (อ่านอย่างเดียว)</h3></div><table><tr><th>ร้าน</th><th>ประเภท</th><th>จำนวนคน</th><th>เวลาทำงานรวม</th><th>ยอดหัก</th><th>ยอดสุทธิ</th><th>สถานะรอบ</th></tr>${STORES.flatMap(
   (s) =>
     ["pt", "reg"].map((ty) => {
       const r = payRows(ty, s);
       return `<tr><td>${tag(s)}</td><td>${ty === "pt" ? "พาร์ทไทม์ · 13–19 ธ.ค." : "ประจำ · ธ.ค. 2569"}</td><td>${r.length}</td><td>${hm(r.reduce((a, x) => a + x.h, 0))}</td><td class="ink">−${fm(r.reduce((a, x) => a + x.ded, 0))}</td><td class="bb">${fm(r.reduce((a, x) => a + x.net, 0))}</td><td>${PAID[ty] ? bd("ok", "จ่ายแล้ว") : bd("warn", "รอผู้จัดการยืนยัน")}</td></tr>`;
     }),
 ).join("")}</table></div>`
  );
}
