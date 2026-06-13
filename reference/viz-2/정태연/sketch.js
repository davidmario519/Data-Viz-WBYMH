// ─────────────────────────────────────────────────
//  TOP TAGS  —  Stream Chart  (p5.js)
//  사용법: index.html 에서 p5.js 와 함께 로드하거나
//          p5.js 에디터 (editor.p5js.org) 에 붙여넣기
// ─────────────────────────────────────────────────

// ── DATA ─────────────────────────────────────────
const raw = [
  { d: "2026-05-15", korean: 4, rnb: 3, hiphop: 5, rap: 0, kpop: 0, pop: 2, soul: 1 },
  { d: "2026-05-16", korean: 3, rnb: 2, hiphop: 3, rap: 0, kpop: 1, pop: 1, soul: 0 },
  { d: "2026-05-17", korean: 0, rnb: 0, hiphop: 3, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-18", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-19", korean: 0, rnb: 0, hiphop: 1, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-20", korean: 0, rnb: 0, hiphop: 11, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-21", korean: 1, rnb: 1, hiphop: 2, rap: 0, kpop: 2, pop: 1, soul: 0 },
  { d: "2026-05-22", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-23", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-24", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-25", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 2, soul: 0 },
  { d: "2026-05-26", korean: 1, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-27", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-28", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-29", korean: 0, rnb: 1, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-05-30", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 1, soul: 0 },
  { d: "2026-05-31", korean: 0, rnb: 0, hiphop: 1, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-06-01", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-06-02", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 1, soul: 0 },
  { d: "2026-06-03", korean: 0, rnb: 0, hiphop: 0, rap: 0, kpop: 0, pop: 0, soul: 0 },
  { d: "2026-06-04", korean: 2, rnb: 0, hiphop: 6, rap: 0, kpop: 1, pop: 5, soul: 0 },
];

// 스택 순서: 아래→위 (silhouette 기준 큰 게 중앙)
const KEYS = ["kpop", "rap", "soul", "pop", "rnb", "hiphop", "korean"];

const COL = {
  korean: "#c084fc",
  hiphop: "#2dd4bf",
  rnb:    "#38bdf8",
  kpop:   "#6d28d9",
  rap:    "#1d4ed8",
  pop:    "#60a5fa",
  soul:   "#34d399",
};

const LBL = {
  korean: "korean",
  hiphop: "hip-hop",
  rnb:    "rnb",
  kpop:   "k-pop",
  rap:    "rap",
  pop:    "pop",
  soul:   "soul",
};

const SONGS = {
  hiphop: [
    { ts: "2026-05-15", track: "Beauty And The Beast", artist: "Ye" },
    { ts: "2026-05-15", track: "?!.",                  artist: "재지팩트" },
    { ts: "2026-05-20", track: "악몽",                 artist: "ASH ISLAND" },
    { ts: "2026-05-21", track: "Buriburi",             artist: "Balming Tiger" },
    { ts: "2026-06-04", track: "Always Awake",         artist: "빈지노" },
  ],
  korean: [
    { ts: "2026-05-15", track: "산책",         artist: "GongGongGoo009" },
    { ts: "2026-05-21", track: "멸종위기사랑", artist: "이찬혁" },
    { ts: "2026-06-04", track: "I Dream",      artist: "감일동 솜사탕" },
  ],
  pop: [
    { ts: "2026-05-15", track: "Man I Need", artist: "Olivia Dean" },
    { ts: "2026-05-16", track: "宿命",        artist: "Official HIGE DANdism" },
    { ts: "2026-06-04", track: "Dance Hall", artist: "Mrs. GREEN APPLE" },
  ],
  rnb: [
    { ts: "2026-05-15", track: "사랑은 커져", artist: "거니" },
    { ts: "2026-05-21", track: "ALL I WANT",  artist: "존박" },
  ],
  kpop: [
    { ts: "2026-05-21", track: "항해",     artist: "NCT DREAM" },
    { ts: "2026-05-21", track: "How Sweet", artist: "뉴진스" },
    { ts: "2026-06-04", track: "MOVIE",    artist: "태양" },
  ],
  soul: [{ ts: "2026-05-15", track: "Rain", artist: "Sunday Service Choir" }],
  rap:  [],
};

// ── GLOBALS ───────────────────────────────────────
const PL = 60, PR = 80, PT = 60, PB = 60; // padding

let stacked   = [];  // [{key, band:[{y0,y1}]}]
let yLo, yHi;
let timestamps = [];

let hovKey  = null;
let hovSong = null;

// ── SETUP ─────────────────────────────────────────
function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("monospace");

  // timestamp 파싱
  timestamps = raw.map((r) => new Date(r.d).getTime());

  // 곡 timestamp 파싱
  Object.values(SONGS).forEach((arr) =>
    arr.forEach((s) => { s.ts = new Date(s.ts).getTime(); })
  );

  computeStack();
  noLoop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  redraw();
}

