const CAFES = window.CAFES || [];

/* ============================================================
     MAPPING DETAIL AREA → KECAMATAN
     ============================================================ */

const AREAS = ["Semua", ...new Set(CAFES.map((c) => c.area))];
const VIBES = ["Semua", ...new Set(CAFES.flatMap((c) => c.vibes))];

let state = { area: "Semua", vibe: "Semua", q: "", favs: loadFavs() };

function loadFavs() {
  try {
    return new Set(JSON.parse(localStorage.getItem("ngopiyok_favs") || "[]"));
  } catch (e) {
    return new Set();
  }
}
function saveFavs() {
  try {
    localStorage.setItem("ngopiyok_favs", JSON.stringify([...state.favs]));
  } catch (e) {}
}

function buildChips() {
  document.getElementById("areaChips").innerHTML = AREAS.map(
    (a) =>
      `<button class="chip ${
        state.area === a ? "active" : ""
      }" onclick="setArea('${a.replace(/'/g, "\\'")}')">${a}</button>`
  ).join("");
  document.getElementById("vibeChips").innerHTML = VIBES.map(
    (v) =>
      `<button class="chip ${
        state.vibe === v ? "active" : ""
      }" onclick="setVibe('${v.replace(/'/g, "\\'")}')">${v}</button>`
  ).join("");
  setupChipsScroll();
  requestAnimationFrame(() => {
    updateScrollIndicators();
    refreshChipsNav();
  });
  updateFilterCount();
}
function setArea(a) {
  state.area = a;
  buildChips();
  render();
  scrollChipIntoView("areaChips", a);
}
function setVibe(v) {
  state.vibe = v;
  buildChips();
  render();
  scrollChipIntoView("vibeChips", v);
}
function scrollChipIntoView(containerId, label) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll(".chip").forEach((chip) => {
    if (chip.textContent === label) {
      chip.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  });
}

function updateFilterCount() {
  let count = 0;
  if (state.area !== "Semua") count++;
  if (state.vibe !== "Semua") count++;
  const badge = document.getElementById("filterCount");
  badge.textContent = count;
  badge.classList.toggle("show", count > 0);
  updateFilterSub();
}
function updateFilterSub() {
  const sub = document.getElementById("filterSub");
  if (!sub) return;
  const parts = [];
  parts.push(state.area !== "Semua" ? state.area : "Semua kecamatan");
  parts.push(state.vibe !== "Semua" ? state.vibe : "Semua vibe");
  sub.textContent = parts.join(" · ");
}

function renderActiveFilters() {
  const wrap = document.getElementById("activeFilters");
  const items = [];
  if (state.area !== "Semua")
    items.push({ label: "📍 " + state.area, type: "area" });
  if (state.vibe !== "Semua")
    items.push({ label: "✨ " + state.vibe, type: "vibe" });
  if (state.q) items.push({ label: '🔍 "' + state.q + '"', type: "q" });

  if (items.length === 0) {
    wrap.innerHTML = "";
    wrap.classList.remove("has-items");
    return;
  }
  wrap.classList.add("has-items");
  wrap.innerHTML =
    items
      .map(
        (it) =>
          `<span class="active-pill">${it.label}<button onclick="clearFilter('${it.type}')" aria-label="Hapus filter">✕</button></span>`
      )
      .join("") +
    (items.length > 1
      ? `<button class="clear-all" onclick="clearAllFilters()">Reset semua</button>`
      : "");
}

function clearFilter(type) {
  if (type === "area") state.area = "Semua";
  if (type === "vibe") state.vibe = "Semua";
  if (type === "q") {
    state.q = "";
    document.getElementById("search").value = "";
  }
  buildChips();
  render();
}
function clearAllFilters() {
  state.area = "Semua";
  state.vibe = "Semua";
  state.q = "";
  document.getElementById("search").value = "";
  buildChips();
  render();
  toast("Filter direset 🧹");
}

