// I18n: English/German switching for every page. Load it synchronously in <head>, before other assets.
//
// In HTML, write both languages side by side and mark them: <p lang="en">…</p><p lang="de">…</p>
// (or inline <span lang="en">…</span><span lang="de">…</span>). CSS shows only the active language.
// Equations and code that are the same in both languages stay unmarked.
//
// In JS, a text is either a plain string or { en, de }:
//   I18n.t(text)     → the string for the active language (for SVG text, attributes, <option>s)
//   I18n.html(text)  → both languages as marked spans (for injected HTML; switches without re-rendering)
//   I18n.onChange(fn), I18n.set("de"), I18n.lang()
// A ?lang=de URL parameter selects the language (and remembers it), e.g. for sharing a German link.
(function () {
  const KEY = "fem-course-lang";
  const LANGS = ["en", "de"];
  const listeners = [];

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  const fromUrl = new URLSearchParams(location.search).get("lang");
  let current = LANGS.includes(fromUrl) ? fromUrl : LANGS.includes(stored()) ? stored() : "en";
  if (fromUrl === current) {
    try { localStorage.setItem(KEY, current); } catch (e) { /* ignore */ }
  }

  function apply() {
    document.documentElement.dataset.lang = current;
    document.documentElement.lang = current;
  }

  function set(lang) {
    if (!LANGS.includes(lang) || lang === current) return;
    current = lang;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode: keep for this page only */ }
    apply();
    listeners.forEach((fn) => fn(current));
  }

  function t(text) {
    if (text == null) return "";
    return typeof text === "string" ? text : text[current] ?? text.en;
  }

  function html(text) {
    if (text == null) return "";
    if (typeof text === "string") return text;
    return `<span lang="en">${text.en}</span><span lang="de">${text.de ?? text.en}</span>`;
  }

  apply();
  window.I18n = { t, html, set, lang: () => current, onChange: (fn) => listeners.push(fn) };
})();
