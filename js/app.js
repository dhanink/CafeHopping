// File ini ngambil data dari data/cafes.js yang di-load duluan di index.html

function syncNavHeight(){
  const nav = document.getElementById('navbar');
  if(!nav) return;
  document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
}
window.addEventListener('load', syncNavHeight);
window.addEventListener('resize', syncNavHeight);
syncNavHeight();

function scrollToCafes(){
  const grid = document.getElementById('cafes');
  if(!grid) return;
  const navH = document.getElementById('navbar').offsetHeight;
  const top = grid.getBoundingClientRect().top + window.pageYOffset - navH - 22;
  window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
}

(function initTheme(){
  let saved = null;
  try{ saved = localStorage.getItem('ngopiyok_theme'); }catch(e){}
  if(saved){ document.documentElement.dataset.theme = saved; }
  else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches){ document.documentElement.dataset.theme = 'dark'; }
  else { document.documentElement.dataset.theme = 'light'; }
  updateKnob();
})();
// ---- Tema hari besar (data di data/holidays.js) ----
function activeHolidays(){
  if(typeof HOLIDAYS === 'undefined' || typeof THEMES === 'undefined') return [];
  const qs = new URLSearchParams(location.search).get('tema');
  if(qs === 'off') return [];
  // ?tema=natal atau gabungan ?tema=natal,ibu untuk preview
  const forced = (qs || '').split(',').filter(k=>THEMES[k]);
  if(forced.length){
    return forced.map(k=>{
      const h = HOLIDAYS.find(x=>x.theme === k && x.preview) || HOLIDAYS.find(x=>x.theme === k);
      return h ? Object.assign({}, h, { theme: k }) : { name: k, theme: k, greeting: 'Selamat hari besar! 🎉' };
    });
  }
  const todayStr = new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Jakarta' }).format(new Date());
  const DAY = 86400000;
  const ms = d => Date.parse(d + 'T00:00:00Z');
  const today = ms(todayStr);
  const year = +todayStr.slice(0, 4);
  const found = [];
  HOLIDAYS.forEach(h=>{
    if(!THEMES[h.theme]) return;
    const years = h.yearly ? [year - 1, year, year + 1] : [null];
    years.forEach(y=>{
      const date = y === null ? h.date : y + h.date.slice(4);
      const end = h.end ? (y === null ? h.end : y + h.end.slice(4)) : date;
      const start = ms(date) - (h.lead == null ? 2 : h.lead) * DAY;
      if(today < start || today > ms(end)) return;
      // Yang harinya sedang berlangsung didahulukan (jadi tema utama), lalu yang tanggalnya paling dekat
      const key = (today >= ms(date) ? 0 : 1e12) + Math.abs(ms(date) - today);
      found.push({ h, key });
    });
  });
  return found.sort((a, b)=>a.key - b.key).map(x=>x.h);
}

// Beberapa hari besar bertumpuk: warna dari yang utama, ornamen dan emoji digabung
function mergeThemes(hs){
  const ts = hs.map(h=>THEMES[h.theme]);
  const base = ts[0];
  if(ts.length === 1) return base;
  const uniq = a => [...new Set(a)];
  return Object.assign({}, base, {
    emoji: uniq(ts.map(t=>t.emoji)).join(''),
    fall: uniq([].concat(...ts.map(t=>t.fall || []))),
    corners: ts.slice(0, 2).map((t, i)=>(t.corners || [])[i] || (t.corners || [])[0]).filter(Boolean),
    garland: uniq([].concat(...ts.map(t=>t.garland || []))),
    tile: ts.slice(0, 2).map(t=>(t.tile || [])[0]).filter(Boolean),
    count: Math.max(...ts.map(t=>t.count == null ? 12 : t.count))
  });
}
// Berapa hari lagi sampai tanggal hari besar (0 = hari H atau sedang berlangsung)
function daysUntil(h){
  const forced = +new URLSearchParams(location.search).get('hari');
  if(forced > 0) return forced;
  if(new URLSearchParams(location.search).get('tema')) return 0; // preview tema = sapaan hari H
  const todayStr = new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Jakarta' }).format(new Date());
  const ms = d => Date.parse(d + 'T00:00:00Z');
  const year = +todayStr.slice(0, 4);
  const dates = h.yearly ? [year - 1, year, year + 1].map(y=>y + h.date.slice(4)) : [h.date];
  const diffs = dates.map(d=>Math.round((ms(d) - ms(todayStr)) / 86400000)).filter(n=>n > 0);
  const started = dates.some(d=>ms(d) <= ms(todayStr) && ms(todayStr) <= ms(h.end && !h.yearly ? h.end : d));
  return started || !diffs.length ? 0 : Math.min(...diffs);
}
// Sapaan berbeda tiap hari menjelang hari H
// Teks boleh satu kalimat atau daftar kalimat (dipilih acak tiap halaman dibuka)
function pickText(t){ return Array.isArray(t) ? t[Math.floor(Math.random() * t.length)] : t; }
function greetingFor(h){
  const n = daysUntil(h);
  if(n > 0 && Array.isArray(h.pre)) return pickText(h.pre[n - 1]) || ((n + ' hari lagi ' + h.name + '!'));
  return pickText(h.greeting);
}

function holidayGreeting(hs){
  if(hs.length === 1) return greetingFor(hs[0]);
  const names = [...new Set(hs.map(h=>h.name))];
  const last = names.pop();
  const list = names.length ? names.join(', ') + ' & ' + last : last;
  // Emoji bendera tidak tampil di Windows/Linux, jadi tidak dipakai di teks banner
  const emo = [...new Set(hs.map(h=>THEMES[h.theme].emoji))].filter(e=>e !== '🇮🇩' && e !== 'BATIK').join(' ');
  return 'Selamat ' + list + '!' + (emo ? ' ' + emo : '');
}

// Beberapa browser (terutama HP) bisa menghentikan animasi layer fixed setelah overlay blur ditutup.
// Jadi animasi ornamen dihidupkan ulang tiap popup ditutup / halaman kembali terlihat.
function restartHolidayFx(){
  // Ornamen kini hanya sekali lewat, jadi tidak perlu dihidupkan ulang (dibiarkan agar pemanggilan lama tetap aman)
}
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) restartHolidayFx(); });
window.addEventListener('pageshow', restartHolidayFx);

