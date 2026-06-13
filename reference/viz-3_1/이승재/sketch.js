// ── 1. DATA ───────────────────────────────────────────────────
const RAW = {
  1: [],
  2: [{"bpm":77,"tags":"k-rock","track":"가을 우체국 앞에서","artist":"윤도현"},{"bpm":81,"tags":"hip-hop","track":"Wanksta","artist":"50 Cent"},{"bpm":82,"tags":"pop","track":"Wake Me Up Before You Go-Go","artist":"Wham!"},{"bpm":85,"tags":"hip-hop","track":"Ready To Die (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":91,"tags":"hip-hop","track":"Things Done Changed (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":92,"tags":"hip-hop","track":"What's the Difference (feat. Eminem & Xzibit)","artist":"Dr. Dre"},{"bpm":93,"tags":"hip-hop","track":"Still D.R.E. (feat. Snoop Dogg)","artist":"Dr. Dre"},{"bpm":94,"tags":"k-rock","track":"20 Years","artist":"YB"},{"bpm":94,"tags":"hip-hop","track":"Gimme the Loot (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":94,"tags":"hip-hop","track":"Machine Gun Funk (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":103,"tags":"hip-hop","track":"Straight Outta Compton","artist":"N.W.A."},{"bpm":109,"tags":"pop","track":"Brother Louie","artist":"Modern Talking"},{"bpm":110,"tags":"pop","track":"Geronimo's Cadillac","artist":"Modern Talking"},{"bpm":113,"tags":"pop","track":"Atlantis Is Calling (S.O.S. for Love)","artist":"Modern Talking"},{"bpm":114,"tags":"pop","track":"Cheri Cheri Lady","artist":"Modern Talking"},{"bpm":117,"tags":"pop","track":"You're My Heart, You're My Soul","artist":"Modern Talking"},{"bpm":120,"tags":"classical","track":"Ballade","artist":"Piero Piccioni"},{"bpm":122,"tags":"rock","track":"The Prodigal Sun","artist":"The Black Angels"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":127,"tags":"k-rock","track":"Today Is...","artist":"YB"},{"bpm":128,"tags":"k-rock","track":"Raining Blossom","artist":"YB"},{"bpm":129,"tags":"pop","track":"夢中人","artist":"Faye Wong"},{"bpm":130,"tags":"k-rock","track":"스니커즈","artist":"YB"},{"bpm":130,"tags":"rock","track":"Young Men Dead","artist":"The Black Angels"},{"bpm":132,"tags":"rock","track":"Manipulation","artist":"The Black Angels"},{"bpm":134,"tags":"k-rock","track":"A Flying Butterfly","artist":"YB"},{"bpm":139,"tags":"rock","track":"Black Grease","artist":"The Black Angels"},{"bpm":140,"tags":"k-rock","track":"뚜껑별꽃","artist":"YB"},{"bpm":140,"tags":"k-rock","track":"사랑 Two","artist":"윤도현"},{"bpm":149,"tags":"rock","track":"Empire","artist":"The Black Angels"},{"bpm":153,"tags":"k-pop","track":"Rolla Skates","artist":"조유리"},{"bpm":162,"tags":"k-rock","track":"먼 훗날","artist":"YB"},{"bpm":172,"tags":"hip-hop","track":"Warning (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":180,"tags":"k-rock","track":"박하사탕","artist":"YB"}],
  3: [{"bpm":61,"tags":"classical","track":"Nocturnes, Op. 9: No. 2 in E-Flat Major","artist":"Olga Scheps"},{"bpm":73,"tags":"k-rock","track":"타잔","artist":"윤도현"},{"bpm":73,"tags":"classical","track":"Cello Suite No. 1 in G Major, BWV 1007: I. Prélude","artist":"Yo-Yo Ma"},{"bpm":77,"tags":"k-rock","track":"The Sun","artist":"신중현"},{"bpm":79,"tags":"korean classic","track":"그래 걷자","artist":"김창완"},{"bpm":80,"tags":"hip-hop","track":"ETA","artist":"Dr. Dre, Snoop Dogg, Busta Rhymes & Anderson .Paak"},{"bpm":81,"tags":"k-rock","track":"Long, Long Night","artist":"신중현"},{"bpm":81,"tags":"hip-hop","track":"Somebody's Gotta Die (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":82,"tags":"k-indie","track":"1 - 4 - 3","artist":"백예린"},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":87,"tags":"k hip-hop","track":"헤어지지 못하는 여자, 떠나가지 못하는 남자 (feat. 정인)","artist":"리쌍"},{"bpm":91,"tags":"k-indie","track":"Blue","artist":"백예린"},{"bpm":92,"tags":"k-indie","track":"어느 새 (디깅클럽서울 Version)","artist":"백예린"},{"bpm":92,"tags":"k-indie","track":"산책","artist":"백예린"},{"bpm":93,"tags":"hip-hop","track":"Still D.R.E. (feat. Snoop Dogg)","artist":"Dr. Dre"},{"bpm":93,"tags":"k-rock","track":"매일 그대와","artist":"들국화"},{"bpm":94,"tags":"classical","track":"Piano Sonata in G Major, Hob. XVI:11: II. Andante","artist":"John McCabe"},{"bpm":94,"tags":"hip-hop","track":"Fuck Wit Dre Day (And Everybody's Celebratin')","artist":"Dr. Dre"},{"bpm":94,"tags":"hip-hop","track":"Hypnotize","artist":"The Notorious B.I.G."},{"bpm":101,"tags":"k-rock","track":"미인","artist":"신중현"},{"bpm":101,"tags":"classical","track":"Symphony No. 3 in F Major, Op. 90: III. Poco Allegretto","artist":"Berlin Philharmonic & Nikolaus Harnoncourt"},{"bpm":102,"tags":"k-rock","track":"내게 와 줘","artist":"YB"},{"bpm":103,"tags":"classical","track":"12 Études, Op. 10: No. 12 in C Minor \"Revolutionary\"","artist":"임윤찬"},{"bpm":109,"tags":"soul","track":"War","artist":"Edwin Starr"},{"bpm":110,"tags":"k hip-hop","track":"민초의 난","artist":"MC Sniper"},{"bpm":112,"tags":"korean classic","track":"고추잠자리","artist":"조용필"},{"bpm":113,"tags":"classical","track":"String Quartet No. 12 in F major, Op. 96 \"American\": I. Allegro ma non troppo","artist":"Vlach Quartet Prague"},{"bpm":119,"tags":"classical","track":"Symphony No. 104 in D Major, 'London': I. Adagio - Allegro","artist":"Nikolaus Harnoncourt & Royal Concertgebouw Orchestra"},{"bpm":120,"tags":"k-pop","track":"에잇 (Feat. SUGA)","artist":"아이유"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":124,"tags":"k-rock","track":"너를 보내고 Ⅱ","artist":"윤도현"},{"bpm":124,"tags":"k-rock","track":"미스터리","artist":"YB"},{"bpm":125,"tags":"korean classic","track":"불 좀 켜주세요","artist":"배따라기"},{"bpm":126,"tags":"rock","track":"T.N.T.","artist":"AC/DC"},{"bpm":127,"tags":"rock","track":"You Shook Me All Night Long","artist":"AC/DC"},{"bpm":128,"tags":"k-pop","track":"보고 싶다","artist":"김범수"},{"bpm":129,"tags":"pop","track":"夢中人","artist":"Faye Wong"},{"bpm":129,"tags":"k-rock","track":"이 밤을 다시 한번","artist":"조하문"},{"bpm":131,"tags":"korean classic","track":"빗속의 여인","artist":"장현"},{"bpm":133,"tags":"classical","track":"Pieces de clavecin, Book 3: Le Tic-Toc-Choc Ou Les Maillotins (18e Ordre)","artist":"Alexandre Tharaud"},{"bpm":135,"tags":"k-rock","track":"아름다운 강산","artist":"신중현"},{"bpm":136,"tags":"k-indie","track":"310","artist":"백예린"},{"bpm":136,"tags":"k-rock","track":"오 필승 코리아","artist":"YB"},{"bpm":138,"tags":"k-indie","track":"아주 오래된 기억","artist":"백예린"},{"bpm":140,"tags":"korean classic","track":"늦기전에","artist":"김추자"},{"bpm":140,"tags":"k-rock","track":"사랑 Two","artist":"윤도현"},{"bpm":141,"tags":"rock","track":"Shoot to Thrill","artist":"AC/DC"},{"bpm":148,"tags":"k-rock","track":"비상","artist":"윤도현"},{"bpm":180,"tags":"k-rock","track":"박하사탕","artist":"YB"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"}],
  4: [{"bpm":77,"tags":"hip-hop","track":"Life We Live (feat. Namond Lumpkin & Edgar Fletcher)","artist":"Project Pat"},{"bpm":80,"tags":"hip-hop","track":"ETA","artist":"Dr. Dre, Snoop Dogg, Busta Rhymes & Anderson .Paak"},{"bpm":81,"tags":"hip-hop","track":"Wanksta","artist":"50 Cent"},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":84,"tags":"hip-hop","track":"LET 'EM KNOW","artist":"T.I."},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":92,"tags":"k-pop","track":"미인 (Feat. Balming Tiger)","artist":"아이유"},{"bpm":92,"tags":"k-indie","track":"어느 새 (디깅클럽서울 Version)","artist":"백예린"},{"bpm":92,"tags":"k-pop","track":"미인 (Feat. Balming Tiger)","artist":"아이유"},{"bpm":92,"tags":"hip-hop","track":"What's the Difference (feat. Eminem & Xzibit)","artist":"Dr. Dre"},{"bpm":95,"tags":"hip-hop","track":"Express Yourself","artist":"N.W.A."},{"bpm":95,"tags":"hip-hop","track":"Nuthin' But a \"G\" Thang","artist":"Dr. Dre & Snoop Dogg"},{"bpm":101,"tags":"hip-hop","track":"The Message (Extended Version)","artist":"The Furious Five & Grandmaster Flash"},{"bpm":101,"tags":"hip-hop","track":"The Message (Extended Version)","artist":"The Furious Five & Grandmaster Flash"},{"bpm":101,"tags":"hip-hop","track":"The Message (Extended Version)","artist":"The Furious Five & Grandmaster Flash"},{"bpm":101,"tags":"hip-hop","track":"Check Yo Self (Remix)","artist":"Ice Cube"},{"bpm":103,"tags":"hip-hop","track":"The Adventures Of Grandmaster Himself","artist":"Grandmaster Flash"},{"bpm":103,"tags":"hip-hop","track":"The Adventures Of Grandmaster Himself","artist":"Grandmaster Flash"},{"bpm":109,"tags":"soul","track":"War","artist":"Edwin Starr"},{"bpm":110,"tags":"k hip-hop","track":"민초의 난","artist":"MC Sniper"},{"bpm":110,"tags":"k hip-hop","track":"민초의 난","artist":"MC Sniper"},{"bpm":110,"tags":"hip-hop","track":"100 Miles And Runnin'","artist":"N.W.A."},{"bpm":118,"tags":"k-pop","track":"러브 쉿!","artist":"조유리"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":120,"tags":"k-pop","track":"에잇 (Feat. SUGA)","artist":"아이유"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":120,"tags":"k-pop","track":"에잇 (Feat. SUGA)","artist":"아이유"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":120,"tags":"classical","track":"Ballade","artist":"Piero Piccioni"},{"bpm":120,"tags":"k-rock","track":"걷고, 걷고","artist":"들국화"},{"bpm":123,"tags":"k-pop","track":"TAXI","artist":"조유리"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":124,"tags":"rock","track":"Bad Reputation","artist":"Thin Lizzy"},{"bpm":124,"tags":"k-indie","track":"Antifreeze","artist":"백예린"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":125,"tags":"k-pop","track":"GLASSY","artist":"조유리"},{"bpm":125,"tags":"hip-hop","track":"Message II (Survival) (feat. Melle Mel & Duke Bootee)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":125,"tags":"k-pop","track":"GLASSY","artist":"조유리"},{"bpm":125,"tags":"hip-hop","track":"Message II (Survival) (feat. Melle Mel & Duke Bootee)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":125,"tags":"hip-hop","track":"Message II (Survival) (feat. Melle Mel & Duke Bootee)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":125,"tags":"k-pop","track":"GLASSY","artist":"조유리"},{"bpm":129,"tags":"pop","track":"夢中人","artist":"Faye Wong"},{"bpm":131,"tags":"hip-hop","track":"The Recipe (feat. Dr. Dre)","artist":"Kendrick Lamar"},{"bpm":134,"tags":"rock","track":"Thunderstruck","artist":"AC/DC"},{"bpm":153,"tags":"k-pop","track":"Rolla Skates","artist":"조유리"},{"bpm":180,"tags":"hip-hop","track":"New York, New York (Extended Mix)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":180,"tags":"k-rock","track":"님을 찾으면","artist":"들국화"},{"bpm":180,"tags":"hip-hop","track":"New York, New York (Extended Mix)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"},{"bpm":186,"tags":"r&b","track":"Starboy (feat. Daft Punk)","artist":"The Weeknd"}],
  5: [{"bpm":77,"tags":"k-rock","track":"가을 우체국 앞에서","artist":"윤도현"},{"bpm":77,"tags":"k-rock","track":"가을 우체국 앞에서","artist":"윤도현"},{"bpm":77,"tags":"k-rock","track":"오 그대는 아름다운 여인","artist":"들국화"},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":93,"tags":"k-rock","track":"매일 그대와","artist":"들국화"},{"bpm":93,"tags":"k-rock","track":"매일 그대와","artist":"들국화"},{"bpm":94,"tags":"k-rock","track":"20 Years","artist":"YB"},{"bpm":96,"tags":"hip-hop","track":"Bitch Please 2 (Feat. Dr. Dre, Snoop Dogg, Alvin Joiner & Nate Dogg)","artist":"Eminem"},{"bpm":96,"tags":"k-rock","track":"그것만이 내 세상","artist":"들국화"},{"bpm":102,"tags":"k-rock","track":"제발","artist":"들국화"},{"bpm":103,"tags":"hip-hop","track":"Straight Outta Compton","artist":"N.W.A."},{"bpm":105,"tags":"k-rock","track":"제주도의 푸른밤","artist":"들국화"},{"bpm":108,"tags":"k-rock","track":"사랑한후에","artist":"들국화"},{"bpm":110,"tags":"k hip-hop","track":"민초의 난","artist":"MC Sniper"},{"bpm":118,"tags":"k-pop","track":"러브 쉿!","artist":"조유리"},{"bpm":120,"tags":"k-pop","track":"에잇 (Feat. SUGA)","artist":"아이유"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":122,"tags":"rock","track":"The Prodigal Sun","artist":"The Black Angels"},{"bpm":122,"tags":"rock","track":"The Prodigal Sun","artist":"The Black Angels"},{"bpm":123,"tags":"k-rock","track":"상남자","artist":"YB"},{"bpm":125,"tags":"k-pop","track":"GLASSY","artist":"조유리"},{"bpm":128,"tags":"k-rock","track":"Raining Blossom","artist":"YB"},{"bpm":129,"tags":"pop","track":"夢中人","artist":"Faye Wong"},{"bpm":130,"tags":"k-rock","track":"스니커즈","artist":"YB"},{"bpm":139,"tags":"rock","track":"Black Grease","artist":"The Black Angels"},{"bpm":139,"tags":"rock","track":"Black Grease","artist":"The Black Angels"},{"bpm":140,"tags":"k-rock","track":"사랑 Two","artist":"윤도현"},{"bpm":153,"tags":"k-pop","track":"Rolla Skates","artist":"조유리"},{"bpm":180,"tags":"k-rock","track":"박하사탕","artist":"YB"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"}]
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
// base hue colors per score — photo-matched palette
const BASE_COLORS = [
  [201,106, 26],   // score1 — burnt orange  (rock)
  [ 75,168,200],   // score2 — sky blue      (indie)
  [142,111,176],   // score3 — muted violet  (electronic)
  [194, 84,122],   // score4 — rose pink     (hip-hop)
  [ 62,168,122],   // score5 — sage green    (blues)
];

const PAD_LEFT=115, PAD_RIGHT=30, PAD_TOP=60, PAD_BOTTOM=88, SCORE_COUNT=5;
const CELL_GAP = 3;   // gap between cells (px)
let W,H,PLOT_W,PLOT_H,BAND_H,SCORE_W;
let hoveredCell = null;  // {si, bi, items, cx, cy, cw, ch}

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
  const gmax = globalMax();
  const g    = CELL_GAP;

  for(let si=1; si<=SCORE_COUNT; si++){
    const bands  = bandItems(si);
    const [br,bg,bb] = BASE_COLORS[si-1];

    for(let bi=0; bi<BPM_BANDS.length; bi++){
      const cnt = bands[bi].length;

      // cell bounds (with gap)
      const cx = PAD_LEFT + (si-1)*SCORE_W + g/2;
      const cy = PAD_TOP  + bi*BAND_H      + g/2;
      const cw = SCORE_W  - g;
      const ch = BAND_H   - g;

      const isHovered = hoveredCell &&
                        hoveredCell.si===si && hoveredCell.bi===bi;

      if(cnt === 0){
        // empty cell — very dim background
        noStroke();
        fill(22, 25, 35, isHovered ? 80 : 50);
        rect(cx, cy, cw, ch, 4);
      } else {
        // intensity: 0.0 (1 track) → 1.0 (max tracks)
        const intensity = map(cnt, 1, gmax, 0.0, 1.0);
        // min color = 28% of base (clearly visible on dark bg)
        // max color = full base color, fully opaque
        const r  = lerp(br * 0.28, br, intensity);
        const g2 = lerp(bg * 0.28, bg, intensity);
        const b  = lerp(bb * 0.28, bb, intensity);
        const alpha = map(intensity, 0, 1, 180, 255);

        noStroke();
        fill(r, g2, b, alpha);
        rect(cx, cy, cw, ch, 4);

        // hover highlight border
        if(isHovered){
          noFill();
          stroke(255,255,255,120);
          strokeWeight(1.5);
          rect(cx, cy, cw, ch, 4);
          noStroke();
        }

        // count label — white text, opacity tied to intensity
        const labelAlpha = map(intensity, 0.12, 1.0, 140, 255);
        fill(251,251,251, labelAlpha);
        textSize(11);
        textAlign(CENTER, CENTER);
        text(cnt, cx+cw/2, cy+ch/2);
      }
    }
  }
}

// ── BPM grid: bottom line solid, rest dotted ──────────────────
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
      const b=BPM_BANDS[bi], ly=y+BAND_H/2;
      noStroke();
      fill(140,145,160); textSize(11); textAlign(RIGHT,CENTER);
      text(b.label,PAD_LEFT-10,ly-8);
      fill(85,90,112); textSize(9);
      text(b.tempo,PAD_LEFT-10,ly+8);
    }
  }
}

