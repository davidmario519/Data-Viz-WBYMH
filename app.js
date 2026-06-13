/* ═══════════════════════════════════════════════════════════
   WBYMH — 통합 셸 로직
   단계 네비게이션 · 인물 선택 · 단일/비교 모드 · 해시 라우팅
   원본 시각화(reference/**)는 iframe으로 그대로 임베드한다.
   ═══════════════════════════════════════════════════════════ */

// ── 인물 (chord-compare 데이터의 users 순서를 따른다) ──────────
const PEOPLE = [
  { id: '윤기완', color: '#7d8df0' }, // periwinkle
  { id: '이승재', color: '#5ec9a7' }, // teal
  { id: '이승주', color: '#f2b95c' }, // amber
  { id: '정태연', color: '#e2635f' }, // coral
];
const ALL_IDS = PEOPLE.map(p => p.id);
const colorOf = id => (PEOPLE.find(p => p.id === id) || {}).color || '#7d8df0';

// ── 5단계 시각화 ──────────────────────────────────────────────
const STAGES = [
  {
    id: 'viz-1', no: '01',
    title: '감정 히트맵', en: 'Emotion Heatmap',
    desc: '2주간 시간대별로 남긴 감정과 그 강도를 한 칸씩 색으로 채운 기록. 하루하루의 결이 드러난다.',
    type: 'person', fixed: true, light: true,
    src: id => `reference/viz-1/${encodeURIComponent(id)}/index.html`,
  },
  {
    id: 'viz-2', no: '02',
    title: '장르 스트림', en: 'Top Tags · Streamgraph',
    desc: '날마다 어떤 장르를 얼마나 들었는지, 흐르는 강물처럼 쌓아 올린 청취의 흐름.',
    type: 'person',
    src: id => `reference/viz-2/${encodeURIComponent(id)}/index.html`,
  },
  {
    id: 'viz-3_1', no: '03',
    title: 'BPM × 감정 점수', en: 'Tempo × Mood',
    desc: '음악의 빠르기(BPM)와 그 시간대의 감정 점수를 교차한 히트맵. 어떤 템포에서 어떤 기분이었나.',
    type: 'person',
    src: id => `reference/viz-3_1/${encodeURIComponent(id)}/index.html`,
  },
  {
    id: 'viz-3_2', no: '04',
    title: '장르 × 감정 점수', en: 'Genre × Mood',
    desc: '장르 태그와 감정 점수를 교차한 히트맵. 특정 장르를 들을 때의 기분이 농도로 보인다.',
    type: 'person',
    src: id => `reference/viz-3_2/${encodeURIComponent(id)}/index.html`,
  },
  {
    id: 'viz-final', no: '05',
    title: '감정 × 음악 코드 다이어그램', en: 'Chord Diagram',
    desc: '감정 6계열과 음악 무드·장르를 잇는 리본. 같은 시간대에 겹친 감정과 음악의 연결을 종합한다.',
    type: 'chord',
    // chord-compare 는 ?users= 로 1~4인 패널을 모두 처리한다 (자체 연동 강조 + 비중 비교 바)
    src: ids => `reference/viz-final/chord-compare/index.html?users=${encodeURIComponent(ids.join(','))}`,
  },
];

// ── 상태 ──────────────────────────────────────────────────────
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

/* ── 해시 라우팅 ──────────────────────────────────────────────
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

/* ── 단계 스테퍼 ──────────────────────────────────────────── */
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

/* ── 단계 정보 ────────────────────────────────────────────── */
function renderInfo() {
  const s = STAGES[state.stage];
  $info.innerHTML = `
    <div class="si-no">STEP ${s.no} / 05</div>
    <h2>${s.title}</h2>
    <div class="si-en">${s.en}</div>
    <p class="si-desc">${s.desc}</p>`;
}

/* ── 컨트롤 (모드 토글 + 인물 칩) ─────────────────────────── */
function renderControls() {
  const compare = state.mode === 'compare';

  const toggle = `
    <div class="mode-toggle" role="tablist">
      <button class="mode-btn ${!compare ? 'active' : ''}" data-mode="single">단일 보기</button>
      <button class="mode-btn ${compare ? 'active' : ''}" data-mode="compare">비교 보기</button>
    </div>`;

  const chips = PEOPLE.map(p => {
    const on = compare ? state.compare.includes(p.id) : state.single === p.id;
    // 비교 모드에서 마지막 2명 미만으로 줄이지 못하도록 잠금
    const lock = compare && on && state.compare.length <= 2;
    return `<button class="chip ${on ? 'on' : ''} ${lock ? 'disabled' : ''}"
              style="--c:${p.color}" data-id="${p.id}">
              <span class="dot"></span>${p.id}
            </button>`;
  }).join('');

  const hint = compare
    ? '이름을 눌러 2~4명을 나란히 비교'
    : '한 사람을 선택해 자세히 보기';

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
    // 단일에서 넘어올 때 합리적 기본값: 현재 인물 + 전체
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
      if (state.compare.length <= 2) return;           // 최소 2명 유지
      state.compare = state.compare.filter(x => x !== id);
    } else {
      // 원래 순서를 유지하며 추가
      state.compare = ALL_IDS.filter(x => state.compare.includes(x) || x === id);
    }
  }
  update();
}

