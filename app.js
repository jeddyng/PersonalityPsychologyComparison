// Four Ideologies, Compared (v4.0)
// Interactive rendering engine, automatic citation numbering, SVG radar,
// Lakoff frame switcher, daily-life directory search/filter, and comparator.

(function () {
  const DATA = window.ATLAS_DATA;
  if (!DATA) return;

  // Deterministic citation numbering in order of appearance
  const citeOrder = [];
  const citeNumMap = {};

  function registerCite(id) {
    if (!DATA.CITATIONS[id]) {
      console.warn('Unknown citation key:', id);
      return null;
    }
    if (!citeNumMap[id]) {
      citeOrder.push(id);
      citeNumMap[id] = citeOrder.length;
    }
    return citeNumMap[id];
  }

  function hydrateCites(html) {
    if (!html) return '';
    return html.replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (_, id) => {
      const num = registerCite(id);
      if (!num) return '';
      return `<button type="button" class="cite-btn" data-cite-id="${id}" aria-expanded="false" aria-label="Show citation ${num}">${num}</button>`;
    });
  }

  // 1. Overview Matrix (Desktop table + Mobile ideology switcher)
  let activeMobileIdeo = 'con';
  const IDEO_META = [
    { key: 'con', name: 'Conservative', color: 'var(--con)' },
    { key: 'lib', name: 'Liberal', color: 'var(--lib)' },
    { key: 'lft', name: 'Leftist', color: 'var(--lft)' },
    { key: 'ltn', name: 'Libertarian', color: 'var(--ltn)' }
  ];

  function renderOverview() {
    const tbody = document.getElementById('overview-tbody');
    tbody.innerHTML = DATA.OVERVIEW_ROWS.map((row) => `
      <tr>
        <th scope="row">${row.axis}</th>
        <td>${hydrateCites(row.con)}</td>
        <td>${hydrateCites(row.lib)}</td>
        <td>${hydrateCites(row.lft)}</td>
        <td>${hydrateCites(row.ltn)}</td>
      </tr>
    `).join('');

    renderMobileOverview();
  }

  function renderMobileOverview() {
    const tabsEl = document.getElementById('mobile-overview-tabs');
    const listEl = document.getElementById('mobile-overview-list');
    tabsEl.innerHTML = IDEO_META.map((m) => `
      <button type="button" class="segmented-tab" role="tab" aria-selected="${m.key === activeMobileIdeo}" data-mobile-ideo="${m.key}">
        ${m.name}
      </button>
    `).join('');

    listEl.innerHTML = DATA.OVERVIEW_ROWS.map((row) => `
      <div class="mobile-overview-row">
        <dt>${row.axis}</dt>
        <dd>${hydrateCites(row[activeMobileIdeo])}</dd>
      </div>
    `).join('');
  }

  // 2. Lakoff Moral Architecture Studio
  let activeLakoffId = DATA.LAKOFF_FRAMES[0].id;

  function renderLakoffTabs() {
    const tabBar = document.getElementById('lakoff-tabs');
    tabBar.innerHTML = DATA.LAKOFF_FRAMES.map((frame) => `
      <button type="button" class="segmented-tab" role="tab" aria-selected="${frame.id === activeLakoffId}" data-lakoff-id="${frame.id}">
        ${frame.tab}
      </button>
    `).join('');
  }

  function renderLakoffPanel() {
    const frame = DATA.LAKOFF_FRAMES.find((f) => f.id === activeLakoffId) || DATA.LAKOFF_FRAMES[0];
    const stage = document.getElementById('lakoff-stage');
    stage.innerHTML = `
      <div class="lakoff-frame-head">
        <div>
          <h3>${frame.title}</h3>
          <p class="lakoff-frame-prompt">${frame.prompt}</p>
        </div>
      </div>
      <div class="ideo-quartet">
        <div class="ideo-col con">
          <div class="ideo-col-head">Conservative</div>
          <p>${hydrateCites(frame.con)}</p>
        </div>
        <div class="ideo-col lib">
          <div class="ideo-col-head">Liberal</div>
          <p>${hydrateCites(frame.lib)}</p>
        </div>
        <div class="ideo-col lft">
          <div class="ideo-col-head">Leftist</div>
          <p>${hydrateCites(frame.lft)}</p>
        </div>
        <div class="ideo-col ltn">
          <div class="ideo-col-head">Libertarian</div>
          <p>${hydrateCites(frame.ltn)}</p>
        </div>
      </div>
      <p class="lakoff-empirical-note">${hydrateCites(frame.empirical)}</p>
    `;
  }

  function renderLakoffPriorities() {
    const grid = document.getElementById('lakoff-priorities');
    grid.innerHTML = DATA.LAKOFF_PRIORITIES.map((col) => `
      <div class="priority-col ${col.key}">
        <h3>${col.name}</h3>
        <ol class="priority-list">
          ${col.steps.map((s) => `
            <li class="priority-step">
              <strong>${s.title}</strong>
              ${s.desc}
            </li>
          `).join('')}
        </ol>
      </div>
    `).join('');
  }

  // 3. MFQ-2 + Liberty 7-Axis Interactive SVG Radar
  const radarVisible = { con: true, lib: true, lft: true, ltn: true };

  function polar(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function renderRadar() {
    const svg = document.getElementById('radar-svg');
    const cx = 330;
    const cy = 270;
    const maxR = 168;
    const axes = DATA.MFQ_AXES;
    const n = axes.length;
    const svgNS = 'http://www.w3.org/2000/svg';

    svg.innerHTML = '';

    const gGrid = document.createElementNS(svgNS, 'g');
    const gAxes = document.createElementNS(svgNS, 'g');
    const gPolys = document.createElementNS(svgNS, 'g');
    const gPoints = document.createElementNS(svgNS, 'g');
    const gLabels = document.createElementNS(svgNS, 'g');

    // Concentric rings 1..5
    for (let ring = 1; ring <= 5; ring++) {
      const r = (maxR * ring) / 5;
      const pts = axes.map((_, i) => {
        const p = polar(cx, cy, r, (360 / n) * i);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      const poly = document.createElementNS(svgNS, 'polygon');
      poly.setAttribute('points', pts);
      poly.setAttribute('fill', ring % 2 === 0 ? 'rgba(17,22,26,0.02)' : 'none');
      poly.setAttribute('stroke', ring === 5 ? '#aeb6ac' : '#d5d9d3');
      poly.setAttribute('stroke-width', ring === 5 ? '1.3' : '0.8');
      gGrid.appendChild(poly);

      const tick = document.createElementNS(svgNS, 'text');
      tick.setAttribute('x', cx + 6);
      tick.setAttribute('y', cy - r + 4);
      tick.setAttribute('fill', '#4b555e');
      tick.setAttribute('font-size', '11');
      tick.setAttribute('font-family', 'Plus Jakarta Sans, sans-serif');
      tick.textContent = String(ring);
      gGrid.appendChild(tick);
    }

    // Axis spokes and labels
    axes.forEach((axis, i) => {
      const angle = (360 / n) * i;
      const end = polar(cx, cy, maxR, angle);
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', cx);
      line.setAttribute('y1', cy);
      line.setAttribute('x2', end.x.toFixed(1));
      line.setAttribute('y2', end.y.toFixed(1));
      line.setAttribute('stroke', '#d5d9d3');
      line.setAttribute('stroke-width', '1');
      gAxes.appendChild(line);

      const labelPos = polar(cx, cy, maxR + 30, angle);
      const text = document.createElementNS(svgNS, 'text');
      text.setAttribute('x', labelPos.x.toFixed(1));
      text.setAttribute('y', labelPos.y.toFixed(1));
      text.setAttribute('fill', '#11161a');
      text.setAttribute('font-size', '13');
      text.setAttribute('font-weight', '600');
      text.setAttribute('font-family', 'Plus Jakarta Sans, sans-serif');

      if (Math.abs(labelPos.x - cx) < 12) {
        text.setAttribute('text-anchor', 'middle');
      } else if (labelPos.x > cx) {
        text.setAttribute('text-anchor', 'start');
      } else {
        text.setAttribute('text-anchor', 'end');
      }
      text.setAttribute('dominant-baseline', 'middle');
      text.textContent = axis.label;
      gLabels.appendChild(text);
    });

    // Ideology polygons
    Object.keys(DATA.MFQ_PROFILES).forEach((key) => {
      if (!radarVisible[key]) return;
      const profile = DATA.MFQ_PROFILES[key];
      const coords = axes.map((axis, i) => {
        const val = profile.values[axis.key];
        const r = (val / 5) * maxR;
        return polar(cx, cy, r, (360 / n) * i);
      });

      const poly = document.createElementNS(svgNS, 'polygon');
      poly.setAttribute('points', coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
      poly.setAttribute('fill', profile.color);
      poly.setAttribute('fill-opacity', '0.12');
      poly.setAttribute('stroke', profile.color);
      poly.setAttribute('stroke-width', '2.2');
      gPolys.appendChild(poly);

      coords.forEach((p, idx) => {
        const dot = document.createElementNS(svgNS, 'circle');
        dot.setAttribute('cx', p.x.toFixed(1));
        dot.setAttribute('cy', p.y.toFixed(1));
        dot.setAttribute('r', '4');
        dot.setAttribute('fill', profile.color);
        dot.setAttribute('stroke', '#ffffff');
        dot.setAttribute('stroke-width', '1.2');
        const title = document.createElementNS(svgNS, 'title');
        title.textContent = `${profile.name} (${axes[idx].label}): ${profile.values[axes[idx].key].toFixed(1)} / 5`;
        dot.appendChild(title);
        gPoints.appendChild(dot);
      });
    });

    svg.appendChild(gGrid);
    svg.appendChild(gAxes);
    svg.appendChild(gPolys);
    svg.appendChild(gPoints);
    svg.appendChild(gLabels);
  }

  function renderRadarControlsAndDefs() {
    const controls = document.getElementById('radar-controls');
    controls.innerHTML = IDEO_META.map((m) => `
      <button type="button" class="radar-toggle" data-radar-key="${m.key}" aria-pressed="${radarVisible[m.key]}">
        <span class="ideo-swatch ${m.key}"></span>
        <span>${m.name}</span>
      </button>
    `).join('');

    const defs = document.getElementById('mfq-axis-defs');
    defs.innerHTML = DATA.MFQ_AXES.map((axis) => `
      <div class="axis-def-item">
        <dt>${axis.label}</dt>
        <dd>${hydrateCites(axis.desc)}</dd>
      </div>
    `).join('');
  }

  // 4. Big Five Meta-Analytic Chart & Symmetry Panel
  function renderBigFiveAndSymmetry() {
    const bfEl = document.getElementById('bigfive-chart');
    const colorHex = { con: '#b3392b', lib: '#1e6091', lft: '#8e2450', ltn: '#8f6211' };
    const names = { con: 'Conservative', lib: 'Liberal', lft: 'Leftist', ltn: 'Libertarian' };

    let html = `
      <div class="bf-scale-row">
        <div></div>
        <div class="bf-ticks"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>
        <div style="text-align:right;">Index</div>
      </div>
    `;

    DATA.BIG_FIVE.forEach((trait) => {
      html += `
        <div class="bf-trait-block">
          <div class="bf-trait-head">
            <span class="bf-trait-name">${trait.name}</span>
          </div>
          <p class="bf-trait-meta" style="margin-bottom:10px;">${trait.meta}</p>
          ${['con', 'lib', 'lft', 'ltn'].map((key) => `
            <div class="bf-bar-row">
              <div class="bf-bar-label" style="color:${colorHex[key]};">${names[key]}</div>
              <div class="bf-bar-track">
                <div class="bf-bar-fill" style="width:${trait.scores[key]}%; background-color:${colorHex[key]};"></div>
              </div>
              <div class="bf-bar-val">${trait.scores[key]}</div>
            </div>
          `).join('')}
        </div>
      `;
    });

    bfEl.innerHTML = html;

    const symEl = document.getElementById('symmetry-list');
    symEl.innerHTML = DATA.SYMMETRY_ITEMS.map((item) => `
      <div class="sym-item">
        <div class="sym-pattern">${item.pattern}</div>
        <h4>${item.title}</h4>
        <p>${hydrateCites(item.body)}</p>
      </div>
    `).join('');
  }

  // 5. Daily Life 19-Category Directory (filterable & searchable)
  let activeDomain = 'all';
  let searchQuery = '';
  const openCatIds = new Set([DATA.CATEGORIES[0].id, 'cognitive-epistemic']);

  function getFilteredCategories() {
    const q = searchQuery.trim().toLowerCase();
    return DATA.CATEGORIES.filter((cat) => {
      if (activeDomain !== 'all' && cat.domain !== activeDomain) return false;
      if (!q) return true;
      const haystack = [
        cat.title,
        cat.hint,
        cat.intro,
        ...cat.cols.con,
        ...cat.cols.lib,
        ...cat.cols.lft,
        ...cat.cols.ltn
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderCategories() {
    const listEl = document.getElementById('cat-directory');
    const filtered = getFilteredCategories();
    const countEl = document.getElementById('cat-count-note');
    countEl.textContent = `Showing ${filtered.length} of ${DATA.CATEGORIES.length} topics.`;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">No topics match "${searchQuery.replace(/</g, '&lt;')}". Clear the search box or switch filters to view all topics.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((cat) => {
      const isOpen = openCatIds.has(cat.id) || searchQuery.trim().length > 0;
      const renderCol = (key, label) => `
        <div class="ideo-col ${key}">
          <div class="ideo-col-head">${label}</div>
          ${cat.cols[key].map((p) => (p.startsWith('<p') ? hydrateCites(p) : `<p>${hydrateCites(p)}</p>`)).join('')}
        </div>
      `;

      return `
        <article class="cat-item ${isOpen ? 'is-open' : ''}" data-cat-id="${cat.id}">
          <button type="button" class="cat-trigger" aria-expanded="${isOpen}" data-cat-toggle="${cat.id}">
            <span class="cat-trigger-main">
              <span class="cat-title">${cat.title}</span>
              <span class="cat-summary-hint">${cat.hint}</span>
            </span>
            <span class="cat-icon" aria-hidden="true">+</span>
          </button>
          <div class="cat-panel">
            <p class="cat-intro">${hydrateCites(cat.intro)}</p>
            <div class="ideo-quartet">
              ${renderCol('con', 'Conservative')}
              ${renderCol('lib', 'Liberal')}
              ${renderCol('lft', 'Leftist')}
              ${renderCol('ltn', 'Libertarian')}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // 6. Head-to-Head Comparator
  function renderCompare() {
    const aKey = document.getElementById('sel-a').value;
    const bKey = document.getElementById('sel-b').value;
    const a = DATA.COMPARE_PROFILES[aKey];
    const b = DATA.COMPARE_PROFILES[bKey];

    const thead = document.getElementById('compare-thead');
    const tbody = document.getElementById('compare-tbody');

    thead.innerHTML = `
      <tr>
        <th scope="col" class="attr-col">Dimension</th>
        <th scope="col" style="color: var(--${aKey}); border-bottom-color: var(--${aKey}); background-color: var(--${aKey}-soft);">${a.name}</th>
        <th scope="col" style="color: var(--${bKey}); border-bottom-color: var(--${bKey}); background-color: var(--${bKey}-soft);">${b.name}</th>
      </tr>
    `;

    const keys = Object.keys(a.attrs);
    tbody.innerHTML = keys.map((attr) => `
      <tr>
        <th scope="row">${attr}</th>
        <td><span class="compare-mobile-label" style="color: var(--${aKey});">${a.name}:</span>${a.attrs[attr]}</td>
        <td><span class="compare-mobile-label" style="color: var(--${bKey});">${b.name}:</span>${b.attrs[attr]}</td>
      </tr>
    `).join('');
  }

  // 7. Replication Audit & Caveats
  function renderAuditAndCaveats() {
    const auditBody = document.getElementById('audit-tbody');
    auditBody.innerHTML = DATA.REPLICATION_AUDIT.map((row) => `
      <tr>
        <td><strong>${row.claim}</strong></td>
        <td>${row.original}</td>
        <td class="status-cell ${row.statusClass}">${row.status}</td>
        <td>${hydrateCites(row.evidence)}</td>
      </tr>
    `).join('');

    const caveatsGrid = document.getElementById('caveats-grid');
    caveatsGrid.innerHTML = DATA.CAVEATS.map((c) => `
      <div class="caveat-item">
        <h3>${c.title}</h3>
        <p>${hydrateCites(c.body)}</p>
      </div>
    `).join('');
  }

  // 8. Full Citation List (built after all sections have hydrated so numbers match 100%)
  let activeRefTier = 'all';
  const TIER_LABELS = {
    P: 'Peer-reviewed [P]',
    B: 'Book [B]',
    O: 'Polling / Data [O]',
    E: 'Ethnographic [E]'
  };

  function ensureAllCitationsRegistered() {
    // Also pre-hydrate all Lakoff frames so every Lakoff citation gets a stable number upfront
    DATA.LAKOFF_FRAMES.forEach((f) => {
      hydrateCites(f.con);
      hydrateCites(f.lib);
      hydrateCites(f.lft);
      hydrateCites(f.ltn);
      hydrateCites(f.empirical);
    });
    // And all categories regardless of filter state
    DATA.CATEGORIES.forEach((cat) => {
      hydrateCites(cat.intro);
      ['con', 'lib', 'lft', 'ltn'].forEach((k) => cat.cols[k].forEach((p) => hydrateCites(p)));
    });
  }

  function renderReferences() {
    const listEl = document.getElementById('refs-list');
    const countEl = document.getElementById('refs-count-note');

    const visibleIds = citeOrder.filter((id) => {
      if (activeRefTier === 'all') return true;
      return DATA.CITATIONS[id].tier === activeRefTier;
    });

    countEl.textContent = `Showing ${visibleIds.length} of ${citeOrder.length} cited sources.`;

    listEl.innerHTML = visibleIds.map((id) => {
      const c = DATA.CITATIONS[id];
      const num = citeNumMap[id];
      return `
        <li class="ref-item" id="ref-${num}">
          <span class="ref-num">[${num}]</span>
          <span class="ref-tier">${TIER_LABELS[c.tier] || c.tier}</span>
          <span class="ref-text">${c.full}</span>
        </li>
      `;
    }).join('');
  }

  // 9. Accessible Viewport-Clamped Citation Popover
  const popover = document.getElementById('cite-popover');
  let activeCiteBtn = null;

  function closePopover() {
    popover.classList.remove('is-open');
    if (activeCiteBtn) {
      activeCiteBtn.setAttribute('aria-expanded', 'false');
      activeCiteBtn = null;
    }
  }

  function openPopover(btn) {
    const id = btn.dataset.citeId;
    const c = DATA.CITATIONS[id];
    const num = citeNumMap[id];
    if (!c || !num) return;

    if (activeCiteBtn === btn && popover.classList.contains('is-open')) {
      closePopover();
      return;
    }

    if (activeCiteBtn) activeCiteBtn.setAttribute('aria-expanded', 'false');
    activeCiteBtn = btn;
    btn.setAttribute('aria-expanded', 'true');

    popover.innerHTML = `
      <div class="cite-popover-meta">
        <span>Source [${num}] · ${TIER_LABELS[c.tier] || c.tier}</span>
        <button type="button" class="cite-popover-close" aria-label="Close citation">&times;</button>
      </div>
      <div>${c.short}</div>
      <a href="#ref-${num}" class="cite-popover-link">Jump to full reference</a>
    `;

    popover.classList.add('is-open');

    // Position and clamp inside viewport
    const rect = btn.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - popRect.width - 12));

    let top = rect.top - popRect.height - 10;
    if (top < 12) {
      top = rect.bottom + 10;
    }
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }

  // Event Delegation
  document.addEventListener('click', (e) => {
    const citeBtn = e.target.closest('.cite-btn');
    if (citeBtn) {
      e.preventDefault();
      e.stopPropagation();
      openPopover(citeBtn);
      return;
    }

    if (e.target.closest('.cite-popover-close') || e.target.closest('.cite-popover-link')) {
      if (e.target.closest('.cite-popover-link')) {
        // Ensure reference is visible even if filtered
        if (activeRefTier !== 'all') {
          activeRefTier = 'all';
          document.querySelectorAll('[data-ref-tier]').forEach((t) => {
            t.setAttribute('aria-selected', String(t.dataset.refTier === 'all'));
          });
          renderReferences();
        }
      }
      closePopover();
      return;
    }

    if (!e.target.closest('#cite-popover')) {
      closePopover();
    }

    const mobTab = e.target.closest('[data-mobile-ideo]');
    if (mobTab) {
      activeMobileIdeo = mobTab.dataset.mobileIdeo;
      renderMobileOverview();
      return;
    }

    const lakoffTab = e.target.closest('[data-lakoff-id]');
    if (lakoffTab) {
      activeLakoffId = lakoffTab.dataset.lakoffId;
      renderLakoffTabs();
      renderLakoffPanel();
      return;
    }

    const radarBtn = e.target.closest('[data-radar-key]');
    if (radarBtn) {
      const k = radarBtn.dataset.radarKey;
      radarVisible[k] = !radarVisible[k];
      radarBtn.setAttribute('aria-pressed', String(radarVisible[k]));
      renderRadar();
      return;
    }

    const domainTab = e.target.closest('[data-domain-filter]');
    if (domainTab) {
      activeDomain = domainTab.dataset.domainFilter;
      document.querySelectorAll('[data-domain-filter]').forEach((t) => {
        t.setAttribute('aria-selected', String(t.dataset.domainFilter === activeDomain));
      });
      renderCategories();
      return;
    }

    const catToggle = e.target.closest('[data-cat-toggle]');
    if (catToggle) {
      const id = catToggle.dataset.catToggle;
      if (openCatIds.has(id)) {
        openCatIds.delete(id);
      } else {
        openCatIds.add(id);
      }
      const item = catToggle.closest('.cat-item');
      const nowOpen = openCatIds.has(id);
      item.classList.toggle('is-open', nowOpen);
      catToggle.setAttribute('aria-expanded', String(nowOpen));
      return;
    }

    const refTab = e.target.closest('[data-ref-tier]');
    if (refTab) {
      activeRefTier = refTab.dataset.refTier;
      document.querySelectorAll('[data-ref-tier]').forEach((t) => {
        t.setAttribute('aria-selected', String(t.dataset.refTier === activeRefTier));
      });
      renderReferences();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopover();
  });

  window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-header');
    header.classList.toggle('is-scrolled', window.scrollY > 12);
    closePopover();
  }, { passive: true });

  // Search & Expand/Collapse controls
  const searchInput = document.getElementById('cat-search');
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCategories();
  });

  document.getElementById('toggle-all-cats').addEventListener('click', (e) => {
    const filtered = getFilteredCategories();
    const allOpen = filtered.every((c) => openCatIds.has(c.id));
    if (allOpen) {
      filtered.forEach((c) => openCatIds.delete(c.id));
      e.target.textContent = 'Expand all';
    } else {
      filtered.forEach((c) => openCatIds.add(c.id));
      e.target.textContent = 'Collapse all';
    }
    renderCategories();
  });

  document.getElementById('sel-a').addEventListener('change', renderCompare);
  document.getElementById('sel-b').addEventListener('change', renderCompare);
  document.getElementById('swap-compare').addEventListener('click', () => {
    const a = document.getElementById('sel-a');
    const b = document.getElementById('sel-b');
    const tmp = a.value;
    a.value = b.value;
    b.value = tmp;
    renderCompare();
  });

  // Initial Render Pipeline (in document order so citation numbers flow top to bottom)
  renderOverview();
  renderLakoffTabs();
  renderLakoffPanel();
  renderLakoffPriorities();
  renderRadarControlsAndDefs();
  renderRadar();
  renderBigFiveAndSymmetry();
  ensureAllCitationsRegistered();
  renderCategories();
  renderCompare();
  renderAuditAndCaveats();
  renderReferences();
})();
