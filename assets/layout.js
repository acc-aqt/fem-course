// Shared page chrome: a sticky top bar (course home link, page title, EN/DE switch) and, on wide
// screens, a table of contents built from the <h2> headings inside <main>.
// Needs i18n.js. Page titles come from <body data-title="…" data-title-de="…">.
// Usage: <script src="../assets/layout.js" defer></script>
(function () {
  const home = document.currentScript.src.replace(/assets\/layout\.js(\?.*)?$/, "index.html");

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function pageTitle() {
    const b = document.body.dataset;
    return { en: b.title || "", de: b.titleDe || b.title || "" };
  }

  function topbar() {
    const bar = document.createElement("div");
    bar.className = "topbar";
    bar.innerHTML = `<div class="inner">
      <a class="home" href="${home}">
        <svg class="logo" viewBox="0 0 20 20" aria-hidden="true"><g fill="none" stroke="#f3c58f" stroke-width="1.4"><path d="M2 17L10 3L18 17Z M6 10L14 10L10 17Z"/></g></svg>
        ${I18n.html({ en: "FEM from the inside", de: "FEM von innen" })}
      </a>
      <span class="here">${I18n.html(pageTitle())}</span>
      <div class="lang-switch" role="group" aria-label="Language / Sprache">
        <button type="button" data-lang="en">EN</button><button type="button" data-lang="de">DE</button>
      </div>
    </div>`;
    document.body.prepend(bar);

    const buttons = [...bar.querySelectorAll(".lang-switch button")];
    const sync = () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === I18n.lang())));
      const title = I18n.t(pageTitle());
      if (title) document.title = title;
    };
    buttons.forEach((b) => b.addEventListener("click", () => I18n.set(b.dataset.lang)));
    I18n.onChange(sync);
    sync();
  }

  function toc() {
    const main = document.querySelector("main");
    const heads = main ? [...main.querySelectorAll("h2")] : [];
    if (heads.length < 3) return;
    const nav = document.createElement("nav");
    nav.className = "toc";
    nav.innerHTML = `<div class="label">${I18n.html({ en: "On this page", de: "Auf dieser Seite" })}</div>`;
    const links = heads.map((h) => {
      const label = h.cloneNode(true);
      label.querySelectorAll(".num").forEach((n) => n.remove());
      const en = label.querySelector('[lang="en"]');
      h.id = h.id || slug((en || label).textContent);
      const a = document.createElement("a");
      a.href = "#" + h.id;
      a.innerHTML = label.innerHTML;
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
