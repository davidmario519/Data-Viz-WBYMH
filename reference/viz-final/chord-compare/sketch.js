// 4인 비교 — 감정 × 음악 무드 코드 다이어그램
// 2×2 미니 코드 다이어그램. 네 패널은 동일한 감정 6계열(왼쪽)·공통 태그 14종(오른쪽) 축을 공유한다.
// 한 패널에서 감정/태그/리본에 호버하면 네 패널 모두 같은 항목이 강조되고,
// 하단에 사용자별 비중(각자의 동시 발생 합 대비 %) 비교 바가 표시된다.

const EMO_COLORS = ['#5ec9a7', '#f2b95c', '#7d8df0', '#a08bb8', '#e2635f', '#5f87a8'];
const TAG_COLOR = '#8d99b3';
const BG = '#0e0f14';

const M_TOP = 126, M_BOTTOM = 132;

let panels = [];   // {user, cx, cy, R, arcW, nodes, ribbons, totals}
let hovered = null; // {type:'node', side, idx} | {type:'ribbon', ei, ti} (+ panelUser, 툴팁용)
let locked = null;
let layoutW = 0, layoutH = 0;
let selectedUsers = []; // 칩으로 고른 사용자 (비어 있으면 4명 전부)
let chipHits = [];      // {x,y,w,h,user}
let hoverChip = null;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('"Apple SD Gothic Neo", "Pretendard", sans-serif');
  // ?users=윤기완,이승재 형태로 초기 선택 지정 가능
  const q = new URLSearchParams(location.search).get('users');
  if (q) selectedUsers = q.split(',').filter(u => CMP_DATA.users.includes(u));
  buildLayout();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  buildLayout();
}

function userTotal(user) {
  return CMP_DATA.matrices[user].reduce((a, r) => a + r.reduce((x, y) => x + y, 0), 0);
}

function shownUsers() {
  return selectedUsers.length
    ? CMP_DATA.users.filter(u => selectedUsers.includes(u))
    : CMP_DATA.users;
}

function buildLayout() {
  layoutW = width;
  layoutH = height;
  panels = [];

  const shown = shownUsers();
  const cols = min(shown.length, 2);
  const rows = ceil(shown.length / cols);
  const pw = (width - 24) / cols;
  const ph = (height - M_TOP - M_BOTTOM) / rows;

  shown.forEach((user, ui) => {
    const M = CMP_DATA.matrices[user];
    const nE = CMP_DATA.emotions.length, nT = CMP_DATA.tags.length;
    const rowSum = M.map(r => r.reduce((a, b) => a + b, 0));
    const colSum = CMP_DATA.tags.map((_, j) => M.reduce((a, r) => a + r[j], 0));
    const total = rowSum.reduce((a, b) => a + b, 0);

    const cx = 12 + (ui % cols) * pw + pw / 2;
    const cy = M_TOP + floor(ui / cols) * ph + ph / 2 + 6;
    const R = min(pw, ph) * 0.295;
    const arcW = max(8, R * 0.08);

    const sidePad = 0.24;
    const gapE = 0.05, gapT = 0.03;
    const budgetE = PI - 2 * sidePad - gapE * (nE - 1);
    const budgetT = PI - 2 * sidePad - gapT * (nT - 1);

    const nodes = [];
    const srcSpans = {}, tgtSpans = {};

    let cur = 3 * PI / 2 - sidePad;
    for (let i = 0; i < nE; i++) {
      const span = total ? budgetE * rowSum[i] / total : 0;
      const a1 = cur, a0 = cur - span;
      nodes.push({ side: 'e', idx: i, label: CMP_DATA.emotions[i], total: rowSum[i], a0, a1, color: EMO_COLORS[i] });
      let sub = a1;
      for (let j = 0; j < nT; j++) {
        if (M[i][j] <= 0) continue;
        const w = budgetE * M[i][j] / total;
        srcSpans[i + '-' + j] = [sub - w, sub];
        sub -= w;
      }
      cur = a0 - gapE;
    }

    cur = -PI / 2 + sidePad;
    for (let j = 0; j < nT; j++) {
      const span = total ? budgetT * colSum[j] / total : 0;
      const a0 = cur, a1 = cur + span;
      nodes.push({ side: 't', idx: j, label: CMP_DATA.tags[j], total: colSum[j], a0, a1, color: TAG_COLOR });
      let sub = a0;
      for (let i = 0; i < nE; i++) {
        if (M[i][j] <= 0) continue;
        const w = budgetT * M[i][j] / total;
        tgtSpans[i + '-' + j] = [sub, sub + w];
        sub += w;
      }
      cur = a1 + gapT;
    }

    const ribbons = [];
    for (let i = 0; i < nE; i++) {
      for (let j = 0; j < nT; j++) {
        if (M[i][j] <= 0) continue;
        const [s0, s1] = srcSpans[i + '-' + j];
        const [t0, t1] = tgtSpans[i + '-' + j];
        ribbons.push({ ei: i, ti: j, count: M[i][j], color: EMO_COLORS[i], pts: ribbonPts(s0, s1, t0, t1, R) });
      }
    }
    ribbons.sort((a, b) => b.count - a.count);

    panels.push({ user, cx, cy, R, arcW, nodes, ribbons, total, rowSum, colSum });
  });
}

