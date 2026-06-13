// 감정 × 음악 무드 코드 다이어그램
// 왼쪽 반원: 감정 계열 6종 / 오른쪽 반원: 음악 무드·장르 태그 14종
// 리본 두께 = 같은 시간대 동시 발생 횟수

const EMO_COLORS = ['#5ec9a7', '#f2b95c', '#7d8df0', '#a08bb8', '#e2635f', '#5f87a8'];
const TAG_COLOR = '#8d99b3';
const BG = '#0e0f14';

let nodes = [];   // {side:'e'|'t', idx, label, total, a0, a1, color}
let ribbons = []; // {ei, ti, count, pts, color}
let R, arcW, cx, cy;
let hovered = null; // {type:'node', node} | {type:'ribbon', ribbon}
let locked = null;  // 클릭으로 고정된 hovered
let rowSum = [], colSum = [], total = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('"Apple SD Gothic Neo", "Pretendard", sans-serif');
  computeLayout();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  computeLayout();
}

function computeLayout() {
  const M = CHORD_DATA.matrix;
  const nE = CHORD_DATA.emotions.length;
  const nT = CHORD_DATA.tags.length;

  rowSum = M.map(r => r.reduce((a, b) => a + b, 0));
  colSum = CHORD_DATA.tags.map((_, j) => M.reduce((a, r) => a + r[j], 0));
  total = rowSum.reduce((a, b) => a + b, 0);

  cx = width * 0.5;
  cy = height * 0.54;
  R = min(width, height) * 0.31;
  arcW = 16;

  const sidePad = 0.22;
  const gapE = 0.045, gapT = 0.028;
  const budgetE = PI - 2 * sidePad - gapE * (nE - 1);
  const budgetT = PI - 2 * sidePad - gapT * (nT - 1);

  nodes = [];
  // 감정(왼쪽): 위(3PI/2)에서 아래(PI/2)로, 각도 감소 방향으로 배치
  const srcSpans = {}; // "i-j" -> [s0,s1]
  let cur = 3 * PI / 2 - sidePad;
  for (let i = 0; i < nE; i++) {
    const span = budgetE * rowSum[i] / total;
    const a1 = cur, a0 = cur - span;
    nodes.push({ side: 'e', idx: i, label: CHORD_DATA.emotions[i], total: rowSum[i], a0, a1, color: EMO_COLORS[i] });
    let sub = a1; // 위쪽 끝부터 태그 순서대로
    for (let j = 0; j < nT; j++) {
      if (M[i][j] <= 0) continue;
      const w = budgetE * M[i][j] / total;
      srcSpans[i + '-' + j] = [sub - w, sub];
      sub -= w;
    }
    cur = a0 - gapE;
  }

  // 태그(오른쪽): 위(-PI/2)에서 아래(PI/2)로, 각도 증가 방향으로 배치
  const tgtSpans = {};
  cur = -PI / 2 + sidePad;
  for (let j = 0; j < nT; j++) {
    const span = budgetT * colSum[j] / total;
    const a0 = cur, a1 = cur + span;
    nodes.push({ side: 't', idx: j, label: CHORD_DATA.tags[j], total: colSum[j], a0, a1, color: TAG_COLOR });
    let sub = a0; // 위쪽 끝부터 감정 순서대로
    for (let i = 0; i < nE; i++) {
      if (M[i][j] <= 0) continue;
      const w = budgetT * M[i][j] / total;
      tgtSpans[i + '-' + j] = [sub, sub + w];
      sub += w;
    }
    cur = a1 + gapT;
  }

  ribbons = [];
  for (let i = 0; i < nE; i++) {
    for (let j = 0; j < nT; j++) {
      if (M[i][j] <= 0) continue;
      const [s0, s1] = srcSpans[i + '-' + j];
      const [t0, t1] = tgtSpans[i + '-' + j];
      ribbons.push({ ei: i, ti: j, count: M[i][j], color: EMO_COLORS[i], pts: ribbonPts(s0, s1, t0, t1, R) });
    }
  }
  // 큰 리본을 먼저(아래에) 그리도록 정렬
  ribbons.sort((a, b) => b.count - a.count);
}

