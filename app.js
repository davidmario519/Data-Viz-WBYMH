/* ═══════════════════════════════════════════════════════════
   WBYMH — integrated shell logic
   Stage navigation · person selection · single/compare mode · hash routing
   Original visualizations (reference/**) are embedded as-is via iframe.
   ═══════════════════════════════════════════════════════════ */

// ── People (follows the `users` order in the chord-compare data) ──
const PEOPLE = [
  { id: '윤기완', color: '#7d8df0' }, // periwinkle
  { id: '이승재', color: '#5ec9a7' }, // teal
  { id: '이승주', color: '#f2b95c' }, // amber
  { id: '정태연', color: '#e2635f' }, // coral
];
const ALL_IDS = PEOPLE.map(p => p.id);
const colorOf = id => (PEOPLE.find(p => p.id === id) || {}).color || '#7d8df0';

// ── The five visualization stages ─────────────────────────────
const STAGES = [
  {
    id: 'viz-1', no: '01',
    title: 'Emotion Heatmap', en: 'Time × Mood grid',
    desc: 'Two weeks of emotions logged hour by hour, each cell filled by mood and intensity. The texture of each day comes through in color.',
    type: 'person', fixed: true, light: true,
    canvas: { w: 584, h: 769 },   // viz-1 draws a fixed-size canvas (not responsive)
    src: id => `reference/viz-1/${encodeURIComponent(id)}/index.html`,
  },
  {
    id: 'viz-2', no: '02',
    title: 'Genre Streamgraph', en: 'Top tags over time',
    desc: 'How much of each genre was played day by day, stacked up like a flowing river to show the current of listening.',
    type: 'person',
    src: id => `reference/viz-2/${encodeURIComponent(id)}/index.html`,
  },
  {
    id: 'viz-3_1', no: '03',
    title: 'Tempo × Mood', en: 'BPM × Emotion score',
    desc: 'A heatmap crossing the tempo (BPM) of the music with the emotion score of that hour. Which tempos went with which moods.',
    type: 'person',
    src: id => `reference/viz-3_1/${encodeURIComponent(id)}/index.html`,
  },
  {
    id: 'viz-3_2', no: '04',
    title: 'Genre × Mood', en: 'Tag × Emotion score',
    desc: 'A heatmap crossing genre tags with emotion scores. The mood that came with each genre shows up as density.',
    type: 'person',
    src: id => `reference/viz-3_2/${encodeURIComponent(id)}/index.html`,
  },
  {
    id: 'viz-final', no: '05',
    title: 'Chord Diagram', en: 'Emotion × Music links',
    desc: 'Ribbons connecting six emotion families to music moods and genres — a synthesis of how emotion and music overlapped in the same hours.',
    type: 'chord',
    // chord-compare handles 1–4 panels via ?users= (with its own linked highlighting and share bars)
    src: ids => `reference/viz-final/chord-compare/index.html?users=${encodeURIComponent(ids.join(','))}`,
  },
];

// ── State ─────────────────────────────────────────────────────
const state = {
  stage: 0,
  mode: 'single',          // 'single' | 'compare'
  single: '윤기완',
  compare: ALL_IDS.slice(),
};

// ── DOM ───────────────────────────────────────────────────────
const $stepper  = document.getElementById('stepper');
const $info     = document.getElementById('stage-info');
const $controls = document.getElementById('controls');
const $area     = document.getElementById('stage-area');

/* ── Hash routing ─────────────────────────────────────────────
   #stage=viz-3_1&mode=compare&p=윤기완,이승재                     */
function readHash() {
  const h = location.hash.replace(/^#/, '');
  if (!h) return;
  const q = new URLSearchParams(h);
  const si = STAGES.findIndex(s => s.id === q.get('stage'));
  if (si >= 0) state.stage = si;
  const m = q.get('mode');
  if (m === 'single' || m === 'compare') state.mode = m;
  const p = (q.get('p') || '').split(',').map(decodeURIComponent).filter(x => ALL_IDS.includes(x));
  if (p.length) {
    if (state.mode === 'compare') state.compare = p.length >= 2 ? p : ALL_IDS.slice();
    state.single = p[0];
  }
}
function writeHash() {
  const people = state.mode === 'compare' ? state.compare : [state.single];
  const q = new URLSearchParams();
  q.set('stage', STAGES[state.stage].id);
  q.set('mode', state.mode);
  q.set('p', people.join(','));
  history.replaceState(null, '', '#' + q.toString());
}

/* ── Stage stepper ────────────────────────────────────────── */
function renderStepper() {
  $stepper.innerHTML = '';
  STAGES.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'step' + (i === state.stage ? ' active' : '');
    b.innerHTML = `
      <div class="step-no">STEP ${s.no}</div>
      <div class="step-title">${s.title}</div>
      <div class="step-en">${s.en}</div>`;
    b.onclick = () => { state.stage = i; update(); };
    $stepper.appendChild(b);
  });
}