// ── Score axis: leftmost solid, rest dotted ───────────────────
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
  hoveredCell = null;
  const mx=mouseX, my=mouseY;
  if(mx<PAD_LEFT||mx>PAD_LEFT+PLOT_W||my<PAD_TOP||my>PAD_TOP+PLOT_H){redraw();return;}

  const si = floor((mx-PAD_LEFT)/SCORE_W)+1;
  const bi = floor((my-PAD_TOP)/BAND_H);
  if(si<1||si>SCORE_COUNT||bi<0||bi>=BPM_BANDS.length){redraw();return;}

  const items = bandItems(si)[bi];
  const cx = PAD_LEFT+(si-1)*SCORE_W+CELL_GAP/2;
  const cy = PAD_TOP+bi*BAND_H+CELL_GAP/2;
  const cw = SCORE_W-CELL_GAP;
  const ch = BAND_H-CELL_GAP;

  hoveredCell = {si, bi, items, cx, cy, cw, ch};
  redraw();
}
function mouseExited(){hoveredCell=null;redraw();}

// ── 7. POPUP ──────────────────────────────────────────────────
function drawPopup(){
  if(!hoveredCell||hoveredCell.items.length===0) return;

  const h   = hoveredCell;
  const col = BASE_COLORS[h.si-1];
  const band= BPM_BANDS[h.bi];

  // pick middle track to display
  const items = h.items;
  const item  = items[floor(items.length/2)];

  const PW=272, PH=100;
  let px = mouseX+18, py = mouseY-14;
  if(px+PW>W-8)  px = mouseX-PW-14;
  if(py+PH>H-8)  py = H-PH-8;
  if(py<4)        py = 4;

  // background
  noStroke();
  fill(18,20,30,240);
  rect(px,py,PW,PH,9);

  // top color bar
  fill(col[0],col[1],col[2]);
  rect(px,py,PW,3,9,9,0,0);

  // BPM range badge
  fill(col[0],col[1],col[2]);
  textSize(10); textAlign(LEFT,TOP);
  text(item.bpm+' BPM  ·  '+band.tempo, px+12, py+12);

  // count badge
  fill(180,185,205);
  textSize(10); textAlign(RIGHT,TOP);
  text(items.length+' tracks', px+PW-12, py+12);

  // track
  fill(228,230,242);
  textSize(13); textAlign(LEFT,TOP);
  let trk = item.track.length>30 ? item.track.slice(0,28)+'…' : item.track;
  text(trk, px+12, py+34);

  // artist
  fill(120,125,155);
  textSize(11);
  let art = item.artist.length>34 ? item.artist.slice(0,32)+'…' : item.artist;
  text(art, px+12, py+56);

  // tags
  fill(col[0],col[1],col[2],180);
  textSize(10); textAlign(LEFT,TOP);
  text(item.tags, px+12, py+76);

  // border
  noFill();
  stroke(col[0],col[1],col[2],70);
  strokeWeight(0.8);
  rect(px,py,PW,PH,9);
  noStroke();
}

// ── 8. TITLE ──────────────────────────────────────────────────
function drawTitle(){
  noStroke();
  fill(195,198,215); textSize(17); textAlign(LEFT,TOP);
  textStyle(BOLD);
  text('BPM × Emotion Score', PAD_LEFT, 18);
  stroke(251,251,251); strokeWeight(0.5);
  line(PAD_LEFT,36,W-PAD_RIGHT,36);
  noStroke();
}

