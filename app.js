/* HY Marketing — builds the page from content.js. You shouldn't need to edit this file. */
{
  const S = window.SITE;
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const money = n => "$" + Number(n).toLocaleString("en-US");
  const get = path => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* simple text slots: <x data-t="hero.headline"> */
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = get(el.dataset.t) ?? ""; });

  /* ticker */
  const strip = S.businessTypes.map(t => `<span>${esc(t)}</span>`).join("").repeat(3);
  $("#ticker").innerHTML = strip + strip;

  /* how it works */
  const icons = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="6.5" r="3"/><circle cx="6" cy="17.5" r="3"/><path d="M8.5 8.2 20 18M8.5 15.8 20 6"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M21 3 2.5 10.5l7 2.5 2.5 7z"/><path d="m9.5 13 5-5"/></svg>'
  ];
  $("#steps").innerHTML = S.steps.map((s, i) =>
    `<li><div class="ico">${icons[i % icons.length]}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");

  /* our work (switch on/off with showWork in content.js) */
  if (!S.showWork) {
    $("#work").remove();
    document.querySelector('.top nav a[href="#work"]')?.remove();
    // keep the alternating section colors in step
    $("#packages").classList.add("alt");
    $("#addons").classList.remove("alt");
  }
  const media = (w, label, i) => w.video
    ? `<div class="tile"><video src="${esc(w.video)}" ${w.poster ? `poster="${esc(w.poster)}"` : ""} muted loop playsinline preload="metadata" aria-label="${esc(label || c.client)} video"></video><button class="sound" type="button">Sound on</button></div>`
    : `<div class="tile"><div class="ph" style="--x:${[25, 70, 40, 85, 15, 55][i % 6]}%"><span class="tag">Coming soon</span><span class="play"></span><b>${esc(label)}</b></div></div>`;

  const c = S.caseStudy;
  const box = (v, cls, word) => `<div class="${cls}${v === "" ? " empty" : ""}"><small>${word}</small><strong>${v === "" ? "—" : esc(v)}</strong></div>`;
  const missing = c.stats.some(s => s.before === "" || s.after === "");
  const caseHtml = `<article class="case">
      ${media(c, "", 0)}
      <div class="case-info">
        <span class="lbl">${esc(c.label)}</span>
        <h3>${esc(c.client)}</h3>
        ${c.period ? `<p class="per">${esc(c.period)}</p>` : ""}
        ${c.stats.map(s => `<div class="stat"><span class="nm">${esc(s.name)}</span>
          <div class="ba">${box(s.before, "before", "Before")}<i>→</i>${box(s.after, "after", "After")}</div></div>`).join("")}
        ${missing ? `<p class="soon">Results coming soon.</p>` : ""}
      </div>
    </article>`;
  if (S.showWork) $("#workGrid").innerHTML = caseHtml
    + S.work.map((w, i) => media(w, w.label, i + 1)).join("")
    + `<a class="next" href="#contact" data-pick="sample"><b>Your business could be next.</b><span>${esc(S.ctaLabel)} →</span></a>`;

  // play videos only while on screen; tap a video or its button for sound
  const vids = document.querySelectorAll(".tile video");
  if (vids.length) {
    const playObs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !reduce) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.4 });
    vids.forEach(v => {
      playObs.observe(v);
      const btn = v.nextElementSibling;
      const toggle = () => { v.muted = !v.muted; btn.textContent = v.muted ? "Sound on" : "Sound off"; if (v.paused) v.play().catch(() => {}); };
      v.addEventListener("click", toggle);
      btn.addEventListener("click", toggle);
    });
  }

  /* packages */
  $("#plans").innerHTML = S.packages.map(p => `<article class="plan${p.popular ? " pop" : ""}">
      ${p.popular ? `<span class="badge">${esc(S.popularLabel)}</span>` : ""}
      <h3>${esc(p.name)}</h3>
      <div class="price"><b>${money(p.price)}</b><span>/ month</span></div>
      <p class="vids">${esc(p.videos)}</p>
      <ul><li>${esc(p.shoots)}</li><li>${esc(p.platforms)}</li>${p.extras.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <a class="btn" href="#contact" data-pick="${esc(p.name)}">Choose ${esc(p.name)}</a>
    </article>`).join("");

  /* add-ons */
  $("#addonList").innerHTML = S.addons.map(a => `<li>
      <span class="n">${esc(a.name)}${a.detail ? `<span class="d">${esc(a.detail)}</span>` : ""}</span>
      <span class="p"><b>${money(a.price)}</b>${a.unit ? `<small>${esc(a.unit)}</small>` : ""}</span>
    </li>`).join("");

  /* founding offer */
  const f = S.founding;
  const base = S.packages.find(p => p.name === f.package);
  const left = Math.max(0, f.spots - f.spotsTaken);
  $("#offer").innerHTML = `<div class="offer-grid">
      <div>
        <h2>${esc(f.title)}</h2>
        <p class="big">${esc(f.package)} for ${money(f.price)} a month.</p>
        <p class="was">For your first ${esc(f.months)} months${base ? `. Normally <s>${money(base.price)}</s>` : ""}.</p>
        <p class="txt">${esc(left ? f.text : f.fullText)}</p>
      </div>
      <div class="spots">
        <p><b>${left} of ${esc(f.spots)}</b>founding spots left</p>
        <div class="meter" style="--n:${Number(f.spots) || 3}">${Array.from({ length: f.spots }, (_, i) => `<i class="${i < f.spotsTaken ? "taken" : ""}"></i>`).join("")}</div>
        ${left
          ? `<a class="btn" href="#contact" data-pick="founding">${esc(f.button)}</a>`
          : `<a class="btn" href="#contact" data-pick="sample">${esc(S.ctaLabel)}</a>`}
      </div>
    </div>`;

  /* faq */
  $("#faqList").innerHTML = S.faq.map(q => `<div><dt>${esc(q.q)}</dt><dd>${esc(q.a)}</dd></div>`).join("")
    + `<div class="ask"><dt>Something else?</dt><a class="btn" href="#contact" data-pick="unsure">Ask us anything</a></div>`;

  /* contact */
  const C = S.contact;
  const opts = [
    { v: "sample", t: C.sampleOption },
    ...S.packages.map(p => ({ v: p.name, t: `${p.name} (${money(p.price)}/month)` })),
    ...(left ? [{ v: "founding", t: `Founding offer: ${f.package} for ${money(f.price)}/month` }] : []),
    { v: "unsure", t: C.unsureOption }
  ];
  $("#f-package").innerHTML = opts.map(o => `<option value="${esc(o.v)}">${esc(o.t)}</option>`).join("");
  $("#f-type").innerHTML += C.businessTypes.map(t => `<option>${esc(t)}</option>`).join("");

  for (const id of ["#igLink", "#igFoot"]) { const a = $(id); a.href = S.instagramUrl; a.textContent = S.instagramHandle; }
  $("#mailFoot").textContent = S.email;
  $("#yr").textContent = new Date().getFullYear();

  // any button with data-pick pre-selects that package in the form
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-pick]");
    if (!a) return;
    const sel = $("#f-package");
    if ([...sel.options].some(o => o.value === a.dataset.pick)) sel.value = a.dataset.pick;
  });

  const form = $("#form"), err = $("#formErr"), done = $("#done");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    err.textContent = "";
    form.querySelectorAll(".bad").forEach(x => x.classList.remove("bad"));
    const bad = [...form.elements].filter(x => x.willValidate && !x.checkValidity());
    if (bad.length) {
      bad.forEach(x => x.classList.add("bad"));
      err.textContent = bad.some(x => x.type === "email" && x.value) ? "Please check your email address." : "Please fill in your name, business, phone and business type.";
      bad[0].focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const pkgText = $("#f-package").selectedOptions[0]?.textContent || "";
    const btn = form.querySelector("button[type=submit]");

    if (S.formEndpoint) {
      btn.disabled = true;
      try {
        const body = new FormData(form);
        body.set("package", pkgText);
        const r = await fetch(S.formEndpoint, { method: "POST", body, headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error(r.status);
        showDone(`<h3>${esc(C.thanks)}</h3><p>${esc(C.dmLine)}: <a class="mail" href="${esc(S.instagramUrl)}">${esc(S.instagramHandle)}</a></p>`);
        form.reset();
      } catch {
        err.textContent = "That didn't go through. Please try again, or DM us on Instagram.";
      } finally { btn.disabled = false; }
      return;
    }

    // no form service yet: hand the message to the visitor's email app
    const subject = `Free sample video: ${d.business}`;
    const lines = [
      `Name: ${d.name}`, `Business: ${d.business}`, `Type: ${d.business_type}`,
      `Phone: ${d.phone}`, `Email: ${d.email || "-"}`, `Interested in: ${pkgText}`,
      d.message ? `\n${d.message}` : ""
    ];
    const href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    showDone(`<h3>One last tap.</h3>
      <p>Your message is ready. Tap below to send it from your email app to <span class="mail">${esc(S.email)}</span>.</p>
      <a class="btn big" href="${esc(href)}">Send my message</a>
      <p>${esc(C.dmLine)}: <a class="mail" href="${esc(S.instagramUrl)}">${esc(S.instagramHandle)}</a></p>
      <button class="btn ghost sm" type="button" id="editForm">Edit my details</button>`);
    $("#editForm").addEventListener("click", () => { done.hidden = true; form.hidden = false; });
  });

  function showDone(html) {
    done.innerHTML = html;
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
    done.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }

  /* sticky phone button: hide while the hero button or the contact section is on screen */
  const dock = $("#dock"), seen = new Set();
  const dockObs = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    dock.classList.toggle("hide", seen.size > 0);
  });
  dockObs.observe($("#heroCta"));
  dockObs.observe($("#contact"));

  /* little timecode on the hero phone */
  if (!reduce) {
    let s = 0;
    setInterval(() => { s = (s + 1) % 9; $("#tc").textContent = "00:0" + s; }, 1000);
  }
}
