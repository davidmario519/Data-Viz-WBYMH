// ═══════════════════════════════════════════════════════════
//  승재 Tag × Emotion Score — Heatmap
//  p5.js Web Editor  |  sketch.js
// ═══════════════════════════════════════════════════════════

// ── 1. DATA ───────────────────────────────────────────────────
const RAW = {
  1: [],
  2: [{"bpm":77,"tags":"k-rock","track":"가을 우체국 앞에서","artist":"윤도현"},{"bpm":81,"tags":"hip-hop","track":"Wanksta","artist":"50 Cent"},{"bpm":82,"tags":"pop","track":"Wake Me Up Before You Go-Go","artist":"Wham!"},{"bpm":85,"tags":"hip-hop","track":"Ready To Die (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":91,"tags":"hip-hop","track":"Things Done Changed (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":92,"tags":"hip-hop","track":"What's the Difference (feat. Eminem & Xzibit)","artist":"Dr. Dre"},{"bpm":93,"tags":"hip-hop","track":"Still D.R.E. (feat. Snoop Dogg)","artist":"Dr. Dre"},{"bpm":94,"tags":"k-rock","track":"20 Years","artist":"YB"},{"bpm":94,"tags":"hip-hop","track":"Gimme the Loot (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":94,"tags":"hip-hop","track":"Machine Gun Funk (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":103,"tags":"hip-hop","track":"Straight Outta Compton","artist":"N.W.A."},{"bpm":109,"tags":"pop","track":"Brother Louie","artist":"Modern Talking"},{"bpm":110,"tags":"pop","track":"Geronimo's Cadillac","artist":"Modern Talking"},{"bpm":113,"tags":"pop","track":"Atlantis Is Calling (S.O.S. for Love)","artist":"Modern Talking"},{"bpm":114,"tags":"pop","track":"Cheri Cheri Lady","artist":"Modern Talking"},{"bpm":117,"tags":"pop","track":"You're My Heart, You're My Soul","artist":"Modern Talking"},{"bpm":120,"tags":"classical","track":"Ballade","artist":"Piero Piccioni"},{"bpm":122,"tags":"rock","track":"The Prodigal Sun","artist":"The Black Angels"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":127,"tags":"k-rock","track":"Today Is...","artist":"YB"},{"bpm":128,"tags":"k-rock","track":"Raining Blossom","artist":"YB"},{"bpm":129,"tags":"pop","track":"夢中人","artist":"Faye Wong"},{"bpm":130,"tags":"k-rock","track":"스니커즈","artist":"YB"},{"bpm":130,"tags":"rock","track":"Young Men Dead","artist":"The Black Angels"},{"bpm":132,"tags":"rock","track":"Manipulation","artist":"The Black Angels"},{"bpm":134,"tags":"k-rock","track":"A Flying Butterfly","artist":"YB"},{"bpm":139,"tags":"rock","track":"Black Grease","artist":"The Black Angels"},{"bpm":140,"tags":"k-rock","track":"뚜껑별꽃","artist":"YB"},{"bpm":140,"tags":"k-rock","track":"사랑 Two","artist":"윤도현"},{"bpm":149,"tags":"rock","track":"Empire","artist":"The Black Angels"},{"bpm":153,"tags":"k-pop","track":"Rolla Skates","artist":"조유리"},{"bpm":162,"tags":"k-rock","track":"먼 훗날","artist":"YB"},{"bpm":172,"tags":"hip-hop","track":"Warning (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":180,"tags":"k-rock","track":"박하사탕","artist":"YB"}],
  3: [{"bpm":61,"tags":"classical","track":"Nocturnes, Op. 9: No. 2 in E-Flat Major","artist":"Olga Scheps"},{"bpm":73,"tags":"k-rock","track":"타잔","artist":"윤도현"},{"bpm":73,"tags":"classical","track":"Cello Suite No. 1 in G Major, BWV 1007: I. Prélude","artist":"Yo-Yo Ma"},{"bpm":77,"tags":"k-rock","track":"The Sun","artist":"신중현"},{"bpm":79,"tags":"korean classic","track":"그래 걷자","artist":"김창완"},{"bpm":80,"tags":"hip-hop","track":"ETA","artist":"Dr. Dre, Snoop Dogg, Busta Rhymes & Anderson .Paak"},{"bpm":81,"tags":"k-rock","track":"Long, Long Night","artist":"신중현"},{"bpm":81,"tags":"hip-hop","track":"Somebody's Gotta Die (2005 Remaster)","artist":"The Notorious B.I.G."},{"bpm":82,"tags":"k-indie","track":"1 - 4 - 3","artist":"백예린"},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":87,"tags":"k hip-hop","track":"헤어지지 못하는 여자, 떠나가지 못하는 남자 (feat. 정인)","artist":"리쌍"},{"bpm":91,"tags":"k-indie","track":"Blue","artist":"백예린"},{"bpm":92,"tags":"k-indie","track":"어느 새 (디깅클럽서울 Version)","artist":"백예린"},{"bpm":92,"tags":"k-indie","track":"산책","artist":"백예린"},{"bpm":93,"tags":"hip-hop","track":"Still D.R.E. (feat. Snoop Dogg)","artist":"Dr. Dre"},{"bpm":93,"tags":"k-rock","track":"매일 그대와","artist":"들국화"},{"bpm":94,"tags":"classical","track":"Piano Sonata in G Major, Hob. XVI:11: II. Andante","artist":"John McCabe"},{"bpm":94,"tags":"hip-hop","track":"Fuck Wit Dre Day (And Everybody's Celebratin')","artist":"Dr. Dre"},{"bpm":94,"tags":"hip-hop","track":"Hypnotize","artist":"The Notorious B.I.G."},{"bpm":101,"tags":"k-rock","track":"미인","artist":"신중현"},{"bpm":101,"tags":"classical","track":"Symphony No. 3 in F Major, Op. 90: III. Poco Allegretto","artist":"Berlin Philharmonic & Nikolaus Harnoncourt"},{"bpm":102,"tags":"k-rock","track":"내게 와 줘","artist":"YB"},{"bpm":103,"tags":"classical","track":"12 Études, Op. 10: No. 12 in C Minor \"Revolutionary\"","artist":"임윤찬"},{"bpm":109,"tags":"soul","track":"War","artist":"Edwin Starr"},{"bpm":110,"tags":"k hip-hop","track":"민초의 난","artist":"MC Sniper"},{"bpm":112,"tags":"korean classic","track":"고추잠자리","artist":"조용필"},{"bpm":113,"tags":"classical","track":"String Quartet No. 12 in F major, Op. 96 \"American\": I. Allegro ma non troppo","artist":"Vlach Quartet Prague"},{"bpm":119,"tags":"classical","track":"Symphony No. 104 in D Major, 'London': I. Adagio - Allegro","artist":"Nikolaus Harnoncourt & Royal Concertgebouw Orchestra"},{"bpm":120,"tags":"k-pop","track":"에잇 (Feat. SUGA)","artist":"아이유"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":124,"tags":"k-rock","track":"너를 보내고 Ⅱ","artist":"윤도현"},{"bpm":124,"tags":"k-rock","track":"미스터리","artist":"YB"},{"bpm":125,"tags":"korean classic","track":"불 좀 켜주세요","artist":"배따라기"},{"bpm":126,"tags":"rock","track":"T.N.T.","artist":"AC/DC"},{"bpm":127,"tags":"rock","track":"You Shook Me All Night Long","artist":"AC/DC"},{"bpm":128,"tags":"k-pop","track":"보고 싶다","artist":"김범수"},{"bpm":129,"tags":"pop","track":"夢中人","artist":"Faye Wong"},{"bpm":129,"tags":"k-rock","track":"이 밤을 다시 한번","artist":"조하문"},{"bpm":131,"tags":"korean classic","track":"빗속의 여인","artist":"장현"},{"bpm":133,"tags":"classical","track":"Pieces de clavecin, Book 3: Le Tic-Toc-Choc Ou Les Maillotins (18e Ordre)","artist":"Alexandre Tharaud"},{"bpm":135,"tags":"k-rock","track":"아름다운 강산","artist":"신중현"},{"bpm":136,"tags":"k-indie","track":"310","artist":"백예린"},{"bpm":136,"tags":"k-rock","track":"오 필승 코리아","artist":"YB"},{"bpm":138,"tags":"k-indie","track":"아주 오래된 기억","artist":"백예린"},{"bpm":140,"tags":"korean classic","track":"늦기전에","artist":"김추자"},{"bpm":140,"tags":"k-rock","track":"사랑 Two","artist":"윤도현"},{"bpm":141,"tags":"rock","track":"Shoot to Thrill","artist":"AC/DC"},{"bpm":148,"tags":"k-rock","track":"비상","artist":"윤도현"},{"bpm":180,"tags":"k-rock","track":"박하사탕","artist":"YB"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"}],
  4: [{"bpm":77,"tags":"hip-hop","track":"Life We Live (feat. Namond Lumpkin & Edgar Fletcher)","artist":"Project Pat"},{"bpm":80,"tags":"hip-hop","track":"ETA","artist":"Dr. Dre, Snoop Dogg, Busta Rhymes & Anderson .Paak"},{"bpm":81,"tags":"hip-hop","track":"Wanksta","artist":"50 Cent"},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":84,"tags":"hip-hop","track":"LET 'EM KNOW","artist":"T.I."},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":92,"tags":"k-pop","track":"미인 (Feat. Balming Tiger)","artist":"아이유"},{"bpm":92,"tags":"k-indie","track":"어느 새 (디깅클럽서울 Version)","artist":"백예린"},{"bpm":92,"tags":"k-pop","track":"미인 (Feat. Balming Tiger)","artist":"아이유"},{"bpm":92,"tags":"hip-hop","track":"What's the Difference (feat. Eminem & Xzibit)","artist":"Dr. Dre"},{"bpm":95,"tags":"hip-hop","track":"Express Yourself","artist":"N.W.A."},{"bpm":95,"tags":"hip-hop","track":"Nuthin' But a \"G\" Thang","artist":"Dr. Dre & Snoop Dogg"},{"bpm":101,"tags":"hip-hop","track":"The Message (Extended Version)","artist":"The Furious Five & Grandmaster Flash"},{"bpm":101,"tags":"hip-hop","track":"The Message (Extended Version)","artist":"The Furious Five & Grandmaster Flash"},{"bpm":101,"tags":"hip-hop","track":"The Message (Extended Version)","artist":"The Furious Five & Grandmaster Flash"},{"bpm":101,"tags":"hip-hop","track":"Check Yo Self (Remix)","artist":"Ice Cube"},{"bpm":103,"tags":"hip-hop","track":"The Adventures Of Grandmaster Himself","artist":"Grandmaster Flash"},{"bpm":103,"tags":"hip-hop","track":"The Adventures Of Grandmaster Himself","artist":"Grandmaster Flash"},{"bpm":109,"tags":"soul","track":"War","artist":"Edwin Starr"},{"bpm":110,"tags":"k hip-hop","track":"민초의 난","artist":"MC Sniper"},{"bpm":110,"tags":"k hip-hop","track":"민초의 난","artist":"MC Sniper"},{"bpm":110,"tags":"hip-hop","track":"100 Miles And Runnin'","artist":"N.W.A."},{"bpm":118,"tags":"k-pop","track":"러브 쉿!","artist":"조유리"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":120,"tags":"k-pop","track":"에잇 (Feat. SUGA)","artist":"아이유"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":120,"tags":"k-pop","track":"에잇 (Feat. SUGA)","artist":"아이유"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":120,"tags":"classical","track":"Ballade","artist":"Piero Piccioni"},{"bpm":120,"tags":"k-rock","track":"걷고, 걷고","artist":"들국화"},{"bpm":123,"tags":"k-pop","track":"TAXI","artist":"조유리"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":124,"tags":"rock","track":"Bad Reputation","artist":"Thin Lizzy"},{"bpm":124,"tags":"k-indie","track":"Antifreeze","artist":"백예린"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":124,"tags":"soul","track":"I Can See Clearly Now","artist":"Johnny Nash"},{"bpm":125,"tags":"k-pop","track":"GLASSY","artist":"조유리"},{"bpm":125,"tags":"hip-hop","track":"Message II (Survival) (feat. Melle Mel & Duke Bootee)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":125,"tags":"k-pop","track":"GLASSY","artist":"조유리"},{"bpm":125,"tags":"hip-hop","track":"Message II (Survival) (feat. Melle Mel & Duke Bootee)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":125,"tags":"hip-hop","track":"Message II (Survival) (feat. Melle Mel & Duke Bootee)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":125,"tags":"k-pop","track":"GLASSY","artist":"조유리"},{"bpm":129,"tags":"pop","track":"夢中人","artist":"Faye Wong"},{"bpm":131,"tags":"hip-hop","track":"The Recipe (feat. Dr. Dre)","artist":"Kendrick Lamar"},{"bpm":134,"tags":"rock","track":"Thunderstruck","artist":"AC/DC"},{"bpm":153,"tags":"k-pop","track":"Rolla Skates","artist":"조유리"},{"bpm":180,"tags":"hip-hop","track":"New York, New York (Extended Mix)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":180,"tags":"k-rock","track":"님을 찾으면","artist":"들국화"},{"bpm":180,"tags":"hip-hop","track":"New York, New York (Extended Mix)","artist":"Grandmaster Flash & The Furious Five"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"},{"bpm":186,"tags":"r&b","track":"Starboy (feat. Daft Punk)","artist":"The Weeknd"}],
  5: [{"bpm":77,"tags":"k-rock","track":"가을 우체국 앞에서","artist":"윤도현"},{"bpm":77,"tags":"k-rock","track":"가을 우체국 앞에서","artist":"윤도현"},{"bpm":77,"tags":"k-rock","track":"오 그대는 아름다운 여인","artist":"들국화"},{"bpm":84,"tags":"k hip-hop","track":"내가 웃는게 아니야","artist":"리쌍"},{"bpm":93,"tags":"k-rock","track":"매일 그대와","artist":"들국화"},{"bpm":93,"tags":"k-rock","track":"매일 그대와","artist":"들국화"},{"bpm":94,"tags":"k-rock","track":"20 Years","artist":"YB"},{"bpm":96,"tags":"hip-hop","track":"Bitch Please 2 (Feat. Dr. Dre, Snoop Dogg, Alvin Joiner & Nate Dogg)","artist":"Eminem"},{"bpm":96,"tags":"k-rock","track":"그것만이 내 세상","artist":"들국화"},{"bpm":102,"tags":"k-rock","track":"제발","artist":"들국화"},{"bpm":103,"tags":"hip-hop","track":"Straight Outta Compton","artist":"N.W.A."},{"bpm":105,"tags":"k-rock","track":"제주도의 푸른밤","artist":"들국화"},{"bpm":108,"tags":"k-rock","track":"사랑한후에","artist":"들국화"},{"bpm":110,"tags":"k hip-hop","track":"민초의 난","artist":"MC Sniper"},{"bpm":118,"tags":"k-pop","track":"러브 쉿!","artist":"조유리"},{"bpm":120,"tags":"k-pop","track":"에잇 (Feat. SUGA)","artist":"아이유"},{"bpm":120,"tags":"k-pop","track":"Express Moon","artist":"조유리"},{"bpm":122,"tags":"rock","track":"The Prodigal Sun","artist":"The Black Angels"},{"bpm":122,"tags":"rock","track":"The Prodigal Sun","artist":"The Black Angels"},{"bpm":123,"tags":"k-rock","track":"상남자","artist":"YB"},{"bpm":125,"tags":"k-pop","track":"GLASSY","artist":"조유리"},{"bpm":128,"tags":"k-rock","track":"Raining Blossom","artist":"YB"},{"bpm":129,"tags":"pop","track":"夢中人","artist":"Faye Wong"},{"bpm":130,"tags":"k-rock","track":"스니커즈","artist":"YB"},{"bpm":139,"tags":"rock","track":"Black Grease","artist":"The Black Angels"},{"bpm":139,"tags":"rock","track":"Black Grease","artist":"The Black Angels"},{"bpm":140,"tags":"k-rock","track":"사랑 Two","artist":"윤도현"},{"bpm":153,"tags":"k-pop","track":"Rolla Skates","artist":"조유리"},{"bpm":180,"tags":"k-rock","track":"박하사탕","artist":"YB"},{"bpm":184,"tags":"k-pop","track":"이제 안녕!","artist":"조유리"}]
};

// ── 2. CONFIG ─────────────────────────────────────────────────
// Y축: 태그 목록 (지정 순서대로)
const TAG_ROWS = [
  "r&b / pop",
  "rock",
  "hip-hop",
  "soul",
  "classical",
  "k-pop",
  "k-rock",
  "k-indie",
  "k hip-hop",
  "korean classic",
];

// 각 태그 행이 매칭할 원본 태그값
const TAG_MATCH = {
  "r&b / pop":      ["r&b","pop"],
  "rock":           ["rock"],
  "hip-hop":        ["hip-hop"],
  "soul":           ["soul"],
  "classical":      ["classical"],
  "k-pop":          ["k-pop"],
  "k-rock":         ["k-rock"],
  "k-indie":        ["k-indie"],
  "k hip-hop":      ["k hip-hop"],
  "korean classic": ["korean classic"],
};

const SCORE_LABELS = [
  ["1점","많이 힘들어요"],["2점","조금 힘들어요"],["3점","보통이에요"],
  ["4점","좋아요"],["5점","매우 좋아요"],
];

// 각 score별 색상 (승재 팔레트 — 기존 유지)
const BASE_COLORS = [
  [201,106, 26],   // score1 — burnt orange
  [ 75,168,200],   // score2 — sky blue
  [142,111,176],   // score3 — muted violet
  [194, 84,122],   // score4 — rose pink
  [ 62,168,122],   // score5 — sage green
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
// 특정 score × tag 에 해당하는 트랙 목록
function cellItems(si, tagRow){
  const data=RAW[si]||[];
  const matchTags=TAG_MATCH[tagRow]||[tagRow];
  return data.filter(d=>matchTags.includes(d.tags));
}

function globalMax(){
  let mx=1;
  for(let si=1;si<=SCORE_COUNT;si++)
    TAG_ROWS.forEach(t=>{
      const n=cellItems(si,t).length;
      if(n>mx) mx=n;
    });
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
      const tagRow=TAG_ROWS[ti];
      const items=cellItems(si,tagRow);
      const cnt=items.length;

      const cx=PAD_LEFT+(si-1)*SCORE_W+g/2;
      const cy=PAD_TOP+ti*ROW_H+g/2;
      const cw=SCORE_W-g;
      const ch=ROW_H-g;
      const isHovered=hoveredCell&&hoveredCell.si===si&&hoveredCell.ti===ti;

      if(cnt===0){
        noStroke();
        fill(20,22,32,isHovered?90:55);
        rect(cx,cy,cw,ch,5);
      } else {
        // 더 명확한 intensity: 지수 스케일 (power curve) 로 낮은 쪽도 잘 보이게
        const t=cnt/gmax;
        const intensity=pow(t, 0.55);   // < 1 → 낮은 값도 더 밝게, > 1 → 높은 값은 더 강조
        const r =lerp(br*0.18, br, intensity);
        const g2=lerp(bg*0.18, bg, intensity);
        const b =lerp(bb*0.18, bb, intensity);
        const alpha=map(intensity,0,1,160,255);

        noStroke();
        fill(r,g2,b,alpha);
        rect(cx,cy,cw,ch,5);

        // hover 테두리
        if(isHovered){
          noFill();
          stroke(255,255,255,140);
          strokeWeight(1.8);
          rect(cx,cy,cw,ch,5);
          noStroke();
        }

        // count label
        fill(255,255,255, map(intensity,0,1,170,255));
        textSize(12); textAlign(CENTER,CENTER);
        text(cnt, cx+cw/2, cy+ch/2);
      }
    }
  }
}

// ── Tag 행 grid (가로선) ──────────────────────────────────────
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
      const ly=y+ROW_H/2;
      noStroke();
      fill(155,160,180);
      textSize(11);
      textAlign(RIGHT,CENTER);
      text(TAG_ROWS[ti], PAD_LEFT-10, ly);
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
  const ti=floor((my-PAD_TOP)/ROW_H);
  if(si<1||si>SCORE_COUNT||ti<0||ti>=TAG_ROWS.length){redraw();return;}
  hoveredCell={si,ti};
  redraw();
}
function mouseExited(){hoveredCell=null;redraw();}

// ── 7. POPUP ──────────────────────────────────────────────────
function drawPopup(){
  if(!hoveredCell) return;
  const {si,ti}=hoveredCell;
  const tagRow=TAG_ROWS[ti];
  const items=cellItems(si,tagRow);
  if(items.length===0) return;

  const col=BASE_COLORS[si-1];
  const item=items[floor(items.length/2)];

  const PW=280, PH=80;
  let px=mouseX+18, py=mouseY-14;
  if(px+PW>W-8)  px=mouseX-PW-14;
  if(py+PH>H-8)  py=H-PH-8;
  if(py<4)        py=4;

  // bg
  noStroke(); fill(18,20,30,242); rect(px,py,PW,PH,9);
  // color bar
  fill(col[0],col[1],col[2]); rect(px,py,PW,3,9,9,0,0);

  // tag + count
  fill(col[0],col[1],col[2]); textSize(10); textAlign(LEFT,TOP);
  text(tagRow.toUpperCase(), px+12, py+12);
  fill(175,180,200); textSize(10); textAlign(RIGHT,TOP);
  text(items.length+' tracks', px+PW-12, py+12);

  // track
  fill(228,230,242); textSize(13); textAlign(LEFT,TOP);
  let trk=item.track.length>32?item.track.slice(0,30)+'…':item.track;
  text(trk, px+12, py+34);

  // artist
  fill(120,125,155); textSize(11);
  let art=item.artist.length>36?item.artist.slice(0,34)+'…':item.artist;
  text(art, px+12, py+56);

  // border
  noFill(); stroke(col[0],col[1],col[2],65); strokeWeight(0.8);
  rect(px,py,PW,PH,9); noStroke();
}

// ── 8. TITLE ──────────────────────────────────────────────────
function drawTitle(){
  noStroke(); fill(195,198,215); textSize(17); textAlign(LEFT,TOP);
  textStyle(BOLD);
  text('Tag × Emotion Score', PAD_LEFT, 18);
  stroke(55,60,78); strokeWeight(0.5);
  line(PAD_LEFT,36,W-PAD_RIGHT,36); noStroke();
}