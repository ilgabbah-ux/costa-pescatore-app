/* Costa il Pescatore — gioco completo: 4 mondi, missioni, premio del giorno, boss, ostacoli, tutorial, costumi, Perle */
(() => {
'use strict';
const VERSION = '0.10.0';

/* ====================== DATI ====================== */
// id, nome, valore, profondità min/max (m), larghezza, velocità, peso spawn
const FISH_LAGO = [
  {id:'triotto',  n:'Triotto', en:'Roach',       v:8,    a:8,   b:110, w:52, sp:38, r:10},
  {id:'trota',    n:'Trota fario', en:'Brown trout',   v:14,   a:10,  b:140, w:66, sp:45, r:10},
  {id:'persico',  n:'Persico', en:'Perch',       v:20,   a:15,  b:170, w:58, sp:40, r:9},
  {id:'cavedano', n:'Cavedano', en:'Chub',      v:28,   a:35,  b:220, w:68, sp:42, r:8},
  {id:'tinca',    n:'Tinca', en:'Tench',         v:42,   a:70,  b:280, w:66, sp:28, r:7},
  {id:'temolo',   n:'Temolo', en:'Grayling',        v:58,   a:100, b:330, w:64, sp:50, r:6},
  {id:'iridea',   n:'Trota iridea', en:'Rainbow trout',  v:80,   a:140, b:400, w:70, sp:52, r:6},
  {id:'salmerino',n:'Salmerino', en:'Char',     v:120,  a:200, b:500, w:72, sp:55, r:5},
  {id:'carpa',    n:'Carpa', en:'Carp',         v:165,  a:250, b:600, w:92, sp:26, r:4},
  {id:'luccio',   n:'Luccio', en:'Pike',        v:240,  a:320, b:700, w:118,sp:70, r:3},
  {id:'siluro',   n:'Siluro', en:'Wels catfish',        v:380,  a:420, b:800, w:140,sp:22, r:2},
  {id:'trota_oro',n:'Trota d\'oro', en:'Golden trout',  v:1500, a:480, b:820, w:80, sp:85, r:.35, gold:1},
];
const FISH_FIUME = [
  {id:'alborella', n:'Alborella', en:'Bleak',    v:18,   a:8,   b:110, w:48, sp:48, r:10},
  {id:'savetta',   n:'Savetta', en:'Savetta',      v:26,   a:10,  b:150, w:62, sp:42, r:10},
  {id:'barbo',     n:'Barbo', en:'Barbel',        v:38,   a:20,  b:200, w:70, sp:36, r:9},
  {id:'marmorata', n:'Trota marmorata', en:'Marble trout',v:55, a:40,  b:260, w:74, sp:52, r:8},
  {id:'anguilla',  n:'Anguilla', en:'Eel',     v:75,   a:70,  b:320, w:80, sp:30, r:7},
  {id:'lucioperca',n:'Lucioperca', en:'Zander',   v:100,  a:110, b:400, w:76, sp:50, r:6},
  {id:'blackbass', n:'Black bass', en:'Black bass',   v:130,  a:150, b:450, w:72, sp:46, r:6},
  {id:'pescegatto',n:'Pesce gatto', en:'Catfish',  v:170,  a:200, b:520, w:70, sp:24, r:5},
  {id:'aspio',     n:'Aspio', en:'Asp',        v:220,  a:260, b:620, w:86, sp:68, r:4},
  {id:'bottatrice',n:'Bottatrice', en:'Burbot',   v:290,  a:320, b:720, w:84, sp:30, r:3},
  {id:'storione',  n:'Storione', en:'Sturgeon',     v:420,  a:420, b:820, w:150,sp:24, r:2},
  {id:'storione_oro',n:'Storione d\'oro', en:'Golden sturgeon',v:2400,a:500,b:820,w:110,sp:60, r:.3, gold:1},
];
const FISH_MARE = [
  {id:'sardina',  n:'Sardina',       en:'Sardine',        v:24,   a:8,   b:120, w:46, sp:56, r:10},
  {id:'boga',     n:'Boga',          en:'Bogue',          v:34,   a:10,  b:160, w:54, sp:50, r:10},
  {id:'orata',    n:'Orata',         en:'Gilt-head bream',v:50,   a:20,  b:220, w:66, sp:40, r:9},
  {id:'sarago',   n:'Sarago',        en:'White bream',    v:68,   a:40,  b:280, w:62, sp:44, r:8},
  {id:'spigola',  n:'Spigola',       en:'Sea bass',       v:95,   a:80,  b:350, w:76, sp:52, r:7},
  {id:'sgombro',  n:'Sgombro',       en:'Mackerel',       v:125,  a:120, b:420, w:64, sp:66, r:6},
  {id:'dentice',  n:'Dentice',       en:'Dentex',         v:165,  a:170, b:480, w:78, sp:46, r:6},
  {id:'ricciola', n:'Ricciola',      en:'Amberjack',      v:220,  a:220, b:560, w:104,sp:62, r:5},
  {id:'cernia',   n:'Cernia',        en:'Grouper',        v:290,  a:280, b:660, w:100,sp:22, r:4},
  {id:'murena',   n:'Murena',        en:'Moray eel',      v:360,  a:330, b:740, w:118,sp:30, r:3},
  {id:'pescespada',n:'Pesce spada',  en:'Swordfish',      v:480,  a:400, b:820, w:150,sp:74, r:2},
  {id:'tonno',    n:'Tonno rosso',   en:'Bluefin tuna',   v:600,  a:450, b:830, w:150,sp:60, r:1.6},
  {id:'tonno_oro',n:'Tonno d\'oro',  en:'Golden tuna',    v:3600, a:520, b:830, w:110,sp:80, r:.28, gold:1},
];
const FISH_ABISSO = [
  {id:'calamaro',  n:'Calamaro',        en:'Squid',           v:36,   a:8,   b:130, w:60, sp:58, r:10},
  {id:'volante',   n:'Pesce volante',   en:'Flying fish',     v:50,   a:10,  b:170, w:58, sp:70, r:10},
  {id:'pesceluna', n:'Pesce luna',      en:'Ocean sunfish',   v:75,   a:20,  b:240, w:90, sp:20, r:9},
  {id:'lanterna',  n:'Pesce lanterna',  en:'Lanternfish',     v:105,  a:40,  b:300, w:46, sp:55, r:8},
  {id:'ascia',     n:'Pesce ascia',     en:'Hatchetfish',     v:140,  a:90,  b:380, w:50, sp:45, r:7},
  {id:'vipera',    n:'Pesce vipera',    en:'Viperfish',       v:190,  a:140, b:460, w:92, sp:55, r:6},
  {id:'rana',      n:'Rana pescatrice abissale', en:'Anglerfish', v:250, a:190, b:540, w:78, sp:24, r:5},
  {id:'chimera',   n:'Chimera',         en:'Ghost shark',     v:320,  a:250, b:620, w:110,sp:34, r:5},
  {id:'remo',      n:'Pesce remo',      en:'Oarfish',         v:420,  a:300, b:700, w:170,sp:26, r:4},
  {id:'goblin',    n:'Squalo goblin',   en:'Goblin shark',    v:540,  a:360, b:780, w:150,sp:58, r:3},
  {id:'drago',     n:'Pesce drago',     en:'Dragonfish',      v:680,  a:420, b:830, w:100,sp:48, r:2},
  {id:'celacanto', n:'Celacanto',       en:'Coelacanth',      v:850,  a:460, b:830, w:130,sp:22, r:1.6},
  {id:'celacanto_oro',n:'Celacanto d\'oro',en:'Golden coelacanth',v:5200,a:520,b:830,w:110,sp:70, r:.28, gold:1},
];
/* ---- Natale: dal 1 dicembre al 6 gennaio (balance.json: "xmas":"on"/"off" per forzarlo) ---- */
const XFISH = {id:'trota_natale', n:'Trota di Natale', en:'Christmas trout', v:900, a:20, b:420, w:72, sp:62, r:.08, gold:1, xmas:1};
const XGIFT = {id:'regalo', vo:80, n:'Regalo di Natale', en:'Christmas present', v:150, a:5, b:820, w:34, say:'Un regalo! Speriamo non siano calzini.', sayEn:'A present! Let\'s hope it\'s not socks.', gift:1};
const XMAS_GOAL = 12;
const ITEMS = [
  {id:'lattina',  vo:15, n:'Lattina',               en:'Can',                  v:30,  a:5,   b:250, w:30, say:'Una lattina! Qualcuno dell\'EDT è passato di qui…', sayEn:'A can! Someone from the EDT passed by here…'},
  {id:'scarpone', vo:16, n:'Scarpone',              en:'Boot',                 v:45,  a:40,  b:400, w:42, say:'Uno scarpone. L\'altro chi ce l\'ha?', sayEn:'A boot. Who\'s got the other one?'},
  {id:'forchetta',vo:17, n:'Forchetta della Fest',  en:'Fork from the Fest',   v:60,  a:60,  b:350, w:26, say:'La forchetta della Fest! Sapevo che era finita qui.', sayEn:'The fork from the Fest! I knew it ended up here.'},
  {id:'bottiglia',vo:18, n:'Messaggio in bottiglia',en:'Message in a bottle',  v:120, a:150, b:600, w:24, say:'C\'è scritto: "Tranquilli, è un giro easy".', sayEn:'It says: "Relax, it\'s an easy ride".'},
  {id:'casco',    vo:19, n:'Casco di Mirco',        en:'Mirco\'s helmet',      v:180, a:120, b:550, w:44, say:'Il casco di Mirco! Ecco perché girava senza.', sayEn:'Mirco\'s helmet! That\'s why he rode without it.'},
  {id:'orologio', vo:20, n:'Orologio da tasca',     en:'Pocket watch',         v:330, a:300, b:820, w:34, say:'Un orologio! Segna l\'ora dell\'aperitivo.', sayEn:'A watch! It says it\'s aperitivo time.'},
  {id:'anello',   vo:21, n:'Anello d\'oro',         en:'Gold ring',            v:420, a:280, b:820, w:30, say:'Un anello d\'oro… non dite niente a casa.', sayEn:'A gold ring… don\'t tell anyone at home.'},
  {id:'forziere', vo:22, n:'Forziere',              en:'Treasure chest',       v:850, a:420, b:820, w:52, say:'UN FORZIERE! Stasera offro io. Forse.', sayEn:'A TREASURE CHEST! Drinks are on me tonight. Maybe.'},
  {id:'targa',    vo:47, n:'Targa della Fake Domi', en:'Fake Domi plate',      v:260, a:180, b:700, w:44, say:'La targa della Fake Domi! Ecco dove l\'avevo persa.', sayEn:'The Fake Domi\'s license plate! So that\'s where I lost it.'},
  {id:'boccale',  vo:48, n:'Boccale dell\'Oktoberfest',en:'Oktoberfest mug',   v:140, a:60,  b:450, w:34, say:'Un boccale dell\'Oktoberfest. Vuoto, purtroppo.', sayEn:'An Oktoberfest mug. Empty, unfortunately.'},
  {id:'gopro',    vo:49, n:'Telecamera da casco',   en:'Helmet camera',        v:380, a:250, b:820, w:32, say:'Una telecamera! Chissà cosa ha ripreso… meglio non saperlo.', sayEn:'A camera! Who knows what it filmed… better not to know.'},
  {id:'ciabatta', vo:50, n:'Ciabatta di Linus',     en:'Linus\'s flip-flop',   v:70,  a:20,  b:300, w:36, say:'La ciabatta di Linus. L\'altra ce l\'ha ancora ai piedi.', sayEn:'Linus\'s flip-flop. He\'s still wearing the other one.'},
];
const OBST = {
  medusa:{w:46, say:['Una medusa! Nel lago? Ma dove siamo finiti?',31,'A jellyfish! In a lake? Where are we?'], bob:1},
  ramo:  {w:86, say:['Ahia! Un ramo. Si risale.',30,'Ouch! A branch. Back up we go.']},
  rete:  {w:96, say:['Rete! Tutto aggrovigliato. Su, su.',32,'A net! All tangled up. Up, up.']},
  gomma: {w:58, say:['Una gomma! Chi butta le gomme nel fiume?!',57,'A tyre! Who throws tyres in the river?!']},
  ancora:{w:84, say:['Un\'ancora! Qualcuno ha parcheggiato male.',46,'An anchor! Someone parked badly.']},
};
const WORLDS = [
  {id:'lago', n:'Lago alpino', en:'Alpine lake', bg:'sfondo_lago', deep:'sfondo_fondale', waterY:195, fish:FISH_LAGO,
   fade:[16,49,61], rays:'190,255,240',
   stops:[[0,[34,110,118]],[27,[16,49,61]],[120,[10,38,54]],[300,[6,24,38]],[550,[4,14,24]],[840,[8,22,26]]],
   obst:['medusa','ramo','rete'],
   boss:{id:'luccio', n:'Luccio Gigante', en:'Giant Pike', w:270, hp:3, v:3000, d:300, vo:28, txt:'Il Luccio Gigante! Preso! Questa la racconto per anni.', txtEn:'The Giant Pike! Got it! I\'ll be telling this one for years.'}},
  {id:'fiume', n:'Fiume', en:'River', bg:'sfondo_fiume', deep:'fondale_fiume', waterY:186, fish:FISH_FIUME,
   fade:[44,60,46], rays:'255,240,190',
   stops:[[0,[80,100,70]],[27,[44,60,46]],[120,[36,56,44]],[300,[28,48,40]],[550,[20,38,34]],[840,[30,36,28]]],
   obst:['ramo','rete','gomma'],
   boss:{id:'siluro', n:'Siluro Gigante', en:'Giant Catfish', w:300, hp:4, v:5200, d:340, vo:29, txt:'Il Siluro Gigante! Ma quanto pesa questo?', txtEn:'The Giant Catfish! How much does this thing weigh?'},
   unlock:{best:200, dex:8, from:'lago'}},
  {id:'mare', n:'Mare', en:'Sea', bg:'sfondo_mare', deep:'fondale_mare', waterY:208, fish:FISH_MARE,
   fade:[20,90,120], rays:'200,250,255',
   stops:[[0,[40,140,170]],[27,[20,90,120]],[120,[12,62,96]],[300,[6,36,66]],[550,[3,18,40]],[840,[10,28,40]]],
   obst:['medusa','rete','ancora'],
   boss:{id:'squalo', n:'Squalo Easy', en:'Easy Shark', w:330, hp:5, v:8500, d:380, vo:44, txt:'Lo Squalo Easy! Ve l\'avevo detto che era un giro easy!', txtEn:'The Easy Shark! I told you it was an easy ride!'},
   unlock:{best:400, dex:8, from:'fiume'}},
  {id:'abisso', n:'Abisso', en:'Abyss', bg:'sfondo_abisso', deep:'fondale_abisso', waterY:208, fish:FISH_ABISSO, dark:1,
   fade:[4,16,34], rays:'150,190,255',
   stops:[[0,[5,18,36]],[27,[4,18,40]],[120,[4,18,44]],[300,[4,16,42]],[550,[3,12,34]],[840,[6,14,26]]],
   obst:['medusa','rete','ancora'],
   boss:{id:'calamaro_gigante', n:'Calamaro Gigante', en:'Giant Squid', w:340, hp:6, v:14000, d:420, vo:70, txt:'Il Calamaro Gigante! Otto braccia e nessuna voglia di lavorare. Come l\'EDT.', txtEn:'The Giant Squid! Eight arms and no will to work. Just like the EDT.'},
   unlock:{best:600, dex:8, from:'mare', own:1}},
];
const POWERS = {
  bolla:   {w:42, dur:5, col:'120,230,255', vo:61, it:'Bolla! Per un po\' i pesci non mi vedono.', en:'Bubble! The fish can\'t see me for a while.'},
  calamita:{w:44, dur:7, col:'255,110,90',  vo:62, it:'Calamita! Venite qui, pesci e tesori!', en:'Magnet! Come here, fish and treasures!'},
  doppio:  {w:40, dur:8, col:'255,210,80',  vo:63, it:'Doppio! Ogni pesce vale il doppio.', en:'Double! Every fish is worth twice as much.'},
};
// Scenografia: sporgenze ai lati con piante e relitti (immagini dec_<mondo>_0..3: roccia, pianta, relitto, elemento alto).
// Sta dietro ai pesci, scorre più lenta dell'acqua (profondità) e non si urta.
const DECO_W = [200, 84, 150, 78], DECO_PAR = .72, DECO_TOP = {lago:.2, fiume:.16, mare:.48, abisso:.45};
const ALLFISH = [...FISH_LAGO, ...FISH_FIUME, ...FISH_MARE, ...FISH_ABISSO, XFISH];
// comportamenti: branco, scatto, onda, agguato (dalle rocce), lento
const BEH = {sardina:'school', boga:'school', sgombro:'school', alborella:'school', triotto:'school',
  pescespada:'dash', aspio:'dash', luccio:'dash', ricciola:'dash', tonno:'dash', tonno_oro:'dash', trota_oro:'dash', iridea:'dash',
  anguilla:'wave', murena:'lurk', cernia:'slow',
  calamaro:'school', volante:'school', lanterna:'school', vipera:'dash', goblin:'dash', drago:'dash', celacanto_oro:'dash', chimera:'wave', remo:'wave', pesceluna:'slow', rana:'slow', celacanto:'slow', pescegatto:'slow', bottatrice:'slow', siluro:'slow', tinca:'slow', carpa:'slow', storione:'slow'};
ALLFISH.forEach(f => f.beh = BEH[f.id] || '');
const fishById = id => ALLFISH.find(f=>f.id===id);
const UPV = {
  lenza:[50,90,140,200,280,380,500,650,820],
  amo:[3,4,5,7,9,12,15],
  mulinello:[14,17,21,26,32,40],
  esca:[1,1.15,1.3,1.5,1.75,2.1],
};
const UPG = [
  {id:'lenza', img:'ui_lenza', n:'Lenza', en:'Line', val:l=>`${UPV.lenza[l]} m`, d:l=>tr(`Arrivi a <strong>${UPV.lenza[l]} m</strong>`,`Reach <strong>${UPV.lenza[l]} m</strong>`), cost:[0,60,180,420,850,1600,2800,4600,7000]},
  {id:'amo', img:'ui_amo', n:'Amo', en:'Hook', val:l=>tr(`${UPV.amo[l]} pesci`,`${UPV.amo[l]} fish`), d:l=>tr(`Tiene <strong>${UPV.amo[l]} pesci</strong>`,`Holds <strong>${UPV.amo[l]} fish</strong>`), cost:[0,90,260,600,1200,2400,4500]},
  {id:'mulinello', img:'ui_mulinello', n:'Mulinello', en:'Reel', val:l=>`${UPV.mulinello[l]} m/s`, d:l=>tr(`Scendi a <strong>${UPV.mulinello[l]} m/s</strong>`,`Sink at <strong>${UPV.mulinello[l]} m/s</strong>`), cost:[0,70,220,520,1100,2200]},
  {id:'esca', img:'ui_esca', n:'Esca', en:'Bait', val:l=>`×${UPV.esca[l].toFixed(2)}`, d:l=>tr(`Più pesci rari, valore <strong>×${UPV.esca[l].toFixed(2)}</strong>`,`More rare fish, value <strong>×${UPV.esca[l].toFixed(2)}</strong>`), cost:[0,160,480,1100,2400,4800]},
];
// dal livello 3 in su l'attrezzatura costa di più (costCurve), così il gioco non finisce in un'ora (vedi simulazione)
const upCost = (u, l) => Math.round(u.cost[l] * (BAL.costMul||1) * (1 + (BAL.costCurve ?? .9) * Math.max(0, l-2)) / 10) * 10;
const COSTUMES = [
  {id:'base',   n:'Felpa nera',          en:'Black hoodie',     img:'barca',        tip:[.923,0], bonus:'', bonusEn:'',                       price:0},
  {id:'enduro', n:'Maglia Enduro',       en:'Enduro jersey',    img:'barca_enduro', tip:[.923,0],    bonus:'+5% monete', bonusEn:'+5% coins',  cm:1.05,      price:1500},
  {id:'giallo', n:'Impermeabile giallo', en:'Yellow raincoat',  img:'barca_giallo', tip:[.958,0],    bonus:'Più pesci rari', bonusEn:'More rare fish', rare:1.25, price:3500},
  {id:'pirata', n:'Capitano Pirata',     en:'Pirate Captain',   img:'barca_pirata', tip:[.923,0], bonus:'+15% monete', bonusEn:'+15% coins', cm:1.15,     perle:250, pass:1},
  {id:'muta',   n:'Muta da sub',         en:'Wetsuit',          img:'barca_muta',   tip:[.923,0],     bonus:'Scendi più veloce del 15%', bonusEn:'Sink 15% faster', fast:1.15, price:2500},
  {id:'squalo', n:'Costume Squalo Easy', en:'Easy Shark costume', img:'barca_squalo', tip:[.923,0],   bonus:'+25% monete al mare', bonusEn:'+25% coins at sea', sea:1.25, boss:'mare'},
  {id:'natale', n:'Babbo Natale',        en:'Santa Claus',      img:'barca_natale', tip:[.923,0],   bonus:'Tesori +30%', bonusEn:'Treasures +30%', tre:1.3, perle:200, vo:'natale'},
  {id:'domi',   n:'Pilota Fake Domi',    en:'Fake Domi rider',  img:'barca_domi',   tip:[.923,0],   bonus:'+10% monete, discesa +10%', bonusEn:'+10% coins, sink +10%', cm:1.1, fast:1.1, perle:300, vo:'domi'},
  {id:'mago',   n:'Mago Easy',           en:'Easy Wizard',      img:'barca_mago',   tip:[.923,0],   bonus:'Pesci rari +40%', bonusEn:'Rare fish +40%', rare:1.4, perle:400, vo:'mago'},
];
const PRODUCTS = [
  {id:'pass_pescatore', n:'Pass del Pescatore', d:'Monete ×2 per sempre e costume Capitano Pirata', price:'2,99 €', kind:'pass'},
  {id:'perle_100',  n:'100 Perle',  d:'Un pugno di perle', den:'A handful of pearls', price:'0,99 €', perle:100},
  {id:'perle_550',  n:'550 Perle',  d:'Il più scelto', den:'Most popular', price:'4,99 €', perle:550},
  {id:'perle_1200', n:'1200 Perle', d:'Il forziere', den:'The treasure chest', price:'9,99 €', perle:1200},
];
// Zavorra: bonus a consumo in monete, si sceglie prima del lancio. Fino a diveTo (parte della lenza) l'amo scende veloce e nulla lo ferma,
// poi la pesca riprende normale: l'ultimo tratto, e quindi il record e i premi alti del torneo, resta da guadagnare.
const ZAVORRA = {n:'Zavorra', en:'Sinker'};
const diveM = () => Math.round(UPV.lenza[S.lv.lenza] * (BAL.diveTo ?? .7));
// prezzo per livello di lenza: poco sopra il guadagno in più di un giocatore medio, così serve ad arrivare giù e non a fare monete
const ZAV_COST = [120,220,350,500,800,1400,2200,4500,6500];
const zavCost = () => Math.round(ZAV_COST[S.lv.lenza] * (BAL.diveCost ?? 1) / 10) * 10;
const PERLE_SHOP = [
  {id:'esca_oro', n:'Esca d\'oro', en:'Golden bait', d:'Prossimo lancio: valore ×2 e più pesci rari', den:'Next cast: value ×2 and more rare fish', cost:40},
  {id:'salv',     n:'Salvagente', en:'Life ring', d:'Se sbatti contro un ostacolo scendendo, continui a scendere', den:'If you hit an obstacle on the way down, you keep going', cost:30},
  {id:'sacco',    n:'Sacco di monete', en:'Bag of coins', d:'monete subito (crescono con i tuoi bottini)', den:'coins right away (grows with your best loot)', cost:100},
];
const sackCoins = () => Math.max(2500, Math.round((S.bestEarn||0)*3/100)*100);
// scie dell'amo (solo estetica, in perle)
const TRAILS = [
  {id:'',      n:'Nessuna',       en:'None',        cols:[], cost:0},
  {id:'oro',   n:'Bolle d\'oro',   en:'Golden bubbles', cols:['#ffd75e','#fff1b0'], cost:60},
  {id:'arco',  n:'Arcobaleno',    en:'Rainbow',     cols:['#ff5a5a','#ffb347','#fff35a','#5aff8a','#5ab4ff','#b45aff'], cost:90},
  {id:'edt',   n:'Fuoco EDT',     en:'EDT fire',    cols:['#111111','#e5332a','#ffd21f'], cost:120},
];
// livelli Maestro: dopo il massimo l'attrezzatura continua a migliorare
const MAESTRO = {
  lenza:    {d:m=>tr(`Bonus profondità <strong>+${m*10}%</strong>`,`Depth bonus <strong>+${m*10}%</strong>`), max:99},
  amo:      {d:m=>tr(`<strong>+${m}</strong> pesci sull'amo`,`<strong>+${m}</strong> fish on the hook`), max:10},
  mulinello:{d:m=>tr(`Potenziamenti <strong>+${m*10}%</strong> di durata`,`Power-ups last <strong>+${m*10}%</strong>`), max:99},
  esca:     {d:m=>tr(`Valore pesci <strong>+${m*5}%</strong>`,`Fish value <strong>+${m*5}%</strong>`), max:99},
};
const mxCost = (u, m) => Math.round(upCost(u, u.cost.length-1) * (BAL.mxBase ?? 2.5) * Math.pow(1.45, m) / 10) * 10;
const DAILY = [60,100,150,220,300,420,800];
const DAILY_PERLE = 15; // il 7° giorno di fila dà anche perle
const LINES = { // [testo, file voce, testo inglese]
  greet:[['Ciao! Sono Costa. Andiamo a pescare?',0,'Hi! I\'m Costa. Shall we go fishing?']],
  back:[['Ehi, è un po\' che non ci vediamo. Andiamo a pescare?',42,'Hey, long time no see. Shall we go fishing?']],
  start:[['Si va giù. Tranquilli, è un giro easy.',1,'Down we go. Relax, it\'s an easy ride.'],['Oggi si mangia pesce. Spero.',2,'Fish for dinner tonight. Hopefully.'],['Lancio perfetto. Come sempre. Quasi.',3,'Perfect cast. As always. Almost.']],
  bite:[['Abboccato! Ora si risale!',4,'Got a bite! Reel it in!'],['Eccone uno! Su, su, su!',5,'There\'s one! Up, up, up!'],['Preso! Recupero!',6,'Hooked! Reeling in!']],
  full:[['Amo pieno! Più di così non ci sta.',7,'Hook\'s full! Can\'t fit any more.'],['Basta, che poi la barca affonda.',8,'That\'s enough, or the boat will sink.']],
  record:[['Nuovo record! Manco al Giro Easy si va così giù.',9,'New record! Not even the Easy Ride goes this deep.'],['Mai stato così in fondo. E ne ho viste…',10,'Never been this deep. And I\'ve seen things…']],
  gold:[['LA TROTA D\'ORO! Ditelo all\'EDT!',11,'THE GOLDEN TROUT! Tell the EDT!']],
  goldRiver:[['Lo STORIONE D\'ORO! Ditelo all\'EDT!',56,'THE GOLDEN STURGEON! Tell the EDT!']],
  goldSea:[['IL TONNO D\'ORO! Stasera sushi per tutto l\'EDT!',45,'THE GOLDEN TUNA! Sushi for the whole EDT tonight!']],
  empty:[['Niente? Il lago oggi fa lo sciopero.',12,'Nothing? The lake\'s on strike today.'],['Zero pesci. Colpa dell\'esca, ovvio.',13,'Zero fish. Blame the bait, obviously.']],
  perfect:[['Lancio PERFETTO!',14,'PERFECT cast!']],
  maxline:[['Fine della lenza! Su!',23,'End of the line! Back up!']],
  mission:[['Missione completata! Me la merito, una birra.',25,'Mission complete! I deserve a beer.']],
  daily:[['Premio del giorno! Tornate domani che ce n\'è ancora.',26,'Daily reward! Come back tomorrow, there\'s more.']],
  bossNear:[['Attenzione… c\'è qualcosa di enorme là sotto.',27,'Careful… there\'s something huge down there.']],
  river:[['Si cambia aria: andiamo al fiume!',33,'Change of scenery: let\'s go to the river!']],
  sea:[['Si va al mare! Costume, crema e canna da pesca.',43,'Off to the sea! Swimsuit, sunscreen and fishing rod.']],
  costume:[['Bella questa, eh? Ora sì che si pesca.',34,'Nice one, eh? Now we\'re fishing.']],
  tut1:[['Tocca quando la barra arriva in fondo.',35,'Tap when the bar reaches the end.']],
  tut2:[['Trascina il dito per schivare i pesci mentre scendi.',36,'Drag your finger to dodge the fish on the way down.']],
  tut3:[['Quando abbocca si risale: passa sui pesci per prenderne di più.',37,'When something bites, you go up: swipe through fish to catch more.']],
  tut4:[['Con le monete compri attrezzatura migliore. Più giù vai, più guadagni.',38,'Use coins to buy better gear. The deeper you go, the more you earn.']],
  combo:[['Combo! Vai così!',39,'Combo! Keep it up!']],
  bigRiver:[['Che pescata! Il fiume è generoso.',40,'What a catch! The river is generous.']],
  bigSea:[['Il mare non delude mai.',60,'The sea never disappoints.']],
  pass:[['Il Pass del Pescatore: monete doppie per sempre e raddoppi gratis, senza video. Mica male.',71,'The Fisherman\'s Pass: double coins forever and free doubles, no videos. Not bad.']],
  abyss:[['Si va nell\'abisso! Portate una torcia… e il coraggio.',68,'Into the abyss! Bring a torch… and some courage.']],
  goldAbyss:[['IL CELACANTO D\'ORO! Un fossile vivente… e pure d\'oro! Ditelo all\'EDT!',69,'THE GOLDEN COELACANTH! A living fossil… made of gold! Tell the EDT!']],
  salv:[['Salvagente! Ci è andata bene, si continua a scendere.',72,'Life ring! Close call, we keep going down.']],
  maestro:[['Attrezzatura da maestro! Ora sì che si ragiona.',73,'Master gear! Now we\'re talking.']],
  bossBack:[['È tornato… ed è ancora più arrabbiato!',74,'It\'s back… and it\'s even angrier!']],
  natale:[['Oh oh oh! Quest\'anno i regali li pesco io.',75,'Ho ho ho! This year I\'m fishing for the presents myself.']],
  mago:[['Con questo cappello i pesci rari arrivano per magia.',76,'With this hat, rare fish show up like magic.']],
  domi:[['La tuta della Fake Domi! Ora scendo come in fuoristrada.',77,'The Fake Domi gear! Now I go down like I\'m riding off-road.']],
  xmas:[['È Natale anche al lago! Pescate i regali che ha perso Babbo Natale.',79,'It\'s Christmas at the lake too! Fish up the presents Santa lost.']],
  xfish:[['La trota col cappello di Babbo Natale! Questa la mettiamo nel presepe.',81,'The trout in a Santa hat! This one goes in the nativity scene.']],
  xdone:[['Dodici regali! Il costume di Babbo Natale è tuo.',82,'Twelve presents! The Santa outfit is yours.']],
  medal:[['Medaglia! Mettila vicino a quelle del motocross.',83,'A medal! Put it next to the motocross ones.']],
  streak7:[['Sette giorni di fila! Neanche al bar sono così costante.',84,'Seven days in a row! I\'m not even this regular at the bar.']],
  tipMx:[['L\'attrezzatura è al massimo? Niente paura: adesso ci sono i livelli Maestro.',85,'Gear maxed out? No worries: now there are Master levels.']],
  tipSalv:[['Il salvagente ti salva da un urto: invece di risalire, si continua a scendere.',86,'The life ring saves you from one hit: instead of going back up, you keep going down.']],
  tipKg:[['Ogni pesce ha il suo peso: nell\'album trovi i tuoi record.',87,'Every fish has its own weight: your records are in the album.']],
  friends:[['Aggiungi gli amici e vediamo chi pesca più giù!',78,'Add your friends and let\'s see who fishes deepest!']],
  rare:[['Questo è raro! Fotografatelo, che nessuno ci crede.',51,'This one\'s rare! Take a picture, nobody will believe it.'],['Guarda che bestia! Questo lo appendo in garage.',52,'Look at that beast! I\'m hanging this one in the garage.']],
  bigFish:[['Pesce grosso! Tieni duro, Costa!',58,'Big fish! Hang in there, Costa!']],
  evEasy:[['È la Settimana Easy: monete doppie per tutti!',53,'It\'s Easy Week: double coins for everyone!']],
  evTour:[['Torneo del weekend! Vediamo chi va più giù.',54,'Weekend tournament! Let\'s see who goes deepest.']],
  reward:[['Grazie! Ecco il bottino raddoppiato.',55,'Thanks! Here\'s your loot, doubled.']],
  challenge:[['Ti sfido: batti il mio record, se ci riesci!',59,'I challenge you: beat my record, if you can!']],
  medusa:[['Le meduse non si pescano: pungono! Schivale.',64,'You can\'t catch jellyfish: they sting! Dodge them.']],
  muta:[['Muta da sub: ora vado giù come un sasso.',65,'Wetsuit on: now I sink like a stone.']],
  squaloCos:[['Il costume da Squalo Easy! Ora mi temono tutti.',66,'The Easy Shark costume! Now everyone fears me.']],
  zavTip:[['Ti regalo una zavorra: attivala e scendi giù senza che i pesci ti prendano!',null,'Here\'s a free sinker: switch it on and go deep without fish grabbing you!']],
  zavGo:[['Zavorra! Si scende dritti, i pesci guardano e basta.',null,'Sinker on! Straight down, the fish can only watch.']],
  powerTip:[['Prendi bolle, calamite e monete d\'oro: ti danno una mano!',67,'Grab bubbles, magnets and gold coins: they give you a hand!']],
};
const pick = a => a[(Math.random()*a.length)|0];
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today = () => dayKey(new Date());
const dayDiff = (a, b) => Math.round((new Date(b+'T12:00') - new Date(a+'T12:00'))/864e5);

/* ====================== SALVATAGGIO ====================== */
const SAVE_KEY = 'costa_pescatore_v1';
const freshSave = () => ({coins:0,best:0,total:0,lv:{lenza:0,amo:0,mulinello:0,esca:0},dex:{},items:{},runs:0,
  mus:70,sfx:90,voiceOn:true,vibOn:true, world:'lago', bestW:{}, cos:['base'], cosSel:'base', perle:0, pass:false,
  escaOro:0, tut:0, mis:null, daily:{last:'',streak:0}, lastPlay:'', bosses:{}, perfects:0,
  lang:null, tour:{}, evSaid:'', ads:{d:'',n:0}, mx:{lenza:0,amo:0,mulinello:0,esca:0}, salv:0, trails:[''], trail:'', bStar:{}, rec:{}, giants:0, zav:1,
  pf:{d:'',n:0}, tok:[], lic:{l:1,x:0}, me:'', uid:'', friends:{}, xmas:{y:0,g:0,done:0}, ach:{}, stats:{runs:0,depth:0,earn:0,fish:0,obst:0,bossTry:0,bossWin:0,maxD:0,days:{}}});
let S = freshSave();
try { const L = JSON.parse(localStorage.getItem(SAVE_KEY)||'{}'); S = Object.assign(freshSave(), L); S.lv = Object.assign(freshSave().lv, L.lv||{}); S.mx = Object.assign(freshSave().mx, L.mx||{});
  if (L.runs && L.tut==null) S.tut = 9;
  if (!L.bestW && L.best) S.bestW = {lago:L.best};
  // chi giocava già prima della Licenza parte dal livello che si è guadagnato (senza perle arretrate)
  if (!L.lic && S.runs){ const st = S.stats||{}; let x = Math.round((st.depth||0)/5 + (st.fish||S.total||0)*3 + Object.keys(S.dex||{}).length*25), l = 1;
    while (x >= 100 + 40*(l-1)){ x -= 100 + 40*(l-1); l++; } S.lic = {l, x}; } } catch(e) {}
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch(e) {} };
if (!S.uid){ S.uid = Math.random().toString(36).slice(2,10); }
if (!S.lang) S.lang = /^it/i.test(navigator.language||'it') ? 'it' : 'en';
const EN = () => S.lang === 'en';
const tr = (it, en) => EN() && en != null ? en : it;
const nm = o => tr(o.n, o.en);                         // nome tradotto (pesci, mondi, boss, tesori)
const ln = l => [tr(l[0], l[2]), l[1]];               // battuta tradotta [testo, voce]
const I18N = {
  depth:['Profondità','Depth'], hook:['Amo','Hook'], record:['Record','Record'], cast:['Lancia l\'amo','Cast the line'], shop:['Negozio','Shop'],
  ranks:['Classifica','Ranking'], settings:['Opzioni','Options'], caught:['Pescati','Caught'], hit:['Colpiti in volo','Hit in the air'],
  double:['Raddoppia con un video','Double it with a video'], again:['Lancia ancora','Cast again'], challenge:['Sfida un amico','Challenge a friend'], challengeS:['Sfida','Challenge'],
  gear:['Attrezzatura','Gear'], costumes:['Costumi','Outfits'], pearls:['Perle e Pass','Pearls & Pass'], done:['Fatto','Done'], fish:['Pesci','Fish'],
  treasures:['Tesori','Treasures'], close:['Chiudi','Close'], missions:['Missioni di oggi','Today\'s missions'], dailyK:['Torna ogni giorno, il premio cresce','Come back every day, the reward grows'],
  daily:['Premio del giorno','Daily reward'], settingsT:['Impostazioni','Settings'], music:['Musica','Music'], musicD:['Sottofondo con chitarra e ukulele','Guitar and ukulele soundtrack'],
  sfx:['Effetti sonori','Sound effects'], sfxD:['Tuffi, mulinello, monete','Splashes, reel, coins'], voice:['Voce di Costa','Costa\'s voice'], voiceD:['Le battute parlate','Spoken lines'],
  vib:['Vibrazione','Vibration'], vibD:['Quando abbocca e quando colpisci','On bites and hits'], lang:['Lingua','Language'], tut:['Rivedi il tutorial','Replay the tutorial'],
  tutD:['Riparte al prossimo lancio','Starts on your next cast'], tutB:['Rivedi','Replay'], stats:['Statistiche per i test','Stats for testers'], statsD:['Copia i tuoi numeri e mandali a Costa','Copy your numbers and send them to Costa'],
  copy:['Copia','Copy'], saveT:['Salvataggio','Save'], saveD:['Copia il codice per spostare la partita su un altro telefono','Copy the code to move your game to another phone'], export:['Copia','Copy'], import:['Carica','Load'], load:['Carica','Load'], reset:['Azzera i progressi','Reset progress'], tour:['Torneo','Tournament'], records:['Record','Records'], friends:['Amici','Friends'], gplay:['Classifica Google Play','Google Play ranking'], nameK:['Serve per la classifica con gli amici','It\'s for the ranking with your friends'], nameT:['Come ti chiami, pescatore?','What\'s your name, fisher?'], nameOk:['Fatto','Done'], nameSkip:['Dopo','Later'], nameR:['Il tuo nome','Your name'], nameRD:['Quello che vedono gli amici in classifica','What your friends see in the ranking'],
  loading:['Costa sta preparando le esche…','Costa is getting the bait ready…'],
  lic:['Licenza','License'],
  back:['Indietro','Back'], menu:['Menu','Menu'], resume:['Continua a pescare','Keep fishing'], toMenu:['Torna al menu','Back to menu'],
  pauseK:['Costa tiene ferma la lenza','Costa is holding the line'], pauseT:['Pausa','Paused'],
  pauseD:['Se torni al menu adesso perdi le monete di questo lancio.','If you go back to the menu now you lose the coins from this cast.'],
  notifK:['Promemoria','Reminders'], notifT:['Ti avviso quando c\'è il premio?','Shall I tell you when the reward is ready?'],
  notifD:['Al massimo un avviso al giorno per il premio e uno il sabato per il torneo. Niente spam, parola di Costa.','At most one reminder a day for the reward and one on Saturday for the tournament. No spam, Costa\'s word.'],
  notifOk:['Sì, avvisami','Yes, remind me'], notifNo:['No grazie','No thanks'],
};
function applyLang(){
  document.documentElement.lang = S.lang;
  document.querySelectorAll('[data-i]').forEach(el => { const v = I18N[el.dataset.i]; if (v) el.textContent = tr(v[0], v[1]); });
  document.querySelectorAll('#langSeg button').forEach(b => b.classList.toggle('on', b.dataset.l === S.lang));
}
const W = () => WORLDS.find(w=>w.id===S.world) || WORLDS[0];
const costume = () => COSTUMES.find(c=>c.id===S.cosSel) || COSTUMES[0];
const dexOf = id => WORLDS.find(w=>w.id===id).fish.filter(f=>S.dex[f.id]).length;
const unlockBest = w => w.unlock.own ? (S.bestW[w.unlock.from]||0) : S.best;
const worldOpen = w => !w.unlock || unlockBest(w) >= w.unlock.best || dexOf(w.unlock.from) >= w.unlock.dex;
const unlockTxt = w => { const f = WORLDS.find(x=>x.id===w.unlock.from); const where = w.unlock.own ? tr(` (${f.n.toLowerCase()})`, ` (${f.en.toLowerCase()})`) : ''; return tr(`Record ${w.unlock.best} m${where} o ${w.unlock.dex} pesci: ${f.n.toLowerCase()}`, `Record ${w.unlock.best} m${where} or ${w.unlock.dex} ${f.en.toLowerCase()} fish`); };

/* ====================== IMMAGINI ====================== */
const IMG = {};
const toLoad = ['sfondo_lago_neve','regalo','sfondo_lago','sfondo_fondale','sfondo_fiume','fondale_fiume','sfondo_mare','fondale_mare','sfondo_abisso','fondale_abisso','barca','barca_esulta','amo','zavorra',
  ...COSTUMES.map(c=>c.img).filter(i=>i!=='barca'),
  ...ALLFISH.map(f=>f.id), ...ITEMS.map(i=>i.id), ...WORLDS.flatMap(w=>DECO_W.map((_,i)=>`dec_${w.id}_${i}`)), ...Object.keys(OBST), ...Object.keys(POWERS).map(k=>'pw_'+k), ...WORLDS.map(w=>w.boss.id).filter(id=>!fishById(id))];
function loadAll(){
  let n = 0; const tick = () => { n++; const b = document.getElementById('ldBar'); if (b) b.style.width = Math.round(n/toLoad.length*100)+'%'; };
  return Promise.all(toLoad.map(id => new Promise(res => {
    const im = new Image(); im.onload = () => { IMG[id] = im; tick(); res(); }; im.onerror = () => { tick(); res(); }; im.src = `assets/${id}.webp?v=7`;
  })));
}
const SPR = {};
// Pesci scuri: si schiariscono in base alla loro luminosità media, così si vedono anche in profondità
const LIFT = {};
function liftOf(id, im){
  if (LIFT[id]) return LIFT[id];
  let k = 1; try { const c = document.createElement('canvas'); c.width = c.height = 24; const x = c.getContext('2d', {willReadFrequently:true}); x.drawImage(im,0,0,24,24);
    const d = x.getImageData(0,0,24,24).data; let s = 0, n = 0; for (let i=0;i<d.length;i+=4) if (d[i+3] > 128){ s += d[i]*.3 + d[i+1]*.59 + d[i+2]*.11; n++; }
    if (n) k = Math.max(1, Math.min(1.9, 105/(s/n))); } catch(e){}
  return LIFT[id] = k;
}
function prerender(id, w, key=id, lift=false){
  const im = IMG[id]; if (!im) return null;
  const br = lift ? liftOf(id, im) : 1;
  const k = Math.min(2.5, DPR*SCALE);
  const cw = Math.ceil(w*k), ch = Math.ceil(w*im.height/im.width*k);
  const mk = flip => { const c = document.createElement('canvas'); c.width=cw; c.height=ch; const x=c.getContext('2d');
    if (br > 1.02 && 'filter' in x) x.filter = `brightness(${br.toFixed(2)})`;
    if (flip){ x.translate(cw,0); x.scale(-1,1); } x.drawImage(im,0,0,cw,ch); return c; };
  return SPR[key] = {r:mk(false), l:mk(true), w, h:w*im.height/im.width};
}

/* ====================== CANVAS ====================== */
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const LW = 390; let LH = 700, DPR = 1, SCALE = 1;
const BOAT_W = 200;
function resize(){
  DPR = Math.min(window.devicePixelRatio||1, 2);
  const vw = cv.clientWidth || innerWidth, vh = cv.clientHeight || innerHeight; // su schermi larghi il gioco sta in una colonna (style.css)
  cv.width = Math.round(vw*DPR); cv.height = Math.round(vh*DPR);
  SCALE = vw/LW; LH = vh/SCALE;
  if (IMG.barca) buildSprites();
}
function buildSprites(){
  ALLFISH.forEach(f=>prerender(f.id,f.w,f.id,true)); ITEMS.forEach(i=>prerender(i.id,i.w)); prerender(XGIFT.id, XGIFT.w);
  Object.entries(OBST).forEach(([k,o])=>prerender(k,o.w));
  COSTUMES.forEach(c=>prerender(c.img,BOAT_W)); prerender('barca_esulta',BOAT_W); prerender('amo',12); prerender('zavorra',26);
  WORLDS.forEach(w=>prerender(w.boss.id, w.boss.w, 'boss_'+w.id));
  Object.entries(POWERS).forEach(([k,p])=>prerender('pw_'+k, p.w));
  WORLDS.forEach(w=>DECO_W.forEach((dw,i)=>prerender(`dec_${w.id}_${i}`, dw)));
}
addEventListener('resize', resize);

/* ====================== AUDIO ====================== */
let AC = null, MASTER, MUS, AMB, SFXG, musicSrc = null, ambSrc = null, reelSrc = null, voiceSrc = null;
const SND = {};
const SND_FILES = ['splash','reel','bite','jump','pop','treasure','coins','ambient','bigfish']; // le musiche si caricano una alla volta (startMusic)
const VOX = {}; // voci ancora compresse: si decodificano solo quando Costa parla (tutte insieme occupavano 50 MB)
const VOX_BPS = 5000; // mp3 a 40 kbit/s: dalla grandezza si sa quanto dura la battuta
const VOICE_N = 88;
function initAudio(){
  if (AC) return AC;
  try { AC = new (window.AudioContext||window.webkitAudioContext)(); } catch(e){ return null; }
  MASTER = AC.createGain(); MASTER.gain.value = 1; MASTER.connect(AC.destination);
  MUS = AC.createGain(); MUS.gain.value = musBase(); MUS.connect(MASTER);
  AMB = AC.createGain(); AMB.gain.value = 0; AMB.connect(MASTER);
  SFXG = AC.createGain(); SFXG.gain.value = S.sfx/100; SFXG.connect(MASTER);
  const load = (key, url) => fetch(url).then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(buf => { SND[key] = buf; onLoaded(key); }).catch(()=>{});
  SND_FILES.forEach(k => load(k, `assets/audio/${k}.mp3?v=2`)); startMusic();
  loadVoices();
  return AC;
}
let voiceLang = null;
function loadVoices(){
  if (!AC || voiceLang === S.lang) return; voiceLang = S.lang; const dir = EN() ? 'voce_en' : 'voce', lang = S.lang;
  for (let i=0;i<VOICE_N;i++){ if (i===24) continue; delete VOX[i];
    fetch(`assets/${dir}/${String(i).padStart(2,'0')}.mp3?v=5`).then(r => r.ok ? r.arrayBuffer() : Promise.reject())
      .then(b => { if (voiceLang === lang) VOX[i] = b; }).catch(()=>{}); }
}
function ac(){ const a = initAudio(); if (a && a.state==='suspended') a.resume(); return a; }
const trackOf = id => id==='fiume' ? 'musica_fiume' : id==='mare' ? 'musica_mare' : id==='abisso' ? 'musica_abisso' : isXmas() ? 'musica_natale' : 'musica';
let musicKey = null, musicWait = null, musicGain = null;
function onLoaded(k){ if (k==='ambient') startAmb(); }
function startMusic(){ // musica diversa per ogni mondo, con dissolvenza
  if (!AC) return; const key = trackOf(S.world); if (key === musicKey){ musicWait = null; return; } if (key === musicWait) return;
  musicWait = key;
  fetch(`assets/audio/${key}.mp3?v=2`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => AC.decodeAudioData(b))
    .then(buf => { if (musicWait !== key) return; musicWait = null; playMusic(key, buf); }).catch(() => { if (musicWait === key) musicWait = null; });
}
function playMusic(key, buf){ // in memoria resta solo la musica che suona
  const old = musicSrc, og = musicGain;
  const src = AC.createBufferSource(), g = AC.createGain(); src.buffer = buf; src.loop = true; g.gain.value = 0; src.connect(g).connect(MUS); src.start();
  g.gain.setTargetAtTime(1, AC.currentTime, .6); musicSrc = src; musicGain = g; musicKey = key;
  if (old){ og.gain.setTargetAtTime(0, AC.currentTime, .5); setTimeout(()=>{ try { old.stop(); } catch(e){} }, 2500); }
}
function startAmb(){ if (!AC || ambSrc || !SND.ambient) return; ambSrc = AC.createBufferSource(); ambSrc.buffer = SND.ambient; ambSrc.loop = true; ambSrc.connect(AMB); ambSrc.start(); }
function play(k, vol=1, rate=1){
  if (!AC || !SND[k]) return null; const src = AC.createBufferSource(), g = AC.createGain();
  src.buffer = SND[k]; src.playbackRate.value = rate; g.gain.value = vol; src.connect(g).connect(SFXG); src.start(); return src;
}
function ramp(g, v, t=.4){ if (!g || !AC) return; const n = AC.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(v, n, t/3); }
function reel(on){
  if (!AC) return;
  if (on && !reelSrc && SND.reel){ reelSrc = AC.createBufferSource(); reelSrc.buffer = SND.reel; reelSrc.loop = true; const g = AC.createGain(); g.gain.value = .35; reelSrc.connect(g).connect(SFXG); reelSrc.start(); }
  if (!on && reelSrc){ try { reelSrc.stop(); } catch(e){} reelSrc = null; }
}
const musBase = () => .45*S.mus/100;
function voicePlaying(){ return !!voiceSrc; }
function voice(i){
  if (!S.voiceOn || !AC || !VOX[i]) return 0;
  if (voiceSrc) return -1;                       // mai interrompere Costa
  const src = AC.createBufferSource(); const g = AC.createGain(); g.gain.value = 1.2;
  src.connect(g).connect(MASTER); voiceSrc = src;
  AC.decodeAudioData(VOX[i].slice(0)).then(buf => { src.buffer = buf; src.start(); }).catch(() => src.onended());
  ramp(MUS, musBase()*.25, .2); ramp(SFXG, S.sfx/100*.5, .15);
  src.onended = () => { if (voiceSrc===src){ voiceSrc = null; ramp(MUS, musBase(), .8); ramp(SFXG, S.sfx/100, .4); setTimeout(flushSay, 250); } };
  return VOX[i].byteLength/VOX_BPS;
}
function applyVolumes(){ if (!AC) return; MUS.gain.value = musBase(); SFXG.gain.value = S.sfx/100; }
function tone(f, d=.12, type='sine', vol=.18, slide=0){
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.type = type; o.frequency.setValueAtTime(f,t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide), t+d);
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(g).connect(SFXG); o.start(t); o.stop(t+d+.02);
}
const SFX = {
  splash:()=>play('splash',.9), bite:()=>play('bite',1),
  catch:n=>play('bite',.7,1+n*.06) || tone(440+n*60,.09,'triangle',.16,200),
  jump:()=>play('jump',.8), pop:n=>play('pop',.9,1+Math.min(n,12)*.04) || tone(700,.07,'square',.1,-300),
  coin:()=>play('coins',.8), treasure:()=>play('treasure',.9), buy:()=>play('coins',.6,1.2) || tone(600,.08,'triangle',.15,400),
  bump:()=>{ play('jump',.6,.6); tone(110,.25,'sawtooth',.12,-60); },
  boss:()=>{ tone(90,.5,'sawtooth',.14,-30); setTimeout(()=>tone(70,.6,'sawtooth',.12,-20),250); },
  big:()=>play('bigfish',.85) || tone(160,.3,'sawtooth',.12,-60),
};
const buzz = ms => { if (!S.vibOn) return; try { navigator.vibrate && navigator.vibrate(ms); } catch(e){} };

