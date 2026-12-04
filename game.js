/* Costa il Pescatore — Mondo 1: Lago alpino (prototipo) */
(() => {
'use strict';
const VERSION = '0.2.2';

/* ---------- dati ---------- */
const FISH = [
  // id, nome, valore, profondità min/max (m), larghezza in gioco, velocità, peso spawn
  {id:'triotto',  n:'Triotto',        v:6,    a:8,   b:110, w:52, sp:38, r:10},
  {id:'trota',    n:'Trota fario',    v:10,   a:10,  b:140, w:66, sp:45, r:10},
  {id:'persico',  n:'Persico',        v:14,   a:15,  b:170, w:58, sp:40, r:9},
  {id:'cavedano', n:'Cavedano',       v:20,   a:35,  b:220, w:68, sp:42, r:8},
  {id:'tinca',    n:'Tinca',          v:30,   a:70,  b:280, w:66, sp:28, r:7},
  {id:'temolo',   n:'Temolo',         v:42,   a:100, b:330, w:64, sp:50, r:6},
  {id:'iridea',   n:'Trota iridea',   v:58,   a:140, b:400, w:70, sp:52, r:6},
  {id:'salmerino',n:'Salmerino',      v:85,   a:200, b:500, w:72, sp:55, r:5},
  {id:'carpa',    n:'Carpa',          v:120,  a:250, b:600, w:92, sp:26, r:4},
  {id:'luccio',   n:'Luccio',         v:170,  a:320, b:700, w:118,sp:70, r:3},
  {id:'siluro',   n:'Siluro',         v:280,  a:420, b:800, w:140,sp:22, r:2},
  {id:'trota_oro',n:'Trota d\'oro',   v:1200, a:480, b:820, w:80, sp:85, r:.35},
];
const ITEMS = [
  {id:'lattina', vo:15,  n:'Lattina',              v:25,  a:5,   b:250, w:30, say:'Una lattina! Qualcuno dell\'EDT è passato di qui…'},
  {id:'scarpone', vo:16, n:'Scarpone',             v:35,  a:40,  b:400, w:42, say:'Uno scarpone. L\'altro chi ce l\'ha?'},
  {id:'forchetta', vo:17,n:'Forchetta della Fest', v:45,  a:60,  b:350, w:26, say:'La forchetta della Fest! Sapevo che era finita qui.'},
  {id:'bottiglia', vo:18,n:'Messaggio in bottiglia',v:90, a:150, b:600, w:24, say:'C\'è scritto: "Tranquilli, è un giro easy".'},
  {id:'casco', vo:19,    n:'Casco di Mirco',       v:140, a:120, b:550, w:44, say:'Il casco di Mirco! Ecco perché girava senza.'},
  {id:'orologio', vo:20, n:'Orologio da tasca',    v:260, a:300, b:820, w:34, say:'Un orologio! Segna l\'ora dell\'aperitivo.'},
  {id:'anello', vo:21,   n:'Anello d\'oro',        v:320, a:280, b:820, w:30, say:'Un anello d\'oro… non dite niente a casa.'},
  {id:'forziere', vo:22, n:'Forziere',             v:650, a:420, b:820, w:52, say:'UN FORZIERE! Stasera offro io. Forse.'},
];
const UPG = [
  {id:'lenza', val:l=>`${UPV.lenza[l]} m`, ic:'🧵', n:'Lenza',     d:l=>`Arrivi a <strong>${UPV.lenza[l]} m</strong>`,
   cost:[0,90,250,550,1100,2000,3500,5800,9000]},
  {id:'amo', val:l=>`${UPV.amo[l]} pesci`, ic:'🪝', n:'Amo',       d:l=>`Tiene <strong>${UPV.amo[l]} pesci</strong>`,
   cost:[0,120,350,800,1600,3200,6000]},
  {id:'mulinello', val:l=>`${UPV.mulinello[l]} m/s`, ic:'⚙️', n:'Mulinello', d:l=>`Scendi a <strong>${UPV.mulinello[l]} m/s</strong>`,
   cost:[0,80,260,650,1400,2800]},
  {id:'esca', val:l=>`×${UPV.esca[l].toFixed(2)}`, ic:'🪱', n:'Esca',      d:l=>`Più pesci rari, valore <strong>×${UPV.esca[l].toFixed(2)}</strong>`,
   cost:[0,200,600,1400,3000,6000]},
];
const UPV = {
  lenza:[50,90,140,200,280,380,500,650,820],
  amo:[3,4,5,7,9,12,15],
  mulinello:[14,17,21,26,32,40],
  esca:[1,1.15,1.3,1.5,1.75,2.1],
};
const LINES = { // [testo, numero del file voce]
  greet:[['Ciao! Sono Costa. Andiamo a pescare?',0]],
  start:[['Si va giù. Tranquilli, è un giro easy.',1],['Oggi si mangia pesce. Spero.',2],['Lancio perfetto. Come sempre. Quasi.',3]],
  bite:[['Abboccato! Ora si risale!',4],['Eccone uno! Su, su, su!',5],['Preso! Recupero!',6]],
  full:[['Amo pieno! Più di così non ci sta.',7],['Basta, che poi la barca affonda.',8]],
  record:[['Nuovo record! Manco al Giro Easy si va così giù.',9],['Mai stato così in fondo. E ne ho viste…',10]],
  gold:[['LA TROTA D\'ORO! Ditelo all\'EDT!',11]],
  empty:[['Niente? Il lago oggi fa lo sciopero.',12],['Zero pesci. Colpa dell\'esca, ovvio.',13]],
  perfect:[['Lancio PERFETTO!',14]],
  maxline:[['Fine della lenza! Su!',23]],
  fly:[['Tocca i pesci in volo!',24]],
};
const pick = a => a[(Math.random()*a.length)|0];

/* ---------- salvataggio ---------- */
const SAVE_KEY = 'costa_pescatore_v1';
const def = {coins:0,best:0,total:0,lv:{lenza:0,amo:0,mulinello:0,esca:0},dex:{},items:{},runs:0,mus:70,sfx:90,voiceOn:true,vibOn:true};
let S = def;
try { S = Object.assign({}, def, JSON.parse(localStorage.getItem(SAVE_KEY)||'{}')); S.lv = Object.assign({}, def.lv, S.lv); } catch(e) {}
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch(e) {} };

/* ---------- immagini ---------- */
const IMG = {};
const toLoad = ['sfondo_lago','sfondo_fondale','barca','amo',...FISH.map(f=>f.id),...ITEMS.map(i=>i.id)];
function loadAll(){
  let n = 0; const tick = () => { n++; const b = document.getElementById('ldBar'); if (b) b.style.width = Math.round(n/toLoad.length*100)+'%'; };
  return Promise.all(toLoad.map(id => new Promise(res => {
    const im = new Image(); im.onload = () => { IMG[id] = im; tick(); res(); }; im.onerror = () => { tick(); res(); }; im.src = `assets/${id}.webp?v=1`;
  })));
}
// sprite pre-scalati (destra e sinistra) per disegno veloce
const SPR = {};
function prerender(id, w){
  const im = IMG[id]; if (!im) return null;
  const k = Math.min(2.5, DPR*SCALE);
  const cw = Math.ceil(w*k), ch = Math.ceil(w*im.height/im.width*k);
  const mk = flip => { const c = document.createElement('canvas'); c.width=cw; c.height=ch; const x=c.getContext('2d');
    if (flip){ x.translate(cw,0); x.scale(-1,1); } x.drawImage(im,0,0,cw,ch); return c; };
  return SPR[id] = {r:mk(false), l:mk(true), w, h:w*im.height/im.width};
}

/* ---------- canvas ---------- */
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const LW = 390; let LH = 700, DPR = 1, SCALE = 1;
function resize(){
  DPR = Math.min(window.devicePixelRatio||1, 2);
  const w = innerWidth, h = innerHeight;
  cv.width = Math.round(w*DPR); cv.height = Math.round(h*DPR);
  SCALE = w/LW; LH = h/SCALE;
  if (IMG.barca) buildSprites();
}
function buildSprites(){
  FISH.forEach(f=>prerender(f.id,f.w)); ITEMS.forEach(i=>prerender(i.id,i.w)); prerender('barca',BOAT_W); prerender('amo',12);
}
addEventListener('resize', resize);

/* ---------- audio: effetti, musica e voce di Costa (ElevenLabs) ---------- */
let AC = null, MASTER, MUS, AMB, SFXG, musicSrc = null, ambSrc = null, reelSrc = null, voiceSrc = null;
const SND = {};
const SND_FILES = ['splash','reel','bite','jump','pop','treasure','coins','ambient','musica'];
const VOICE_N = 25;
function initAudio(){
  if (AC) return AC;
  try { AC = new (window.AudioContext||window.webkitAudioContext)(); } catch(e){ return null; }
  MASTER = AC.createGain(); MASTER.gain.value = 1; MASTER.connect(AC.destination);
  MUS = AC.createGain(); MUS.gain.value = musBase(); MUS.connect(MASTER);
  AMB = AC.createGain(); AMB.gain.value = 0; AMB.connect(MASTER);
  SFXG = AC.createGain(); SFXG.gain.value = S.sfx/100; SFXG.connect(MASTER);
  const load = (key, url) => fetch(url).then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(buf => { SND[key] = buf; onLoaded(key); }).catch(()=>{});
  SND_FILES.forEach(k => load(k, `assets/audio/${k}.mp3?v=1`));
  for (let i=0;i<VOICE_N;i++) load('v'+i, `assets/voce/${String(i).padStart(2,'0')}.mp3?v=2`);
  return AC;
}
function ac(){ const a = initAudio(); if (a && a.state==='suspended') a.resume(); return a; }
function onLoaded(k){ if (k==='musica') startMusic(); if (k==='ambient') startAmb(); }
function startMusic(){ if (!AC || musicSrc || !SND.musica) return; musicSrc = AC.createBufferSource(); musicSrc.buffer = SND.musica; musicSrc.loop = true; musicSrc.connect(MUS); musicSrc.start(); }
function startAmb(){ if (!AC || ambSrc || !SND.ambient) return; ambSrc = AC.createBufferSource(); ambSrc.buffer = SND.ambient; ambSrc.loop = true; ambSrc.connect(AMB); ambSrc.start(); }
function play(k, vol=1, rate=1){
  if (!AC || !SND[k]) return null; const src = AC.createBufferSource(), g = AC.createGain();
  src.buffer = SND[k]; src.playbackRate.value = rate; g.gain.value = vol; src.connect(g).connect(SFXG); src.start(); return src;
}
function ramp(g, v, t=.4){ if (!g) return; const n = AC.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(v, n, t/3); }
function reel(on){
  if (!AC) return;
  if (on && !reelSrc && SND.reel){ reelSrc = AC.createBufferSource(); reelSrc.buffer = SND.reel; reelSrc.loop = true; const g = AC.createGain(); g.gain.value = .35; reelSrc.connect(g).connect(SFXG); reelSrc.start(); }
  if (!on && reelSrc){ try { reelSrc.stop(); } catch(e){} reelSrc = null; }
}
const musBase = () => .45*S.mus/100;
let voicePrio = 0;
function voicePlaying(){ return !!voiceSrc; }
function voice(i, prio=1){
  if (!S.voiceOn || !AC || !SND['v'+i]) return 0;
  if (voiceSrc) return -1;                                  // mai interrompere Costa mentre parla
  const src = AC.createBufferSource(); src.buffer = SND['v'+i]; const g = AC.createGain(); g.gain.value = 1.2;
  src.connect(g).connect(MASTER); src.start(); voiceSrc = src; voicePrio = prio;
  ramp(MUS, musBase()*.25, .2); ramp(SFXG, S.sfx/100*.5, .15);
  src.onended = () => { if (voiceSrc===src){ voiceSrc = null; voicePrio = 0; ramp(MUS, musBase(), .8); ramp(SFXG, S.sfx/100, .4); setTimeout(flushSay, 250); } };
  return SND['v'+i].duration;
}
function applyVolumes(){ if (!AC) return; MUS.gain.value = musBase(); SFXG.gain.value = S.sfx/100; }
// effetto di riserva se un file non c'è
function tone(f, d=.12, type='sine', vol=.18, slide=0){
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.type = type; o.frequency.setValueAtTime(f,t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide), t+d);
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(g).connect(SFXG); o.start(t); o.stop(t+d+.02);
}
const SFX = {
  splash:()=>{ play('splash',.9); },
  bite:()=>{ play('bite',1); },
  catch:(n)=>{ play('bite',.7,1+n*.06) || tone(440+n*60,.09,'triangle',.16,200); },
  jump:()=>{ play('jump',.8); },
  pop:(n)=>{ play('pop',.9,1+Math.min(n,12)*.04) || tone(700,.07,'square',.1,-300); },
  coin:()=>{ play('coins',.8); },
  treasure:()=>{ play('treasure',.9); },
  buy:()=>{ play('coins',.6,1.2) || tone(600,.08,'triangle',.15,400); },
};
const buzz = ms => { if (!S.vibOn) return; try { navigator.vibrate && navigator.vibrate(ms); } catch(e){} };