// ── DRAW ──────────────────────────────────────────
function draw() {
  background(0);
  drawTitle();
  drawAllStreams();
  drawAllLabels();
  drawAxisLabels();
  if (hovKey) drawTooltip();
}

// ── MOUSE ─────────────────────────────────────────
function mouseMoved() {
  updateHover();
  redraw();
}

function mouseExited() {
  hovKey  = null;
  hovSong = null;
  redraw();
}

// ── STACK 계산 ────────────────────────────────────
function computeStack() {
  // 가우시안 스무딩
  const sm = {};
  KEYS.forEach((k) => {
    sm[k] = gaussSmooth(raw.map((r) => r[k] || 0), 1.8);
  });

  const n      = raw.length;
  const totals = raw.map((_, i) => KEYS.reduce((s, k) => s + sm[k][i], 0));
  const base   = totals.map((t) => -t / 2); // silhouette: 중앙 정렬
  const cum    = new Array(n).fill(0);

  stacked = KEYS.map((k) => {
    const band = raw.map((_, i) => ({
      y0: base[i] + cum[i],
      y1: base[i] + cum[i] + sm[k][i],
    }));
    raw.forEach((_, i) => { cum[i] += sm[k][i]; });
    return { key: k, band };
  });

  yLo = Math.min(...stacked.flatMap((s) => s.band.map((b) => b.y0)));
  yHi = Math.max(...stacked.flatMap((s) => s.band.map((b) => b.y1)));
}

// ── 좌표 변환 ─────────────────────────────────────
function xP(i) {
  return map(timestamps[i], timestamps[0], timestamps[timestamps.length - 1], PL, width - PR);
}

function yP(v) {
  return map(v, yLo, yHi, height - PB, PT);
}

// ── 그리기 ────────────────────────────────────────
function drawTitle() {
  fill(255);
  noStroke();
  textSize(13);
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  text("TOP TAGS", PL, 22);
  stroke(35);
  strokeWeight(1);
  line(PL, 42, width - PR, 42);
}

function drawAllStreams() {
  const dim = hovKey !== null;
  stacked.forEach(({ key, band }) => {
    drawStream(key, band, dim && key !== hovKey);
  });
}

function drawStream(key, band, dim) {
  const c     = hexToRgb(COL[key]);
  const alpha = dim ? 18 : 210;
  const n     = raw.length;

  // Catmull-Rom 스플라인 포인트 계산
  const topPts = band.map((_, i) => ({ x: xP(i), y: yP(band[i].y1) }));
  const botPts = band.map((_, i) => ({ x: xP(i), y: yP(band[i].y0) }));
  const top    = catmullRom(topPts, 14);
  const bot    = catmullRom(botPts, 14).reverse();

  // 채운 면
  fill(c.r, c.g, c.b, alpha);
  noStroke();
  beginShape();
  top.forEach((pt) => vertex(pt.x, pt.y));
  bot.forEach((pt) => vertex(pt.x, pt.y));
  endShape(CLOSE);

  // 위쪽 경계선
  if (!dim) {
    noFill();
    stroke(c.r, c.g, c.b, 140);
    strokeWeight(0.8);
    beginShape();
    top.forEach((pt) => vertex(pt.x, pt.y));
    endShape();
  }
}

function drawAllLabels() {
  const dim = hovKey !== null;
  stacked.forEach(({ key, band }) => {
    if (dim && key !== hovKey) return;
    drawLabel(key, band, 3,              "left");
    drawLabel(key, band, raw.length - 1, "right");
  });
}

function drawLabel(key, band, idx, align) {
  const screenY0 = yP(band[idx].y0);
  const screenY1 = yP(band[idx].y1);
  const bandH    = screenY0 - screenY1; // 화면 좌표 (위가 작음)
  if (bandH < 14) return;

  const cx = xP(idx) + (align === "left" ? 10 : -10);
  const cy = (screenY0 + screenY1) / 2;

  fill(255, 255, 255, 220);
  noStroke();
  textSize(12);
  textStyle(BOLD);
  textAlign(align === "left" ? LEFT : RIGHT, CENTER);
  text(LBL[key], cx, cy);
}