// 양쪽 호 가장자리 + 중심을 향한 2차 베지어로 리본 외곽선 샘플링
function ribbonPts(s0, s1, t0, t1, r) {
  const pts = [];
  const ARC_N = 18, BEZ_N = 30;
  const arcTo = (a0, a1) => {
    for (let k = 0; k <= ARC_N; k++) {
      const a = lerp(a0, a1, k / ARC_N);
      pts.push([r * cos(a), r * sin(a)]);
    }
  };
  const bezTo = (aFrom, aTo) => {
    const p = [r * cos(aFrom), r * sin(aFrom)];
    const q = [r * cos(aTo), r * sin(aTo)];
    const c = [(p[0] + q[0]) * 0.18, (p[1] + q[1]) * 0.18]; // 중심 쪽 제어점
    for (let k = 1; k < BEZ_N; k++) {
      const t = k / BEZ_N, u = 1 - t;
      pts.push([
        u * u * p[0] + 2 * u * t * c[0] + t * t * q[0],
        u * u * p[1] + 2 * u * t * c[1] + t * t * q[1],
      ]);
    }
  };
  arcTo(s0, s1);   // 감정 쪽 호
  bezTo(s1, t0);   // 태그 쪽으로 건너감
  arcTo(t0, t1);   // 태그 쪽 호
  bezTo(t1, s0);   // 감정 쪽으로 복귀
  return pts;
}

function draw() {
  background(BG);
  updateHover();
  const active = locked || hovered;

  push();
  translate(cx, cy);

  // ── 리본 ──
  for (const rb of ribbons) {
    const state = ribbonState(rb, active);
    const c = color(rb.color);
    c.setAlpha(state === 'hi' ? 200 : state === 'dim' ? 14 : 76);
    fill(c);
    noStroke();
    beginShape();
    for (const p of rb.pts) vertex(p[0], p[1]);
    endShape(CLOSE);
  }
  // 강조 리본은 맨 위에 한 번 더
  if (active && active.type === 'ribbon') {
    const rb = active.ribbon;
    const c = color(rb.color);
    c.setAlpha(210);
    fill(c);
    stroke(255, 90);
    strokeWeight(0.8);
    beginShape();
    for (const p of rb.pts) vertex(p[0], p[1]);
    endShape(CLOSE);
  }

  // ── 노드 호 ──
  noFill();
  strokeCap(SQUARE);
  for (const nd of nodes) {
    const dim = active && !nodeInvolved(nd, active);
    const c = color(nd.color);
    c.setAlpha(dim ? 70 : 235);
    stroke(c);
    strokeWeight(arcW);
    const d = (R + arcW / 2 + 2) * 2;
    arc(0, 0, d, d, nd.a0, nd.a1, OPEN);
  }

  // ── 라벨 (방사형 회전) ──
  for (const nd of nodes) {
    const mid = (nd.a0 + nd.a1) / 2;
    const dim = active && !nodeInvolved(nd, active);
    noStroke();
    push();
    rotate(mid);
    textSize(13);
    let countX;
    if (cos(mid) >= 0) {
      translate(R + arcW + 10, 0);
      textAlign(LEFT, CENTER);
      fill(255, dim ? 70 : 220);
      text(nd.label, 0, 0);
      countX = textWidth(nd.label) + 6;
    } else {
      rotate(PI);
      translate(-(R + arcW + 10), 0);
      textAlign(RIGHT, CENTER);
      fill(255, dim ? 70 : 220);
      text(nd.label, 0, 0);
      countX = -(textWidth(nd.label) + 6);
    }
    textSize(10);
    fill(255, dim ? 40 : 110);
    text(nd.total, countX, 1);
    pop();
  }
  pop();

  drawHeader();
  if (active) drawTooltip(active);

  cursor(hovered ? HAND : ARROW);
}

function ribbonState(rb, active) {
  if (!active) return 'base';
  if (active.type === 'ribbon') {
    return rb === active.ribbon ? 'hi' : 'dim';
  }
  const nd = active.node;
  const hit = nd.side === 'e' ? rb.ei === nd.idx : rb.ti === nd.idx;
  return hit ? 'hi' : 'dim';
}

function nodeInvolved(nd, active) {
  if (active.type === 'ribbon') {
    const rb = active.ribbon;
    return (nd.side === 'e' && nd.idx === rb.ei) || (nd.side === 't' && nd.idx === rb.ti);
  }
  const a = active.node;
  if (nd === a) return true;
  // 상대편: 연결 리본이 있는 노드만 살림
  return ribbons.some(rb =>
    (a.side === 'e' ? rb.ei === a.idx : rb.ti === a.idx) &&
    (nd.side === 'e' ? rb.ei === nd.idx : rb.ti === nd.idx));
}

