/* BIO-LAB AI — ilova mantiqi (sof HTML/CSS/JS, serversiz) */
(function () {
  "use strict";
  const A = window.ANIMALS;
  const byId = (id) => A.find((x) => x.id === id) || A[0];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- xotira (localStorage, xavfsiz) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("bla_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("bla_" + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
    clear() { try { Object.keys(localStorage).filter((k) => k.startsWith("bla_")).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ } }
  };

  const S = { feed: "sigir", health: "sigir", chart: "sigir", a: "sigir", b: "qoy", filter: "all", q: "", ctx: null };
  const PAGES = {
    home: { ic: "🏠", t: "Bosh sahifa", h: "BIO-LAB AI", s: "Ilm, tajriba va sun’iy intellekt bilan chorvachilikni rivojlantiramiz!" },
    list: { ic: "🐾", t: "Hayvonlar ro‘yxati", h: "Hayvonlar ro‘yxati", s: "Kerakli hayvon haqida ma’lumot oling" },
    compare: { ic: "⚖️", t: "Taqqoslash", h: "Ikki hayvonni taqqoslash", s: "Ikki hayvonni solishtirib, ularning farq va o‘xshash tomonlarini bilib oling!" },
    feed: { ic: "🌿", t: "Oziqlantirish", h: "Oziqlantirish", s: "Hayvonlarni to‘g‘ri oziqlantirish – sog‘lom va mahsuldor hayot garovi!" },
    health: { ic: "💚", t: "Sog‘liq va emlash", h: "Sog‘liq va emlash", s: "Emlash jadvali, kasalliklar va davolash usullari" },
    qa: { ic: "💬", t: "Savol-javob", h: "Savol-javob", s: "Savolingiz bormi? Biz javob beramiz!" },
    chart: { ic: "📈", t: "O‘sish grafigi", h: "O‘sish grafigi", s: "Hayvoningizning o‘sishini oyma-oy kuzatib boring" },
    settings: { ic: "⚙️", t: "Sozlamalar", h: "Sozlamalar", s: "Ko‘rinish, shahar va ma’lumotlar" },
    about: { ic: "🌱", t: "Biz haqimizda", h: "Biz haqimizda", s: "BIO-LAB AI nima va nima uchun yaratilgan" }
  };

  /* ---------- umumiy yordamchilar ---------- */
  function toast(msg) {
    $$(".toast").forEach((t) => t.remove());
    const t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2400);
  }
  const chips = (cur, key) => `<div class="feed-top">${A.map((a) => `
    <button class="acard ${a.id === cur ? "sel" : ""}" data-pick="${key}:${a.id}" aria-pressed="${a.id === cur}">
      <div class="ph-img" style="aspect-ratio:2/1"><img src="${a.img}" alt="${a.name}"></div>
      <div class="bd" style="padding:8px"><b>${a.name}</b></div></button>`).join("")}</div>`;
  const WATER = { sigir: "40–80 litr", qoy: "3–6 litr", echki: "3–5 litr", ot: "30–50 litr", tovuq: "200–300 ml", quyon: "300–600 ml" };

  /* ---------- navigatsiya ---------- */
  function buildNav() {
    $("#nav").innerHTML = Object.entries(PAGES).map(([k, p]) => `<a href="#${k}" data-nav="${k}"><span class="ic">${p.ic}</span>${p.t}</a>`).join("");
  }
  function route() {
    const k = (location.hash || "#home").slice(1);
    const key = PAGES[k] ? k : "home";
    const p = PAGES[key];
    $("#pgTitle").textContent = p.h; $("#pgSub").textContent = p.s;
    document.title = p.t + " — BIO-LAB AI";
    $$("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.nav === key));
    $("#side").classList.remove("open");
    const v = $("#view");
    v.innerHTML = VIEWS[key]();
    (AFTER[key] || (() => {}))();
    window.scrollTo({ top: 0 });
  }
  const go = (k) => { if (location.hash === "#" + k) route(); else location.hash = k; };

  /* ---------- sahifalar ---------- */
  const VIEWS = {
    home() {
      return `
      <section class="hero"><div class="txt">
        <h2>Uy hayvonlari uchun intellektual yordamchi bot</h2>
        <p>Sog‘lom hayvon – sog‘lom jamiyat!</p>
        <button class="btn" data-go="list">▶ Boshlash ›</button></div></section>
      <div class="sec-h"><h2>🐾 Hayvonlar ro‘yxati</h2><a href="#list">Barchasini ko‘rish →</a></div>
      <div class="mini-cards">${A.map((a) => `<button class="mini" data-open="${a.id}"><img src="${a.img}" alt="${a.name}"><div class="l">${a.name}<i>→</i></div></button>`).join("")}</div>
      <div class="grid g4">
        <div class="panel"><h3>⚖️ Ikki hayvonni taqqoslash</h3><div class="pb">
          <div class="row" style="justify-content:center;flex-wrap:nowrap"><img src="img/sigir.jpg" alt="Sigir" style="width:42%;border-radius:12px"><b style="background:var(--g1);color:#fff;border-radius:50%;width:38px;height:38px;display:grid;place-items:center">VS</b><img src="img/qoy.jpg" alt="Qo‘y" style="width:42%;border-radius:12px"></div>
          <p style="text-align:center;margin:12px 0;font-weight:800">Sigir ↔ Qo‘y</p>
          <div style="text-align:center"><button class="btn sm" data-go="compare">Taqqoslash ›</button></div></div></div>
        <div class="panel"><h3>💬 Savol-javob</h3><div class="pb" style="text-align:center">
          <img src="img/robot.jpg" alt="Robot" style="width:120px;height:104px;object-fit:cover;border-radius:16px;margin:0 auto 8px">
          <p style="font-weight:800;margin-bottom:12px">Savolingiz bormi?<br>Biz javob beramiz!</p><button class="btn sm" data-go="qa">Savol berish ›</button></div></div>
        <div class="panel"><h3>➕ Sog‘liq va emlash</h3><div class="pb">
          <ul class="ticks"><li>Emlash jadvali</li><li>Kasalliklar</li><li>Davolash usullari</li></ul>
          <div style="text-align:center;margin-top:14px"><button class="btn sm" data-go="health">Ko‘proq ›</button></div></div></div>
        <div class="panel"><h3>📈 O‘sish grafigi</h3><div class="pb">
          <svg viewBox="0 0 220 110" role="img" aria-label="O‘sish grafigi namunasi"><polyline fill="none" stroke="#2ea63a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="14,92 70,66 130,44 200,18"/>${[[14, 92], [70, 66], [130, 44], [200, 18]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" stroke="#2ea63a" stroke-width="3"/>`).join("")}</svg>
          <p style="text-align:center;font-weight:800;margin:6px 0 10px">Sog‘lom rivojlanish!</p>
          <div style="text-align:center"><button class="btn sm" data-go="chart">Ko‘rish ›</button></div></div></div>
      </div>`;
    },

    list() {
      return `<div class="filters">
        <label class="search">🔍 <input id="q" type="search" placeholder="Hayvon nomini qidiring..." value="${esc(S.q)}" aria-label="Qidirish"></label>
        ${[["all", "▦ Barchasi"], ["uy", "🏠 Uy hayvonlari"], ["qishloq", "🌲 Qishloq hayvonlari"]].map(([k, t]) => `<button class="pill ${S.filter === k ? "on" : ""}" data-filter="${k}">${t}</button>`).join("")}</div>
        <div class="grid g3" id="agrid"></div>`;
    },

    compare() {
      const a = byId(S.a), b = byId(S.b);
      const opt = (sel) => A.map((x) => `<option value="${x.id}" ${x.id === sel ? "selected" : ""}>${x.name}</option>`).join("");
      const rows = [["📐", "Hajmi", "size"], ["⚖️", "Vazni", "weight"], ["🥛", "Mahsuldorligi", "milk"], ["🌿", "Oziqlanishi", "eats"], ["📅", "Yashash muddati", "life"], ["⭐", "Foydasi", "benefit"]];
      let concl;
      if ((a.id === "sigir" && b.id === "qoy") || (a.id === "qoy" && b.id === "sigir"))
        concl = "Sigir kattaroq hayvon bo‘lib, ko‘proq sut beradi. Qo‘y esa bardoshli, sharoitga moslashuvchan va go‘sht hamda jun beradi.";
      else if (a.id === b.id) concl = "Bir xil hayvonni tanladingiz — taqqoslash uchun boshqa hayvonni tanlang.";
      else concl = `${a.name} — ${a.benefit.toLowerCase()} uchun, ${b.name} esa ${b.benefit.toLowerCase()} uchun boqiladi. ${a.name}ning o‘rtacha vazni ${a.weight}, ${b.name}ning vazni ${b.weight}; umr ko‘rish: ${a.life} va ${b.life}.`;
      return `<div class="vs-wrap">
        ${[[a, "a"], [b, "b"]].map(([x, k], i) => `${i === 1 ? '<div class="vs">VS</div>' : ""}
        <div class="pick"><select data-cmp="${k}" aria-label="${k === "a" ? "Birinchi" : "Ikkinchi"} hayvon">${opt(x.id)}</select>
        <img src="${x.big === x.img || x.id === "sigir" || x.id === "qoy" ? x.big : x.img}" alt="${x.name}"><div class="foot">Tur: ${x.name} • Vazni: ${x.weight}</div></div>`).join("")}
      </div>
      <div class="panel"><h3 style="justify-content:center">🏆 Taqqoslash natijasi</h3>
        <table class="cmp"><thead><tr><th>${a.name}</th><th>⭐ Mezon</th><th>${b.name}</th></tr></thead><tbody>
        ${rows.map(([i, n, f]) => `<tr><td>${a[f]}</td><td class="m">${i} ${n}</td><td>${b[f]}</td></tr>`).join("")}</tbody></table></div>
      <div class="note"><span class="bulb">💡</span><div><b>Xulosa:</b> ${concl}</div></div>`;
    },

    feed() {
      const a = byId(S.feed), done = store.get("feed_" + a.id, []);
      return `${chips(a.id, "feed")}
      <div class="feed-grid">
        <div class="feed-photo"><img src="${a.big}" alt="${a.name}"></div>
        <div class="grid">
          <div class="panel"><h3><img src="${a.img}" alt="" style="width:34px;height:34px;border-radius:50%;object-fit:cover">${a.name} uchun oziqlantirish</h3>
            <div class="pb"><p style="font-weight:800;font-size:18px;margin-bottom:12px">${a.intro}</p>
            <h4 style="color:var(--g1);margin-bottom:8px">🌿 Asosiy oziqalar:</h4><ul class="ticks">${a.nutrients.map((n) => `<li>${n}</li>`).join("")}</ul></div></div>
        </div>
        <div class="grid">
          <div class="panel"><h3>💡 Foydali maslahatlar:</h3><div class="pb"><ul class="ticks">${a.tips.map((t) => `<li>${t}</li>`).join("")}</ul></div></div>
          <div class="panel"><h3>📅 Oziqlantirish jadvali:</h3><div class="pb"><div class="sched">
            ${a.schedule.map((s, i) => `<label><input type="checkbox" data-sch="${i}" ${done.includes(i) ? "checked" : ""}><span>${s.t}<small>(${s.h})</small></span><span class="w">${s.w}</span></label>`).join("")}</div>
            <button class="btn" style="width:100%;margin-top:12px" data-savefeed>✔ Ma’lumot saqlash</button></div></div>
        </div>
      </div>
      <div class="panel"><h3>🥣 Kunlik ratsion (o‘rtacha):</h3><div class="ration">
        ${a.ration.map((r) => `<div><div class="pic">${r.img ? `<img src="${r.img}" alt="${r.n}">` : r.icon}</div>${r.n}<small>${r.a}</small></div>`).join("")}</div></div>
      <div class="panel"><h3>🧮 Ratsion kalkulyatori</h3><div class="pb"><div class="calc">
        <label>${a.name}ning vazni (kg): <input id="cw" class="field" type="number" min="0.1" step="any" inputmode="decimal" placeholder="masalan ${a.weight.split("–")[0].replace(",", ".")}" style="width:130px"></label>
        <button class="btn sm" data-calc>Hisoblash</button><div class="res" id="cres" aria-live="polite">Taxminiy quruq oziqa miqdori shu yerda chiqadi.</div></div></div></div>`;
    },

    health() {
      const a = byId(S.health), st = store.get("vac_" + a.id, {});
      return `${chips(a.id, "health")}
      <div class="grid g3">
        <div class="panel"><h3>💉 Emlash jadvali</h3><div class="pb">
          ${a.vaccines.map((v, i) => `<label class="vac"><input type="checkbox" data-vac="${i}" ${st[i] ? "checked" : ""}><span>${v.n}<small>${v.w}</small></span><span class="dt">${st[i] ? "✔ " + st[i] : ""}</span></label>`).join("")}</div></div>
        <div class="panel"><h3>🦠 Kasalliklar</h3><div class="pb">${a.diseases.map((d) => `<div class="dis"><b>${d.n}</b><span>${d.s}</span></div>`).join("")}</div></div>
        <div class="panel"><h3>🩺 Davolash va parvarish</h3><div class="pb"><ul class="ticks">${a.care.map((c) => `<li>${c}</li>`).join("")}</ul></div></div>
      </div>
      <div class="alert">⚠️ Bu ma’lumotlar umumiy tavsiya. Emlash muddatlari va dorilar hudud, zot va yoshga qarab farq qiladi — aniq jadval va davo uchun veterinar bilan maslahatlashing. Hayvon yemay qo‘ysa, nafasi qiyinlashsa yoki qon ketsa, shu kunning o‘zida veterinarga murojaat qiling.</div>`;
    },

    qa() {
      const msgs = store.get("chat", null) || [{ r: "bot", t: "Salom! Men BIO-LAB AI yordamchisiman 🌿\nHayvonlarning oziqasi, semirishi, emlash, yashash joyi, ichki a’zolari va oqsil ehtiyoji haqida so‘rang. Masalan: “Sigir nima yeydi?”" }];
      return `<div class="panel chat">
        <div class="msgs" id="msgs" aria-live="polite">${msgs.map(msgHtml).join("")}</div>
        <div class="quick">${["Sigir nima yeydi?", "Tovuqni qachon emlash kerak?", "Quyonning ichki a’zolari", "Qo‘y qanday semiradi?", "Otning yashash joyi", "Echki uchun oqsil"].map((q) => `<button data-q="${esc(q)}">${q}</button>`).join("")}</div>
        <form class="sendrow" id="qform"><input id="qin" placeholder="Savolingizni yozing..." autocomplete="off" aria-label="Savol"><button class="btn" type="submit">Yuborish ➤</button></form></div>`;
    },

    chart() {
      const a = byId(S.chart);
      return `${chips(a.id, "chart")}
      <div class="grid g2" style="grid-template-columns:1.6fr 1fr">
        <div class="panel"><h3>📈 ${a.name}: vazn o‘sishi (kg)</h3><div class="chart-wrap" id="chartbox"></div>
          <div class="pb" style="padding-top:4px"><span style="color:var(--g2);font-weight:900">━ </span>taxminiy o‘rtacha &nbsp; <span style="color:#f08a00;font-weight:900">● </span>sizning o‘lchovlaringiz</div></div>
        <div class="grid">
          <div class="panel"><h3>⚖️ O‘lchov qo‘shish</h3><div class="pb"><form class="calc" id="rform">
            <select id="rm" class="field" aria-label="Oy">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1}-oy</option>`).join("")}</select>
            <input id="rw" class="field" type="number" min="0.01" step="any" inputmode="decimal" placeholder="Vazn, kg" style="width:120px" required>
            <button class="btn sm" type="submit">Qo‘shish</button></form></div></div>
          <div class="panel"><h3>📊 Holat</h3><div class="pb" id="kp"></div></div>
          <div class="panel"><h3>🗒️ O‘lchovlar</h3><div class="pb" id="rl"></div></div>
        </div>
      </div>`;
    },

    settings() {
      const dark = document.documentElement.dataset.theme === "dark";
      return `<div class="panel" style="max-width:720px"><h3>⚙️ Sozlamalar</h3><div class="pb">
        <div class="set-row"><div>Ismingiz<small>Yuqoridagi tugmada ko‘rinadi</small></div><input id="sname" class="field" value="${esc(store.get("name", "Foydalanuvchi"))}" maxlength="24"></div>
        <div class="set-row"><div>Tungi rejim<small>Ko‘zga qulay to‘q ko‘rinish</small></div><button class="sw ${dark ? "on" : ""}" data-sw role="switch" aria-checked="${dark}" aria-label="Tungi rejim"></button></div>
        <div class="set-row"><div>Ob-havo shahri<small>Yuqoridagi harorat uchun</small></div><select id="scity" class="field">${Object.keys(CITIES).map((c) => `<option ${c === store.get("city", "Toshkent") ? "selected" : ""}>${c}</option>`).join("")}</select></div>
        <div class="set-row"><div>Saqlangan ma’lumotlar<small>Emlash belgilari, o‘lchovlar, suhbat</small></div><button class="btn sm danger" data-wipe>Hammasini o‘chirish</button></div>
      </div></div>`;
    },

    about() {
      return `<div class="panel" style="max-width:820px"><h3>🌱 BIO-LAB AI haqida</h3><div class="pb" style="display:grid;gap:12px;font-weight:700">
        <p>BIO-LAB AI — uy hayvonlari va qishloq xo‘jaligi hayvonlarini boqayotganlar uchun intellektual yordamchi: nima yeyishi, qanday semirishi, qachon emlanishi, qayerda yashashi, ichki a’zolari va oqsil ehtiyoji haqida tushunarli ma’lumot beradi.</p>
        <ul class="ticks"><li>6 ta hayvon: sigir, qo‘y, echki, ot, tovuq, quyon</li><li>Taqqoslash, oziqlantirish jadvali va ratsion kalkulyatori</li><li>Emlash nazorati va oylik o‘sish grafigi</li><li>Savol-javob yordamchisi</li></ul>
        <div class="alert">Diqqat: bu dastur o‘quv-ma’lumot xarakterida va veterinar o‘rnini bosmaydi. Raqamlar taxminiy o‘rtacha qiymatlardir.</div></div></div>`;
    }
  };

  /* ---------- sahifadan keyingi ulanishlar ---------- */
  const AFTER = {
    list() { renderGrid(); },
    chart() { renderChart(); },
    qa() { const m = $("#msgs"); m.scrollTop = m.scrollHeight; }
  };

  function renderGrid() {
    const q = S.q.trim().toLowerCase().replace(/[‘’ʻ'`]/g, "");
    const items = A.filter((a) => (S.filter === "all" || a.group === S.filter) && a.name.toLowerCase().replace(/[‘’ʻ'`]/g, "").includes(q));
    $("#agrid").innerHTML = items.length ? items.map((a) => `
      <article class="acard"><div class="ph-img"><img src="${a.img}" alt="${a.name}"><span class="nm">${a.name}</span></div>
        <div class="bd"><p>${a.tag}</p><div class="stat"><span class="i">${a.stat.icon}</span><span>${a.stat.label}:<br>${a.stat.value}</span></div>
        <button class="btn sm" data-open="${a.id}" style="align-self:center">Batafsil →</button></div></article>`).join("")
      : `<div class="panel" style="grid-column:1/-1"><div class="pb">Hech narsa topilmadi. Boshqa nom yoki filtrni sinab ko‘ring.</div></div>`;
  }

  /* ---------- batafsil oyna ---------- */
  function openModal(id) {
    const a = byId(id), o = $("#overlay");
    o.innerHTML = `<div class="modal" data-close role="dialog" aria-modal="true" aria-label="${a.name}"><div class="box">
      <div class="mh"><img src="${a.big}" alt="${a.name}"><h2>${a.name}</h2><button class="x" data-close aria-label="Yopish">✕</button></div>
      <div class="mb"><p style="font-weight:800;font-size:18px">${a.tag}</p>
        <div class="facts"><div><b>Vazni</b>${a.weight}</div><div><b>Yashash muddati</b>${a.life}</div><div><b>Mahsuldorligi</b>${a.milk}</div><div><b>Foydasi</b>${a.benefit}</div></div>
        <div><h4>🌿 Nima yeydi</h4>${a.nutrients.join(" • ")}</div>
        <div><h4>📈 Semirishi</h4>${a.gain}</div>
        <div><h4>🥩 Oqsil ehtiyoji</h4>${a.protein}</div>
        <div><h4>🏠 Yashash joyi</h4>${a.habitat}</div>
        <div><h4>🫀 Ichki a’zolari</h4>${a.organs}</div>
        <div><h4>💉 Emlash</h4>${a.vaccines.map((v) => v.n).join(", ")}</div>
        <div class="row"><button class="btn sm" data-feedgo="${a.id}">Oziqlantirish</button><button class="btn sm ghost" data-healthgo="${a.id}">Sog‘liq va emlash</button><button class="btn sm ghost" data-chartgo="${a.id}">O‘sish grafigi</button></div>
      </div></div></div>`;
    $(".x", o).focus();
  }
  const closeModal = () => { $("#overlay").innerHTML = ""; };

  /* ---------- o‘sish grafigi ---------- */
  function renderChart() {
    const a = byId(S.chart), rec = store.get("rec_" + a.id, []).slice().sort((x, y) => x.m - y.m);
    const W = 640, H = 320, L = 54, R = 20, T = 20, B = 44;
    const m0 = Math.max(...a.curve, ...rec.map((r) => r.w)) * 1.05, mg = Math.pow(10, Math.floor(Math.log10(m0 / 4))), step = Math.ceil(m0 / 4 / mg) * mg, max = step * 4;
    const X = (m) => L + ((m - 1) / 11) * (W - L - R), Y = (w) => T + (1 - w / max) * (H - T - B);
    const fmt = (n) => (n >= 10 ? Math.round(n) : Math.round(n * 10) / 10);
    const ticks = [0, 1, 2, 3, 4].map((f) => step * f);
    const line = a.curve.map((w, i) => `${i ? "L" : "M"}${X(i + 1).toFixed(1)},${Y(w).toFixed(1)}`).join(" ");
    const area = `${line} L${X(12)},${Y(0)} L${X(1)},${Y(0)} Z`;
    $("#chartbox").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${a.name} vazn o‘sishi grafigi">
      <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3cc04a" stop-opacity=".35"/><stop offset="1" stop-color="#3cc04a" stop-opacity="0"/></linearGradient></defs>
      ${ticks.map((t) => `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" stroke="#9bc78f" stroke-opacity=".4"/><text x="${L - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="12" fill="currentColor">${fmt(t)}</text>`).join("")}
      ${a.curve.map((_, i) => `<text x="${X(i + 1)}" y="${H - 18}" text-anchor="middle" font-size="12" fill="currentColor">${i + 1}</text>`).join("")}
      <text x="${(W + L) / 2}" y="${H - 2}" text-anchor="middle" font-size="12" fill="currentColor">oy</text>
      <path d="${area}" fill="url(#ga)"/><path id="cl" d="${line}" fill="none" stroke="#2ea63a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      ${a.curve.map((w, i) => `<circle cx="${X(i + 1)}" cy="${Y(w)}" r="4" fill="#fff" stroke="#2ea63a" stroke-width="2.5"><title>${i + 1}-oy: ~${w} kg</title></circle>`).join("")}
      ${rec.map((r) => `<circle cx="${X(r.m)}" cy="${Y(r.w)}" r="7" fill="#f08a00" stroke="#fff" stroke-width="2"><title>${r.m}-oy: ${r.w} kg (sizniki)</title></circle>`).join("")}</svg>`;
    const p = $("#cl");
    if (p && p.getTotalLength && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
      p.getBoundingClientRect(); p.style.transition = "stroke-dashoffset 1.1s ease"; p.style.strokeDashoffset = 0;
    }
    const last = rec[rec.length - 1];
    let kp = `<p style="font-weight:700">Hali o‘lchov kiritilmagan. Chapdagi shaklda oy va vaznni qo‘shing.</p>`;
    if (last) {
      const typ = a.curve[last.m - 1], diff = ((last.w - typ) / typ) * 100;
      const status = Math.abs(diff) <= 15 ? ["Me’yorda ✅", "var(--g1)"] : diff < 0 ? ["O‘rtachadan past ⚠️", "#c47a00"] : ["O‘rtachadan yuqori ⚠️", "#c47a00"];
      const gain = rec.length > 1 ? (last.w - rec[0].w) / Math.max(1, last.m - rec[0].m) : null;
      kp = `<div class="kpis"><div class="kpi"><b>${last.w} kg</b><span>${last.m}-oydagi vazn</span></div><div class="kpi"><b>~${typ} kg</b><span>shu oy uchun o‘rtacha</span></div><div class="kpi"><b>${gain === null ? "—" : "+" + fmt(gain) + " kg"}</b><span>oyiga o‘rtacha qo‘shilish</span></div></div>
      <p style="margin-top:10px;font-weight:900;color:${status[1]}">${status[0]} (${diff > 0 ? "+" : ""}${Math.round(diff)}%)</p>
      <p style="font-weight:600;color:var(--ink2);font-size:14px">Farq ±15% dan oshsa, ozuqa va sog‘liqni tekshiring.</p>`;
    }
    $("#kp").innerHTML = kp;
    $("#rl").innerHTML = rec.length ? rec.map((r) => `<div class="rec"><span>${r.m}-oy — ${r.w} kg</span><button data-delrec="${r.m}" aria-label="${r.m}-oy o‘lchovini o‘chirish">✕</button></div>`).join("") : `<p style="font-weight:700">Bo‘sh.</p>`;
  }

  /* ---------- savol-javob boti ---------- */
  const norm = (s) => s.toLowerCase().replace(/[‘’ʻʼ'`´]/g, "");
  function msgHtml(m) {
    return `<div class="msg ${m.r === "me" ? "me" : ""}"><div class="av">${m.r === "me" ? "👤" : '<img src="img/robot.jpg" alt="">'}</div><div class="bub">${esc(m.t)}</div></div>`;
  }
  function findAnimal(t) {
    const tk = norm(t).split(/[^a-zа-я0-9]+/).filter(Boolean);
    const has = (f) => tk.some(f);
    if (has((w) => /^(sigir|buzoq|inak)/.test(w))) return "sigir";
    if (has((w) => /^qoy/.test(w) || /^(sovliq|qochqor|qozi)/.test(w))) return "qoy";
    if (has((w) => /^(echki|taka)/.test(w))) return "echki";
    if (has((w) => /^ot(lar|ni|ga|ning|da|dan|dir)?$/.test(w) || /^(tulpor|biya|qulun)/.test(w))) return "ot";
    if (has((w) => /^(tovuq|joja|xoroz)/.test(w))) return "tovuq";
    if (has((w) => /^quyon/.test(w))) return "quyon";
    return null;
  }
  const TOPICS = [
    ["life", ["umr", "necha yil", "yashash muddati", "qancha yashaydi"], (a) => `${a.name} o‘rtacha ${a.life} yashaydi (parvarish va sharoitga bog‘liq).`],
    ["gain", ["semir", "vazn qosh", "vazn ort", "kilo ol", "tez os", "yogʻ"], (a) => `${a.name} semirishi:\n${a.gain}\nVaznini oyma-oy “O‘sish grafigi” bo‘limida kuzatib boring.`],
    ["weight", ["vazni", "ogirligi", "necha kilo", "qancha keladi", "ogirlik"], (a) => `${a.name}ning o‘rtacha vazni: ${a.weight}.`],
    ["vaccine", ["emla", "vaksin"], (a) => `${a.name} uchun emlash va profilaktika:\n${a.vaccines.map((v) => "• " + v.n + " — " + v.w).join("\n")}\nAniq jadval uchun hududingizdagi veterinar bilan kelishing.`],
    ["disease", ["kasal", "davola", "simptom", "belgi", "dori"], (a) => `${a.name}da uchraydigan kasalliklar:\n${a.diseases.map((d) => "• " + d.n + ": " + d.s).join("\n")}\nMaslahat: ${a.care[a.care.length - 1]}`],
    ["organs", ["ichki", "azo", "oshqozon", "ichak", "organ", "hazm"], (a) => `${a.name}ning ichki a’zolari va hazm tizimi:\n${a.organs}`],
    ["protein", ["protein", "oqsil"], (a) => `${a.name} oqsil ehtiyoji:\n${a.protein}`],
    ["water", ["suv", "ichadi", "ichish"], (a) => `${a.name} kuniga taxminan ${WATER[a.id]} suv ichadi (issiqda va sut/tuxum bersa ko‘proq). Suv doim toza bo‘lsin.`],
    ["habitat", ["yashash joy", "joyi", "molxona", "qora", "katak", "uya", "sharoit", "yashaydi", "qayerda"], (a) => `${a.name}ning yashash joyi:\n${a.habitat}`],
    ["eat", ["yeydi", "ovqat", "oziq", "yem", "ratsion", "boq", "nima beray"], (a) => `${a.name} uchun asosiy oziqalar: ${a.nutrients.join(", ")}.\nKunlik ratsion (o‘rtacha): ${a.ration.map((r) => r.n + " — " + r.a).join("; ")}.`],
    ["product", ["sut", "tuxum", "jun", "mahsulot", "foyda", "mahsuldor"], (a) => `${a.name}: ${a.milk}. Foydasi: ${a.benefit}.`]
  ];
  function answer(text) {
    const n = norm(text), found = findAnimal(text);
    if (/^(salom|assalom|hayrli|hi|hello)/.test(n)) return "Assalomu alaykum! Qaysi hayvon haqida bilmoqchisiz: sigir, qo‘y, echki, ot, tovuq yoki quyon?";
    if (/(rahmat|tashakkur)/.test(n)) return "Marhamat! Yana savol bo‘lsa, yozing 🌿";
    if (found) S.ctx = found;
    const topic = TOPICS.find(([, kws]) => kws.some((k) => n.includes(k)));
    const a = found || S.ctx;
    if (topic && a) return topic[2](byId(a));
    if (topic && !a) return "Qaysi hayvon haqida so‘rayapsiz? Sigir, qo‘y, echki, ot, tovuq yoki quyonni yozing.";
    if (a) { const x = byId(a); return `${x.name}: ${x.tag}\nVazni ${x.weight}, umri ${x.life}. Men ${x.name} haqida oziqasi, semirishi, emlash, yashash joyi, ichki a’zolari, oqsil ehtiyoji yoki suv haqida javob bera olaman — qaysi biri qiziq?`; }
    return "Savolingizni to‘liq tushunmadim. Hayvon nomi va mavzuni yozing, masalan: “Echki nima yeydi?”, “Tovuqni emlash”, “Quyonning ichki a’zolari”.";
  }
  function ask(text) {
    text = text.trim(); if (!text) return;
    const msgs = store.get("chat", null) || [];
    const box = $("#msgs");
    if (!msgs.length) { msgs.push({ r: "bot", t: $(".msg .bub", box).textContent }); }
    msgs.push({ r: "me", t: text });
    box.insertAdjacentHTML("beforeend", msgHtml({ r: "me", t: text }));
    box.scrollTop = box.scrollHeight;
    setTimeout(() => {
      const t = answer(text); msgs.push({ r: "bot", t });
      box.insertAdjacentHTML("beforeend", msgHtml({ r: "bot", t })); box.scrollTop = box.scrollHeight;
      store.set("chat", msgs.slice(-40));
    }, 350);
  }

  /* ---------- ob-havo (Open-Meteo, internet bo‘lsa) ---------- */
  const CITIES = { "Toshkent": [41.31, 69.28], "Samarqand": [39.65, 66.96], "Buxoro": [39.77, 64.42], "Andijon": [40.78, 72.34], "Namangan": [41.0, 71.67], "Farg‘ona": [40.38, 71.79], "Nukus": [42.46, 59.61], "Qarshi": [38.86, 65.79], "Termiz": [37.22, 67.28] };
  function loadWeather() {
    const [la, lo] = CITIES[store.get("city", "Toshkent")] || CITIES["Toshkent"];
    const el = $("#weather span");
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 5000);
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,weather_code`, { signal: ctl.signal })
      .then((r) => r.json()).then((d) => {
        const c = d.current.weather_code, t = Math.round(d.current.temperature_2m);
        const ic = c === 0 ? "☀️" : c <= 3 ? "⛅" : c <= 48 ? "🌫️" : c <= 67 ? "🌧️" : c <= 77 ? "❄️" : c <= 82 ? "🌦️" : "⛈️";
        $("#weather").firstChild.textContent = ic + " "; el.textContent = (t > 0 ? "+" : "") + t + "°C";
      }).catch(() => { el.textContent = "—"; }).finally(() => clearTimeout(to));
  }

  /* ---------- hodisalar ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go],[data-open],[data-pick],[data-filter],[data-q],[data-savefeed],[data-calc],[data-delrec],[data-sw],[data-wipe],[data-close],[data-feedgo],[data-healthgo],[data-chartgo]");
    if (!t) return;
    const d = t.dataset;
    if ("close" in d) { if (e.target === t || t.classList.contains("x")) closeModal(); return; }
    if (d.go) return go(d.go);
    if (d.open) return openModal(d.open);
    if (d.feedgo || d.healthgo || d.chartgo) { const k = d.feedgo ? "feed" : d.healthgo ? "health" : "chart"; S[k] = d.feedgo || d.healthgo || d.chartgo; closeModal(); return go(k); }
    if (d.pick) { const [k, id] = d.pick.split(":"); S[k] = id; return route(); }
    if (d.filter) { S.filter = d.filter; return route(); }
    if (d.q) return ask(d.q);
    if ("savefeed" in d) { store.set("feed_" + S.feed, $$("[data-sch]:checked").map((c) => +c.dataset.sch)); return toast("Ma’lumot saqlandi ✔"); }
    if ("calc" in d) {
      const w = parseFloat($("#cw").value.replace(",", ".")), a = byId(S.feed);
      if (!(w > 0)) return ($("#cres").textContent = "Vaznni kiriting (masalan, 450).");
      const lo = (w * a.dm[0]) / 100, hi = (w * a.dm[1]) / 100, f = (v) => (v < 1 ? Math.round(v * 1000) + " g" : (Math.round(v * 10) / 10).toString().replace(".", ",") + " kg");
      return ($("#cres").textContent = `${a.name} uchun kunlik quruq oziqa: taxminan ${f(lo)} – ${f(hi)} (tana vaznining ${a.dm[0].toString().replace(".", ",")}–${a.dm[1].toString().replace(".", ",")}%). Ratsionni shu miqdorga ${a.ration[1].n.toLowerCase()}, don va mineral bilan moslang.`);
    }
    if (d.delrec) { const k = "rec_" + S.chart; store.set(k, store.get(k, []).filter((r) => r.m !== +d.delrec)); return renderChart(); }
    if ("sw" in d) return setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
    if ("wipe" in d) { if (confirm("Barcha saqlangan ma’lumotlar o‘chirilsinmi?")) { store.clear(); toast("Ma’lumotlar o‘chirildi"); setTheme("light"); $("#userName").textContent = "Foydalanuvchi"; route(); } }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "q") { S.q = e.target.value; renderGrid(); }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.cmp) { S[t.dataset.cmp] = t.value; return route(); }
    if (t.dataset.vac !== undefined) {
      const k = "vac_" + S.health, st = store.get(k, {});
      if (t.checked) st[t.dataset.vac] = new Date().toLocaleDateString("uz-UZ"); else delete st[t.dataset.vac];
      store.set(k, st); return route();
    }
    if (t.id === "sname") { const v = t.value.trim() || "Foydalanuvchi"; store.set("name", v); $("#userName").textContent = v; toast("Ism saqlandi"); }
    if (t.id === "scity") { store.set("city", t.value); loadWeather(); toast("Shahar o‘zgardi"); }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id === "qform") { e.preventDefault(); const i = $("#qin"); ask(i.value); i.value = ""; i.focus(); }
    if (e.target.id === "rform") {
      e.preventDefault();
      const m = +$("#rm").value, w = parseFloat($("#rw").value.replace(",", "."));
      if (!(w > 0)) return;
      const k = "rec_" + S.chart, rec = store.get(k, []).filter((r) => r.m !== m); rec.push({ m, w });
      store.set(k, rec); $("#rw").value = ""; renderChart(); toast("O‘lchov qo‘shildi ✔");
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
  $("#menuBtn").addEventListener("click", () => $("#side").classList.toggle("open"));
  $("#themeBtn").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true));
  $("#userBtn").addEventListener("click", () => go("settings"));
  window.addEventListener("hashchange", route);

  function setTheme(t, save) {
    document.documentElement.dataset.theme = t;
    $("#themeBtn").textContent = t === "dark" ? "☀️" : "🌙";
    if (save !== false) store.set("theme", t);
    if (save === true && location.hash === "#settings") route();
  }

  /* ---------- boshlash ---------- */
  setTheme(store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), false);
  $("#userName").textContent = store.get("name", "Foydalanuvchi");
  buildNav(); route(); loadWeather();
})();