/* ── 시각화 영역 ──────────────────────────────────────────── */
function vizHolder(src, { light } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'viz-holder' + (light ? ' light' : '');
  wrap.innerHTML = `
    <div class="loader"><div class="spin"></div>불러오는 중…</div>
    <iframe loading="lazy" src="${src}" title="visualization"></iframe>`;
  const loader = wrap.querySelector('.loader');
  const frame = wrap.querySelector('iframe');
  frame.addEventListener('load', () => loader.classList.add('hide'));
  // 안전장치: 일정 시간 후 로더 숨김
  setTimeout(() => loader.classList.add('hide'), 2500);
  return wrap;
}

function capBar(id, src) {
  const cap = document.createElement('div');
  cap.className = 'cap';
  cap.innerHTML = `
    <span class="cap-left"><span class="dot" style="--c:${colorOf(id)}"></span>${id}</span>
    <span class="cap-right">
      <a class="open-link" href="${src}" target="_blank" rel="noopener">원본 열기 ↗</a>
    </span>`;
  return cap;
}

function renderArea() {
  const s = STAGES[state.stage];
  $area.innerHTML = '';
  // 리렌더 시 fade 재생
  void $area.offsetWidth;
  $area.style.animation = 'none'; requestAnimationFrame(() => ($area.style.animation = ''));

  if (s.type === 'chord') return renderChord(s);
  if (state.mode === 'single') return renderSingle(s);
  return renderCompare(s);
}

/* 단일 보기 — person 타입 */
function renderSingle(s) {
  const src = s.src(state.single);
  const frame = document.createElement('section');
  frame.className = 'frame single' + (s.fixed ? ' fixed' : '');
  frame.appendChild(capBar(state.single, src));
  frame.appendChild(vizHolder(src, { light: s.light }));
  $area.appendChild(frame);
}

/* 비교 보기 — person 타입: N개의 iframe 그리드 */
function renderCompare(s) {
  const ids = ALL_IDS.filter(id => state.compare.includes(id));
  $area.appendChild(legend(ids));

  const grid = document.createElement('div');
  grid.className = 'grid cols-' + ids.length;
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
}

/* chord 타입 — chord-compare 한 화면이 1~4인을 모두 처리 */
function renderChord(s) {
  const ids = state.mode === 'compare'
    ? ALL_IDS.filter(id => state.compare.includes(id))
    : [state.single];
  const src = s.src(ids);

  const note = document.createElement('div');
  note.className = 'native-note';
  note.innerHTML = state.mode === 'compare'
    ? '네 사람의 코드 다이어그램을 한 축에서 비교합니다. 한 패널의 <b>감정·태그·리본에 호버</b>하면 모든 패널이 함께 강조되고, 하단에 <b>사람별 비중</b>이 나란히 표시됩니다. (클릭 = 고정, ESC = 해제)'
    : '<b>감정 계열(왼쪽)</b>과 <b>음악 무드·장르(오른쪽)</b>를 잇는 리본 다이어그램입니다. 호버하면 상세, 클릭하면 고정됩니다.';
  $area.appendChild(note);

  if (state.mode === 'compare') $area.appendChild(legend(ids));

  const frame = document.createElement('section');
  frame.className = 'frame single';
  const cap = document.createElement('div');
  cap.className = 'cap';
  cap.innerHTML = `
    <span class="cap-left"><span class="dot"></span>${ids.join(' · ')}</span>
    <span class="cap-right"><a class="open-link" href="${src}" target="_blank" rel="noopener">원본 열기 ↗</a></span>`;
  frame.appendChild(cap);
  const holder = vizHolder(src);
  holder.style.cssText = '';                 // chord는 항상 다크
  frame.appendChild(holder);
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

/* ── 통합 업데이트 ────────────────────────────────────────── */
function update() {
  // chord 단계에서 단일 인물이 비어있지 않도록 보정
  if (!state.single) state.single = ALL_IDS[0];
  renderStepper();
  renderInfo();
  renderControls();
  renderArea();
  writeHash();
}

/* ── 키보드: ←/→ 단계 이동, 1~5 단계 점프 ─────────────────── */
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'ArrowRight') { state.stage = (state.stage + 1) % STAGES.length; update(); }
  else if (e.key === 'ArrowLeft') { state.stage = (state.stage - 1 + STAGES.length) % STAGES.length; update(); }
  else if (/^[1-5]$/.test(e.key)) { state.stage = +e.key - 1; update(); }
});

// ── 시작 ──────────────────────────────────────────────────────
readHash();
update();
