// ─────────────────────────────────────────────────────────────
//  TOP TAGS  —  이승주  (p5.js)
//  p5.js 에디터 (editor.p5js.org) 에 붙여넣기 or
//  index.html + p5.min.js 와 함께 로컬 실행
// ─────────────────────────────────────────────────────────────

// ── DATA ─────────────────────────────────────────────────────
// 태그 분류: rock (Faces, Smashing Pumpkins, Eagles, GN'R…)
//            indie (The Strokes, The Smiths, The Cure)
//            electronic (Daft Punk, Endor, Sam Gellaitry, VGM)
//            blues (Slash/Johnson, Clapton, Hendrix, Black Crowes)
//            hiphop (Megan, Central Cee, Kanye, 호미들)
//            pop (John Mayer, Avril, Bieber, J-pop)

const raw = [
  { d:"2026-05-18", rock:0,  indie:0,  electronic:8,  blues:0, hiphop:0, pop:0 },
  { d:"2026-05-19", rock:8,  indie:2,  electronic:1,  blues:0, hiphop:1, pop:1 },
  { d:"2026-05-20", rock:0,  indie:0,  electronic:0,  blues:0, hiphop:1, pop:0 },
  { d:"2026-05-21", rock:1,  indie:0,  electronic:6,  blues:0, hiphop:0, pop:0 },
  { d:"2026-05-22", rock:9,  indie:0,  electronic:3,  blues:0, hiphop:1, pop:0 },
  { d:"2026-05-23", rock:6,  indie:1,  electronic:1,  blues:1, hiphop:0, pop:2 },
  { d:"2026-05-24", rock:30, indie:0,  electronic:1,  blues:4, hiphop:0, pop:1 },
  { d:"2026-05-25", rock:2,  indie:4,  electronic:0,  blues:0, hiphop:2, pop:0 },
  { d:"2026-05-26", rock:0,  indie:0,  electronic:0,  blues:0, hiphop:0, pop:0 },
  { d:"2026-05-27", rock:15, indie:0,  electronic:0,  blues:0, hiphop:0, pop:0 },
  { d:"2026-05-28", rock:0,  indie:0,  electronic:0,  blues:0, hiphop:0, pop:0 },
  { d:"2026-05-29", rock:0,  indie:0,  electronic:0,  blues:0, hiphop:0, pop:0 },
  { d:"2026-05-30", rock:3,  indie:0,  electronic:0,  blues:0, hiphop:0, pop:0 },
  { d:"2026-05-31", rock:20, indie:14, electronic:0,  blues:0, hiphop:0, pop:0 },
  { d:"2026-06-01", rock:18, indie:0,  electronic:0,  blues:2, hiphop:0, pop:0 },
  { d:"2026-06-02", rock:6,  indie:0,  electronic:0,  blues:0, hiphop:0, pop:0 },
  { d:"2026-06-03", rock:9,  indie:0,  electronic:0,  blues:0, hiphop:0, pop:0 },
  { d:"2026-06-04", rock:5,  indie:0,  electronic:0,  blues:1, hiphop:0, pop:0 },
  { d:"2026-06-05", rock:0,  indie:3,  electronic:0,  blues:0, hiphop:0, pop:1 },
];

// 스택 순서: 아래→위 (silhouette 기준, rock이 중앙)
const KEYS = ["hiphop", "pop", "blues", "electronic", "indie", "rock"];

const COL = {
  rock:       "#fb923c",
  indie:      "#38bdf8",
  electronic: "#a78bfa",
  blues:      "#60a5fa",
  hiphop:     "#f472b6",
  pop:        "#4ade80",
};

const LBL = {
  rock:       "rock",
  indie:      "indie",
  electronic: "electronic",
  blues:      "blues",
  hiphop:     "hip-hop",
  pop:        "pop",
};