function ribbonPts(s0, s1, t0, t1, r) {
  const pts = [];
  const ARC_N = 14, BEZ_N = 22;
  const arcTo = (a0, a1) => {
    for (let k = 0; k <= ARC_N; k++) {
      const a = lerp(a0, a1, k / ARC_N);
      pts.push([r * cos(a), r * sin(a)]);
    }
  };
  const bezTo = (aFrom, aTo) => {
    const p = [r * cos(aFrom), r * sin(aFrom)];
    const q = [r * cos(aTo), r * sin(aTo)];
    const c = [(p[0] + q[0]) * 0.18, (p[1] + q[1]) * 0.18];
    for (let k = 1; k < BEZ_N; k++) {
      const t = k / BEZ_N, u = 1 - t;
      pts.push([
        u * u * p[0] + 2 * u * t * c[0] + t * t * q[0],
        u * u * p[1] + 2 * u * t * c[1] + t * t * q[1],
      ]);
    }
  };
  arcTo(s0, s1);
  bezTo(s1, t0);
  arcTo(t0, t1);
  bezTo(t1, s0);
  return pts;
}

// ── 강조 판정 ──
function ribbonState(rb, active) {
  if (!active) return 'base';
  if (active.type === 'ribbon') {
    return rb.ei === active.ei && rb.ti === active.ti ? 'hi' : 'dim';
  }
  const hit = active.side === 'e' ? rb.ei === active.idx : rb.ti === active.idx;
  return hit ? 'hi' : 'dim';
}

function nodeInvolved(panel, nd, active) {
  if (active.type === 'ribbon') {
    return (nd.side === 'e' && nd.idx === active.ei) || (nd.side === 't' && nd.idx === active.ti);
  }
  if (nd.side === active.side) return nd.idx === active.idx;
  // 반대편: 이 패널에 연결 리본이 있어야 살림
  return panel.ribbons.some(rb =>
    (active.side === 'e' ? rb.ei === active.idx : rb.ti === active.idx) &&
    (nd.side === 'e' ? rb.ei === nd.idx : rb.ti === nd.idx));
}

function draw() {
  if (width !== layoutW || height !== layoutH) buildLayout();
  background(BG);
  updateHover();
  const active = locked || hovered;

  for (const pn of panels) drawPanel(pn, active);

  drawHeader();
  drawCompareBar(active);
  if (hovered) drawTooltip();

  cursor(hovered || hoverChip ? HAND : ARROW);
}

function drawPanel(pn, active) {
  push();
  translate(pn.cx, pn.cy);

  for (const rb of pn.ribbons) {
    const st = ribbonState(rb, active);
    const c = color(rb.color);
    c.setAlpha(st === 'hi' ? 205 : st === 'dim' ? 12 : 72);
    fill(c);
    noStroke();
    beginShape();
    for (const p of rb.pts) vertex(p[0], p[1]);
    endShape(CLOSE);
  }

  noFill();
  strokeCap(SQUARE);
  for (const nd of pn.nodes) {
    if (nd.total <= 0) continue;
    const dim = active && !nodeInvolved(pn, nd, active);
    const c = color(nd.color);
    c.setAlpha(dim ? 60 : 230);
    stroke(c);
    strokeWeight(pn.arcW);
    const d = (pn.R + pn.arcW / 2 + 2) * 2;
    arc(0, 0, d, d, nd.a0, nd.a1, OPEN);
  }

  // 라벨 (방사형) — 너무 작은 호는 강조 중일 때만 표시해 겹침을 막는다
  // 패널이 클수록 임계를 낮춰 더 많은 라벨을 보여준다
  const MIN_LABEL_SPAN = 8.5 / pn.R;
  const labelSize = constrain(pn.R * 0.06, 10, 13.5);
  for (const nd of pn.nodes) {
    if (nd.total <= 0) continue;
    const mid = (nd.a0 + nd.a1) / 2;
    const isActive = active && nodeInvolved(pn, nd, active);
    if (nd.a1 - nd.a0 < MIN_LABEL_SPAN && !isActive) continue;
    const dim = active && !isActive;
    noStroke();
    push();
    rotate(mid);
    textSize(labelSize);
    fill(255, dim ? 50 : isActive ? 235 : 150);
    if (cos(mid) >= 0) {
      translate(pn.R + pn.arcW + 7, 0);
      textAlign(LEFT, CENTER);
    } else {
      rotate(PI);
      translate(-(pn.R + pn.arcW + 7), 0);
      textAlign(RIGHT, CENTER);
    }
    text(nd.label, 0, 0);
    pop();
  }
  pop();

  // 패널 제목
  const st = CMP_DATA.stats[pn.user];
  noStroke();
  textAlign(CENTER, TOP);
  textSize(14.5);
  fill(255, 225);
  text(pn.user, pn.cx, pn.cy - pn.R - pn.arcW - 34);
  textSize(10.5);
  fill(255, 110);
  text(`매칭 ${st.matchedHours}시간 · 동시 발생 ${st.total}`, pn.cx, pn.cy - pn.R - pn.arcW - 16);
}

