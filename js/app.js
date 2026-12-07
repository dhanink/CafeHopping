document.addEventListener("DOMContentLoaded", () => {
  const cafes = Array.isArray(window.CAFES) ? window.CAFES : [];

  const grid = document.getElementById("cafe-grid");
  const empty = document.getElementById("empty-state");
  const search = document.getElementById("search");
  const kecSelect = document.getElementById("filter-kecamatan");
  const vibeSelect = document.getElementById("filter-vibe");
  const resetBtn = document.getElementById("reset-filter");
  const modal = document.getElementById("cafe-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  // ---- Statistik ----
  document.getElementById("stat-cafe").textContent = cafes.length;
  document.getElementById("stat-kecamatan").textContent = new Set(
    cafes.map((c) => c.kecamatan)
  ).size;

  // ---- Isi dropdown filter ----
  [...new Set(cafes.map((c) => c.kecamatan))].sort().forEach((kec) => {
    const opt = document.createElement("option");
    opt.value = kec;
    opt.textContent = kec;
    kecSelect.appendChild(opt);
  });

  [...new Set(cafes.flatMap((c) => c.vibe || []))].sort().forEach((vibe) => {
    const opt = document.createElement("option");
    opt.value = vibe;
    opt.textContent = vibe;
    vibeSelect.appendChild(opt);
  });

  // ---- Render kartu ----
  function buildCard(cafe) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.className = "card__title";
    title.textContent = cafe.nama;

    const meta = document.createElement("p");
    meta.className = "card__meta";
    meta.textContent = `📍 ${cafe.kecamatan} · ${cafe.harga}`;

    const tags = document.createElement("div");
    tags.className = "card__tags";
    (cafe.vibe || []).forEach((v) => {
      const t = document.createElement("span");
      t.className = "tag";
      t.textContent = v;
      tags.appendChild(t);
    });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card__btn";
    btn.textContent = "Lihat detail →";
    btn.addEventListener("click", () => openModal(cafe));

    card.append(title, meta, tags, btn);
    return card;
  }

  function render() {
    const q = search.value.trim().toLowerCase();
    const kec = kecSelect.value;
    const vibe = vibeSelect.value;

    const filtered = cafes.filter((c) => {
      const haystack = [c.nama, c.alamat, c.menu, ...(c.vibe || [])]
        .join(" ")
        .toLowerCase();
      const matchQ = !q || haystack.includes(q);
      const matchKec = !kec || c.kecamatan === kec;
      const matchVibe = !vibe || (c.vibe || []).includes(vibe);
      return matchQ && matchKec && matchVibe;
    });

    grid.replaceChildren();
    empty.hidden = filtered.length !== 0;
    filtered.forEach((cafe) => grid.appendChild(buildCard(cafe)));
  }

  // ---- Modal detail ----
  function openModal(cafe) {
    modalTitle.textContent = cafe.nama;
    modalBody.replaceChildren();

    const rows = [
      ["Kecamatan", cafe.kecamatan],
      ["Jam buka", cafe.jam],
      ["Kisaran harga", cafe.harga],
      ["Menu andalan", cafe.menu],
      ["Alamat", cafe.alamat],
    ];

    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      row.className = "modal__row";
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      row.append(dt, dd);
      modalBody.appendChild(row);
    });

    const tagWrap = document.createElement("div");
    tagWrap.className = "modal__tags";
    (cafe.vibe || []).forEach((v) => {
      const t = document.createElement("span");
      t.className = "tag";
      t.textContent = v;
      tagWrap.appendChild(t);
    });
    modalBody.appendChild(tagWrap);

    if (cafe.maps) {
      const link = document.createElement("a");
      link.href = cafe.maps;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "btn";
      link.textContent = "Buka di Google Maps →";
      modalBody.appendChild(link);
    }

    modal.showModal();
  }

  // ---- Event listeners ----
  modal
    .querySelector(".modal__close")
    .addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });

  [search, kecSelect, vibeSelect].forEach((el) =>
    el.addEventListener("input", render)
  );

  resetBtn.addEventListener("click", () => {
    search.value = "";
    kecSelect.value = "";
    vibeSelect.value = "";

      // --- FITUR TOMBOL RANDOM & JELAJAHI ---
  const btnRandom = document.getElementById('btn-random');
  const btnJelajahi = document.getElementById('btn-jelajahi');

  if (btnRandom) {
    btnRandom.addEventListener('click', () => {
      if (cafes.length === 0) return;
      const randomIndex = Math.floor(Math.random() * cafes.length);
      openModal(cafes[randomIndex]);
    });
  }

  if (btnJelajahi) {
    btnJelajahi.addEventListener('click', () => {
      document.getElementById('cafe-grid').scrollIntoView({ behavior: 'smooth' });
    });
  }
      // --- FITUR DARK/LIGHT MODE TOGGLE ---
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Cek apakah user pernah pilih mode sebelumnya
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
    render();
  });

  render();
});