const SONGS = {
  rock: [
    { ts:"2026-05-19", track:"More Than a Feeling",       artist:"Boston" },
    { ts:"2026-05-22", track:"1979",                       artist:"The Smashing Pumpkins" },
    { ts:"2026-05-24", track:"Stay with Me",               artist:"Faces" },
    { ts:"2026-05-24", track:"Hotel California",           artist:"Eagles" },
    { ts:"2026-05-27", track:"Stay with Me",               artist:"Faces" },
    { ts:"2026-05-31", track:"Stay with Me",               artist:"Faces" },
    { ts:"2026-06-01", track:"Ooh La La",                  artist:"Faces" },
    { ts:"2026-06-03", track:"You Could Be Mine",          artist:"Guns N' Roses" },
    { ts:"2026-06-04", track:"Starman",                    artist:"David Bowie" },
  ],
  indie: [
    { ts:"2026-05-19", track:"This Charming Man",          artist:"The Smiths" },
    { ts:"2026-05-23", track:"Just Like Heaven",           artist:"The Cure" },
    { ts:"2026-05-25", track:"You Only Live Once",         artist:"The Strokes" },
    { ts:"2026-05-31", track:"You Only Live Once",         artist:"The Strokes" },
    { ts:"2026-06-05", track:"You Only Live Once",         artist:"The Strokes" },
  ],
  electronic: [
    { ts:"2026-05-18", track:"Pump It Up",                 artist:"Endor" },
    { ts:"2026-05-19", track:"Digital Love",               artist:"Daft Punk" },
    { ts:"2026-05-21", track:"Touch",                      artist:"Daft Punk" },
    { ts:"2026-05-22", track:"Touch",                      artist:"Daft Punk" },
    { ts:"2026-05-24", track:"long distance",              artist:"Sam Gellaitry" },
  ],
  blues: [
    { ts:"2026-05-23", track:"No Room For Blue",           artist:"Marcus King" },
    { ts:"2026-05-24", track:"Hound Dog (BBC Sessions)",   artist:"The Jimi Hendrix Experience" },
    { ts:"2026-05-24", track:"Hound Dog",                  artist:"Eric Clapton" },
    { ts:"2026-06-01", track:"Killing Floor",              artist:"Slash & Brian Johnson" },
    { ts:"2026-06-04", track:"Killing Floor",              artist:"Slash & Brian Johnson" },
  ],
  hiphop: [
    { ts:"2026-05-19", track:"HISS",                       artist:"Megan Thee Stallion" },
    { ts:"2026-05-20", track:"노세노세",                   artist:"호미들" },
    { ts:"2026-05-22", track:"Champion",                   artist:"Kanye West" },
    { ts:"2026-05-25", track:"GBP",                        artist:"Central Cee & 21 Savage" },
  ],
  pop: [
    { ts:"2026-05-19", track:"Slow Dancing in a Burning Room", artist:"John Mayer" },
    { ts:"2026-05-23", track:"What the Hell",              artist:"Avril Lavigne" },
    { ts:"2026-05-24", track:"DAISIES",                    artist:"Justin Bieber" },
    { ts:"2026-06-05", track:"Niji",                       artist:"스다 마사키" },
  ],
};

// ── GLOBALS ───────────────────────────────────────────────────
const PL = 60, PR = 90, PT = 60, PB = 60;

let stacked    = [];
let yLo, yHi;
let timestamps = [];

let hovKey  = null;
let hovSong = null;

// ── SETUP ─────────────────────────────────────────────────────
function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("monospace");

  timestamps = raw.map(r => new Date(r.d).getTime());
  Object.values(SONGS).forEach(arr =>
    arr.forEach(s => { s.ts = new Date(s.ts).getTime(); })
  );

  computeStack();
  noLoop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  redraw();
}

// ── DRAW ──────────────────────────────────────────────────────
function draw() {
  background(0);
  drawTitle();
  drawAllStreams();
  drawAllLabels();
  drawAxisLabels();
  if (hovKey) drawTooltip();
}

// ── MOUSE ─────────────────────────────────────────────────────
function mouseMoved() {
  updateHover();
  redraw();
}

function mouseExited() {
  hovKey = null; hovSong = null;
  redraw();
}

// ── STACK 계산 ────────────────────────────────────────────────
function computeStack() {
  const sm = {};
  KEYS.forEach(k => { sm[k] = gaussSmooth(raw.map(r => r[k] || 0), 1.8); });

  const n      = raw.length;
  const totals = raw.map((_, i) => KEYS.reduce((s, k) => s + sm[k][i], 0));
  const base   = totals.map(t => -t / 2);
  const cum    = new Array(n).fill(0);

  stacked = KEYS.map(k => {
    const band = raw.map((_, i) => ({
      y0: base[i] + cum[i],
      y1: base[i] + cum[i] + sm[k][i],
    }));
    raw.forEach((_, i) => { cum[i] += sm[k][i]; });
    return { key: k, band };
  });

  yLo = Math.min(...stacked.flatMap(s => s.band.map(b => b.y0)));
  yHi = Math.max(...stacked.flatMap(s => s.band.map(b => b.y1)));
}

// ── 좌표 변환 ─────────────────────────────────────────────────
function xP(i) {
  return map(timestamps[i], timestamps[0], timestamps[timestamps.length - 1], PL, width - PR);
}

function yP(v) {
  return map(v, yLo, yHi, height - PB, PT);
}

// ── 그리기 ────────────────────────────────────────────────────
function drawTitle() {
  fill(255); noStroke();
  textSize(13); textStyle(BOLD);
  textAlign(LEFT, TOP);
  text("TOP TAGS", PL, 22);
  stroke(35); strokeWeight(1);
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
  const alpha = dim ? 15 : 205;

  const topPts = band.map((_, i) => ({ x: xP(i), y: yP(band[i].y1) }));
  const botPts = band.map((_, i) => ({ x: xP(i), y: yP(band[i].y0) }));
  const top    = catmullRom(topPts, 14);
  const bot    = catmullRom(botPts, 14).reverse();

  fill(c.r, c.g, c.b, alpha);
  noStroke();
  beginShape();
  top.forEach(pt => vertex(pt.x, pt.y));
  bot.forEach(pt => vertex(pt.x, pt.y));
  endShape(CLOSE);

  if (!dim) {
    noFill();
    stroke(c.r, c.g, c.b, 130);
    strokeWeight(0.8);
    beginShape();
    top.forEach(pt => vertex(pt.x, pt.y));
    endShape();
  }
}