/* ── Stage info ───────────────────────────────────────────── */
function renderInfo() {
  const s = STAGES[state.stage];
  $info.innerHTML = `
    <div class="si-no">STEP ${s.no} / 05</div>
    <h2>${s.title}</h2>
    <div class="si-en">${s.en}</div>
    <p class="si-desc">${s.desc}</p>`;
}

/* ── Controls (mode toggle + person chips) ────────────────── */
function renderControls() {
  const compare = state.mode === 'compare';

  const toggle = `
    <div class="mode-toggle" role="tablist">
      <button class="mode-btn ${!compare ? 'active' : ''}" data-mode="single">Single</button>
      <button class="mode-btn ${compare ? 'active' : ''}" data-mode="compare">Compare</button>
    </div>`;

  const chips = PEOPLE.map(p => {
    const on = compare ? state.compare.includes(p.id) : state.single === p.id;
    // In compare mode, prevent dropping below 2 selected
    const lock = compare && on && state.compare.length <= 2;
    return `<button class="chip ${on ? 'on' : ''} ${lock ? 'disabled' : ''}"
              style="--c:${p.color}" data-id="${p.id}">
              <span class="dot"></span>${p.id}
            </button>`;
  }).join('');

  const hint = compare
    ? 'Tap names to compare 2–4 people side by side'
    : 'Pick one person for a detailed view';

  $controls.innerHTML = `
    ${toggle}
    <div class="people">${chips}</div>
    <div class="controls-hint">${hint}</div>`;

  $controls.querySelectorAll('.mode-btn').forEach(btn => {
    btn.onclick = () => setMode(btn.dataset.mode);
  });
  $controls.querySelectorAll('.chip').forEach(btn => {
    btn.onclick = () => togglePerson(btn.dataset.id);
  });
}

function setMode(m) {
  if (m === state.mode) return;
  state.mode = m;
  if (m === 'compare' && state.compare.length < 2) {
    // Sensible default when coming from single view: select everyone
    state.compare = ALL_IDS.slice();
  }
  if (m === 'single' && !state.single) state.single = state.compare[0] || ALL_IDS[0];
  update();
}

function togglePerson(id) {
  if (state.mode === 'single') {
    state.single = id;
  } else {
    const has = state.compare.includes(id);
    if (has) {
      if (state.compare.length <= 2) return;           // keep at least 2
      state.compare = state.compare.filter(x => x !== id);
    } else {
      // add while preserving the original order
      state.compare = ALL_IDS.filter(x => state.compare.includes(x) || x === id);
    }
  }
  update();
}

/* ── Stage area ───────────────────────────────────────────── */
function vizHolder(src, { light } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'viz-holder' + (light ? ' light' : '');
  wrap.innerHTML = `
    <div class="loader"><div class="spin"></div>Loading…</div>
    <iframe loading="lazy" src="${src}" title="visualization"></iframe>`;
  const loader = wrap.querySelector('.loader');
  const frame = wrap.querySelector('iframe');
  frame.addEventListener('load', () => loader.classList.add('hide'));
  // Fallback: hide the loader after a timeout
  setTimeout(() => loader.classList.add('hide'), 2500);
  return wrap;
}

function capBar(id, src) {
  const cap = document.createElement('div');
  cap.className = 'cap';
  cap.innerHTML = `
    <span class="cap-left"><span class="dot" style="--c:${colorOf(id)}"></span>${id}</span>
    <span class="cap-right">
      <a class="open-link" href="${src}" target="_blank" rel="noopener">Open original ↗</a>
    </span>`;
  return cap;
}

function renderArea() {
  const s = STAGES[state.stage];
  $area.innerHTML = '';
  // Replay the fade animation on re-render
  void $area.offsetWidth;
  $area.style.animation = 'none'; requestAnimationFrame(() => ($area.style.animation = ''));

  if (s.type === 'chord') return renderChord(s);
  if (state.mode === 'single') return renderSingle(s);
  return renderCompare(s);
}