/* ====================== UI di base ====================== */
const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('it-IT');
let sayT = 0, sayUntil = 0, pending = null;
// Costa non viene mai interrotto: le battute normali durante una frase si saltano, quelle importanti (prio>=2) aspettano.
function say(t, ms=2400, vo, prio=1){
  if (Array.isArray(t)){ vo = t[1]; t = tr(t[0], t[2]); }
  const busy = voicePlaying() || performance.now() < sayUntil;
  if (busy){ if (prio >= 2 && (!pending || prio >= pending.prio)) pending = {t, ms, vo, prio}; return false; }
  let dur = 0;
  if (vo!=null){ dur = voice(vo); if (dur === -1){ if (prio >= 2) pending = {t, ms, vo, prio}; return false; } }
  ms = Math.max(ms, dur*1000 + 400);
  sayUntil = performance.now() + ms;
  $('sayTxt').textContent = t; $('say').classList.add('on'); clearTimeout(sayT);
  sayT = setTimeout(()=>{ $('say').classList.remove('on'); setTimeout(flushSay, 200); }, ms);
  return true;
}
// a fine lancio i fumetti vecchi (es. il tutorial) spariscono, così non coprono il risultato
function clearSay(){ pending = null; sayUntil = 0; clearTimeout(sayT); $('say').classList.remove('on'); }
function flushSay(){ if (!pending || voicePlaying() || performance.now() < sayUntil) return; const p = pending; pending = null; say(p.t, p.ms, p.vo, p.prio); }
let hintT = 0;
function hint(t, ms=1800){ $('hint').textContent = t; $('hint').classList.add('on'); clearTimeout(hintT); if (ms) hintT = setTimeout(()=>$('hint').classList.remove('on'), ms); }
function hideHint(){ $('hint').classList.remove('on'); }
const PANELS = ['menu','result','shop','album','settings','missions','daily','ranks','nameP','notifP','pause'];
let current = 'menu';
function show(id){
  current = id;
  PANELS.forEach(p=>$(p).hidden = p!==id);
  const nav = !!id && id!=='menu'; $('nav').hidden = !nav; document.body.classList.toggle('innav', nav);
  document.body.classList.toggle('inmenu', id==='menu');
  document.body.classList.toggle('inpanel', !!id); // fuori dal gioco gli avvisi vanno in alto, così non coprono i pulsanti
  if (id==='menu') requestAnimationFrame(()=>document.body.style.setProperty('--cardH', document.querySelector('.menuCard').offsetHeight+'px'));
}
let shopReturn = 'menu', shopTab = 'attrezzatura', albumTab = 'lago';
function toast(t){ const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove('on'), 2200); }