// Emoji bendera tidak tampil di Windows/Linux (muncul "ID"), jadi bendera digambar dengan CSS
function orn(tok){
  if(tok === '🇮🇩') return '<i class="flag-id"></i>';
  if(tok === 'BATIK') return '<i class="flag-batik"></i>';
  return tok;
}
function tileSvgUrl(tokens){
  const flag = '<g><rect x="0" y="0" width="22" height="7" fill="#e11d2e"/><rect x="0" y="7" width="22" height="7" fill="#fff" stroke="#e11d2e" stroke-width="1"/></g>';
  const pos = [[8,30,-12],[52,66,10]];
  const items = tokens.slice(0, 2).map((tk, i)=>{
    const [x, y, r] = pos[i];
    return tk === '🇮🇩'
      ? `<g transform="translate(${x} ${y - 12}) rotate(${r} 11 7)">${flag}</g>`
      : `<text x="${x}" y="${y}" font-size="26" transform="rotate(${r} ${x} ${y})">${tk}</text>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96">${items}</svg>`;
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
}

// Motif batik parang (gambar dari assets/batik) sebagai latar penuh halaman. Dipakai SVG pattern supaya menyambung mulus.
// Kisi motifnya miring (vektor 164,0 dan 114,78), jadi pattern diberi shear agar tidak ada garis sambungan.
function addParangBackground(){
  const NS = 'http://www.w3.org/2000/svg', k = 0.6, shear = 114 / 78;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'batik-bg');
  svg.setAttribute('aria-hidden', 'true');
  const defs = document.createElementNS(NS, 'defs');
  svg.appendChild(defs);
  ['light', 'dark'].forEach(mode=>{
    const pat = document.createElementNS(NS, 'pattern');
    pat.setAttribute('id', 'batikP-' + mode);
    pat.setAttribute('patternUnits', 'userSpaceOnUse');
    pat.setAttribute('width', 164);
    pat.setAttribute('height', 78);
    pat.setAttribute('patternTransform', 'scale(' + k + ') matrix(1 0 ' + shear + ' 1 0 0)');
    const img = document.createElementNS(NS, 'image');
    img.setAttribute('href', 'assets/batik/parang-page-' + mode + '.png');
    img.setAttribute('width', 164);
    img.setAttribute('height', 78);
    pat.appendChild(img);
    defs.appendChild(pat);
    const rect = document.createElementNS(NS, 'rect');
    rect.setAttribute('class', 'batik-' + mode);
    rect.setAttribute('width', '100%');
    rect.setAttribute('height', '100%');
    rect.setAttribute('fill', 'url(#batikP-' + mode + ')');
    svg.appendChild(rect);
  });
  document.body.appendChild(svg);
}

(function applyHoliday(){
  const fxOn0 = (typeof HOLIDAY_FX === 'undefined') ? { corners:true } : HOLIDAY_FX;
  const hs = activeHolidays();
  if(!hs.length) return;
  const h = hs[0];
  const t = mergeThemes(hs);
  const css = mode => ':root[data-theme="' + mode + '"]{' + Object.entries(t[mode] || {}).map(([k,v])=>k + ':' + v).join(';') + '}';
  const style = document.createElement('style');
  style.id = 'holidayStyle';
  const L = t.light || {};
  const shadowColor = L['--purple'] || L['--pink'];
  style.textContent = css('light') + css('dark')
    + (shadowColor ? ':root[data-theme="light"]{--shadow:5px 5px 0 ' + shadowColor + '}' : '')
    + ((t.tile && t.tile.length) ? ':root{--holiday-tile:' + tileSvgUrl(t.tile) + '}' : '')
    + (t.pattern === 'parang'
      ? ':root[data-theme="light"]{--batik-ov:url("' + new URL('assets/batik/parang-btn-light.png', document.baseURI).href + '")}'
        + ':root[data-theme="dark"]{--batik-ov:url("' + new URL('assets/batik/parang-btn-dark.png', document.baseURI).href + '")}'
      : '');
  if(t.pattern) document.documentElement.dataset.pattern = t.pattern;
  if(t.pattern === 'parang') addParangBackground();
  document.head.appendChild(style);
  document.documentElement.dataset.holiday = h.theme;
  const emoji = document.getElementById('heroEmoji');
  if(emoji) emoji.innerHTML = orn(t.emoji);
  const hero = document.querySelector('.hero');
  if(hero){
    const banner = document.createElement('div');
    banner.className = 'holiday-banner';
    banner.setAttribute('role', 'status');
    banner.textContent = holidayGreeting(hs);
    hero.insertBefore(banner, hero.firstChild);
    // Hiasan kiri/kanan hero
    (fxOn0.corners ? (t.corners || []) : []).forEach((c, i)=>{
      const el = document.createElement('span');
      el.className = 'holiday-corner ' + (i ? 'right' : 'left');
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = orn(c);
      hero.appendChild(el);
    });
  }
  // Untaian hiasan di bawah navbar (menempel, ikut terlihat saat scroll) dan di atas footer
  const fxOn = (typeof HOLIDAY_FX === 'undefined') ? { particles:true, garland:true } : HOLIDAY_FX;
  if(fxOn.garland && (t.bunting || (t.garland && t.garland.length))){
    const row = (cls)=>{
      const d = document.createElement('div');
      d.className = cls;
      d.setAttribute('aria-hidden', 'true');
      if(t.bunting) d.classList.add('bunting-row');
      for(let i = 0; i < (t.bunting ? 22 : 14); i++){
        const sp = document.createElement('span');
        if(t.bunting) sp.className = 'bunting ' + (i % 2 ? 'w' : 'r');
        else sp.innerHTML = orn(t.garland[i % t.garland.length]);
        d.appendChild(sp);
      }
      return d;
    };
    const nav = document.getElementById('navbar');
    if(nav) nav.appendChild(row('holiday-garland'));
    const foot = document.querySelector('footer');
    if(foot) foot.insertBefore(row('holiday-band'), foot.firstChild);
  }
  // Ornamen melayang di latar (tidak bisa diklik, diam kalau pengguna memilih kurangi animasi)
  if(fxOn.particles && t.fall && t.fall.length && t.count !== 0){
    const fx = document.createElement('div');
    fx.className = 'holiday-fx ' + (t.flow === 'up' ? 'up' : 'down');
    fx.setAttribute('aria-hidden', 'true');
    const n = t.count || 12;
    for(let i = 0; i < n; i++){
      const s = document.createElement('span');
      s.innerHTML = orn(t.fall[i % t.fall.length]);
      s.style.left = (4 + Math.random() * 92) + '%';
      s.style.fontSize = (14 + Math.random() * 14) + 'px';
      s.style.animationDuration = (11 + Math.random() * 12) + 's';
      s.style.animationDelay = (Math.random() * 7) + 's';
      s.style.setProperty('--sway', (Math.random() * 60 - 30) + 'px');
      fx.appendChild(s);
    }
    document.body.appendChild(fx);
    // Sekali lewat saja: setelah semua partikel selesai turun/naik, lapisannya dibuang
    setTimeout(()=>fx.remove(), 26000);
  }
})();

function updateKnob(){
  const isDark = document.documentElement.dataset.theme === 'dark';
  const icon = document.getElementById('knobIcon');
  if(icon) icon.textContent = isDark ? '🌙' : '☀️';
}
document.getElementById('themeToggle').addEventListener('click', ()=>{
  const cur = document.documentElement.dataset.theme;
  const next = cur === 'dark' ? 'light' : 'dark';
  const root = document.documentElement;
  root.classList.add('theme-switching');
  clearTimeout(window.__themeSwitchT);
  window.__themeSwitchT = setTimeout(()=>{ root.classList.remove('theme-switching'); restartHolidayFx(); }, 450);
  document.documentElement.dataset.theme = next;
  try{ localStorage.setItem('ngopiyok_theme', next); }catch(e){}
  updateKnob(); syncNavHeight();
  toast(next === 'dark' ? 'Mode gelap aktif 🌙' : 'Mode terang aktif ☀️');
});

// Hint sekali untuk pengunjung baru: mode gelap/terang bisa diganti
(function themeHint(){
  let seen = false;
  try{ seen = localStorage.getItem('ngopiyok_theme_hint') === '1'; }catch(e){}
  if(seen) return;
  const btn = document.getElementById('themeToggle');
  const tip = document.createElement('div');
  tip.className = 'theme-hint';
  tip.setAttribute('role', 'status');
  tip.textContent = 'Tap buat ganti mode gelap / terang 🌙☀️';
  document.body.appendChild(tip);
  function place(){
    const r = btn.getBoundingClientRect();
    tip.style.top = (r.bottom + 12) + 'px';
    tip.style.right = Math.max(8, window.innerWidth - r.right) + 'px';
    tip.style.setProperty('--arrow-right', Math.max(14, r.width / 2 - 6) + 'px');
  }
  function hide(){
    tip.classList.remove('show');
    window.removeEventListener('resize', place);
    document.removeEventListener('pointerdown', hide, true);
    try{ localStorage.setItem('ngopiyok_theme_hint', '1'); }catch(e){}
    setTimeout(()=>tip.remove(), 400);
  }
  setTimeout(()=>{
    place();
    window.addEventListener('resize', place);
    tip.classList.add('show');
    document.addEventListener('pointerdown', hide, true);
    setTimeout(hide, 8000);
  }, 1200);
})();

function toggleFilter(){
  const card = document.getElementById('filterCard');
  const body = document.getElementById('filterBody');
  const cta  = document.getElementById('filterToggleCta');
  const isOpen = !body.classList.contains('open');
  body.classList.toggle('open', isOpen);
  cta.classList.toggle('open', isOpen);
  card.classList.toggle('is-open', isOpen);
  try{ localStorage.setItem('ngopiyok_filter_open', isOpen ? '1' : '0'); }catch(e){}
  setTimeout(()=>{ updateScrollIndicators(); refreshChipsNav(); }, 450);
}
document.getElementById('filterHead').addEventListener('click', toggleFilter);

function initFilterState(){
  let saved = null;
  try{ saved = localStorage.getItem('ngopiyok_filter_open'); }catch(e){}
  const isMobile = window.innerWidth < 700;
  const shouldOpen = saved !== null ? saved === '1' : !isMobile;
  if(shouldOpen){
    document.getElementById('filterBody').classList.add('open');
    document.getElementById('filterToggleCta').classList.add('open');
    document.getElementById('filterCard').classList.add('is-open');
  }
}

const dragState = { active:false, moved:false, startX:0, startScroll:0, scroller:null };
function setupChipsScroll(){
  ['areaChips','vibeChips'].forEach(id=>{
    const scroller = document.getElementById(id);
    if(!scroller || scroller.dataset.wired === '1') return;
    scroller.dataset.wired = '1';
    scroller.addEventListener('wheel', (e)=>{
      const max = scroller.scrollWidth - scroller.clientWidth;
      if(max <= 0) return;
      if(Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) return;
      const dir = e.deltaY;
      const atLeft = scroller.scrollLeft <= 0 && dir < 0;
      const atRight = scroller.scrollLeft >= max - 1 && dir > 0;
      if(atLeft || atRight) return;
      e.preventDefault();
      scroller.scrollLeft += dir;
    }, { passive:false });
    scroller.addEventListener('mousedown', (e)=>{
      if(e.button !== 0) return;
      dragState.active = true; dragState.moved = false;
      dragState.startX = e.pageX; dragState.startScroll = scroller.scrollLeft;
      dragState.scroller = scroller;
    });
    window.addEventListener('mousemove', (e)=>{
      if(!dragState.active || dragState.scroller !== scroller) return;
      const dx = e.pageX - dragState.startX;
      if(!dragState.moved && Math.abs(dx) > 5){
        dragState.moved = true;
        scroller.classList.add('dragging');
      }
      if(dragState.moved){ scroller.scrollLeft = dragState.startScroll - dx; }
    });
    window.addEventListener('mouseup', ()=>{
      if(!dragState.active || dragState.scroller !== scroller) return;
      dragState.active = false; dragState.scroller = null;
      scroller.classList.remove('dragging');
      setTimeout(()=>{ dragState.moved = false; }, 30);
    });
    scroller.addEventListener('click', (e)=>{
      if(dragState.moved){ e.stopPropagation(); e.preventDefault(); dragState.moved = false; }
    }, true);
    scroller.addEventListener('scroll', ()=>{ updateScrollIndicators(); refreshChipsNav(); });
  });
  document.querySelectorAll('.chips-nav').forEach(btn=>{
    if(btn.dataset.wired === '1') return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      const targetId = btn.dataset.scroll;
      const dir = parseInt(btn.dataset.dir, 10);
      const scroller = document.getElementById(targetId);
      if(!scroller) return;
      const step = Math.max(200, scroller.clientWidth * 0.6);
      scroller.scrollBy({ left: dir * step, behavior: 'smooth' });
    });
  });
}
function refreshChipsNav(){
  ['areaChips','vibeChips'].forEach(id=>{
    const scroller = document.getElementById(id);
    if(!scroller) return;
    const wrap = scroller.closest('.chips-wrap');
    if(!wrap) return;
    const prev = wrap.querySelector('.chips-nav.prev');
    const next = wrap.querySelector('.chips-nav.next');
    if(!prev || !next) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    prev.disabled = scroller.scrollLeft <= 2;
    next.disabled = max <= 2 || scroller.scrollLeft >= max - 2;
  });
}
function updateScrollIndicators(){
  ['areaWrap','vibeWrap'].forEach(id=>{
    const wrap = document.getElementById(id);
    if(!wrap) return;
    const scroll = wrap.querySelector('.chips-scroll');
    if(!scroll) return;
    const isScrollable = scroll.scrollWidth > scroll.clientWidth + 5;
    const atEnd = scroll.scrollLeft + scroll.clientWidth >= scroll.scrollWidth - 5;
    wrap.classList.toggle('scrollable', isScrollable && !atEnd);
  });
}
window.addEventListener('resize', ()=>{ setTimeout(()=>{ updateScrollIndicators(); refreshChipsNav(); }, 100); });

const SIGNATURE_IDS = new Set([9, 13, 18, 36, 44, 81, 116, 123, 144, 149]);
const BUDGET_MAX_K = 30;

function priceMaxK(p){
  const n = [...String(p).matchAll(/(\d+)\s*k/gi)].map(m=>+m[1]);
  return n.length ? Math.max(...n) : Infinity;
}

const VIBE_FILTERS = [
  { key:'aesthetic', label:'Aesthetic',        emoji:'✨', test:c=>c.vibes.includes('Aesthetic') },
  { key:'24jam',     label:'24 Jam',           emoji:'🌙', test:c=>c.open === 0 && c.close >= 24 },
  { key:'signature', label:'Signature',        emoji:'⭐', test:c=>SIGNATURE_IDS.has(c.id) },
  { key:'wfc',       label:'wfc Friendly',     emoji:'💻', test:c=>c.vibes.includes('WFC Friendly') },
  { key:'kantong',   label:'Ramah di Kantong', emoji:'💸', test:c=>c.vibes.includes('Budget Friendly') || priceMaxK(c.price) <= BUDGET_MAX_K },
];
const VIBE_BY_KEY = Object.fromEntries(VIBE_FILTERS.map(f=>[f.key, f]));
function vibeLabel(key){ return VIBE_BY_KEY[key] ? VIBE_BY_KEY[key].label : 'Semua'; }
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

let state = { area:"Semua", vibe:"Semua", q:"", favs: loadFavs(), near:null, visited: loadVisited(), vis:"all" };

function loadFavs(){ try{ return new Set(JSON.parse(localStorage.getItem('ngopiyok_favs')||"[]")); }catch(e){ return new Set(); } }
function saveFavs(){ try{ localStorage.setItem('ngopiyok_favs', JSON.stringify([...state.favs])); }catch(e){} }
function loadVisited(){ try{ return new Set(JSON.parse(localStorage.getItem('ngopiyok_visited')||"[]")); }catch(e){ return new Set(); } }
function saveVisited(){ try{ localStorage.setItem('ngopiyok_visited', JSON.stringify([...state.visited])); }catch(e){} }