function drawAxisLabels() {
  const ticks = [
    { d: "2026-05-21", label: "21 May" },
    { d: "2026-05-28", label: "28 May" },
    { d: "2026-06-04", label: "4 Jun"  },
  ];
  fill(70);
  noStroke();
  textSize(11);
  textStyle(NORMAL);
  ticks.forEach((t) => {
    const ts = new Date(t.d).getTime();
    const x  = map(ts, timestamps[0], timestamps[timestamps.length - 1], PL, width - PR);
    textAlign(CENTER, TOP);
    text(t.label, x, height - PB + 8);
  });
}

function drawTooltip() {
  if (!hovKey || !hovSong) return;
  const c   = hexToRgb(COL[hovKey]);
  const pad = 12, lh = 18;

  textSize(9);
  const gw = textWidth(LBL[hovKey].toUpperCase());
  textSize(14);
  const tw = textWidth(hovSong.track);
  textSize(11);
  const aw = textWidth(hovSong.artist);

  const bw = max(gw, tw, aw) + pad * 2.5;
  const bh = pad + 9 + lh + 15 + pad;

  let tx = mouseX + 18;
  let ty = mouseY - bh - 10;
  if (tx + bw > width  - 8) tx = mouseX - bw - 18;
  if (ty       < 8)          ty = mouseY + 14;

  // 배경
  fill(10, 10, 10, 240);
  stroke(45);
  strokeWeight(1);
  rect(tx, ty, bw, bh, 6);
  noStroke();

  // 장르 레이블 (색상)
  fill(c.r, c.g, c.b);
  textSize(9);
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  text(LBL[hovKey].toUpperCase(), tx + pad, ty + pad);

  // 트랙명
  fill(255);
  textSize(14);
  textStyle(NORMAL);
  text(hovSong.track, tx + pad, ty + pad + 12);

  // 아티스트
  fill(100);
  textSize(11);
  text(hovSong.artist, tx + pad, ty + pad + 12 + lh);
}

// ── HOVER 업데이트 ────────────────────────────────
function updateHover() {
  hovKey  = null;
  hovSong = null;

  for (let i = stacked.length - 1; i >= 0; i--) {
    const { key, band } = stacked[i];
    const at = interpolateBandAtX(band, mouseX);
    if (!at) continue;

    const lo = min(at.sy0, at.sy1);
    const hi = max(at.sy0, at.sy1);
    if (mouseY >= lo && mouseY <= hi) {
      hovKey  = key;
      const frac = (mouseX - xP(0)) / (xP(raw.length - 1) - xP(0));
      const ts   = timestamps[0] + frac * (timestamps[timestamps.length - 1] - timestamps[0]);
      hovSong    = findSong(key, ts);
      break;
    }
  }
}

function interpolateBandAtX(band, mx) {
  const x0 = xP(0), xn = xP(raw.length - 1);
  if (mx < x0 || mx > xn) return null;
  const frac = ((mx - x0) / (xn - x0)) * (raw.length - 1);
  const i    = floor(frac);
  const t    = frac - i;
  const j    = min(i + 1, raw.length - 1);
  return {
    sy0: yP(band[i].y0 + (band[j].y0 - band[i].y0) * t),
    sy1: yP(band[i].y1 + (band[j].y1 - band[i].y1) * t),
  };
}

function findSong(key, ts) {
  const list = SONGS[key];
  if (!list || !list.length) return null;
  return list.reduce((b, s) => (abs(s.ts - ts) < abs(b.ts - ts) ? s : b));
}

// ── 수학 유틸 ─────────────────────────────────────

// 가우시안 스무딩
function gaussSmooth(arr, sigma) {
  return arr.map((_, i) => {
    let s = 0, w = 0;
    arr.forEach((v, j) => {
      const g = exp(-0.5 * ((i - j) / sigma) ** 2);
      s += v * g;
      w += g;
    });
    return s / w;
  });
}

// Catmull-Rom 스플라인 보간
function catmullRom(pts, steps = 12) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[min(pts.length - 1, i + 2)];
    for (let j = 0; j < steps; j++) {
      const t  = j / steps;
      const t2 = t * t;
      const t3 = t * t * t;
      out.push({
        x: 0.5 * (2*p1.x + (-p0.x+p2.x)*t + (2*p0.x-5*p1.x+4*p2.x-p3.x)*t2 + (-p0.x+3*p1.x-3*p2.x+p3.x)*t3),
        y: 0.5 * (2*p1.y + (-p0.y+p2.y)*t + (2*p0.y-5*p1.y+4*p2.y-p3.y)*t2 + (-p0.y+3*p1.y-3*p2.y+p3.y)*t3),
      });
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// hex → {r, g, b}
function hexToRgb(hex) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}