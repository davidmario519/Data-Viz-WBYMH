// ─────────────────────────────────────────────────────────────
//  TOP TAGS  —  이승재  (p5.js)
//  p5.js 에디터 (editor.p5js.org) 에 붙여넣기 or
//  index.html + p5.min.js 와 함께 로컬 실행
// ─────────────────────────────────────────────────────────────

// ── 장르 분류 ─────────────────────────────────────────────────
//  hiphop   : Wu-Tang, Dr. Dre, Biggie, NWA, Kendrick, 2Pac, Eminem …
//  kpop     : 조유리, 아이유, 백예린(k-indie 포함)
//  khiphop  : 리쌍, MC Sniper, YB
//  krock    : 윤도현, 들국화, 신중현, 조용필 …
//  rock     : The Black Angels, AC/DC, Thin Lizzy
//  rnb      : The Weeknd, Edwin Starr
//  classical: Yo-Yo Ma, Chopin/임윤찬, 다니엘 펨버턴, 피에로 피치오니 …
//  pop      : Modern Talking, Wham!, Johnny Nash, Faye Wong

// ── DATA ─────────────────────────────────────────────────────
const raw = [
  { d:"2026-05-14", hiphop:1,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-05-15", hiphop:4,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-05-16", hiphop:0,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-05-17", hiphop:0,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-05-18", hiphop:1,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:3, pop:0 },
  { d:"2026-05-19", hiphop:7,  kpop:1,  khiphop:2,  krock:0,  rock:0, rnb:1, classical:0, pop:3 },
  { d:"2026-05-20", hiphop:16, kpop:20, khiphop:7,  krock:3,  rock:4, rnb:2, classical:0, pop:2 },
  { d:"2026-05-21", hiphop:2,  kpop:11, khiphop:4,  krock:0,  rock:0, rnb:7, classical:0, pop:3 },
  { d:"2026-05-22", hiphop:5,  kpop:3,  khiphop:1,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-05-23", hiphop:0,  kpop:6,  khiphop:4,  krock:10, rock:0, rnb:0, classical:0, pop:1 },
  { d:"2026-05-24", hiphop:0,  kpop:1,  khiphop:3,  krock:8,  rock:0, rnb:1, classical:0, pop:2 },
  { d:"2026-05-25", hiphop:0,  kpop:3,  khiphop:13, krock:16, rock:0, rnb:0, classical:0, pop:9 },
  { d:"2026-05-26", hiphop:0,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-05-27", hiphop:3,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:9, pop:0 },
  { d:"2026-05-28", hiphop:6,  kpop:0,  khiphop:0,  krock:0,  rock:6, rnb:0, classical:2, pop:0 },
  { d:"2026-05-29", hiphop:0,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:1, pop:0 },
  { d:"2026-05-30", hiphop:0,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-05-31", hiphop:0,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-06-01", hiphop:7,  kpop:0,  khiphop:0,  krock:0,  rock:5, rnb:0, classical:0, pop:0 },
  { d:"2026-06-02", hiphop:0,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-06-03", hiphop:0,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:0, classical:0, pop:0 },
  { d:"2026-06-04", hiphop:2,  kpop:0,  khiphop:0,  krock:0,  rock:1, rnb:0, classical:0, pop:0 },
  { d:"2026-06-05", hiphop:3,  kpop:0,  khiphop:0,  krock:0,  rock:0, rnb:6, classical:0, pop:0 },
];

// 스택 순서: 아래→위 (silhouette 중앙 정렬)
const KEYS = ["classical", "rock", "pop", "rnb", "krock", "khiphop", "kpop", "hiphop"];

const COL = {
  hiphop:   "#facc15",  // gold
  kpop:     "#f472b6",  // pink
  khiphop:  "#a78bfa",  // violet
  krock:    "#4ade80",  // green
  rock:     "#fb923c",  // orange
  rnb:      "#38bdf8",  // sky
  classical:"#e2e8f0",  // white/light
  pop:      "#f87171",  // rose
};

const LBL = {
  hiphop:   "hip-hop",
  kpop:     "k-pop",
  khiphop:  "k-hip-hop",
  krock:    "k-rock",
  rock:     "rock",
  rnb:      "r&b",
  classical:"classical",
  pop:      "pop",
};

const SONGS = {
  hiphop: [
    { ts:"2026-05-14", track:"It's a Shame (Mt. Airy Groove)", artist:"Grandmaster Flash" },
    { ts:"2026-05-15", track:"Triumph",                        artist:"Wu-Tang Clan" },
    { ts:"2026-05-20", track:"Nuthin' But a G Thang",          artist:"Dr. Dre & Snoop Dogg" },
    { ts:"2026-05-20", track:"Straight Outta Compton",         artist:"N.W.A." },
    { ts:"2026-05-27", track:"The Recipe",                     artist:"Kendrick Lamar" },
    { ts:"2026-05-28", track:"Hypnotize",                      artist:"The Notorious B.I.G." },
    { ts:"2026-06-01", track:"Gimme the Loot",                 artist:"The Notorious B.I.G." },
  ],
  kpop: [
    { ts:"2026-05-19", track:"Rolla Skates",                   artist:"조유리" },
    { ts:"2026-05-20", track:"GLASSY",                         artist:"조유리" },
    { ts:"2026-05-20", track:"에잇",                           artist:"아이유" },
    { ts:"2026-05-20", track:"Blue",                           artist:"백예린" },
    { ts:"2026-05-21", track:"Blinding Lights",                artist:"The Weeknd" },
    { ts:"2026-05-22", track:"이제 안녕!",                     artist:"조유리" },
    { ts:"2026-05-25", track:"미인",                           artist:"신중현" },
  ],
  khiphop: [
    { ts:"2026-05-19", track:"내가 웃는게 아니야",             artist:"리쌍" },
    { ts:"2026-05-19", track:"민초의 난",                      artist:"MC Sniper" },
    { ts:"2026-05-20", track:"박하사탕",                       artist:"YB" },
    { ts:"2026-05-21", track:"민초의 난",                      artist:"MC Sniper" },
    { ts:"2026-05-25", track:"20 Years",                       artist:"YB" },
    { ts:"2026-05-25", track:"Raining Blossom",                artist:"YB" },
  ],
  krock: [
    { ts:"2026-05-20", track:"가을 우체국 앞에서",             artist:"윤도현" },
    { ts:"2026-05-23", track:"그것만이 내 세상",               artist:"들국화" },
    { ts:"2026-05-23", track:"제주도의 푸른밤",                artist:"들국화" },
    { ts:"2026-05-24", track:"고추잠자리",                     artist:"조용필" },
    { ts:"2026-05-25", track:"미인",                           artist:"신중현" },
    { ts:"2026-05-25", track:"비상",                           artist:"윤도현" },
  ],
  rock: [
    { ts:"2026-05-20", track:"Black Grease",                   artist:"The Black Angels" },
    { ts:"2026-05-20", track:"The Prodigal Sun",               artist:"The Black Angels" },
    { ts:"2026-05-28", track:"Thunderstruck",                  artist:"AC/DC" },
    { ts:"2026-05-28", track:"Hells Bells",                    artist:"AC/DC" },
    { ts:"2026-06-01", track:"Young Men Dead",                 artist:"The Black Angels" },
  ],
  rnb: [
    { ts:"2026-05-19", track:"Starboy",                        artist:"The Weeknd" },
    { ts:"2026-05-21", track:"Die for You",                    artist:"The Weeknd" },
    { ts:"2026-05-21", track:"Out of Time",                    artist:"The Weeknd" },
    { ts:"2026-06-05", track:"Blinding Lights",                artist:"The Weeknd" },
    { ts:"2026-06-05", track:"Starboy",                        artist:"The Weeknd" },
  ],
  classical: [
    { ts:"2026-05-18", track:"Child (Father)",                 artist:"Daniel Pemberton" },
    { ts:"2026-05-27", track:"Cello Suite No. 1",              artist:"Yo-Yo Ma" },
    { ts:"2026-05-27", track:"Nocturnes Op. 9 No. 2",          artist:"Olga Scheps" },
    { ts:"2026-05-27", track:"혁명 에튀드",                    artist:"임윤찬" },
    { ts:"2026-05-28", track:"Ballade",                        artist:"Piero Piccioni" },
  ],
  pop: [
    { ts:"2026-05-19", track:"I Can See Clearly Now",          artist:"Johnny Nash" },
    { ts:"2026-05-20", track:"夢中人",                         artist:"Faye Wong" },
    { ts:"2026-05-25", track:"Brother Louie",                  artist:"Modern Talking" },
    { ts:"2026-05-25", track:"You're My Heart, You're My Soul",artist:"Modern Talking" },
    { ts:"2026-05-25", track:"Wake Me Up Before You Go-Go",    artist:"Wham!" },
  ],
};

// ── GLOBALS ───────────────────────────────────────────────────
const PL = 60, PR = 100, PT = 60, PB = 60;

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

function mouseMoved() { updateHover(); redraw(); }
function mouseExited() { hovKey = null; hovSong = null; redraw(); }

// ── STACK ─────────────────────────────────────────────────────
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

// ── COORDS ────────────────────────────────────────────────────
function xP(i) {
  return map(timestamps[i], timestamps[0], timestamps[timestamps.length - 1], PL, width - PR);
}

function yP(v) {
  return map(v, yLo, yHi, height - PB, PT);
}

// ── DRAW FNS ──────────────────────────────────────────────────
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
  stacked.forEach(({ key, band }) => drawStream(key, band, dim && key !== hovKey));
}

function drawStream(key, band, dim) {
  const c     = hexToRgb(COL[key]);
  const alpha = dim ? 14 : 205;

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
    stroke(c.r, c.g, c.b, 120);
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
    drawLabel(key, band, 5,              "left");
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
    { d:"2026-05-14", label:"14 May" },
    { d:"2026-05-20", label:"20 May" },
    { d:"2026-05-25", label:"25 May" },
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

// ── 유틸 ──────────────────────────────────────────────────────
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