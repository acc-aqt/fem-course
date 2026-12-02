// Quiz.mount(selector, questions)
// Question shapes:
//   { kind: "choice", prompt, options: [...], answer: index, explain? }
//   { kind: "number", prompt, answer: number, tol?: relative tolerance (default 0.02), unit?, explain? }
// Any text (prompt, option, explain) may be a string or { en, de } (see i18n.js), and may contain $…$ math.
// Questions answered wrong come back at the end until they are right.
(function () {
  function el(tag, attrs, children) {
    const e = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => (k === "html" ? (e.innerHTML = v) : e.setAttribute(k, v)));
    (children || []).forEach((c) => e.appendChild(c));
    return e;
  }

  function typeset(node) {
    if (window.Math_ && Math_.render) Math_.render(node);
  }

  const tr = (x) => (window.I18n ? I18n.t(x) : typeof x === "string" ? x : x.en);
  const bi = (x) => (window.I18n ? I18n.html(x) : tr(x));
  const UI = {
    review: { en: "Review · ", de: "Wiederholung · " },
    next: { en: "Next →", de: "Weiter →" },
    check: { en: "Check", de: "Prüfen" },
    correct: { en: "Correct.", de: "Richtig." },
    notQuite: { en: "Not quite.", de: "Nicht ganz." },
    answer: { en: "Answer:", de: "Lösung:" },
    number: { en: "Number", de: "Zahl" },
    numberIn: { en: "Number, in ", de: "Zahl, in " },
    toReview: { en: " to review. Wrong answers come back until you get them right.", de: " zum Wiederholen. Falsche Antworten kommen zurück, bis sie sitzen." },
    reviewThem: { en: "Review them →", de: "Wiederholen →" },
    done: { en: "Done. ", de: "Fertig. " },
    firstTry: { en: " right on the first try.", de: " beim ersten Versuch richtig." },
    spacing: { en: "Come back in a few days and redo it from memory, before the next lesson. Spacing is what makes it stick.", de: "Mach das Quiz in ein paar Tagen noch einmal aus dem Gedächtnis, vor der nächsten Lektion. Der Abstand sorgt dafür, dass es hängen bleibt." },
    restart: { en: "Start over", de: "Von vorn" },
  };

  function parseNumber(s) {
    return Number(String(s).trim().replace(",", "."));
  }

  function mount(selector, questions) {
    const root = document.querySelector(selector);
    root.classList.add("quiz");
    let queue = questions.map((q, i) => ({ ...q, id: i }));
    let missed = [];
    let pos = 0;
    let round = 1;
    let firstTryRight = 0;

    function render() {
      root.innerHTML = "";
      if (pos >= queue.length) return renderEnd();
      const q = queue[pos];
      const card = el("div", { class: "card" });
      card.appendChild(el("div", { class: "progress", html: `${round > 1 ? bi(UI.review) : ""}${pos + 1} / ${queue.length}` }));
      const bar = el("div", { class: "bar" }, [el("span")]);
      bar.firstChild.style.width = `${(pos / queue.length) * 100}%`;
      card.appendChild(bar);
      card.appendChild(el("div", { class: "prompt", html: bi(q.prompt) }));

      const feedback = el("div", { class: "feedback" });
      const actions = el("div", { class: "actions" });
      const next = el("button", { type: "button", class: "primary", html: bi(UI.next) });
      next.addEventListener("click", () => { pos++; render(); });

      function finish(correct, message) {
        feedback.className = "feedback " + (correct ? "right" : "wrong");
        feedback.innerHTML = message + (q.explain ? ` <span class="muted">${bi(q.explain)}</span>` : "");
        typeset(feedback);
        if (!correct) missed.push(q);
        else if (round === 1) firstTryRight++;
        actions.appendChild(next);
        next.focus();
      }

      if (q.kind === "choice") {
        const opts = el("div", { class: "opts" });
        q.options.forEach((text, i) => {
          const b = el("button", { type: "button", html: bi(text) });
          b.addEventListener("click", () => {
            opts.querySelectorAll("button").forEach((x) => (x.disabled = true));
            const ok = i === q.answer;
            b.classList.add(ok ? "right" : "wrong");
            opts.children[q.answer].classList.add("right");
            finish(ok, bi(ok ? UI.correct : UI.notQuite));
          });
          opts.appendChild(b);
        });
        card.appendChild(opts);
      } else {
        const input = el("input", { type: "text", inputmode: "decimal", autocomplete: "off" });
        const placeholder = () => (input.placeholder = q.unit ? tr(UI.numberIn) + q.unit : tr(UI.number));
        placeholder();
        if (window.I18n) I18n.onChange(placeholder);
        const check = el("button", { type: "button", class: "primary", html: bi(UI.check) });
        const submit = () => {
          if (input.disabled) return;
          const given = parseNumber(input.value);
          if (input.value.trim() === "" || Number.isNaN(given)) return;
          input.disabled = true;
          check.remove();
          const tol = q.tol ?? 0.02;
          const ok = q.answer === 0 ? Math.abs(given) < 1e-9 : Math.abs(given - q.answer) <= tol * Math.abs(q.answer);
          const shown = `${+q.answer.toPrecision(4)}${q.unit ? " " + q.unit : ""}`;
          finish(ok, ok ? `${bi(UI.correct)} (${shown})` : `${bi(UI.answer)} <b>${shown}</b>.`);
        };
        check.addEventListener("click", submit);
        input.addEventListener("keydown", (e) => e.key === "Enter" && submit());
        card.appendChild(input);
        actions.appendChild(check);
        setTimeout(() => input.focus(), 50);
      }
      card.appendChild(feedback);
      card.appendChild(actions);
      root.appendChild(card);
      typeset(card);
    }

    function renderEnd() {
      const card = el("div", { class: "card" });
      if (missed.length) {
        card.appendChild(el("div", { class: "prompt", html: `${missed.length}${bi(UI.toReview)}` }));
        const again = el("button", { type: "button", class: "primary", html: bi(UI.reviewThem) });
        again.addEventListener("click", () => { queue = missed; missed = []; pos = 0; round++; render(); });
        card.appendChild(el("div", { class: "actions" }, [again]));
      } else {
        card.appendChild(el("div", { class: "prompt", html: `${bi(UI.done)}${firstTryRight} / ${questions.length}${bi(UI.firstTry)}` }));
        card.appendChild(el("p", { class: "muted", html: bi(UI.spacing) }));
        const restart = el("button", { type: "button", html: bi(UI.restart) });
        restart.addEventListener("click", () => mount(selector, questions));
        card.appendChild(el("div", { class: "actions" }, [restart]));
      }
      root.appendChild(card);
    }

    render();
  }

  window.Quiz = { mount };
})();
