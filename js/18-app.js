/* ============ RENDER ============ */
const PAGES = {
  exec: { ov: overview, pay: execPay, profile },
  mgr: { ov: overview, sched, att, leave: leaveMgr, eval: evalPage, pay, profile },
  emp: { home, clock, clockhist, mysch, myleave, profile },
};
function render() {
  const ae = document.activeElement,
    fid = ae && ae.id,
    pos = ae && ae.selectionStart;
  const app = document.getElementById("app");
  if (!S.role) app.innerHTML = landing();
  else if (S.page === "login") app.innerHTML = login();
  else
    app.innerHTML =
      nav() +
      "<main>" +
      (PAGES[S.role][S.page] || PAGES[S.role][S.role === "emp" ? "home" : "ov"])() +
      "</main>";
  if (fid) {
    const el = document.getElementById(fid);
    if (el && el.tagName === "INPUT" && el.type !== "date" && el.type !== "time") {
      el.focus();
      try {
        el.setSelectionRange(pos, pos);
      } catch (e) {}
    }
  }
  const v = document.getElementById("vid");
  if (v && STREAM) v.srcObject = STREAM;
  renderModal();
}
function ovStore(v) {
  set({ store: v });
}
function ovPeriod(v) {
  set({ period: v });
}
function ovSort(v) {
  set({ sort: v });
}
setInterval(() => {
  ["clk", "clk2"].forEach((i) => {
    const el = document.getElementById(i);
    if (el) el.textContent = nowS();
  });
}, 1000);
render();
