// ── 1. DATA ───────────────────────────────────────────────────
const RAW = {
  1: [{"bpm":80,"tags":"rock","track":"One Day","artist":"Gary Moore"},{"bpm":80,"tags":"rock","track":"Slow Dancing in a Burning Room","artist":"John Mayer"},{"bpm":87,"tags":"rock","track":"Somewhere Only We Know","artist":"Keane"},{"bpm":104,"tags":"pop","track":"This Charming Man","artist":"The Smiths"},{"bpm":119,"tags":"rock","track":"Don't Stop Believin' (2024 Remaster)","artist":"Journey"},{"bpm":123,"tags":"pop","track":"Digital Love","artist":"Daft Punk"},{"bpm":123,"tags":"rock","track":"You Give Love A Bad Name (Live in Zurich, 2000)","artist":"Bon Jovi"}],
  2: [{"bpm":86,"tags":"rock","track":"Take It to the Limit","artist":"Eagles"},{"bpm":115,"tags":"rock","track":"Bad 'n' Ruin","artist":"Faces"},{"bpm":115,"tags":"rock","track":"Bad 'n' Ruin","artist":"Faces"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"}],
  3: [],
  4: [{"bpm":74,"tags":"rock","track":"Hotel California","artist":"Eagles"},{"bpm":82,"tags":"rock","track":"Today","artist":"The Smashing Pumpkins"},{"bpm":85,"tags":"rock","track":"Glad and Sorry","artist":"Faces"},{"bpm":85,"tags":"rock","track":"Glad and Sorry","artist":"Faces"},{"bpm":86,"tags":"rock","track":"Take It to the Limit","artist":"Eagles"},{"bpm":90,"tags":"rock","track":"Open to Ideas","artist":"Faces"},{"bpm":90,"tags":"rock","track":"Open to Ideas","artist":"Faces"},{"bpm":90,"tags":"rock","track":"Open to Ideas","artist":"Faces"},{"bpm":100,"tags":"rock","track":"Flying","artist":"Faces"},{"bpm":108,"tags":"rock","track":"You Can Make Me Dance, Sing or Anything","artist":"Faces"},{"bpm":108,"tags":"rock","track":"You Can Make Me Dance, Sing or Anything","artist":"Faces"},{"bpm":108,"tags":"rock","track":"You Can Make Me Dance, Sing or Anything","artist":"Faces"},{"bpm":108,"tags":"rock","track":"You Can Make Me Dance, Sing or Anything","artist":"Faces"},{"bpm":114,"tags":"rock","track":"Over the Mountain","artist":"Ozzy Osbourne"},{"bpm":115,"tags":"rock","track":"Cindy Incidentally","artist":"Faces"},{"bpm":115,"tags":"rock","track":"Cindy Incidentally","artist":"Faces"},{"bpm":115,"tags":"rock","track":"Cindy Incidentally","artist":"Faces"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"rock","track":"You Only Live Once","artist":"The Strokes"},{"bpm":120,"tags":"blues","track":"Killing Floor","artist":"Slash & Brian Johnson"},{"bpm":120,"tags":"blues","track":"Killing Floor","artist":"Slash & Brian Johnson"},{"bpm":127,"tags":"rock","track":"1979","artist":"The Smashing Pumpkins"},{"bpm":127,"tags":"rock","track":"1979","artist":"The Smashing Pumpkins"},{"bpm":127,"tags":"rock","track":"1979","artist":"The Smashing Pumpkins"},{"bpm":127,"tags":"rock","track":"1979","artist":"The Smashing Pumpkins"},{"bpm":127,"tags":"rock","track":"1979","artist":"The Smashing Pumpkins"},{"bpm":129,"tags":"pop","track":"Pump It Up","artist":"Endor"},{"bpm":135,"tags":"rock","track":"Borstal Boys","artist":"Faces"},{"bpm":135,"tags":"rock","track":"Borstal Boys","artist":"Faces"},{"bpm":135,"tags":"rock","track":"Borstal Boys","artist":"Faces"},{"bpm":135,"tags":"rock","track":"Borstal Boys","artist":"Faces"},{"bpm":135,"tags":"rock","track":"Borstal Boys","artist":"Faces"},{"bpm":135,"tags":"rock","track":"Borstal Boys","artist":"Faces"},{"bpm":135,"tags":"rock","track":"Borstal Boys","artist":"Faces"},{"bpm":135,"tags":"rock","track":"Borstal Boys","artist":"Faces"},{"bpm":142,"tags":"rock","track":"Tell Her You Belong to Me","artist":"Beth Hart & Jeff Beck"},{"bpm":150,"tags":"pop","track":"What the Hell","artist":"Avril Lavigne"},{"bpm":167,"tags":"hip-hop","track":"HISS","artist":"Megan Thee Stallion"},{"bpm":168,"tags":"rock","track":"Johnny B. Goode","artist":"Chuck Berry"},{"bpm":173,"tags":"j-rock","track":"Haikei Shounenyo","artist":"Hump Back"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"}],
  5: [{"bpm":79,"tags":"rock","track":"Mama, I'm Coming Home","artist":"Ozzy Osbourne"},{"bpm":82,"tags":"rock","track":"Ooh La La","artist":"Faces"},{"bpm":82,"tags":"rock","track":"Ooh La La","artist":"Faces"},{"bpm":82,"tags":"rock","track":"Ooh La La","artist":"Faces"},{"bpm":90,"tags":"rock","track":"No Room For Blue","artist":"Marcus King & The Marcus King Band"},{"bpm":112,"tags":"rock","track":"No One Like You (2015 Remaster)","artist":"Scorpions"},{"bpm":115,"tags":"french house","track":"Touch","artist":"Daft Punk & Paul Williams"},{"bpm":115,"tags":"french house","track":"Touch","artist":"Daft Punk & Paul Williams"},{"bpm":115,"tags":"french house","track":"Touch","artist":"Daft Punk & Paul Williams"},{"bpm":117,"tags":"rock","track":"Every Breath You Take","artist":"The Police"},{"bpm":120,"tags":"pop","track":"DAISIES","artist":"Justin Bieber"},{"bpm":140,"tags":"rock","track":"Hound Dog","artist":"Jeff Beck & Jed Leiber"},{"bpm":140,"tags":"rock","track":"Hound Dog (BBC Sessions)","artist":"The Jimi Hendrix Experience"},{"bpm":150,"tags":"rock","track":"Respectable","artist":"The Rolling Stones"},{"bpm":150,"tags":"rock","track":"Big Boys","artist":"Chuck Berry"},{"bpm":154,"tags":"rock","track":"Nightrain","artist":"Guns N' Roses"},{"bpm":155,"tags":"rock","track":"You Could Be Mine","artist":"Guns N' Roses"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"},{"bpm":182,"tags":"rock","track":"Stay with Me","artist":"Faces"}]
};

// ── 2. CONFIG ─────────────────────────────────────────────────
const BPM_BANDS = [
  {min:180,max:210, label:"180-210", tempo:"very fast"},
  {min:160,max:180, label:"160-180", tempo:"fast"},
  {min:140,max:160, label:"140-160", tempo:"upbeat"},
  {min:120,max:140, label:"120-140", tempo:"mid-tempo"},
  {min:100,max:120, label:"100-120", tempo:"moderate"},
  {min:80, max:100, label:"80-100",  tempo:"slow"},
  {min:60, max:80,  label:"60-80",   tempo:"very slow"},
];
const SCORE_LABELS = [
  ["1점","많이 힘들어요"],["2점","조금 힘들어요"],["3점","보통이에요"],
  ["4점","좋아요"],["5점","매우 좋아요"],
];

// 승주 전용 컬러 팔레트 — 차갑고 깊은 색감 (승재의 warm과 대비)
// score 1→5 순서
const BASE_COLORS = [
  [400,  30, 350],   // score1 — steel blue
  [510,  80, 109],   // score2 — deep violet
  [ 30, 165, 135],   // score3 — teal
  [250, 145,  35],   // score4 — amber gold
  [ 70, 187,  80],   // score5 — crimson red
];

const PAD_LEFT=115, PAD_RIGHT=30, PAD_TOP=60, PAD_BOTTOM=88, SCORE_COUNT=5;
const CELL_GAP = 3;
let W,H,PLOT_W,PLOT_H,BAND_H,SCORE_W;
let hoveredCell = null;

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
  BAND_H=PLOT_H/BPM_BANDS.length;
  SCORE_W=PLOT_W/SCORE_COUNT;
}

// ── 4. DATA HELPERS ───────────────────────────────────────────
function bandItems(si){
  const data=RAW[si]||[];
  return BPM_BANDS.map(b=>data.filter(d=>d.bpm>=b.min&&d.bpm<b.max));
}
function globalMax(){
  let mx=1;
  for(let si=1;si<=SCORE_COUNT;si++)
    bandItems(si).forEach(a=>{if(a.length>mx)mx=a.length;});
  return mx;
}

// ── 5. DRAW ───────────────────────────────────────────────────
function draw(){
  background(10,12,18);
  drawHeatmap();
  drawBpmGrid();
  drawScoreAxis();
  drawTitle();
  drawPopup();
}

function drawHeatmap(){
  const gmax=globalMax();
  const g=CELL_GAP;

  for(let si=1;si<=SCORE_COUNT;si++){
    const bands=bandItems(si);
    const [br,bg,bb]=BASE_COLORS[si-1];

    for(let bi=0;bi<BPM_BANDS.length;bi++){
      const cnt=bands[bi].length;
      const cx=PAD_LEFT+(si-1)*SCORE_W+g/2;
      const cy=PAD_TOP+bi*BAND_H+g/2;
      const cw=SCORE_W-g;
      const ch=BAND_H-g;
      const isHovered=hoveredCell&&hoveredCell.si===si&&hoveredCell.bi===bi;

      if(cnt===0){
        noStroke();
        fill(22,25,35,isHovered?80:50);
        rect(cx,cy,cw,ch,4);
      } else {
        const intensity=map(cnt,1,gmax,0.0,1.0);
        const r =lerp(br*0.28,br,intensity);
        const g2=lerp(bg*0.28,bg,intensity);
        const b =lerp(bb*0.28,bb,intensity);
        const alpha=map(intensity,0,1,180,255);

        noStroke();
        fill(r,g2,b,alpha);
        rect(cx,cy,cw,ch,4);

        if(isHovered){
          noFill();
          stroke(255,255,255,120);
          strokeWeight(1.5);
          rect(cx,cy,cw,ch,4);
          noStroke();
        }

        const labelAlpha=map(intensity,0,1,160,255);
        fill(255,255,255,labelAlpha);
        textSize(11); textAlign(CENTER,CENTER);
        text(cnt,cx+cw/2,cy+ch/2);
      }
    }
  }
}

// ── BPM grid ──────────────────────────────────────────────────
function drawBpmGrid(){
  const NB=BPM_BANDS.length;
  for(let bi=0;bi<=NB;bi++){
    const y=PAD_TOP+bi*BAND_H;
    const isBot=(bi===NB);
    strokeWeight(isBot?1.0:0.5);
    stroke(isBot?color(90,95,120):color(45,50,68));
    drawingContext.setLineDash(isBot?[]:[4,7]);
    line(PAD_LEFT,y,W-PAD_RIGHT,y);
    drawingContext.setLineDash([]);
    if(bi<NB){
      const b=BPM_BANDS[bi],ly=y+BAND_H/2;
      noStroke();
      fill(140,145,160); textSize(11); textAlign(RIGHT,CENTER);
      text(b.label,PAD_LEFT-10,ly-8);
      fill(85,90,112); textSize(9);
      text(b.tempo,PAD_LEFT-10,ly+8);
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
    fill(160,165,185); textSize(12); textAlign(CENTER,TOP);
    text(SCORE_LABELS[si][0],lx,ly);
    fill(100,105,130); textSize(10);
    text(SCORE_LABELS[si][1],lx,ly+18);
  }
}

// ── 6. HOVER ──────────────────────────────────────────────────
function mouseMoved(){
  hoveredCell=null;
  const mx=mouseX,my=mouseY;
  if(mx<PAD_LEFT||mx>PAD_LEFT+PLOT_W||my<PAD_TOP||my>PAD_TOP+PLOT_H){redraw();return;}
  const si=floor((mx-PAD_LEFT)/SCORE_W)+1;
  const bi=floor((my-PAD_TOP)/BAND_H);
  if(si<1||si>SCORE_COUNT||bi<0||bi>=BPM_BANDS.length){redraw();return;}
  const items=bandItems(si)[bi];
  const cx=PAD_LEFT+(si-1)*SCORE_W+CELL_GAP/2;
  const cy=PAD_TOP+bi*BAND_H+CELL_GAP/2;
  const cw=SCORE_W-CELL_GAP;
  const ch=BAND_H-CELL_GAP;
  hoveredCell={si,bi,items,cx,cy,cw,ch};
  redraw();
}
function mouseExited(){hoveredCell=null;redraw();}

// ── 7. POPUP ──────────────────────────────────────────────────
function drawPopup(){
  if(!hoveredCell||hoveredCell.items.length===0)return;
  const h=hoveredCell;
  const col=BASE_COLORS[h.si-1];
  const band=BPM_BANDS[h.bi];
  const items=h.items;
  const item=items[floor(items.length/2)];

  const PW=272,PH=100;
  let px=mouseX+18,py=mouseY-14;
  if(px+PW>W-8) px=mouseX-PW-14;
  if(py+PH>H-8) py=H-PH-8;
  if(py<4) py=4;

  noStroke();fill(18,20,30,240);rect(px,py,PW,PH,9);
  fill(col[0],col[1],col[2]);rect(px,py,PW,3,9,9,0,0);
  fill(col[0],col[1],col[2]);textSize(10);textAlign(LEFT,TOP);
  text(item.bpm+' BPM  ·  '+band.tempo,px+12,py+12);
  fill(180,185,205);textSize(10);textAlign(RIGHT,TOP);
  text(items.length+' tracks',px+PW-12,py+12);
  fill(228,230,242);textSize(13);textAlign(LEFT,TOP);
  let trk=item.track.length>30?item.track.slice(0,28)+'…':item.track;
  text(trk,px+12,py+34);
  fill(120,125,155);textSize(11);
  let art=item.artist.length>34?item.artist.slice(0,32)+'…':item.artist;
  text(art,px+12,py+56);
  fill(col[0],col[1],col[2],180);textSize(10);textAlign(LEFT,TOP);
  text(item.tags.trim(),px+12,py+76);
  noFill();stroke(col[0],col[1],col[2],70);strokeWeight(0.8);
  rect(px,py,PW,PH,9);noStroke();
}

// ── 8. TITLE ──────────────────────────────────────────────────
function drawTitle(){
  noStroke();fill(195,198,215);textSize(17);textAlign(LEFT,TOP);
  textStyle(BOLD);
  text('BPM × Emotion Score',PAD_LEFT,18);
  stroke(55,60,78);strokeWeight(0.5);
  line(PAD_LEFT,36,W-PAD_RIGHT,36);noStroke();
}