function getMapUrl(cafe) {
  if (cafe.lat && cafe.lng) {
    return `https://www.google.com/maps/search/?api=1&query=${cafe.lat},${cafe.lng}`;
  }
  const kel = (cafe.kelurahan || "").trim();
  const area = (cafe.area || "").trim();
  const loc = kel || area;
  const query = `${cafe.name} ${loc} Pekanbaru`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    query
  )}`;
}

function isOpen(cafe) {
  const h = new Date().getHours();
  if (cafe.open === 0 && cafe.close >= 24) return true;
  if (cafe.close > cafe.open) return h >= cafe.open && h < cafe.close;
  return h >= cafe.open || h < cafe.close;
}
function formatHours(c) {
  if (c.open === 0 && c.close >= 24) return "🕐 24 Jam";
  return `🕐 ${pad(c.open)}.00–${pad(c.close % 24)}.00`;
}
function pad(n) {
  return String(n).padStart(2, "0");
}

function render() {
  const grid = document.getElementById("cafes");
  const q = state.q.toLowerCase().trim();
  const list = CAFES.filter((c) => {
    const okArea = state.area === "Semua" || c.area === state.area;
    const okVibe = state.vibe === "Semua" || c.vibes.includes(state.vibe);
    const okQ =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.area.toLowerCase().includes(q) ||
      (c.kelurahan && c.kelurahan.toLowerCase().includes(q)) ||
      c.menu.toLowerCase().includes(q) ||
      c.vibes.some((v) => v.toLowerCase().includes(q));
    return okArea && okVibe && okQ;
  });

  document.getElementById("countCafe").textContent = CAFES.length;
  document.getElementById("countArea").textContent = AREAS.length - 1;
  renderActiveFilters();

  if (!list.length) {
    grid.innerHTML = `<div class="empty"><h3>Yah, kosong 😭</h3><p>Coba ubah filter atau kata kunci pencarianmu, bro.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((c, i) => {
      const open = isOpen(c);
      const fav = state.favs.has(c.id);
      return `
      <article class="card" style="animation-delay:${
        Math.min(i, 20) * 35
      }ms" data-id="${c.id}">
        <div class="card-top" style="background:linear-gradient(135deg,${
          c.c1
        },${c.c2})">
          <span class="badge area">📍 ${c.area}</span>
          <span class="badge rate">⭐ ${c.rating}</span>
          <span class="emoji">${c.emoji}</span>
        </div>
        <div class="card-body">
          <h3>${c.name}</h3>
          <div class="meta">
            <span class="price">${c.price}</span>
            <span>${formatHours(c)}</span>
          </div>
          <div class="vibes">${c.vibes
            .map((v) => `<span class="vibe">${v}</span>`)
            .join("")}</div>
          <div class="card-foot">
            <div class="open-status ${open ? "open" : "closed"}">
              <span class="dotstatus"></span>${open ? "Buka sekarang" : "Tutup"}
            </div>
            <div class="card-actions">
              <a class="map-btn" href="${getMapUrl(
                c
              )}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" title="Lihat di Peta" aria-label="Lihat ${
        c.name
      } di peta">🗺️</a>
              <button class="fav ${fav ? "on" : ""}" onclick="toggleFav(event,${
        c.id
      })" title="Simpan ke favorit">${fav ? "❤️" : "🤍"}</button>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function toggleFav(e, id) {
  e.stopPropagation();
  if (state.favs.has(id)) {
    state.favs.delete(id);
    toast("Dihapus dari favorit 🗑️");
  } else {
    state.favs.add(id);
    toast("Disimpan ke favorit ❤️");
  }
  saveFavs();
  render();
}

function randomPick() {
  const cards = [...document.querySelectorAll(".card")];
  if (!cards.length) {
    toast("Filter dulu dong 😅");
    return;
  }
  const pick = cards[Math.floor(Math.random() * cards.length)];
  pick.scrollIntoView({ behavior: "smooth", block: "center" });
  pick.classList.remove("pulse");
  void pick.offsetWidth;
  pick.classList.add("pulse");
  toast("Spot pilihan hari ini! 🎲");
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");

searchInput.addEventListener("input", (e) => {
  state.q = e.target.value;
  render();
});

function doSearchAndScroll() {
  state.q = searchInput.value;
  render();
  scrollToCafes();
  searchInput.blur();
}

searchBtn.addEventListener("click", doSearchAndScroll);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    doSearchAndScroll();
  }
});

initFilterState();
buildChips();
render();
syncNavHeight();
