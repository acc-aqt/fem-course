// Plot.lines(container, { series, title?, xlabel?, ylabel?, xmin?, xmax?, ymin?, ymax? })
// legendLeft?: true puts the legend top-left instead of top-right.
// series: [{ x: [...], y: [...], cls: "s-exact" | "s-fe" | "s-alt", label?, points?: true }]
// title, xlabel, ylabel and series labels may be { en, de } (see i18n.js); re-draw on I18n.onChange.
// Draws a small SVG line chart into container (replacing its content). Styles live in style.css.
(function () {
  const W = 340, H = 220, M = { l: 52, r: 12, t: 24, b: 36 };
  const NS = "http://www.w3.org/2000/svg";

  function node(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v));
    if (text !== undefined) e.textContent = text;
    return e;
  }

  const tr = (x) => (x == null ? x : window.I18n ? I18n.t(x) : typeof x === "string" ? x : x.en);

  function niceTicks(lo, hi, n) {
    const span = hi - lo || 1;
    const step0 = span / n;
    const mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map((f) => f * mag).find((s) => span / s <= n) || 10 * mag;
    const ticks = [];
    for (let t = Math.ceil(lo / step) * step; t <= hi + 1e-9 * span; t += step) ticks.push(+t.toPrecision(12));
    return ticks;
  }

  function fmt(v) {
    if (v === 0) return "0";
    const a = Math.abs(v);
    return a >= 1e4 || a < 1e-3 ? v.toExponential(1) : +v.toPrecision(3) + "";
  }

  function lines(container, opts) {
    const all = opts.series.flatMap((s) => s.x.map((x, i) => [x, s.y[i]]));
    const xmin = opts.xmin ?? Math.min(...all.map((p) => p[0]));
    const xmax = opts.xmax ?? Math.max(...all.map((p) => p[0]));
    let ymin = opts.ymin ?? Math.min(0, ...all.map((p) => p[1]));
    let ymax = opts.ymax ?? Math.max(...all.map((p) => p[1]));
    if (ymax === ymin) ymax = ymin + 1;
    const pad = 0.06 * (ymax - ymin);
    if (opts.ymax === undefined) ymax += pad;
    if (opts.ymin === undefined && ymin < 0) ymin -= pad;

    const sx = (x) => M.l + ((x - xmin) / (xmax - xmin)) * (W - M.l - M.r);
    const sy = (y) => H - M.b - ((y - ymin) / (ymax - ymin)) * (H - M.t - M.b);

    const svg = node("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot", role: "img" });
    if (opts.title) svg.appendChild(node("text", { x: M.l, y: 14, class: "title" }, tr(opts.title)));

    const grid = node("g", { class: "grid" });
    const axis = node("g", { class: "axis" });
    niceTicks(ymin, ymax, 5).forEach((t) => {
      grid.appendChild(node("line", { x1: M.l, x2: W - M.r, y1: sy(t), y2: sy(t) }));
      svg.appendChild(node("text", { x: M.l - 6, y: sy(t) + 3.5, "text-anchor": "end" }, fmt(t)));
    });
    niceTicks(xmin, xmax, 5).forEach((t) => {
      svg.appendChild(node("text", { x: sx(t), y: H - M.b + 15, "text-anchor": "middle" }, fmt(t)));
    });
    axis.appendChild(node("line", { x1: M.l, x2: W - M.r, y1: H - M.b, y2: H - M.b }));
    axis.appendChild(node("line", { x1: M.l, x2: M.l, y1: M.t, y2: H - M.b }));
    svg.appendChild(grid);
    svg.appendChild(axis);
    if (opts.xlabel) svg.appendChild(node("text", { x: (M.l + W - M.r) / 2, y: H - 4, "text-anchor": "middle" }, tr(opts.xlabel)));
    if (opts.ylabel) svg.appendChild(node("text", { x: 12, y: (M.t + H - M.b) / 2, "text-anchor": "middle", transform: `rotate(-90 12 ${(M.t + H - M.b) / 2})` }, tr(opts.ylabel)));

    opts.series.forEach((s) => {
      const d = s.x.map((x, i) => `${i ? "L" : "M"}${sx(x).toFixed(2)},${sy(s.y[i]).toFixed(2)}`).join("");
      svg.appendChild(node("path", { d, class: s.cls }));
      if (s.points) s.x.forEach((x, i) => svg.appendChild(node("circle", { cx: sx(x), cy: sy(s.y[i]), r: 3, class: s.cls + "-pt" })));
    });

    const legend = node("g", { class: "legend" });
    const labelled = opts.series.filter((s) => s.label);
    const lx = opts.legendLeft ? M.l + 8 : W - M.r - 98;
    if (labelled.length) legend.appendChild(node("rect", { x: lx, y: M.t - 4, width: 94, height: labelled.length * 14 + 4, rx: 4, class: "legend-bg" }));
    labelled.forEach((s, i) => {
      const y = M.t + 4 + i * 14;
      const x = lx + 6;
      legend.appendChild(node("path", { d: `M${x},${y}L${x + 18},${y}`, class: s.cls }));
      legend.appendChild(node("text", { x: x + 23, y: y + 3.5 }, tr(s.label)));
    });
    svg.appendChild(legend);

    container.innerHTML = "";
    container.appendChild(svg);
  }

  window.Plot = { lines };
})();
