// MatrixDrill.mount(selector, { answer, rowLabels?, colLabels?, unit?, tol? })
// A grid of number inputs the learner fills in; "Check" colours each cell right/wrong,
// "Show solution" fills in the rest. answer is a 2D array (use one column for a vector).
// Labels and unit may be strings or { en, de } (see i18n.js). Accepts "," as decimal mark;
// an empty cell counts as 0.
(function () {
  const tr = (x) => (x == null ? "" : window.I18n ? I18n.t(x) : typeof x === "string" ? x : x.en);
  const bi = (x) => (window.I18n ? I18n.html(x) : tr(x));
  const UI = {
    check: { en: "Check", de: "Prüfen" },
    solution: { en: "Show solution", de: "Lösung zeigen" },
    reset: { en: "Clear", de: "Leeren" },
    allRight: { en: "All entries right.", de: "Alle Einträge richtig." },
    some: { en: " of ", de: " von " },
    wrongCells: { en: " entries right. Red cells are off; fix them and check again.", de: " Einträgen richtig. Rote Zellen stimmen nicht; korrigiere sie und prüfe erneut." },
    shown: { en: "Solution filled in. Cover it and try again from memory later.", de: "Lösung eingetragen. Deck sie ab und versuch es später aus dem Gedächtnis." },
  };

  function parse(s) {
    const t = String(s).trim().replace(",", ".").replace("−", "-");
    return t === "" ? 0 : Number(t);
  }

  function mount(selector, opts) {
    const root = document.querySelector(selector);
    root.classList.add("mdrill");
    const A = opts.answer;
    const tol = opts.tol ?? 1e-6;
    const inputs = [];

    const table = document.createElement("table");
    table.className = "mgrid";
    const head = document.createElement("tr");
    head.appendChild(document.createElement("th"));
    (opts.colLabels || A[0].map(() => "")).forEach((c) => {
      const th = document.createElement("th");
      th.innerHTML = c;
      head.appendChild(th);
    });
    if (opts.colLabels) table.appendChild(head);

    A.forEach((row, i) => {
      const tr_ = document.createElement("tr");
      const th = document.createElement("th");
      th.innerHTML = opts.rowLabels ? opts.rowLabels[i] : "";
      tr_.appendChild(th);
      inputs.push(row.map(() => {
        const td = document.createElement("td");
        const inp = document.createElement("input");
        inp.type = "text";
        inp.inputMode = "decimal";
        inp.autocomplete = "off";
        inp.addEventListener("input", () => (inp.className = ""));
        td.appendChild(inp);
        tr_.appendChild(td);
        return inp;
      }));
      table.appendChild(tr_);
    });

    const feedback = document.createElement("div");
    feedback.className = "feedback";
    const actions = document.createElement("div");
    actions.className = "actions";
    const btn = (label, cls, fn) => {
      const b = document.createElement("button");
      b.type = "button";
      if (cls) b.className = cls;
      b.innerHTML = bi(label);
      b.addEventListener("click", fn);
      actions.appendChild(b);
      return b;
    };

    function check() {
      let right = 0, total = 0;
      inputs.forEach((row, i) => row.forEach((inp, j) => {
        total++;
        const v = parse(inp.value);
        const want = A[i][j];
        const ok = !Number.isNaN(v) && Math.abs(v - want) <= tol * Math.max(1, Math.abs(want));
        inp.className = ok ? "right" : "wrong";
        if (ok) right++;
      }));
      feedback.className = "feedback " + (right === total ? "right" : "wrong");
      feedback.innerHTML = right === total ? bi(UI.allRight) : `${right}${bi(UI.some)}${total}${bi(UI.wrongCells)}`;
    }

    function solve() {
      inputs.forEach((row, i) => row.forEach((inp, j) => {
        if (inp.className !== "right") { inp.value = String(A[i][j]); inp.className = "shown"; }
      }));
      feedback.className = "feedback";
      feedback.innerHTML = bi(UI.shown);
    }

    function clear() {
      inputs.flat().forEach((inp) => { inp.value = ""; inp.className = ""; });
      feedback.className = "feedback";
      feedback.innerHTML = "";
    }

    btn(UI.check, "primary", check);
    btn(UI.solution, "", solve);
    btn(UI.reset, "", clear);

    const wrap = document.createElement("div");
    wrap.className = "mgrid-wrap";
    wrap.appendChild(table);
    if (opts.unit) {
      const u = document.createElement("div");
      u.className = "muted small";
      u.innerHTML = bi(opts.unit);
      wrap.appendChild(u);
    }
    root.innerHTML = "";
    root.appendChild(wrap);
    root.appendChild(feedback);
    root.appendChild(actions);
    inputs.flat().forEach((inp) => inp.addEventListener("keydown", (e) => e.key === "Enter" && check()));
    if (window.Math_ && Math_.render) Math_.render(root);
  }

  window.MatrixDrill = { mount };
})();
