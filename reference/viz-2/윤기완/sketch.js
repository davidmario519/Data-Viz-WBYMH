// ─────────────────────────────────────────────────────────────
//  TOP TAGS  —  윤기완  (p5.js)
//  p5.js 에디터 (editor.p5js.org) 에 붙여넣기 or
//  index.html + p5.min.js 와 함께 로컬 실행
// ─────────────────────────────────────────────────────────────

// ── DATA ─────────────────────────────────────────────────────
const raw = [
  { d:"2026-05-14", soul:7,  rock:2,  indie:0, jazz:0,  electronic:0,  hip_hop:0,  pop:0 },
  { d:"2026-05-15", soul:0,  rock:0,  indie:0, jazz:0,  electronic:0,  hip_hop:0,  pop:0 },
  { d:"2026-05-16", soul:7,  rock:1,  indie:1, jazz:1,  electronic:10, hip_hop:3,  pop:1 },
  { d:"2026-05-17", soul:11, rock:2,  indie:2, jazz:9,  electronic:1,  hip_hop:0,  pop:2 },
  { d:"2026-05-18", soul:9,  rock:2,  indie:1, jazz:1,  electronic:0,  hip_hop:1,  pop:0 },
  { d:"2026-05-19", soul:3,  rock:1,  indie:4, jazz:0,  electronic:3,  hip_hop:4,  pop:1 },
  { d:"2026-05-20", soul:1,  rock:1,  indie:1, jazz:4,  electronic:8,  hip_hop:0,  pop:0 },
  { d:"2026-05-21", soul:3,  rock:3,  indie:0, jazz:0,  electronic:3,  hip_hop:14, pop:2 },
  { d:"2026-05-22", soul:6,  rock:0,  indie:0, jazz:1,  electronic:15, hip_hop:7,  pop:0 },
  { d:"2026-05-23", soul:3,  rock:1,  indie:0, jazz:0,  electronic:6,  hip_hop:6,  pop:0 },
  { d:"2026-05-24", soul:0,  rock:1,  indie:2, jazz:0,  electronic:0,  hip_hop:0,  pop:0 },
  { d:"2026-05-25", soul:1,  rock:2,  indie:0, jazz:0,  electronic:0,  hip_hop:36, pop:0 },
  { d:"2026-05-26", soul:16, rock:0,  indie:1, jazz:0,  electronic:6,  hip_hop:8,  pop:0 },
  { d:"2026-05-27", soul:1,  rock:0,  indie:0, jazz:3,  electronic:4,  hip_hop:4,  pop:1 },
  { d:"2026-05-28", soul:2,  rock:1,  indie:0, jazz:1,  electronic:3,  hip_hop:20, pop:1 },
  { d:"2026-05-29", soul:0,  rock:0,  indie:0, jazz:1,  electronic:9,  hip_hop:2,  pop:0 },
  { d:"2026-05-30", soul:0,  rock:0,  indie:2, jazz:1,  electronic:2,  hip_hop:2,  pop:0 },
  { d:"2026-05-31", soul:1,  rock:12, indie:0, jazz:1,  electronic:1,  hip_hop:1,  pop:8 },
  { d:"2026-06-01", soul:3,  rock:5,  indie:6, jazz:3,  electronic:7,  hip_hop:27, pop:0 },
  { d:"2026-06-02", soul:1,  rock:5,  indie:0, jazz:2,  electronic:20, hip_hop:0,  pop:1 },
  { d:"2026-06-03", soul:0,  rock:5,  indie:0, jazz:0,  electronic:15, hip_hop:0,  pop:2 },
  { d:"2026-06-04", soul:0,  rock:0,  indie:0, jazz:0,  electronic:0,  hip_hop:0,  pop:0 },
  { d:"2026-06-05", soul:0,  rock:0,  indie:0, jazz:0,  electronic:8,  hip_hop:0,  pop:0 },
  { d:"2026-06-06", soul:5,  rock:0,  indie:0, jazz:0,  electronic:8,  hip_hop:2,  pop:0 },
  { d:"2026-06-07", soul:9,  rock:0,  indie:0, jazz:0,  electronic:3,  hip_hop:2,  pop:0 },
  { d:"2026-06-08", soul:5,  rock:0,  indie:0, jazz:0,  electronic:5,  hip_hop:9,  pop:0 },
];

// 스택 순서: 아래→위 (silhouette 기준, hip-hop·electronic 이 중앙으로)
const KEYS = ["pop", "indie", "jazz", "rock", "soul", "hip_hop", "electronic"];

const COL = {
  hip_hop:    "#2dd4bf",
  electronic: "#818cf8",
  soul:       "#fb7185",
  rock:       "#94a3b8",
  jazz:       "#fbbf24",
  indie:      "#a78bfa",
  pop:        "#34d399",
};

