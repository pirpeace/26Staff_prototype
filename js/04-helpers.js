/* ============ HELPERS ============ */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fm = (n) => "฿" + Math.round(n).toLocaleString("en-US");
const tag = (s) => `<span class="tag ${s}">${ST[s].name}</span>`;
const bd = (c, t) => `<span class="badge b-${c}">${t}</span>`;
const av = (n, c = "") => `<span class="av ${c}">${esc(n)[0]}</span>`;
const bar = (p, c) => `<div class="bar"><i style="width:${Math.max(2, Math.min(100, p))}%;${c ? "background:" + c : ""}"></i></div>`;
const seg = (opts, cur, fn) =>
  `<div class="seg">${opts.map(([v, l, n]) => `<button class="${v === cur ? "on" : ""}" onclick="${fn}('${v}')">${l}${n != null ? `<span class="n">${n}</span>` : ""}</button>`).join("")}</div>`;
const storeSeg = (cur, fn, all = true) =>
  seg(
    (all ? [["all", "ทั้ง 2 ร้าน"]] : []).concat([
      ["shabu", "ร้านชาบู"],
      ["bbq", "ร้านปิ้งย่าง"],
    ]),
    cur,
    fn,
  );
const hdr = (sub, title, right = "") => `<div class="hdr"><div><small>${sub}</small><h1>${title}</h1></div><div class="row ac g10 wrap">${right}</div></div>`;
const now = () => {
  const d = new Date();
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
};
const nowS = () => now() + ":" + String(new Date().getSeconds()).padStart(2, "0");
function set(o) {
  Object.assign(S, o);
  render();
}
function go(p, o) {
  Object.assign(S, { page: p }, o || {});
  if (p !== "clock") stopCam();
  window.scrollTo(0, 0);
  render();
}
function M(m) {
  S.modal = m;
  renderModal();
}
function CM() {
  S.modal = null;
  renderModal();
}
function toast(t, o = {}) {
  const el = document.getElementById("toast");
  const ty =
    o.ty ||
    (/ยังขาด/.test(t)
      ? "pend"
      : /^(กรุณา|กรอก|เลือกคนละ|เวลาเตือนซ้ำ)/.test(t)
        ? "err"
        : /ต่ำกว่าเกณฑ์|ลา\/ขาดวันนี้|ไม่ได้ ·/.test(t)
          ? "warn"
          : /^(ตัวอย่าง|ย้อน|เปลี่ยนเป็น)|อยู่แล้ว|ไปแล้ว/.test(t)
            ? "info"
            : "ok");
  const I = { ok: "check", err: "alert", warn: "alert", info: "info", pend: "clock", over: "users" },
    H = { over: "ยังเพิ่มคนต่อได้ · กด − / + ปรับจำนวนที่ต้องการได้", err: "แก้ไขแล้วลองอีกครั้ง", warn: "บันทึกแล้ว แต่ควรตรวจสอบ", pend: "ยังจัดคนไม่ครบ · หาคนเพิ่มต่อได้เลย" };
  const dur = o.undo ? 5500 : ty === "err" ? 4500 : 3400;
  el.className = "t-" + ty;
  el.innerHTML = `<span class="ti">${ic(I[ty], 16)}</span><div class="tx">${t}${H[ty] ? `<small>${H[ty]}</small>` : ""}</div>${o.undo ? `<button class="tu" onclick="toastHide();${o.undo}">${ic("undo", 14)} เลิกทำ</button>` : ""}<button class="tc" title="ปิด" onclick="toastHide()">${ic("x", 14)}</button><i class="tb" style="animation-duration:${dur}ms"></i>`;
  el.style.display = "none";
  void el.offsetWidth;
  el.style.display = "flex";
  el.querySelector(".tb").addEventListener("animationend", toastHide);
}
function toastHide() {
  document.getElementById("toast").style.display = "none";
}
const val = (id) => {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
};
const isLeave = (id) => EVENTS.some((ev) => ev.emp === id && !ev.done);
const busy = () => {
  const b = new Set();
  STORES.forEach((s) => Object.values(SCH[s]).forEach((x) => x.a.forEach((i) => b.add(i))));
  return b;
};
const eff = (s, p) => SCH[s][p].a.filter((i) => !isLeave(i));
const posOf = (id) => {
  for (const s of STORES) for (const p in SCH[s]) if (SCH[s][p].a.includes(id)) return { s, p };
  return null;
};
function coverage(stores) {
  let n = 0,
    f = 0;
  stores.forEach((s) =>
    Object.keys(SCH[s]).forEach((p) => {
      n += SCH[s][p].need;
      f += Math.min(eff(s, p).length, SCH[s][p].need);
    }),
  );
  return n ? Math.round((f / n) * 100) : 0;
}
const shortCount = (s) => Object.keys(SCH[s]).filter((p) => eff(s, p).length < SCH[s][p].need).length;
const openEvents = (s) => EVENTS.filter((e) => e.s === s && !e.done).length;
const hm = (h) => {
  if (h == null || h === "—" || isNaN(h)) return "—";
  const t = Math.round(h * 60),
    H = Math.floor(t / 60),
    m = t % 60;
  return H && m ? `${H} ชม. ${m} นาที` : H ? `${H} ชม.` : `${m} นาที`;
};
const dur = (a, b) => {
  if (!a || !b || a === "—" || b === "—") return null;
  const [h1, m1] = a.split(":").map(Number),
    [h2, m2] = b.split(":").map(Number);
  return (h2 * 60 + m2 - (h1 * 60 + m1)) / 60;
};
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