/* Single view — person type */
function renderSingle(s) {
  const src = s.src(state.single);
  const frame = document.createElement('section');
  frame.className = 'frame single' + (s.fixed ? ' fixed' : '');
  frame.appendChild(capBar(state.single, src));
  frame.appendChild(vizHolder(src, { light: s.light }));
  $area.appendChild(frame);
}

/* Compare view — person type: grid of N iframes */
function renderCompare(s) {
  const ids = ALL_IDS.filter(id => state.compare.includes(id));
  $area.appendChild(legend(ids));

  const grid = document.createElement('div');
  grid.className = 'grid cols-' + ids.length + (s.fixed ? ' fixed' : '');
  grid.style.setProperty('--cols', Math.min(ids.length, 2));

  ids.forEach(id => {
    const src = s.src(id);
    const frame = document.createElement('section');
    frame.className = 'frame';
    frame.appendChild(capBar(id, src));
    frame.appendChild(vizHolder(src, { light: s.light }));
    grid.appendChild(frame);
  });
  $area.appendChild(grid);

  // Fixed-size canvases (viz-1) don't resize, so scale each to fit its cell —
  // the whole heatmap shows at once, no scrolling.
  if (s.fixed) {
    requestAnimationFrame(fitFixedCells);
    setTimeout(fitFixedCells, 250);          // re-fit after layout/font settles
  }
}

/* Scale fixed-size sketch iframes to fit their grid cell width */
function fitFixedCells() {
  const cv = (STAGES[state.stage] && STAGES[state.stage].canvas) || { w: 584, h: 769 };
  document.querySelectorAll('.grid.fixed .viz-holder').forEach(h => {
    const iframe = h.querySelector('iframe');
    if (!iframe || !h.clientWidth) return;
    const k = h.clientWidth / cv.w;
    iframe.style.width = cv.w + 'px';
    iframe.style.height = cv.h + 'px';
    iframe.style.transform = `scale(${k})`;
    h.style.height = Math.round(cv.h * k) + 'px';
  });
}
window.addEventListener('resize', fitFixedCells);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFixedCells);

/* Chord type — a single chord-compare screen handles 1–4 people */
function renderChord(s) {
  const ids = state.mode === 'compare'
    ? ALL_IDS.filter(id => state.compare.includes(id))
    : [state.single];
  const src = s.src(ids);

  const note = document.createElement('div');
  note.className = 'native-note';
  note.innerHTML = state.mode === 'compare'
    ? 'Compare four people’s chord diagrams on one shared axis. <b>Hover an emotion, tag, or ribbon</b> in any panel and every panel highlights together, with each <b>person’s share</b> shown along the bottom. (Click = lock, ESC = release)'
    : 'A ribbon diagram linking <b>emotion families (left)</b> with <b>music moods and genres (right)</b>. Hover for details, click to lock.';
  $area.appendChild(note);

  if (state.mode === 'compare') $area.appendChild(legend(ids));

  const frame = document.createElement('section');
  frame.className = 'frame single chord' + (state.mode === 'single' ? ' solo' : '');
  const cap = document.createElement('div');
  cap.className = 'cap';
  cap.innerHTML = `
    <span class="cap-left"><span class="dot"></span>${ids.join(' · ')}</span>
    <span class="cap-right"><a class="open-link" href="${src}" target="_blank" rel="noopener">Open original ↗</a></span>`;
  frame.appendChild(cap);
  frame.appendChild(vizHolder(src));      // chord is always dark
  $area.appendChild(frame);
}

function legend(ids) {
  const el = document.createElement('div');
  el.className = 'cmp-legend';
  el.innerHTML = ids.map(id =>
    `<span class="item"><span class="dot" style="background:${colorOf(id)}"></span>${id}</span>`
  ).join('');
  return el;
}

/* ── Unified update ───────────────────────────────────────── */
function update() {
  // Make sure the single person is never empty (used by the chord stage)
  if (!state.single) state.single = ALL_IDS[0];
  renderStepper();
  renderInfo();
  renderControls();
  renderArea();
  writeHash();
}

/* ── Keyboard: ←/→ change stage, 1–5 jump to a stage ──────── */
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'ArrowRight') { state.stage = (state.stage + 1) % STAGES.length; update(); }
  else if (e.key === 'ArrowLeft') { state.stage = (state.stage - 1 + STAGES.length) % STAGES.length; update(); }
  else if (/^[1-5]$/.test(e.key)) { state.stage = +e.key - 1; update(); }
});

// ── Boot ──────────────────────────────────────────────────────
readHash();
update();
