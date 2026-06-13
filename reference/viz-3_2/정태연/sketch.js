// ═══════════════════════════════════════════════════════════
//  태연 Tag × Emotion Score — Heatmap
//  p5.js Web Editor  |  sketch.js
// ═══════════════════════════════════════════════════════════

// ── 1. DATA ───────────────────────────────────────────────────
const RAW = {
  1: [{"bpm":71,"tags":"k-pop","track":"운명","artist":"이무진"},{"bpm":116,"tags":"k hip-hop","track":"이른 겨울 (feat. Gist & Giwon)","artist":"Haan"}],
  2: [{"bpm":75,"tags":"j-pop","track":"FIND THE WAY","artist":"나카시마 미카"},{"bpm":82,"tags":"j-pop","track":"宿命","artist":"Official HIGE DANdism"},{"bpm":102,"tags":"k hip-hop","track":"Always Awake (Bonus Track)","artist":"빈지노"},{"bpm":124,"tags":"k-pop","track":"BLUE","artist":"제로베이스원"},{"bpm":125,"tags":"k-pop","track":"How Sweet (Instrumental)","artist":"뉴진스"},{"bpm":170,"tags":"hip-hop","track":"Street Angel","artist":"Young Cash Jason"},{"bpm":170,"tags":"hip-hop","track":"Street Angel","artist":"Young Cash Jason"},{"bpm":170,"tags":"hip-hop","track":"Street Angel","artist":"Young Cash Jason"}],
  3: [{"bpm":150,"tags":"k hip-hop","track":"Angel","artist":"윤미래, 타이거 JK & 비지"}],
  4: [],
  5: [{"bpm":80,"tags":"k hip-hop","track":"악몽","artist":"ASH ISLAND"},{"bpm":80,"tags":"k hip-hop","track":"악몽","artist":"ASH ISLAND"},{"bpm":80,"tags":"k hip-hop","track":"악몽","artist":"ASH ISLAND"},{"bpm":170,"tags":"hip-hop","track":"Street Angel","artist":"Young Cash Jason"},{"bpm":170,"tags":"hip-hop","track":"Street Angel","artist":"Young Cash Jason"},{"bpm":170,"tags":"hip-hop","track":"Street Angel","artist":"Young Cash Jason"},{"bpm":170,"tags":"hip-hop","track":"Street Angel","artist":"Young Cash Jason"},{"bpm":170,"tags":"hip-hop","track":"Street Angel","artist":"Young Cash Jason"}]
};

// ── 2. CONFIG ─────────────────────────────────────────────────
const TAG_ROWS    = ["k-pop","j-pop","hip-hop","k hip-hop"];
const TAG_MATCH   = {
  "k-pop":     ["k-pop"],
  "j-pop":     ["j-pop"],
  "hip-hop":   ["hip-hop"],
  "k hip-hop": ["k hip-hop"],
};

const SCORE_LABELS = [
  ["1점","많이 힘들어요"],["2점","조금 힘들어요"],["3점","보통이에요"],
  ["4점","좋아요"],["5점","매우 좋아요"],
];

// 태연 컬러 팔레트 — pastel & soft
const BASE_COLORS = [
  [210, 20,160],  // score1 — dusty rose
  [600,180,210],  // score2 — powder blue
  [230,175, 60],  // score3 — warm honey
  [120,195,155],  // score4 — mint green
  [175,110,220],  // score5 — soft lavender
];

const PAD_LEFT=148, PAD_RIGHT=30, PAD_TOP=60, PAD_BOTTOM=88, SCORE_COUNT=5;
const CELL_GAP=4;
let W,H,PLOT_W,PLOT_H,ROW_H,SCORE_W;
let hoveredCell=null;

// ── 3. SETUP ──────────────────────────────────────────────────
function setup(){
  W=windowWidth; H=windowHeight;
  createCanvas(W,H);
  textFont('monospace');
  noLoop();
  recalc();
}
function windowResized(){
  W=windowWidth; H=windowHeight;
  resizeCanvas(W,H); recalc(); redraw();
}
function recalc(){
  PLOT_W=W-PAD_LEFT-PAD_RIGHT;
  PLOT_H=H-PAD_TOP-PAD_BOTTOM;
  ROW_H=PLOT_H/TAG_ROWS.length;
  SCORE_W=PLOT_W/SCORE_COUNT;
}

// ── 4. DATA HELPERS ───────────────────────────────────────────
function cellItems(si,tagRow){
  return (RAW[si]||[]).filter(d=>(TAG_MATCH[tagRow]||[tagRow]).includes(d.tags));
}
function globalMax(){
  let mx=1;
  for(let si=1;si<=SCORE_COUNT;si++)
    TAG_ROWS.forEach(t=>{const n=cellItems(si,t).length;if(n>mx)mx=n;});
  return mx;
}

// ── 5. DRAW ───────────────────────────────────────────────────
function draw(){
  background(10,12,18);
  drawHeatmap();
  drawTagGrid();
  drawScoreAxis();
  drawTitle();
  drawPopup();
}