/* ---------- UI ---------- */
const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('it-IT');
let sayT = 0;
let sayUntil = 0, pending = null;
// Costa non viene mai interrotto: le battute normali durante una frase si saltano,
// quelle importanti (prio >= 2) aspettano in coda e partono appena finisce.
function say(t, ms=2400, vo, prio=1){
  if (Array.isArray(t)){ vo = t[1]; t = t[0]; }
  const busy = voicePlaying() || performance.now() < sayUntil;
  if (busy){ if (prio >= 2 && (!pending || prio >= pending.prio)) pending = {t, ms, vo, prio}; return false; }
  let dur = 0;
  if (vo!=null){ dur = voice(vo, prio); if (dur === -1){ if (prio >= 2) pending = {t, ms, vo, prio}; return false; } }
  ms = Math.max(ms, dur*1000 + 400);
  sayUntil = performance.now() + ms;
  $('sayTxt').textContent = t; $('say').classList.add('on'); clearTimeout(sayT);
  sayT = setTimeout(()=>{ $('say').classList.remove('on'); setTimeout(flushSay, 200); }, ms);
  return true;
}
function flushSay(){ if (!pending || voicePlaying() || performance.now() < sayUntil) return; const p = pending; pending = null; say(p.t, p.ms, p.vo, p.prio); }
let hintT = 0;
function hint(t, ms=1800){ $('hint').textContent = t; $('hint').classList.add('on'); clearTimeout(hintT); if (ms) hintT = setTimeout(()=>$('hint').classList.remove('on'), ms); }
function hideHint(){ $('hint').classList.remove('on'); }
function show(id){
  ['menu','result','shop','album','settings'].forEach(p=>$(p).hidden = p!==id);
  document.body.classList.toggle('inmenu', id==='menu');
  if (id==='menu') requestAnimationFrame(()=>document.body.style.setProperty('--cardH', document.querySelector('.menuCard').offsetHeight+'px'));
}
let shopReturn = 'menu';