function buildChips(){
  document.getElementById('areaChips').innerHTML = AREAS.map(a=>
    `<button class="chip ${state.area===a?'active':''}" onclick="setArea('${a.replace(/'/g,"\\'")}')">${a}</button>`
  ).join('');
  document.getElementById('vibeChips').innerHTML = [{ key:'Semua', label:'Semua', emoji:'' }, ...VIBE_FILTERS].map(v=>
    `<button class="chip ${state.vibe===v.key?'active':''}" data-key="${v.key}" onclick="setVibe('${v.key}')">${v.emoji ? v.emoji+' ' : ''}${v.label}</button>`
  ).join('');
  setupChipsScroll();
  requestAnimationFrame(()=>{ updateScrollIndicators(); refreshChipsNav(); });
  updateFilterCount();
}
function setArea(a){ state.area = a; buildChips(); render(); scrollChipIntoView('areaChips', a); }
function setVibe(v){ countVibe(v); state.vibe = v; buildChips(); render(); scrollChipIntoView('vibeChips', v); }
function scrollChipIntoView(containerId, label){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.querySelectorAll('.chip').forEach(chip=>{
    if(chip.dataset.key === label || chip.textContent === label){ chip.scrollIntoView({behavior:'smooth', block:'nearest', inline:'center'}); }
  });
}

function updateFilterCount(){
  let count = 0;
  if(state.area !== 'Semua') count++;
  if(state.vibe !== 'Semua') count++;
  const badge = document.getElementById('filterCount');
  badge.textContent = count;
  badge.classList.toggle('show', count > 0);
  updateFilterSub();
}
function updateFilterSub(){
  const sub = document.getElementById('filterSub');
  if(!sub) return;
  const parts = [];
  parts.push(state.area !== 'Semua' ? state.area : 'Semua area');
  parts.push(state.vibe !== 'Semua' ? vibeLabel(state.vibe) : 'Semua vibe');
  sub.textContent = parts.join(' · ');
}

function renderActiveFilters(){
  const wrap = document.getElementById('activeFilters');
  const items = [];
  if(state.area !== 'Semua') items.push({label:'📍 '+escapeHtml(state.area), type:'area'});
  if(state.vibe !== 'Semua') items.push({label:'✨ '+escapeHtml(vibeLabel(state.vibe)), type:'vibe'});
  if(state.q) items.push({label:'🔍 "'+escapeHtml(state.q)+'"', type:'q'});
  if(state.near) items.push({label:'📍 Dekat saya', type:'near'});
  if(state.vis !== 'all') items.push({label: state.vis === 'yes' ? '✔ Sudah dikunjungi' : '○ Belum dikunjungi', type:'vis'});

  if(items.length === 0){ wrap.innerHTML = ''; wrap.classList.remove('has-items'); return; }
  wrap.classList.add('has-items');
  wrap.innerHTML = items.map(it =>
    `<span class="active-pill">${it.label}<button onclick="clearFilter('${it.type}')" aria-label="Hapus filter">✕</button></span>`
  ).join('') + (items.length > 1 ? `<button class="clear-all" onclick="clearAllFilters()">Reset semua</button>` : '');
}

function clearFilter(type){
  if(type === 'area') state.area = 'Semua';
  if(type === 'vibe') state.vibe = 'Semua';
  if(type === 'near') state.near = null;
  if(type === 'vis') state.vis = 'all';
  if(type === 'q'){ state.q = ''; document.getElementById('search').value = ''; updateSearchClear(); }
  buildChips(); render();
}
function clearAllFilters(){
  state.area = 'Semua'; state.vibe = 'Semua'; state.q = ''; state.near = null; state.vis = 'all';
  document.getElementById('search').value = ''; updateSearchClear();
  buildChips(); render();
  toast("Filter direset 🧹");
}

function getMapUrl(cafe){
  // Kalau Place ID Google Maps diisi, peta langsung membuka tempat yang tepat
  if(cafe.placeId){
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.name)}&query_place_id=${encodeURIComponent(cafe.placeId)}`;
  }
  const ll = cafe.pos || (cafe.lat && cafe.lng ? [cafe.lat, cafe.lng] : null);
  if(ll){
    return `https://www.google.com/maps/search/?api=1&query=${ll[0]},${ll[1]}`;
  }
  const kel = (cafe.kelurahan || '').trim();
  const area = (cafe.area || '').trim();
  const loc = kel || area;
  const query = `${cafe.name} ${loc} Pekanbaru`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function currentHourWIB(){
  try{
    const h = new Intl.DateTimeFormat('en-GB', { hour:'numeric', hourCycle:'h23', timeZone:'Asia/Jakarta' }).format(new Date());
    return parseInt(h, 10) % 24;
  }catch(e){ return new Date().getHours(); }
}
function isOpen(cafe){
  const h = currentHourWIB();
  if(cafe.open === 0 && cafe.close >= 24) return true;
  if(cafe.close > cafe.open) return h >= cafe.open && h < cafe.close;
  return h >= cafe.open || h < cafe.close;
}
function formatHours(c){
  if(c.open === 0 && c.close >= 24) return "🕐 24 Jam";
  return `🕐 ${pad(c.open)}.00–${pad(c.close % 24)}.00`;
}
function pad(n){ return String(n).padStart(2,'0'); }

// Nama area yang dipendekkan khusus untuk badge di card
const CARD_AREA_LABEL = { "Marpoyan Damai": "Marpoyan", "Pekanbaru Kota": "Kota" };

// Urutan card: cafe terbaru, lalu 3 Promote, sisanya diacak setiap halaman dibuka
// Label New: acak dari NEW_CAFE_IDS (cafe yang baru ditambahkan), ganti tiap halaman dibuka.
const NEW_POOL = NEW_CAFE_IDS.filter(id=>CAFES.some(c=>c.id === id && c.area !== 'Duri')).slice(0, NEW_POOL_SIZE);
if(!NEW_POOL.length) NEW_POOL.push(Math.max(...CAFES.map(c=>c.id)));
const NEW_ID = NEW_POOL[Math.floor(Math.random() * NEW_POOL.length)];

// Promote: yang berbayar tetap, sisa slotnya diisi Promote Sample yang berganti tiap PROMOTE_ROTATE_DAYS hari.
// Urutan putar dibuat stabil (berdasarkan hash id), jadi semua cafe kebagian giliran tanpa pengulangan.
function promoteRotation(){
  const paid = PROMOTE_PAID_IDS.filter(id=>CAFES.some(c=>c.id === id)).slice(0, PROMOTE_SLOTS);
  const slots = PROMOTE_SLOTS - paid.length;
  if(slots <= 0) return { paid, sample: [] };
  const taken = new Set([...NEW_POOL, ...paid, ...PARTNER_IDS, ...CERTIFIED_IDS]);
  const pool = CAFES.map(c=>c.id).filter(id=>!taken.has(id))
    .sort((a, b)=>(Math.imul(a, 2654435761) >>> 0) - (Math.imul(b, 2654435761) >>> 0));
  if(!pool.length) return { paid, sample: [] };
  const [y, m, d] = todayForJobs().split('-').map(Number);
  const period = Math.floor(Date.UTC(y, m - 1, d) / 86400000 / PROMOTE_ROTATE_DAYS);
  const start = (period * PROMOTE_SLOTS) % pool.length;
  const sample = [];
  for(let i = 0; i < slots && i < pool.length; i++) sample.push(pool[(start + i) % pool.length]);
  return { paid, sample };
}
const PROMOTE_ROT = promoteRotation();
const PROMOTE_IDS = [...PROMOTE_ROT.paid, ...PROMOTE_ROT.sample];
const PINNED_IDS = [...new Set([NEW_ID, ...PROMOTE_IDS, ...PARTNER_IDS])];