function drawHeatmap(){
  const gmax=globalMax();
  const g=CELL_GAP;
  for(let si=1;si<=SCORE_COUNT;si++){
    const [br,bg,bb]=BASE_COLORS[si-1];
    for(let ti=0;ti<TAG_ROWS.length;ti++){
      const items=cellItems(si,TAG_ROWS[ti]);
      const cnt=items.length;
      const cx=PAD_LEFT+(si-1)*SCORE_W+g/2;
      const cy=PAD_TOP+ti*ROW_H+g/2;
      const cw=SCORE_W-g, ch=ROW_H-g;
      const isHov=hoveredCell&&hoveredCell.si===si&&hoveredCell.ti===ti;

      noStroke();
      if(cnt===0){
        fill(20,22,32,isHov?90:55);
        rect(cx,cy,cw,ch,5);
      } else {
        const intensity=pow(cnt/gmax, 0.45);
        fill(lerp(br*0.15,br,intensity), lerp(bg*0.15,bg,intensity), lerp(bb*0.15,bb,intensity), map(intensity,0,1,155,255));
        rect(cx,cy,cw,ch,5);
        if(isHov){noFill();stroke(255,255,255,150);strokeWeight(2);rect(cx,cy,cw,ch,5);noStroke();}
        fill(255,255,255,map(intensity,0,1,180,255));
        textSize(12);textAlign(CENTER,CENTER);
        text(cnt,cx+cw/2,cy+ch/2);
      }
    }
  }
}

// ── Tag grid ──────────────────────────────────────────────────
function drawTagGrid(){
  const NT=TAG_ROWS.length;
  for(let ti=0;ti<=NT;ti++){
    const y=PAD_TOP+ti*ROW_H;
    const isBot=(ti===NT);
    strokeWeight(isBot?1.0:0.5);
    stroke(isBot?color(90,95,120):color(45,50,68));
    drawingContext.setLineDash(isBot?[]:[4,7]);
    line(PAD_LEFT,y,W-PAD_RIGHT,y);
    drawingContext.setLineDash([]);
    if(ti<NT){
      noStroke();fill(155,160,180);textSize(11);textAlign(RIGHT,CENTER);
      text(TAG_ROWS[ti],PAD_LEFT-10,PAD_TOP+ti*ROW_H+ROW_H/2);
    }
  }
}

// ── Score axis ────────────────────────────────────────────────
function drawScoreAxis(){
  for(let si=0;si<=SCORE_COUNT;si++){
    const x=PAD_LEFT+si*SCORE_W;
    strokeWeight(si===0?1.3:0.6);
    stroke(si===0?color(110,115,145):color(45,50,68));
    drawingContext.setLineDash(si===0?[]:[4,7]);
    line(x,PAD_TOP,x,PAD_TOP+PLOT_H);
    drawingContext.setLineDash([]);
  }
  for(let si=0;si<SCORE_COUNT;si++){
    const lx=PAD_LEFT+si*SCORE_W+SCORE_W/2;
    const ly=PAD_TOP+PLOT_H+16;
    noStroke();
    fill(160,165,185);textSize(12);textAlign(CENTER,TOP);text(SCORE_LABELS[si][0],lx,ly);
    fill(100,105,130);textSize(10);text(SCORE_LABELS[si][1],lx,ly+18);
  }
}

// ── 6. HOVER ──────────────────────────────────────────────────
function mouseMoved(){
  hoveredCell=null;
  const mx=mouseX,my=mouseY;
  if(mx<PAD_LEFT||mx>PAD_LEFT+PLOT_W||my<PAD_TOP||my>PAD_TOP+PLOT_H){redraw();return;}
  const si=floor((mx-PAD_LEFT)/SCORE_W)+1;
  const ti=floor((my-PAD_TOP)/ROW_H);
  if(si<1||si>SCORE_COUNT||ti<0||ti>=TAG_ROWS.length){redraw();return;}
  hoveredCell={si,ti};redraw();
}
function mouseExited(){hoveredCell=null;redraw();}

// ── 7. POPUP ──────────────────────────────────────────────────
function drawPopup(){
  if(!hoveredCell)return;
  const {si,ti}=hoveredCell;
  const tagRow=TAG_ROWS[ti];
  const items=cellItems(si,tagRow);
  if(items.length===0)return;
  const col=BASE_COLORS[si-1];
  const item=items[floor(items.length/2)];
  const PW=280,PH=80;
  let px=mouseX+18,py=mouseY-14;
  if(px+PW>W-8)px=mouseX-PW-14;
  if(py+PH>H-8)py=H-PH-8;
  if(py<4)py=4;
  noStroke();fill(18,20,30,242);rect(px,py,PW,PH,9);
  fill(col[0],col[1],col[2]);rect(px,py,PW,3,9,9,0,0);
  fill(col[0],col[1],col[2]);textSize(10);textAlign(LEFT,TOP);
  text(tagRow.toUpperCase(),px+12,py+12);
  fill(175,180,200);textSize(10);textAlign(RIGHT,TOP);
  text(items.length+' tracks',px+PW-12,py+12);
  fill(228,230,242);textSize(13);textAlign(LEFT,TOP);
  text(item.track.length>32?item.track.slice(0,30)+'…':item.track,px+12,py+34);
  fill(120,125,155);textSize(11);
  text(item.artist.length>36?item.artist.slice(0,34)+'…':item.artist,px+12,py+56);
  noFill();stroke(col[0],col[1],col[2],65);strokeWeight(0.8);
  rect(px,py,PW,PH,9);noStroke();
}

// ── 8. TITLE ──────────────────────────────────────────────────
function drawTitle(){
  noStroke();fill(195,198,215);textSize(17);textAlign(LEFT,TOP);
  textStyle(BOLD);text('Tag × Emotion Score',PAD_LEFT,18);textStyle(NORMAL);
  stroke(55,60,78);strokeWeight(0.5);
  line(PAD_LEFT,36,W-PAD_RIGHT,36);noStroke();
}