function refreshMenu(){
  $('mCoins').textContent = fmt(S.coins); $('mBest').textContent = S.best+' m';
  $('mDex').textContent = Object.keys(S.dex).length+'/'+FISH.length;
  $('shopDot').hidden = !UPG.some(u => S.lv[u.id] < u.cost.length-1 && S.coins >= u.cost[S.lv[u.id]+1]);
}
const UPG_IMG = {lenza:'ui_lenza', amo:'ui_amo', mulinello:'ui_mulinello', esca:'ui_esca'};
function renderShop(){
  $('sCoins').textContent = fmt(S.coins);
  $('shopList').innerHTML = UPG.map(u => {
    const l = S.lv[u.id], max = l >= u.cost.length-1, c = max ? 0 : u.cost[l+1];
    const pips = u.cost.map((_,i)=>`<i class="${i<=l?'on':''}"></i>`).join('');
    const nx = max ? '' : ` <span class="nx">→ ${u.val(l+1)}</span>`;
    const btn = max ? '<span class="buy max">Al massimo</span>'
      : `<button class="buy" data-u="${u.id}" ${S.coins<c?'disabled':''}>${S.coins<c?'Servono':'Migliora'} <i class="coin"></i>${fmt(c)}</button>`;
    return `<div class="up"><span class="ic"><img src="assets/${UPG_IMG[u.id]}.webp" alt=""></span>
      <span class="n">${u.n}<em>Livello ${l+1}/${u.cost.length}</em></span>
      <span class="d">${u.d(l)}${nx}</span><span class="pips">${pips}</span>${btn}</div>`;
  }).join('');
}
$('shopList').addEventListener('click', e => {
  const b = e.target.closest('.buy'); if (!b || b.disabled || !b.dataset.u) return;
  const u = UPG.find(x=>x.id===b.dataset.u), l = S.lv[u.id], c = u.cost[l+1];
  if (S.coins < c) return; S.coins -= c; S.lv[u.id]++; save(); SFX.buy(); buzz(15); renderShop();
});
function renderAlbum(){
  const nf = Object.keys(S.dex).length, ni = Object.keys(S.items).length;
  $('aCount').textContent = `${nf}/${FISH.length} pesci · ${ni}/${ITEMS.length} tesori`;
  setTimeout(()=>$('aBar').style.width = Math.round((nf+ni)/(FISH.length+ITEMS.length)*100)+'%', 60);
  $('aFish').innerHTML = FISH.map(f => { const k = S.dex[f.id]; return `<div class="${k?'':'no'}"><img src="assets/${f.id}.webp" alt=""><span>${k?f.n:'???'}</span><small>${k?`${k} presi · ${f.v}`:`da ${f.a} m`}</small></div>`; }).join('');
  $('aItems').innerHTML = ITEMS.map(i => { const k = S.items[i.id]; return `<div class="${k?'':'no'}"><img src="assets/${i.id}.webp" alt=""><span>${k?i.n:'???'}</span></div>`; }).join('');
}