const LBL = {
  hip_hop:    "hip-hop",
  electronic: "electronic",
  soul:       "soul",
  rock:       "rock",
  jazz:       "jazz",
  indie:      "indie",
  pop:        "pop",
};

const SONGS = {
  soul: [
    { ts:"2026-05-14", track:"Like a Tattoo",          artist:"Sade" },
    { ts:"2026-05-14", track:"No Ordinary Love",        artist:"Sade" },
    { ts:"2026-05-14", track:"Kiss Of Life",            artist:"Sade" },
    { ts:"2026-05-17", track:"Feel No Pain",            artist:"Sade" },
    { ts:"2026-05-26", track:"Cherish the Day",         artist:"Sade" },
    { ts:"2026-06-07", track:"I Couldn't Love You More",artist:"Sade" },
  ],
  rock: [
    { ts:"2026-05-14", track:"Nude",                                      artist:"Radiohead" },
    { ts:"2026-05-14", track:"Failed at Math(s)",                         artist:"Panchiko" },
    { ts:"2026-05-16", track:"i think about you not thinking about me",   artist:"Far" },
    { ts:"2026-05-17", track:"Treefingers",                               artist:"Radiohead" },
    { ts:"2026-05-31", track:"Dark",                                      artist:"Flawed Mangoes" },
    { ts:"2026-06-01", track:"Last Forever",                              artist:"Patchwork Inc." },
  ],
  indie: [
    { ts:"2026-05-16", track:"Heaven Knows",            artist:"54 Ultra" },
    { ts:"2026-05-17", track:"Weird Fishes / Arpeggi", artist:"Radiohead" },
    { ts:"2026-05-19", track:"흑백사진",                artist:"전자양" },
    { ts:"2026-05-19", track:"I'm Just Like That",      artist:"YONLAPA" },
    { ts:"2026-05-30", track:"Night Before - Acoustic", artist:"Cherry Ferrari" },
    { ts:"2026-06-01", track:"PULL UP",                 artist:"Internet Girl" },
  ],
  jazz: [
    { ts:"2026-05-16", track:"スパルタカス ～愛のテーマ",     artist:"Akiko" },
    { ts:"2026-05-17", track:"Mushroom Hunting",             artist:"Seatbelts" },
    { ts:"2026-05-17", track:"It Could Happen To You",       artist:"Ryo Fukui" },
    { ts:"2026-05-17", track:"Volto Di Donna - Trumpet Ver.",artist:"Piero Umiliani" },
    { ts:"2026-05-20", track:"Silhouettes",                  artist:"LOOPGARDEN" },
    { ts:"2026-05-27", track:"calvera",                      artist:"Fyodor" },
  ],
  electronic: [
    { ts:"2026-05-16", track:"earth",                          artist:"Susumu Hirasawa" },
    { ts:"2026-05-16", track:"Flim",                           artist:"Aphex Twin" },
    { ts:"2026-05-16", track:"in the pool",                    artist:"Kensuke Ushio" },
    { ts:"2026-05-22", track:"A Little Lesson",                artist:"照井順政" },
    { ts:"2026-05-29", track:"Everything in Its Right Place",  artist:"Radiohead" },
    { ts:"2026-06-02", track:"最後の楽園",                     artist:"Haruomi Hosono" },
  ],
  hip_hop: [
    { ts:"2026-05-16", track:"Modal Soul",              artist:"Nujabes" },
    { ts:"2026-05-16", track:"Kumomi",                  artist:"Nujabes" },
    { ts:"2026-05-18", track:"SOUTHSIDE FREESTYLE",     artist:"BewhY" },
    { ts:"2026-05-21", track:"Underdog",                artist:"Eve" },
    { ts:"2026-05-25", track:"Think Different",         artist:"Nujabes" },
    { ts:"2026-06-01", track:"thoughts on washing machines", artist:"SEIJI ODA" },
  ],
  pop: [
    { ts:"2026-05-16", track:"I REALLY WANT TO STAY AT YOUR HOUSE", artist:"Rosa Walton" },
    { ts:"2026-05-17", track:"Tokai",           artist:"Taeko Onuki" },
    { ts:"2026-05-17", track:"何もきかないで",   artist:"Yumi Arai" },
    { ts:"2026-05-21", track:"街のドルフィン",   artist:"Kingo Hamada" },
    { ts:"2026-05-31", track:"❥attack",         artist:"Chanpan" },
    { ts:"2026-05-31", track:"Rusty's Theme",   artist:"ZKevin" },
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
    drawLabel(key, band, 2,              "left");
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
    { d:"2026-05-22", label:"22 May" },
    { d:"2026-05-31", label:"31 May" },
    { d:"2026-06-08", label:"8 Jun"  },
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