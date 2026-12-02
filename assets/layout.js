// Shared page chrome: a sticky top bar linking to the course home, and (on wide screens)
// a table of contents built from the <h2> headings inside <main>, highlighting the current section.
// Usage: <script src="../assets/layout.js" defer></script>
(function () {
  const home = document.currentScript.src.replace(/assets\/layout\.js(\?.*)?$/, "index.html");

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function topbar() {
    const here = document.body.dataset.title || "";
    const bar = document.createElement("div");
    bar.className = "topbar";
    bar.innerHTML = `<div class="inner">
      <a href="${home}">
        <svg class="logo" viewBox="0 0 20 20" aria-hidden="true"><g fill="none" stroke="#f3c58f" stroke-width="1.4"><path d="M2 17L10 3L18 17Z M6 10L14 10L10 17Z"/></g></svg>
        FEM from the inside
      </a>
      <span class="here">${here}</span>
    </div>`;
    document.body.prepend(bar);
  }

  function toc() {
    const main = document.querySelector("main");
    const heads = main ? [...main.querySelectorAll("h2")] : [];
    if (heads.length < 3) return;
    const nav = document.createElement("nav");
    nav.className = "toc";
    nav.innerHTML = '<div class="label">On this page</div>';
    const links = heads.map((h) => {
      const text = [...h.childNodes].filter((n) => !(n.classList && n.classList.contains("num"))).map((n) => n.textContent).join("").trim();
      h.id = h.id || slug(text);
      const a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = text;
      nav.appendChild(a);
      return a;
    });
    document.body.appendChild(nav);

    const hero = document.querySelector(".hero");
    const spy = () => {
      nav.classList.toggle("shown", !hero || hero.getBoundingClientRect().bottom < 60);
      let current = 0;
      heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) current = i; });
      links.forEach((a, i) => a.classList.toggle("active", i === current));
    };
    document.addEventListener("scroll", spy, { passive: true });
    spy();
  }

  topbar();
  toc();
})();