function updateHover() {
  hovered = null;
  const dx = mouseX - cx, dy = mouseY - cy;
  const d = sqrt(dx * dx + dy * dy);

  // 노드 호 위인지
  if (d >= R - 2 && d <= R + arcW + 4) {
    let ang = atan2(dy, dx);
    if (ang < -PI / 2) ang += TWO_PI; // [-PI/2, 3PI/2) 로 정규화
    for (const nd of nodes) {
      if (ang >= nd.a0 && ang <= nd.a1) { hovered = { type: 'node', node: nd }; return; }
    }
  }
  // 리본 내부인지 (작은 리본이 위에 그려지므로 뒤에서부터 검사)
  if (d < R) {
    for (let k = ribbons.length - 1; k >= 0; k--) {
      if (pointInPoly(dx, dy, ribbons[k].pts)) { hovered = { type: 'ribbon', ribbon: ribbons[k] }; return; }
    }
  }
}

function pointInPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function mousePressed() {
  locked = hovered ? hovered : null;
}

function keyPressed() {
  if (keyCode === ESCAPE) locked = null;
}

function drawHeader() {
  noStroke();
  textAlign(LEFT, TOP);
  fill(255, 235);
  textSize(20);
  text('감정 × 음악 무드 코드 다이어그램', 28, 26);
  fill(255, 120);
  textSize(12.5);
  text('윤기완 · 2026.05.19 – 06.04 · 감정 기록과 청취가 같은 시간대에 겹친 76시간', 28, 56);
  text('리본 두께 = 동시 발생 횟수(트랙 × 무드 태그 기준) · 호버: 상세 · 클릭: 고정 (ESC 해제)', 28, 74);

  // 반원 머리글
  textAlign(CENTER, BOTTOM);
  textSize(13);
  fill(255, 150);
  text('감정', cx - R - 40, cy - R - 34);
  text('음악 무드 · 장르', cx + R + 40, cy - R - 34);
}

function drawTooltip(active) {
  const lines = [];
  if (active.type === 'ribbon') {
    const rb = active.ribbon;
    lines.push({ t: `${CHORD_DATA.emotions[rb.ei]}  ↔  ${rb.ti >= 0 ? CHORD_DATA.tags[rb.ti] : ''}`, s: 14, a: 235 });
    lines.push({ t: `동시 발생 ${rb.count}회`, s: 12, a: 150 });
    const ex = CHORD_DATA.examples[rb.ei + '-' + rb.ti];
    if (ex && ex.length) {
      lines.push({ t: '대표 트랙', s: 11, a: 110 });
      for (const e of ex) lines.push({ t: '· ' + e, s: 11.5, a: 180 });
    }
  } else {
    const nd = active.node;
    lines.push({ t: nd.label, s: 14, a: 235 });
    lines.push({ t: `총 ${nd.total}회 · 전체의 ${nf(100 * nd.total / total, 0, 1)}%`, s: 12, a: 150 });
    // 상위 파트너 3개
    const partners = ribbons
      .filter(rb => (nd.side === 'e' ? rb.ei === nd.idx : rb.ti === nd.idx))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
    lines.push({ t: nd.side === 'e' ? '많이 들은 무드' : '함께한 감정', s: 11, a: 110 });
    for (const rb of partners) {
      const other = nd.side === 'e' ? CHORD_DATA.tags[rb.ti] : CHORD_DATA.emotions[rb.ei];
      lines.push({ t: `· ${other}  ${rb.count}회`, s: 11.5, a: 180 });
    }
  }

  // 크기 계산
  let w = 0, h = 12;
  for (const ln of lines) {
    textSize(ln.s);
    w = max(w, textWidth(ln.t));
    h += ln.s + 7;
  }
  w += 28;
  let x = mouseX + 16, y = mouseY + 16;
  if (x + w > width - 10) x = mouseX - w - 16;
  if (y + h > height - 10) y = mouseY - h - 16;

  noStroke();
  fill(22, 25, 34, 242);
  stroke(255, 36);
  strokeWeight(1);
  rect(x, y, w, h, 9);
  noStroke();
  textAlign(LEFT, TOP);
  let yy = y + 11;
  for (const ln of lines) {
    textSize(ln.s);
    fill(255, ln.a);
    text(ln.t, x + 14, yy);
    yy += ln.s + 7;
  }
}
