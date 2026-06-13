// ── 1. DATA ───────────────────────────────────────────────────
const RAW = {
  1: [{"bpm":72,"tags":"instrumental","track":"Connie's Theme","artist":"Steven Universe"},{"bpm":75,"tags":"instrumental","track":"unwanted","artist":"d2s1"},{"bpm":78,"tags":"instrumental","track":"Flower Shop","artist":"TUPPERWAVE"},{"bpm":81,"tags":"hip-hop","track":"90210 (feat. Kacy Hill)","artist":"Travis Scott"},{"bpm":81,"tags":"instrumental","track":"Please, Let's Go","artist":"asoookha"},{"bpm":82,"tags":"j-pop","track":"スカイレストラン","artist":"Hi-Fi Set"},{"bpm":83,"tags":"k hip-hop","track":"See Through","artist":"홍다빈"},{"bpm":86,"tags":"j-pop","track":"Amaneki","artist":"Sweet William"},{"bpm":86,"tags":"instrumental","track":"Jazzy Piano Lofi","artist":"6ontcare"},{"bpm":94,"tags":"rock","track":"Hostage Of The Mind","artist":"Avion"},{"bpm":95,"tags":"j-pop","track":"真夜中のジョーク","artist":"間宮貴子"},{"bpm":96,"tags":"j-pop","track":"まわれ まわれ","artist":"Hiyajo Atsuko"},{"bpm":97,"tags":"j-pop","track":"Slow Nights","artist":"Tomoko Aran"},{"bpm":100,"tags":"jazz","track":"iman","artist":"SERAPHINE NOIR"},{"bpm":103,"tags":"j-pop","track":"4:00A.M.","artist":"Taeko Onuki"},{"bpm":105,"tags":"j-pop","track":"killer tune kills me","artist":"Kirinji"},{"bpm":108,"tags":"j-pop","track":"Wo Qui Non Coin","artist":"Aoi Tada"},{"bpm":110,"tags":"j hip-hop","track":"World Without Words","artist":"Nujabes"},{"bpm":113,"tags":"j-pop","track":"じゃじゃ馬娘","artist":"Taeko Onuki"},{"bpm":117,"tags":"j-pop","track":"私達を信じていて","artist":"Cindy"},{"bpm":122,"tags":"j-pop","track":"フェアウェル パーティー","artist":"Hi-Fi Set"},{"bpm":122,"tags":"j-pop","track":"Midnight Cruisin'","artist":"Kingo Hamada"},{"bpm":123,"tags":"j hip-hop","track":"transcendence","artist":"Nujabes"},{"bpm":127,"tags":"jazz","track":"Hello cro - Extended","artist":"VARRA"},{"bpm":128,"tags":"k hip-hop","track":"RIP Volume","artist":"Kid Milli"},{"bpm":130,"tags":"j-pop","track":"Loretta - 日本語 version","artist":"Ginger Root"},{"bpm":140,"tags":"k hip-hop","track":"Chemist","artist":"홍다빈"},{"bpm":140,"tags":"instrumental","track":"Trees...","artist":"Omori"},{"bpm":143,"tags":"pop","track":"it will pass.","artist":"Zuriel"},{"bpm":154,"tags":"instrumental","track":"carry on","artist":"Oblique Occasions"},{"bpm":165,"tags":"j-pop","track":"SUMMER BLUE","artist":"Bread and Butter"},{"bpm":180,"tags":"instrumental","track":"another end","artist":"AZALI"}],
  2: [{"bpm":68,"tags":"instrumental","track":"sky cradle","artist":"Miroque"},{"bpm":71,"tags":"rock","track":"Wish we were us","artist":"18"},{"bpm":74,"tags":"instrumental","track":"song for my lost ghost friends","artist":"Spellcasting"},{"bpm":74,"tags":"instrumental","track":"Subwoofer Lullaby","artist":"C418"},{"bpm":75,"tags":"jazz","track":"Sax Fifth Avenue","artist":"Masego"},{"bpm":76,"tags":"hip-hop","track":"PARASAIL (feat. Yung Lean & Dave Chappelle)","artist":"Travis Scott"},{"bpm":77,"tags":"hip-hop","track":"OLYMPIAN","artist":"Playboi Carti"},{"bpm":77,"tags":"hip-hop","track":"TIL FURTHER NOTICE (feat. James Blake & 21 Savage)","artist":"Travis Scott"},{"bpm":80,"tags":"instrumental","track":"Memory (10 Years Later)","artist":"Toby Fox"},{"bpm":81,"tags":"hip-hop","track":"Blonde","artist":"OsamaSon"},{"bpm":81,"tags":"instrumental","track":"2010 Toyota Corolla","artist":"2003 Toyota Corolla"},{"bpm":81,"tags":"k-indie","track":"Untitled_08","artist":"데이먼스 이어 Damons year"},{"bpm":81,"tags":"hip-hop","track":"90210 (feat. Kacy Hill)","artist":"Travis Scott"},{"bpm":81,"tags":"instrumental","track":"Clark","artist":"C418"},{"bpm":83,"tags":"hip-hop","track":"TELEKINESIS (feat. SZA & Future)","artist":"Travis Scott"},{"bpm":83,"tags":"hip-hop","track":"SKITZO (feat. Young Thug)","artist":"Travis Scott"},{"bpm":86,"tags":"instrumental","track":"Sight of You","artist":"sage."},{"bpm":86,"tags":"instrumental","track":"Sight of You","artist":"sage."},{"bpm":88,"tags":"instrumental","track":"Sweden","artist":"C418"},{"bpm":89,"tags":"hip-hop","track":"LOST FOREVER (feat. Westside Gunn)","artist":"Travis Scott"},{"bpm":90,"tags":"j-rock","track":"Circle","artist":"Haisuinonasa"},{"bpm":90,"tags":"k hip-hop","track":"(Bonus Track) Invasion #9","artist":"김상민그는감히전설이라고할수있다"},{"bpm":90,"tags":"instrumental","track":"Start Menu","artist":"Toby Fox"},{"bpm":90,"tags":"instrumental","track":"Decisive Battle","artist":"AZALI"},{"bpm":91,"tags":"instrumental","track":"Abandoned Town","artist":"Toby Fox"},{"bpm":91,"tags":"instrumental","track":"Enemy Approaching","artist":"Toby Fox"},{"bpm":92,"tags":"j-rock","track":"-２℃","artist":"百景"},{"bpm":93,"tags":"pop","track":"Dozen","artist":"Alison's Halo"},{"bpm":94,"tags":"hip-hop","track":"Foreword (feat. Rex Orange County)","artist":"Tyler, The Creator"},{"bpm":95,"tags":"j-rock","track":"Lamp","artist":"Haruka Nakamura"},{"bpm":95,"tags":"indie","track":"Dreadful Everyday","artist":"PostmodernHippie"},{"bpm":95,"tags":"instrumental","track":"AIZO","artist":"King Gnu"},{"bpm":96,"tags":"hip-hop","track":"SIRENS","artist":"Travis Scott"},{"bpm":96,"tags":"k hip-hop","track":"Shower Song","artist":"홍다빈"},{"bpm":96,"tags":"instrumental","track":"It's Raining Somewhere Else","artist":"Toby Fox"},{"bpm":97,"tags":"hip-hop","track":"HYAENA","artist":"Travis Scott"},{"bpm":99,"tags":"j-pop","track":"憧れのセーシェル諸島","artist":"Masayoshi Takanaka"},{"bpm":100,"tags":"instrumental","track":"You Can Always Come Home","artist":"Toby Fox"},{"bpm":100,"tags":"r&b","track":"Luina","artist":"Agwi"},{"bpm":100,"tags":"r&b","track":"GOSU","artist":"RAKUNELAMA"},{"bpm":101,"tags":"k hip-hop","track":"(Bonus Track) Invasion #10","artist":"김상민그는감히전설이라고할수있다"},{"bpm":102,"tags":"rock","track":"Let Down","artist":"Radiohead"},{"bpm":102,"tags":"instrumental","track":"act ii: date @ 8 (feat. Drake) - remix","artist":"4batz"},{"bpm":104,"tags":"r&b","track":"genny please!","artist":"Jahson Paynter"},{"bpm":105,"tags":"instrumental","track":"Browser History","artist":"Graham Kartna"},{"bpm":105,"tags":"pop","track":"the rot","artist":"Dean Blunt"},{"bpm":107,"tags":"r&b","track":"BROWN EYES","artist":"Kevin Holliday"},{"bpm":108,"tags":"instrumental","track":"Shop Theme","artist":"LouisF"},{"bpm":108,"tags":"instrumental","track":"Main Theme","artist":"LouisF"},{"bpm":109,"tags":"hip-hop","track":"MODERN JAM (feat. Teezo Touchdown)","artist":"Travis Scott"},{"bpm":110,"tags":"instrumental","track":"Fallen Down","artist":"Toby Fox"},{"bpm":110,"tags":"instrumental","track":"Wii Party","artist":"Void Angel"},{"bpm":110,"tags":"instrumental","track":"Hub World","artist":"ZKevin"},{"bpm":111,"tags":"hip-hop","track":"LOOOVE (feat. Kid Cudi)","artist":"Travis Scott"},{"bpm":111,"tags":"hip-hop","track":"Quicksand","artist":"Wesley Joseph"},{"bpm":111,"tags":"r&b","track":"Wake Me Up (feat. Justice)","artist":"The Weeknd"},{"bpm":112,"tags":"hip-hop","track":"MELTDOWN (feat. Drake)","artist":"Travis Scott"},{"bpm":113,"tags":"instrumental","track":"Ghost Fight","artist":"Toby Fox"},{"bpm":115,"tags":"instrumental","track":"Mall","artist":"C418"},{"bpm":115,"tags":"instrumental","track":"Determination","artist":"Toby Fox"},{"bpm":116,"tags":"hip-hop","track":"DELRESTO (ECHOES) (feat. Beyoncé)","artist":"Travis Scott"},{"bpm":116,"tags":"instrumental","track":"A Home For Flowers (Tulip)","artist":"Omori"},{"bpm":118,"tags":"hip-hop","track":"I KNOW ?","artist":"Travis Scott"},{"bpm":119,"tags":"hip-hop","track":"MY EYES","artist":"Travis Scott"},{"bpm":120,"tags":"j-rock","track":"サニーボーイ・ラプソディ","artist":"toe"},{"bpm":120,"tags":"r&b","track":"Cry For Me","artist":"The Weeknd"},{"bpm":120,"tags":"instrumental","track":"Home (Music Box)","artist":"Toby Fox"},{"bpm":120,"tags":"instrumental","track":"The Orb Of Dreamers","artist":"The Daniel Pemberton TV Orchestra"},{"bpm":120,"tags":"r&b","track":"Too Late","artist":"The Weeknd"},{"bpm":120,"tags":"instrumental","track":"Dust","artist":"Sharax"},{"bpm":121,"tags":"hip-hop","track":"K-POP (feat. Bad Bunny & The Weeknd)","artist":"Travis Scott"},{"bpm":121,"tags":"rock","track":"WHAT U NEED","artist":"Void"},{"bpm":122,"tags":"soul","track":"Is It a Crime","artist":"Sade"},{"bpm":122,"tags":"instrumental","track":"Home","artist":"Toby Fox"},{"bpm":122,"tags":"instrumental","track":"Home","artist":"Toby Fox"},{"bpm":123,"tags":"instrumental","track":"Sugar Star Planetarium","artist":"Omori"},{"bpm":123,"tags":"k hip-hop","track":"Gongbu","artist":"Balming Tiger"},{"bpm":123,"tags":"hip-hop","track":"Wishing Well","artist":"ARDN"},{"bpm":123,"tags":"j-pop","track":"街のドルフィン","artist":"Kingo Hamada"},{"bpm":124,"tags":"hip-hop","track":"there he go","artist":"SOSOCAMO"},{"bpm":125,"tags":"hip-hop","track":"CIRCUS MAXIMUS (feat. The Weeknd & Swae Lee)","artist":"Travis Scott"},{"bpm":125,"tags":"instrumental","track":"Castle Funk","artist":"Toby Fox"},{"bpm":125,"tags":"hip-hop","track":"Number 2","artist":"Lil Tecca"},{"bpm":125,"tags":"j-pop","track":"ノスタルジア・オブ・アイランド","artist":"Tatsuro Yamashita"},{"bpm":125,"tags":"k hip-hop","track":"The Life Of Penguins","artist":"김상민그는감히전설이라고할수있다"},{"bpm":126,"tags":"hip-hop","track":"Almost Back","artist":"Lucki"},{"bpm":126,"tags":"k-rock","track":"Summer Fantasy","artist":"놀이도감"},{"bpm":126,"tags":"j-rock","track":"parallel","artist":"How to count one to ten"},{"bpm":127,"tags":"instrumental","track":"Frizk Fundamentals!","artist":"Frizk"},{"bpm":127,"tags":"j-rock","track":"moving of subway","artist":"Haisuinonasa"},{"bpm":127,"tags":"k-pop","track":"풀어","artist":"Dean"},{"bpm":128,"tags":"k hip-hop","track":"RIP Volume","artist":"키드밀리"},{"bpm":129,"tags":"j-rock","track":"多分、風。","artist":"Sakanaction"},{"bpm":130,"tags":"hip-hop","track":"Jammin","artist":"Rubii"},{"bpm":130,"tags":"hip-hop","track":"Over","artist":"Playboi Carti"},{"bpm":130,"tags":"j-rock","track":"Space, Circumstances, Time, and Events.","artist":"kinoue64"},{"bpm":131,"tags":"hip-hop","track":"brand new teeth","artist":"Samara Cyn"},{"bpm":131,"tags":"jazz","track":"Next Step","artist":"SERAPHINE NOIR"},{"bpm":131,"tags":"hip-hop","track":"Place","artist":"Playboi Carti"},{"bpm":131,"tags":"instrumental","track":"Once Upon a Time","artist":"Toby Fox"},{"bpm":132,"tags":"k-pop","track":"Ctrl","artist":"Dean"},{"bpm":132,"tags":"hip-hop","track":"RIVER","artist":"¥$"},{"bpm":132,"tags":"instrumental","track":"Fallen Down - Øneheart Remix","artist":"Toby Fox"},{"bpm":134,"tags":"j-rock","track":"夜の踊り子","artist":"Sakanaction"},{"bpm":135,"tags":"instrumental","track":"School","artist":"Toby Fox"},{"bpm":135,"tags":"rock","track":"Dsco","artist":"Sweet Trip"},{"bpm":135,"tags":"hip-hop","track":"Upset (feat. Tommy Richman & FELIX!)","artist":"Brent Faiyaz"},{"bpm":135,"tags":"hip-hop","track":"THANK GOD","artist":"Travis Scott"},{"bpm":136,"tags":"k hip-hop","track":"Irregular","artist":"Dabin.kr"},{"bpm":136,"tags":"instrumental","track":"Polynasia","artist":"Takkyu Ishino"},{"bpm":137,"tags":"instrumental","track":"My Castle Town","artist":"Toby Fox"},{"bpm":137,"tags":"k-pop","track":"Anechoic Period","artist":"Dabin.kr"},{"bpm":138,"tags":"instrumental","track":"Ruins","artist":"Toby Fox"},{"bpm":138,"tags":"instrumental","track":"Ruins","artist":"Toby Fox"},{"bpm":140,"tags":"k hip-hop","track":"(Bonus Track) Invasion #11","artist":"김상민그는감히전설이라고할수있다"},{"bpm":140,"tags":"j-rock","track":"kiminozanshihabokunihuru","artist":"ishikinonaikranke"},{"bpm":140,"tags":"instrumental","track":"Doghole","artist":"Toby Fox"},{"bpm":140,"tags":"instrumental","track":"Uwa!! So Temperate♫","artist":"Toby Fox"},{"bpm":140,"tags":"k hip-hop","track":"WMP freestyle","artist":"홍다빈"},{"bpm":140,"tags":"instrumental","track":"Trees...","artist":"Omori"},{"bpm":140,"tags":"instrumental","track":"Night Market","artist":"ConcernedApe"},{"bpm":140,"tags":"k hip-hop","track":"깃 (241211)","artist":"김상민그는감히전설이라고할수있다"},{"bpm":144,"tags":"hip-hop","track":"K POP","artist":"Playboi Carti"},{"bpm":144,"tags":"k hip-hop","track":"Tic Tac?","artist":"홍다빈"},{"bpm":144,"tags":"k hip-hop","track":"Espero","artist":"Balming Tiger"},{"bpm":144,"tags":"instrumental","track":"See You Tomorrow","artist":"Omori"},{"bpm":146,"tags":"jazz","track":"Devil's Dance","artist":"Cortex"},{"bpm":147,"tags":"hip-hop","track":"RADAR","artist":"Playboi Carti"},{"bpm":148,"tags":"hip-hop","track":"FE!N (feat. Playboi Carti)","artist":"Travis Scott"},{"bpm":148,"tags":"k hip-hop","track":"unconscious interlude","artist":"홍다빈"},{"bpm":150,"tags":"k hip-hop","track":"Saucer","artist":"홍다빈"},{"bpm":150,"tags":"instrumental","track":"sequence_02","artist":"Rei Harakami"},{"bpm":150,"tags":"k-indie","track":"work, shit, sleep","artist":"jisokuryClub"},{"bpm":150,"tags":"hip-hop","track":"GOD'S COUNTRY","artist":"Travis Scott"},{"bpm":155,"tags":"jazz","track":"FIND YOUR WAY","artist":"Blu-Swing"},{"bpm":156,"tags":"instrumental","track":"Dance Of The Moonlight Jellies","artist":"ConcernedApe"},{"bpm":156,"tags":"pop","track":"the spiral song (Leslie Remix)","artist":"Tennyson"},{"bpm":160,"tags":"rock","track":"Night Train","artist":"Milena"},{"bpm":160,"tags":"hip-hop","track":"TOPIA TWINS (feat. Rob49 & 21 Savage)","artist":"Travis Scott"},{"bpm":160,"tags":"k-pop","track":"Dope Lovers","artist":"DPR IAN"},{"bpm":163,"tags":"hip-hop","track":"Wat U Sed (feat. Doechii & Kal Banx)","artist":"Isaiah Rashad"},{"bpm":164,"tags":"jazz","track":"amu","artist":"Rourourourous"},{"bpm":166,"tags":"j-rock","track":"Red rain is falling","artist":"ishikinonaikranke"},{"bpm":168,"tags":"k-pop","track":"Compass (feat. Park So Eun)","artist":"위수"},{"bpm":170,"tags":"j-indie","track":"ajisai","artist":"Plot."},{"bpm":171,"tags":"hip-hop","track":"Limbless","artist":"Lelo"},{"bpm":172,"tags":"j-rock","track":"waltz for lilly","artist":"3nd"},{"bpm":175,"tags":"j-rock","track":"nigastu no heitai","artist":"The Cabs"},{"bpm":180,"tags":"instrumental","track":"City of Tears","artist":"Christopher Larkin"},{"bpm":192,"tags":"instrumental","track":"Sonho do Brasil","artist":"Slowdown"}],
  3: [{"bpm":78,"tags":"instrumental","track":"soon","artist":"d2s1"},{"bpm":79,"tags":"instrumental","track":"Spaces Inbetween.","artist":"Omori"},{"bpm":79,"tags":"indie","track":"if only you could see yourself from my point of view","artist":"Far"},{"bpm":80,"tags":"r&b","track":"Reflections Laughing (feat. Travis Scott, Florence + The Machine)","artist":"The Weeknd"},{"bpm":82,"tags":"j-rock","track":"殘香","artist":"24th"},{"bpm":85,"tags":"r&b","track":"The Abyss (feat. Lana Del Rey)","artist":"The Weeknd"},{"bpm":91,"tags":"french house","track":"Touch (feat. Paul Williams)","artist":"Daft Punk"},{"bpm":97,"tags":"r&b","track":"Niagara Falls","artist":"The Weeknd"},{"bpm":97,"tags":"r&b","track":"Niagara Falls","artist":"The Weeknd"},{"bpm":97,"tags":"r&b","track":"Niagara Falls","artist":"The Weeknd"},{"bpm":97,"tags":"r&b","track":"Niagara Falls","artist":"The Weeknd"},{"bpm":101,"tags":"r&b","track":"Give Me Mercy","artist":"The Weeknd"},{"bpm":108,"tags":"hip-hop","track":"sdp interlude","artist":"Travis Scott"},{"bpm":109,"tags":"r&b","track":"Big Sleep (feat. Giorgio Moroder)","artist":"The Weeknd"},{"bpm":117,"tags":"r&b","track":"Given Up on Me","artist":"The Weeknd"},{"bpm":118,"tags":"instrumental","track":"Dear Little Brother...","artist":"Omori"},{"bpm":118,"tags":"j-pop","track":"恋風邪にのせて","artist":"Vaundy"},{"bpm":120,"tags":"r&b","track":"Timeless (feat Playboi Carti)","artist":"The Weeknd"},{"bpm":120,"tags":"r&b","track":"Enjoy The Show (feat. Future)","artist":"The Weeknd"},{"bpm":120,"tags":"r&b","track":"Timeless (feat Playboi Carti)","artist":"The Weeknd"},{"bpm":120,"tags":"r&b","track":"Timeless (feat Playboi Carti)","artist":"The Weeknd"},{"bpm":120,"tags":"r&b","track":"Timeless - Live From Sao Paolo / 2024","artist":"The Weeknd"},{"bpm":122,"tags":"soul","track":"Is It a Crime","artist":"Sade"},{"bpm":124,"tags":"r&b","track":"Open Hearts","artist":"The Weeknd"},{"bpm":124,"tags":"r&b","track":"Baptized in Fear","artist":"The Weeknd"},{"bpm":125,"tags":"k hip-hop","track":"평화의 날","artist":"에픽하이"},{"bpm":127,"tags":"r&b","track":"São Paulo (feat. Anitta)","artist":"The Weeknd"},{"bpm":127,"tags":"k hip-hop","track":"HK (feat. BIG 9ULPO)","artist":"키드밀리"},{"bpm":128,"tags":"hip-hop","track":"Frog","artist":"Ren Carter"},{"bpm":128,"tags":"hip-hop","track":"Frog","artist":"Ren Carter"},{"bpm":130,"tags":"french house","track":"Something About Us","artist":"Daft Punk"},{"bpm":132,"tags":"indie","track":"Angel in the Sand","artist":"Leaving Time"},{"bpm":132,"tags":"j-rock","track":"スーサイド・ガール","artist":"Spool"},{"bpm":134,"tags":"hip-hop","track":"Count Me Out","artist":"Kendrick Lamar"},{"bpm":135,"tags":"pop","track":"On My Mind","artist":"Shift K3Y"},{"bpm":142,"tags":"instrumental","track":"BRIGHT","artist":"Atura"},{"bpm":144,"tags":"hip-hop","track":"4 Raws","artist":"EsDeeKid"},{"bpm":146,"tags":"r&b","track":"I Can't Wait to Get There","artist":"The Weeknd"},{"bpm":146,"tags":"r&b","track":"I Can't Wait to Get There","artist":"The Weeknd"},{"bpm":148,"tags":"hip-hop","track":"FE!N (feat. Playboi Carti)","artist":"Travis Scott"},{"bpm":152,"tags":"r&b","track":"Drive","artist":"The Weeknd"},{"bpm":153,"tags":"hip-hop","track":"FlatBed Freestyle","artist":"Playboi Carti"},{"bpm":156,"tags":"rock","track":"Serpentskirt - Remastered 2006","artist":"Cocteau Twins"},{"bpm":164,"tags":"jazz","track":"Spectres de Mouse","artist":"mouse on the keys"},{"bpm":169,"tags":"instrumental","track":"your life flashing before your eyes","artist":"Dreamcorp."},{"bpm":176,"tags":"instrumental","track":"game over","artist":"AZALI"},{"bpm":180,"tags":"r&b","track":"Opening Night","artist":"The Weeknd"},{"bpm":188,"tags":"j-indie","track":"hakuchumuha shiisainonai","artist":"chouchou merged syrups."},{"bpm":208,"tags":"r&b","track":"Take Me Back To LA","artist":"The Weeknd"},{"bpm":208,"tags":"r&b","track":"Take Me Back To LA","artist":"The Weeknd"},{"bpm":208,"tags":"r&b","track":"Take Me Back To LA","artist":"The Weeknd"}],
  4: [{"bpm":69,"tags":"instrumental","track":"Crossroads","artist":"Omori"},{"bpm":70,"tags":"instrumental","track":"momo","artist":"Kensuke Ushio"},{"bpm":72,"tags":"j-pop","track":"儚き春の一幕","artist":"Lamp"},{"bpm":77,"tags":"hip-hop","track":"OLYMPIAN","artist":"Playboi Carti"},{"bpm":80,"tags":"r&b","track":"Red Terror","artist":"The Weeknd"},{"bpm":81,"tags":"k-indie","track":"Untitled_08","artist":"데이먼스 이어 Damons year"},{"bpm":88,"tags":"r&b","track":"Without a Warning","artist":"The Weeknd"},{"bpm":90,"tags":"instrumental","track":"Rusty's Theme","artist":"ZKevin"},{"bpm":91,"tags":"j hip-hop","track":"Just Forget","artist":"Force of Nature"},{"bpm":91,"tags":"instrumental","track":"Abandoned Town","artist":"Toby Fox"},{"bpm":93,"tags":"instrumental","track":"Duvet","artist":"bôa"},{"bpm":95,"tags":"j hip-hop","track":"Think Different","artist":"Nujabes"},{"bpm":95,"tags":"j-pop","track":"テレフォン・ナンバー","artist":"Junko Ohashi"},{"bpm":95,"tags":"j hip-hop","track":"Luv (Sic)","artist":"Nujabes"},{"bpm":97,"tags":"j hip-hop","track":"愛密集","artist":"Yakkle"},{"bpm":98,"tags":"j hip-hop","track":"Flowers","artist":"Nujabes"},{"bpm":100,"tags":"instrumental","track":"ETERNAL.temp","artist":"Graham Kartna"},{"bpm":100,"tags":"indie","track":"PULL UP","artist":"Internet Girl"},{"bpm":102,"tags":"rock","track":"Let Down","artist":"Radiohead"},{"bpm":112,"tags":"hip-hop","track":"MUNYUN","artist":"Playboi Carti"},{"bpm":114,"tags":"pop","track":"二十歳の恋","artist":"Lamp"},{"bpm":117,"tags":"indie","track":"Night Before - Acoustic","artist":"Cherry Ferrari"},{"bpm":120,"tags":"hip-hop","track":"CHARGE DEM HOES A FEE (with Future & Travis Scott)","artist":"Playboi Carti"},{"bpm":120,"tags":"instrumental","track":"Ryegen","artist":"Koronba"},{"bpm":120,"tags":"instrumental","track":"Home (Music Box)","artist":"Toby Fox"},{"bpm":120,"tags":"r&b","track":"Enjoy The Show (feat. Future)","artist":"The Weeknd"},{"bpm":120,"tags":"instrumental","track":"The Orb Of Dreamers","artist":"The Daniel Pemberton TV Orchestra"},{"bpm":121,"tags":"pop","track":"REDRED","artist":"CORTIS"},{"bpm":122,"tags":"j-indie","track":"蓋なしの彼","artist":"Mei Ehara"},{"bpm":123,"tags":"j-pop","track":"街のドルフィン","artist":"Kingo Hamada"},{"bpm":123,"tags":"indie","track":"I'm Just Like That","artist":"YONLAPA"},{"bpm":124,"tags":"k-indie","track":"흑백사진","artist":"전자양"},{"bpm":125,"tags":"hip-hop","track":"WAKE UP F1LTHY (with Travis Scott)","artist":"Playboi Carti"},{"bpm":133,"tags":"hip-hop","track":"RATHER LIE (with The Weeknd)","artist":"Playboi Carti"},{"bpm":135,"tags":"r&b","track":"Is There Someone Else?","artist":"The Weeknd"},{"bpm":137,"tags":"instrumental","track":"My Castle Town","artist":"Toby Fox"},{"bpm":137,"tags":"rock","track":"Knives Out","artist":"Radiohead"},{"bpm":138,"tags":"hip-hop","track":"TRIM (with Future)","artist":"Playboi Carti"},{"bpm":140,"tags":"hip-hop","track":"CRUSH (With Travis Scott)","artist":"Playboi Carti"},{"bpm":140,"tags":"hip-hop","track":"COCAINE NOSE","artist":"Playboi Carti"},{"bpm":140,"tags":"k-indie","track":"heaven and hell","artist":"wave to earth"},{"bpm":141,"tags":"hip-hop","track":"JUMPIN (with Lil Uzi Vert)","artist":"Playboi Carti"},{"bpm":142,"tags":"hip-hop","track":"TOXIC (with Skepta)","artist":"Playboi Carti"},{"bpm":142,"tags":"hip-hop","track":"BACKD00R (feat. Kendrick Lamar & Jhené Aiko)","artist":"Playboi Carti"},{"bpm":143,"tags":"hip-hop","track":"CRANK","artist":"Playboi Carti"},{"bpm":144,"tags":"k hip-hop","track":".KR","artist":"홍다빈"},{"bpm":144,"tags":"hip-hop","track":"POP OUT","artist":"Playboi Carti"},{"bpm":144,"tags":"hip-hop","track":"K POP","artist":"Playboi Carti"},{"bpm":145,"tags":"hip-hop","track":"GOOD CREDIT (with Kendrick Lamar)","artist":"Playboi Carti"},{"bpm":145,"tags":"hip-hop","track":"I SEEEEEE YOU BABY BOI","artist":"Playboi Carti"},{"bpm":145,"tags":"hip-hop","track":"PHILLY (with Travis Scott)","artist":"Playboi Carti"},{"bpm":147,"tags":"hip-hop","track":"RADAR","artist":"Playboi Carti"},{"bpm":148,"tags":"hip-hop","track":"MOJO JOJO","artist":"Playboi Carti"},{"bpm":150,"tags":"r&b","track":"Hmu","artist":"Greek"},{"bpm":150,"tags":"pop","track":"❥attack","artist":"Chanpan"},{"bpm":150,"tags":"pop","track":"ACAI","artist":"CORTIS"},{"bpm":152,"tags":"k-indie","track":"아지랑이","artist":"Thornapple"},{"bpm":154,"tags":"hip-hop","track":"EVIL J0RDAN","artist":"Playboi Carti"},{"bpm":154,"tags":"hip-hop","track":"FINE SHIT","artist":"Playboi Carti"},{"bpm":156,"tags":"j-pop","track":"Daydream","artist":"Fishmans"},{"bpm":157,"tags":"k-pop","track":"YEAH! YEAH!","artist":"박재범"},{"bpm":160,"tags":"pop","track":"ALL MY FELLAS","artist":"Frizk"},{"bpm":160,"tags":"r&b","track":"Hurry Up Tomorrow","artist":"The Weeknd"},{"bpm":170,"tags":"j hip-hop","track":"Peaceland","artist":"Nujabes"},{"bpm":174,"tags":"k-indie","track":"푸른달, 잘 듣고 있지?","artist":"o.o.o"},{"bpm":176,"tags":"k-rock","track":"T","artist":"실리카겔"},{"bpm":177,"tags":"k hip-hop","track":"2 0 : 2 3","artist":"김상민그는감히전설이라고할수있다"},{"bpm":180,"tags":"hip-hop","track":"WE NEED ALL DA VIBES (with Young Thug & Ty Dolla $ign)","artist":"Playboi Carti"}],
  5: [{"bpm":63,"tags":"instrumental","track":"Olson","artist":"Boards of Canada"},{"bpm":80,"tags":"k hip-hop","track":"Till I Live","artist":"홍다빈"},{"bpm":80,"tags":"hip-hop","track":"530","artist":"Ye"},{"bpm":83,"tags":"k hip-hop","track":"See Through","artist":"홍다빈"},{"bpm":83,"tags":"k hip-hop","track":"See Through","artist":"홍다빈"},{"bpm":90,"tags":"indie","track":"Money","artist":"Leisure"},{"bpm":90,"tags":"k hip-hop","track":"Giggles 2023: SNTTF","artist":"홍다빈"},{"bpm":93,"tags":"jazz","track":"ゆめうつつ","artist":"Lamp"},{"bpm":95,"tags":"instrumental","track":"Counting Stars","artist":"Nujabes"},{"bpm":97,"tags":"r&b","track":"Niagara Falls","artist":"The Weeknd"},{"bpm":99,"tags":"jazz","track":"What You Wanna Try","artist":"Masego"},{"bpm":104,"tags":"j hip-hop","track":"Sea of Cloud","artist":"Nujabes"},{"bpm":104,"tags":"j-pop","track":"Breezin'","artist":"Masayoshi Takanaka"},{"bpm":106,"tags":"k-indie","track":"숲 (산과 엘리베이터)","artist":"SURL"},{"bpm":110,"tags":"hip-hop","track":"Alright","artist":"Kendrick Lamar"},{"bpm":117,"tags":"hip-hop","track":"Beef","artist":"Ethereal"},{"bpm":120,"tags":"r&b","track":"Enjoy The Show (feat. Future)","artist":"The Weeknd"},{"bpm":120,"tags":"r&b","track":"Timeless (feat Playboi Carti)","artist":"The Weeknd"},{"bpm":125,"tags":"hip-hop","track":"WAKE UP F1LTHY (with Travis Scott)","artist":"Playboi Carti"},{"bpm":126,"tags":"hip-hop","track":"soulless","artist":"SOSOCAMO"},{"bpm":127,"tags":"k hip-hop","track":"REC","artist":"홍다빈"},{"bpm":127,"tags":"hip-hop","track":"Out My Way","artist":"Lucki"},{"bpm":129,"tags":"indie","track":"Tell Me Why","artist":"Gotts Street Park"},{"bpm":130,"tags":"k hip-hop","track":"Kiss The Ring","artist":"홍다빈"},{"bpm":131,"tags":"indie","track":"Reconsider","artist":"Cafuné"},{"bpm":132,"tags":"instrumental","track":"Fingerbib","artist":"Aphex Twin"},{"bpm":133,"tags":"hip-hop","track":"RATHER LIE (with The Weeknd)","artist":"Playboi Carti"},{"bpm":133,"tags":"instrumental","track":"savestate","artist":"boy 2000"},{"bpm":133,"tags":"hip-hop","track":"RATHER LIE (with The Weeknd)","artist":"Playboi Carti"},{"bpm":134,"tags":"hip-hop","track":"thoughts on washing machines","artist":"SEIJI ODA"},{"bpm":136,"tags":"k hip-hop","track":"Irregular","artist":"Dabin.kr"},{"bpm":136,"tags":"k hip-hop","track":"Irregular","artist":"홍다빈"},{"bpm":136,"tags":"k hip-hop","track":"Irregular","artist":"홍다빈"},{"bpm":138,"tags":"hip-hop","track":"NO. 9","artist":"Playboi Carti"},{"bpm":138,"tags":"hip-hop","track":"TRIM (with Future)","artist":"Playboi Carti"},{"bpm":140,"tags":"k hip-hop","track":"Chemist","artist":"홍다빈"},{"bpm":140,"tags":"k hip-hop","track":"WMP freestyle","artist":"홍다빈"},{"bpm":140,"tags":"k hip-hop","track":"Chemist","artist":"홍다빈"},{"bpm":141,"tags":"hip-hop","track":"JUMPIN (with Lil Uzi Vert)","artist":"Playboi Carti"},{"bpm":142,"tags":"hip-hop","track":"BACKD00R (feat. Kendrick Lamar & Jhené Aiko)","artist":"Playboi Carti"},{"bpm":142,"tags":"hip-hop","track":"TOXIC (with Skepta)","artist":"Playboi Carti"},{"bpm":142,"tags":"hip-hop","track":"BACKD00R (feat. Kendrick Lamar & Jhené Aiko)","artist":"Playboi Carti"},{"bpm":144,"tags":"r&b","track":"Nocturne 07 (for aerse)","artist":"Dean"},{"bpm":144,"tags":"k-rock","track":"Difference","artist":"Dasutt"},{"bpm":144,"tags":"hip-hop","track":"POP OUT","artist":"Playboi Carti"},{"bpm":145,"tags":"hip-hop","track":"I SEEEEEE YOU BABY BOI","artist":"Playboi Carti"},{"bpm":148,"tags":"hip-hop","track":"MOJO JOJO","artist":"Playboi Carti"},{"bpm":148,"tags":"k hip-hop","track":"unconscious interlude","artist":"홍다빈"},{"bpm":150,"tags":"hip-hop","track":"L's","artist":"Nemzzz"},{"bpm":150,"tags":"k hip-hop","track":"Saucer","artist":"홍다빈"},{"bpm":150,"tags":"hip-hop","track":"Escape","artist":"Nemzzz"},{"bpm":154,"tags":"hip-hop","track":"FINE SHIT","artist":"Playboi Carti"},{"bpm":154,"tags":"hip-hop","track":"EVIL J0RDAN","artist":"Playboi Carti"},{"bpm":154,"tags":"hip-hop","track":"EVIL J0RDAN","artist":"Playboi Carti"},{"bpm":154,"tags":"instrumental","track":"Abandoned Plaza","artist":"Macabre Plaza"},{"bpm":163,"tags":"hip-hop","track":"Yah Mean","artist":"Playboi Carti"},{"bpm":163,"tags":"hip-hop","track":"Yah Mean","artist":"Playboi Carti"},{"bpm":172,"tags":"k hip-hop","track":"Ghost K!D","artist":"홍다빈"},{"bpm":200,"tags":"jazz","track":"1517","artist":"Joseph Shabason"}]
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

// 기완 전용 컬러 팔레트 — 어두운 네온 & 사이버펑크 계열
// 승재(earthy), 승주(cool bold), 태연(pastel)과 완전히 다른 느낌
const BASE_COLORS = [
  [ 50, 210, 180],   // score1 — neon teal
  [230,  80, 160],   // score2 — neon magenta
  [255, 180,  30],   // score3 — electric amber
  [100, 140, 255],   // score4 — electric blue
  [150, 240,  90],   // score5 — acid green
];

const PAD_LEFT=115, PAD_RIGHT=30, PAD_TOP=60, PAD_BOTTOM=88, SCORE_COUNT=5;
const CELL_GAP=3;
let W,H,PLOT_W,PLOT_H,BAND_H,SCORE_W;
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
