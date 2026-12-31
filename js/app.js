(() => {
  const { cards, spreads } = window.TAROT_DECK;
  const art = window.TAROT_ART;

  const state = {
    spreadId: "three",
    question: "",
    drawn: [],
    revealed: new Set(),
    filter: "all",
    query: "",
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function currentSpread() {
    return spreads.find((s) => s.id === state.spreadId);
  }

  function cardShell(card, { flipped = false, reversed = false, clickable = true } = {}) {
    const shell = document.createElement("div");
    shell.className = `card-shell${flipped ? " flipped" : ""}${reversed ? " reversed" : ""}`;
    shell.innerHTML = `
      <div class="card-inner">
        <div class="card-back">${art.cardBack()}</div>
        <div class="card-face">${art.render(card)}</div>
      </div>
    `;
    if (clickable) {
      shell.addEventListener("click", () => openDetail(card, reversed));
    }
    return shell;
  }

  function openDetail(card, reversed = false) {
    const modal = $("#modal");
    const body = $("#detail");
    const meaning = reversed ? card.reversed : card.upright;
    body.innerHTML = `
      <button class="btn close" type="button" id="close-detail">Đóng</button>
      <div id="detail-card"></div>
      <div>
        <p class="eyebrow">${card.arcana === "major" ? "Ẩn chính" : card.suitVi} · ${reversed ? "Ngược" : "Xuôi"}</p>
        <h2>${card.nameVi}</h2>
        <p class="hint">${card.name} · ${card.victorianVi}</p>
        <div class="keywords">${card.keywords.map((k) => `<span>${k}</span>`).join("")}</div>
        <p>${meaning}</p>
        <p class="hint"><strong>Xuôi:</strong> ${card.upright}</p>
        <p class="hint"><strong>Ngược:</strong> ${card.reversed}</p>
      </div>
    `;
    $("#detail-card").appendChild(cardShell(card, { flipped: true, reversed, clickable: false }));
    modal.classList.add("open");
    $("#close-detail").addEventListener("click", closeDetail);
  }

  function closeDetail() {
    $("#modal").classList.remove("open");
  }

  function renderSpreadOptions() {
    const select = $("#spread");
    select.innerHTML = spreads
      .map((s) => `<option value="${s.id}">${s.name} — ${s.nameEn}</option>`)
      .join("");
    select.value = state.spreadId;
  }

  function renderTable() {
    const table = $("#table");
    const spread = currentSpread();

    if (!state.drawn.length) {
      table.innerHTML = `
        <div class="deck-stack" id="deck-stack" title="Xào bài và rút">
          <div class="card-shell"><div class="card-inner"><div class="card-back">${art.cardBack()}</div></div></div>
          <div class="card-shell"><div class="card-inner"><div class="card-back">${art.cardBack()}</div></div></div>
          <div class="card-shell"><div class="card-inner"><div class="card-back">${art.cardBack()}</div></div></div>
        </div>
        <p class="hint">Chạm vào bộ bài để xào và rút ${spread.count} lá.</p>
      `;
      $("#deck-stack").addEventListener("click", draw);
      $("#reading-notes").innerHTML = "";
      return;
    }

    const layout = spread.id === "cross" ? "spread cross" : "spread";
    table.innerHTML = `<div class="${layout}" id="spread-row"></div>`;
    const row = $("#spread-row");

    state.drawn.forEach((item, index) => {
      const slot = document.createElement("div");
      slot.className = "slot";
      slot.innerHTML = `<div class="slot-label">${spread.positions[index].label}</div>`;
      const flipped = state.revealed.has(index);
      const shell = cardShell(item.card, {
        flipped,
        reversed: item.reversed,
        clickable: false,
      });
      shell.addEventListener("click", () => {
        if (!state.revealed.has(index)) {
          state.revealed.add(index);
          renderTable();
          renderReading();
        } else {
          openDetail(item.card, item.reversed);
        }
      });
      slot.appendChild(shell);
      row.appendChild(slot);
    });

    renderReading();
  }

  function renderReading() {
    const reading = $("#reading-notes");
    const spread = currentSpread();
    const revealed = state.drawn
      .map((item, index) => ({ ...item, index }))
      .filter((item) => state.revealed.has(item.index));

    if (!revealed.length) {
      reading.innerHTML = `<p class="hint">Lật từng lá để nghe lời giải.</p>`;
      return;
    }

    reading.innerHTML = revealed
      .map((item) => {
        const pos = spread.positions[item.index];
        const meaning = item.reversed ? item.card.reversed : item.card.upright;
        return `
          <article class="reading-card">
            <h3>${pos.label}: ${item.card.nameVi}${item.reversed ? " · ngược" : ""}</h3>
            <p class="hint">${pos.hint} · ${item.card.victorianVi}</p>
            <div class="keywords">${item.card.keywords.map((k) => `<span>${k}</span>`).join("")}</div>
            <p>${meaning}</p>
          </article>
        `;
      })
      .join("");
  }

  function draw() {
    const spread = currentSpread();
    const pool = shuffle(cards).slice(0, spread.count);
    state.drawn = pool.map((card) => ({
      card,
      reversed: Math.random() < 0.35,
    }));
    state.revealed = new Set();
    renderTable();
  }

  function resetDraw() {
    state.drawn = [];
    state.revealed = new Set();
    renderTable();
  }

  function filteredCards() {
    return cards.filter((card) => {
      const matchFilter =
        state.filter === "all" ||
        (state.filter === "major" && card.arcana === "major") ||
        card.suit === state.filter;
      const q = state.query.trim().toLowerCase();
      const matchQuery =
        !q ||
        card.name.toLowerCase().includes(q) ||
        card.nameVi.toLowerCase().includes(q) ||
        card.victorianVi.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }

  function renderGallery() {
    const gallery = $("#gallery-grid");
    const list = filteredCards();
    gallery.innerHTML = "";
    list.forEach((card) => {
      const btn = document.createElement("button");
      btn.className = "gallery-item";
      btn.type = "button";
      const shell = cardShell(card, { flipped: true, clickable: false });
      btn.appendChild(shell);
      const caption = document.createElement("p");
      caption.textContent = card.nameVi;
      btn.appendChild(caption);
      btn.addEventListener("click", () => openDetail(card, false));
      gallery.appendChild(btn);
    });
    $("#gallery-count").textContent = `${list.length} lá`;
  }

  function switchPanel(id) {
    $$(".panel").forEach((p) => p.classList.toggle("active", p.id === id));
    $$(".nav button").forEach((b) => b.classList.toggle("active", b.dataset.panel === id));
  }

  function bind() {
    renderSpreadOptions();
    $("#spread").addEventListener("change", (e) => {
      state.spreadId = e.target.value;
      resetDraw();
    });
    $("#question").addEventListener("input", (e) => {
      state.question = e.target.value;
    });
    $("#draw-btn").addEventListener("click", draw);
    $("#reset-btn").addEventListener("click", resetDraw);
    $("#filter").addEventListener("change", (e) => {
      state.filter = e.target.value;
      renderGallery();
    });
    $("#search").addEventListener("input", (e) => {
      state.query = e.target.value;
      renderGallery();
    });
    $$(".nav button").forEach((btn) => {
      btn.addEventListener("click", () => switchPanel(btn.dataset.panel));
    });
    $("#modal").addEventListener("click", (e) => {
      if (e.target.id === "modal") closeDetail();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDetail();
    });
  }

  bind();
  renderTable();
  renderGallery();
})();
