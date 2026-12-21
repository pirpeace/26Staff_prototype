/* ============ CHARTS ============ */
function hbars(stores, posData) {
  const idx = posData[stores[0]].map((x, i) => i);
  const isS = (i) => stores.some((s) => posData[s][i].v < 100);
  const P = idx.filter(isS),
    F = idx.filter((i) => !isS(i));
  const sum = (s) => {
    const sh = posData[s].filter((y) => y.v < 100);
    const n = sh.reduce((t, y) => t + (y.need - y.a), 0);
    return sh.length ? `<span class="pcs">ขาด ${sh.length} ตำแหน่ง · ${n} คน</span>` : `<span class="pcs ok">ครบทุกตำแหน่ง</span>`;
  };
  return `<div class="pc" style="grid-template-columns:90px repeat(${stores.length},minmax(0,1fr))"><span class="pch s12 muted">ตำแหน่งที่ขาด</span>${stores.map((s) => `<div class="pch col g4" style="align-items:flex-start">${tag(s)}${sum(s)}</div>`).join("")}${
    P.map(
      (i) =>
        `<span class="pcl b">${posData[stores[0]][i].l}</span>${stores
          .map((s) => {
            const y = posData[s][i];
            return y.v < 100
              ? `<span class="pcc bad">ขาด ${y.need - y.a} คน <small>· มี ${y.a}/${y.need}</small></span>`
              : `<span class="pcc okc">✓ ครบ ${y.need}/${y.need}</span>`;
          })
          .join("")}`,
    ).join("") || `<span class="muted s13" style="grid-column:1/-1">ไม่มีตำแหน่งที่ขาด</span>`
  }</div>${F.length ? `<div class="pcf"><span class="pcfh">✓ ครบ${stores.length > 1 ? "ทั้ง 2 ร้าน" : ""} ${F.length} ตำแหน่ง</span>${F.map((i) => `<span class="pcchip">${posData[stores[0]][i].l}</span>`).join("")}</div>` : ""}`;
}
function bars(d, { h = 180, max = 100, unit = "%", sm = 0 } = {}) {
  return `<div class="bars${sm ? " sm" : ""}" style="height:${h}px">${d.map((x) => `<div class="bc"><span class="${sm ? "s11" : "s12"} b">${x.v}${unit}</span><i style="height:${Math.max(4, (x.v / max) * (h - (sm ? 40 : 48)))}px;background:${x.c || "var(--or)"}"></i><span class="s11 muted" style="text-align:center;line-height:1.2;white-space:nowrap;max-width:100%">${x.l}</span></div>`).join("")}</div>`;
}
function donut(parts, center, sub) {
  const tot = parts.reduce((a, p) => a + p.v, 0) || 1;
  let off = 0;
  const R = 54,
    C = 2 * Math.PI * R;
  return `<div class="row ac g20"><svg width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="${R}" fill="none" stroke="#FFEDE3" stroke-width="22"/>${parts
    .map((p) => {
      const l = (p.v / tot) * C;
      const s = `<circle cx="75" cy="75" r="${R}" fill="none" stroke="${p.c}" stroke-width="22" stroke-dasharray="${l} ${C - l}" stroke-dashoffset="${-off}" transform="rotate(-90 75 75)"/>`;
      off += l;
      return s;
    })
    .join(
      "",
    )}<text x="75" y="74" text-anchor="middle" font-family="Kanit" font-size="26" font-weight="600" fill="#49251E">${center}</text><text x="75" y="94" text-anchor="middle" font-size="11" fill="#7A5247">${sub}</text></svg>
 <div class="col g8">${parts.map((p) => `<div class="row ac g8 s13"><i style="width:10px;height:10px;border-radius:3px;background:${p.c};display:block"></i><span class="f1">${p.l}</span><b>${p.v}</b></div>`).join("")}</div></div>`;
}
function line(series, labels, o = {}) {
  const vals = series.flatMap((x) => x.d);
  const min = o.min ?? Math.min(70, Math.floor(Math.min(...vals) / 10) * 10),
    max = o.max ?? 100;
  const W = 520,
    H = 170,
    px = (i) => 30 + (i * (W - 50)) / (labels.length - 1),
    py = (v) => 12 + ((max - v) / (max - min)) * (H - 40);
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${[min, (min + max) / 2, max].map((v) => `<line x1="30" x2="${W - 10}" y1="${py(v)}" y2="${py(v)}" stroke="#F5DDCF"/><text x="0" y="${py(v) + 4}" font-size="10" fill="#7A5247">${v}%</text>`).join("")}
 ${series.map((s) => `<polyline fill="none" stroke="${s.c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${s.d.map((v, i) => px(i) + "," + py(v)).join(" ")}"/>${s.d.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="${i === s.d.length - 1 ? 5 : 3.5}" fill="${i === s.d.length - 1 ? s.c : "#fff"}" stroke="${s.c}" stroke-width="2"/>`).join("")}`).join("")}
 ${labels.map((l, i) => `<text x="${px(i)}" y="${H - 4}" text-anchor="middle" font-size="11" fill="#7A5247">${l}</text>`).join("")}</svg>`;
}
function gbars(series, labels) {
  const H = 150,
    mx = Math.max(8, ...series.flatMap((s) => s.d));
  return `<div class="bars" style="height:${H + 22}px;gap:14px">${labels.map((l, i) => `<div class="bc"><div class="row ae" style="gap:3px;height:${H}px">${series.map((s) => `<i title="${s.l} ${s.d[i]}%" style="width:14px;height:${Math.max(3, (s.d[i] / mx) * (H - 20))}px;background:${s.c};border-radius:5px 5px 2px 2px"></i>`).join("")}</div><span class="s11 muted">${l}</span></div>`).join("")}</div>`;
}