/* ====================== MISSIONI ====================== */
function rng(seed){ let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h>>>15), 2246822507); h = Math.imul(h ^ (h>>>13), 3266489909); return ((h ^= h>>>16) >>> 0) / 4294967296; }; }
function makeMissions(){
  const r = rng(today()+'costa'), maxD = UPV.lenza[S.lv.lenza];
  const pool = WORLDS.filter(worldOpen).flatMap(w=>w.fish).filter(f=>f.a < maxD*0.85 && !f.gold);
  const lvl = Math.min(3, Math.floor(S.best/150));
  const types = ['catch','catch2','depth','earn','total','treasure','combo','perfect'];
  const chosen = []; while (chosen.length < 3){ const t = types[(r()*types.length)|0]; if (!chosen.includes(t)) chosen.push(t); }
  const rw = base => Math.round((base + lvl*60)/10)*10;
  return chosen.map(t => {
    if (t==='catch' || t==='catch2'){ const f = pool[(r()*pool.length)|0] || FISH_LAGO[1]; const n = 2 + ((r()*3)|0); return {t:'catch', sp:f.id, n, p:0, rw:rw(90 + f.v), txt:`Pesca ${n} × ${f.n}`}; }
    if (t==='depth'){ const n = Math.max(40, Math.round(maxD*0.9/10)*10); return {t, n, p:0, rw:rw(120), txt:`Scendi a ${n} m`}; }
    if (t==='earn'){ const n = Math.round((80 + S.best*1.6)/10)*10; return {t, n, p:0, rw:rw(140), txt:`Guadagna ${fmt(n)} monete in un lancio`}; }
    if (t==='total'){ const n = 8 + ((r()*10)|0); return {t, n, p:0, rw:rw(110), txt:`Pesca ${n} pesci in tutto`}; }
    if (t==='treasure'){ return {t, n:1, p:0, rw:rw(130), txt:'Trova un tesoro'}; }
    if (t==='combo'){ const n = 3 + ((r()*2)|0); return {t, n, p:0, rw:rw(120), txt:`Fai una combo da ${n}`}; }
    return {t:'perfect', n:2, p:0, rw:rw(100), txt:'Fai 2 lanci perfetti'};
  });
}
function misText(m){
  const n = fmt(m.n);
  switch (m.t){
    case 'catch': { const f = fishById(m.sp) || FISH_LAGO[1]; const w = WORLDS.find(w=>w.fish.includes(f)); return tr(`Pesca ${n} × ${f.n}`, `Catch ${n} × ${f.en}`) + (w ? ` (${nm(w)})` : ''); }
    case 'depth': return tr(`Scendi a ${n} m`, `Reach ${n} m`);
    case 'earn': return tr(`Guadagna ${n} monete in un lancio`, `Earn ${n} coins in one cast`);
    case 'total': return tr(`Pesca ${n} pesci in tutto`, `Catch ${n} fish in total`);
    case 'treasure': return tr('Trova un tesoro', 'Find a treasure');
    case 'combo': return tr(`Fai una combo da ${n}`, `Make a ${n}× combo`);
    default: return tr(`Fai ${n} lanci perfetti`, `Make ${n} perfect casts`);
  }
}
function ensureMissions(){ if (!S.mis || S.mis.day !== today()){ S.mis = {day:today(), list:makeMissions()}; save(); } }
function misProgress(t, v=1, sp){
  if (!S.mis) return; let done = false;
  for (const m of S.mis.list){
    if (m.done || m.t !== t) continue;
    if (t==='catch' && m.sp !== sp) continue;
    if (t==='depth' || t==='earn' || t==='combo') m.p = Math.max(m.p, v); else m.p += v;
    if (m.p >= m.n){ m.p = m.n; m.done = true; done = true; toast(tr('Missione completata: ','Mission complete: ')+misText(m)); }
  }
  if (done){ save(); say(LINES.mission[0], 2600, null, 2); }
}
const claimable = () => S.mis ? S.mis.list.filter(m=>m.done && !m.claimed).length : 0;
function renderMissions(){
  ensureMissions();
  $('misList').innerHTML = S.mis.list.map((m,i) => `<div class="mis ${m.claimed?'ok':''}">
    <div class="mt"><b>${misText(m)}</b><span>${m.claimed?tr('Ritirato','Claimed'):`${fmt(m.p)}/${fmt(m.n)}`}</span></div>
    <div class="bar"><i style="width:${Math.round(m.p/m.n*100)}%"></i></div>
    <button class="buy" data-m="${i}" ${(!m.done||m.claimed)?'disabled':''}><i class="coin"></i>${fmt(m.rw)}${m.claimed?' ✓':''}</button></div>`).join('');
  const h = 24 - new Date().getHours(); $('misNote').textContent = tr(`Nuove missioni tra circa ${h} ${h===1?'ora':'ore'}`, `New missions in about ${h} ${h===1?'hour':'hours'}`);
}
$('misList').addEventListener('click', e => {
  const b = e.target.closest('.buy'); if (!b || b.disabled) return;
  const m = S.mis.list[+b.dataset.m]; if (!m.done || m.claimed) return;
  m.claimed = true; S.coins += m.rw; save(); SFX.coin(); buzz(20); renderMissions(); refreshMenu();
});

/* ====================== PREMIO DEL GIORNO ====================== */
function dailyAvailable(){ return S.daily.last !== today(); }
function renderDaily(){
  const gap = S.daily.last ? dayDiff(S.daily.last, today()) : 99;
  const next = gap === 1 ? Math.min(7, S.daily.streak + 1) : 1;
  $('dailyDays').innerHTML = DAILY.map((c,i) => `<div class="${i+1<next?'got':''} ${i+1===next?'now':''}"><small>${tr('Giorno','Day')} ${i+1}</small><i class="coin"></i><b>${fmt(c)}</b>${i===6?`<b class="pp"><i class="pearl"></i>+${DAILY_PERLE}</b>`:''}</div>`).join('');
  if (gap > 1 && S.daily.streak >= 2 && S.daily.last) toast(tr(`Serie di ${S.daily.streak} giorni persa: si riparte dal giorno 1`, `${S.daily.streak}-day streak lost: back to day 1`));
  $('bDaily').dataset.day = next; $('bDaily').innerHTML = `${tr('Ritira','Claim')} <i class="coin"></i>${fmt(DAILY[next-1])}` + (next === 7 ? ` + <i class="pearl"></i>${DAILY_PERLE}` : '');
}
$('bDaily').onclick = () => {
  const d = +$('bDaily').dataset.day; S.coins += DAILY[d-1]; if (d === 7) S.perle += DAILY_PERLE; S.daily = {last:today(), streak:d}; save();
  SFX.coin(); buzz(30); say((d === 7 ? LINES.streak7 : LINES.daily)[0], 2600, null, 2); checkAch(); refreshMenu(); show('menu');
};

/* ====================== MENU / NEGOZIO / ALBUM ====================== */
/* ====================== EVENTI A TEMPO E TORNEO ====================== */
// bilanciamento modificabile da remoto (balance.json su GitHub Pages) senza aggiornare l'app
const BAL = {fishDensity:1, fishValue:1, obstDensity:1, costMul:1, costCurve:.9, mxBase:2.5, depthBonus:.6, diveTo:.7, diveCost:1, event:null, xmas:null, tourRewards:[400,900,15]};
fetch('balance.json?t='+Date.now(), {cache:'no-store'}).then(r=>r.json()).then(j=>{ Object.assign(BAL, j||{}); refreshMenu(); }).catch(()=>{});
const EVENTS = {
  easy:   {n:'Settimana Easy', en:'Easy Week', d:'Monete ×2 su ogni lancio', den:'Double coins on every cast', coin:2, vo:'evEasy'},
  rari:   {n:'Caccia ai rari', en:'Rare Hunt', d:'Pesci rari e leggendari molto più frequenti', den:'Rare and legendary fish show up far more often', rare:1.6},
  tesori: {n:'Settimana dei tesori', en:'Treasure Week', d:'Più tesori e valgono il doppio', den:'More treasures, worth double', treasure:2},
};
function isoWeek(d=new Date()){ const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = (t.getUTCDay()+6)%7; t.setUTCDate(t.getUTCDate()-day+3);
  const y = new Date(Date.UTC(t.getUTCFullYear(),0,4)); return 1 + Math.round(((t-y)/864e5 - 3 + ((y.getUTCDay()+6)%7))/7); }
function isXmas(){ if (BAL.xmas === 'off') return false; if (BAL.xmas === 'on') return true;
  const d = new Date(), m = d.getMonth(); return m === 11 || (m === 0 && d.getDate() <= 6); }
const xmasYear = () => { const d = new Date(); return d.getMonth() === 0 ? d.getFullYear()-1 : d.getFullYear(); };
function xmasState(){ if (!S.xmas || S.xmas.y !== xmasYear()) S.xmas = {y:xmasYear(), g:0, done:0}; return S.xmas; }
const bgOf = w => (w.id === 'lago' && isXmas()) ? 'sfondo_lago_neve' : w.bg;
function curEvent(){
  if (BAL.event === 'none') return null;
  const k = BAL.event && EVENTS[BAL.event] ? BAL.event : ['easy','rari','tesori'][isoWeek()%3];
  return Object.assign({id:k}, EVENTS[k]);
}
const daysToMonday = () => { const g = new Date().getDay(); return g===0 ? 1 : 8-g; };
const isWeekend = () => { const g = new Date().getDay(); return g===6 || g===0; };
const tourKey = () => { const d = new Date(); if (d.getDay()===0) d.setDate(d.getDate()-1); return dayKey(d); }; // data locale: in UTC il torneo si azzerava dopo mezzanotte
function ensureTour(){
  if (!isWeekend()) return null;
  const k = tourKey();
  if (!S.tour || S.tour.k !== k) S.tour = {k, best:0, maxD:UPV.lenza[S.lv.lenza], got:[]};
  return S.tour;
}
const tourTiers = t => [.5,.75,.95].map((p,i) => ({need:Math.max(30, Math.round(t.maxD*p/10)*10), rw:BAL.tourRewards[i], pearl:i===2}));
const tourClaimable = () => { const t = isWeekend() && S.tour && S.tour.k===tourKey() ? S.tour : null; return t ? tourTiers(t).filter((x,i)=>t.best>=x.need && !t.got.includes(i)).length : 0; };

/* ---- Licenza di pesca: livelli senza fine, punti (XP) da ogni lancio, perle in premio ---- */
const LIC_TITLES = [
  ['Novellino','Rookie'], ['Pescatore della domenica','Sunday angler'], ['Lanciatore','Caster'], ['Esperto di esche','Bait expert'],
  ['Lupo di lago','Lake wolf'], ['Mastro del mulinello','Reel master'], ['Capitano','Captain'], ['Cacciatore di boss','Boss hunter'],
  ['Re del fondale','King of the deep'], ['Leggenda dell\'EDT','EDT legend'], ['Sukaediscion','Sukaediscion'],
];
const licNeed = l => 100 + 40*(l-1);                       // punti per passare dal livello l al successivo
const licTitle = l => { const t = LIC_TITLES[Math.min(LIC_TITLES.length-1, Math.floor((l-1)/5))]; return tr(t[0], t[1]); };
function addXP(x){
  if (!S.lic) S.lic = {l:1, x:0};
  S.lic.x += x; let up = 0, perle = 0;
  while (S.lic.x >= licNeed(S.lic.l)){ S.lic.x -= licNeed(S.lic.l); S.lic.l++; up++;
    perle += (BAL.licPerle ?? 5) + (S.lic.l % 5 === 0 ? (BAL.licBonus ?? 25) : 0); }
  if (perle) S.perle += perle;
  return {up, perle};
}
function refreshLic(){
  const L = S.lic || {l:1, x:0};
  $('mLic').textContent = tr('Liv. ','Lv. ')+L.l; $('mLicBar').style.width = Math.round(100*L.x/licNeed(L.l))+'%';
}
$('bLic').onclick = () => { const L = S.lic || {l:1, x:0};
  toast(tr(`Licenza liv. ${L.l} · ${licTitle(L.l)} — mancano ${licNeed(L.l)-L.x} punti`, `License lv. ${L.l} · ${licTitle(L.l)} — ${licNeed(L.l)-L.x} points to go`)); };

function refreshMenu(){
  ensureMissions(); applyLang(); refreshLic();
  $('mCoins').textContent = fmt(S.coins); $('mBest').textContent = (S.bestW[S.world]||0)+' m';
  const wf = W().fish; $('mDex').textContent = wf.filter(f=>S.dex[f.id]).length+'/'+wf.length;
  $('mPerle').textContent = fmt(S.perle);
  $('shopDot').hidden = !UPG.some(u => S.lv[u.id] < u.cost.length-1 ? S.coins >= upCost(u, S.lv[u.id]+1) : (S.mx[u.id] < MAESTRO[u.id].max && S.coins >= mxCost(u, S.mx[u.id])));
  const c = claimable(), done = S.mis.list.filter(m=>m.claimed).length;
  $('misTxt').textContent = c ? tr(`${c} premi da ritirare!`, `${c} rewards to claim!`) : tr(`Missioni di oggi ${done}/3`, `Today's missions ${done}/3`);
  $('bMis').classList.toggle('hot', c>0);
  $('worlds').innerHTML = WORLDS.map(w => { const open = worldOpen(w);
    let lock = '';
    if (!open){ // mondo bloccato: lucchetto e quanto manca (vale la barra più avanti delle due)
      const f = WORLDS.find(x=>x.id===w.unlock.from), b = unlockBest(w), d = dexOf(f.id);
      const pb = Math.min(1, b/w.unlock.best), pd = Math.min(1, d/w.unlock.dex);
      lock = `<i class="lockIc"></i><small class="lk"><em>${pd >= pb ? tr(`${d}/${w.unlock.dex} pesci: ${f.n.toLowerCase()}`, `${d}/${w.unlock.dex} ${f.en.toLowerCase()} fish`) : tr(`Record ${b}/${w.unlock.best} m`, `Record ${b}/${w.unlock.best} m`)}</em><u><b style="width:${Math.round(Math.max(pb,pd)*100)}%"></b></u></small>`;
    }
    return `<button data-w="${w.id}" class="${S.world===w.id?'on':''} ${open?'':'lock'}"><img src="assets/${bgOf(w)}.webp" alt=""><span>${nm(w)}</span>${lock}</button>`; }).join('');
  $('playSub').textContent = nm(W()) + (S.escaOro ? tr(' · Esca d\'oro attiva',' · Golden bait on') : '');
  const ev = curEvent();
  $('evBar').hidden = !ev && !isWeekend();
  if (isWeekend()){ $('evT').textContent = tr('Torneo del weekend','Weekend tournament') + (ev ? ' + '+nm(ev) : ''); $('evD').textContent = tr('Scendi più giù che puoi: premi fino a domenica sera','Go as deep as you can: rewards until Sunday night'); }
  else if (ev){ $('evT').textContent = nm(ev); const d = daysToMonday(); $('evD').textContent = tr(ev.d, ev.den) + tr(` · ancora ${d} ${d===1?'giorno':'giorni'}`, ` · ${d} ${d===1?'day':'days'} left`); }
  const xm = isXmas(); $('xmasBar').hidden = !xm;
  if (xm){ const X = xmasState(); $('xmT').textContent = tr('Natale sul lago','Christmas at the lake');
    $('xmD').textContent = X.done ? tr('Costume di Babbo Natale vinto! I regali danno ancora monete','Santa outfit won! Presents still give coins')
      : tr(`Pesca ${XMAS_GOAL} regali: ${X.g}/${XMAS_GOAL} · premio costume Babbo Natale`, `Fish up ${XMAS_GOAL} presents: ${X.g}/${XMAS_GOAL} · prize: Santa outfit`);
    $('xmBar').style.width = Math.min(100, Math.round(X.g/XMAS_GOAL*100))+'%'; }
  $('tourDot').hidden = !(tourClaimable() || (isWeekend() && (!S.tour || S.tour.k!==tourKey())));
}
$('evBar').onclick = () => { if (isWeekend()) openRanks('tour'); };
$('xmasBar').onclick = () => toast(tr('Durante le feste ci sono regali in tutti i mondi e la Trota di Natale nel lago','During the holidays there are presents in every world and the Christmas trout in the lake'));
function maybeEventLine(){
  const k = today(); if (S.evSaid === k || !S.runs) return false;
  S.evSaid = k; save();
  if (isXmas() && S.xmasSaid !== xmasYear()){ S.xmasSaid = xmasYear(); save(); say(LINES.xmas[0], 3000, null, 2); return true; }
  if (isWeekend()){ say(LINES.evTour[0], 2800, null, 2); return true; }
  const ev = curEvent(); if (ev && ev.vo){ say(LINES[ev.vo][0], 2800, null, 2); return true; }
  return false;
}
$('worlds').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const w = WORLDS.find(x=>x.id===b.dataset.w);
  if (!worldOpen(w)){ toast(tr('Si sblocca con: ','Unlocks with: ')+unlockTxt(w)); return; }
  if (S.world !== w.id){ S.world = w.id; save(); if (w.id==='fiume') say(LINES.river[0], 2400, null, 2); if (w.id==='mare') say(LINES.sea[0], 2600, null, 2); if (w.id==='abisso') say(LINES.abyss[0], 2600, null, 2); startMusic(); refreshMenu(); }
});