function shuffle(list){
  for(let i = list.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// Diacak sekali saja, supaya urutan tidak berubah saat filter atau favorit
const ORDERED_CAFES = [
  ...PINNED_IDS.map(id=>CAFES.find(c=>c.id === id)).filter(Boolean),
  ...shuffle(CAFES.filter(c=>!PINNED_IDS.includes(c.id)))
];

// Bintang rating: emas dengan outline hitam
const STAR_ICON = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.100-5.9 3.100 1.2-6.500-4.8-4.600 6.6-.9z"/></svg>';

function cardLabel(id){
  const labels = [];
  if(id === NEW_ID) labels.push('<span class="card-label new">New</span>');
  const sample = REAL_LABEL_IDS.includes(id) ? '' : ' Sample';
  if(PROMOTE_IDS.includes(id)) labels.push(`<span class="card-label promote">Promote${PROMOTE_PAID_IDS.includes(id) ? '' : ' Sample'}</span>`);
  else if(PARTNER_IDS.includes(id)) labels.push(`<span class="card-label partner">Partner${PARTNER_REAL_IDS.includes(id) ? '' : ' Sample'}</span>`);
  if(CERTIFIED_IDS.includes(id)) labels.push(`<span class="card-label certified">Certified${sample}</span>`);
  return labels.length ? `<div class="card-labels">${labels.join('')}</div>` : '';
}

// Pencarian toleran typo: dipakai hanya kalau pencarian biasa tidak menemukan apa-apa
function normalizeText(t){
  return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

// Jarak edit (huruf keliru, kurang, lebih, atau dua huruf tertukar), berhenti dini kalau melebihi batas
function editDistance(a, b, max){
  if(Math.abs(a.length - b.length) > max) return max + 1;
  let prev2 = null, prev = Array.from({length: b.length + 1}, (_, j)=>j);
  for(let i = 1; i <= a.length; i++){
    const cur = [i];
    let rowMin = i;
    for(let j = 1; j <= b.length; j++){
      let v = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if(prev2 && i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) v = Math.min(v, prev2[j-2] + 1);
      cur[j] = v;
      if(v < rowMin) rowMin = v;
    }
    if(rowMin > max) return max + 1;
    prev2 = prev; prev = cur;
  }
  return prev[b.length];
}

// q cocok dengan awal salah satu kata di text, walau ada typo? (minimal 4 huruf)
function fuzzyMatch(text, q){
  if(q.length < 4) return false;
  const max = q.length >= 9 ? 2 : 1;
  for(let i = 0; i < text.length; i++){
    if(i > 0 && text[i-1] !== ' ') continue;
    for(let len = q.length - max; len <= q.length + max; len++){
      if(i + len <= text.length && editDistance(q, text.slice(i, i + len), max) <= max) return true;
    }
  }
  return false;
}

function render(){
  const grid = document.getElementById('cafes');
  const q = state.q.toLowerCase().trim();
  const fq = normalizeText(q);
  const matches = (c, fuzzy)=>{
    const okArea = state.area === "Semua" || c.area === state.area;
    const okVibe = state.vibe === "Semua" || (VIBE_BY_KEY[state.vibe] ? VIBE_BY_KEY[state.vibe].test(c) : true);
    const okQ = !q || (fuzzy
      ? fuzzyMatch(normalizeText(c.name), fq)
      : c.name.toLowerCase().includes(q));
    const okVis = state.vis === 'all' || (state.vis === 'yes') === state.visited.has(c.id);
    return okArea && okVibe && okQ && okVis;
  };
  // Search bar hanya mencari nama cafe (area & vibe lewat filter)
  let list = ORDERED_CAFES.filter(c=>matches(c, false));
  if(!list.length && q) list = ORDERED_CAFES.filter(c=>matches(c, true));
  // Mode "Sekitar saya": urut dari yang terdekat, cafe tanpa koordinat di akhir
  if(state.near){
    list = list.map(c=>({ c, d: c.pos ? distKm(state.near, c.pos) : Infinity }))
      .sort((a, b)=>a.d - b.d).map(x=>x.c);
  }

  document.getElementById('countCafe').textContent = CAFES.length;
  document.getElementById('countArea').textContent = AREAS.filter(x=>x !== 'Semua' && x !== 'Belum Dicek').length;
  renderActiveFilters();
  renderJourney();

  if(!list.length){
    grid.innerHTML = `<div class="empty"><h3>Yah, kosong 😭</h3><p>Coba ubah filter atau kata kunci pencarianmu, bro.</p></div>`;
    return;
  }

  grid.innerHTML = list.map((c,i)=>{
    const open = isOpen(c);
    const fav = state.favs.has(c.id);
    const vis = state.visited.has(c.id);
    return `
    <article class="card" style="animation-delay:${Math.min(i,20)*35}ms" data-id="${c.id}" onclick="openModal(${c.id})">
      <div class="card-top" style="background:linear-gradient(135deg,${c.c1},${c.c2})">
        <div class="badge-row">
          <span class="badge area"><span class="pin">📍 </span>${CARD_AREA_LABEL[c.area] || c.area}</span>
          <span class="badge rate">${STAR_ICON} ${c.rating}</span>
        </div>
        <span class="emoji">${c.emoji}</span>
        ${cardLabel(c.id)}
      </div>
      <div class="card-body">
        <h3>${c.name}${vis ? ' <span class="visited-dot" title="Sudah dikunjungi">' + CHECK_SVG + '</span>' : ''}</h3>
        <div class="meta">
          <span class="price">${c.price}</span>
          <span>${formatHours(c)}</span>
          ${state.near && c.pos ? `<span class="dist" title="Jarak garis lurus, bukan jarak tempuh">📍 ${fmtDist(distKm(state.near, c.pos))} <small>garis lurus</small></span>` : ''}
        </div>
        <div class="vibes">${c.vibes.map(v=>`<span class="vibe">${v}</span>`).join('')}</div>
        <div class="card-foot">
          <div class="open-status ${open?'open':'closed'}">
            <span class="dotstatus"></span>${open?'Buka':'Tutup'}
          </div>
          <div class="card-actions">
            <a class="map-btn" href="${getMapUrl(c)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" title="Lihat di Peta" aria-label="Lihat ${c.name} di peta">🗺️</a>
            <button class="fav visit ${vis?'on':''}" onclick="toggleVisited(event,${c.id})" title="${vis?'Sudah dikunjungi':'Tandai sudah dikunjungi'}" aria-pressed="${vis}">${CHECK_SVG}</button>
            <button class="fav ${fav?'on':''}" onclick="toggleFav(event,${c.id})" title="Simpan ke favorit">${fav?'❤️':'🤍'}</button>
          </div>
        </div>
      </div>
    </article>`;
  }).join('');
}

const CHECK_SVG = '<svg class="ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.4" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function visitedCount(){ return CAFES.filter(c=>state.visited.has(c.id)).length; }
function toggleVisited(e, id){
  e.stopPropagation();
  if(e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
  if(state.visited.has(id)){ state.visited.delete(id); toast("Tanda dikunjungi dihapus"); }
  else {
    const before = visitTitle(visitedCount()).cur;
    state.visited.add(id);
    const n = visitedCount();
    const after = visitTitle(n).cur;
    if(after && after !== before){ try{ localStorage.setItem('ngopiyok_pin', String(after.at)); }catch(e){} setTimeout(()=>showAchvPop(after), 600); }
    toast(n === 1 ? "Cafe pertama tercatat! Lanjut hopping 🛵" : `Tercatat! Sudah ${n} cafe 🎉`);
  }
  saveVisited();
  // update di tempat, tanpa render ulang grid (biar tidak kedip / loncat scroll)
  const vis = state.visited.has(id);
  document.querySelectorAll(`.card[data-id="${id}"]`).forEach(card=>{
    const b = card.querySelector('.fav.visit'), h = card.querySelector('h3');
    if(b){ b.classList.toggle('on', vis); b.setAttribute('aria-pressed', vis); b.title = vis ? 'Sudah dikunjungi' : 'Tandai sudah dikunjungi'; }
    const dot = h && h.querySelector('.visited-dot');
    if(h && vis && !dot) h.insertAdjacentHTML('beforeend', ' <span class="visited-dot" title="Sudah dikunjungi">' + CHECK_SVG + '</span>');
    else if(dot && !vis) dot.previousSibling && dot.previousSibling.nodeType === 3 && /\s$/.test(dot.previousSibling.textContent) ? (dot.previousSibling.textContent = dot.previousSibling.textContent.trimEnd(), dot.remove()) : dot && dot.remove();
  });
  renderJourney();
}

// ---- Perjalanan ngopi: progres, filter, cadangan kode, kartu bagikan ----
const VISIT_TITLES = [
  {at:1,name:'Newbie Ngopi',emoji:'🐣'},{at:3,name:'Mulai Healing Kopi',emoji:'🌱'},{at:6,name:'Anak Nongkrong',emoji:'🛋️'},
  {at:10,name:'Kopi Enjoyer',emoji:'😎'},{at:15,name:'Cafe Hopper Sejati',emoji:'🛵'},{at:25,name:'Penghuni Tetap Cafe',emoji:'🏠'},
  {at:40,name:'Sepuh Kopi',emoji:'🧙'},{at:60,name:'Raja Nongkrong',emoji:'👑'},{at:90,name:'Sultan Kopi Pekanbaru',emoji:'💎'},{at:130,name:'GOAT Cafe Hopping',emoji:'🐐'}
];
function visitTitle(n){ let cur=null,next=null; for(const t of VISIT_TITLES){ if(n>=t.at) cur=t; else {next=t;break;} } return {cur,next}; }
function getPin(){ try{ return parseInt(localStorage.getItem('ngopiyok_pin'),10) || 0; }catch(e){ return 0; } }
function pinnedTitle(n){
  const p = getPin(), t = VISIT_TITLES.find(x=>x.at === p);
  return (t && n >= t.at) ? t : visitTitle(n).cur;
}
function pinTitle(at){
  const n = visitedCount(), t = VISIT_TITLES.find(x=>x.at === at);
  if(!t || n < t.at){ toast('Masih terkunci, kunjungi ' + (t ? t.at : '') + ' cafe dulu ya 🔒'); return; }
  try{ localStorage.setItem('ngopiyok_pin', String(at)); }catch(e){}
  renderJourney(); toast(`${t.emoji} ${t.name} disematkan di namamu`);
}
function toggleAchv(){ const p = document.getElementById('achvPanel'); p.hidden = !p.hidden; if(!p.hidden) renderAchv(); }
function setAchvName(v){ setVisitorName(v); renderJourney(); }
function renderAchv(){
  const n = visitedCount(), pin = pinnedTitle(n), box = document.getElementById('achvGrid');
  if(!box) return;
  box.innerHTML = VISIT_TITLES.map(t=>{
    const ok = n >= t.at, on = ok && pin && pin.at === t.at;
    return `<button type="button" class="achv${ok ? ' got' : ''}${on ? ' pinned' : ''}" onclick="pinTitle(${t.at})" aria-label="${t.name}${ok ? '' : ' (terkunci)'}">
      <span class="achv-ic">${ok ? t.emoji : '🔒'}</span><span class="achv-nm">${ok ? t.name : '???'}</span>
      <span class="achv-sub">${on ? '📌 Disematkan' : ok ? 'Tap untuk sematkan' : t.at + ' cafe'}</span></button>`;
  }).join('');
  const nm = document.getElementById('achvName'); if(nm && document.activeElement !== nm) nm.value = getVisitorName();
  const c = document.getElementById('achvCount'); if(c) c.textContent = VISIT_TITLES.filter(t=>n >= t.at).length + '/' + VISIT_TITLES.length;
}
function showAchvPop(t){
  const old = document.getElementById('achvPop'); if(old) old.remove();
  const el = document.createElement('div'); el.id = 'achvPop'; el.className = 'achv-pop'; el.setAttribute('role','status');
  el.innerHTML = `<div class="achv-pop-ic">${t.emoji}</div><div><div class="achv-pop-k">🏆 Achievement terbuka!</div><div class="achv-pop-n">${t.name}</div>
    <button type="button" class="chip" onclick="pinTitle(${t.at});this.closest('.achv-pop').remove()">📌 Sematkan di namaku</button></div>`;
  document.body.appendChild(el);
  setTimeout(()=>{ if(el.isConnected) el.remove(); }, 7000);
}
let journeyOpen = false;
function toggleJourneyMore(){ journeyOpen = !journeyOpen; renderJourney(); }
function renderJourney(){
  const box = document.getElementById('journey');
  if(!box) return;
  const total = CAFES.length, n = visitedCount();
  const pct = total ? Math.round(n * 100 / total) : 0;
  document.getElementById('journeyText').innerHTML = n
    ? `<b>${n}</b>/<b>${total}</b> cafe <span class="journey-pct">${pct}%</span>`
    : `Tandai cafe yang sudah didatangi: tap <b class="ck-hint">${CHECK_SVG}</b>`;
  const tt = visitTitle(n), pin = pinnedTitle(n), tl = document.getElementById('journeyTitle');
  if(tl){
    tl.hidden = !n;
    const who = getVisitorName().trim().replace(/[<>&"]/g, '');
    if(n && pin) tl.innerHTML = `<span class="journey-badge">${pin.emoji} ${pin.name}</span>`;
    const nx = document.getElementById('journeyNext');
    if(nx) nx.innerHTML = n ? ((who ? `<b>${who}</b> · ` : '') + (tt.next ? (tt.next.at - n) + ' cafe lagi buka ' + tt.next.emoji + ' ' + tt.next.name : 'Semua achievement terbuka, respect! 🫡')) : '';
  }
  renderAchv();
  const more = document.getElementById('journeyMore'), hd = document.getElementById('journeyHead');
  if(more){ const open = journeyOpen || state.vis !== 'all'; more.hidden = !open; if(hd) hd.setAttribute('aria-expanded', open ? 'true' : 'false'); box.classList.toggle('open', open); }
  box.classList.toggle('j-empty', !n);
  document.getElementById('journeyBar').style.width = Math.max(n ? 2 : 0, pct) + '%';
  box.querySelectorAll('[data-vis]').forEach(b=>b.classList.toggle('active', b.dataset.vis === state.vis));
  document.getElementById('journeyShare').disabled = !n;
}
function setVisFilter(v){
  state.vis = state.vis === v ? 'all' : v;
  render(); scrollToCafes();
}
function toggleJourneyBackup(){
  const p = document.getElementById('journeyBackup');
  p.hidden = !p.hidden;
  if(!p.hidden) document.getElementById('journeyCode').value = exportVisited();
}
function exportVisited(){
  const ids = [...state.visited].filter(id=>CAFES.some(c=>c.id === id)).sort((a, b)=>a - b);
  let code = 'NY1-' + ids.map(i=>i.toString(36)).join('.');
  const pin = getPin(), nm = getVisitorName().trim();
  if(pin || nm) code += '~' + (pin || '') + '~' + encodeURIComponent(nm).replace(/~/g, '%7E');
  return code;
}
function copyJourneyCode(){
  const el = document.getElementById('journeyCode');
  el.value = exportVisited(); el.select();
  const done = ()=>toast("Kode disalin 📋 Simpan di tempat aman");
  const fail = ()=>toast("Salin manual ya: tahan kodenya lalu pilih Salin");
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(el.value).then(done, ()=>{ try{ document.execCommand('copy') ? done() : fail(); }catch(e){ fail(); } }); }
  else { try{ document.execCommand('copy') ? done() : fail(); }catch(e){ fail(); } }
}
function importVisited(){
  const raw = document.getElementById('journeyImport').value.trim();
  const m = /^NY1-([0-9a-z.]*)(?:~(\d*)~([^~]*))?$/i.exec(raw);
  if(!m){ toast("Kode tidak dikenali. Pastikan diawali NY1-"); return; }
  const valid = new Set(CAFES.map(c=>c.id));
  const ids = m[1] ? m[1].split('.').map(x=>parseInt(x, 36)).filter(id=>valid.has(id)) : [];
  if(!ids.length){ toast("Tidak ada cafe valid di kode itu"); return; }
  const before = visitedCount();
  try{
    if(m[2]) localStorage.setItem('ngopiyok_pin', m[2]);
    if(m[3]) setVisitorName(decodeURIComponent(m[3]).slice(0, 24));
  }catch(e){}
  ids.forEach(id=>state.visited.add(id));
  saveVisited(); render(); renderAchv();
  document.getElementById('journeyImport').value = '';
  document.getElementById('journeyCode').value = exportVisited();
  toast(`Dipulihkan! +${visitedCount() - before} cafe baru, total ${visitedCount()} 🎉`);
}

// Kartu gambar "progres ngopi" untuk dipamerkan (story / status)
function roundRect(ctx, x, y, w, h, r){
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function buildShareCanvas(name){
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'), F = '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif';
  const list = CAFES.filter(c=>state.visited.has(c.id)), n = list.length, total = CAFES.length;
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#ffd93d'); g.addColorStop(1, '#ff8fab');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6;
  roundRect(ctx, 60, 60, W - 120, H - 120, 44); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#111'; ctx.textAlign = 'center';
  ctx.font = `800 44px ${F}`; ctx.fillText('☕ Ngopi Yok! Cafe Hopping', W/2, 150);
  const who = (name || '').trim();
  ctx.fillStyle = '#555'; let fs = 34; const sub = who ? `Perjalanan ngopi ${who} di Pekanbaru` : 'Perjalanan ngopiku di Pekanbaru';
  do { ctx.font = `600 ${fs}px ${F}`; fs -= 2; } while(ctx.measureText(sub).width > W - 220 && fs > 18);
  ctx.fillText(sub, W/2, 205);
  ctx.fillStyle = '#111'; ctx.font = `800 220px ${F}`; ctx.fillText(String(n), W/2, 440);
  ctx.font = `700 44px ${F}`; ctx.fillText(`dari ${total} cafe sudah dikunjungi`, W/2, 510);
  const bx = 150, bw = W - 300, by = 545;
  ctx.fillStyle = '#eee'; roundRect(ctx, bx, by, bw, 38, 19); ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
  const fw = Math.max(38, bw * n / total);
  ctx.fillStyle = '#ff5c8a'; roundRect(ctx, bx, by, fw, 38, 19); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#111'; ctx.font = `800 34px ${F}`; ctx.fillText(Math.round(n * 100 / total) + '%', W/2, 640);
  const tt = pinnedTitle(n);
  if(tt){
    const label = tt.emoji + ' ' + tt.name; ctx.font = `800 40px ${F}`;
    const pw = Math.min(W - 200, ctx.measureText(label).width + 70), px = (W - pw) / 2;
    ctx.fillStyle = '#ffd93d'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4; roundRect(ctx, px, 672, pw, 72, 36); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.fillText(label, W/2, 722);
  }
  // rak achievement
  const sw = 86, sx = (W - sw * VISIT_TITLES.length) / 2 + sw / 2; ctx.font = `44px ${F}`;
  VISIT_TITLES.forEach((t, i)=>{ ctx.globalAlpha = n >= t.at ? 1 : 0.18; ctx.fillText(n >= t.at ? t.emoji : '🔒', sx + i * sw, 800); });
  ctx.globalAlpha = 1; ctx.fillStyle = '#777'; ctx.font = `700 24px ${F}`;
  ctx.fillText(`${VISIT_TITLES.filter(t=>n >= t.at).length}/${VISIT_TITLES.length} achievement terbuka`, W/2, 842);
  ctx.fillStyle = '#111';
  // daftar cafe: urut rating tertinggi, maksimal 8
  const top = list.slice().sort((a, b)=>b.rating - a.rating).slice(0, 8);
  ctx.textAlign = 'left'; ctx.font = `700 32px ${F}`; ctx.fillStyle = '#111';
  top.forEach((c, i)=>{
    const col = i % 2, row = Math.floor(i / 2);
    const w = c.name.trim().split(/\s+/); let name = c.emoji + ' ' + (w.length > 3 ? w.slice(0, 2).join(' ') : c.name); while(name.length > 4 && ctx.measureText(name).width > 410) name = name.slice(0, -2).trimEnd() + '…';
    ctx.fillText(name, 105 + col * 470, 890 + row * 58);
  });
  if(n > top.length){ ctx.textAlign = 'center'; ctx.fillStyle = '#555'; ctx.font = `700 32px ${F}`; ctx.fillText(`+ ${n - top.length} cafe lainnya`, W/2, 890 + 3 * 58 + 62); }
  ctx.textAlign = 'center'; ctx.fillStyle = '#111'; ctx.font = `800 36px ${F}`;
  ctx.fillText('Yuk ikut cafe hopping 🛵', W/2, H - 170);
  ctx.font = `700 32px ${F}`; ctx.fillStyle = '#e11d74'; ctx.fillText(location.host || 'ngopi yok', W/2, H - 115);
  return cv;
}
function getVisitorName(){ try{ return localStorage.getItem('ngopiyok_name') || ''; }catch(e){ return ''; } }
function setVisitorName(v){ try{ localStorage.setItem('ngopiyok_name', v); }catch(e){} }
async function shareJourney(){
  if(!visitedCount()){ toast("Tandai minimal satu cafe dulu ya"); return; }
  try{ if(document.fonts && document.fonts.ready) await document.fonts.ready; }catch(e){}
  const old = document.getElementById('shareOverlay'); if(old) old.remove();
  let url = '', file = null;
  const ov = document.createElement('div');
  ov.id = 'shareOverlay'; ov.className = 'share-overlay';
  ov.innerHTML = `<div class="share-box" role="dialog" aria-label="Kartu progres ngopi">
    <img id="shareImg" alt="Kartu progres ngopi kamu" />
    <label class="share-name">Nama di kartu <input type="text" id="shareName" maxlength="24" placeholder="Nama atau @username (boleh kosong)" autocomplete="off" /></label>
    <p>Tahan gambar lalu pilih Simpan, atau pakai tombol di bawah.</p>
    <div class="share-btns">
      <a class="chip" id="shareDl" href="#" download="ngopi-yok-progres.png">⬇️ Unduh</a>
      <button class="chip" type="button" id="shareSend" hidden>📤 Bagikan</button>
      <button class="chip" type="button" id="shareClose">Tutup</button>
    </div></div>`;
  document.body.appendChild(ov);
  const img = ov.querySelector('#shareImg'), inp = ov.querySelector('#shareName'), dl = ov.querySelector('#shareDl'), send = ov.querySelector('#shareSend');
  inp.value = getVisitorName();
  const draw = ()=>{
    buildShareCanvas(inp.value).toBlob(blob=>{
      if(!blob || !document.body.contains(ov)) return;
      if(url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      file = new File([blob], 'ngopi-yok-progres.png', { type:'image/png' });
      img.src = url; dl.href = url;
      send.hidden = !(navigator.canShare && navigator.canShare({ files:[file] }));
    }, 'image/png');
  };
  let t = null;
  inp.addEventListener('input', ()=>{ setVisitorName(inp.value.trim()); clearTimeout(t); t = setTimeout(draw, 200); });
  const close = ()=>{ ov.remove(); if(url) URL.revokeObjectURL(url); };
  ov.addEventListener('click', e=>{ if(e.target === ov) close(); });
  ov.querySelector('#shareClose').onclick = close;
  send.onclick = async ()=>{ try{ await navigator.share({ files:[file], text:`Aku sudah ke ${visitedCount()} cafe di Pekanbaru! ☕` }); }catch(e){} };
  draw();
}

function toggleFav(e, id){
  e.stopPropagation();
  if(state.favs.has(id)){ state.favs.delete(id); toast("Dihapus dari favorit 🗑️"); }
  else { state.favs.add(id); toast("Disimpan ke favorit ❤️"); }
  saveFavs(); render();
}

// Sekitar saya: lokasi hanya diproses di browser, tidak disimpan dan tidak dikirim ke mana pun
function distKm(a, b){
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad;
  const h = Math.sin(dLat/2) ** 2 + Math.cos(a[0]*rad) * Math.cos(b[0]*rad) * Math.sin(dLng/2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtDist(km){
  if(km < 1) return '± ' + Math.max(50, Math.round(km * 20) * 50) + ' m';
  return '± ' + (km < 10 ? km.toFixed(1) : Math.round(km)) + ' km';
}
function findNearby(){
  if(!navigator.geolocation){ toast("Browser lo gak support lokasi 😅"); return; }
  const btn = document.getElementById('nearBtn');
  btn.disabled = true; toast("Nyari lokasi lo… 📡");
  navigator.geolocation.getCurrentPosition(pos=>{
    btn.disabled = false;
    state.near = [pos.coords.latitude, pos.coords.longitude];
    render(); scrollToCafes();
    const first = ORDERED_CAFES.filter(c=>c.pos).sort((a, b)=>distKm(state.near, a.pos) - distKm(state.near, b.pos))[0];
    toast(first ? `Terdekat: ${first.name} (${fmtDist(distKm(state.near, first.pos))}) 📍` : "Urut dari yang terdekat 📍");
  }, async err=>{
    btn.disabled = false;
    const dx = ` [kode ${err && err.code}, ${window.isSecureContext ? 'https ok' : 'BUKAN https'}, ${location.host}${window.top !== window.self ? ', iframe' : ''}]`;
    if(!err || err.code !== 1){ toast("Lokasi gak ketemu, coba lagi bro 😅" + dx); return; }
    // Ditolak: cari tahu apakah browser sudah menyimpan blokir, atau ini browser bawaan aplikasi
    let st = '';
    try{ st = (await navigator.permissions.query({ name:'geolocation' })).state; }catch(e){}
    const inApp = /FBAN|FBAV|Instagram|Line\/|MicroMessenger|; wv\)|TikTok|musical_ly/i.test(navigator.userAgent);
    if(st === 'denied' && !inApp) toast("Lokasi diblokir. Cek izin Lokasi di setelan browser atau HP, lalu coba lagi 🙏" + dx);
    else if(inApp) toast("Browser aplikasi ini gak bisa akses lokasi. Buka lewat browser biasa ya 🙏" + dx);
    else toast("Izin lokasi ditolak. Coba lagi lalu pilih Izinkan 🙏" + dx);
  }, { enableHighAccuracy:false, timeout:10000, maximumAge:300000 });
}

// Tombol balik ke atas: muncul setelah scroll cukup jauh
(function(){
  const btn = document.getElementById('toTop');
  if(!btn) return;
  let ticking = false;
  const update = ()=>{ btn.classList.toggle('show', window.scrollY > 600); ticking = false; };
  window.addEventListener('scroll', ()=>{ if(!ticking){ ticking = true; requestAnimationFrame(update); } }, { passive:true });
  btn.addEventListener('click', ()=>window.scrollTo({ top:0, behavior:'smooth' }));
  update();
})();

function randomPick(){
  const cards = [...document.querySelectorAll('.card')];
  if(!cards.length){ toast("Filter dulu dong 😅"); return; }
  const pick = cards[Math.floor(Math.random()*cards.length)];
  pick.scrollIntoView({behavior:'smooth', block:'center'});
  pick.classList.remove('pulse');
  void pick.offsetWidth;
  pick.classList.add('pulse');
  toast("Spot pilihan hari ini! 🎲");
}

let toastTimer;
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), msg.length > 40 ? 4500 : 2200);
}

// Buang sisa state popup kalau halaman di-reload saat popup terbuka
if(history.state && history.state.modal) history.replaceState(null, '');

// Deskripsi singkat popup: disusun dari data cafe, kecuali cafe punya desc sendiri
const DESC_TRAITS = { "Cozy":"nyaman", "Aesthetic":"estetik", "Modern":"modern", "Minimalist":"minimalis", "Industrial":"bergaya industrial", "Vintage":"vintage", "Traditional":"tradisional", "Elegant":"elegan", "Unique":"unik", "Warm":"hangat", "Colorful":"penuh warna" };
const DESC_USES = { "WFC Friendly":"kerja atau nugas", "Nongkrong":"nongkrong", "Family":"kumpul keluarga", "Romantic":"nge-date", "OOTD Spot":"foto-foto", "Instagramable":"foto-foto", "Community":"kumpul komunitas" };
const DESC_FEATURES = { "Outdoor":"area outdoor", "Semi Outdoor":"area semi outdoor", "Rooftop":"rooftop", "Live Music":"live music", "Karaoke":"karaoke", "Meeting Room":"ruang meeting", "Drive Thru":"layanan drive thru", "Sunset View":"view sunset", "City View":"pemandangan kota", "City Light":"pemandangan lampu kota", "River View":"view sungai" };

function joinWords(words){
  return words.length < 2 ? words.join('') : words.slice(0,-1).join(', ') + ' dan ' + words[words.length-1];
}

function getDescription(cafe){
  if(cafe.desc) return cafe.desc;
  const pick = (map, max)=>[...new Set(cafe.vibes.map(v=>map[v]).filter(Boolean))].slice(0, max);
  const traits = pick(DESC_TRAITS, 2), uses = pick(DESC_USES, 3), features = pick(DESC_FEATURES, 3);
  const area = cafe.area === 'Belum Dicek' ? 'Pekanbaru' : cafe.area;
  const text = [`Tempat ngopi ${traits.length ? joinWords(traits) + ' ' : ''}di ${area}.`];
  if(uses.length) text.push(`Cocok buat ${joinWords(uses)}.`);
  if(features.length) text.push(`Ada ${joinWords(features)}.`);
  if(cafe.open === 0 && cafe.close >= 24) text.push('Buka 24 jam.');
  if(cafe.vibes.includes('Budget Friendly')) text.push('Harganya ramah di kantong.');
  return text.join(' ');
}

// Tombol social media, hanya untuk cafe Promote yang akunnya sudah diisi
function renderSocial(cafe){
  const box = document.getElementById('modalSocial');
  const s = ((PINNED_IDS.includes(cafe.id) || (typeof SOCIALS !== 'undefined' && SOCIALS[cafe.id] && SOCIALS[cafe.id].always)) && typeof SOCIALS !== 'undefined' && SOCIALS[cafe.id]) || {};
  const clean = v => String(v || '').trim().replace(/^@/, '');
  const links = [];
  if(clean(s.instagram)) links.push(['Instagram', 'https://www.instagram.com/' + encodeURIComponent(clean(s.instagram))]);
  if(clean(s.tiktok)) links.push(['TikTok', 'https://www.tiktok.com/@' + encodeURIComponent(clean(s.tiktok))]);
  const wa = String(s.whatsapp || '').replace(/\D/g, '');
  if(wa) links.push(['WhatsApp', 'https://wa.me/' + wa]);
  box.innerHTML = links.map(([name, url])=>
    `<a class="social-btn" href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`).join('');
  box.hidden = !links.length;
}

function openModal(id, pushHistory = true){
  const cafe = CAFES.find(c=>c.id === id);
  if(!cafe) return;

  const open = isOpen(cafe);
  const fav = state.favs.has(cafe.id);

  document.getElementById('modalHero').style.background = `linear-gradient(135deg,${cafe.c1},${cafe.c2})`;
  document.getElementById('modalEmoji').textContent = cafe.emoji;
  document.getElementById('modalLabel').innerHTML = cardLabel(cafe.id);
  document.getElementById('modalTitle').textContent = cafe.name;

  document.getElementById('modalMeta').innerHTML = `
    <span class="pill">📍 ${cafe.area}</span>
    <span class="pill rate">${STAR_ICON} ${cafe.rating}</span>
    <span class="pill price">${cafe.price}</span>
    <span class="pill ${open?'open':'closed'}">${open?'● Buka':'● Tutup'}</span>
  `;

  // Deskripsi hanya untuk cafe New dan Promote
  const descEl = document.getElementById('modalDesc');
  descEl.textContent = PINNED_IDS.includes(cafe.id) ? getDescription(cafe) : '';
  descEl.hidden = !descEl.textContent;
  renderSocial(cafe);
  document.getElementById('modalVibes').innerHTML = cafe.vibes.map(v=>`<span class="v">${v}</span>`).join('');
  // Peringatan khusus cafe (opsional, field `warn` di data/cafes.js)
  const warnEl = document.getElementById('modalWarn');
  warnEl.textContent = cafe.warn ? '⚠️ ' + cafe.warn : '';
  warnEl.hidden = !cafe.warn;
  document.getElementById('modalHours').textContent = formatHours(cafe);
  document.getElementById('modalPrice').textContent = cafe.price;
  document.getElementById('modalMenu').textContent = cafe.menu;

  let locHtml = cafe.area === 'Belum Dicek' ? 'Area belum dicek' : `Area ${cafe.area}`;
  if(cafe.kelurahan && cafe.kelurahan !== cafe.area) locHtml += `<small>Kelurahan/Jalan: ${cafe.kelurahan}</small>`;
  if(cafe.lat && cafe.lng) locHtml += `<small>Koordinat: ${cafe.lat}, ${cafe.lng}</small>`;
  document.getElementById('modalLocation').innerHTML = locHtml;

  const mapBtn = document.getElementById('modalMapBtn');
  mapBtn.href = getMapUrl(cafe);

  const favBtn = document.getElementById('modalFavBtn');
  favBtn.classList.toggle('on', fav);
  favBtn.innerHTML = fav ? '❤️ Tersimpan' : '🤍 Favorit';
  favBtn.onclick = (e)=>{
    e.stopPropagation();
    toggleFav(e, cafe.id);
    const nowFav = state.favs.has(cafe.id);
    favBtn.classList.toggle('on', nowFav);
    favBtn.innerHTML = nowFav ? '❤️ Tersimpan' : '🤍 Favorit';
  };

  const visBtn = document.getElementById('modalVisitBtn');
  const paintVis = ()=>{ const v = state.visited.has(cafe.id); visBtn.classList.toggle('on', v); visBtn.innerHTML = CHECK_SVG + (v ? ' Sudah ke sini' : ' Sudah ke sini?'); };
  paintVis();
  visBtn.onclick = (e)=>{ toggleVisited(e, cafe.id); paintVis(); };

  showModal({type:'cafe', id}, pushHistory);
}

// Flyer menggantikan emoji di bagian atas popup. Kalau lebih dari satu, bisa digeser.
function setHeroFlyer(srcs, title){
  const hero = document.getElementById('modalHero');
  const slides = document.getElementById('modalHeroSlides');
  const dots = document.getElementById('modalHeroDots');
  const list = srcs || [];
  hero.classList.toggle('has-flyer', list.length > 0);
  slides.hidden = !list.length;
  dots.hidden = list.length < 2;
  slides.scrollLeft = 0;
  slides.innerHTML = list.map((src, i)=>
    `<a class="hero-slide" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="Flyer ${escapeHtml(title)} ${i+1}" /></a>`).join('');
  dots.innerHTML = list.length > 1 ? list.map((_, i)=>`<span class="${i ? '' : 'on'}"></span>`).join('') : '';
  // Tombol panah (untuk PC) + sinkron titik indikator
  const prev = document.getElementById('modalHeroPrev');
  const next = document.getElementById('modalHeroNext');
  const go = dir => slides.scrollBy({ left: dir * slides.clientWidth, behavior: 'smooth' });
  prev.onclick = ()=>go(-1);
  next.onclick = ()=>go(1);
  const sync = ()=>{
    const idx = Math.round(slides.scrollLeft / (slides.clientWidth || 1));
    [...dots.children].forEach((d, k)=>d.classList.toggle('on', k === idx));
    prev.disabled = idx <= 0;
    next.disabled = idx >= list.length - 1;
  };
  prev.hidden = next.hidden = list.length < 2;
  slides.onscroll = sync;
  sync();
}

function openEvent(index, pushHistory = true){
  const event = EVENTS[index];
  if(!event) return;

  document.getElementById('modalHero').style.background = `linear-gradient(135deg,${event.c1},${event.c2})`;
  document.getElementById('modalEmoji').textContent = event.emoji;
  document.getElementById('modalLabel').innerHTML = '';
  document.getElementById('modalTitle').textContent = event.title;
  document.getElementById('modalMeta').innerHTML = event.soon ? '<span class="pill price">Coming Soon</span>' : '';
  const descEl = document.getElementById('modalDesc');
  descEl.textContent = event.desc;
  descEl.hidden = false;
  document.getElementById('modalEventDate').textContent = event.date ? formatEventDate(event.date, 'long') : 'Menyusul';
  document.getElementById('modalEventPlace').textContent = event.place || 'Menyusul';

  const show = (box, el, val)=>{ document.getElementById(box).hidden = !val; document.getElementById(el).textContent = val || ''; };
  show('modalEventPrizeBox', 'modalEventPrize', event.prize);
  show('modalEventFeeBox', 'modalEventFee', event.fee);
  const wa = String((event.contact && event.contact.wa) || '').replace(/\D/g, '').replace(/^0/, '62');
  show('modalEventContactBox', 'modalEventContact', wa ? `${event.contact.name ? event.contact.name + ' · ' : ''}${event.contact.wa}` : '');
  const links = [];
  if(wa) links.push(['WhatsApp', 'https://wa.me/' + wa]);
  if(event.map) links.push(['Buka di Peta', event.map]);
  if(event.rules) links.push(['Rules di Instagram', 'https://www.instagram.com/' + encodeURIComponent(String(event.rules).replace(/^@/, ''))]);
  if(event.instagram) links.push(['Instagram Breuu', 'https://www.instagram.com/' + encodeURIComponent(String(event.instagram).replace(/^@/, ''))]);
  setHeroFlyer(event.flyers, event.title);
  const linkBox = document.getElementById('modalEventLinks');
  linkBox.innerHTML = links.map(([name, url])=>
    `<a class="social-btn" href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`).join('');
  linkBox.hidden = !links.length;

  showModal({type:'event', id:index}, pushHistory);
}

// Popup info dari tulisan di bawah kolom pencarian
function openInfo(key, pushHistory = true){
  const belum = CAFES.filter(c=>c.area === 'Belum Dicek').length;
  const areas = AREAS.filter(a=>a !== 'Semua' && a !== 'Belum Dicek');
  const info = {
    cafe: {
      emoji:'☕', c1:'#FDE68A', c2:'#F59E0B', title:`${CAFES.length} Cafe Terkurasi`,
      html:`<p class="info-text">Daftar ini dikumpulkan dan dipilih satu per satu oleh tim Ngopi Yok, bukan hasil salin otomatis dari mesin pencari. Data seperti area, jam buka, dan menu dicocokkan ke Google Maps secara bertahap.</p>
        <p class="info-text">${belum ? `Saat ini <b>${belum} cafe</b> masih berstatus "Belum Dicek" untuk area-nya. ` : ''}Kalau ada data yang keliru atau cafe yang belum masuk, kabari lewat tombol Contact di bawah halaman.</p>`
    },
    area: {
      emoji:'📍', c1:'#BFDBFE', c2:'#3B82F6', title:`${areas.length} Area`,
      html:`<p class="info-text">Tap salah satu area untuk menampilkan cafe di sana saja.</p>
        <div class="info-areas">${areas.map(a=>{
          const n = CAFES.filter(c=>c.area === a).length;
          return `<button type="button" class="info-area" data-area="${escapeHtml(a)}">${escapeHtml(a)} <b>${n}</b></button>`;
        }).join('')}</div>`
    },
    jobs: {
      emoji:'🍹', c1:'#FDE68A', c2:'#B45309', title:'Space Behind the Bar',
      html:`<p class="info-text">Info lowongan kerja seputar cafe: barista, floor, kasir, dan lainnya.</p><div class="event-list event-list-modal">${upcomingJobs().map(jobCardHtml).join('')}</div>`
    },
    events: {
      emoji:'🎉', c1:'#FBCFE8', c2:'#DB2777', title:'Semua Event',
      html:`<div class="event-list event-list-modal">${shownEvents().map(eventCardHtml).join('')}</div>`
    },
    senja: {
      emoji:'🌇', c1:'#FBCFE8', c2:'#F472B6', title:'Anak Senja Approved',
      html:`<p class="info-text">Ini klaim santai dari kami. Tempat di sini dipilih buat yang suka ngopi dan nongkrong sampai sore atau malam, bukan penilaian resmi atau hasil survei.</p>
        <p class="info-text">Kalau menurut kamu ada cafe yang kurang cocok, kasih tahu kami.</p>`
    }
  }[key] || jobInfo(key);
  if(!info) return;

  document.getElementById('modalHero').style.background = `linear-gradient(135deg,${info.c1},${info.c2})`;
  const emo = document.getElementById('modalEmoji');
  if(info.logo) emo.innerHTML = `<img class="modal-logo" src="${escapeHtml(info.logo)}" alt="">`; else emo.textContent = info.emoji;
  document.getElementById('modalLabel').innerHTML = '';
  document.getElementById('modalTitle').textContent = info.title;
  document.getElementById('modalMeta').innerHTML = '';
  document.getElementById('modalDesc').hidden = true;
  document.getElementById('modalInfoOnly').innerHTML = info.html;
  showModal({type:'info', id:key}, pushHistory);
}

document.getElementById('modalInfoOnly').addEventListener('click', (e)=>{
  const btn = e.target.closest('.info-area');
  if(!btn) return;
  setArea(btn.dataset.area);
  closeModal();
  // Tunggu popup tertutup (scroll halaman dikunci selama popup terbuka), lalu geser ke hasil
  setTimeout(()=>{
    const target = document.querySelector('#cafes .card') || document.getElementById('cafes');
    const top = target.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: Math.max(0, top), behavior:'smooth' });
  }, 350);
});

// ---- Space Behind the Bar (lowongan) ----
// Tanggal acuan (WIB). Untuk preview: tambahkan ?tgl=2026-12-30 di link.
function todayForJobs(){
  const forced = new URLSearchParams(location.search).get('tgl');
  return /^\d{4}-\d{2}-\d{2}$/.test(forced || '') ? forced
    : new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Jakarta' }).format(new Date());
}
function addDaysStr(d, n){
  const t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}
// Lowongan "menua": setelah 7 hari sejak `posted`, lowongan hilang satu per hari mulai dari yang paling bawah.
// Dihitung dari bawah ke atas: tiap lowongan hilang paling cepat posted+7, dan minimal 1 hari setelah lowongan di bawahnya.
function jobHideDates(){
  const map = new Map();
  let prev = '';
  for(let i = JOBS.length - 1; i >= 0; i--){
    const j = JOBS[i];
    if(!j.posted) continue;
    let d = addDaysStr(j.posted, 7);
    if(prev && d <= prev) d = addDaysStr(prev, 1);
    map.set(j, d);
    prev = d;
  }
  return map;
}
function upcomingJobs(){
  if(typeof JOBS === 'undefined') return [];
  const today = todayForJobs();
  const hideOn = jobHideDates();
  return JOBS.filter(j=>(!j.closes || j.closes >= today) && (!hideOn.has(j) || today < hideOn.get(j)));
}

function jobCardHtml(j){
  const info = [];
  if(j.cafe) info.push('☕ ' + escapeHtml(j.cafe));
  if(j.area) info.push('📍 ' + escapeHtml(j.area));
  if(j.closes) info.push('⏳ s/d ' + formatEventDate(j.closes, 'short'));
  return `
    <article class="event-card" role="button" tabindex="0" onclick="openInfo('job-${JOBS.indexOf(j)}')" onkeydown="if(event.key==='Enter') this.click()">
      <div class="event-icon${j.logo ? ' has-logo' : ''}" style="background:linear-gradient(135deg,${j.c1 || '#FDE68A'},${j.c2 || '#B45309'})">${j.logo ? `<img src="${escapeHtml(j.logo)}" alt="${escapeHtml(j.cafe || '')}" loading="lazy">` : (j.emoji || '☕')}</div>
      <div class="event-info">
        <h3>${escapeHtml(j.title)}</h3>
        <div class="event-meta">
          ${j.soon ? '<span class="event-soon">Coming Soon</span>' : ''}
          ${info.map(t=>`<span>${t}</span>`).join('')}
        </div>
      </div>
      <span class="event-arrow" aria-hidden="true">›</span>
    </article>`;
}

function jobInfo(key){
  const m = /^job-(\d+)$/.exec(key);
  const j = m && typeof JOBS !== 'undefined' ? JOBS[+m[1]] : null;
  if(!j) return null;
  const ct = j.contact || {};
  const wa = String(ct.wa || '').replace(/\D/g, '').replace(/^0/, '62');
  const reqs = Array.isArray(j.reqs) && j.reqs.length ? `<p class="info-text job-reqs-title"><b>Syarat:</b></p><ul class="job-reqs">${j.reqs.map(r=>`<li>${escapeHtml(r)}</li>`).join('')}</ul>` : '';
  const rows = [];
  if(j.cafe) rows.push(`<p class="info-text">☕ <b>${escapeHtml(j.cafe)}</b>${j.area ? ' · 📍 ' + escapeHtml(j.area) : ''}</p>`);
  if(j.closes) rows.push(`<p class="info-text">⏳ Pendaftaran sampai ${formatEventDate(j.closes, 'long')}</p>`);
  if(ct.address && !j.soon) rows.push(`<p class="info-text">📮 Kirim lamaran ke: <b>${escapeHtml(ct.address)}</b></p>`);
  const btns = [];
  if(wa && !j.soon) btns.push(`<a class="job-btn wa" href="https://wa.me/${wa}?text=${encodeURIComponent('Halo, saya mau melamar posisi ' + j.title + (j.cafe ? ' di ' + j.cafe : '') + ' (info dari Ngopi Yok).')}" target="_blank" rel="noopener noreferrer"><span class="jb-ico">💬</span><span class="jb-txt">Lamar via WhatsApp<small>${escapeHtml(ct.wa)}</small></span></a>`);
  if(ct.email && !j.soon) btns.push(`<a class="job-btn mail" href="mailto:${encodeURIComponent(ct.email).replace(/%40/g, '@')}?subject=${encodeURIComponent(ct.subject || ('Lamaran ' + j.title))}"><span class="jb-ico">✉️</span><span class="jb-txt">Kirim CV via Email<small>${escapeHtml(ct.email)}</small></span></a>`);
  if(ct.form && !j.soon) btns.push(`<a class="job-btn form" href="${escapeHtml(ct.form)}" target="_blank" rel="noopener noreferrer"><span class="jb-ico">📝</span><span>Isi Form Pendaftaran</span></a>`);
  if(ct.instagram && !j.soon) btns.push(`<a class="job-btn ig" href="https://www.instagram.com/${encodeURIComponent(ct.instagram)}/" target="_blank" rel="noopener noreferrer"><span class="jb-ico">📷</span><span>Instagram @${escapeHtml(ct.instagram)}</span></a>`);
  const apply = btns.length ? `<div class="job-apply">${btns.join('')}</div>` : '';
  return {
    logo:j.logo || '', emoji:j.emoji || '☕', c1:j.c1 || '#FDE68A', c2:j.c2 || '#B45309',
    title:'Space Behind the Bar: ' + j.title,
    html:`${j.soon ? '<p class="info-text"><span class="event-soon">Coming Soon</span></p>' : ''}<p class="info-text">${escapeHtml(j.desc || '')}</p>${reqs}${rows.join('')}${apply}`
  };
}

function renderJobs(){
  const list = upcomingJobs();
  document.getElementById('jobs').hidden = !list.length;
  const toggle = document.getElementById('jobsToggle');
  toggle.hidden = list.length <= 3;
  document.getElementById('jobsToggleText').textContent = 'Lihat semua (' + list.length + ')';
  document.getElementById('jobList').innerHTML = list.slice(0, 3).map(jobCardHtml).join('');
}

function formatEventDate(date, month){
  return new Date(date + 'T00:00:00').toLocaleDateString('id-ID', { day:'numeric', month, year:'numeric' });
}

function showModal(modal, pushHistory){
  if(modal.type !== 'event') setHeroFlyer([]);
  document.getElementById('modalCafeOnly').hidden = modal.type !== 'cafe';
  document.getElementById('modalEventOnly').hidden = modal.type !== 'event';
  document.getElementById('modalInfoOnly').hidden = modal.type !== 'info';

  const backdrop = document.getElementById('modalBackdrop');
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setTimeout(()=>{ backdrop.querySelector('.modal-scroll').scrollTop = 0; }, 50);

  // Tambah entri history supaya tombol back HP menutup popup
  if(pushHistory) history.pushState({modal}, '');
}

function hideModal(){
  const backdrop = document.getElementById('modalBackdrop');
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  restartHolidayFx();
}

// Dipakai tombol ✕, tap di luar popup, dan Esc
function closeModal(){
  if(!document.getElementById('modalBackdrop').classList.contains('open')) return;
  hideModal();
  if(history.state && history.state.modal) history.back();
}

window.addEventListener('popstate', (e)=>{
  const modal = e.state && e.state.modal;
  if(!modal) hideModal();
  else if(modal.type === 'event') openEvent(modal.id, false);
  else if(modal.type === 'info') openInfo(modal.id, false);
  else openModal(modal.id, false);
});

document.getElementById('modalBackdrop').addEventListener('click', (e)=>{
  if(e.target.id === 'modalBackdrop') closeModal();
});
document.addEventListener('keydown', (e)=>{
  if((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && document.getElementById('modalBackdrop').classList.contains('open')){
    const arrow = document.getElementById(e.key === 'ArrowLeft' ? 'modalHeroPrev' : 'modalHeroNext');
    if(!arrow.hidden && !arrow.disabled) arrow.click();
  }
  if(e.key === 'Escape' && document.getElementById('modalBackdrop').classList.contains('open')){
    closeModal();
  }
});

const searchInput = document.getElementById('search');
const searchBtn = document.getElementById('searchBtn');

const searchClear = document.getElementById('searchClear');
function updateSearchClear(){ searchClear.hidden = !document.getElementById('search').value; }
searchInput.addEventListener('input', e=>{
  state.q = e.target.value;
  updateSearchClear();
  render();
});
searchClear.addEventListener('click', ()=>{
  searchInput.value = '';
  state.q = '';
  updateSearchClear();
  buildChips(); render();
  searchInput.focus();
});

function doSearchAndScroll(){
  state.q = searchInput.value;
  render();
  scrollToCafes();
  searchInput.blur();
}

searchBtn.addEventListener('click', doSearchAndScroll);
searchInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){ e.preventDefault(); doSearchAndScroll(); }
});

function toggleEvents(){ openInfo('events'); }

function eventCardHtml(e){
    // Tanggal dan tempat hanya ditampilkan kalau sudah diisi
    const info = [];
    if(e.date) info.push('📅 ' + formatEventDate(e.date, 'short'));
    if(e.place) info.push('📍 ' + escapeHtml(e.place));
    return `
    <article class="event-card" role="button" tabindex="0" onclick="openEvent(${EVENTS.indexOf(e)})" onkeydown="if(event.key==='Enter') this.click()">
      <div class="event-icon${e.flyers && e.flyers[0] ? ' has-flyer' : ''}" style="background:linear-gradient(135deg,${e.c1},${e.c2})">${e.flyers && e.flyers[0] ? `<img src="${e.flyers[0]}" alt="" loading="lazy" />` : e.emoji}</div>
      <div class="event-info">
        <h3>${escapeHtml(e.title)}</h3>
        <div class="event-meta">
          ${e.soon ? '<span class="event-soon">Coming Soon</span>' : ''}
          ${info.map(t=>`<span>${t}</span>`).join('')}
        </div>
      </div>
      <span class="event-arrow" aria-hidden="true">›</span>
    </article>`;
}

// Daftar event yang belum lewat (WIB), urut tanggal
function upcomingEvents(){
  const today = new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Jakarta' }).format(new Date());
  return (typeof EVENTS === 'undefined' ? [] : EVENTS)
    .filter(e=>!e.date || e.date >= today)
    .sort((a,b)=>(a.date || '9999').localeCompare(b.date || '9999'));
}

// Yang tampil: event bertanggal (berjalan/akan datang); kalau tidak ada, 1 event Coming Soon
function shownEvents(){
  const list = upcomingEvents();
  const dated = list.filter(e=>e.date);
  return dated.length ? dated : list.slice(0, 1);
}

function renderEvents(){
  // Tanggal hari ini di WIB, format YYYY-MM-DD
  const list = upcomingEvents();
  // Default: event yang berjalan/akan datang (punya tanggal). Kalau tidak ada, 1 event Coming Soon.
  // Klik judul "Event" membuka popup berisi semua event.
  const active = list.filter(e=>e.date);
  const shown = shownEvents();
  document.getElementById('events').hidden = !list.length;
  const head = document.getElementById('eventsToggle');
  head.hidden = !active.length;
  document.getElementById('eventsToggleText').textContent = 'Lihat semua (' + active.length + ')';
  document.getElementById('eventList').innerHTML = shown.map(eventCardHtml).join('');
}

renderEvents();
renderJobs();
initFilterState();
buildChips();
render();
syncNavHeight();


// iOS Safari mengabaikan user-scalable=no, jadi cegah gestur pinch-zoom secara manual
['gesturestart', 'gesturechange', 'gestureend'].forEach(ev=>{
  document.addEventListener(ev, e=>e.preventDefault(), { passive:false });
});

// Pengingat event: muncul sekali sehari, hanya pada hari H (WIB). Bisa ditutup.
// Preview: tambahkan ?tgl=2026-12-22 di link.
(function eventReminder(){
  if(typeof EVENTS === 'undefined') return;
  const forced = new URLSearchParams(location.search).get('tgl');
  const today = /^\d{4}-\d{2}-\d{2}$/.test(forced || '') ? forced
    : new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Jakarta' }).format(new Date());
  const list = EVENTS.filter(e=>e.date === today);
  if(!list.length) return;
  const key = 'ngopiyok_event_remind_' + today;
  try{ if(!forced && localStorage.getItem(key) === '1') return; }catch(e){}
  const first = list[0];
  const more = list.length > 1 ? ' +' + (list.length - 1) + ' event lainnya' : '';
  const box = document.createElement('div');
  box.className = 'event-remind';
  box.setAttribute('role', 'status');
  box.innerHTML = `
    <button type="button" class="er-main" aria-label="Lihat event hari ini">
      <span class="er-emoji">🔔</span>
      <span class="er-txt"><b>Hari ini ada event!</b><small>${escapeHtml(first.title)}${first.place ? ' · ' + escapeHtml(first.place) : ''}${more}</small></span>
    </button>
    <button type="button" class="er-close" aria-label="Tutup">×</button>`;
  document.body.appendChild(box);
  function close(){
    box.classList.remove('show');
    try{ localStorage.setItem(key, '1'); }catch(e){}
    setTimeout(()=>box.remove(), 400);
  }
  box.querySelector('.er-close').addEventListener('click', close);
  box.querySelector('.er-main').addEventListener('click', ()=>{
    close();
    if(list.length === 1) openEvent(EVENTS.indexOf(first)); else openInfo('events');
  });
  setTimeout(()=>box.classList.add('show'), 1800);
})();

// ---------- Sapaan harian (hari biasa) ----------
// Simpel: jam + (kalau ada) kebiasaan di web ini. Semua disimpan di HP pengunjung (localStorage), tanpa server.
// Preview: ?jam=23  ?sapa=baru|wfc|24jam|kantong|aesthetic|signature
function countVibe(v){
  if(!v || v === 'Semua') return;
  try{
    const m = JSON.parse(localStorage.getItem('ngopiyok_vibe_counts') || '{}');
    m[v] = (m[v] || 0) + 1;
    localStorage.setItem('ngopiyok_vibe_counts', JSON.stringify(m));
  }catch(e){}
}
(function dailyGreeting(){
  if(typeof activeHolidays === 'function' && activeHolidays().length) return; // hari besar: pakai banner tema
  const hero = document.querySelector('.hero');
  if(!hero) return;
  const qs = new URLSearchParams(location.search);
  const forcedHour = qs.get('jam');
  const preview = qs.get('sapa');
  const hour = /^\d+$/.test(forcedHour || '') ? (+forcedHour % 24) : currentHourWIB();
  const dow = (() => {
    try{ return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US', { weekday:'short', timeZone:'Asia/Jakarta' }).format(new Date())); }
    catch(e){ return new Date().getDay(); }
  })();

  // Hitung kunjungan (sekali per sesi tab)
  let visits = 1;
  try{
    visits = +(localStorage.getItem('ngopiyok_visits') || 0);
    if(!sessionStorage.getItem('ngopiyok_visit_counted')){
      visits += 1;
      localStorage.setItem('ngopiyok_visits', String(visits));
      sessionStorage.setItem('ngopiyok_visit_counted', '1');
    }
  }catch(e){}

  // Vibe filter yang paling sering dipakai (minimal 2x)
  let top = '';
  try{
    const m = JSON.parse(localStorage.getItem('ngopiyok_vibe_counts') || '{}');
    const best = Object.entries(m).sort((a, b)=>b[1] - a[1])[0];
    if(best && best[1] >= 2 && VIBE_BY_KEY[best[0]]) top = best[0];
  }catch(e){}
  if(preview && preview !== 'baru') top = preview;

  const openNow = CAFES.filter(isOpen).length;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const buka = ' ' + openNow + ' cafe lagi buka.';

  const persona = {
    wfc:       ['Cari spot kerja lagi? 💻 Colokan aman, kerja lancar.', 'Mode produktif on 💻 Spot WFC siap nunggu.'],
    '24jam':   ['Burung hantu detected 🦉 Yang buka sekarang:' + buka.replace(' lagi buka.', '.'), 'Begadang lagi? 🌙 Ada yang buka 24 jam.'],
    kantong:   ['Kopi enak nggak harus mahal 💸 Dompet aman, bro.', 'Hemat tapi tetep nongkrong 💸 Gas!'],
    aesthetic: ['Mode feed-worthy on ✨ Siap cari spot foto?', 'Cari yang estetik lagi? ✨ Kamera siap?'],
    signature: ['Cari yang khas lagi? ⭐ Menu andalan nunggu lo.', 'Penasaran menu andalan? ⭐ Cek yang signature.']
  };

  let text;
  if(preview === 'baru' || (!preview && visits <= 1)){
    text = 'Baru mampir? Selamat datang, bro 👋 Mulai dari filter di bawah ya.';
  }else if(top && persona[top]){
    text = pick(persona[top]);
  }else if(dow === 5 && hour >= 15 && hour < 18){
    text = 'Jumat sore, saatnya nongkrong ✨' + buka;
  }else if((dow === 0 || dow === 6) && hour >= 8 && hour < 22){
    text = pick(['Weekend vibes ☕ Mau hopping ke mana?', 'Weekend, gas cafe hopping 🛵']) + buka;
  }else if(hour >= 4 && hour < 11){
    text = pick(['Pagi, bro ☀️ Udah ngopi belum?', 'Pagi! ☀️ Kopi dulu biar melek.']) + buka;
  }else if(hour >= 11 && hour < 15){
    text = pick(['Siang bolong 🌤️ Cocok buat ngadem sambil ngopi.', 'Jam makan siang 🍽️ Sekalian ngopi, yuk.']) + buka;
  }else if(hour >= 15 && hour < 18){
    text = pick(['Sore-sore enaknya nongkrong ☕', 'Sore, bro 🌇 Waktunya ngopi santai.']) + buka;
  }else if(hour >= 18 && hour < 22){
    text = pick(['Malam, bro 🌙 Waktunya nongkrong.', 'Malam ini ngopi di mana? 🌙']) + buka;
  }else{
    text = pick(['Masih melek? 🦉 Ini yang masih buka.', 'Begadang ya? 🦉 Yuk cari yang masih buka.']) + buka;
  }

  const el = document.createElement('div');
  el.className = 'daily-greet';
  el.setAttribute('role', 'status');
  el.textContent = text;
  hero.insertBefore(el, hero.firstChild);
})();
