/* ============ LEAVE (manager) ============ */
function leaveMgr() {
  const t = S.leaveTab;
  const L0 = LEAVES.filter((l) => t === "all" || l.st === t)
    .slice()
    .reverse();
  const PG = pg("leave", L0, 5, t, true);
  const L = PG.items;
  const n = (k) => LEAVES.filter((l) => k === "all" || l.st === k).length;
  return (
    hdr(
      "ผู้จัดการ · พนักงานแจ้งลาเข้ามา ไม่ต้องอนุมัติ · รับทราบและจัดคนแทนได้ทันที",
      "การแจ้งลา",
      seg(
        [
          ["new", "ยังไม่รับทราบ", n("new")],
          ["ack", "รับทราบแล้ว", n("ack")],
          ["all", "ทั้งหมด", n("all")],
        ],
        t,
        "leaveTabSet",
      ),
    ) +
    `<div class="alert a-sky s13 mb" style="font-weight:400">${ic("info", 16)} การลาไม่ต้องขออนุมัติ · เมื่อพนักงานแจ้งลา ระบบบันทึกการลาทันที ผู้จัดการแค่ <b>รับทราบ</b> และ <b>จัดคนแทน</b> หากยังไม่มี</div>
 <div class="col">${
   L.map((l) => {
     const e = E(l.emp);
     return `<div class="card row ac g20 wrap" ${l.st === "new" ? 'style="box-shadow:inset 4px 0 0 var(--or)"' : ""}>${av(e.n)}<div class="f1" style="min-width:220px"><div class="row ac g8"><b class="s16">${e.n}</b>${tag(e.s)}<span class="s13 muted">${e.p}</span>${l.st === "new" ? bd("or", "ใหม่") : ""}</div><div class="s13 mt8">${ic("cal", 14)} <b>${l.date}</b> · ${l.time}</div><div class="s13 muted mt8">เหตุผล: ${esc(l.reason)}</div></div>
 <div style="min-width:200px"><span class="s12 muted">คนแทน</span><div class="b">${l.sub ? E(l.sub).n : '<span class="ink">— ยังไม่มีคนแทน —</span>'}</div>${l.sub ? skB(E(l.sub).sk[e.p] || 0) : ""}</div>
 <div class="row g8">${l.sub ? "" : `<button class="btn bo" onclick="M({t:'lvsub',id:${l.id},pick:null})">${ic("user", 16)} จัดคนแทน</button>`}${l.st === "new" ? `<button class="btn bp" onclick="ackLeave(${l.id})">${ic("check", 16)} รับทราบ</button>` : bd("ok", "รับทราบแล้ว")}</div></div>`;
   }).join("") || `<div class="card center muted" style="padding:40px">ไม่มีรายการในหมวดนี้</div>`
 }${PG.bar}</div>`
  );
}
function ackLeave(id) {
  LEAVES.find((x) => x.id === id).st = "ack";
  render();
  toast("รับทราบการลาแล้ว · แจ้งพนักงานแล้ว", { undo: `LEAVES.find(x=>x.id===${id}).st='new';render()` });
}
function leaveTabSet(v) {
  set({ leaveTab: v });
}