/* ====================== CLASSIFICA ====================== */
let rankTab = 'tour';
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.gabbah.costapescatore';
function openRanks(tab){ rankTab = tab || rankTab; renderRanks(); show('ranks'); }
function renderRanks(){
  applyLang();
  document.querySelectorAll('#rankTabs button').forEach(b=>b.classList.toggle('on', b.dataset.r===rankTab));
  let h = '';
  if (rankTab === 'tour'){
    const t = ensureTour();
    if (!t){
      const d = new Date().getDay(), wait = (6 - d + 7) % 7 || 7;
      h = `<div class="tourHead"><b>${tr('Torneo del weekend','Weekend tournament')}</b><small>${tr(`Riapre sabato: tra ${wait} ${wait===1?'giorno':'giorni'}`,`Opens on Saturday: in ${wait} ${wait===1?'day':'days'}`)}</small>
        <p class="muted small">${tr('Sabato e domenica: scendi il più giù possibile in qualsiasi mondo. Tre traguardi, tre premi (l\'ultimo in perle).','Saturday and Sunday: go as deep as you can in any world. Three goals, three rewards (the last one in pearls).')}</p></div>`;
    } else {
      h = `<div class="tourHead"><b>${tr('Torneo del weekend','Weekend tournament')}</b><small>${tr('Il tuo miglior lancio','Your best cast')}</small><div class="big">${t.best} m</div></div>` +
        tourTiers(t).map((x,i) => { const ok = t.best >= x.need, got = t.got.includes(i), col = ['#c98a4b','#cfd8dc','#f6c64f'][i];
          return `<div class="tier ${got?'ok':''}"><span class="md" style="background:${col}">${i+1}</span><span><b>${x.need} m</b><small class="muted"> · ${x.pearl?`<i class="pearl"></i>${x.rw}`:`<i class="coin"></i>${fmt(x.rw)}`}</small></span>
            ${got?`<span class="buy max">✓</span>`:`<button class="buy ${x.pearl?'perla':''}" data-t="${i}" ${ok?'':'disabled'}>${tr('Ritira','Claim')}</button>`}</div>`; }).join('');
    }
  } else if (rankTab === 'rec'){
    h = WORLDS.map(w => `<div class="recRow"><img src="assets/${w.bg}.webp" alt=""><span><b>${nm(w)}</b><small>${tr('Boss presi','Bosses caught')}: ${S.bosses[w.id]||0}${S.bStar[w.id]?' <span class="stars">'+'★'.repeat(S.bStar[w.id])+'</span>':''} · ${tr('Album','Album')} ${dexOf(w.id)}/${w.fish.length}</small></span><b>${S.bestW[w.id]||0} m</b></div>`).join('') +
      `<div class="recRow"><img src="assets/forziere.webp" alt="" style="object-fit:contain"><span><b>${tr('Bottino migliore','Best loot')}</b><small>${tr('Pesci pescati in tutto','Fish caught in total')}: ${fmt(S.total)} · ${tr('esemplari enormi','huge specimens')}: ${S.giants||0}</small></span><b>${fmt(S.bestEarn||0)}</b></div>`;
  } else h = friendsHtml();
  $('rankBody').innerHTML = h;
  $('bGplay').hidden = !(window.CostaGames && safe(()=>window.CostaGames.available()));
}
const safe = f => { try { return f(); } catch(e){ return null; } };
/* ---- Nome del giocatore: chiesto dopo la prima partita guidata e prima di condividere il codice ---- */
const cleanName = v => String(v||'').replace(/[<>"]/g,'').replace(/\s+/g,' ').trim().slice(0,18);
const NAME_JOKES = [
  ['{n}? Nome da pescatore vero. Vediamo se pesci come ti chiami.','{n}? A real fisher\'s name. Let\'s see if you fish as well as it sounds.'],
  ['Piacere {n}! Io sono Costa, e il lago è mio. Per ora.','Nice to meet you {n}! I\'m Costa, and this lake is mine. For now.'],
  ['{n}, segnato. Adesso in classifica non puoi più nasconderti.','{n}, got it. Now you can\'t hide in the ranking.']];
let nameNext = null, nameBack = 'menu';
function askName(next, force){
  if (S.me || (!force && S.nameAsked)){ next && next(); return; }
  nameNext = next || null; nameBack = current;
  const i = $('nameIn'); i.value = ''; i.placeholder = tr('Il tuo nome','Your name');
  applyLang(); show('nameP'); setTimeout(()=>{ try { i.focus(); } catch(e){} }, 250);
}
function closeName(ok){
  const n = ok ? cleanName($('nameIn').value) : '';
  S.nameAsked = 1; if (n) S.me = n; save();
  try { document.activeElement && document.activeElement.blur(); } catch(e){}
  const next = nameNext; nameNext = null;
  if (next) next(); else show(nameBack);
  if (n) setTimeout(()=>{ const j = pick(NAME_JOKES); say(tr(j[0],j[1]).replace('{n}', n), 3200, null, 2); }, 300);
  else if (!ok) toast(tr('Puoi metterlo quando vuoi nelle Opzioni','You can set it any time in Settings'));
}
$('bNameOk').onclick = () => { if (!cleanName($('nameIn').value)){ $('nameIn').focus(); toast(tr('Scrivi un nome (o premi Dopo)','Type a name (or tap Later)')); return; } closeName(true); };
$('bNameSkip').onclick = () => closeName(false);
$('nameIn').addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); $('bNameOk').click(); } });
$('sName').addEventListener('change', e => { const n = cleanName(e.target.value); S.me = n; S.nameAsked = 1; e.target.value = n; save(); if (n) toast(tr(`Ora in classifica sei ${n}`,`You're ${n} in the ranking now`)); });
/* ---- Classifica amici: ognuno condivide un codice, gli altri lo incollano (niente server) ---- */
const myCard = () => ({i:S.uid, n:(S.me||tr('Pescatore','Fisher')).slice(0,18), b:S.best, w:S.bestW, e:S.bestEarn||0, t:(S.tour&&S.tour.k===tourKey()&&isWeekend())?{k:S.tour.k,b:S.tour.best}:null, ts:Date.now()});
const friendCode = () => 'COSTAG1:' + b64e(JSON.stringify(myCard()));
function addFriend(txt){
  const m = String(txt||'').match(/COSTAG1:([A-Za-z0-9+/=]+)/); if (!m){ toast(tr('Codice amico non valido','Invalid friend code')); return false; }
  try { const c = JSON.parse(b64d(m[1])); if (!c.i || typeof c.b !== 'number') throw 0;
    if (c.i === S.uid){ toast(tr('Questo è il tuo codice!','That\'s your own code!')); return false; }
    const old = S.friends[c.i]; if (old && old.ts > c.ts){ toast(tr('Hai già un codice più recente','You already have a newer code')); return false; }
    S.friends[c.i] = c; save(); toast(tr(`${c.n} aggiunto alla classifica`,`${c.n} added to the ranking`)); checkAch(); return true;
  } catch(e){ toast(tr('Codice amico non valido','Invalid friend code')); return false; }
}
function friendsHtml(){
  if (!S.frSaid){ S.frSaid = 1; save(); say(LINES.friends[0], 2400, null, 2); }
  const tour = isWeekend(), key = tourKey();
  const score = c => tour ? (c.t && c.t.k===key ? c.t.b : 0) : c.b;
  const list = [Object.assign(myCard(), {me:1}), ...Object.values(S.friends)].sort((a,b)=>score(b)-score(a));
  return `<div class="friendBox">
      <div class="r"><input id="frName" maxlength="18" placeholder="${tr('Il tuo nome','Your name')}" value="${(S.me||'').replace(/"/g,'')}"><button class="buy" id="frShare">${tr('Condividi codice','Share code')}</button></div>
      <div class="r"><textarea id="frIn" placeholder="${tr('Incolla qui il codice di un amico (COSTAG1:…)','Paste a friend\'s code here (COSTAG1:…)')}"></textarea><button class="buy" id="frAdd">${tr('Aggiungi','Add')}</button></div>
    </div>
    <p class="muted small">${tour ? tr('Weekend: classifica del torneo (metri di questo weekend).','Weekend: tournament ranking (this weekend\'s metres).') : tr('Record di profondità. Ricondividete il codice dopo un nuovo record.','Depth record. Share your code again after a new record.')}</p>` +
    list.map((c,i) => `<div class="recRow fr ${c.me?'me':''}"><span class="pos">${i+1}</span><span><b>${String(c.n).replace(/</g,'')}</b><small>${tr('Bottino migliore','Best loot')} ${fmt(c.e||0)}${c.me?'':' · '+new Date(c.ts).toLocaleDateString(S.lang==='it'?'it-IT':'en-GB')}</small></span><b>${score(c)} m</b>${c.me?'<span></span>':`<button class="x" data-del="${c.i}">×</button>`}</div>`).join('');
}
function shareFriendCode(){
  const code = friendCode();
  const txt = tr(`Aggiungimi su Costa il Pescatore! Apri Classifica › Amici e incolla questo codice:\n${code}`, `Add me in Costa the Fisherman! Open Ranking › Friends and paste this code:\n${code}`) + '\n' + PLAY_URL;
  if (window.CostaApp && safe(()=>{ window.CostaApp.share(txt); return 1; })) return;
  if (navigator.share){ navigator.share({text:txt}).catch(()=>{}); return; }
  copyText(txt, tr('Codice copiato: mandalo agli amici','Code copied: send it to your friends'));
}
$('rankBody').addEventListener('change', e => { if (e.target.id === 'frName'){ S.me = cleanName(e.target.value); S.nameAsked = 1; save(); } });
// sul sito: un link con #amico=COSTAG1:… aggiunge l'amico da solo
if (/#amico=/.test(location.hash)){ setTimeout(()=>{ addFriend(decodeURIComponent(location.hash)); history.replaceState(null, '', location.pathname); }, 1500); }
$('rankTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; rankTab = b.dataset.r; renderRanks(); });
$('rankBody').addEventListener('click', e => {
  if (e.target.id === 'frShare'){ const n = cleanName($('frName').value); if (n){ S.me = n; save(); } if (S.me) shareFriendCode(); else askName(()=>{ show('ranks'); renderRanks(); if (S.me) shareFriendCode(); }, true); return; }
  if (e.target.id === 'frAdd'){ if (addFriend($('frIn').value)) renderRanks(); return; }
  const del = e.target.closest('button[data-del]'); if (del){ delete S.friends[del.dataset.del]; save(); renderRanks(); return; }
  const b = e.target.closest('button[data-t]'); if (!b || b.disabled) return; const t = S.tour, i = +b.dataset.t, x = tourTiers(t)[i];
  if (t.got.includes(i) || t.best < x.need) return; t.got.push(i);
  if (x.pearl) S.perle += x.rw; else S.coins += x.rw; save(); SFX.coin(); buzz(25); renderRanks(); refreshMenu();
});
function shareChallenge(){
  const d = S.best, e = S.bestEarn||0;
  const txt = tr(`Sono sceso a ${d} m e ho fatto un bottino da ${fmt(e)} monete a Costa il Pescatore. Battimi, se ci riesci!`, `I went down to ${d} m and landed ${fmt(e)} coins of loot in Costa the Fisherman. Beat me if you can!`) + ' ' + PLAY_URL;
  say(LINES.challenge[0], 2400, null, 2);
  if (window.CostaApp && safe(()=>{ window.CostaApp.share(txt); return 1; })) return;
  if (navigator.share){ navigator.share({text:txt}).catch(()=>{}); return; }
  copyText(txt, tr('Sfida copiata: incollala dove vuoi','Challenge copied: paste it anywhere'));
}
function copyText(t, msg){
  if (window.CostaApp && safe(()=>{ window.CostaApp.copy(t); return 1; })){ toast(msg); return; }
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(()=>toast(msg)).catch(()=>{ prompt('', t); });
}
$('bShare').onclick = shareChallenge; $('bShare2').onclick = shareChallenge;
$('bGplay').onclick = () => safe(()=>window.CostaGames.show());
$('bRanks').onclick = () => openRanks(isWeekend() ? 'tour' : 'rec');
$('bRanksBack').onclick = () => { refreshMenu(); show('menu'); };
function renderShop(){
  if (!S.tipMx && UPG.some(u => S.lv[u.id] >= u.cost.length-1)){ S.tipMx = 1; save(); say(LINES.tipMx[0], 3000, null, 2); }
  $('sCoins').textContent = fmt(S.coins); $('sPerle').textContent = fmt(S.perle);
  document.querySelectorAll('#shopTabs button').forEach(b=>b.classList.toggle('on', b.dataset.t===shopTab));
  let h = '';
  if (shopTab==='attrezzatura'){
    h = UPG.map(u => {
      const l = S.lv[u.id], max = l >= u.cost.length-1, c = max ? 0 : upCost(u, l+1);
      const pips = u.cost.map((_,i)=>`<i class="${i<=l?'on':''}"></i>`).join('');
      if (max){ // livelli Maestro
        const m = S.mx[u.id], X = MAESTRO[u.id], top = m >= X.max, mc = top ? 0 : mxCost(u, m);
        const btn = top ? `<span class="buy max">${tr('Al massimo','Maxed out')}</span>`
          : `<button class="buy" data-mx="${u.id}" ${S.coins<mc?'disabled':''}>${S.coins<mc?tr('Servono','Need'):tr('Maestro','Master')} <i class="coin"></i>${fmt(mc)}</button>`;
        return `<div class="up"><span class="ic"><img src="assets/${u.img}.webp" alt=""></span>
          <span class="n">${nm(u)}<em class="mx">${tr('Maestro','Master')} ${m}${X.max<99?'/'+X.max:''}</em></span>
          <span class="d">${u.d(l)} · ${m ? X.d(m) : tr('Livelli Maestro sbloccati','Master levels unlocked')}${top?'':` <span class="nx">→ ${X.d(m+1)}</span>`}</span><span class="pips">${pips}</span>${btn}</div>`;
      }
      const nx = ` <span class="nx">→ ${u.val(l+1)}</span>`;
      const btn = `<button class="buy" data-u="${u.id}" ${S.coins<c?'disabled':''}>${S.coins<c?tr('Servono','Need'):tr('Migliora','Upgrade')} <i class="coin"></i>${fmt(c)}</button>`;
      return `<div class="up"><span class="ic"><img src="assets/${u.img}.webp" alt=""></span>
        <span class="n">${nm(u)}<em>${tr('Livello','Level')} ${l+1}/${u.cost.length}</em></span>
        <span class="d">${u.d(l)}${nx}</span><span class="pips">${pips}</span>${btn}</div>`;
    }).join('');
    const zc = zavCost();
    h += `<div class="up"><span class="ic"><img src="assets/zavorra.webp" alt=""></span>
      <span class="n">${nm(ZAVORRA)}<em>${tr('Ne hai','You have')} ${S.zav}</em></span>
      <span class="d">${tr(`Un lancio: scendi fino a <strong>${diveM()} m</strong> senza che i pesci ti prendano`,`One cast: sink to <strong>${diveM()} m</strong> without fish grabbing your hook`)}</span>
      <button class="buy" data-z="1" ${S.coins<zc?'disabled':''}>${S.coins<zc?tr('Servono','Need'):tr('Compra','Buy')} <i class="coin"></i>${fmt(zc)}</button></div>`;
  } else if (shopTab==='costumi'){
    h = COSTUMES.map(c => {
      const own = S.cos.includes(c.id) || (c.pass && S.pass) || (c.boss && S.bosses[c.boss]), sel = S.cosSel===c.id;
      let btn;
      if (sel) btn = `<span class="buy max">${tr('Indossato','Wearing')}</span>`;
      else if (own) btn = `<button class="buy" data-c="${c.id}">${tr('Indossa','Wear')}</button>`;
      else if (c.boss) btn = `<span class="buy max">${tr('Prendi lo Squalo Easy','Catch the Easy Shark')}</span>`;
      else if (c.price) btn = `<button class="buy" data-c="${c.id}" ${S.coins<c.price?'disabled':''}>${tr('Compra','Buy')} <i class="coin"></i>${fmt(c.price)}</button>`;
      else btn = `<button class="buy perla" data-c="${c.id}" ${S.perle<c.perle?'disabled':''}>${tr('Compra','Buy')} <i class="pearl"></i>${c.perle}</button>`;
      return `<div class="up cos ${sel?'sel':''}"><span class="ic wide"><img src="assets/${c.img}.webp" alt=""></span>
        <span class="n">${nm(c)}</span><span class="d">${tr(c.bonus, c.bonusEn) || tr('Lo stile di sempre','The classic look')}${c.pass?tr(' · incluso nel Pass',' · included in the Pass'):''}</span>${btn}</div>`;
    }).join('');
  } else {
    const app = !!window.CostaBilling;
    h = `<div class="pass ${S.pass?'own':''}"><img src="assets/barca_pirata.webp" alt=""><div><b>${tr('Pass del Pescatore','Fisherman\'s Pass')}</b><small>${tr('Monete ×2 per sempre · 3 raddoppi gratis al giorno, senza video · costume Capitano Pirata','Double coins forever · 3 free doubles a day, no videos · Pirate Captain outfit')}</small></div>
      ${S.pass?`<span class="buy max">${tr('Attivo','Active')}</span>`:`<button class="buy" data-p="pass_pescatore" ${app?'':'disabled'}>${priceOf('pass_pescatore')}</button>`}</div>
      <div class="secH">${tr('Perle','Pearls')}</div><div class="packs">${PRODUCTS.filter(p=>p.perle).map(p=>`<button class="pack" data-p="${p.id}" ${app?'':'disabled'}><i class="pearl big"></i><b>${p.perle}</b><small>${tr(p.d,p.den)}</small><span>${priceOf(p.id)}</span></button>`).join('')}</div>
      ${app?'':`<p class="muted small">${tr('Gli acquisti sono disponibili nell\'app Android dal Play Store.','Purchases are available in the Android app from the Play Store.')}</p>`}
      <div class="secH">${tr('Usa le perle','Spend pearls')}</div>` +
      PERLE_SHOP.map(x => { let d = tr(x.d,x.den);
        if (x.id==='esca_oro' && S.escaOro) d += tr(' · <strong>attiva</strong>',' · <strong>active</strong>');
        if (x.id==='salv') d += tr(` · ne hai <strong>${S.salv}</strong>`,` · you have <strong>${S.salv}</strong>`);
        if (x.id==='sacco') d = `<strong>${fmt(sackCoins())}</strong> ` + d;
        return `<div class="up"><span class="ic"><i class="pearl big"></i></span><span class="n">${nm(x)}</span><span class="d">${d}</span>
        <button class="buy perla" data-x="${x.id}" ${S.perle<x.cost||(x.id==='esca_oro'&&S.escaOro)?'disabled':''}>${tr('Usa','Use')} <i class="pearl"></i>${x.cost}</button></div>`; }).join('') +
      `<div class="secH">${tr('Scie dell\'amo','Hook trails')}</div>` +
      TRAILS.map(t => { const own = S.trails.includes(t.id), sel = S.trail === t.id;
        const dots = `<span class="trailDot">${t.cols.map(c=>`<i style="background:${c}"></i>`).join('')}</span>`;
        const btn = sel ? `<span class="buy max">${tr('In uso','In use')}</span>` : own ? `<button class="buy" data-tr="${t.id}">${tr('Usa','Use')}</button>`
          : `<button class="buy perla" data-tr="${t.id}" ${S.perle<t.cost?'disabled':''}>${tr('Compra','Buy')} <i class="pearl"></i>${t.cost}</button>`;
        return `<div class="up"><span class="ic"><img src="assets/amo.webp" alt="" style="object-fit:contain"></span><span class="n">${nm(t)}${dots}</span><span class="d">${t.id?tr('Una scia colorata dietro l\'amo','A colourful trail behind your hook'):tr('L\'amo e basta','Just the hook')}</span>${btn}</div>`; }).join('');
  }
  $('shopList').innerHTML = h;
}
function buyZav(){ const c = zavCost(); if (S.coins < c) return false; S.coins -= c; S.zav++; SFX.buy(); buzz(15); return true; }
$('shopTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; shopTab = b.dataset.t; renderShop(); });
$('shopList').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.u){ const u = UPG.find(x=>x.id===b.dataset.u), l = S.lv[u.id], c = upCost(u, l+1); if (S.coins < c) return; S.coins -= c; S.lv[u.id]++; SFX.buy(); buzz(15); }
  else if (b.dataset.z){ if (!buyZav()) return; }
  else if (b.dataset.mx){ const u = UPG.find(x=>x.id===b.dataset.mx), m = S.mx[u.id], c = mxCost(u, m); if (S.coins < c || m >= MAESTRO[u.id].max) return;
    S.coins -= c; S.mx[u.id]++; SFX.buy(); buzz(20); if (!S.mxSaid){ S.mxSaid = 1; say(LINES.maestro[0], 2400, null, 2); } checkAch(); }
  else if (b.dataset.tr != null){ const t = TRAILS.find(x=>x.id===b.dataset.tr); if (!S.trails.includes(t.id)){ if (S.perle < t.cost) return; S.perle -= t.cost; S.trails.push(t.id); SFX.buy(); }
    S.trail = t.id; buzz(15); }
  else if (b.dataset.c){ const c = COSTUMES.find(x=>x.id===b.dataset.c); const own = S.cos.includes(c.id) || (c.pass && S.pass) || (c.boss && S.bosses[c.boss]);
    if (!own){ if (c.price){ if (S.coins < c.price) return; S.coins -= c.price; } else { if (S.perle < c.perle) return; S.perle -= c.perle; } S.cos.push(c.id); SFX.buy(); }
    S.cosSel = c.id; say((c.id==='muta' ? LINES.muta : c.id==='squalo' ? LINES.squaloCos : c.vo ? LINES[c.vo] : LINES.costume)[0], 2400, null, 2); buzz(20); }
  else if (b.dataset.x){ const x = PERLE_SHOP.find(p=>p.id===b.dataset.x); if (S.perle < x.cost) return; S.perle -= x.cost;
    if (x.id==='esca_oro') S.escaOro = 1; else if (x.id==='salv'){ S.salv++; if (!S.tipSalv){ S.tipSalv = 1; say(LINES.tipSalv[0], 3000, null, 2); } } else S.coins += sackCoins(); SFX.buy(); buzz(20); toast(nm(x)+tr(' attivato',' activated')); }
  else if (b.dataset.p){ buyProduct(b.dataset.p); return; }
  save(); renderShop();
});
function renderAlbum(){
  applyLang();
  if (!S.tipKg && Object.keys(S.rec).length){ S.tipKg = 1; save(); say(LINES.tipKg[0], 2600, null, 2); }
  $('albumTabs').innerHTML = WORLDS.map(w=>`<button data-w="${w.id}" class="${w.id===albumTab?'on':''}">${nm(w)}</button>`).join('') + `<button data-w="medals" class="${albumTab==='medals'?'on':''}">${tr('Medaglie','Medals')}</button>`;
  const med = albumTab === 'medals'; document.querySelectorAll('#album .secH').forEach(h=>h.hidden = med); $('aItems').hidden = med;
  if (med){ const got = ACH.filter(a=>S.ach[a.id]).length;
    $('aCount').textContent = tr(`${got}/${ACH.length} medaglie`, `${got}/${ACH.length} medals`);
    setTimeout(()=>$('aBar').style.width = Math.round(got/ACH.length*100)+'%', 60);
    $('aFish').className = 'medals';
    $('aFish').innerHTML = ACH.map(a => { const g = S.ach[a.id], [v,m] = a.pr();
      return `<div class="${g?'got':''}"><i class="medal"></i><span><b>${achName(a)}</b><small>${tr(a.d,a.den)}</small><u><i style="width:${g?100:Math.min(100,Math.round(v/m*100))}%"></i></u></span><em>${g?'✓':`<i class="pearl"></i>${a.p}`}</em></div>`; }).join('');
    return; }
  $('aFish').className = 'dex';
  const w = WORLDS.find(x=>x.id===albumTab); const nf = w.fish.filter(f=>S.dex[f.id]).length, ni = ITEMS.filter(i=>S.items[i.id]).length;
  $('aCount').textContent = tr(`${nf}/${w.fish.length} pesci · ${ni}/${ITEMS.length} tesori`, `${nf}/${w.fish.length} fish · ${ni}/${ITEMS.length} treasures`);
  setTimeout(()=>$('aBar').style.width = Math.round((nf+ni)/(w.fish.length+ITEMS.length)*100)+'%', 60);
  $('aFish').innerHTML = w.fish.map(f => { const k = S.dex[f.id]; return `<div class="${k?'':'no'}"><img src="assets/${f.id}.webp" alt=""><span>${k?nm(f):'???'}</span><small>${k?tr(`${k} presi · ${f.v}`,`${k} caught · ${f.v}`):tr(`da ${f.a} m`,`from ${f.a} m`)}</small>${k&&S.rec[f.id]?`<small class="kg">${tr('Record','Record')} ${kgTxt(S.rec[f.id])}</small>`:''}</div>`; }).join('')
    + `<div class="${S.bosses[w.id]?'boss':'no'}"><img src="assets/${w.boss.id}.webp" alt=""><span>${S.bosses[w.id]?nm(w.boss):'Boss ???'}</span><small>${S.bosses[w.id]?tr(`${S.bosses[w.id]} presi`,`${S.bosses[w.id]} caught`):tr(`da ${w.boss.d} m`,`from ${w.boss.d} m`)}</small>${S.bosses[w.id]?`<small class="stars">${'★'.repeat(S.bStar[w.id]||1)}${'☆'.repeat(3-(S.bStar[w.id]||1))}</small>`:''}</div>`;
  $('aItems').innerHTML = ITEMS.map(i => { const k = S.items[i.id]; return `<div class="${k?'':'no'}"><img src="assets/${i.id}.webp" alt=""><span>${k?nm(i):'???'}</span></div>`; }).join('')
    + (S.items.regalo ? `<div class="xm"><img src="assets/regalo.webp" alt=""><span>${nm(XGIFT)}</span><small>${S.items.regalo}×</small></div>` : '')
    + (S.dex.trota_natale && w.id==='lago' ? `<div class="xm"><img src="assets/trota_natale.webp" alt=""><span>${nm(XFISH)}</span><small>${S.dex.trota_natale}×</small></div>` : '');
}
$('albumTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; albumTab = b.dataset.w; renderAlbum(); });

/* ====================== ACQUISTI (app Android) ====================== */
const PRICES = {};
function priceOf(id){ return PRICES[id] || PRODUCTS.find(p=>p.id===id).price; }
function buyProduct(id){ if (!window.CostaBilling){ toast(tr('Disponibile nell\'app Android','Available in the Android app')); return; } try { window.CostaBilling.buy(id); } catch(e){ toast(tr('Acquisto non riuscito','Purchase failed')); } }
window.onCostaPrices = json => { try { Object.assign(PRICES, typeof json==='string'?JSON.parse(json):json); if (current==='shop') renderShop(); } catch(e){} };
// L'app chiama questa funzione con l'id e il codice d'acquisto (token). Ritorna true quando le perle sono
// salvate: solo allora l'app "consuma" l'acquisto. Lo stesso token non viene mai accreditato due volte.
window.onCostaPurchase = (id, token) => {
  const p = PRODUCTS.find(x=>x.id===id); if (!p) return false;
  if (!Array.isArray(S.tok)) S.tok = [];
  if (p.kind==='pass'){ if (!S.pass){ S.pass = true; say(LINES.pass[0], 3000, null, 3); toast(tr('Pass del Pescatore attivato!','Fisherman\'s Pass activated!')); } }
  else if (!token || !S.tok.includes(token)){
    S.perle += p.perle; if (token){ S.tok.push(token); if (S.tok.length > 40) S.tok.shift(); }
    toast(tr(`+${p.perle} perle`,`+${p.perle} pearls`)); SFX.coin();
  }
  save(); if (current==='shop') renderShop(); refreshMenu(); cloudSave(true);
  return true;
};
window.onCostaError = m => toast(m);
if (window.CostaBilling){ try { window.CostaBilling.prices(); window.CostaBilling.restore(); } catch(e){} }

/* ====================== VIDEO PREMIO (AdMob, solo app) ====================== */
let lastEarn = 0, doubled = false;
const adsToday = () => S.ads && S.ads.d === today() ? S.ads.n : 0;
// Pass: 3 raddoppi gratis al giorno senza video; poi (o senza Pass) col video premio
const passLeft = () => S.pass ? Math.max(0, 3 - (S.pf && S.pf.d===today() ? S.pf.n : 0)) : 0;
const adOk = () => !!window.CostaAds && adsToday() < 8 && !!safe(()=>window.CostaAds.available());
const canDouble = () => lastEarn > 0 && !doubled && (passLeft() > 0 || adOk());
function doubleLabel(){
  const free = passLeft();
  $('bDouble').innerHTML = free ? tr(`Raddoppia gratis <small>(Pass · ancora ${free})</small>`, `Double it free <small>(Pass · ${free} left)</small>`) : tr('Raddoppia con un video','Double it with a video');
}
function applyDouble(){
  doubled = true; S.coins += lastEarn; save();
  countUp($('rEarn'), lastEarn*2); $('bDouble').hidden = true; SFX.coin(); buzz(30); say(LINES.reward[0], 2400, null, 3);
}
$('bDouble').onclick = () => { if (!canDouble()) return;
  if (passLeft() > 0){ S.pf = {d:today(), n:(S.pf && S.pf.d===today() ? S.pf.n : 0) + 1}; applyDouble(); return; }
  $('bDouble').disabled = true; if (!safe(()=>{ window.CostaAds.show(); return 1; })){ $('bDouble').disabled = false; toast(tr('Video non disponibile','Video not available')); } };
window.onCostaReward = ok => {
  $('bDouble').disabled = false;
  if (!ok || doubled){ if (!ok) toast(tr('Video non completato','Video not completed')); return; }
  S.ads = {d:today(), n:adsToday()+1}; applyDouble();
};
window.onCostaAdsReady = () => { if (current==='result'){ $('bDouble').hidden = !canDouble(); doubleLabel(); } };

/* ====================== STATO DI GIOCO ====================== */
const M = 12, BOTTOM_M = 840;
let state = 'menu', camY = 0, time = 0, cheer = 0, rodKick = 0, idleT = 0, darkness = 0;
let hook = {x:200,y:0,tx:200,vy:0}, powers = [], flash = 0, fishes = [], items = [], obst = [], boss = null, deco = [], caught = [], flying = [], parts = [], floaters = [], run = null;
const camSurf = () => -W().waterY + 4;
camY = camSurf();
let WG = {};

function newRun(){
  const w = W(), maxD = UPV.lenza[S.lv.lenza], cos = costume();
  const ev = curEvent() || {};
  const luck = UPV.esca[S.lv.esca] * (S.escaOro ? 1.3 : 1) * (cos.rare || 1) * (ev.rare || 1);
  run = {w, maxD, cap:UPV.amo[S.lv.amo] + S.mx.amo, vDown:UPV.mulinello[S.lv.mulinello]*(cos.fast||1), luck, ev, tval:(ev.treasure||1)*(cos.tre||1), fval:(BAL.fishValue||1)*(1 + S.mx.esca*.05),
         pdur:1 + S.mx.mulinello*.1, dbon:1 + S.mx.lenza*.1, salvUsed:0,
         mult:(S.pass?2:1) * (cos.cm||1) * (w.id==='mare' ? (cos.sea||1) : 1) * (S.escaOro?2:1) * (ev.coin||1), escaOro:!!S.escaOro,
         free:12, perfect:false, earn:0, hit:0, list:{}, newDex:[], deepest:0, combo:0, maxCombo:0, comboT:0, power:0, pdir:1,
         bumpT:0, bossSaid:false, tut: S.tut < 4, zav:false, dive:0}; // zav: zavorra scelta; dive: metri fino a cui protegge
  if (S.escaOro){ S.escaOro = 0; save(); }
  hook = {x:LW*.56, y:0, tx:LW*.56, vy:0};
  caught = []; flying = []; parts = []; floaters = []; fishes = []; items = []; obst = []; boss = null; powers = [];
  run.pw = {bolla:0, calamita:0, doppio:0};
  let y = (run.free+6)*M; const end = (maxD+25)*M; const xm = isXmas();
  while (y < end){
    const d = y/M, pool = (xm && w.id==='lago' ? [...w.fish, XFISH] : w.fish).filter(f=>d>=f.a && d<=f.b);
    if (pool.length){
      let tot = 0; const ws = pool.map(f=>{ const x = f.r * (f.v>100 ? luck*luck : 1); tot+=x; return x; });
      let r = Math.random()*tot, f = pool[0];
      for (let i=0;i<pool.length;i++){ r-=ws[i]; if (r<=0){ f=pool[i]; break; } }
      const fx = 20+Math.random()*(LW-40), dir = Math.random()<.5?1:-1, sp = f.sp*(.7+Math.random()*.6);
      if (f.beh==='lurk'){ const side = Math.random()<.5 ? -1 : 1; fishes.push({f, x:side<0 ? -f.w*.15 : LW+f.w*.15, home:side<0 ? -f.w*.15 : LW+f.w*.15, y, by:y, dir:-side, sp, ph:Math.random()*6, t:0, caught:false}); }
      else fishes.push({f, x:fx, y, by:y, dir, sp, ph:Math.random()*6, t:Math.random()*3, caught:false});
      if (f.beh==='school'){ const n = 2 + ((Math.random()*4)|0); for (let i=0;i<n;i++) fishes.push({f, x:fx - dir*(22+i*26) + (Math.random()-.5)*10, y:y + (Math.random()-.5)*26, by:y, dir, sp, ph:Math.random()*6, t:0, caught:false}); }
    }
    // primi lanci più ariosi: chi inizia non abbocca subito ai primi metri
    const easy = S.runs < 3 ? (d < 70 ? 2 : 1.3) : 1;
    y += Math.max(26, 62 - d*.04) * (.75+Math.random()*.5) * easy / (BAL.fishDensity||1);
  }
  for (const it of ITEMS){
    const lo = Math.max(it.a, run.free+5), hi = Math.min(it.b, maxD); if (hi <= lo) continue;
    if (Math.random() < Math.min(.9, (it.v>200 ? .26*luck : .42) * run.tval)) items.push({it, x:30+Math.random()*(LW-60), y:(lo+Math.random()*(hi-lo))*M, ph:Math.random()*6, got:false});
  }
  // Natale: 2-4 regali a lancio, in tutti i mondi
  if (xm && !run.tut){ const n = 2 + ((Math.random()*3)|0);
    for (let i=0;i<n;i++){ const d = run.free + 8 + Math.random()*Math.max(10, maxD - run.free - 12); items.push({it:XGIFT, x:30+Math.random()*(LW-60), y:d*M, ph:Math.random()*6, got:false}); } }
  // ostacoli (non nel primo tutorial)
  if (!run.tut){
    let oy = 28;
    while (oy < maxD - 4){
      const k = pick(w.obst), o = OBST[k];
      obst.push({k, o, x:o.w/2+8+Math.random()*(LW-o.w-16), y:oy*M, ph:Math.random()*6, dir:Math.random()<.5?1:-1});
      oy += Math.max(26, 70 - oy*.05) * (.8+Math.random()*.6) / (BAL.obstDensity||1);
    }
  }
  // potenziamenti: 2-3 a lancio (non nel primo tutorial)
  if (!run.tut){ const n = 2 + (Math.random()<.5?1:0), keys = Object.keys(POWERS);
    for (let i=0;i<n;i++){ const d = run.free + 15 + Math.random()*Math.max(10, maxD - run.free - 30); powers.push({k:pick(keys), x:40+Math.random()*(LW-80), y:d*M, ph:Math.random()*6, got:false}); } }
  // prima partita: un pesce raro e un tesoro sicuri vicino al primo abbocco, così si resta agganciati
  if (run.tut){ const rare = w.fish.filter(f=>!f.gold).sort((a,b)=>b.v-a.v).find(f=>f.v<=120) || w.fish[5];
    fishes.push({f:rare, x:LW*.56, y:(run.free+30)*M, by:(run.free+30)*M, dir:1, sp:rare.sp*.5, ph:0, t:0, caught:false});
    items.push({it:ITEMS[0], x:LW*.5, y:(run.free+18)*M, ph:0, got:false}); }
  // scenografia: una sporgenza ogni 25-45 m, a lati alterni
  deco = []; let side = Math.random()<.5 ? -1 : 1, last = 0;
  for (let dy = 560; dy < (maxD + 30)*M*DECO_PAR; dy += 330 + Math.random()*260){
    let k = 1 + ((Math.random()*3)|0); if (k > 1 && k === last) k = 1; last = k;
    deco.push({y:dy, side, k, out:Math.random()*50, sc:.85 + Math.random()*.35, px:.3 + Math.random()*.2}); side = -side; }
  // boss
  const B = w.boss;
  if (maxD >= B.d + 10 && (Math.random() < .6 || !S.bosses[w.id])){
    const by = (B.d + Math.random()*Math.max(0, maxD - B.d - 20))*M;
    // boss a stelle: dopo la prima cattura torna più forte (★2, ★3) e vale di più
    const star = Math.min(3, (S.bStar[w.id] || (S.bosses[w.id] ? 1 : 0)) + 1), hp = Math.ceil(B.hp * [1,1.5,2][star-1]);
    boss = {B, x:LW/2, y:by, dir:1, hp, maxHp:hp, star, val:Math.round(B.v * [1,2,3.5][star-1]), hitT:0, ph:0, caught:false, fight:false, grip:0, ft:0};
    obst = obst.filter(o => Math.abs(o.y - by) > 60);
  }
}
function startCast(){
  ac(); pending = null; clearCombo(); newRun(); state = 'cast'; show(null); $('hud').hidden = false; $('hCapChip').hidden = true; hudNav(true);
  camY = camSurf(); hideHint(); updateHud();
  if (!run.tut && S.zav > 0 && !S.zavTip){ S.zavTip = 1; save(); say(LINES.zavTip[0], 4200, null, 2); }
  if (run.tut){ pending = null; if (!voicePlaying()){ sayUntil = 0; } setTimeout(()=>say(LINES.tut1[0], 3000, null, 3), 150); }
}
function doCast(){
  const p = run.power; run.perfect = p > .9;
  if (pending && pending.vo===35) pending = null;
  run.free = 8 + p*22; state = 'down'; hideHint(); SFX.splash(); buzz(20); ramp(AMB, .55, 1.2); rodKick = 1;
  splash(hook.x, 0, 22); hook.y = 0; hook.vy = run.vDown*M*.6;
  if (run.zav && S.zav > 0){ S.zav--; run.dive = diveM(); say(LINES.zavGo[0], 2400, null, 2); }
  if (run.perfect){ S.perfects++; misProgress('perfect'); say(LINES.perfect[0]); } else if (!run.tut) say(pick(LINES.start));
  if (run.tut) setTimeout(()=>{ if (state==='down') say(LINES.tut2[0], 3200, null, 3); }, 500);
  else if (S.tut < 5){ S.tut = 5; setTimeout(()=>say(LINES.powerTip[0], 3000, null, 3), 1400); }
  $('hCapChip').hidden = false; hudNav(false); S.runs++; S.lastPlay = today(); save();
}
function startUp(why){
  state = 'up'; reel(true); buzz(why==='bite'?35:15);
  if (why==='bite'){ SFX.bite(); if (run.tut && S.tut < 3) say(LINES.tut3[0], 3200, null, 3); else say(pick(LINES.bite), 1600); }
}
function clearCombo(){ if (run){ run.combo = 0; run.comboT = 0; } $('combo').classList.remove('on'); }
function surface(){
  clearCombo(); state = 'fly'; reel(false); ramp(AMB, 0, .5); SFX.splash(); splash(hook.x, 0, 30); hideHint();
  camY = camSurf();
  if (caught.length){ cheer = 3.2; SFX.jump(); }
  caught.forEach((c,i) => flying.push({c, x:hook.x + (Math.random()-.5)*60, y:0, vx:(Math.random()-.5)*150, vy:-(400 + Math.random()*170), rot:Math.random()*6, vr:(Math.random()-.5)*7, delay:i*.12, done:false}));
  if (!caught.length) setTimeout(endRun, 900);
}
function endRun(){
  if (state!=='fly') return;                       // lancio già chiuso o abbandonato
  if (current==='pause'){ run.endWait = 1; return; } // il risultato aspetta la fine della pausa
  state = 'result'; $('hud').hidden = true; hideHint();
  const d = Math.round(run.deepest), w = run.w;
  const rec = d > (S.bestW[w.id]||0); if (rec) S.bestW[w.id] = d;
  S.best = Math.max(S.best, d);
  const depthBonus = Math.round(d*(BAL.depthBonus||.6)*run.dbon);
  let earn = run.earn + depthBonus;
  if (run.perfect) earn = Math.round(earn*1.2);
  earn = Math.round(earn*run.mult);
  S.coins += earn; S.total += caught.length; S.bestEarn = Math.max(S.bestEarn||0, earn);
  misProgress('depth', d); misProgress('earn', earn); misProgress('combo', run.maxCombo);
  const wasTut = run.tut; if (wasTut) S.tut = Math.max(S.tut, 4);
  clearSay();
  // torneo del weekend
  const t = ensureTour(); if (t && d > t.best) t.best = d;
  // statistiche per il bilanciamento (restano sul telefono, si copiano dalle Opzioni)
  const st = S.stats; st.runs++; st.depth += d; st.earn += earn; st.fish += caught.length; st.maxD = Math.max(st.maxD, d);
  if (run.bumped) st.obst++; if (boss){ st.bossTry++; if (boss.caught) st.bossWin++; } st.days[today()] = (st.days[today()]||0)+1;
  const dk = Object.keys(st.days); if (dk.length > 30) delete st.days[dk[0]];
  const xp = Math.round(d/5 + caught.length*3 + run.newDex.length*25 + (boss && boss.caught ? 60 : 0) + (run.perfect ? 5 : 0));
  const lv = addXP(xp);
  save(); if (earn) SFX.coin();
  if (window.CostaGames) safe(()=>{ window.CostaGames.submit('depth', d); window.CostaGames.submit('loot', earn); });
  lastEarn = earn; doubled = false; cloudSave();
  $('rTitle').textContent = (caught.length || run.earn) ? (rec ? tr('Nuovo record!','New record!') : tr('Bel bottino','Nice haul')) : tr('Niente da fare…','No luck…');
  $('rKick').textContent = rec ? tr(`Record ${w.n} superato`,`${w.en} record beaten`) : (run.newDex.length ? tr(run.newDex.length+' nuove scoperte', run.newDex.length+' new discoveries') : nm(w));
  countUp($('rEarn'), earn); $('rDepth').textContent = d+' m'; $('rCount').textContent = caught.length; $('rHit').textContent = run.hit+'/'+caught.length;
  const extras = [];
  extras.push(`<span class="it">${tr('Bonus profondità','Depth bonus')} +${depthBonus}</span>`);
  if (run.giants) extras.push(`<span class="it new">${tr('Esemplari enormi','Huge specimens')} ${run.giants} · +${run.giants*2} ${tr('perle','pearls')}</span>`);
  if (run.perfect) extras.push(`<span class="it new">${tr('Lancio perfetto','Perfect cast')} +20%</span>`);
  if (run.ev && run.ev.id) extras.push(`<span class="it new">${nm(run.ev)}</span>`);
  if (run.mult > 1) extras.push(`<span class="it new">${tr('Moltiplicatore','Multiplier')} ×${run.mult.toFixed(2).replace(/\.?0+$/,'')}</span>`);
  if (t) extras.push(`<span class="it">${tr('Torneo','Tournament')}: ${t.best} m</span>`);
  if (run.gifts) extras.push(`<span class="it new">${tr('Regali','Presents')} ${run.gifts} · ${Math.min(xmasState().g,XMAS_GOAL)}/${XMAS_GOAL}</span>`);
  extras.push(`<span class="it ${lv.up?'new':''}">${tr('Licenza','License')} +${xp} ${tr('punti','pts')}${lv.up ? ' · '+tr('liv. ','lv. ')+S.lic.l : ''}</span>`);
  $('rList').innerHTML = Object.entries(run.list).map(([id,k]) => {
    const isNew = run.newDex.includes(id), img = id.startsWith('boss_') ? WORLDS.find(x=>'boss_'+x.id===id).boss.id : id;
    return `<span class="it ${isNew?'new':''}"><img src="assets/${img}.webp" alt="">${k}×${isNew?tr(' NUOVO',' NEW'):''}</span>`;
  }).join('') + extras.join('');
  $('bShop2').classList.toggle('pulse', wasTut);
  $('bDouble').hidden = !canDouble(); $('bDouble').disabled = false; doubleLabel();
  applyLang(); show('result');
  if (lv.up) setTimeout(()=>toast(tr(`Licenza di pesca: livello ${S.lic.l} · ${licTitle(S.lic.l)} · +${lv.perle} perle`, `Fishing license: level ${S.lic.l} · ${licTitle(S.lic.l)} · +${lv.perle} pearls`)), 900);
  const medals = checkAch();
  if (run.xdone){ say(LINES.xdone[0], 3000, null, 3); setTimeout(()=>toast(tr('Costume di Babbo Natale sbloccato!','Santa outfit unlocked!')), 400); }
  else if (wasTut) say(LINES.tut4[0], 3200, null, 3);
  else if (medals) say(LINES.medal[0], 2600, null, 2);
  else if (rec && d>20) say(pick(LINES.record), 2400, null, 2);
  else if (!caught.length) say(pick(LINES.empty));
  else if (w.id==='fiume' && earn > 600) say(LINES.bigRiver[0]);
  else if (w.id==='mare' && earn > 900) say(LINES.bigSea[0]);
}
/* ---- Medaglie: obiettivi a lungo termine, ognuna dà perle ---- */
const allBoss = () => WORLDS.every(w => S.bosses[w.id]);
const ACH = [
  {id:'pesci100',  n:'Pescatore della domenica', en:'Sunday fisher',     d:'Prendi 100 pesci', den:'Catch 100 fish', p:5,  ok:()=>S.total>=100,  pr:()=>[S.total,100]},
  {id:'pesci1000', n:'Rete a strascico',         en:'Trawler',           d:'Prendi 1.000 pesci', den:'Catch 1,000 fish', p:20, ok:()=>S.total>=1000, pr:()=>[S.total,1000]},
  {id:'prof300',   n:'Sub della domenica',       en:'Weekend diver',     d:'Arriva a 300 m', den:'Reach 300 m', p:5,  ok:()=>S.best>=300, pr:()=>[S.best,300]},
  {id:'prof800',   n:'Tocca il fondo',           en:'Rock bottom',       d:'Arriva a 800 m', den:'Reach 800 m', p:15, ok:()=>S.best>=800, pr:()=>[S.best,800]},
  ...WORLDS.map(w => ({id:'album_'+w.id, n:'', wn:w, d:'Tutti i pesci: '+w.n.toLowerCase(), den:'Every fish: '+w.en.toLowerCase(), p:10, ok:()=>dexOf(w.id)>=w.fish.length, pr:()=>[dexOf(w.id),w.fish.length]})),
  {id:'boss1',     n:'Il primo bestione',        en:'First beast',       d:'Prendi un boss', den:'Catch a boss', p:5, ok:()=>Object.keys(S.bosses).length>0, pr:()=>[Object.keys(S.bosses).length,1]},
  {id:'bossall',   n:'Ammazzaboss',              en:'Boss slayer',       d:'Prendi i boss di tutti i mondi', den:'Catch every world\'s boss', p:20, ok:allBoss, pr:()=>[WORLDS.filter(w=>S.bosses[w.id]).length, WORLDS.length]},
  {id:'star3',     n:'Tre stelle',               en:'Three stars',       d:'Batti un boss ★★★', den:'Beat a ★★★ boss', p:10, ok:()=>Object.values(S.bStar).some(v=>v>=3), pr:()=>[Math.max(0,...Object.values(S.bStar)),3]},
  {id:'tesori',    n:'Cacciatore di tesori',     en:'Treasure hunter',   d:'Trova tutti i tesori', den:'Find every treasure', p:15, ok:()=>ITEMS.every(i=>S.items[i.id]), pr:()=>[ITEMS.filter(i=>S.items[i.id]).length, ITEMS.length]},
  {id:'enorme',    n:'Roba da record',           en:'Record stuff',      d:'Prendi un esemplare enorme', den:'Catch a huge specimen', p:5, ok:()=>(S.giants||0)>0, pr:()=>[S.giants||0,1]},
  {id:'perfetto',  n:'Mano ferma',               en:'Steady hand',       d:'Fai un lancio perfetto', den:'Make a perfect cast', p:5, ok:()=>(S.perfects||0)>0, pr:()=>[S.perfects||0,1]},
  {id:'maestro',   n:'Maestro',                  en:'Master',            d:'Compra un livello Maestro', den:'Buy a Master level', p:5, ok:()=>Object.values(S.mx).some(v=>v>0), pr:()=>[Object.values(S.mx).reduce((a,b)=>a+b,0),1]},
  {id:'amico',     n:'In compagnia',             en:'In good company',   d:'Aggiungi un amico in classifica', den:'Add a friend to the ranking', p:5, ok:()=>Object.keys(S.friends).length>0, pr:()=>[Object.keys(S.friends).length,1]},
  {id:'serie7',    n:'Costante come l\'EDT al bar', en:'Regular as the EDT at the bar', d:'Ritira il premio 7 giorni di fila', den:'Claim the reward 7 days in a row', p:10, ok:()=>(S.daily.streak||0)>=7 || S.ach.serie7, pr:()=>[S.daily.streak||0,7]},
  {id:'natale',    n:'Aiutante di Babbo Natale', en:'Santa\'s helper',  d:`Pesca ${XMAS_GOAL} regali di Natale`, den:`Fish up ${XMAS_GOAL} Christmas presents`, p:10, ok:()=>S.xmas && S.xmas.done, pr:()=>[Math.min((S.xmas&&S.xmas.g)||0,XMAS_GOAL),XMAS_GOAL]},
];
const achName = a => a.wn ? tr('Album completo: ','Full album: ') + nm(a.wn) : nm(a);
function checkAch(){ // assegna le medaglie nuove e restituisce quante
  let n = 0;
  for (const a of ACH){ if (S.ach[a.id] || !a.ok()) continue; S.ach[a.id] = today(); S.perle += a.p; n++;
    setTimeout(()=>toast(tr(`Medaglia: ${achName(a)} · +${a.p} perle`, `Medal: ${achName(a)} · +${a.p} pearls`)), 600 + n*2600); }
  if (n) save(); return n;
}
function countUp(el, v){
  const t0 = performance.now(), D = Math.min(1200, 300 + v*2);
  const step = n => { const k = Math.min(1, (n-t0)/D); el.textContent = '+'+fmt(v*(1-Math.pow(1-k,3))); if (k<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ====================== EFFETTI ====================== */
// Bagliore attorno agli sprite: calcolato una volta sola e poi riusato (shadowBlur a ogni fotogramma rallenta i telefoni economici)
const GLOWS = new WeakMap();
function drawGlow(img, x, y, w, h, col, blur, alpha=1){
  let m = GLOWS.get(img); if (!m){ m = new Map(); GLOWS.set(img, m); }
  const k = col+'|'+blur+'|'+Math.round(w)+'|'+Math.round(h); let g = m.get(k);
  if (!g){ const Rz = 2, pad = Math.ceil(blur*1.2), c = document.createElement('canvas');
    c.width = Math.ceil((w+pad*2)*Rz); c.height = Math.ceil((h+pad*2)*Rz);
    const x2 = c.getContext('2d'), off = w + pad*2 + 40; x2.scale(Rz, Rz);
    x2.shadowColor = col; x2.shadowBlur = blur; x2.shadowOffsetX = off*Rz; x2.drawImage(img, pad - off, pad, w, h);
    g = {c, pad}; m.set(k, g); }
  const a = ctx.globalAlpha; ctx.globalAlpha = a*Math.max(0, Math.min(1, alpha));
  ctx.drawImage(g.c, x - g.pad, y - g.pad, w + g.pad*2, h + g.pad*2); ctx.globalAlpha = a;
}
function splash(x, y, n){ for (let i=0;i<n;i++) parts.push({x, y, vx:(Math.random()-.5)*220, vy:-Math.random()*320-60, life:.7+Math.random()*.4, t:0, k:'drop', s:1.2+Math.random()*1.8}); }
function bubbles(x, y, n){ for (let i=0;i<n;i++) parts.push({x:x+(Math.random()-.5)*10, y, vx:(Math.random()-.5)*14, vy:-45-Math.random()*55, life:1+Math.random(), t:0, k:'bub', s:1.2+Math.random()*2.2}); }
function burst(x, y, col, n=18){ for (let i=0;i<n;i++){ const a = Math.random()*6.28, s = 80+Math.random()*220; parts.push({x, y, vx:Math.cos(a)*s, vy:Math.sin(a)*s, life:.5+Math.random()*.3, t:0, k:'spark', s:2+Math.random()*3, col}); } }
function floater(x, y, txt, col='#f6c64f'){ floaters.push({x, y, txt, col, t:0}); }

/* ====================== INPUT ====================== */
let pointer = {down:false, lastX:0};
const toL = e => { const r = cv.getBoundingClientRect(); return {x:(e.clientX-r.left)/SCALE, y:(e.clientY-r.top)/SCALE}; };
cv.addEventListener('pointerdown', e => {
  const p = toL(e); pointer.down = true; pointer.lastX = p.x;
  if (state==='cast'){ doCast(); return; }
  if (state==='fly') tapFly(p.x, p.y + camY);
});
cv.addEventListener('pointermove', e => {
  const p = toL(e);
  if (pointer.down && (state==='down' || state==='up')) hook.tx = Math.max(14, Math.min(LW-14, hook.tx + (p.x - pointer.lastX)*1.35));
  pointer.lastX = p.x;
});
const up = () => pointer.down = false;
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
function tapFly(x, y){
  let best = null, bd = 1e9;
  for (const f of flying){ if (f.done || f.delay>0) continue; const dx = f.x-x, dy = f.y-y, d = dx*dx+dy*dy;
    const r = Math.max(38, f.c.w*.6); if (d < r*r && d < bd){ bd = d; best = f; } }
  if (!best) return;
  best.done = true; run.hit++;
  const val = Math.round(best.c.v * run.luck * run.fval);
  run.earn += val; burst(best.x, best.y, best.c.gold?'#ffd75e':'#bff3ff');
  floater(best.x, best.y-10, '+'+fmt(val)); SFX.pop(run.hit); buzz(12);
  $('hCoins').textContent = fmt(S.coins + run.earn);
}

/* ====================== LOGICA ====================== */
function update(dt){
  time += dt; cheer = Math.max(0, cheer - dt); rodKick = Math.max(0, rodKick - dt*2.5);
  if (state==='menu' || state==='result'){
    camY += (camSurf() - camY)*Math.min(1,dt*3); hook.y = 0;
    idleT += dt; if (idleT > 7){ idleT = 0; rodKick = .6; }
  }
  if (state==='cast'){
    const sp = run.tut ? .7 : 1.25;
    run.power += run.pdir*dt*sp; if (run.power>1){ run.power=1; run.pdir=-1; } if (run.power<0){ run.power=0; run.pdir=1; }
  }
  if (state==='down' || state==='up'){
    hook.x += (hook.tx - hook.x)*Math.min(1, dt*14);
    run.bumpT = Math.max(0, run.bumpT - dt);
    for (const k in run.pw) run.pw[k] = Math.max(0, run.pw[k] - dt);
    for (const p of powers){ if (!p.got && Math.abs(p.x-hook.x) < 30 && Math.abs(p.y-hook.y) < 30) takePower(p); }
    if (state==='down'){
      hook.vy += (run.vDown*(run.dive ? 1.5 : 1)*M - hook.vy)*Math.min(1,dt*2.5); hook.y += hook.vy*dt;
      const d = hook.y/M; run.deepest = Math.max(run.deepest, d);
      if (d >= run.maxD){ hook.y = run.maxD*M; startUp('max'); say(LINES.maxline[0], 1600); }
      if (boss && !run.bossSaid && boss.y - hook.y < 70*M && boss.y > hook.y){ run.bossSaid = true; SFX.boss(); say((boss.star > 1 ? LINES.bossBack : LINES.bossNear)[0], 2600, null, 2); buzz(60); }
      if (run.dive && d >= run.dive){ run.dive = 0; SFX.treasure(); buzz(30); burst(hook.x, hook.y, '#ffd75e', 26); floater(hook.x, hook.y-30, tr('Ora si pesca!','Now fish!')); }
      if (state==='down' && !run.dive && d > run.free){ // con la zavorra né pesci né ostacoli né boss fermano la discesa
        const sh = run.pw.bolla > 0;
        if (!sh) for (const o of obst){ if (hitObst(o)){ bumpObst(o, true); break; } }
        if (state==='down' && boss && !boss.caught && hitBoss()){ hitBossNow(true); }
        if (state==='down' && !sh) for (const f of fishes){ if (!f.caught && hit(f)){ grab(f); startUp('bite'); break; } }
      }
      if (Math.random()<dt*6) bubbles(hook.x, hook.y, 1);
      trail(dt);
      camY += ((Math.max(camSurf(), hook.y - LH*.34)) - camY)*Math.min(1, dt*8);
    } else {
      hook.y -= (run.vDown*1.6 + 6)*M*dt * (boss && boss.fight ? .5 : 1); // il boss tira: si risale a metà velocità
      if (caught.length < run.cap) for (const f of fishes){ if (!f.caught && hit(f)){ grab(f); if (caught.length>=run.cap) break; } }
      for (const it of items){ if (!it.got && Math.abs(it.x-hook.x) < it.it.w*.7+8 && Math.abs(it.y-hook.y) < it.it.w*.7+8) getItem(it); }
      if (run.pw.calamita > 0){ // la calamita attira pesci e tesori vicini
        for (const f of fishes){ if (f.caught || f.f.beh==='lurk') continue; const dx = hook.x-f.x, dy = hook.y-f.y; if (dx*dx+dy*dy < 130*130){ f.x += dx*dt*3; f.y += dy*dt*3; f.by = f.y; } }
        for (const it of items){ if (it.got) continue; const dx = hook.x-it.x, dy = hook.y-it.y; if (dx*dx+dy*dy < 150*150){ it.x += dx*dt*3.5; it.y += dy*dt*3.5; } } }
      if (run.bumpT <= 0 && run.pw.bolla <= 0 && !(boss && boss.fight)) for (const o of obst){ if (hitObst(o)){ bumpObst(o, false); break; } }
      if (boss && boss.fight) fightBoss(dt);
      else if (boss && !boss.caught && !boss.fled && boss.hitT <= 0 && hitBoss()) hitBossNow(false);
      camY += ((Math.max(camSurf(), hook.y - LH*.66)) - camY)*Math.min(1, dt*8);
      trail(dt);
      if (hook.y <= 0){ hook.y = 0; surface(); }
    }
    if (run.comboT > 0){ run.comboT -= dt; if (run.comboT<=0){ run.combo = 0; $('combo').classList.remove('on'); } }
    updateHud();
  }
  for (const f of fishes){
    if (f.caught || Math.abs(f.y - camY - LH/2) > LH*1.2) continue;
    f.ph += dt*6; f.t += dt; const b = f.f.beh;
    if (b==='lurk'){ // la murena aspetta tra le rocce e scatta quando passa l'amo
      const near = (state==='down'||state==='up') && Math.abs(f.y - hook.y) < 90;
      const tx = near ? LW/2 + (f.home<0 ? -60 : 60) : f.home;
      f.dir = tx > f.x ? 1 : -1; f.x += (tx - f.x) * Math.min(1, dt*(near?3.2:1.2)); continue; }
    let sp = f.sp;
    if (b==='dash'){ if (f.t > 2.6){ f.t = -(.5 + Math.random()*.4); } if (f.t < 0) sp *= 4; }
    if (b==='slow'){ sp *= f.t % 5 < 2 ? .15 : .6; }
    if (b==='wave') f.y = f.by + Math.sin(f.ph*.35)*16;
    f.x += f.dir*sp*dt;
    const hw = f.f.w/2; if (f.x > LW+hw) f.dir=-1; else if (f.x < -hw) f.dir=1;
    if (b!=='school' && Math.random()<dt*.15) f.dir*=-1;
  }
  for (const o of obst){ o.ph += dt; if (o.o.bob){ o.x += o.dir*14*dt; if (o.x < 30 || o.x > LW-30) o.dir *= -1; } }
  if (boss && !boss.caught){ boss.ph += dt*4; boss.hitT = Math.max(0, boss.hitT - dt); if (!boss.fight) boss.x += boss.dir*28*dt; const hw = boss.B.w*.35; if (boss.x > LW-hw*.6) boss.dir = -1; if (boss.x < hw*.6) boss.dir = 1; }
  if (state==='fly'){
    camY += (camSurf() - camY)*Math.min(1,dt*4);
    let alive = 0;
    for (const f of flying){
      if (f.delay>0){ f.delay-=dt; alive++; continue; }
      if (f.done) continue;
      f.vy += 900*dt; f.x += f.vx*dt; f.y += f.vy*dt; f.rot += f.vr*dt;
      if (f.x < 20 || f.x > LW-20) f.vx *= -1;
      if (f.y > 10 && f.vy > 0){ f.done = true; const v = Math.round(f.c.v*run.luck*run.fval*.3); run.earn += v; floater(f.x, -20, '+'+v, '#9fb4b6'); splash(f.x,0,6); }
      else alive++;
    }
    if (!alive && !run.ended){ run.ended = true; setTimeout(endRun, 700); }
  }
  for (let i=parts.length-1;i>=0;i--){ const p = parts[i]; p.t += dt; if (p.t>p.life){ parts.splice(i,1); continue; }
    if (p.k==='drop'){ p.vy += 900*dt; if (p.y > 2 && p.vy > 0) p.t = p.life; } // la goccia sparisce quando ricade in acqua
    else if (p.k==='spark'){ p.vx*=.92; p.vy*=.92; }
    p.x += p.vx*dt; p.y += p.vy*dt; if (p.k==='bub' && p.y < 0) p.t = p.life; }
  for (let i=floaters.length-1;i>=0;i--){ const f = floaters[i]; f.t += dt; f.y -= 40*dt; if (f.t>1.1) floaters.splice(i,1); }
  const dd = Math.max(0, hook.y/M);
  const dk = run && run.w.dark ? Math.min(.62, Math.max(0, (dd-40)/480)) : Math.min(.42, Math.max(0, (dd-180)/760));
  darkness += (((state==='down'||state==='up') ? dk : 0) - darkness)*Math.min(1, dt*2);
}
let trailAcc = 0;
function trail(dt){ // scia colorata dietro l'amo (acquistata con le perle)
  const T = S.trail && TRAILS.find(t=>t.id===S.trail); if (!T) return;
  trailAcc += dt*28; while (trailAcc >= 1){ trailAcc--;
    parts.push({x:hook.x+(Math.random()-.5)*8, y:hook.y+(state==='down'?-10:10), vx:(Math.random()-.5)*30, vy:(state==='down'?-30:30)*Math.random(), life:.6+Math.random()*.4, t:0, k:'spark', s:1.5+Math.random()*2, col:pick(T.cols)}); }
}
function takePower(p){
  p.got = true; const P = POWERS[p.k]; run.pw[p.k] = P.dur * run.pdur; run.powersTaken = (run.powersTaken||0)+1;
  burst(p.x, p.y, `rgb(${P.col})`, 26); SFX.treasure(); buzz(30); say([P.it, P.vo, P.en], 2000, null, 2);
}
function hit(f){ const s = SPR[f.f.id]; return Math.abs(f.x - hook.x) < f.f.w*.42 && Math.abs(f.y - hook.y) < (s?s.h:f.f.w*.4)*.36 + 4; }
function hitObst(o){ const s = SPR[o.k]; return Math.abs(o.x - hook.x) < o.o.w*.4 && Math.abs(o.y - hook.y) < (s?s.h:o.o.w*.5)*.36; }
function hitBoss(){ const s = SPR['boss_'+run.w.id]; return Math.abs(boss.x - hook.x) < boss.B.w*.42 && Math.abs(boss.y - hook.y) < (s?s.h:80)*.38; }
// Lotta col boss: dopo il primo colpo insegue l'amo ondeggiando. Tenendo l'amo sul bersaglio il cerchio si riempie
// e il boss perde una tacca; fuori dal bersaglio il cerchio si svuota. Se si arriva quasi in superficie, scappa.
const GRIP_T = .6, GRIP_R = 42;
function fightBoss(dt){
  boss.ft += dt;
  const tx = LW/2 + Math.sin(boss.ft*(1.3 + boss.star*.15))*118;
  boss.x += (tx - boss.x)*Math.min(1, dt*5); boss.y += (hook.y + 6 - boss.y)*Math.min(1, dt*9);
  const vx = Math.cos(boss.ft*(1.3 + boss.star*.15)); if (Math.abs(vx) > .2) boss.dir = vx > 0 ? 1 : -1;
  boss.on = Math.abs(boss.x - hook.x) < GRIP_R;
  boss.grip = Math.max(0, boss.grip + (boss.on ? dt : -dt*1.5));
  if (boss.grip >= GRIP_T){ boss.grip = 0; hitBossNow(false); }
  if (boss.fight && hook.y < 30*M){ boss.fight = false; boss.fled = true; boss.fy = boss.y; hideHint(); toast(tr(`${boss.B.n} è scappato! Tieni l'amo sul bersaglio`,`${boss.B.en} got away! Keep the hook on the target`)); }
}
function bumpObst(o, down){
  SFX.bump(); buzz(60); bubbles(hook.x, hook.y, 10); run.bumpT = 1.2;
  run.bumped = true;
  if (o.k==='medusa'){ flash = .35; buzz([40,40,80]); }
  if (o.k==='medusa' && !S.medusaTip){ S.medusaTip = 1; save(); if (down) startUp('obst'); say(LINES.medusa[0], 2800, null, 2); return; }
  if (down && S.salv > 0 && !run.salvUsed){ // salvagente: una volta a lancio si continua a scendere
    S.salv--; run.salvUsed = 1; save(); o.y = -9999; burst(hook.x, hook.y, '#ff8a2a', 22); floater(hook.x, hook.y-24, tr('Salvagente!','Life ring!'), '#ffb25c');
    say(LINES.salv[0], 2200, null, 2); toast(tr(`Salvagente usato · ne restano ${S.salv}`,`Life ring used · ${S.salv} left`)); return; }
  if (down){ startUp('obst'); say(o.o.say, 2200, null, 1); }
  else if (caught.some(c=>!c.boss)){ // il boss non si perde mai, e il pesce perso esce anche dal riepilogo
    let li = caught.length-1; while (caught[li].boss) li--; const lost = caught.splice(li,1)[0];
    if (run.list[lost.id] > 1) run.list[lost.id]--; else delete run.list[lost.id];
    floater(hook.x, hook.y-20, tr('Perso: ','Lost: ')+nm(fishById(lost.id)||{n:'pesce',en:'fish'}), '#ff8a7a'); }
}
function hitBossNow(down){
  boss.hp--; boss.hitT = .7; SFX.boss(); buzz(80); burst(boss.x, boss.y, '#ffb25c', 24);
  floater(boss.x, boss.y - 40, boss.hp>0 ? tr(`${boss.B.n}: ancora ${boss.hp}!`,`${boss.B.en}: ${boss.hp} more!`) : '', '#ffb25c'); SFX.big();
  if (down){ startUp('bite'); }
  if (boss.hp > 0 && !boss.fight){ boss.fight = true; boss.ft = Math.asin(Math.max(-1, Math.min(1, (boss.x - LW/2)/118)))/(1.3 + boss.star*.15); hint(tr('Tieni l\'amo sul bersaglio!','Keep the hook on the target!'), 0); }
  if (boss.hp <= 0){
    boss.caught = true; boss.fight = false; hideHint(); const B = boss.B;
    caught.push({id:'boss_'+run.w.id, v:boss.val, w:B.w*.5, gold:true, ph:0, boss:true});
    run.list['boss_'+run.w.id] = 1; const firstShark = run.w.id==='mare' && !S.bosses.mare; S.bosses[run.w.id] = (S.bosses[run.w.id]||0)+1;
    const prevStar = S.bStar[run.w.id] || (S.bosses[run.w.id] > 1 ? 1 : 0); S.bStar[run.w.id] = Math.max(prevStar, boss.star);
    if (boss.star === 3 && prevStar < 3){ S.perle += 25; setTimeout(()=>toast(tr(`Boss ★★★ battuto! +25 perle`,`★★★ boss beaten! +25 pearls`)), 3500); }
    else if (boss.star > 1 && prevStar < boss.star) setTimeout(()=>toast(tr(`Boss ${'★'.repeat(boss.star)} battuto! Ora torna più forte`,`${'★'.repeat(boss.star)} boss beaten! It'll come back stronger`)), 3500);
    save();
    if (firstShark) setTimeout(()=>toast(tr('Sbloccato: costume Squalo Easy!','Unlocked: Easy Shark costume!')), 3500);
    say([B.txt, B.vo, B.txtEn], 3000, null, 3); burst(hook.x, hook.y, '#ffd75e', 40);
  }
}
const baseKg = f => Math.max(.05, Math.pow(f.w/50, 2.6) * (f.gold ? 3 : 1) * .6);
const kgTxt = k => (k < 10 ? k.toFixed(1) : Math.round(k)).toString().replace('.', ',') + ' kg';
function grab(f){
  f.caught = true;
  // ogni pesce ha una taglia: raramente un esemplare enorme (vale di più e dà perle)
  const r = Math.random(), sz = r > .97 ? 1.6 + Math.random()*.4 : .7 + r*r*.8, kg = baseKg(f.f) * sz, giant = sz >= 1.6;
  caught.push({id:f.f.id, v:Math.round(f.f.v*(run.pw.doppio>0?2:1)*(giant?2:1)), w:f.f.w, gold:!!f.f.gold, ph:Math.random()*6});
  if (!S.rec[f.f.id] || kg > S.rec[f.f.id]){ const had = !!S.rec[f.f.id]; S.rec[f.f.id] = +kg.toFixed(2); if (had) floater(hook.x - 30, hook.y + 26, tr('Record peso: ','Weight record: ') + kgTxt(kg), '#f6c64f'); }
  if (giant){ S.giants = (S.giants||0)+1; S.perle += 2; run.giants = (run.giants||0)+1; floater(hook.x, hook.y-52, tr('ESEMPLARE ENORME! +2 perle','HUGE SPECIMEN! +2 pearls'), '#ff8a2a'); }
  if (run.pw.doppio>0) floater(hook.x+30, hook.y, '×2', '#ffd75e');
  run.list[f.f.id] = (run.list[f.f.id]||0)+1;
  if (!S.dex[f.f.id]){ run.newDex.push(f.f.id); floater(hook.x, hook.y-30, tr('NUOVO: ','NEW: ')+nm(f.f), '#4fc4c0'); }
  S.dex[f.f.id] = (S.dex[f.f.id]||0)+1;
  misProgress('catch', 1, f.f.id); misProgress('total', 1);
  run.combo++; run.comboT = 1.1; run.maxCombo = Math.max(run.maxCombo, run.combo);
  if (run.combo >= 3){ $('combo').textContent = 'COMBO ×'+run.combo; $('combo').classList.add('on'); }
  if (run.combo === 5) say(LINES.combo[0], 1500);
  SFX.catch(Math.min(run.combo,10)); bubbles(hook.x, hook.y, 6); buzz(18);
  if (f.f.gold) say((f.f.id==='trota_oro' ? LINES.gold : f.f.id==='tonno_oro' ? LINES.goldSea : f.f.id==='celacanto_oro' ? LINES.goldAbyss : f.f.id==='trota_natale' ? LINES.xfish : LINES.goldRiver)[0], 3000, null, 3);
  else if (f.f.r <= 2 && !(S.rs||(S.rs={}))[f.f.id]){ S.rs[f.f.id] = 1; say(pick(LINES.rare), 2600, null, 2); }
  else if (f.f.v >= 200 && state==='up') say(LINES.bigFish[0], 1600);
  if (f.f.v >= 160 || f.f.gold) SFX.big();
  if (caught.length >= run.cap && state==='up') say(pick(LINES.full), 1800);
}
function getItem(it){
  it.got = true; const v = Math.round(it.it.v*run.luck*run.tval); run.earn += v;
  run.list[it.it.id] = (run.list[it.it.id]||0)+1; if (!S.items[it.it.id]) run.newDex.push(it.it.id);
  S.items[it.it.id] = (S.items[it.it.id]||0)+1; misProgress('treasure');
  floater(it.x, it.y-20, '+'+fmt(v)); SFX.treasure(); buzz(25);
  if (it.it.gift){ const X = xmasState(); X.g++; run.gifts = (run.gifts||0)+1;
    floater(it.x, it.y-44, tr(`Regalo ${Math.min(X.g,XMAS_GOAL)}/${XMAS_GOAL}`,`Present ${Math.min(X.g,XMAS_GOAL)}/${XMAS_GOAL}`), '#ff6b6b');
    if (X.g >= XMAS_GOAL && !X.done){ X.done = 1; run.xdone = 1;
      if (!S.cos.includes('natale')) S.cos.push('natale'); else S.perle += 30; }
    save(); if (X.g === 1 || Math.random() < .5) say([it.it.say, it.it.vo, it.it.sayEn], 2400, null, 2); return; }
  say([it.it.say, it.it.vo, it.it.sayEn], 2800, null, 2);
}
function updateHud(){
  $('hDepth').textContent = Math.max(0, Math.round(hook.y/M))+' m';
  $('hCap').textContent = caught.length+'/'+run.cap;
  $('hCapChip').classList.toggle('full', caught.length>=run.cap);
  $('hCoins').textContent = fmt(S.coins + run.earn);
}

/* ====================== DISEGNO ====================== */
function colAt(w, m){ // colore dell'acqua a m metri (stesso del gradiente)
  const st = w.stops; if (m <= st[0][0]) return st[0][1];
  for (let i=1;i<st.length;i++){ const [m1,c1] = st[i], [m0,c0] = st[i-1]; if (m <= m1){ const t = (m-m0)/(m1-m0); return c0.map((v,k)=>Math.round(v + (c1[k]-v)*t)); } }
  return st[st.length-1][1];
}
function grad(w){
  if (WG[w.id]) return WG[w.id];
  const g = ctx.createLinearGradient(0,0,0,BOTTOM_M*M);
  for (const [m,c] of w.stops) g.addColorStop(m/BOTTOM_M, `rgb(${c.join(',')})`);
  return WG[w.id] = g;
}
const hourNow = () => new Date().getHours();
function draw(){
  const w = (state==='menu'||state==='result'||!run) ? W() : run.w;
  ctx.setTransform(DPR*SCALE,0,0,DPR*SCALE,0,0);
  const top = camY, bot = camY + LH;
  ctx.save(); ctx.translate(0,-camY);
  ctx.fillStyle = grad(w); ctx.fillRect(0, Math.max(0,top), LW, bot-Math.max(0,top)+2);
  // superficie
  const bg = IMG[bgOf(w)] || IMG[w.bg];
  if (bg && top < 340){
    const ih = LW*bg.height/bg.width, y0 = -w.waterY;
    ctx.drawImage(bg, 0, y0, LW, ih);
    if (top < y0){ ctx.fillStyle = ctx.createLinearGradient(0, top, 0, y0+2); ctx.fillStyle = '#d9c8b8'; ctx.fillRect(0, top, LW, y0-top+2); }
    const yEnd = y0+ih, ySt = Math.max(24, yEnd*.38), [r,g2,b] = colAt(w, yEnd/M), fg = ctx.createLinearGradient(0, ySt, 0, yEnd);
    fg.addColorStop(0,`rgba(${r},${g2},${b},0)`); fg.addColorStop(.45,`rgba(${r},${g2},${b},.35)`); fg.addColorStop(.8,`rgba(${r},${g2},${b},.85)`); fg.addColorStop(1,`rgba(${r},${g2},${b},1)`);
    ctx.fillStyle = fg; ctx.fillRect(0, ySt, LW, yEnd-ySt+2);
    // Natale: nevica sopra il lago
    if (w.id === 'lago' && isXmas()){ ctx.fillStyle = 'rgba(255,255,255,.85)';
      for (let i=0;i<70;i++){ const sz = 1 + (i%3)*.8, sy = ((i*91.7 + time*(22+(i%5)*7)) % (w.waterY+10)) - w.waterY, sx = ((i*53.3 + Math.sin(time*.8+i)*14) % LW + LW) % LW;
        if (sy < -2) ctx.fillRect(sx, sy, sz, sz); } }
    // ora del giorno
    const h = hourNow();
    if (h >= 20 || h < 6){ ctx.fillStyle = 'rgba(8,16,48,.5)'; ctx.fillRect(0, Math.min(top,y0), LW, -Math.min(top,y0)); const ng = ctx.createLinearGradient(0,0,0,90); ng.addColorStop(0,'rgba(8,16,48,.5)'); ng.addColorStop(1,'rgba(8,16,48,0)'); ctx.fillStyle = ng; ctx.fillRect(0,0,LW,90);
      ctx.fillStyle = 'rgba(255,255,255,.8)'; for (let i=0;i<40;i++){ const sx = (i*97.3)%LW, sy = y0 + ((i*53.7)%(w.waterY*.55)); ctx.globalAlpha = .4+.6*Math.abs(Math.sin(time*1.5+i)); ctx.fillRect(sx, sy, 1.5, 1.5); } ctx.globalAlpha = 1; }
    else if (h >= 17){ ctx.fillStyle = 'rgba(255,120,40,.12)'; ctx.fillRect(0, Math.min(top,y0), LW, -Math.min(top,y0)); }
    // onde in superficie
    ctx.save(); ctx.globalAlpha = .55;
    for (let k=0;k<3;k++){ ctx.strokeStyle = k ? 'rgba(255,255,255,.25)' : 'rgba(255,255,255,.55)'; ctx.lineWidth = k ? 1 : 1.6; ctx.beginPath();
      for (let x=0;x<=LW;x+=6){ const yy = k*3 + Math.sin(x*.045 + time*(1.4+k*.3) + k)*2.2 + Math.sin(x*.11 - time*2)*1; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); }
    ctx.restore();
  }
  // raggi di luce
  if (top < 260*M){
    ctx.save(); ctx.globalCompositeOperation='lighter';
    const RL = 70*M; // i raggi si spengono entro 70 m
    for (let i=0;i<5;i++){
      const x = ((i*97 + time*6*(i%2?1:-1)) % (LW+120)) - 60, a = .022*Math.max(0, 1 - Math.max(0,top)/RL);
      if (a <= 0) continue;
      const lg = ctx.createLinearGradient(0,0,0,RL); lg.addColorStop(0,`rgba(${w.rays},${a})`); lg.addColorStop(.6,`rgba(${w.rays},${a*.4})`); lg.addColorStop(1,`rgba(${w.rays},0)`);
      ctx.fillStyle = lg;
      for (let k=0;k<3;k++){ const e = k*9; ctx.beginPath(); ctx.moveTo(x-e,0); ctx.lineTo(x+26+e,0); ctx.lineTo(x+70+e*2,RL); ctx.lineTo(x+10-e*2,RL); ctx.fill(); } // 3 strati: bordi sfumati
    }
    ctx.restore();
  }
  // fondale
  const deep = IMG[w.deep];
  if (deep && bot > (BOTTOM_M*M - 600)){
    const ih = LW*deep.height/deep.width, y0 = BOTTOM_M*M - ih + 60;
    ctx.drawImage(deep, 0, y0, LW, ih);
    const c = w.stops[4][1], fg = ctx.createLinearGradient(0,y0,0,y0+ih*.45); fg.addColorStop(0,`rgba(${c.join(',')},1)`); fg.addColorStop(1,`rgba(${c.join(',')},0)`);
    ctx.fillStyle = fg; ctx.fillRect(0,y0,LW,ih*.45);
  }
  drawDeco(w);
  // pulviscolo
  ctx.fillStyle = 'rgba(220,255,250,.18)';
  for (let s=Math.floor(Math.max(0,top)/90); s*90 < bot; s++){ for (let k=0;k<3;k++){ const hh = Math.sin(s*12.9898+k*78.233)*43758.5453, fr = hh-Math.floor(hh);
    ctx.fillRect((fr*LW + Math.sin(time*.4+s+k)*8 + LW)%LW, s*90 + k*30 + fr*20, 1.6, 1.6); } }
  if (run && (state==='down'||state==='up')){
    const my = run.maxD*M; if (my > top && my < bot){ ctx.strokeStyle='rgba(255,138,42,.5)'; ctx.setLineDash([8,8]); ctx.beginPath(); ctx.moveTo(0,my); ctx.lineTo(LW,my); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle='rgba(255,138,42,.8)'; ctx.font='700 13px Barlow,sans-serif'; ctx.fillText(tr('fine lenza ','end of line ')+run.maxD+' m', 10, my-6); }
  }
  // ostacoli
  for (const o of obst){ if (o.y < top-80 || o.y > bot+80) continue; const s = SPR[o.k]; if (!s) continue;
    const bob = Math.sin(o.ph*1.5)*(o.o.bob?6:1.5); ctx.save(); ctx.translate(o.x, o.y+bob); ctx.rotate(Math.sin(o.ph*.7)*.04);
    if (o.o.bob) drawGlow(s.r, -s.w/2, -s.h/2, s.w, s.h, 'rgba(255,90,140,.85)', 16); else drawGlow(s.r, -s.w/2, -s.h/2, s.w, s.h, 'rgba(255,70,50,.55)', 12, .64+Math.sin(time*4+o.ph)*.36);
    ctx.drawImage(s.r, -s.w/2, -s.h/2, s.w, s.h); ctx.restore(); }
  // potenziamenti
  for (const p of powers){ if (p.got || p.y < top-60 || p.y > bot+60) continue; const sp = SPR['pw_'+p.k], P = POWERS[p.k], pul = 1 + Math.sin(time*4+p.ph)*.08;
    ctx.save(); ctx.translate(p.x, p.y + Math.sin(time*2+p.ph)*4); ctx.scale(pul, pul);
    ctx.fillStyle = `rgba(${P.col},.18)`; ctx.beginPath(); ctx.arc(0,0,P.w*.75,0,6.28); ctx.fill();
    if (sp){ drawGlow(sp.r, -sp.w/2, -sp.h/2, sp.w, sp.h, `rgba(${P.col},.9)`, 18); ctx.drawImage(sp.r, -sp.w/2, -sp.h/2, sp.w, sp.h); } else { ctx.fillStyle = `rgb(${P.col})`; ctx.beginPath(); ctx.arc(0,0,P.w/2,0,6.28); ctx.fill(); }
    ctx.restore(); }
  // tesori
  for (const it of items){ if (it.got || it.y < top-60 || it.y > bot+60) continue; const s = SPR[it.it.id]; if (!s) continue;
    const iy = it.y - s.h/2 + Math.sin(time*2+it.ph)*3; drawGlow(s.r, it.x - s.w/2, iy, s.w, s.h, 'rgba(255,220,120,.65)', 12); ctx.drawImage(s.r, it.x - s.w/2, iy, s.w, s.h); }
  // pesci
  for (const f of fishes){ if (f.caught || f.y < top-60 || f.y > bot+60) continue; const s = SPR[f.f.id]; if (!s) continue;
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(Math.sin(f.ph)*.04);
    const fi = f.dir>0?s.r:s.l;
    if (f.f.gold) drawGlow(fi, -s.w/2, -s.h/2, s.w, s.h, 'rgba(255,215,90,.95)', 20); else if (w.dark) drawGlow(fi, -s.w/2, -s.h/2, s.w, s.h, 'rgba(90,200,255,.8)', 12); else if (f.f.v >= 160) drawGlow(fi, -s.w/2, -s.h/2, s.w, s.h, 'rgba(120,240,230,.55)', 10);
    ctx.drawImage(fi, -s.w/2, -s.h/2, s.w, s.h); ctx.restore(); }
  // boss
  if (boss && !boss.caught && !boss.fled && boss.y > top-150 && boss.y < bot+150){
    const s = SPR['boss_'+run.w.id];
    if (s){ ctx.save(); ctx.translate(boss.x + (boss.hitT>0 ? Math.sin(time*60)*4 : 0), boss.y); ctx.rotate(Math.sin(boss.ph)*.03);
      const bi = boss.dir>0?s.r:s.l; drawGlow(bi, -s.w/2, -s.h/2, s.w, s.h, boss.hitT>0 ? 'rgba(255,120,60,.9)' : 'rgba(255,80,60,.45)', 24);
      ctx.drawImage(bi, -s.w/2, -s.h/2, s.w, s.h); ctx.restore();
      const bw = 120, bx = boss.x - bw/2, by = boss.y - s.h/2 - 22;
      ctx.fillStyle='rgba(6,26,36,.85)'; rr(bx-6, by-18, bw+12, 30, 9); ctx.fill();
      ctx.fillStyle='#ffb25c'; ctx.font='800 13px "Barlow Condensed",sans-serif'; ctx.textAlign='center'; ctx.fillText(nm(boss.B).toUpperCase() + (boss.star>1 ? ' '+'★'.repeat(boss.star) : ''), boss.x, by-4); ctx.textAlign='left';
      for (let i=0;i<boss.maxHp;i++){ ctx.fillStyle = i < boss.hp ? '#e5533f' : 'rgba(255,255,255,.2)'; rr(bx + i*(bw/boss.maxHp)+1, by+2, bw/boss.maxHp-3, 5, 2); ctx.fill(); }
      if (boss.fight){ // bersaglio: si riempie mentre l'amo ci sta sopra
        ctx.lineWidth = 3; ctx.strokeStyle = boss.on ? 'rgba(246,198,79,.95)' : 'rgba(255,255,255,.6)'; ctx.setLineDash([7,6]); ctx.beginPath(); ctx.arc(boss.x, boss.y, GRIP_R, 0, 6.28); ctx.stroke(); ctx.setLineDash([]);
        ctx.lineWidth = 7; ctx.strokeStyle = '#ff8a2a'; ctx.beginPath(); ctx.arc(boss.x, boss.y, GRIP_R, -1.57, -1.57 + 6.28*Math.min(1, boss.grip/GRIP_T)); ctx.stroke(); }
    }
  }
  // barca + Costa
  drawBoat(w);
  // lenza, amo, pesci appesi
  if (run && state!=='menu' && state!=='result'){
    const tip = rodTip(), hy = state==='cast' ? -30 + Math.sin(time*3)*4 : hook.y, hx = state==='cast' ? tip.x+6 : hook.x;
    if (!(cheer>0 && costume().id==='base')){
      const hk = SPR.amo ? SPR.amo.h*.38 : 0;
      ctx.strokeStyle='rgba(255,255,255,.75)'; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
      ctx.quadraticCurveTo((tip.x+hx)/2, Math.min(tip.y,hy) + (state==='cast'?30:10), hx, hy-hk); ctx.stroke();
    }
    if (state==='down'||state==='up'||state==='cast'){
      caught.forEach((c,i) => { const s = SPR[c.boss ? c.id : c.id]; if (!s) return; const a = Math.sin(time*5+c.ph)*.35 + (i%2?.4:-.4);
        const sc = c.boss ? .45 : .85; ctx.save(); ctx.translate(hx, hy+(SPR.amo?SPR.amo.h*.6:6)); ctx.rotate(Math.PI/2 + a); ctx.drawImage(s.r, 0, -s.h*sc/2, s.w*sc, s.h*sc); ctx.restore(); });
      drawHook(hx, hy);
      const zs = SPR.zavorra; if (zs && (run.dive || (state==='cast' && run.zav))) ctx.drawImage(zs.r, hx - zs.w/2, hy + 8, zs.w, zs.h);
      if (run.dive){ ctx.save(); ctx.globalAlpha = .65 + Math.sin(time*8)*.2; ctx.strokeStyle = '#ffd75e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy+8, 36, 0, 6.28); ctx.stroke(); ctx.restore(); }
      if (run.pw) for (const k in run.pw){ const v = run.pw[k]; if (v <= 0) continue; const P = POWERS[k], r = k==='bolla' ? 34 : k==='calamita' ? 46 : 26;
        ctx.save(); ctx.globalAlpha = Math.min(1, v) * (.6 + Math.sin(time*8)*.2); ctx.strokeStyle = `rgb(${P.col})`; ctx.lineWidth = k==='bolla' ? 3 : 2;
        if (k==='calamita') ctx.setLineDash([6,6]); ctx.beginPath(); ctx.arc(hx, hy, r + (k==='calamita' ? Math.sin(time*6)*6 : 0), 0, 6.28); ctx.stroke(); ctx.restore(); }
    }
  }
  // pesci in volo
  for (const f of flying){ if (f.done || f.delay>0) continue; const s = SPR[f.c.id]; if (!s) continue;
    const sc = f.c.boss ? .6 : 1;
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); if (f.c.gold) drawGlow(s.r, -s.w*sc/2, -s.h*sc/2, s.w*sc, s.h*sc, 'rgba(255,215,90,.9)', 18);
    ctx.drawImage(s.r, -s.w*sc/2, -s.h*sc/2, s.w*sc, s.h*sc); ctx.restore(); }
  for (const p of parts){ const a = 1 - p.t/p.life;
    if (p.k==='bub'){ const bx = p.x + Math.sin(p.t*9 + p.s*3)*1.2;
      ctx.fillStyle=`rgba(190,240,255,${.1*a})`; ctx.strokeStyle=`rgba(215,250,255,${.55*a})`; ctx.lineWidth=.8;
      ctx.beginPath(); ctx.arc(bx,p.y,p.s,0,6.28); ctx.fill(); ctx.stroke();
      ctx.fillStyle=`rgba(255,255,255,${.75*a})`; ctx.beginPath(); ctx.arc(bx-p.s*.35,p.y-p.s*.38,Math.max(.5,p.s*.28),0,6.28); ctx.fill(); }
    else if (p.k==='drop'){ ctx.globalAlpha = a*.8; ctx.fillStyle = 'rgba(210,240,250,.7)'; ctx.beginPath(); ctx.ellipse(p.x,p.y,p.s*.7,p.s*1.15,Math.atan2(p.vy,p.vx)+1.57,0,6.28); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(p.x-p.s*.2,p.y-p.s*.3,p.s*.3,0,6.28); ctx.fill(); ctx.globalAlpha=1; }
    else { ctx.fillStyle = p.k==='spark' ? (p.col||'#fff') : `rgba(225,250,255,${a})`; ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,6.28); ctx.fill(); ctx.globalAlpha=1; } }
  ctx.textAlign='center'; ctx.font='800 22px "Barlow Condensed",sans-serif';
  for (const f of floaters){ ctx.globalAlpha = Math.max(0, Math.min(1, 2.2 - f.t*2)); ctx.lineWidth=4; ctx.strokeStyle='rgba(0,0,0,.6)'; ctx.strokeText(f.txt, f.x, f.y); ctx.fillStyle=f.col; ctx.fillText(f.txt, f.x, f.y); }
  ctx.globalAlpha=1; ctx.textAlign='left';
  ctx.restore();
  // buio in profondità con alone attorno all'amo
  if (darkness > .02){
    const hx = hook.x, hy = hook.y - camY, g = ctx.createRadialGradient(hx, hy, 70, hx, hy, 340);
    g.addColorStop(0,'rgba(0,4,10,0)'); g.addColorStop(1,`rgba(0,4,10,${darkness})`); ctx.fillStyle = g; ctx.fillRect(0,0,LW,LH);
  }
  // tutorial: dito che mostra il trascinamento
  if (run && run.tut && state==='down' && hook.y/M < run.free + 40){
    const fx = LW/2 + Math.sin(time*2.4)*70, fy = LH*.62;
    ctx.save(); ctx.globalAlpha = .9; ctx.fillStyle='rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(fx, fy, 26, 0, 6.28); ctx.fill();
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(fx, fy, 11, 0, 6.28); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=2; ctx.setLineDash([5,6]); ctx.beginPath(); ctx.moveTo(LW/2-70, fy+40); ctx.lineTo(LW/2+70, fy+40); ctx.stroke(); ctx.restore();
  }
  if (flash > 0){ ctx.fillStyle = `rgba(200,230,255,${flash})`; ctx.fillRect(0,0,LW,LH); flash = Math.max(0, flash - .02); }
  if (state==='cast') drawPower();
}
function drawDeco(w){
  if (!run || state==='menu' || state==='result') return;
  const rock = SPR[`dec_${w.id}_0`]; if (!rock) return;
  ctx.save(); ctx.globalAlpha = .68;
  for (const d of deco){
    const y = d.y + camY*(1-DECO_PAR); if (y < camY-260 || y > camY+LH+260) continue;
    const rw = rock.w*d.sc, rh = rock.h*d.sc, left = d.side<0, x = left ? -d.out : LW - rw + d.out;
    const p = SPR[`dec_${w.id}_${d.k}`];
    if (p){ const pw = p.w*d.sc, ph = p.h*d.sc, cx = left ? x + rw*d.px : x + rw*(1-d.px); ctx.drawImage(left?p.r:p.l, cx - pw/2, y + rh*DECO_TOP[w.id] - ph, pw, ph); }
    ctx.drawImage(left?rock.r:rock.l, x, y, rw, rh);
  }
  ctx.restore();
}
function boatSprite(){ return cheer>0 && costume().id==='base' && SPR.barca_esulta ? SPR.barca_esulta : (SPR[costume().img] || SPR.barca); }
function boatPose(){
  const bx = LW*.30, by = 4 + (cheer>0 && costume().id!=='base' ? -Math.abs(Math.sin(time*9))*8 : 0);
  const rock = Math.sin(time*1.6)*.025 - rodKick*.08*Math.sin(rodKick*9) + (state==='up' ? Math.sin(time*40)*.006 : 0);
  return {bx, by, rock};
}
function rodTip(){
  const c0 = costume(), s = SPR[c0.img] || SPR.barca, c = SPR[c0.img] ? c0 : COSTUMES[0], base = SPR.barca; if (!s) return {x:LW*.3+80, y:-60};
  const {bx, by} = boatPose(), bottom = by + BOAT_W*.104, top = bottom - s.h;
  return {x: bx - BOAT_W/2 + c.tip[0]*BOAT_W, y: top + c.tip[1]*s.h};
}
function drawBoat(){
  const s = boatSprite(), base = SPR.barca; if (!s || camY > 140) return;
  const {bx, by, rock} = boatPose(), bottom = by + BOAT_W*.104;
  ctx.save(); ctx.translate(bx, bottom); ctx.rotate(rock); ctx.drawImage(s.r, -BOAT_W/2, -s.h, BOAT_W, s.h); ctx.restore();
}
function drawHook(x, y){
  const s = SPR.amo; if (s){ ctx.drawImage(s.r, x - s.w/2, y - s.h*.38, s.w, s.h); return; }
  ctx.fillStyle='#ff8a2a'; ctx.beginPath(); ctx.arc(x,y,5,0,6.28); ctx.fill();
}
function drawPower(){
  const w = 270, x = (LW-w)/2, y = LH*.74, bh = 20;
  ctx.fillStyle='rgba(6,26,36,.88)'; rr(x-14, y-46, w+28, 92, 16); ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.15)'; ctx.lineWidth=1; rr(x-14, y-46, w+28, 92, 16); ctx.stroke();
  ctx.fillStyle='#f4efe4'; ctx.font='800 21px "Barlow Condensed",sans-serif'; ctx.textAlign='center'; ctx.fillText(tr('TOCCA PER LANCIARE','TAP TO CAST'), LW/2, y-20);
  ctx.fillStyle='rgba(255,255,255,.1)'; rr(x, y, w, bh, 8); ctx.fill();
  const pg = ctx.createLinearGradient(x,0,x+w,0); pg.addColorStop(0,'#4fc4c0'); pg.addColorStop(.8,'#ff8a2a'); pg.addColorStop(1,'#f6c64f');
  ctx.fillStyle=pg; rr(x, y, w*run.power, bh, 8); ctx.fill();
  ctx.fillStyle='rgba(246,198,79,.25)'; ctx.fillRect(x+w*.9, y, w*.1, bh);
  ctx.strokeStyle='#f6c64f'; ctx.lineWidth=2; ctx.strokeRect(x+w*.9, y-2, w*.1, bh+4);
  ctx.fillStyle='#9fb4b6'; ctx.font='700 12px Barlow,sans-serif'; ctx.textAlign='left'; ctx.fillText(tr('Corto','Short'), x, y+bh+17);
  ctx.textAlign='right'; ctx.fillStyle='#f6c64f'; ctx.fillText(tr('PERFETTO','PERFECT'), x+w, y+bh+17); ctx.textAlign='left';
  if (run.tut){ const ax = x+w*.95, ay = y-56 + Math.sin(time*6)*4; ctx.fillStyle='#f6c64f'; ctx.beginPath(); ctx.moveTo(ax-9, ay-12); ctx.lineTo(ax+9, ay-12); ctx.lineTo(ax, ay); ctx.fill(); }
}
function rr(x,y,w,h,r){ ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x,y,Math.max(0,w),h,r) : ctx.rect(x,y,w,h); }

/* ====================== LOOP ====================== */
let last = performance.now();
function frame(now){ const dt = window.__freeze || current==='pause' ? 0 : Math.min(.05, (now-last)/1000); last = now; update(dt); draw(); requestAnimationFrame(frame); }

/* ====================== PULSANTI ====================== */
const afterTut = f => () => (S.tut >= 4 ? askName(() => askNotif(f)) : f());
/* ---- Permesso notifiche (Android 13+): chiesto una volta sola, dopo qualche lancio, spiegando a cosa serve ---- */
let notifNext = null, notifBack = 'menu';
function askNotif(next){
  const st = window.CostaApp && window.CostaApp.notifState ? safe(()=>window.CostaApp.notifState()) : null;
  if (!st || st === 'granted' || S.notifAsked || (S.runs||0) < 4){ next && next(); return; }
  notifNext = next || null; notifBack = current==='nameP' ? nameBack : current; applyLang(); show('notifP');
}
function closeNotif(ok){
  S.notifAsked = 1; save();
  if (ok) safe(()=>window.CostaApp.askNotif());
  const n = notifNext; notifNext = null; if (n) n(); else show(notifBack);
  if (ok) scheduleNotifs();
}
$('bNotifOk').onclick = () => closeNotif(true);
$('bNotifNo').onclick = () => closeNotif(false);
$('bPlay').onclick = startCast; $('bAgain').onclick = afterTut(startCast);
$('bShop').onclick = () => { shopReturn='menu'; shopTab='attrezzatura'; renderShop(); show('shop'); };
$('bShop2').onclick = afterTut(() => { shopReturn='result'; shopTab='attrezzatura'; renderShop(); show('shop'); });
$('bPerle').onclick = () => { shopReturn='menu'; shopTab='perle'; renderShop(); show('shop'); };
$('bShopBack').onclick = () => { refreshMenu(); show(shopReturn); };
$('bAlbum').onclick = () => { albumTab = S.world; renderAlbum(); show('album'); };
$('bAlbumBack').onclick = () => { refreshMenu(); show('menu'); };
$('bMis').onclick = () => { renderMissions(); show('missions'); };
$('bMisBack').onclick = () => { refreshMenu(); show('menu'); };
$('bMenu').onclick = afterTut(toMenu);
$('bSet').onclick = () => { openSettings(); show('settings'); };
$('bSetBack').onclick = () => { resetArm = 0; refreshMenu(); show('menu'); };
let resetArm = 0;
function openSettings(){
  applyLang();
  $('sName').value = S.me || ''; $('sName').placeholder = tr('Pescatore','Fisher');
  $('sMus').value = S.mus; $('sSfx').value = S.sfx; $('sVoice').checked = S.voiceOn; $('sVib').checked = S.vibOn;
  $('bReset').classList.remove('sure'); $('bReset').textContent = tr('Azzera','Reset'); $('resetTxt').textContent = tr('Monete, attrezzatura e album','Coins, gear and album');
  $('ver').textContent = tr('Costa il Pescatore · versione ','Costa the Fisherman · version ')+VERSION;
}
$('sMus').oninput = e => { S.mus = +e.target.value; applyVolumes(); save(); };
$('sSfx').oninput = e => { S.sfx = +e.target.value; applyVolumes(); save(); };
$('sSfx').onchange = () => SFX.coin();
$('sVoice').onchange = e => { S.voiceOn = e.target.checked; save(); if (S.voiceOn) say(LINES.greet[0], 2600, null, 3); };
$('sVib').onchange = e => { S.vibOn = e.target.checked; save(); buzz(40); };
$('langSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.l === S.lang) return;
  S.lang = b.dataset.l; save(); loadVoices(); openSettings(); refreshMenu(); safe(()=>window.CostaApp && window.CostaApp.setLang(S.lang)); });
