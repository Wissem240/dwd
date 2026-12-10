/* DWD Akademie — site logic (normally nothing to change here) */
(function () {
  const C = window.CONFIG, I = window.I18N;
  let lang = C.defaultLanguage;
  try { const s = localStorage.getItem("dwd-lang"); if (s && I[s]) lang = s; } catch (e) {}

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const t = (k) => (I[lang] && I[lang][k] !== undefined) ? I[lang][k] : I.fr[k];
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const money = (n) => (n === null || n === undefined || n === "") ? t("on_request") : fmt(n) + " " + (C.currency[lang] || "DT");
  const vars = () => ({ h: C.otherLanguagesHours, book: money(C.germanBookPrice) });
  const fill = (s) => String(s).replace(/\{(\w+)\}/g, (_, k) => { const v = vars(); return v[k] !== undefined ? v[k] : ""; });
  const wa = (text) => "https://wa.me/" + C.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  const minOf = (arr) => Math.min.apply(null, arr.map(x => x.price).filter(p => typeof p === "number"));
  const arrow = '<svg class="arr" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICONS = [
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V9l8-5 8 5v10"/><path d="M9 19v-6h6v6"/></svg>',
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
  ];

  /* ---------- list renderers ---------- */
  const R = {
    chips: (a) => a.map(x => `<span class="chip">${esc(fill(x))}</span>`).join(""),
    check: (a) => a.map(x => `<li>${esc(fill(x))}</li>`).join(""),
    steps: (a) => a.map(([s, d]) => `<li><strong>${esc(s)}</strong><span>${esc(d)}</span></li>`).join(""),
    numbered: (a) => a.map((x, i) => `<li><b>${i + 1}</b>${esc(x)}</li>`).join(""),
    faq: (a) => a.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(fill(r))}</p></details>`).join(""),
    facts: (a) => a.map(([b, h, p]) => `<div class="fact3"><b>${esc(b)}</b><strong>${esc(h)}</strong><span>${esc(p)}</span></div>`).join(""),
    why: (a) => a.map(([h, p], i) => `<div class="why-item"><span class="ic" aria-hidden="true">${ICONS[i % ICONS.length]}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join(""),
    goals: (a) => a.map(([n, h, p, href]) => `<a class="goal" href="${esc(href)}"><span class="need">${esc(n)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></a>`).join(""),
    uses: (a) => a.map(([n, h, p]) => `<div class="goal"><span class="need">${esc(n)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("")
  };

  function renderPacks(el) {
    const key = el.dataset.packs, it = el.dataset.variant === "it", target = el.dataset.target || "";
    el.innerHTML = (C[key] || []).map(p => {
      const items = t("pack_" + p.id + "_i") || [];
      const priced = typeof p.price === "number";
      return `<article class="pack${p.featured ? " featured" : ""}${it ? " it" : ""}">
        ${p.featured ? `<span class="badge">${esc(t("recommended"))}</span>` : ""}
        <h3>${esc(t("pack_" + p.id + "_t"))}</h3>
        <p class="desc">${esc(t("pack_" + p.id + "_d"))}</p>
        <div class="price num">${esc(money(p.price))}${priced ? "" : `<small>${esc(t("on_request_sub"))}</small>`}</div>
        <ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <a class="btn ${p.featured ? (it ? "btn-light" : "btn-red") : "btn-line"}" href="contact.html#${esc(p.id === "chancen" ? "chancenkarte" : target)}">${esc(t("pack_cta"))} ${arrow}</a>
      </article>`;
    }).join("");
  }

  function renderGerman() {
    const rows = $("#levelRows"); if (!rows) return;
    const maxH = Math.max.apply(null, C.german.map(g => g.hours));
    const groups = {};
    C.german.forEach(g => { const k = g.level.split(".")[0]; (groups[k] = groups[k] || []).push(g); });
    const cefr = t("cefr");
    rows.innerHTML = Object.keys(groups).map(k =>
      `<div class="cefr-row"><b>${esc(k)}</b><span>${esc(cefr[k] || "")}</span></div>` +
      groups[k].map(g => `<div class="lvl-row"><span class="lvl-code">${esc(g.level)}</span>
        <span class="lvl-hours"><span class="bar"><i style="width:${Math.round(g.hours / maxH * 100)}%"></i></span><small class="num">${g.hours} ${esc(t("hours_unit"))}</small></span>
        <span class="lvl-price num">${esc(money(g.price))}</span></div>`).join("")).join("");
    $("#bookNote").textContent = t("book_note").replace("{x}", money(C.germanBookPrice));
  }

  function renderLanguages() {
    const el = $("#priceSteps"); if (!el) return;
    const cefr = t("cefr");
    el.innerHTML = C.otherLanguages.map(o => `<div class="price-step"><span class="lv">${esc(o.level)}</span><span class="nm">${esc(cefr[o.level] || "")}</span>
      <span class="pr num">${esc(money(o.price))}</span><span class="hr">${esc(t("per_level").replace("{h}", C.otherLanguagesHours))}</span></div>`).join("");
  }

  function computed() {
    const totalP = C.german.reduce((s, g) => s + (g.price || 0), 0);
    const totalH = C.german.reduce((s, g) => s + (g.hours || 0), 0);
    const first = C.german[0] ? C.german[0].level : "", last = C.german.length ? C.german[C.german.length - 1].level : "";
    return {
      "total-price": money(totalP),
      "total-hours": totalH + " " + t("hours_unit"),
      "total-books": "+ " + money(C.germanBookPrice * C.german.length),
      "route": first + " → " + last,
      "from-german": t("from") + " " + money(minOf(C.german)),
      "from-languages": t("from") + " " + money(minOf(C.otherLanguages)),
      "lang-hours": C.otherLanguagesHours + " " + t("hours_unit"),
      "followers": C.facebookFollowers,
      "modules": String(C.german.length),
      "phone": C.phone, "email": C.email,
      "address": C.address[lang] || C.address.fr,
      "hours": C.openingHours[lang] || C.openingHours.fr || "",
      "year": String(new Date().getFullYear())
    };
  }

  const pageEl = document.querySelector("[data-page]");
  const page = pageEl ? pageEl.dataset.page : "";

  /* ---------- main render ---------- */
  function render() {
    const root = document.documentElement;
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = fill(v); });
    $$("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$("[data-list]").forEach(el => { const v = t(el.dataset.list); if (Array.isArray(v)) el.innerHTML = R[el.dataset.tpl || "check"](v); });
    $$("[data-packs]").forEach(renderPacks);
    renderGerman(); renderLanguages();
    const c = computed();
    $$("[data-c]").forEach(el => { el.textContent = c[el.dataset.c] ?? ""; });
    $$("[data-hide-empty]").forEach(el => { el.hidden = !c[el.dataset.hideEmpty]; });
    $$(".lang-switch button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$("[data-href]").forEach(el => {
      const k = el.dataset.href;
      el.href = k === "wa" ? wa(t("wa_hello")) : k === "tel" ? "tel:" + C.phone.replace(/\s/g, "") : k === "maps" ? C.mapsUrl : k === "fb" ? C.facebookUrl : k === "mail" ? "mailto:" + C.email : el.href;
    });
    $$("[data-levels]").forEach(el => { el.innerHTML = C.german.map(g => `<span>${esc(g.level)}</span>`).join(""); });
    const ann = $(".announce"); if (ann) ann.hidden = !C.showItalyBanner || page === "italy";
    renderForm();
  }

  /* ---------- nav ---------- */
  $$(".main-nav a").forEach(a => { if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); });
  const menuBtn = $("#menuBtn"), nav = $("#mainNav");
  if (menuBtn) {
    menuBtn.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(o)); });
    nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
  }
  $$(".lang-switch button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("dwd-lang", lang); } catch (e) {}
    render();
  }));

  /* ---------- toast + copy ---------- */
  let tt;
  function toast(m) { const el = $("#toast"); if (!el) return; el.textContent = m; el.hidden = false; clearTimeout(tt); tt = setTimeout(() => el.hidden = true, 1800); }
  $$("[data-copy]").forEach(btn => btn.addEventListener("click", () => {
    const val = btn.dataset.copy === "phone" ? C.phone : C.email;
    const fallback = () => { const el = $(`[data-c="${btn.dataset.copy}"]`); if (!el) return; const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(val).then(() => toast(t("copied") + " : " + val), fallback); else fallback(); } catch (e) { fallback(); }
  }));

  /* ---------- form ---------- */
  const PROGRAM_IDS = ["german", "ausbildung", "chancenkarte", "italy", "english", "french", "spanish", "italian"];
  const form = $("#enrollForm");
  function renderForm() {
    if (!form) return;
    const prog = $("#f-program"), lev = $("#f-level");
    const pv = prog.value || (PROGRAM_IDS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "german");
    const li = lev.selectedIndex;
    const names = t("programs");
    prog.innerHTML = PROGRAM_IDS.map(id => `<option value="${id}">${esc(names[id])}</option>`).join("");
    prog.value = pv;
    lev.innerHTML = t("levels").map(x => `<option>${esc(x)}</option>`).join("");
    if (li >= 0) lev.selectedIndex = li;
    if (!$("#formDone").hidden) buildMessage();
  }
  window.addEventListener("hashchange", () => {
    const h = location.hash.slice(1);
    if (form && PROGRAM_IDS.includes(h)) $("#f-program").value = h;
  });
  function buildMessage() {
    const L = t("fl");
    const d = { name: $("#f-name").value.trim(), phone: $("#f-phone").value.trim(), email: $("#f-email").value.trim(),
      program: $("#f-program").selectedOptions[0].textContent, level: $("#f-level").value, message: $("#f-msg").value.trim() };
    const lines = [t("msg_hello"), "", `${L.name}: ${d.name}`, `${L.phone}: ${d.phone}`];
    if (d.email) lines.push(`${L.email}: ${d.email}`);
    lines.push(`${L.program}: ${d.program}`, `${L.level}: ${d.level}`);
    if (d.message) lines.push("", `${L.message}: ${d.message}`);
    const text = lines.join("\n");
    $("#msgPreview").textContent = text;
    $("#sendWa").href = wa(text);
    $("#sendMail").href = "mailto:" + C.email + "?subject=" + encodeURIComponent(t("msg_subject") + " – " + d.name) + "&body=" + encodeURIComponent(text);
  }
  function setErr(id, msg) { const el = $("#err-" + id); el.textContent = msg || ""; el.hidden = !msg; el.closest(".field").classList.toggle("invalid", !!msg); }
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = $("#f-name").value.trim(), digits = $("#f-phone").value.replace(/\D/g, "");
      setErr("name", name ? "" : t("err_name"));
      setErr("phone", digits.length >= 8 ? "" : t("err_phone"));
      if (!name || digits.length < 8) { (name ? $("#f-phone") : $("#f-name")).focus(); return; }
      buildMessage(); form.hidden = true; $("#formDone").hidden = false; $("#sendWa").focus();
    });
    $("#editBtn").addEventListener("click", () => { $("#formDone").hidden = true; form.hidden = false; $("#f-name").focus(); });
  }

  render();
})();
