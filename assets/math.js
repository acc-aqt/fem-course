// Renders $…$ (inline) and $$…$$ (display) math with the bundled KaTeX (assets/vendor/katex),
// so pages work offline and from file://.
// Math_.render(node) renders a node added later (used by quiz.js and widgets).
(function () {
  const BASE = document.currentScript.src.replace(/math\.js(\?.*)?$/, "vendor/katex/");
  const OPTIONS = {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
    ],
    throwOnError: false,
  };
  let ready = false;
  const pending = [];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error("Could not load " + src));
      document.head.appendChild(s);
    });
  }

  function render(node) {
    if (!ready) return pending.push(node);
    window.renderMathInElement(node, OPTIONS);
  }

  window.Math_ = { render };

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = BASE + "katex.min.css";
  document.head.appendChild(css);

  loadScript(BASE + "katex.min.js")
    .then(() => loadScript(BASE + "auto-render.min.js"))
    .then(() => {
      ready = true;
      const start = () => {
        render(document.body);
        pending.splice(0).forEach(render);
      };
      document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
    })
    .catch((e) => console.error(e));
})();