$('bTut').onclick = () => { S.tut = 0; save(); toast(tr('Il tutorial ripartirà al prossimo lancio','The tutorial will start on your next cast')); };
$('bStats').onclick = () => {
  const st = S.stats, r = Math.max(1, st.runs);
  const data = {v:VERSION, lang:S.lang, giorni:Object.keys(st.days).length, lanci:st.runs, profMedia:Math.round(st.depth/r), profMax:st.maxD, moneteMedie:Math.round(st.earn/r),
    pesciMedi:+(st.fish/r).toFixed(1), urtiOstacoli:Math.round(st.obst/r*100)+'%', boss:`${st.bossWin}/${st.bossTry}`, livelli:S.lv, maestro:S.mx, stelleBoss:S.bStar, record:S.bestW, monete:S.coins, pass:S.pass, mondo:S.world};
  copyText('Costa il Pescatore – statistiche\n'+JSON.stringify(data), tr('Statistiche copiate: incollale nel messaggio a Costa','Stats copied: paste them in your message'));
};
$('bReset').onclick = () => {
  if (!resetArm){ resetArm = 1; $('bReset').classList.add('sure'); $('bReset').textContent = tr('Sicuro?','Sure?'); $('resetTxt').textContent = tr('Tocca di nuovo per cancellare tutto','Tap again to erase everything'); return; }
  const keep = {mus:S.mus, sfx:S.sfx, voiceOn:S.voiceOn, vibOn:S.vibOn, pass:S.pass, perle:S.perle, lang:S.lang};
  S = Object.assign(freshSave(), keep); save(); resetArm = 0; openSettings(); $('resetTxt').textContent = tr('Fatto: si riparte da zero (Pass e perle restano)','Done: starting from scratch (Pass and pearls stay)');
};
addEventListener('pointerdown', () => ac(), {passive:true});
/* ---- Indietro e menu da ogni schermata (stessi comandi per i pulsanti e per il tasto Indietro di Android) ---- */
// prima del lancio: indietro e menu; ad amo in acqua: solo pausa, così un tocco per sbaglio non fa perdere il pescato
function hudNav(cast){ $('hBack').hidden = $('hMenu').hidden = !cast; $('hPause').hidden = cast; $('bZav').hidden = !cast || run.tut; if (cast) zavLabel(); }
/* ---- Zavorra: si sceglie prima del lancio; senza scorte il tasto la compra. Si consuma solo quando l'amo parte ---- */
function zavLabel(){
  const b = $('bZav'), c = zavCost(); b.classList.toggle('on', run.zav); b.disabled = !S.zav && S.coins < c; b.setAttribute('aria-pressed', run.zav);
  $('zavT').textContent = nm(ZAVORRA) + (S.zav ? ' ×'+S.zav : '');
  $('zavD').textContent = run.zav ? tr(`Attiva: protetto fino a ${diveM()} m`,`On: protected down to ${diveM()} m`) : tr(`Scendi protetto fino a ${diveM()} m`,`Sink safely to ${diveM()} m`);
  $('zavB').innerHTML = run.zav ? '✓' : S.zav ? tr('Usa','Use') : `<i class="coin"></i>${fmt(c)}`;
}
$('bZav').onclick = () => {
  if (state!=='cast' || current) return;
  if (!S.zav && !buyZav()) return;
  run.zav = !run.zav; buzz(15); save(); updateHud(); zavLabel();
};
function toMenu(){
  const fromResult = state==='result';
  if (state==='cast' && run.escaOro){ S.escaOro = 1; save(); } // lancio non fatto: l'esca d'oro torna disponibile
  if (state!=='menu' && !fromResult){ reel(false); ramp(AMB, 0, .5); clearCombo(); clearSay(); hideHint(); caught = []; flying = []; parts = []; floaters = []; pointer.down = false; $('hud').hidden = true; camY = camSurf(); }
  state = 'menu'; cheer = 0; resetArm = 0; refreshMenu(); show('menu');
  if (fromResult) maybeDaily();
}
function pauseRun(){ reel(false); pointer.down = false; $('hud').hidden = true; applyLang(); show('pause'); }
function resumeRun(){ $('hud').hidden = false; show(null); if (state==='up') reel(true); if (run.endWait){ run.endWait = 0; endRun(); } }
const BACK_BTN = {shop:'bShopBack', album:'bAlbumBack', settings:'bSetBack', missions:'bMisBack', ranks:'bRanksBack', daily:'bDaily', result:'bMenu', pause:'bResume'};
// nome e notifiche: si torna alla schermata di prima, senza far partire quello che veniva dopo
function dropAsk(){
  if (current==='nameP'){ nameNext = null; closeName(false); return true; }
  if (current==='notifP'){ notifNext = null; closeNotif(false); return true; }
  return false;
}
function goBack(){ // false = siamo già nel menu
  if (current==='menu') return false;
  if (dropAsk()) return true;
  if (!current){ if (state==='cast') toMenu(); else if (state!=='result') pauseRun(); return true; }
  $(BACK_BTN[current]).click(); return true;
}
function goMenu(){
  if (current==='daily' || current==='result'){ $(BACK_BTN[current]).click(); return; } // il premio si ritira, il nome si chiede una volta
  dropAsk(); toMenu();
}
$('navBack').onclick = $('hBack').onclick = goBack; $('hPause').onclick = pauseRun;
$('navMenu').onclick = $('hMenu').onclick = goMenu;
$('bResume').onclick = resumeRun; $('bQuit').onclick = toMenu;
function maybeDaily(){ if (current!=='menu') return; // mai sopra un lancio già partito
  if (dailyAvailable() && S.runs > 0){ renderDaily(); show('daily'); } }