/* ---------- stato di gioco ---------- */
const M = 12;                 // unità per metro
const WATER_IMG_Y = 195;
const BOAT_W = 200;      // linea dell'acqua dentro sfondo_lago (unità, larghezza 390)
const BOTTOM_M = 840;
const CAM_SURF = -WATER_IMG_Y + 4;
let state = 'menu', camY = CAM_SURF, t0 = 0, time = 0;
let hook = {x:200,y:0,tx:200,vy:0}, fishes = [], items = [], caught = [], flying = [], parts = [], floaters = [], run = null;

function newRun(){
  const maxD = UPV.lenza[S.lv.lenza];
  run = {maxD, cap:UPV.amo[S.lv.amo], vDown:UPV.mulinello[S.lv.mulinello], luck:UPV.esca[S.lv.esca],
         depth:0, free:12, perfect:false, earn:0, hit:0, list:{}, newDex:[], deepest:0, combo:0, comboT:0, power:0, pdir:1};
  hook = {x:LW*.56, y:0, tx:LW*.56, vy:0};
  caught = []; flying = []; parts = []; floaters = [];
  fishes = []; items = [];
  // genera pesci lungo la colonna d'acqua
  let y = (run.free+6)*M;
  const end = (maxD+25)*M;
  while (y < end){
    const d = y/M;
    const pool = FISH.filter(f=>d>=f.a && d<=f.b);
    if (pool.length){
      let tot = 0; const ws = pool.map(f=>{ const w = f.r * (f.v>100 ? run.luck*run.luck : 1); tot+=w; return w; });
      let r = Math.random()*tot, f = pool[0];
      for (let i=0;i<pool.length;i++){ r-=ws[i]; if (r<=0){ f=pool[i]; break; } }
      const dir = Math.random()<.5?1:-1;
      fishes.push({f, x:20+Math.random()*(LW-40), y, dir, sp:f.sp*(.7+Math.random()*.6), ph:Math.random()*6, caught:false});
    }
    y += Math.max(26, 62 - d*.04) * (.75+Math.random()*.5);
  }
  for (const it of ITEMS){
    const lo = Math.max(it.a, run.free+5), hi = Math.min(it.b, maxD);
    if (hi <= lo) continue;
    const chance = it.v>200 ? .35*run.luck : .6;
    if (Math.random() < chance) items.push({it, x:30+Math.random()*(LW-60), y:(lo+Math.random()*(hi-lo))*M, ph:Math.random()*6, got:false});
  }
}

function startCast(){
  ac(); pending = null; newRun(); state = 'cast'; show(null); $('hud').hidden = false; $('hCapChip').hidden = true;
  camY = CAM_SURF; hideHint(); updateHud();
}
function doCast(){
  const p = run.power; run.perfect = p > .9;
  run.free = 8 + p*22; state = 'down'; hideHint(); SFX.splash(); buzz(20); ramp(AMB, .55, 1.2);
  splash(hook.x, 0, 22);
  hook.y = 0; hook.vy = run.vDown*M*.6;
  if (run.perfect){ say(pick(LINES.perfect)); } else say(pick(LINES.start));
  setTimeout(()=>{ if (state==='down') hint('Trascina il dito per schivare i pesci', 2200); }, 600);
  $('hCapChip').hidden = false; S.runs++;
}
function startUp(why){
  state = 'up'; reel(true); buzz(why==='bite'?35:15);
  if (why==='bite'){ SFX.bite(); say(pick(LINES.bite), 1600); }
  hint('Ora passa sui pesci per prenderli!', 1800);
}
function surface(){
  state = 'fly'; reel(false); ramp(AMB, 0, .5); SFX.splash(); splash(hook.x, 0, 30); hideHint();
  camY = CAM_SURF;
  const n = caught.length;
  caught.forEach((c,i) => {
    flying.push({c, x:hook.x + (Math.random()-.5)*60, y:0, vx:(Math.random()-.5)*150, vy:-(400 + Math.random()*170),
      rot:Math.random()*6, vr:(Math.random()-.5)*7, delay:i*.12, done:false});
  });
  if (n){ SFX.jump(); } else { setTimeout(endRun, 900); }
}
function endRun(){
  if (state==='result') return;
  state = 'result'; $('hud').hidden = true; hideHint();
  const d = Math.round(run.deepest);
  const rec = d > S.best; if (rec) S.best = d;
  if (run.perfect) run.earn = Math.round(run.earn*1.2);
  S.coins += run.earn; S.total += caught.length; save(); if (run.earn) SFX.coin();
  $('rTitle').textContent = (caught.length || run.earn) ? (rec ? 'Nuovo record!' : 'Bel bottino') : 'Niente da fare…';
  $('rKick').textContent = rec ? 'Record precedente superato' : (run.newDex.length ? run.newDex.length+' nuove scoperte' : 'Fine del lancio');
  countUp($('rEarn'), run.earn); $('rDepth').textContent = d+' m'; $('rCount').textContent = caught.length;
  $('rHit').textContent = run.hit+'/'+caught.length;
  $('rList').innerHTML = Object.entries(run.list).map(([id,k]) => {
    const isNew = run.newDex.includes(id);
    return `<span class="it ${isNew?'new':''}"><img src="assets/${id}.webp" alt="">${k}×${isNew?' NUOVO':''}</span>`;
  }).join('') + (run.perfect ? '<span class="it new">Lancio perfetto +20%</span>' : '') || '<span class="muted">Il lago oggi non collabora.</span>';
  show('result');
  if (rec && d>20) say(pick(LINES.record), 2400, null, 2); else if (!caught.length) say(pick(LINES.empty));
}

