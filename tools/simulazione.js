// Simulazione economia Costa il Pescatore: estrae i dati dal gioco e fa giocare N giocatori virtuali
const fs = require('fs'); const src = fs.readFileSync(process.argv[2], 'utf8');
const grab = name => { const i = src.indexOf('const '+name+' ='); let d=0, j=src.indexOf('=',i)+1, st=-1;
  for (let k=j;k<src.length;k++){ const c=src[k]; if (c==='['||c==='{'){ if(st<0) st=k; d++; } else if (c===']'||c==='}'){ d--; if(d===0) return src.slice(st,k+1); } } };
const tr=(a)=>a; const S={lang:'it'};
const FL=eval(grab('FISH_LAGO')), FF=eval(grab('FISH_FIUME')), FM=eval(grab('FISH_MARE')), FA=eval(grab('FISH_ABISSO'));
const UPV=eval('('+grab('UPV')+')'); const UPG=eval(grab('UPG'));
const ITEMS=eval(grab('ITEMS'));
const BAL = Object.assign({fishDensity:1,fishValue:1,costMul:1,depthBonus:.6}, JSON.parse(process.argv[3]||'{}'));
const upCost=(u,l)=>Math.round(u.cost[l]*(BAL.costMul||1)*(1+(BAL.costCurve||0)*Math.max(0,l-2)));
const mxCost=(u,m)=>Math.round(upCost(u,u.cost.length-1)*(BAL.mxBase||1.6)*Math.pow(1.45,m)*(BAL.costMul||1)/10)*10;
const worlds=[{id:'lago',f:FL},{id:'fiume',f:FF,ub:200,from:'lago'},{id:'mare',f:FM,ub:400,from:'fiume'},{id:'abisso',f:FA,ub:600,from:'mare',own:1}];
function run(P, w, skill){
  const maxD=UPV.lenza[P.lv.lenza], cap=UPV.amo[P.lv.amo]+P.mx.amo, luck=UPV.esca[P.lv.esca];
  // profondità raggiunta: abilità + rischio di abboccare/urtare in discesa
  const reach = Math.min(maxD, maxD*(skill*(.75+Math.random()*.25)) );
  // pesci generati lungo la colonna
  let fish=[]; let y=18;
  while (y<reach){ const pool=w.f.filter(f=>y>=f.a&&y<=f.b);
    if (pool.length){ let tot=0; const ws=pool.map(f=>{const x=f.r*(f.v>100?luck*luck:1); tot+=x; return x;}); let r=Math.random()*tot, f=pool[0];
      for(let i=0;i<pool.length;i++){ r-=ws[i]; if(r<=0){f=pool[i];break;} } fish.push(f); if(['sardina','boga','sgombro','alborella','triotto','calamaro','volante','lanterna'].includes(f.id)) for(let i=0;i<2;i++) fish.push(f); }
    const easy = P.runs<3 ? (y<70?2:1.3):1; y+= Math.max(26,62-y*.04)*(.75+Math.random()*.5)*easy/BAL.fishDensity/12; }
  // in risalita: prende i pesci partendo dal fondo, ne aggancia una parte (abilità)
  fish.reverse(); let got=[]; for (const f of fish){ if (got.length>=cap) break; if (Math.random()<.35+.4*skill) got.push(f); }
  let earn = got.reduce((a,f)=>a+f.v*(Math.random()>.97?2:1),0)*BAL.fishValue*(1+P.mx.esca*.05);
  for (const it of ITEMS){ const lo=Math.max(it.a,18), hi=Math.min(it.b,reach); if(hi>lo && Math.random()<Math.min(.9,(it.v>200?.26*luck:.42))*.6) earn+=it.v*luck; }
  earn += reach*BAL.depthBonus*(1+P.mx.lenza*.1);
  for (const f of got) P.dex[f.id]=1;
  return {earn:Math.round(earn), reach:Math.round(reach)};
}
function player(skill){
  const P={coins:0, lv:{lenza:0,amo:0,mulinello:0,esca:0}, mx:{lenza:0,amo:0,mulinello:0,esca:0}, dex:{}, best:0, bestW:{}, runs:0}, ev={};
  const open = w => !w.ub || (w.own ? (P.bestW[w.from]||0) : P.best) >= w.ub || worlds.find(x=>x.id===w.from).f.filter(f=>P.dex[f.id]).length>=8;
  while (P.runs < 700){
    const w = [...worlds].reverse().find(open); P.runs++;
    const r = run(P, w, skill); P.coins += r.earn; P.best=Math.max(P.best,r.reach); P.bestW[w.id]=Math.max(P.bestW[w.id]||0,r.reach);
    for (const x of worlds) if (open(x) && !ev['open_'+x.id]) ev['open_'+x.id]=P.runs;
    // compra: prima la lenza, poi la cosa più economica
    for(;;){ const opts = UPG.filter(u=>P.lv[u.id]<u.cost.length-1).map(u=>({u, c:upCost(u,P.lv[u.id]+1)*(u.id==='lenza'?.7:1), real:upCost(u,P.lv[u.id]+1)})).sort((a,b)=>a.c-b.c);
      if (opts.length){ if (P.coins>=opts[0].real){ P.coins-=opts[0].real; P.lv[opts[0].u.id]++; continue; } break; }
      if (!ev.maxGear) ev.maxGear=P.runs;
      const m = UPG.map(u=>({u,c:mxCost(u,P.mx[u.id])})).filter(o=>!(o.u.id==='amo'&&P.mx.amo>=10)).sort((a,b)=>a.c-b.c)[0];
      if (P.coins>=m.c){ P.coins-=m.c; P.mx[m.u.id]++; if(!ev.mx1) ev.mx1=P.runs; const t=Object.values(P.mx).reduce((a,b)=>a+b,0); if(t>=10&&!ev.mx10) ev.mx10=P.runs; if(t>=25&&!ev.mx25) ev.mx25=P.runs; continue; } break; }
    if (P.runs===20) ev.earn20=Math.round(P.lastE||0);
    P.lastE=r.earn;
  }
  return ev;
}
const med = a => { a=a.filter(x=>x!=null).sort((x,y)=>x-y); return a.length? a[Math.floor(a.length/2)] : null; };
for (const skill of [.55,.75,.9]){
  const R=[]; for(let i=0;i<200;i++) R.push(player(skill));
  const keys=['open_fiume','open_mare','open_abisso','maxGear','mx1','mx10','mx25'];
  console.log(`abilità ${skill}: `+keys.map(k=>`${k}=${med(R.map(r=>r[k]))} (${R.filter(r=>r[k]).length/2}%)`).join('  '));
}