/* ====================== SALVATAGGIO NEL CLOUD E CODICE ====================== */
const progress = x => (x.runs||0)*10 + (x.total||0) + Object.keys(x.dex||{}).length*50;
let cloudT = 0;
function cloudSave(force){
  if (!window.CostaGames || !safe(()=>window.CostaGames.cloudReady())) return;
  if (!force && Date.now() - cloudT < 45000) return; cloudT = Date.now();
  safe(()=>window.CostaGames.saveCloud(JSON.stringify(S)));
}
window.onCostaCloud = json => { // all'avvio: se nel cloud c'è una partita più avanti, la riprende
  try { const C = typeof json === 'string' ? JSON.parse(json) : json; if (!C || progress(C) <= progress(S)) { cloudSave(true); return; }
    const keep = {mus:S.mus, sfx:S.sfx, voiceOn:S.voiceOn, vibOn:S.vibOn, lang:S.lang};
    // perle, costumi, scie e acquisti comprati su questo telefono non si perdono: si uniscono a quelli del cloud
    const L = S, uni = (a, b) => [...new Set([...(a||[]), ...(b||[])])];
    S = Object.assign(freshSave(), C, keep); S.pass = !!(L.pass || C.pass);
    S.perle = Math.max(+L.perle||0, +C.perle||0); S.cos = uni(C.cos, L.cos); S.trails = uni(C.trails, L.trails); S.tok = uni(C.tok, L.tok).slice(-40);
    S.friends = Object.assign({}, L.friends, C.friends);
    save(); refreshMenu(); toast(tr('Partita ripresa dal cloud','Game restored from the cloud'));
  } catch(e){}
};
const b64e = t => btoa(unescape(encodeURIComponent(t))), b64d = t => decodeURIComponent(escape(atob(t)));
// Codice di salvataggio firmato (COSTA2): se qualcuno lo modifica a mano non viene accettato.
// Il Pass non viaggia mai nel codice: arriva solo da Google Play (si ripristina da solo nell'app).
const sigOf = t => { let h1 = 0xdeadbeef ^ 77, h2 = 0x41c6ce57 ^ 77; const k = 'c0sta·edt·sukaediscion·'+t;
  for (let i=0;i<k.length;i++){ const c = k.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1>>>16), 2246822507) ^ Math.imul(h2 ^ (h2>>>13), 3266489909);
  h2 = Math.imul(h2 ^ (h2>>>16), 2246822507) ^ Math.imul(h1 ^ (h1>>>13), 3266489909);
  return (h2>>>0).toString(36) + (h1>>>0).toString(36); };