function countUp(el, v){
  const t0 = performance.now(), D = Math.min(1200, 300 + v*2);
  const step = n => { const k = Math.min(1, (n-t0)/D); el.textContent = '+'+fmt(v*(1-Math.pow(1-k,3))); if (k<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- effetti ---------- */
function splash(x, y, n){
  for (let i=0;i<n;i++) parts.push({x, y, vx:(Math.random()-.5)*220, vy:-Math.random()*320-60, life:.7+Math.random()*.4, t:0, k:'drop', s:2+Math.random()*3});
}
function bubbles(x, y, n){
  for (let i=0;i<n;i++) parts.push({x:x+(Math.random()-.5)*10, y, vx:(Math.random()-.5)*20, vy:-40-Math.random()*60, life:1+Math.random(), t:0, k:'bub', s:1.5+Math.random()*2.5});
}
function burst(x, y, col){
  for (let i=0;i<18;i++){ const a = Math.random()*6.28, s = 80+Math.random()*220;
    parts.push({x, y, vx:Math.cos(a)*s, vy:Math.sin(a)*s, life:.5+Math.random()*.3, t:0, k:'spark', s:2+Math.random()*3, col}); }
}
function floater(x, y, txt, col='#f6c64f'){ floaters.push({x, y, txt, col, t:0}); }

/* ---------- input ---------- */
let pointer = {down:false, x:0, lastX:0};
const toL = e => { const r = cv.getBoundingClientRect(); return {x:(e.clientX-r.left)/SCALE, y:(e.clientY-r.top)/SCALE}; };
cv.addEventListener('pointerdown', e => {
  const p = toL(e); pointer.down = true; pointer.x = pointer.lastX = p.x;
  if (state==='cast'){ doCast(); return; }
  if (state==='fly') tapFly(p.x, p.y + camY);
});
cv.addEventListener('pointermove', e => {
  const p = toL(e);
  if (pointer.down && (state==='down' || state==='up')){
    hook.tx = Math.max(14, Math.min(LW-14, hook.tx + (p.x - pointer.lastX)*1.35));
  }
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
  const val = Math.round(best.c.v * run.luck);
  run.earn += val; burst(best.x, best.y, best.c.gold?'#ffd75e':'#bff3ff');
  floater(best.x, best.y-10, '+'+fmt(val)); SFX.pop(run.hit); buzz(12);
  $('hCoins').textContent = fmt(S.coins + run.earn);
}

/* ---------- logica ---------- */
function update(dt){
  time += dt;
  if (state==='menu' || state==='result'){ camY += (CAM_SURF - camY)*Math.min(1,dt*3); hook.y = 0; }
  if (state==='cast'){
    run.power += run.pdir*dt*1.25; if (run.power>1){ run.power=1; run.pdir=-1; } if (run.power<0){ run.power=0; run.pdir=1; }
  }
  if (state==='down' || state==='up'){
    hook.x += (hook.tx - hook.x)*Math.min(1, dt*14);
    if (state==='down'){
      const target = run.vDown*M; hook.vy += (target - hook.vy)*Math.min(1,dt*2.5);
      hook.y += hook.vy*dt;
      const d = hook.y/M; run.deepest = Math.max(run.deepest, d);
      if (d >= run.maxD){ hook.y = run.maxD*M; startUp('max'); say(LINES.maxline[0], 1600); }
      if (d > run.free){
        for (const f of fishes){ if (!f.caught && hit(f)){ grab(f); startUp('bite'); break; } }
      }
      if (Math.random()<dt*6) bubbles(hook.x, hook.y, 1);
      camY += ((Math.max(CAM_SURF, hook.y - LH*.34)) - camY)*Math.min(1, dt*8);
    } else {
      const v = (run.vDown*1.6 + 6)*M; hook.y -= v*dt;
      if (caught.length < run.cap){
        for (const f of fishes){ if (!f.caught && hit(f)){ grab(f); if (caught.length>=run.cap) break; } }
      }
      for (const it of items){ if (!it.got && Math.abs(it.x-hook.x) < it.it.w*.7+8 && Math.abs(it.y-hook.y) < it.it.w*.7+8) getItem(it); }
      camY += ((Math.max(CAM_SURF, hook.y - LH*.66)) - camY)*Math.min(1, dt*8);
      if (hook.y <= 0){ hook.y = 0; surface(); }
    }
    if (run.comboT > 0){ run.comboT -= dt; if (run.comboT<=0){ run.combo = 0; $('combo').classList.remove('on'); } }
    updateHud();
  }
  // pesci nuotano
  if (fishes) for (const f of fishes){
    if (f.caught) continue;
    if (Math.abs(f.y - camY - LH/2) > LH*1.2) continue;
    f.x += f.dir*f.sp*dt; f.ph += dt*6;
    const hw = f.f.w/2; if (f.x > LW+hw){ f.dir=-1; } else if (f.x < -hw){ f.dir=1; }
    if (Math.random()<dt*.15) f.dir*=-1;
  }
  if (state==='fly'){
    camY += (CAM_SURF - camY)*Math.min(1,dt*4);
    let alive = 0;
    for (const f of flying){
      if (f.delay>0){ f.delay-=dt; alive++; continue; }
      if (f.done) continue;
      f.vy += 900*dt; f.x += f.vx*dt; f.y += f.vy*dt; f.rot += f.vr*dt;
      if (f.x < 20 || f.x > LW-20) f.vx *= -1;
      if (f.y > 10 && f.vy > 0){ f.done = true; f.missed = true; const v = Math.round(f.c.v*run.luck*.3); run.earn += v; floater(f.x, -20, '+'+v, '#9fb4b6'); splash(f.x,0,6); }
      else alive++;
    }
    if (!alive && !run.ended){ run.ended = true; setTimeout(endRun, 700); }
  }
  for (let i=parts.length-1;i>=0;i--){ const p = parts[i]; p.t += dt; if (p.t>p.life){ parts.splice(i,1); continue; }
    if (p.k==='drop'){ p.vy += 900*dt; } else if (p.k==='spark'){ p.vx*=.92; p.vy*=.92; }
    p.x += p.vx*dt; p.y += p.vy*dt; if (p.k==='bub' && p.y < 0) p.t = p.life; }
  for (let i=floaters.length-1;i>=0;i--){ const f = floaters[i]; f.t += dt; f.y -= 40*dt; if (f.t>1.1) floaters.splice(i,1); }
}
function hit(f){
  const s = SPR[f.f.id]; const hw = f.f.w*.42, hh = (s?s.h:f.f.w*.4)*.36 + 4;
  return Math.abs(f.x - hook.x) < hw && Math.abs(f.y - hook.y) < hh;
}
function grab(f){
  f.caught = true; const v = f.f.v;
  caught.push({id:f.f.id, v, w:f.f.w, gold:f.f.id==='trota_oro', ph:Math.random()*6});
  run.list[f.f.id] = (run.list[f.f.id]||0)+1;
  if (!S.dex[f.f.id]){ run.newDex.push(f.f.id); floater(hook.x, hook.y-30, 'NUOVO: '+f.f.n, '#4fc4c0'); }
  S.dex[f.f.id] = (S.dex[f.f.id]||0)+1;
  run.combo++; run.comboT = 1.1;
  if (run.combo >= 3){ $('combo').textContent = 'COMBO ×'+run.combo; $('combo').classList.add('on'); }
  SFX.catch(Math.min(run.combo,10)); bubbles(hook.x, hook.y, 6); buzz(18);
  if (f.f.id==='trota_oro') say(LINES.gold[0], 3000, null, 3);
  if (caught.length >= run.cap && state==='up'){ say(pick(LINES.full), 1800); }
}
function getItem(it){
  it.got = true; const v = Math.round(it.it.v*run.luck); run.earn += v;
  run.list[it.it.id] = (run.list[it.it.id]||0)+1; if (!S.items[it.it.id]) run.newDex.push(it.it.id);
  S.items[it.it.id] = (S.items[it.it.id]||0)+1;
  floater(it.x, it.y-20, '+'+fmt(v)); SFX.treasure(); buzz(25); say(it.it.say, 2800, it.it.vo, 2);
}
function updateHud(){
  const d = Math.max(0, Math.round(hook.y/M));
  $('hDepth').textContent = d+' m';
  $('hCap').textContent = caught.length+'/'+run.cap;
  $('hCapChip').classList.toggle('full', caught.length>=run.cap);
  $('hCoins').textContent = fmt(S.coins + run.earn);
}

/* ---------- disegno ---------- */
const STOPS = [[0,[34,110,118]],[27,[16,49,61]],[120,[10,38,54]],[300,[6,24,38]],[550,[4,14,24]],[BOTTOM_M,[8,22,26]]];
let WG = null;
function waterCol(m){
  for (let i=1;i<STOPS.length;i++){ const [b,cb] = STOPS[i], [a,ca] = STOPS[i-1];
    if (m <= b){ const t = (m-a)/(b-a); return `rgb(${ca.map((v,k)=>Math.round(v+(cb[k]-v)*Math.max(0,t))).join(',')})`; } }
  return 'rgb(8,22,26)';
}
function draw(){
  ctx.setTransform(DPR*SCALE,0,0,DPR*SCALE,0,0);
  const top = camY, bot = camY + LH;
  // acqua (gradiente di profondità)
  ctx.save(); ctx.translate(0,-camY);
  if (!WG){ WG = ctx.createLinearGradient(0,0,0,BOTTOM_M*M); for (const [m,c] of STOPS) WG.addColorStop(m/BOTTOM_M, `rgb(${c.join(',')})`); }
  ctx.fillStyle = WG; ctx.fillRect(0, Math.max(0,top), LW, bot-Math.max(0,top)+2);
  // superficie: cielo + montagne + inizio acqua
  if (IMG.sfondo_lago && top < 330){
    const ih = LW*IMG.sfondo_lago.height/IMG.sfondo_lago.width;
    const y0 = -WATER_IMG_Y;
    ctx.drawImage(IMG.sfondo_lago, 0, y0, LW, ih);
    if (top < y0){ // cielo sopra l'immagine (schermi molto alti)
      const sg = ctx.createLinearGradient(0, top, 0, y0+2); sg.addColorStop(0,'#c9b8a8'); sg.addColorStop(1,'#e3cfbe');
      ctx.fillStyle = sg; ctx.fillRect(0, top, LW, y0-top+2);
    }
    const fg = ctx.createLinearGradient(0, y0+ih-170, 0, y0+ih); fg.addColorStop(0,'rgba(16,49,61,0)'); fg.addColorStop(1,'rgba(16,49,61,1)');
    ctx.fillStyle = fg; ctx.fillRect(0, y0+ih-170, LW, 172);
  }
  // raggi di luce
  if (top < 260*M){
    ctx.save(); ctx.globalCompositeOperation='lighter';
    for (let i=0;i<5;i++){
      const x = ((i*97 + time*6*(i%2?1:-1)) % (LW+120)) - 60;
      const a = .05*Math.max(0, 1 - Math.max(0,top)/(250*M));
      const lg = ctx.createLinearGradient(0,0,0,Math.min(bot,260*M));
      lg.addColorStop(0,`rgba(190,255,240,${a})`); lg.addColorStop(1,'rgba(190,255,240,0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x+26,0); ctx.lineTo(x+90,260*M); ctx.lineTo(x+20,260*M); ctx.fill();
    }
    ctx.restore();
  }
  // fondale
  if (IMG.sfondo_fondale && bot > (BOTTOM_M*M - 600)){
    const ih = LW*IMG.sfondo_fondale.height/IMG.sfondo_fondale.width, y0 = BOTTOM_M*M - ih + 60;
    ctx.drawImage(IMG.sfondo_fondale, 0, y0, LW, ih);
    const fg = ctx.createLinearGradient(0,y0,0,y0+ih*.45); fg.addColorStop(0,'rgba(5,16,26,1)'); fg.addColorStop(1,'rgba(5,16,26,0)');
    ctx.fillStyle = fg; ctx.fillRect(0,y0,LW,ih*.45);
  }
  // pulviscolo
  ctx.fillStyle = 'rgba(220,255,250,.18)';
  const s0 = Math.floor(Math.max(0,top)/90);
  for (let s=s0; s*90 < bot; s++){ for (let k=0;k<3;k++){ const h = Math.sin(s*12.9898+k*78.233)*43758.5453, fr = h-Math.floor(h);
    const x = (fr*LW + Math.sin(time*.4+s+k)*8 + LW)%LW, y = s*90 + k*30 + (fr*20); ctx.fillRect(x,y,1.6,1.6); } }
  // linea di profondità massima
  if (run && (state==='down'||state==='up')){
    const my = run.maxD*M; if (my > top && my < bot){ ctx.strokeStyle='rgba(255,138,42,.5)'; ctx.setLineDash([8,8]); ctx.beginPath(); ctx.moveTo(0,my); ctx.lineTo(LW,my); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle='rgba(255,138,42,.8)'; ctx.font='700 13px Barlow,sans-serif'; ctx.fillText('fine lenza '+run.maxD+' m', 10, my-6); }
  }
  // tesori
  if (items) for (const it of items){ if (it.got || it.y < top-60 || it.y > bot+60) continue; const s = SPR[it.it.id]; if (!s) continue;
    const bob = Math.sin(time*2+it.ph)*3;
    ctx.save(); ctx.globalAlpha = .95; ctx.shadowColor='rgba(255,220,120,.6)'; ctx.shadowBlur = 12;
    ctx.drawImage(s.r, it.x - s.w/2, it.y - s.h/2 + bob, s.w, s.h); ctx.restore(); }
  // pesci
  if (fishes) for (const f of fishes){ if (f.caught || f.y < top-60 || f.y > bot+60) continue; const s = SPR[f.f.id]; if (!s) continue;
    const wig = Math.sin(f.ph)*.04;
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(wig);
    if (f.f.id==='trota_oro'){ ctx.shadowColor='rgba(255,215,90,.9)'; ctx.shadowBlur = 18; }
    ctx.drawImage(f.dir>0?s.r:s.l, -s.w/2, -s.h/2, s.w, s.h); ctx.restore(); }
  // barca + lenza
  const bs = SPR.barca, bx = LW*.30, by = 4;
  const bh = bs ? bs.h : 80, tipX = bx + BOAT_W*.419, tipY = by - bh*.774;
  if (bs && top < 120){
    const rock = Math.sin(time*1.6)*.025;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(rock); ctx.drawImage(bs.r, -bs.w/2, -bs.h*.78, bs.w, bs.h); ctx.restore();
  }
  if (run && state!=='menu' && state!=='result'){
    const hy = state==='cast' ? -30 + Math.sin(time*3)*4 : hook.y, hx = state==='cast' ? tipX+6 : hook.x;
    ctx.strokeStyle='rgba(255,255,255,.75)'; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(tipX, tipY);
    const hk = SPR.amo ? SPR.amo.h*.38 : 0;
    ctx.quadraticCurveTo((tipX+hx)/2, Math.min(tipY,hy)+ (state==='cast'?30:10), hx, hy-hk); ctx.stroke();
    if (state==='down'||state==='up'||state==='cast'){
      // pesci appesi
      caught.forEach((c,i) => { const s = SPR[c.id]; if (!s) return; const a = Math.sin(time*5+c.ph)*.35 + (i%2?.4:-.4);
        ctx.save(); ctx.translate(hx, hy+(SPR.amo?SPR.amo.h*.6:6)); ctx.rotate(Math.PI/2 + a); ctx.drawImage(s.r, 0, -s.h/2, s.w*.85, s.h*.85); ctx.restore(); });
      drawHook(hx, hy);
    }
  }
  // pesci in volo
  for (const f of flying){ if (f.done || f.delay>0) continue; const s = SPR[f.c.id]; if (!s) continue;
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
    if (f.c.gold){ ctx.shadowColor='rgba(255,215,90,.9)'; ctx.shadowBlur=18; }
    ctx.drawImage(s.r, -s.w/2, -s.h/2, s.w, s.h); ctx.restore(); }
  // particelle
  for (const p of parts){ const a = 1 - p.t/p.life;
    if (p.k==='bub'){ ctx.strokeStyle=`rgba(220,255,255,${.5*a})`; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,6.28); ctx.stroke(); }
    else { ctx.fillStyle = p.k==='spark' ? (p.col||'#fff') : `rgba(225,250,255,${a})`; ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,6.28); ctx.fill(); ctx.globalAlpha=1; } }
  // numeri
  ctx.textAlign='center'; ctx.font='800 22px "Barlow Condensed",sans-serif';
  for (const f of floaters){ const a = Math.min(1, 2.2 - f.t*2); ctx.globalAlpha = Math.max(0,a);
    ctx.lineWidth=4; ctx.strokeStyle='rgba(0,0,0,.6)'; ctx.strokeText(f.txt, f.x, f.y); ctx.fillStyle=f.col; ctx.fillText(f.txt, f.x, f.y); }
  ctx.globalAlpha=1; ctx.textAlign='left';
  ctx.restore();
  // barra di potenza (pannello unico, testi senza sovrapposizioni)
  if (state==='cast'){
    const w = 270, x = (LW-w)/2, y = LH*.74, bh = 20;
    ctx.fillStyle='rgba(6,26,36,.88)'; rr(x-14, y-46, w+28, 92, 16); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.15)'; ctx.lineWidth=1; rr(x-14, y-46, w+28, 92, 16); ctx.stroke();
    ctx.fillStyle='#f4efe4'; ctx.font='800 21px "Barlow Condensed",sans-serif'; ctx.textAlign='center';
    ctx.fillText('TOCCA PER LANCIARE', LW/2, y-20);
    ctx.fillStyle='rgba(255,255,255,.1)'; rr(x, y, w, bh, 8); ctx.fill();
    const pg = ctx.createLinearGradient(x,0,x+w,0); pg.addColorStop(0,'#4fc4c0'); pg.addColorStop(.8,'#ff8a2a'); pg.addColorStop(1,'#f6c64f');
    ctx.fillStyle=pg; rr(x, y, w*run.power, bh, 8); ctx.fill();
    ctx.fillStyle='rgba(246,198,79,.25)'; ctx.fillRect(x+w*.9, y, w*.1, bh);
    ctx.strokeStyle='#f6c64f'; ctx.lineWidth=2; ctx.strokeRect(x+w*.9, y-2, w*.1, bh+4);
    ctx.fillStyle='#9fb4b6'; ctx.font='700 12px Barlow,sans-serif'; ctx.textAlign='left'; ctx.fillText('Corto', x, y+bh+17);
    ctx.textAlign='right'; ctx.fillStyle='#f6c64f'; ctx.fillText('PERFETTO', x+w, y+bh+17); ctx.textAlign='left';
  }
}
function drawHook(x, y){
  const s = SPR.amo;
  if (s){ ctx.drawImage(s.r, x - s.w/2, y - s.h*.38, s.w, s.h); return; }
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle='#ff8a2a'; ctx.beginPath(); ctx.ellipse(0,-10,5,8,0,0,6.28); ctx.fill();
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.ellipse(0,-14,5,3.5,0,0,6.28); ctx.fill();
  ctx.strokeStyle='#d7dde0'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(0,-2); ctx.lineTo(0,8); ctx.arc(-4,8,4,0,Math.PI); ctx.stroke();
  ctx.restore();
}
function rr(x,y,w,h,r){ ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x,y,Math.max(0,w),h,r) : ctx.rect(x,y,w,h); }

/* ---------- loop ---------- */
let last = performance.now();
function frame(now){
  const dt = Math.min(.05, (now-last)/1000); last = now;
  update(dt); draw(); requestAnimationFrame(frame);
}

/* ---------- pulsanti ---------- */
$('bPlay').onclick = startCast; $('bAgain').onclick = startCast;
$('bShop').onclick = () => { shopReturn='menu'; renderShop(); show('shop'); };
$('bShop2').onclick = () => { shopReturn='result'; renderShop(); show('shop'); };
$('bShopBack').onclick = () => { if (shopReturn==='menu') refreshMenu(); show(shopReturn); };
$('bAlbum').onclick = () => { renderAlbum(); show('album'); };
$('bAlbumBack').onclick = () => { refreshMenu(); show('menu'); };
$('bMenu').onclick = () => { state='menu'; refreshMenu(); show('menu'); };
$('bSet').onclick = () => { openSettings(); show('settings'); };
$('bSetBack').onclick = () => { resetArm = 0; refreshMenu(); show('menu'); };
let resetArm = 0;
function openSettings(){
  $('sMus').value = S.mus; $('sSfx').value = S.sfx; $('sVoice').checked = S.voiceOn; $('sVib').checked = S.vibOn;
  $('bReset').classList.remove('sure'); $('bReset').textContent = 'Azzera'; $('resetTxt').textContent = 'Monete, attrezzatura e album';
  $('ver').textContent = 'Costa il Pescatore · versione '+VERSION;
}
$('sMus').oninput = e => { S.mus = +e.target.value; applyVolumes(); save(); };
$('sSfx').oninput = e => { S.sfx = +e.target.value; applyVolumes(); save(); };
$('sSfx').onchange = () => SFX.coin();
$('sVoice').onchange = e => { S.voiceOn = e.target.checked; save(); if (S.voiceOn) say(LINES.greet[0], 2600, null, 3); };
$('sVib').onchange = e => { S.vibOn = e.target.checked; save(); buzz(40); };
$('bReset').onclick = () => {
  if (!resetArm){ resetArm = 1; $('bReset').classList.add('sure'); $('bReset').textContent = 'Sicuro?'; $('resetTxt').textContent = 'Tocca di nuovo per cancellare tutto'; return; }
  const keep = {mus:S.mus, sfx:S.sfx, voiceOn:S.voiceOn, vibOn:S.vibOn};
  S = Object.assign(JSON.parse(JSON.stringify(def)), keep); S.lv = {lenza:0,amo:0,mulinello:0,esca:0}; save();
  resetArm = 0; openSettings(); $('resetTxt').textContent = 'Fatto: si riparte da zero';
};
addEventListener('pointerdown', () => ac(), {passive:true});

/* ---------- avvio + aggiornamento automatico ---------- */
resize(); refreshMenu(); show('menu');
loadAll().then(() => { buildSprites(); $('loading').classList.add('done'); requestAnimationFrame(frame);
  if (!S.runs) setTimeout(()=>say(LINES.greet[0], 3000), 600); });
if ('serviceWorker' in navigator && location.protocol==='https:'){
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(()=>{});
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded && (state==='menu'||state==='result')){ reloaded = true; location.reload(); } });
}
window.__costa = {VERSION, get state(){return state;}, start:startCast, cast:doCast, S};
})();
