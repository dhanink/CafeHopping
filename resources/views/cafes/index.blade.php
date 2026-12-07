@extends('layouts.app')

@section('content')
<header class="hero">
    <div class="eyebrow">📍 Pekanbaru &amp; sekitarnya</div>
    <h1>Cafe hopping?<br><span class="mark p">Gas</span>, <span class="mark y">bro</span>. ☕</h1>
    <p class="sub">Kumpulan spot nongkrong paling <b>aesthetic</b>, <b>WFC friendly</b>, sampai yang <b>ramah dompet</b> di Pekanbaru. Tinggal pilih, geser, langsung meluncur. 🛵</p>
    <div class="search-wrap">
        <input type="text" id="search" placeholder="Cari nama cafe, kecamatan, atau menu..." autocomplete="off">
        <button class="search-btn" id="searchBtn" type="button" aria-label="Cari & lihat hasil">🔍</button>
    </div>
    <div class="stats">
        <div class="stat"><span id="countCafe">0</span> cafe terkurasi</div>
        <div class="stat"><span id="countArea">0</span> kecamatan</div>
        <div class="stat"><span>100%</span> anak senja approved</div>
    </div>
</header>

<section class="filters">
    <div class="filter-card" id="filterCard">
        <div class="filter-head" id="filterHead">
            <div class="filter-head-left">
                <div class="filter-icon-badge">🎛️</div>
                <div class="filter-head-text">
                    <div class="filter-title">
                        Filter cafe
                        <span class="filter-count-badge" id="filterCount">0</span>
                    </div>
                    <div class="filter-sub" id="filterSub">Ketuk untuk pilih kecamatan &amp; vibe</div>
                </div>
            </div>
            <div class="filter-toggle-cta" id="filterToggleCta">
                <span class="cta-text">Filter</span>
                <span class="arrow">▾</span>
            </div>
        </div>
        <div class="filter-body" id="filterBody">
            <div class="filter-body-inner">
                <div class="filter-group">
                    <div class="filter-label">
                        <span class="label-badge" style="background:var(--yellow)">📍</span>
                        <span>Kecamatan</span>
                    </div>
                    <div class="chips-wrap" id="areaWrap">
                        <button class="chips-nav prev" data-scroll="areaChips" data-dir="-1" aria-label="Geser kiri">‹</button>
                        <div class="chips-scroll" id="areaChips"></div>
                        <button class="chips-nav next" data-scroll="areaChips" data-dir="1" aria-label="Geser kanan">›</button>
                    </div>
                </div>
                <div class="filter-group">
                    <div class="filter-label">
                        <span class="label-badge" style="background:var(--mint)">✨</span>
                        <span>Vibe</span>
                    </div>
                    <div class="chips-wrap" id="vibeWrap">
                        <button class="chips-nav prev" data-scroll="vibeChips" data-dir="-1" aria-label="Geser kiri">‹</button>
                        <div class="chips-scroll" id="vibeChips"></div>
                        <button class="chips-nav next" data-scroll="vibeChips" data-dir="1" aria-label="Geser kanan">›</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<div class="active-filters" id="activeFilters"></div>

<main class="grid" id="cafes"></main>
@endsection