$('bExport').onclick = () => { const {pass, tok, ...data} = S; const p = b64e(JSON.stringify(data));
  copyText('COSTA2:'+p+'.'+sigOf(p), tr('Codice copiato: tienilo da parte (WhatsApp, note…)','Code copied: keep it somewhere safe')); };
$('bImport').onclick = () => { $('impBox').hidden = !$('impBox').hidden; };
$('bImportGo').onclick = () => {
  const v = $('impTxt').value.replace(/\s+/g,'');
  try { let C;
    const m2 = v.match(/^COSTA2:([A-Za-z0-9+/=]+)\.([a-z0-9]+)$/);
    if (m2){ if (sigOf(m2[1]) !== m2[2]) throw 0; C = JSON.parse(b64d(m2[1])); }
    else { // vecchi codici COSTA1 (tester): accettati, ma le perle si fermano a 150
      C = JSON.parse(b64d(v.replace(/^COSTA1:/,''))); C.perle = Math.min(150, Math.max(0, +C.perle||0)); }
    if (typeof C.coins !== 'number') throw 0;
    const keep = {mus:S.mus, sfx:S.sfx, voiceOn:S.voiceOn, vibOn:S.vibOn, lang:S.lang, pass:S.pass, tok:S.tok};
    S = Object.assign(freshSave(), C, keep); save(); $('impBox').hidden = true; $('impTxt').value = ''; refreshMenu(); openSettings(); toast(tr('Partita caricata!','Game loaded!')); cloudSave(true);
    if (window.CostaBilling) safe(()=>window.CostaBilling.restore());
  } catch(e){ toast(tr('Codice non valido','Invalid code')); }
};