function drawAllLabels() {
  const dim = hovKey !== null;
  stacked.forEach(({ key, band }) => {
    if (dim && key !== hovKey) return;
    drawLabel(key, band, 1,              "left");
    drawLabel(key, band, raw.length - 1, "right");
  });
}

function drawLabel(key, band, idx, align) {
  const sy0   = yP(band[idx].y0);
  const sy1   = yP(band[idx].y1);
  const bandH = sy0 - sy1;
  if (bandH < 14) return;

  const cx = xP(idx) + (align === "left" ? 10 : -10);
  const cy = (sy0 + sy1) / 2;

  fill(255, 255, 255, 215);
  noStroke();
  textSize(12); textStyle(BOLD);
  textAlign(align === "left" ? LEFT : RIGHT, CENTER);
  text(LBL[key], cx, cy);
}

function drawAxisLabels() {
  const ticks = [
    { d:"2026-05-18", label:"18 May" },
    { d:"2026-05-24", label:"24 May" },
    { d:"2026-05-31", label:"31 May" },
    { d:"2026-06-05", label:"5 Jun"  },
  ];
  fill(70); noStroke();
  textSize(11); textStyle(NORMAL);
  ticks.forEach(t => {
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

  textSize(9);  const gw = textWidth(LBL[hovKey].toUpperCase());
  textSize(14); const tw = textWidth(hovSong.track);
  textSize(11); const aw = textWidth(hovSong.artist);

  const bw = max(gw, tw, aw) + pad * 2.5;
  const bh = pad + 9 + lh + 15 + pad;

  let tx = mouseX + 18;
  let ty = mouseY - bh - 10;
  if (tx + bw > width  - 8) tx = mouseX - bw - 18;
  if (ty       < 8)          ty = mouseY + 14;

  fill(10, 10, 10, 240); stroke(45); strokeWeight(1);
  rect(tx, ty, bw, bh, 6);
  noStroke();

  fill(c.r, c.g, c.b);
  textSize(9); textStyle(BOLD); textAlign(LEFT, TOP);
  text(LBL[hovKey].toUpperCase(), tx + pad, ty + pad);

  fill(255); textSize(14); textStyle(NORMAL);
  text(hovSong.track, tx + pad, ty + pad + 12);

  fill(100); textSize(11);
  text(hovSong.artist, tx + pad, ty + pad + 12 + lh);
}

// ── HOVER ─────────────────────────────────────────────────────
function updateHover() {
  hovKey = null; hovSong = null;

  for (let i = stacked.length - 1; i >= 0; i--) {
    const { key, band } = stacked[i];
    const at = interpolateAt(band, mouseX);
    if (!at) continue;

    const lo = min(at.sy0, at.sy1);
    const hi = max(at.sy0, at.sy1);

    if (mouseY >= lo && mouseY <= hi) {
      hovKey = key;
      const frac = (mouseX - xP(0)) / (xP(raw.length - 1) - xP(0));
      const ts   = timestamps[0] + frac * (timestamps[timestamps.length - 1] - timestamps[0]);
      hovSong = findSong(key, ts);
      break;
    }
  }
}

function interpolateAt(band, mx) {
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

// ── 수학 유틸 ─────────────────────────────────────────────────
function gaussSmooth(arr, sigma) {
  return arr.map((_, i) => {
    let s = 0, w = 0;
    arr.forEach((v, j) => {
      const g = exp(-0.5 * ((i - j) / sigma) ** 2);
      s += v * g; w += g;
    });
    return s / w;
  });
}

function catmullRom(pts, steps = 14) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[min(pts.length - 1, i + 2)];
    for (let j = 0; j < steps; j++) {
      const t  = j / steps, t2 = t * t, t3 = t * t * t;
      out.push({
        x: 0.5*(2*p1.x+(-p0.x+p2.x)*t+(2*p0.x-5*p1.x+4*p2.x-p3.x)*t2+(-p0.x+3*p1.x-3*p2.x+p3.x)*t3),
        y: 0.5*(2*p1.y+(-p0.y+p2.y)*t+(2*p0.y-5*p1.y+4*p2.y-p3.y)*t2+(-p0.y+3*p1.y-3*p2.y+p3.y)*t3),
      });
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function hexToRgb(hex) {
  return {
    r: parseInt(hex.slice(1,3),16),
    g: parseInt(hex.slice(3,5),16),
    b: parseInt(hex.slice(5,7),16),
  };
}