function updateHover() {
  hovered = null;
  hoverChip = chipHits.find(c =>
    mouseX >= c.x && mouseX <= c.x + c.w && mouseY >= c.y && mouseY <= c.y + c.h) || null;
  if (hoverChip) return;
  for (const pn of panels) {
    const dx = mouseX - pn.cx, dy = mouseY - pn.cy;
    const d = sqrt(dx * dx + dy * dy);
    if (d > pn.R + pn.arcW + 6) continue;

    if (d >= pn.R - 2) {
      let ang = atan2(dy, dx);
      if (ang < -PI / 2) ang += TWO_PI;
      for (const nd of pn.nodes) {
        if (nd.total > 0 && ang >= nd.a0 && ang <= nd.a1) {
          hovered = { type: 'node', side: nd.side, idx: nd.idx, panelUser: pn.user };
          return;
        }
      }
    }
    if (d < pn.R) {
      for (let k = pn.ribbons.length - 1; k >= 0; k--) {
        if (pointInPoly(dx, dy, pn.ribbons[k].pts)) {
          const rb = pn.ribbons[k];
          hovered = { type: 'ribbon', ei: rb.ei, ti: rb.ti, panelUser: pn.user };
          return;
        }
      }
    }
    return; // 이 패널 영역이었지만 빈 곳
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
  if (hoverChip) {
    const u = hoverChip.user;
    if (selectedUsers.includes(u)) {
      selectedUsers = selectedUsers.filter(x => x !== u);
    } else {
      selectedUsers.push(u);
      if (selectedUsers.length === CMP_DATA.users.length) selectedUsers = [];
    }
    buildLayout();
    return;
  }
  locked = hovered ? { ...hovered } : null;
}

function keyPressed() {
  if (keyCode === ESCAPE) locked = null;
}

// ── 사용자별 비중 ──
function shareOf(user, active) {
  const M = CMP_DATA.matrices[user];
  const total = userTotal(user);
  if (!total) return 0;
  let v = 0;
  if (active.type === 'ribbon') {
    v = M[active.ei][active.ti];
  } else if (active.side === 'e') {
    v = M[active.idx].reduce((a, b) => a + b, 0);
  } else {
    v = M.reduce((a, r) => a + r[active.idx], 0);
  }
  return v / total;
}

function activeName(active) {
  if (active.type === 'ribbon') {
    return `${CMP_DATA.emotions[active.ei]} ↔ ${CMP_DATA.tags[active.ti]}`;
  }
  return active.side === 'e' ? CMP_DATA.emotions[active.idx] : CMP_DATA.tags[active.idx];
}

function activeColor(active) {
  if (active.type === 'ribbon' || active.side === 'e') {
    return EMO_COLORS[active.type === 'ribbon' ? active.ei : active.idx];
  }
  return TAG_COLOR;
}

function drawCompareBar(active) {
  const y0 = height - M_BOTTOM + 22;
  noStroke();
  if (!active) {
    fill(255, 80);
    textAlign(CENTER, CENTER);
    textSize(12);
    text('감정·태그·리본에 호버하면 네 사람의 비중 비교가 여기에 표시됩니다 (클릭 = 고정, ESC = 해제)', width / 2, y0 + 36);
    return;
  }

  textAlign(LEFT, CENTER);
  textSize(12.5);
  fill(255, 200);
  text(`「${activeName(active)}」 — 각자의 동시 발생 합 대비 비중`, 28, y0);

  const users = shownUsers();
  const shares = users.map(u => shareOf(u, active));
  const maxShare = max(0.001, ...shares);
  const barX = 28, barW = width - 56;
  const col = color(activeColor(active));

  users.forEach((u, i) => {
    const y = y0 + 18 + i * 19;
    textSize(11);
    textAlign(LEFT, CENTER);
    fill(255, 150);
    text(u, barX, y);
    const bx = barX + 56;
    const bw = barW - 56 - 64;
    fill(255, 18);
    rect(bx, y - 5, bw, 10, 3);
    col.setAlpha(200);
    fill(col);
    rect(bx, y - 5, bw * shares[i] / maxShare, 10, 3);
    fill(255, 170);
    textAlign(RIGHT, CENTER);
    text(nf(shares[i] * 100, 0, 1) + '%', width - 28, y);
  });
}

function drawHeader() {
  noStroke();
  textAlign(LEFT, TOP);
  fill(255, 235);
  textSize(19);
  text('네 사람의 감정 × 음악 — 코드 다이어그램 비교', 28, 22);
  fill(255, 115);
  textSize(12);
  text('왼쪽 = 감정 6계열, 오른쪽 = 4인 합산 상위 14개 무드·장르 태그(공통 축) · 리본 두께 = 본인 안에서의 비중 · 호버 = 패널 연동 강조', 28, 50);

  // 사용자 선택 칩 — 클릭으로 보일 사람을 고른다 (2명 선택 = 1:1 비교)
  chipHits = [];
  let x = 28;
  const y = 78, h = 26;
  textSize(12.5);
  for (const u of CMP_DATA.users) {
    const on = selectedUsers.includes(u);
    const w = textWidth(u) + 30;
    stroke(255, on ? 0 : 50);
    strokeWeight(1);
    fill(on ? color(125, 141, 240, 220) : color(255, 14));
    rect(x, y, w, h, 13);
    noStroke();
    fill(on ? color(14, 15, 20, 235) : color(255, 170));
    textAlign(CENTER, CENTER);
    text(u, x + w / 2, y + h / 2 - 1);
    chipHits.push({ x, y, w, h, user: u });
    x += w + 10;
  }
  fill(255, 90);
  textAlign(LEFT, CENTER);
  textSize(11.5);
  text(selectedUsers.length
    ? `${selectedUsers.length}명 표시 중 — 칩을 다시 클릭하면 해제`
    : '이름을 클릭해 비교할 사람을 고르세요 (예: 2명 선택 → 1:1 비교)', x + 8, y + h / 2);
}

function drawTooltip() {
  const user = hovered.panelUser;
  const lines = [];
  lines.push({ t: `${user} · ${activeName(hovered)}`, s: 13.5, a: 235 });

  if (hovered.type === 'ribbon') {
    const cnt = CMP_DATA.matrices[user][hovered.ei][hovered.ti];
    lines.push({ t: `동시 발생 ${cnt}회 (${nf(shareOf(user, hovered) * 100, 0, 1)}%)`, s: 11.5, a: 160 });
    const ex = CMP_DATA.examples[user][hovered.ei + '-' + hovered.ti];
    if (ex) for (const e of ex) lines.push({ t: '· ' + e, s: 11, a: 170 });
  } else {
    lines.push({ t: `비중 ${nf(shareOf(user, hovered) * 100, 0, 1)}%`, s: 11.5, a: 160 });
    // 이 사용자에서 상위 파트너 3
    const M = CMP_DATA.matrices[user];
    let partners = [];
    if (hovered.side === 'e') {
      partners = CMP_DATA.tags.map((t, j) => [t, M[hovered.idx][j]]);
    } else {
      partners = CMP_DATA.emotions.map((e, i) => [e, M[i][hovered.idx]]);
    }
    partners = partners.filter(p => p[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
    for (const [nm, c] of partners) lines.push({ t: `· ${nm}  ${c}회`, s: 11, a: 170 });
  }

  let w = 0, h = 12;
  for (const ln of lines) {
    textSize(ln.s);
    w = max(w, textWidth(ln.t));
    h += ln.s + 7;
  }
  w += 28;
  let x = mouseX + 14, y = mouseY + 14;
  if (x + w > width - 8) x = mouseX - w - 14;
  if (y + h > height - 8) y = mouseY - h - 14;

  fill(22, 25, 34, 244);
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