/* ====================== NOTIFICHE (app Android) ====================== */
function scheduleNotifs(){
  if (!window.CostaApp || !window.CostaApp.schedule) return;
  const now = new Date(), at = (d, h, m) => { const x = new Date(d); x.setHours(h, m, 0, 0); return x; };
  let daily = at(now, 18, 30); if (daily <= now || !dailyAvailable()) daily.setDate(daily.getDate()+1);
  let sat = at(now, 10, 30); sat.setDate(sat.getDate() + ((6 - sat.getDay() + 7) % 7)); if (sat <= now) sat.setDate(sat.getDate()+7);
  const list = [
    {id:1, at:daily.getTime(), title:tr('Il premio del giorno ti aspetta','Your daily reward is waiting'), text:tr('Costa ha preparato le esche. Vieni a ritirarlo!','Costa got the bait ready. Come and claim it!')},
    {id:2, at:sat.getTime(), title:tr('Torneo del weekend!','Weekend tournament!'), text:tr('Scendi più giù che puoi: premi fino a domenica sera.','Go as deep as you can: rewards until Sunday night.')},
  ];
  safe(()=>window.CostaApp.schedule(JSON.stringify(list)));
}

/* ====================== AVVIO ====================== */
resize(); ensureMissions(); refreshMenu(); show('menu');
loadAll().then(() => {
  buildSprites(); $('loading').classList.add('done'); requestAnimationFrame(frame);
  const away = S.lastPlay ? dayDiff(S.lastPlay, today()) : 0;
  if (!S.runs) setTimeout(()=>say(LINES.greet[0], 3000), 600);
  else if (away >= 2) setTimeout(()=>say(LINES.back[0], 3000), 600);
  else setTimeout(maybeEventLine, 700);
  setTimeout(maybeDaily, 900);
  scheduleNotifs(); safe(()=>window.CostaGames && window.CostaGames.loadCloud());
});
if ('serviceWorker' in navigator && location.protocol==='https:' && !window.CostaBilling){
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(()=>{});
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded && (state==='menu'||state==='result')){ reloaded = true; location.reload(); } });
}
// app Android: tasto Indietro e pausa
window.__costaBack = goBack;
window.__costaPause = () => { if (!current && state!=='cast' && state!=='result') pauseRun(); // chiamata o cambio app durante il lancio
  try { AC && AC.suspend(); } catch(e){} cloudSave(true); scheduleNotifs(); };
window.__costaResume = () => { try { AC && AC.resume(); } catch(e){} };
// nel browser: musica e suoni si fermano quando cambi scheda o spegni lo schermo (nell'app lo fa già Android)
if (!window.CostaApp) document.addEventListener('visibilitychange', () => { if (document.hidden) window.__costaPause(); else window.__costaResume(); });
// strumenti di prova solo in locale o con ?debug: nel gioco pubblicato nessuno può toccare il salvataggio dalla console
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]debug\b/.test(location.search)) window.__costa = {VERSION, get state(){return state;}, get S(){return S;}, start:startCast, cast:doCast, get run(){return run;}, get hook(){return hook;}, get boss(){return boss;}, get items(){return items;}, xfish:XFISH, get obst(){return obst;}, get fishes(){return fishes;}, get powers(){return powers;}, get cam(){return camY;}, set cam(v){camY=v;}};
})();
