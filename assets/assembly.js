// Assembly.mount(selector, { elements, numberings, unit? })
// Step-by-step assembly of 2-node bar elements into the global stiffness matrix.
//   elements:   [{ k }] from left to right; element e joins positions e and e+1 along the bar.
//   numberings: [{ label, nodes: [global node number at each position, 1-based] }].
// Shows the bar, the connectivity table, the current element matrix and the global K,
// plus the half-bandwidth of the finished matrix. Labels may be { en, de } (see i18n.js).
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const tr = (x) => (x == null ? "" : window.I18n ? I18n.t(x) : typeof x === "string" ? x : x.en);
  const bi = (x) => (window.I18n ? I18n.html(x) : tr(x));
  const UI = {
    title: { en: "Assembly, one element at a time", de: "Assemblierung, Element für Element" },
    numbering: { en: "Node numbering", de: "Knotennummerierung" },
    prev: { en: "◀ Back", de: "◀ Zurück" },
    next: { en: "Next element ▶", de: "Nächstes Element ▶" },
    all: { en: "All", de: "Alle" },
    reset: { en: "Reset", de: "Zurücksetzen" },
    conn: { en: "Connectivity (what <code>*ELEMENT</code> lists)", de: "Konnektivität (was <code>*ELEMENT</code> auflistet)" },
    elem: { en: "Element", de: "Element" },
    local: { en: "local", de: "lokal" },
    ke: { en: "Element matrix", de: "Elementmatrix" },
    K: { en: "Global K", de: "Globale K" },
    start: { en: "Press “Next element” to add the first element.", de: "Drück „Nächstes Element“, um das erste Element einzubauen." },
    added: { en: "added into rows and columns", de: "addiert in Zeilen und Spalten" },
    done: { en: "All elements assembled.", de: "Alle Elemente assembliert." },
    band: { en: "Half-bandwidth (largest |i − j| with K<sub>ij</sub> ≠ 0)", de: "Halbe Bandbreite (größtes |i − j| mit K<sub>ij</sub> ≠ 0)" },
    nnz: { en: "Non-zero entries", de: "Einträge ungleich null" },
  };

  function svgNode(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function fmt(v) {
    return Math.abs(v) < 1e-12 ? "·" : String(+v.toPrecision(4)).replace("-", "−");
  }

  function mount(selector, opts) {
    const root = document.querySelector(selector);
    const els = opts.elements;
    const nPos = els.length + 1;
    let numbering = 0;
    let step = 0;

    root.classList.add("widget", "assembly");
    root.innerHTML = `
      <div class="widget-title">${bi(UI.title)}</div>
      <div class="controls">
        ${opts.numberings.length > 1 ? `<label>${bi(UI.numbering)} <select data-r="num"></select></label>` : ""}
        <span class="btns">
          <button type="button" data-r="prev">${bi(UI.prev)}</button>
          <button type="button" class="primary" data-r="next">${bi(UI.next)}</button>
          <button type="button" data-r="all">${bi(UI.all)}</button>
          <button type="button" data-r="reset">${bi(UI.reset)}</button>
        </span>
      </div>
      <div data-r="bar"></div>
      <div class="asm-grid">
        <div><div class="asm-h">${bi(UI.conn)}</div><table class="asm-conn" data-r="conn"></table></div>
        <div><div class="asm-h">${bi(UI.ke)}</div><div data-r="ke"></div></div>
      </div>
      <div class="asm-h">${bi(UI.K)}${opts.unit ? ` <span class="muted">[${bi(opts.unit)}]</span>` : ""}</div>
      <div class="asm-k" data-r="K"></div>
      <p class="asm-msg" data-r="msg"></p>
      <table class="asm-stats"><tbody data-r="stats"></tbody></table>`;
    const $ = (r) => root.querySelector(`[data-r="${r}"]`);

    const sel = $("num");
    if (sel) {
      opts.numberings.forEach((nb, i) => sel.appendChild(new Option(tr(nb.label), i)));
      sel.addEventListener("change", () => { numbering = +sel.value; render(); });
    }
    $("prev").addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
    $("next").addEventListener("click", () => { step = Math.min(els.length, step + 1); render(); });
    $("all").addEventListener("click", () => { step = els.length; render(); });
    $("reset").addEventListener("click", () => { step = 0; render(); });

    const nodesOf = (e) => {
      const g = opts.numberings[numbering].nodes;
      return [g[e], g[e + 1]];
    };

    function assemble(upTo) {
      const K = Array.from({ length: nPos }, () => new Array(nPos).fill(0));
      for (let e = 0; e < upTo; e++) {
        const [a, b] = nodesOf(e).map((n) => n - 1);
        const k = els[e].k;
        K[a][a] += k; K[a][b] -= k; K[b][a] -= k; K[b][b] += k;
      }
      return K;
    }

    function drawBar(current) {
      const W = 640, H = 96, x0 = 40, x1 = 600, maxK = Math.max(...els.map((e) => e.k));
      const svg = svgNode("svg", { viewBox: `0 0 ${W} ${H}`, class: "asm-bar" });
      const dx = (x1 - x0) / els.length;
      els.forEach((el, e) => {
        const h = 10 + 22 * (el.k / maxK);
        const cls = e === current ? "seg cur" : e < step ? "seg done" : "seg";
        svg.appendChild(svgNode("rect", { x: x0 + e * dx, y: 44 - h / 2, width: dx, height: h, class: cls }));
        svg.appendChild(svgNode("text", { x: x0 + (e + 0.5) * dx, y: 84, class: "elabel" }, `e${e + 1}`));
      });
      const g = opts.numberings[numbering].nodes;
      for (let p = 0; p < nPos; p++) {
        const cur = current >= 0 && (p === current || p === current + 1);
        svg.appendChild(svgNode("circle", { cx: x0 + p * dx, cy: 44, r: 11, class: cur ? "node cur" : "node" }));
        svg.appendChild(svgNode("text", { x: x0 + p * dx, y: 48, class: "nlabel" }, String(g[p])));
      }
      return svg;
    }

    function render() {
      if (sel) [...sel.options].forEach((o, i) => (o.textContent = tr(opts.numberings[i].label)));
      const current = step - 1;
      const K = assemble(step);
      const touched = current >= 0 ? nodesOf(current).map((n) => n - 1) : [];

      const bar = $("bar");
      bar.innerHTML = "";
      bar.appendChild(drawBar(current));

      $("conn").innerHTML = `<thead><tr><th>${bi(UI.elem)}</th><th>k<sub>e</sub></th><th>${bi(UI.local)} 1</th><th>${bi(UI.local)} 2</th></tr></thead><tbody>` +
        els.map((el, e) => {
          const [a, b] = nodesOf(e);
          const cls = e === current ? "cur" : e < step ? "done" : "";
          return `<tr class="${cls}"><td>e${e + 1}</td><td>${fmt(el.k)}</td><td>${a}</td><td>${b}</td></tr>`;
        }).join("") + "</tbody>";

      if (current >= 0) {
        const [a, b] = nodesOf(current);
        const k = els[current].k;
        $("ke").innerHTML = `<table class="mat small-mat"><tr><th></th><th>${a}</th><th>${b}</th></tr>
          <tr><th>${a}</th><td class="nz">${fmt(k)}</td><td class="nz">${fmt(-k)}</td></tr>
          <tr><th>${b}</th><td class="nz">${fmt(-k)}</td><td class="nz">${fmt(k)}</td></tr></table>`;
      } else {
        $("ke").innerHTML = `<p class="muted small">–</p>`;
      }

      let html = `<table class="mat"><tr><th></th>${K.map((_, j) => `<th>${j + 1}</th>`).join("")}</tr>`;
      K.forEach((row, i) => {
        html += `<tr><th>${i + 1}</th>` + row.map((v, j) => {
          const hit = touched.includes(i) && touched.includes(j);
          const cls = [hit ? "hit" : "", Math.abs(v) > 1e-12 ? "nz" : ""].join(" ").trim();
          return `<td class="${cls}">${fmt(v)}</td>`;
        }).join("") + "</tr>";
      });
      $("K").innerHTML = html + "</table>";

      if (current < 0) $("msg").innerHTML = bi(UI.start);
      else {
        const [a, b] = nodesOf(current);
        const msg = { en: `e${current + 1}: ${UI.added.en} ${a} and ${b}.`, de: `e${current + 1}: ${UI.added.de} ${a} und ${b}.` };
        $("msg").innerHTML = bi(msg) + (step === els.length ? " " + bi(UI.done) : "");
      }

      const full = assemble(els.length);
      let band = 0, nnz = 0;
      full.forEach((row, i) => row.forEach((v, j) => {
        if (Math.abs(v) > 1e-12) { nnz++; band = Math.max(band, Math.abs(i - j)); }
      }));
      $("stats").innerHTML = step === els.length
        ? `<tr><td>${bi(UI.band)}</td><td><b>${band}</b></td></tr><tr><td>${bi(UI.nnz)}</td><td><b>${nnz}</b> / ${nPos * nPos}</td></tr>`
        : "";
    }

    if (window.I18n) I18n.onChange(render);
    render();
  }

  window.Assembly = { mount };
})();
