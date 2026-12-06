/* Forma · modulo Cibo: scanner prodotti, punteggi, storico, salute e paletti,
   liquidi, voglie con compensazione, piatti dalla libreria, prezzi e Telegram.
   Si aggancia a window.FORMA (esposto da index.html) e risponde agli hook window.FX. */
(()=>{
'use strict';
const F=window.FORMA;if(!F)return;
const {S,DEF,KEYS,A,UI,VIEWS,TABS,ICON,$,esc,n,r0,fmt,today,addD,wd,G,GL,nowHM,uid,ic,merge,save,render,sheet,closeSheet,toast,targets,day,saveDay,totDay,sumIng,isGym,isCheat,slots,cleanMeals,scaleMeal,autoAlign,aiJson,aiErr,busy,copy,qty,norm,reparto,head,bar,genPrompt,ctxProfilo}=F;
const FX=window.FX={};

/* ---------- stile ---------- */
const css=`
.tl{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:#fff;flex:none;background:var(--c,#8e8e93)}
.tl.lg{width:46px;height:46px;border-radius:13px;box-shadow:inset 0 -2px 0 #0000001a}
.tl.xl{width:60px;height:60px;border-radius:17px;margin:0 auto 10px}
.qa button{gap:7px;padding:12px 4px 10px;line-height:1.2;text-align:center;transition:transform .15s}
.qa button:active,.bev button:active{transform:scale(.95)}
.qa button svg{color:#fff}
.tabbar a[href="#scan"] svg{width:52px;height:52px;padding:12px;margin-top:-22px;border-radius:50%;background:linear-gradient(150deg,#5e5ce6,var(--blue));color:#fff;box-shadow:0 6px 18px #5e5ce666;border:3px solid var(--bg)}
.tabbar a[href="#scan"]{color:var(--ink2)}.tabbar a[href="#scan"].on{color:var(--blue)}
.motto{display:flex;gap:12px;align-items:center;background:var(--card);border-radius:18px;padding:12px 14px;margin-top:12px}
.motto p{margin:0;font-size:15px;flex:1}
.streak{font-size:13px;font-weight:700;color:var(--orange);white-space:nowrap;display:flex;align-items:center;gap:3px}
.scanhero{position:relative;overflow:hidden;border-radius:24px;padding:22px 18px 18px;color:#fff;background:linear-gradient(140deg,#5e5ce6,#0a84ff 65%,#40c8e0)}
.scanhero h2{margin:0 0 6px;font-size:26px;color:#fff;position:relative}
.scanhero p{margin:0;max-width:32ch;font-size:15px;position:relative;color:#ffffffeb}
.scanhero .bc{position:absolute;right:-8px;bottom:-14px;width:150px;height:auto;opacity:.8}
.scanhero .btns{position:relative}
.scanhero .btn{background:#fff;color:#3634c7}
.scanhero .btn.ghost{background:#ffffff2b;color:#fff}
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}
.stats div{background:var(--card);border-radius:16px;padding:12px}
.stats b{display:block;font-size:24px;font-variant-numeric:tabular-nums;line-height:1.1}
.stats span{font-size:12px;color:var(--ink2)}
.prow{cursor:pointer;border:0;background:none;width:100%;text-align:left}
.prow>svg:last-child{color:var(--ink3)}
.sc{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-weight:800;font-size:17px;color:#fff;flex:none;font-variant-numeric:tabular-nums}
.phead{display:flex;gap:14px;align-items:center}
.dial{width:112px;height:112px;flex:none}
.ns{display:flex;gap:3px;margin-top:8px}
.ns span{width:25px;height:29px;border-radius:7px;display:grid;place-items:center;font-weight:800;font-size:14px;opacity:.25}
.ns span.on{opacity:1;transform:scale(1.15);box-shadow:0 2px 6px #0003}
.verdict{border-radius:16px;padding:12px 14px;margin-top:14px;font-weight:600;display:flex;gap:10px;align-items:center;color:#fff}
.nv{display:flex;align-items:center;gap:10px;padding:10px 0;font-size:15px;position:relative}
.nv+.nv{border-top:.5px solid var(--sep)}
.nv .dot{width:10px;height:10px;border-radius:50%;flex:none}
.nv .v{margin-left:auto;color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap}
.nv .main{flex:1}
.warnrow{display:flex;gap:10px;align-items:center;border-radius:14px;padding:10px 12px;margin-top:10px;font-size:15px;background:light-dark(#ff3b3014,#ff453a26)}
.warnrow.soft{background:light-dark(#ff95001a,#ff9f0a26)}
.opt{background:var(--card);border-radius:18px;padding:16px;margin-top:12px}
.lvl{display:inline-block;font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;color:#fff}
.thumbs{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.thumbs img{width:76px;height:76px;object-fit:cover;border-radius:12px}
.cbar{display:grid;grid-template-columns:88px minmax(0,1fr) 78px;gap:10px;align-items:center;padding:6px 0;font-size:15px}
.cbar .track{height:10px}.cbar b{text-align:right;font-variant-numeric:tabular-nums}
.share{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.share a{text-decoration:none}
.lnk{color:var(--blue);background:none;border:0;padding:0 4px;font:inherit;cursor:pointer}
.bev{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.bev button{border:0;background:var(--card);border-radius:16px;padding:12px 6px 10px;display:grid;justify-items:center;align-content:start;gap:6px;font-size:13px;font-weight:600;cursor:pointer;min-height:96px;line-height:1.2;text-align:center;transition:transform .15s}
.bev button.sel{box-shadow:inset 0 0 0 2.5px var(--blue)}
.bev small{color:var(--ink2);font-size:12px;font-weight:500}
.pick{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}
.pick .chip{flex:none}
.chip svg{vertical-align:-3px;margin-right:4px}
.pact{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px}
.pact button{border:0;background:var(--card);border-radius:14px;padding:10px 4px;display:grid;justify-items:center;gap:5px;font-size:12px;font-weight:600;cursor:pointer;min-height:72px}
.pact button.on{color:var(--blue)}
.porz{display:flex;align-items:center;gap:10px}
.porz input{width:96px}
@keyframes pop{from{transform:scale(.92);opacity:0}}
.dial,.verdict,.opt{animation:pop .35s cubic-bezier(.2,.8,.2,1)}
@media(max-width:400px){.bev{grid-template-columns:repeat(3,minmax(0,1fr))}.dial{width:96px;height:96px}.cbar{grid-template-columns:78px minmax(0,1fr) 70px;font-size:14px}}
@media(prefers-reduced-motion:reduce){.dial,.verdict,.opt{animation:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);

/* ---------- icone ---------- */
Object.assign(ICON,{
 scan:'<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M8 8v8M11 8v8M14 8v8M17 8v8"/>',
 flame:'<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.4 3.6-8.3.5 1.7 1.4 2.8 2.6 3.3C12 7 13 4.6 15 3c.2 3.2 3.5 5.6 3.5 10.4 0 4.2-2.9 7.6-6.5 7.6z"/>',
 leaf:'<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19l7-7"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M8 12.5h2l1-2 2 4 1-2h2"/>',
 cup:'<path d="M6 4h12l-1.5 15.5a1.6 1.6 0 0 1-1.6 1.5H9.1a1.6 1.6 0 0 1-1.6-1.5z"/><path d="M6.5 9h11"/>',
 pizza:'<path d="M12 21L3.5 6.5a14 14 0 0 1 17 0z"/><circle cx="10" cy="10" r="1.2"/><circle cx="14" cy="13" r="1.2"/><circle cx="12" cy="16.5" r="1"/>',
 star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
 send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
 store:'<path d="M4 9.5L5.5 4h13L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12v8h13v-8M10 20v-4.5h4V20"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 bolt:'<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
 shield:'<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
 warn:'<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.5v.1"/>',
 image:'<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-8 8.5"/>',
 glass:'<path d="M7 3.5h10l-1 7a4 4 0 0 1-8 0zM12 14.5v6M8.5 20.5h7"/>',
 coffee:'<path d="M4.5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM16.5 10.5h1.5a2.5 2.5 0 0 1 0 5h-1.8M8 3.5v2.5M11.5 3.5v2.5"/>',
 bowl:'<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M8 7.5c0-1.5 1-2.5 2.5-2.5M13 7c0-1.7 1.3-3 3-3"/>',
 burger:'<path d="M4.5 10.5a7.5 5.5 0 0 1 15 0z"/><path d="M4 14h16M5 17.5h14a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 17.5z"/>',
 bar:'<rect x="3.5" y="8" width="17" height="8" rx="2"/><path d="M8 8v8M12 8v8M16 8v8"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.1M4.5 12h.1M4.5 18h.1"/>',
 tg:'<path d="M20.5 4.5L3.5 11l6 2.2 2.3 6.3 3.2-4 4.4 3.3z"/><path d="M9.5 13.2l11-8.7"/>'
});
const C={blue:'#0a84ff',green:'#30d158',orange:'#ff9f0a',red:'#ff453a',pink:'#ff375f',purple:'#bf5af2',indigo:'#5e5ce6',teal:'#40c8e0',yellow:'#ffb800',mint:'#00c7be',brown:'#ac8e68',gray:'#8e8e93',lime:'#65c13a'};
const tile=(k,c,cls='')=>`<span class="tl ${cls}" style="--c:${c}">${ic(k,cls==='lg'?24:cls==='xl'?30:18)}</span>`;
const cl=v=>Math.max(0,Math.min(1,v));
const r1=v=>Math.round(n(v)*10)/10;
const r1s=v=>r1(v).toLocaleString('it-IT');
const eur=v=>n(v).toLocaleString('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:n(v)>=100?0:2});
const L1=v=>(n(v)/1000).toLocaleString('it-IT',{maximumFractionDigits:2});

/* ---------- dati nuovi (si fondono con quelli esistenti) ---------- */
Object.assign(DEF.profilo,{salute:{cond:[],note:''},paletti:[]});
DEF.prodotti={list:[]};DEF.voglie={list:[]};DEF.prezzi={fattori:{}};
for(const k of ['prodotti','voglie','prezzi'])if(!KEYS.includes(k))KEYS.push(k);
for(const k of KEYS)S[k]=S[k]?merge(DEF[k],S[k]):structuredClone(DEF[k]);

/* ---------- salute e paletti ---------- */
const COND=[['diabete2','Diabete tipo 2','glic'],['diabete1','Diabete tipo 1','glic'],['prediabete','Prediabete o glicemia alta','glic'],['insulino','Insulino-resistenza','glic'],['ipertensione','Pressione alta','sale'],['colesterolo','Colesterolo o trigliceridi alti','grassi'],['reflusso','Reflusso o gastrite','reflusso'],['ibs','Colon irritabile','ibs'],['tiroide','Ipotiroidismo','tiroide'],['gotta','Acido urico alto o gotta','gotta'],['celiachia','Celiachia','glutine'],['lattosio','Intolleranza al lattosio','lattosio']];
const RULE={
 glic:'Glicemia: carboidrati integrali a basso indice glicemico, sempre abbinati a proteine, fibre o grassi buoni; carboidrati distribuiti nei pasti, mai un pasto molto ricco di carboidrati; niente zuccheri semplici, succhi o bibite zuccherate; frutta intera in porzioni moderate; verdura a inizio pasto; indica i grammi di carboidrati di ogni pasto.',
 sale:'Pressione: poco sale (meno di 5 g al giorno in tutto), pochi salumi, formaggi stagionati, dadi, salse e snack salati; insaporisci con erbe, spezie e limone.',
 grassi:'Colesterolo: pochi grassi saturi (salumi, burro, formaggi grassi, carni grasse, fritti); più pesce azzurro, legumi, avena, olio extravergine a crudo.',
 reflusso:'Reflusso: niente cene abbondanti, fritti, molto pomodoro cotto, cioccolato, menta, alcol; cena almeno 3 ore prima di dormire.',
 ibs:'Colon irritabile: preferisci alimenti a basso contenuto di FODMAP; attenzione a legumi, cipolla, aglio, latticini con lattosio e polioli.',
 tiroide:'Ipotiroidismo: se c\'è terapia al mattino, la colazione va 30-60 minuti dopo; evita eccessi di soia cruda vicino alla terapia.',
 gotta:'Acido urico: poche carni rosse e frattaglie, pochi alici, sardine e frutti di mare, niente birra né bevande con fruttosio; molta acqua.',
 glutine:'Celiachia: rigorosamente senza glutine, prodotti certificati.',
 lattosio:'Intolleranza al lattosio: solo prodotti senza lattosio (i formaggi molto stagionati vanno bene).'};
const PAL=[['lattosio','Senza lattosio'],['glutine','Senza glutine'],['vegetariano','Vegetariano'],['vegano','Vegano'],['pesce','Pescetariano'],['norossa','No carne rossa'],['nomaiale','No maiale'],['noguscio','Senza frutta a guscio'],['vegetale','Più vegetale'],['lowcarb','Meno carboidrati'],['nozuccheri','Niente zuccheri aggiunti'],['veloce','Piatti veloci'],['economico','Spesa economica']];
const PRULE={lattosio:'niente lattosio',glutine:'senza glutine',vegetariano:'vegetariano: niente carne né pesce',vegano:'vegano: niente prodotti animali (carne, pesce, latticini, uova, miele)',pesce:'pescetariano: pesce sì, carne no',norossa:'niente carne rossa né salumi',nomaiale:'niente maiale e derivati',noguscio:'niente frutta a guscio',vegetale:'più proteine vegetali (legumi, tofu, tempeh) e verdure',lowcarb:'carboidrati ridotti, soprattutto la sera',nozuccheri:'niente zuccheri aggiunti',veloce:'piatti pronti in 15 minuti al massimo',economico:'ingredienti economici e di stagione'};
const conds=()=>S.profilo.salute?.cond||[];
function flags(){const s=new Set();for(const c of conds()){const x=COND.find(y=>y[0]===c);if(x)s.add(x[2])}return s}
function pal(){const p=new Set(S.profilo.paletti||[]),f=flags();if(f.has('glutine'))p.add('glutine');if(f.has('lattosio'))p.add('lattosio');return p}

/* ---------- hook usati da index.html ---------- */
FX.comp=d=>S.voglie.list.reduce((a,v)=>a+(v.comp||[]).filter(c=>c.d===d).reduce((x,c)=>x+n(c.kcal),0),0);
FX.glic=()=>flags().has('glic');
FX.ctx=()=>{const p=pal(),f=window.FXP?.allow('salute')===false?new Set():flags(),out=[];
 if(p.size)out.push('PALETTI ALIMENTARI (vincolanti): '+[...p].map(k=>PRULE[k]).join('; ')+'.');
 const cs=conds().map(c=>COND.find(x=>x[0]===c)?.[1]).filter(Boolean);
 if(cs.length&&window.FXP?.allow('salute')!==false)out.push(`SALUTE (dichiarato dall'utente): ${cs.join(', ')}. ${[...f].map(k=>RULE[k]).filter(Boolean).join(' ')} Non dare mai indicazioni su farmaci, insulina o terapie: per quelle c'è il medico.`);
 const no=window.FXP?.allow('salute')===false?'':S.profilo.salute?.note;if(no)out.push('Valori e indicazioni del medico: '+String(no).slice(0,600));
 return out.join('\n')};
FX.genRules=d=>{const r=[],rec=[];
 for(let i=1;i<=6;i++)for(const m of S.piani[addD(d,-i)]?.pasti||[])if(!m.fisso)rec.push(m.nome);
 if(rec.length)r.push(`- Varietà: piatti diversi tra loro e da quelli dei giorni scorsi (${[...new Set(rec)].slice(0,24).join('; ')}). Alterna le proteine (pesce, legumi, carne bianca, uova, latticini) e i cereali.`);
 const lib=window.FXP?.allow('prodotti')===false?'':libCtx(false,18);if(lib)r.push(`- Quando ha senso usa i prodotti salvati dall'utente (prima quelli "in casa" e con punteggio alto), chiamandoli col loro nome: ${lib}.`);
 for(const v of S.voglie.list.filter(x=>x.d===d))r.push(`- Il pasto "${v.tipo}" è GIÀ DECISO (${v.nome}, circa ${r0(v.kcal)} kcal): non crearlo e togli le sue calorie dall'obiettivo.`);
 r.push('- Piatti semplici e saporiti, non i soliti: spezie, salse light, cotture diverse. Rispetta orari, integratori, barrette e bevande dell\'utente.');
 return r.join('\n')};
FX.afterGen=d=>{const pl=S.piani[d];if(!pl)return;for(const v of S.voglie.list.filter(x=>x.d===d)){pl.pasti=pl.pasti.filter(m=>m.voglia!==v.id&&!(m.tipo===v.tipo&&!m.mangiato));pl.pasti.push(vMeal(v))}pl.pasti.sort((a,b)=>a.ora<b.ora?-1:1)};
FX.headBtns=()=>UI.tab==='oggi'||UI.tab==='agenda'?`<button class="round" data-act="fxAgenda" aria-label="Agenda">${ic('agenda')}</button>`:'';
FX.qa=()=>`<div class="qa">${[['fxScan','scan',C.indigo,'Scansiona'],['photoFood','camera',C.orange,'Foto pasto'],['textFood','pen',C.gray,'Scrivi pasto'],['water','drop',C.teal,'+ Acqua'],['fxDrink','cup',C.purple,'Bevanda'],['fxCrave','pizza',C.pink,'Ho voglia di…'],['fxCompose','spark',C.yellow,'Componi piatto'],['weigh','scale',C.green,'Peso']].map(([a,k,c,l])=>`<button data-act="${a}">${tile(k,c,'lg')}${l}</button>`).join('')}</div>`;
FX.liquidBar=d=>{const dd=day(d),tot=n(dd.acqua)*250+n(dd.ml),goal=n(S.profilo.acqua)*250+(isGym(d)?500:0);return bar('Liquidi',tot,goal||2000,'var(--blue)',`${L1(tot)} / ${L1(goal||2000)} l`)};
FX.motto=d=>{const t=targets(d),p=S.profilo;let s=0;
 for(let i=1;i<=30;i++){const x=addD(d,-i),eat=totDay(x).kcal,tg=targets(x).kcal;if(eat>0&&Math.abs(eat-tg)<=tg*.1)s++;else break}
 const ctx=t.cheat?[`Cheat ${p.cheat.tipo==='giorno'?'day':'meal'}: te lo sei guadagnato. Goditelo, domani si riparte.`,'Oggi si mangia libero. Libero, non infinito.']
  :t.gym?[`Palestra alle ${p.palestra.ora}. La scheda è pronta, tu quasi.`,'Giorno di allenamento: carboidrati intorno alla palestra, proteine dopo. Il resto è chiacchiera.','Le scuse oggi restano nello spogliatoio.']
  :['Giorno di riposo: i muscoli crescono adesso, non sotto il bilanciere.','Riposo non vuol dire divano tutto il giorno: due passi contano.'];
 const gen=['Non serve essere perfetti, serve esserci anche domani.','La dieta si vince al supermercato, non alle 23 davanti al frigo.','Proteine a ogni pasto: il trucco meno segreto del mondo.','Acqua prima, decisioni dopo.','Costanza batte motivazione. Sempre.','Un pasto storto non rovina niente. Tre giorni storti, forse.','Il codice a barre non mente. Il marketing sì.'];
 if(s>=3)gen.unshift(`${s} giorni di fila nel target. Continua così, senza fare rumore.`);
 const pool=(+d.slice(8))%2?gen:ctx,line=pool[(+d.replaceAll('-',''))%pool.length];
 return`<div class="motto">${tile(s>=3?'flame':t.gym?'bolt':'leaf',s>=3?C.orange:t.gym?C.green:C.mint,'lg')}<p>${esc(line)}</p>${s>=2?`<span class="streak" title="Giorni di fila nel target">${ic('flame',16)}${s}</span>`:''}</div>`};
FX.oggiSide=d=>{const L=[...S.prodotti.list].sort((a,b)=>b.ts-a.ts).slice(0,3),V=S.voglie.list.filter(v=>v.d>=d).sort((a,b)=>a.d<b.d?-1:1).slice(0,3);
 return`${V.length?`<div class="card"><div class="sum"><h3>Voglie in programma</h3>${tile('pizza',C.pink)}</div>${V.map(v=>`<div class="nv"><span class="main">${esc(v.d===d?'Oggi':GL[wd(v.d)])} · ${esc(v.tipo)}<div class="tiny muted">${esc(v.nome)}</div></span><span class="v">${fmt(v.kcal)} kcal</span></div>`).join('')}<p class="tiny muted" style="margin:6px 0 0">Già compensate negli altri pasti e nei giorni dopo.</p></div>`:''}
 <div class="card"><div class="sum"><h3>Ultime scansioni</h3>${L.length?`<button class="btn plain" data-act="fxGoScan">Tutte</button>`:tile('scan',C.indigo)}</div>${L.length?`<div style="margin:4px -16px -8px">${L.map(prow).join('')}</div>`:`<p class="small muted" style="margin:6px 0 10px">Scansiona un prodotto e ti dico se fa per te.</p><button class="btn tint sm" data-act="fxScan">${ic('scan',18)} Scansiona</button>`}</div>`};
FX.ciboTools=d=>`<div class="qa" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button data-act="fxCrave" data-d="${d}">${tile('pizza',C.pink,'lg')}Ho voglia di…</button><button data-act="fxCompose" data-d="${d}">${tile('spark',C.yellow,'lg')}Componi piatto</button><button data-act="fxDrink">${tile('cup',C.purple,'lg')}Bevanda</button></div>`;
FX.profiloExtra=()=>{const c=conds(),pp=S.profilo.paletti||[];return`
 <div class="ghead">Salute</div><div class="list"><div class="field"><div class="chips">${COND.map(([k,l])=>`<button class="chip ${c.includes(k)?'on':''}" data-act="fxCond" data-v="${k}">${l}</button>`).join('')}</div></div><label class="field"><span>Valori e indicazioni del medico (facoltativo)</span><textarea data-b="profilo.salute.note" style="min-height:60px" placeholder="Es. glicemia a digiuno 118, emoglobina glicata 6,1%, ridurre gli zuccheri">${esc(S.profilo.salute?.note||'')}</textarea></label></div>
 <div class="gfoot">Oriento punteggi, piatti e voglie su questo: con la glicemia, per esempio, meno zuccheri semplici, più fibre e carboidrati distribuiti. Non sostituisce il medico: terapie e farmaci restano a lui.</div>
 <div class="ghead">Paletti</div><div class="list"><div class="field"><div class="chips">${PAL.map(([k,l])=>`<button class="chip ${pp.includes(k)?'on':''}" data-act="fxPal" data-v="${k}">${l}</button>`).join('')}</div></div></div>
 <div class="gfoot">Valgono ovunque: punteggi dei prodotti, piatti, voglie e spesa.</div>`};

/* ---------- punteggio prodotti ---------- */
const NSC={A:['#038141','#fff'],B:['#85bb2f','#fff'],C:['#fecb02','#3a2d00'],D:['#ee8100','#fff'],E:['#e63e11','#fff']};
const ADD={E249:['Nitrito di potassio',3],E250:['Nitrito di sodio',3],E251:['Nitrato di sodio',3],E252:['Nitrato di potassio',3],E171:['Biossido di titanio',3],E320:['BHA',3],E321:['BHT',3],E951:['Aspartame',3],E102:['Tartrazina',3],E104:['Giallo di chinolina',3],E110:['Giallo tramonto',3],E122:['Azorubina',3],E124:['Ponceau 4R',3],E129:['Rosso allura',3],
 E150C:['Caramello ammoniacale',2],E150D:['Caramello solfito-ammoniacale',2],E407:['Carragenina',2],E466:['Carbossimetilcellulosa',2],E433:['Polisorbato 80',2],E435:['Polisorbato 60',2],E338:['Acido fosforico',2],E339:['Fosfati di sodio',2],E340:['Fosfati di potassio',2],E450:['Difosfati',2],E451:['Trifosfati',2],E452:['Polifosfati',2],E210:['Acido benzoico',2],E211:['Benzoato di sodio',2],E220:['Anidride solforosa',2],E223:['Metabisolfito di sodio',2],E224:['Metabisolfito di potassio',2],E950:['Acesulfame K',2],E954:['Saccarina',2],E955:['Sucralosio',2],E962:['Aspartame-acesulfame',2],
 E341:['Fosfati di calcio',1],E621:['Glutammato monosodico',1],E471:['Mono e digliceridi',1],E472E:['Esteri diacetiltartarici',1],E1422:['Amido modificato',1],E200:['Acido sorbico',1],E202:['Sorbato di potassio',1],E282:['Propionato di calcio',1],E960:['Glicosidi steviolici',1],E965:['Maltitolo',1],E420:['Sorbitolo',1],
 E330:['Acido citrico',0],E300:['Acido ascorbico',0],E322:['Lecitine',0],E412:['Gomma di guar',0],E415:['Gomma di xantano',0],E440:['Pectina',0],E500:['Carbonati di sodio',0],E503:['Carbonati di ammonio',0],E270:['Acido lattico',0],E290:['Anidride carbonica',0],E160A:['Caroteni',0],E401:['Alginato di sodio',0],E406:['Agar',0],E410:['Farina di semi di carrube',0],E414:['Gomma arabica',0],E331:['Citrati di sodio',0],E296:['Acido malico',0],E260:['Acido acetico',0],E392:['Estratti di rosmarino',0],E306:['Tocoferoli',0],E307:['Alfa-tocoferolo',0],E422:['Glicerolo',0],E170:['Carbonato di calcio',0],E140:['Clorofille',0],E100:['Curcumina',0],E101:['Riboflavina',0],E162:['Rosso di barbabietola',0],E163:['Antociani',0],E327:['Lattato di calcio',0],E509:['Cloruro di calcio',0],E516:['Solfato di calcio',0],E941:['Azoto',0],E948:['Ossigeno',0]};
const RISK=[['nessun rischio','var(--green)'],['rischio limitato',C.lime],['rischio moderato','var(--orange)'],['rischio alto','var(--red)']];
const pts=(v,th)=>th.reduce((a,t)=>a+(v>t?1:0),0);
const RED=/manzo|bovin|vitell|maiale|suin|agnell|cavallo|prosciutt|salam|speck|bresaola|mortadell|wurstel|pancett|guanciale|coppa/;
const PORK=/maiale|suin|prosciutt|salam|speck|pancett|mortadell|strutto|wurstel|guanciale|coppa|lardo/;
function nutri(p){const x=p.per100,kj=n(x.kcal)*4.184,na=n(x.sale)*400,fv=n(p.fv);
 const fib=pts(n(x.fibre),[0.9,1.9,2.8,3.7,4.7]),pro=pts(n(x.proteine),[1.6,3.2,4.8,6.4,8]),sod=pts(na,[90,180,270,360,450,540,630,720,810,900]);
 let N,s,L;
 if(p.liquido){
  if(/acqua/i.test(p.nome)&&n(x.kcal)<1&&n(x.zuccheri)<0.1)return{s:-99,L:'A'};
  const fvP=fv>80?10:fv>60?4:fv>40?2:0;
  N=pts(kj,[0,30,60,90,120,150,180,210,240,270])+pts(n(x.zuccheri),[0,1.5,3,4.5,6,7.5,9,10.5,12,13.5])+pts(n(x.saturi),[1,2,3,4,5,6,7,8,9,10])+sod+(p.dolc?4:0);
  s=N-fib-fvP-pro;L=s<=1?'B':s<=5?'C':s<=9?'D':'E';
 }else{
  const fvP=fv>80?5:fv>60?2:fv>40?1:0;
  if(/olio|grass|burro/.test(p.cat)){const ratio=n(x.grassi)?n(x.saturi)/n(x.grassi)*100:0;N=pts(n(x.saturi)*37,[120,240,360,480,600,720,840,960,1080,1200])+pts(ratio,[10,16,22,28,34,40,46,52,58,64])+sod}
  else N=pts(kj,[335,670,1005,1340,1675,2010,2345,2680,3015,3350])+pts(n(x.zuccheri),[4.5,9,13.5,18,22.5,27,31,36,40,45])+pts(n(x.saturi),[1,2,3,4,5,6,7,8,9,10])+sod;
  const cheese=/formagg/.test(p.cat);s=N-fib-fvP-((N>=11&&fvP<5&&!cheese)?0:pro);
  L=s<=-1?'A':s<=2?'B':s<=10?'C':s<=18?'D':'E';
 }
 return{s,L}}
function score(p){const nu=nutri(p),s=nu.s,L=p.nsOff||nu.L,x=p.per100,u=p.liquido?'ml':'g';
 const nv=s===-99?60:p.liquido?60*cl((10-s)/12):60*cl((20-s)/26);
 const risks=(p.add||[]).map(c=>ADD[c]?ADD[c][1]:-1),high=risks.includes(3);
 const add=high?0:Math.max(0,30-risks.reduce((a,r)=>a+(r===2?8:r===1?2:0),0));
 let gen=Math.round(nv+add+(p.bio?10:0));if(high)gen=Math.min(gen,49);gen=Math.max(0,Math.min(100,gen));
 const f=flags(),pp=pal(),why=[],viol=[],soft=[];let pt=gen;
 if(f.has('glic')){if(n(x.zuccheri)>10){pt-=15;why.push(`${r1s(x.zuccheri)} g di zuccheri ogni 100 ${u}: tanti per la glicemia`)}else if(n(x.zuccheri)>5){pt-=7;why.push(`Zuccheri da considerare per la glicemia (${r1s(x.zuccheri)} g/100)`)}if(p.ig==='alto'){pt-=8;why.push('Indice glicemico alto')}if(n(x.fibre)>=6)pt+=4}
 if(f.has('sale')){if(n(x.sale)>1.5){pt-=15;why.push(`Molto sale per la pressione (${r1s(x.sale)} g/100)`)}else if(n(x.sale)>0.9){pt-=6;why.push(`Sale da dosare per la pressione (${r1s(x.sale)} g/100)`)}}
 if(f.has('grassi')){if(n(x.saturi)>5){pt-=12;why.push(`Tanti grassi saturi per il colesterolo (${r1s(x.saturi)} g/100)`)}else if(n(x.saturi)>2.5)pt-=5}
 const I=(p.nome+' '+p.ingr).toLowerCase(),al=(p.allerg||[]).join(' ');
 if(f.has('gotta')&&/acciug|alici|sardin|frattagl|fegato|birra|estratto di carne/.test(I)){pt-=10;why.push('Da limitare con l’acido urico alto')}
 if(n(x.proteine)>=18&&n(x.kcal)<=400)pt+=5;
 if(n(x.kcal)>450&&n(x.proteine)<10)pt-=5;
 if(p.nova===4)pt-=4;
 if(pp.has('lattosio')&&/latte|lattosio/.test(al)&&!p.slatt)viol.push('Contiene lattosio');
 if(pp.has('glutine')&&/glutine|grano|frumento|orzo|segale|farro/.test(al)&&!p.sglut)viol.push('Contiene glutine');
 if(pp.has('vegano')&&!p.vegano)viol.push('Non è vegano');
 else if(pp.has('vegetariano')&&!p.veget&&!p.vegano)viol.push('Non è vegetariano');
 if(pp.has('pesce')&&!p.veget&&/carne|pollo|tacchino|manzo|maiale|suin|bovin|prosciutt|salam|wurstel|strutto|gelatina/.test(I))viol.push('Contiene carne');
 if(pp.has('norossa')&&RED.test(I))viol.push('Contiene carne rossa o salumi');
 if(pp.has('nomaiale')&&PORK.test(I))viol.push('Contiene maiale');
 if(pp.has('noguscio')&&/guscio|nocciol|mandorl|noci|anacard|pistacch/.test(al+' '+I))viol.push('Contiene frutta a guscio');
 if(pp.has('lowcarb')&&n(x.carboidrati)>40)soft.push(`Tanti carboidrati (${r1s(x.carboidrati)} g/100) per il paletto “meno carboidrati”`);
 if(pp.has('nozuccheri')&&/zucchero|sciroppo|destrosio|fruttosio|saccarosio|glucosio/.test(I))soft.push('Ha zuccheri aggiunti');
 pt=Math.round(Math.max(0,Math.min(100,pt)));if(viol.length)pt=Math.min(pt,20);
 return{s,L,gen,perTe:pt,high,why,viol,soft}}
const grade=v=>v>=75?['Ottimo',C.green]:v>=50?['Buono',C.lime]:v>=25?['Mediocre',C.orange]:['Scarso',C.red];
function verdict(s){if(s.viol.length)return'Non fa per te: va contro i tuoi paletti.';const v=s.perTe;return v>=75?'Via libera: buono e in linea con te.':v>=50?'Va bene, con la porzione giusta.':v>=25?'Ogni tanto sì, tutti i giorni no.':'Meglio di no: cerchiamo un’alternativa.'}
const QUIP=v=>v>=75?'Promosso a pieni voti.':v>=50?'Promosso, con giudizio.':v>=25?'Rimandato a settembre.':'Bocciato. Senza appello.';
function levels(p){const x=p.per100,h=p.liquido?.5:1,r=[];
 for(const [l,v,u,t] of [['Calorie',n(x.kcal),'kcal',[160*h,360*h,560*h]],['Zuccheri',n(x.zuccheri),'g',[5*h,12.5*h,22.5*h]],['Grassi saturi',n(x.saturi),'g',[1.5*h,3*h,5*h]],['Sale',n(x.sale),'g',[.3*h,.8*h,1.5*h]],['Grassi',n(x.grassi),'g',[3*h,10*h,17.5*h]]])r.push({l,v,u,neg:1,k:v<=t[0]?0:v<=t[1]?1:v<=t[2]?2:3});
 for(const [l,v,u,t] of [['Proteine',n(x.proteine),'g',[4,8,16]],['Fibre',n(x.fibre),'g',[1.5,3,6]]])r.push({l,v,u,neg:0,k:v>=t[2]?0:v>=t[1]?1:v>=t[0]?2:3});
 return r}
const LV=['var(--green)',C.lime,'var(--orange)','var(--red)'],NEGT=['basso','moderato','alto','molto alto'],POST=['ottimo','buono','poco','scarso'];
function dial(v,col,label){const r=46,Cc=2*Math.PI*r,x=cl(v/100);return`<svg class="dial" viewBox="0 0 112 112" role="img" aria-label="Punteggio ${v} su 100"><circle cx="56" cy="56" r="${r}" fill="none" stroke="${col}" stroke-opacity=".18" stroke-width="11"/><circle cx="56" cy="56" r="${r}" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${(Cc*x).toFixed(1)} ${Cc.toFixed(1)}" transform="rotate(-90 56 56)"/><text x="56" y="62" text-anchor="middle" font-size="34" font-weight="800" fill="currentColor">${v}</text><text x="56" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="${col}">${esc(label)}</text></svg>`}

/* ---------- libreria prodotti ---------- */
const getP=id=>S.prodotti.list.find(p=>p.id===id);
function libCtx(home,max=30){let L=[...S.prodotti.list];if(home)L=L.filter(p=>p.comprato);
 return L.map(p=>({p,s:score(p).perTe})).sort((a,b)=>(b.p.comprato-a.p.comprato)||(b.s-a.s)).slice(0,max).map(({p,s})=>`${p.nome}${p.marca?' ('+p.marca+')':''}: ${r0(p.per100.kcal)} kcal, P ${r1(p.per100.proteine)} C ${r1(p.per100.carboidrati)} G ${r1(p.per100.grassi)} per 100 ${p.liquido?'ml':'g'}, punteggio ${s}${p.comprato?', in casa':''}`).join('; ')}
function ecode(s){const m=String(s||'').toUpperCase().replace(/[\s\-.]/g,'').match(/^E?(\d{3,4})([A-Z]{0,2})/);return m?'E'+m[1]+(m[2]||''):''}
function validEan(s){s=String(s||'').replace(/\D/g,'');if(s.length===12)s='0'+s;if(!/^\d{8}$|^\d{13}$/.test(s))return'';const d=s.split('').map(Number),c=d.pop();let sum=0;d.reverse().forEach((v,i)=>{sum+=v*(i%2===0?3:1)});return(10-sum%10)%10===c?s:''}
function fromAI(r,ean,fonte){const x=r?.per100||{},code=validEan(r?.ean)||ean||'';
 const p={id:uid(),ean:code,nome:String(r?.nome||'Prodotto').slice(0,80),marca:String(r?.marca||'').slice(0,40),cat:String(r?.categoria||'altro').toLowerCase().slice(0,30),liquido:!!r?.liquido,porz:n(r?.porzione_g)||(r?.liquido?250:30),
  per100:{kcal:n(x.kcal),grassi:n(x.grassi),saturi:n(x.saturi),carboidrati:n(x.carboidrati),zuccheri:n(x.zuccheri),fibre:n(x.fibre),proteine:n(x.proteine),sale:n(x.sale)},
  fv:n(r?.frutta_verdura_pct),ingr:String(r?.ingredienti||'').slice(0,500),add:[...new Set((Array.isArray(r?.additivi)?r.additivi:[]).map(ecode).filter(Boolean))].slice(0,30),
  nova:Math.max(1,Math.min(4,r0(r?.nova)||3)),bio:!!r?.bio,allerg:(Array.isArray(r?.allergeni)?r.allergeni:[]).map(a=>String(a).toLowerCase().slice(0,30)).slice(0,14),
  vegano:!!r?.vegano,veget:!!r?.vegetariano,slatt:!!r?.senza_lattosio,sglut:!!r?.senza_glutine,dolc:!!r?.dolcificanti,ig:String(r?.ig||'').toLowerCase(),
  fonte:fonte==='stima'||r?.fonte==='stima'?'stima':'etichetta',nota:String(r?.nota||'').slice(0,220),ts:Date.now(),n:1,comprato:false,pref:false};
 const v=p.per100;if(!v.kcal&&!v.proteine&&!v.carboidrati&&!v.grassi&&!/acqua/i.test(p.nome))throw{code:'invalid_json'};
 return p}
function addProd(p){const L=S.prodotti.list,i=p.ean?L.findIndex(x=>x.ean===p.ean):-1;
 if(i>=0){const o=L[i];Object.assign(p,{id:o.id,comprato:o.comprato,pref:o.pref,n:(o.n||1)+1});L.splice(i,1)}
 L.unshift(p);if(L.length>400){const k=L.map((x,j)=>[x,j]).reverse().find(([x])=>!x.pref&&!x.comprato);if(k)L.splice(k[1],1)}
 save('prodotti')}
const AIP=`{"ean":"cifre del codice a barre se leggibili","nome":"nome prodotto","marca":"","categoria":"una tra: bevanda, latticino, formaggio, carne, salumi, pesce, uova, pane e sostituti, cereali colazione, pasta e riso, biscotti e dolci, snack salato, barretta, integratore, condimento, olio e grassi, frutta e verdura, legumi, piatto pronto, surgelato, altro","liquido":false,"porzione_g":30,"per100":{"kcal":0,"grassi":0,"saturi":0,"carboidrati":0,"zuccheri":0,"fibre":0,"proteine":0,"sale":0},"frutta_verdura_pct":0,"ingredienti":"elenco breve","additivi":["E330"],"nova":3,"bio":false,"allergeni":["glutine","latte"],"vegano":false,"vegetariano":true,"senza_lattosio":false,"senza_glutine":false,"dolcificanti":false,"ig":"basso|medio|alto","fonte":"etichetta|stima","nota":"una frase utile e onesta su questo prodotto"}`;

/* ---------- lettura codice a barre ---------- */
let ZX=null;
function loadZX(){if(ZX)return ZX;ZX=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';s.onload=()=>window.ZXing?res(window.ZXing):rej(new Error('zxing'));s.onerror=rej;document.head.append(s)});ZX.catch(()=>{ZX=null});return ZX}
async function canvasOf(file,maxW,rot){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
 const sc=Math.min(1,maxW/Math.max(img.naturalWidth,img.naturalHeight)),w=Math.round(img.naturalWidth*sc),h=Math.round(img.naturalHeight*sc),c=document.createElement('canvas');
 c.width=rot?h:w;c.height=rot?w:h;const x=c.getContext('2d',{willReadFrequently:true});if(rot){x.translate(h,0);x.rotate(Math.PI/2)}x.drawImage(img,0,0,w,h);return c}finally{URL.revokeObjectURL(url)}}
async function decodeBarcode(f){
 try{if('BarcodeDetector' in window){const bd=new window.BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});const r=await bd.detect(await canvasOf(f,1600,false));const v=r.map(x=>validEan(x.rawValue)).find(Boolean);if(v)return v}}catch{}
 try{const Z=await loadZX(),h=new Map();h.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E]);h.set(Z.DecodeHintType.TRY_HARDER,true);
  const rd=new Z.MultiFormatReader();rd.setHints(h);
  for(const [w,rot] of [[1400,false],[900,false],[1400,true],[2200,false]]){try{const c=await canvasOf(f,w,rot);const r=rd.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c))));const v=validEan(r?.getText?.());if(v)return v}catch{}}
 }catch{}
 return''}

/* ---------- scanner: input e flusso ---------- */
const SC={files:[],ean:''};
function mkIn(id,cap,mult){const i=document.createElement('input');i.type='file';i.accept='image/*';i.id=id;i.hidden=true;if(cap)i.setAttribute('capture','environment');if(mult)i.multiple=true;document.body.append(i);return i}
const inCam=mkIn('fxCam',true),inGal=mkIn('fxGal'),inLab=mkIn('fxLab',true),inLabG=mkIn('fxLabG',false,true);
const pick=i=>{i.value='';i.click()};
A.fxScan=()=>pick(inCam);A.fxScanGal=()=>pick(inGal);A.fxLab=()=>pick(inLab);A.fxLabG=()=>pick(inLabG);
A.fxGoScan=()=>{location.hash='scan'};
A.fxAgenda=()=>{location.hash=UI.tab==='agenda'?'oggi':'agenda'};
async function onScan(f){if(!f)return;
 sheet('Scansione',`<div class="empty">${tile('scan',C.indigo,'xl')}<p><span class="spin"></span> Leggo il codice a barre…</p></div>`);
 const code=await decodeBarcode(f);FX.scanCode(code,f)}
const OFFF='unique_scans_n,product_name,product_name_it,brands,quantity,nutriments,nutriscore_grade,nova_group,additives_tags,allergens_tags,ingredients_text_it,ingredients_text,labels_tags,ingredients_analysis_tags,categories_tags,serving_quantity,image_front_small_url';
async function offLookup(code){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),9000);
 try{const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${OFFF}&lc=it`,{signal:ctl.signal});if(!r.ok)return null;const j=await r.json();return j&&j.status===1&&j.product?j.product:null}catch{return null}finally{clearTimeout(t)}}
const CATS=[['bevanda',/beverages|waters|sodas|juices|drinks/],['formaggio',/cheeses/],['latticino',/yogurts|milks|dairies|desserts-lactes/],['salumi',/hams|sausages|charcuterie|salami|prepared-meats/],['carne',/meats|poultr/],['pesce',/fishes|seafood|tunas/],['uova',/eggs/],['barretta',/bars/],['integratore',/supplements|protein-powders/],['cereali colazione',/breakfast-cereals|mueslis|flakes/],['pasta e riso',/pastas|rices/],['pane e sostituti',/breads|crackers|rusks|biscottes|crispbreads/],['biscotti e dolci',/biscuits|cakes|chocolates|sweets|confectioner|candies|spreads/],['snack salato',/salty-snacks|chips|crisps/],['olio e grassi',/oils|fats|butters/],['condimento',/sauces|condiments|dressings/],['legumi',/legumes|pulses|beans|chickpeas|lentils/],['frutta e verdura',/fruits|vegetables/],['piatto pronto',/meals|prepared/],['surgelato',/frozen/]];
const ALL={'en:milk':'latte','en:gluten':'glutine','en:nuts':'frutta a guscio','en:peanuts':'arachidi','en:soybeans':'soia','en:eggs':'uova','en:fish':'pesce','en:crustaceans':'crostacei','en:molluscs':'molluschi','en:sesame-seeds':'sesamo','en:celery':'sedano','en:mustard':'senape','en:lupin':'lupini','en:sulphur-dioxide-and-sulphites':'solfiti'};
function fromOFF(code,pr){const nu=pr.nutriments||{},g=k=>n(nu[k+'_100g']),tags=k=>Array.isArray(pr[k])?pr[k]:[];
 const nome=String(pr.product_name_it||pr.product_name||'').trim().slice(0,80),cats=tags('categories_tags').join(' '),lab=tags('labels_tags').join(' '),an=tags('ingredients_analysis_tags');
 const kcal=g('energy-kcal')||(g('energy')?g('energy')/4.184:0);
 if(!kcal&&!g('proteins')&&!g('carbohydrates')&&!/acqua|water/i.test(nome+cats))return{nome};
 const add=[...new Set(tags('additives_tags').map(a=>ecode(String(a).replace(/^\w\w:/,''))).filter(Boolean))];
 const cat=(CATS.find(c=>c[1].test(cats))||['altro'])[0],liquido=cat==='bevanda'||/^en:waters/.test(cats);
 return{id:uid(),ean:code,nome:nome||'Prodotto '+code,marca:String(pr.brands||'').split(',')[0].trim().slice(0,40),cat,liquido,porz:n(pr.serving_quantity)||(liquido?250:30),
  per100:{kcal:Math.round(kcal),grassi:r1(g('fat')),saturi:r1(g('saturated-fat')),carboidrati:r1(g('carbohydrates')),zuccheri:r1(g('sugars')),fibre:r1(g('fiber')),proteine:r1(g('proteins')),sale:Math.round(g('salt')*100)/100},
  fv:n(nu['fruits-vegetables-nuts-estimate-from-ingredients_100g']),ingr:String(pr.ingredients_text_it||pr.ingredients_text||'').slice(0,500),add:add.slice(0,30),
  nova:Math.max(1,Math.min(4,r0(pr.nova_group)||3)),bio:/organic|bio/.test(lab),allerg:tags('allergens_tags').map(a=>ALL[a]||String(a).replace(/^\w\w:/,'')).slice(0,14),
  vegano:an.includes('en:vegan'),veget:an.includes('en:vegetarian')||an.includes('en:vegan'),slatt:/lactose-free|no-lactose|senza-lattosio/.test(lab),sglut:/gluten-free|no-gluten|senza-glutine/.test(lab),
  dolc:add.some(a=>/^E9(50|51|52|54|55|59|60|61|62|69)/.test(a)),ig:'',nsOff:/^[a-e]$/.test(pr.nutriscore_grade||'')?pr.nutriscore_grade.toUpperCase():'',
  img:/^https:\/\//.test(pr.image_front_small_url||'')?pr.image_front_small_url:'',catTags:tags('categories_tags').slice(-4),pop:n(pr.unique_scans_n),fonte:'off',nota:'',ts:Date.now(),n:1,comprato:false,pref:false}}
FX.scanCode=async(code,file)=>{code=validEan(code)||'';SC.files=file?[file]:[];SC.ean=code;SC.hint='';SC.miss=false;
 const ex=code&&S.prodotti.list.find(p=>p.ean===code);
 if(ex){ex.ts=Date.now();ex.n=(ex.n||1)+1;save('prodotti');openProd(ex.id,true);return}
 if(code&&FX.web){sheet('Cerco il prodotto',`<div class="empty">${tile('search',C.indigo,'xl')}<p><span class="spin"></span> Cerco ${esc(code)} su Open Food Facts…</p></div>`);
  const pr=await offLookup(code);if(pr){const p=fromOFF(code,pr);if(p.per100){addProd(p);openProd(p.id,true);return}SC.hint=p.nome}SC.miss=true}
 newSheet()};
inCam.addEventListener('change',e=>onScan(e.target.files[0]));
inGal.addEventListener('change',e=>onScan(e.target.files[0]));
const addLab=e=>{const fs=[...e.target.files];if(!fs.length)return;SC.files=SC.files.concat(fs).slice(0,5);newSheet()};
inLab.addEventListener('change',addLab);inLabG.addEventListener('change',addLab);
let thumbs=[];
function newSheet(){thumbs.forEach(u=>URL.revokeObjectURL(u));thumbs=SC.files.map(f=>URL.createObjectURL(f));
 sheet('Nuovo prodotto',`<div class="card"><div class="sum"><div><div class="tiny muted">${SC.ean?'Codice a barre':'Codice a barre non letto'}</div><b class="num" style="font-size:19px">${SC.ean?esc(SC.ean):'Lo cerco nella foto'}</b></div>${tile('scan',C.indigo,'lg')}</div>
 <p class="small" style="margin:12px 0 0">${SC.miss?'Non è ancora su Open Food Facts'+(SC.hint?' con i valori completi':'')+'.':'Prodotto nuovo per me.'} Fotografa <b>la tabella dei valori nutrizionali</b> e <b>gli ingredienti</b> (anche in una foto sola, se ci stanno), poi premi Analizza.</p>
 <div class="thumbs">${thumbs.map((x,i)=>`<img src="${x}" alt="Foto ${i+1}">`).join('')}</div>
 <div class="btns"><button class="btn tint sm" data-act="fxLab">${ic('camera',18)} Scatta etichetta</button><button class="btn tint sm" data-act="fxLabG">${ic('image',18)} Galleria</button></div></div>
 <div class="btns"><button class="btn wide" data-act="fxAnalyze">${ic('spark',18)} Analizza ${SC.files.length} ${SC.files.length===1?'foto':'foto'}</button></div>
 ${nameBox()}`)}
const nameBox=()=>`<div class="ghead">Etichetta non a portata di mano?</div><div class="card"><input type="text" id="fxName" value="${esc(SC.hint||'')}" placeholder="Es. yogurt greco 0% Fage 170 g"><div class="btns"><button class="btn gray sm" data-act="fxEstimate">${ic('search',18)} Stima dal nome</button></div><p class="tiny muted" style="margin:8px 0 0">Valori stimati da prodotti simili: meno precisi dell’etichetta, li segno come “stimati”.</p></div>`;
A.fxByName=()=>{SC.files=[];SC.ean='';SC.hint='';sheet('Cerca per nome',nameBox())};
A.fxAnalyze=async b=>{if(!SC.files.length)return toast('Aggiungi almeno una foto');busy(b,true,'Leggo l’etichetta…');
 const pr=`Sei un tecnologo alimentare. Dalle foto di un prodotto confezionato (codice a barre, fronte, tabella nutrizionale, ingredienti) estrai i dati IN MODO FEDELE all'etichetta, in italiano. Valori per 100 g (per 100 ml se è una bevanda). Se la tabella non si vede, stima da prodotti simili e metti "fonte":"stima". Riporta solo additivi presenti negli ingredienti (in codice E, anche se in etichetta c'è il nome). Classifica NOVA 1-4 e indice glicemico indicativo.
Codice letto: ${SC.ean||'non letto: se nella foto si leggono le cifre sotto il codice a barre riportale in "ean"'}.
Rispondi solo JSON: ${AIP}`;
 try{const r=await aiJson(pr,{images:SC.files.slice(0,4)});const p=fromAI(r,SC.ean,'etichetta');addProd(p);openProd(p.id,true)}catch(e){busy(b,false);toast(aiErr(e))}};
A.fxEstimate=async b=>{const q=$('#fxName')?.value.trim();if(!q)return toast('Scrivi il nome del prodotto');busy(b,true,'Stimo…');
 try{const r=await aiJson(`Sei un tecnologo alimentare. Stima i valori di questo prodotto venduto in Italia: "${q}". Usa i valori tipici della categoria (o del prodotto, se lo conosci bene). Metti "fonte":"stima". Valori per 100 g (100 ml se bevanda).\nRispondi solo JSON: ${AIP}`,{});const p=fromAI(r,SC.ean,'stima');addProd(p);openProd(p.id,true)}catch(e){busy(b,false);toast(aiErr(e))}};

/* ---------- scheda prodotto ---------- */
function openProd(id,fresh){const p=getP(id);if(!p)return;sheet(p.nome,prodHTML(p));if(fresh){const s=score(p);toast(`${QUIP(s.perTe)} ${s.perTe}/100`)}}
function portion(p,g){const x=p.per100,k=n(g)/100,t=targets(today()),kc=x.kcal*k,walk=Math.round(kc/Math.max(2.5,n(S.profilo.peso)*.05));
 return`<div class="split" style="margin-top:10px"><div><b class="num">${fmt(kc)}</b><span>kcal</span></div><div><b class="num">${r1s(x.proteine*k)} g</b><span>proteine</span></div><div><b class="num">${r1s(x.carboidrati*k)} g</b><span>carboidrati</span></div></div>
 <p class="tiny muted" style="margin:8px 0 0">${t.kcal?`Il ${Math.round(kc/t.kcal*100)}% delle calorie di oggi`:''}${walk>0?` · circa ${walk} minuti di camminata per smaltirle`:''} · grassi ${r1s(x.grassi*k)} g · zuccheri ${r1s(x.zuccheri*k)} g</p>`}
function prodHTML(p){const s=score(p),g=grade(s.perTe),u=p.liquido?'ml':'g',lv=levels(p);
 const bad=lv.filter(r=>r.neg&&r.k>=2),good=lv.filter(r=>r.k<=1);
 const addR=(p.add||[]).map(c=>({c,a:ADD[c]})),addBad=addR.filter(x=>x.a&&x.a[1]>=2);
 const row=r=>`<div class="nv"><span class="dot" style="background:${LV[r.k]}"></span><span class="main">${r.l} <span class="tiny muted">${r.neg?NEGT[r.k]:POST[r.k]}</span></span><span class="v">${r1s(r.v)} ${r.u}</span></div>`;
 return`<div class="phead">${dial(s.perTe,g[1],'per te')}<div class="main" style="flex:1">${p.img?`<img src="${esc(p.img)}" alt="" style="width:52px;height:52px;object-fit:contain;border-radius:12px;background:#fff;display:block;margin-bottom:6px">`:''}<div class="tiny muted">${esc(p.marca||p.cat)}</div><h3 style="font-size:20px;line-height:1.2">${esc(p.nome)}</h3>
  <div class="ns" role="img" aria-label="Nutri-Score ${s.L}">${'ABCDE'.split('').map(l=>`<span class="${l===s.L?'on':''}" style="background:${NSC[l][0]};color:${NSC[l][1]}">${l}</span>`).join('')}</div>
  <div class="badges"><span class="badge">Generale ${s.gen}/100</span><span class="badge">NOVA ${p.nova}</span>${p.bio?'<span class="badge ok">Bio</span>':''}${p.fonte==='stima'?'<span class="badge warn">Valori stimati</span>':''}${p.fonte==='off'?'<span class="badge">Open Food Facts</span>':''}</div></div></div>
 <div class="verdict" style="background:${s.viol.length?C.red:g[1]}">${ic(s.perTe>=50&&!s.viol.length?'check':'warn',22)}<span>${esc(verdict(s))}</span></div>
 ${s.viol.map(v=>`<div class="warnrow">${tile('shield',C.red)}<span>${esc(v)}</span></div>`).join('')}
 ${s.why.concat(s.soft).map(v=>`<div class="warnrow soft">${tile(flags().size?'heart':'warn',C.orange)}<span>${esc(v)}</span></div>`).join('')}
 <div class="ghead">Porzione</div><div class="card"><div class="porz"><input type="number" id="fxPor" data-id="${esc(p.id)}" inputmode="decimal" value="${r0(p.porz)}" aria-label="Grammi"><span class="muted">${u}</span><span class="tiny muted" style="margin-left:auto">${fmt(p.per100.kcal)} kcal per 100 ${u}</span></div><div id="fxPorBox">${portion(p,p.porz)}</div></div>
 <div class="pact">
  <button class="${p.comprato?'on':''}" data-act="fxBuy" data-id="${esc(p.id)}">${tile('spesa',p.comprato?C.green:C.gray)}${p.comprato?'In casa':'L’ho comprato'}</button>
  <button class="${p.pref?'on':''}" data-act="fxPref" data-id="${esc(p.id)}">${tile('star',p.pref?C.yellow:C.gray)}${p.pref?'Preferito':'Preferito?'}</button>
  <button data-act="fxEat" data-id="${esc(p.id)}">${tile('check',C.blue)}Mangiato ora</button>
  <button data-act="fxCompose" data-id="${esc(p.id)}">${tile('spark',C.yellow)}Piatti con questo</button>
  <button data-act="fxToList" data-id="${esc(p.id)}">${tile('list',C.teal)}Alla spesa</button>
  <button data-act="fxBetter" data-id="${esc(p.id)}">${tile('leaf',C.mint)}Alternative</button></div>
 <div id="fxBetter"></div>
 ${bad.length||addBad.length?`<div class="ghead">Difetti</div><div class="card" style="padding:4px 16px">${bad.map(row).join('')}${addBad.map(x=>`<div class="nv"><span class="dot" style="background:${RISK[x.a[1]][1]}"></span><span class="main">${esc(x.a[0])} <span class="tiny muted">${esc(x.c)}</span></span><span class="v">${RISK[x.a[1]][0]}</span></div>`).join('')}</div>`:''}
 ${good.length||(!p.add.length&&p.fonte!=='stima')?`<div class="ghead">Qualità</div><div class="card" style="padding:4px 16px">${good.map(row).join('')}${!p.add.length&&p.fonte!=='stima'?`<div class="nv"><span class="dot" style="background:var(--green)"></span><span class="main">Senza additivi</span></div>`:''}</div>`:''}
 ${addR.length?`<details style="margin:14px 4px 0"><summary>Tutti gli additivi (${addR.length})</summary>${addR.map(x=>`<div class="nv"><span class="dot" style="background:${x.a?RISK[x.a[1]][1]:'var(--ink3)'}"></span><span class="main">${esc(x.a?x.a[0]:'Additivo')} <span class="tiny muted">${esc(x.c)}</span></span><span class="v tiny">${x.a?RISK[x.a[1]][0]:'non classificato'}</span></div>`).join('')}</details>`:''}
 ${p.ingr?`<details style="margin:10px 4px 0"><summary>Ingredienti</summary><p>${esc(p.ingr)}</p></details>`:''}
 ${p.nota?`<div class="note blue small">${esc(p.nota)}</div>`:''}
 <p class="tiny muted" style="margin:14px 4px 0">Punteggio stile Yuka: 60% valori nutrizionali (Nutri-Score), 30% additivi, 10% bio. “Per te” aggiunge salute, paletti e obiettivo. È una guida, non un giudizio medico.${p.ean?' Codice '+esc(p.ean)+'.':''}</p>
 <div class="btns"><button class="btn red" data-act="fxDel" data-id="${esc(p.id)}">${ic('trash',18)} Elimina dallo storico</button></div>`}
const reopen=id=>{const y=$('#shB').scrollTop;openProd(id);$('#shB').scrollTop=y};
A.fxOpen=b=>openProd(b.dataset.id);
A.fxBuy=b=>{const p=getP(b.dataset.id);if(!p)return;p.comprato=!p.comprato;save('prodotti');reopen(p.id);toast(p.comprato?'Segnato come “in casa”: lo uso per comporre i piatti':'Tolto da “in casa”')};
A.fxPref=b=>{const p=getP(b.dataset.id);if(!p)return;p.pref=!p.pref;save('prodotti');reopen(p.id)};
A.fxDel=b=>{S.prodotti.list=S.prodotti.list.filter(p=>p.id!==b.dataset.id);save('prodotti');closeSheet();toast('Prodotto eliminato')};
A.fxToList=b=>{const p=getP(b.dataset.id);if(!p)return;const key='p-'+p.id;if(S.spesa.items.some(i=>i.key===key))return toast('È già nella lista');S.spesa.items.push({key,nome:p.nome+(p.marca?' · '+p.marca:''),g:0,rep:reparto(norm(p.nome)),manuale:true,preso:false});save('spesa');toast('Aggiunto alla lista della spesa')};
const pastoNow=()=>{const h=nowHM();return h<'10:30'?'Colazione':h<'15:00'?'Pranzo':h<'18:30'?'Spuntino':'Cena'};
A.fxEat=b=>{const p=getP(b.dataset.id);if(!p)return;const g=n($('#fxPor')?.value)||p.porz,k=g/100,x=p.per100,d=today(),dd=day(d);
 dd.voci.push({id:uid(),ora:nowHM(),pasto:pastoNow(),nome:`${p.nome} ${r0(g)} ${p.liquido?'ml':'g'}`,kcal:r0(x.kcal*k),p:r0(x.proteine*k),c:r0(x.carboidrati*k),f:r0(x.grassi*k),fonte:'manuale'});
 if(p.liquido&&!/birr|vino|alcol|spritz|liquor/.test((p.nome+' '+p.cat).toLowerCase()))dd.ml=n(dd.ml)+g;
 dd.voci.sort((a,c)=>a.ora<c.ora?-1:1);saveDay(d);p.porz=g;save('prodotti');closeSheet();const t=targets(d),rest=t.kcal-totDay(d).kcal;toast(`Registrato: ${fmt(x.kcal*k)} kcal. ${rest>=0?'Ne restano '+fmt(rest):'Sei sopra di '+fmt(-rest)}`)};
A.fxBetter=async b=>{const p=getP(b.dataset.id);if(!p)return;const s=score(p),box=$('#fxBetter');
 const loc=S.prodotti.list.filter(x=>x.id!==p.id&&x.cat===p.cat).map(x=>({x,v:score(x).perTe})).filter(o=>o.v>s.perTe+5).sort((a,c)=>c.v-a.v).slice(0,3);
 busy(b,true,'');let ai=[];
 try{const r=await aiJson(`Sei un nutrizionista italiano, concreto. L'utente ha scansionato "${p.nome}"${p.marca?' di '+p.marca:''} (categoria ${p.cat}; per 100 ${p.liquido?'ml':'g'}: ${r0(p.per100.kcal)} kcal, zuccheri ${p.per100.zuccheri} g, grassi saturi ${p.per100.saturi} g, sale ${p.per100.sale} g, proteine ${p.per100.proteine} g, fibre ${p.per100.fibre} g; punteggio ${s.perTe}/100). Obiettivo: dimagrire mantenendo i muscoli.
${FX.ctx()}
Suggerisci 3 alternative più sane dello stesso tipo, facili da trovare nei supermercati italiani (Eurospin, Lidl, Aldi, Esselunga, Famila…). Indica il tipo di prodotto e cosa guardare in etichetta; nomina una marca solo se sei sicuro che esista. Rispondi solo JSON: {"alternative":[{"nome":"…","perche":"una frase","cerca":"cosa controllare in etichetta"}]}`);ai=(Array.isArray(r?.alternative)?r.alternative:[]).slice(0,3)}catch(e){toast(aiErr(e))}
 busy(b,false);if(!box)return;
 box.innerHTML=`<div class="ghead">Alternative migliori</div>${loc.length?`<div class="list">${loc.map(o=>prow(o.x)).join('')}</div><div class="gfoot">Già nel tuo storico, con punteggio più alto.</div>`:''}
 ${ai.length?`<div class="card" style="margin-top:10px;padding:4px 16px">${ai.map(a=>`<div class="nv"><span class="main"><b>${esc(a.nome)}</b><div class="small muted">${esc(a.perche||'')}</div>${a.cerca?`<div class="tiny" style="color:var(--blue);margin-top:2px">In etichetta: ${esc(a.cerca)}</div>`:''}</span></div>`).join('')}</div><div class="gfoot">Suggerimenti indicativi: scansionali per vedere il punteggio vero.</div>`:''}`;
 box.scrollIntoView({behavior:'smooth',block:'start'})};

/* ---------- vista Scansiona ---------- */
const BCSVG=(()=>{const w=[3,1,2,1,4,1,1,3,2,1,1,2,3,1,2,4,1,1,2,1,3,2,1,1,3,1,2];let x=0,r='';w.forEach((v,i)=>{if(i%2===0)r+=`<rect x="${x.toFixed(1)}" y="8" width="${(v*2.4).toFixed(1)}" height="64" rx="1"/>`;x+=v*2.4});return`<svg class="bc" viewBox="-6 0 ${(x+12).toFixed(0)} 84" aria-hidden="true"><g fill="#fff" opacity=".22">${r}</g><rect x="-6" y="38" width="${(x+12).toFixed(0)}" height="3" rx="1.5" fill="#ff6b6b" opacity=".9"/></svg>`})();
function prow(p){const s=score(p),g=grade(s.perTe);return`<button class="row prow" data-act="fxOpen" data-id="${esc(p.id)}"><span class="sc" style="background:${s.viol.length?C.red:g[1]}">${s.perTe}</span><div class="main"><div>${esc(p.nome)}</div><div class="tiny muted">${esc(p.marca||p.cat)} · ${fmt(p.per100.kcal)} kcal/100 ${p.liquido?'ml':'g'}${p.fonte==='stima'?' · stimato':''}</div></div>${p.comprato?`<span style="color:var(--green)" title="In casa">${ic('spesa',18)}</span>`:''}${p.pref?`<span style="color:${C.yellow}" title="Preferito">${ic('star',18)}</span>`:''}${ic('chev',16)}</button>`}
function listHTML(){const f=UI.fxf||'tutti',q=(UI.fxq||'').toLowerCase().trim(),L=S.prodotti.list;
 const R=L.map(p=>({p,s:score(p)})).filter(({p,s})=>(f==='tutti'||(f==='casa'&&p.comprato)||(f==='pref'&&p.pref)||(f==='top'&&s.perTe>=75)||(f==='no'&&s.perTe<25))&&(!q||(p.nome+' '+p.marca+' '+p.cat).toLowerCase().includes(q))).sort((a,b)=>b.p.ts-a.p.ts);
 return R.length?`<div class="list" style="margin-top:10px">${R.slice(0,150).map(x=>prow(x.p)).join('')}</div>`:`<div class="card empty" style="margin-top:10px">${tile('scan',C.indigo,'xl')}<p style="margin:0">${L.length?'Nessun prodotto con questo filtro.':'Ancora niente. Il primo codice a barre è il più difficile.'}</p></div>`}
VIEWS.scan=()=>{const L=S.prodotti.list,f=UI.fxf||'tutti',sc=L.map(p=>score(p).perTe),avg=L.length?Math.round(sc.reduce((a,v)=>a+v,0)/L.length):0;
 return head('Scansiona','Il tuo Yuka personale')+`
 <div class="grid two"><div>
 <div class="scanhero">${BCSVG}<h2>Cosa c’è dentro?</h2><p>Inquadra il codice a barre${FX.web?', lo cerco su Open Food Facts':''}: punteggio, calorie e se fa per te${pal().size||flags().size?', paletti e salute compresi':''}.</p>
  <div class="btns"><button class="btn" data-act="fxScan">${ic('camera',18)} Scansiona</button><button class="btn ghost" data-act="fxScanGal">${ic('image',18)} Galleria</button><button class="btn ghost" data-act="fxByName">${ic('search',18)} Per nome</button></div></div>
 <div class="stats"><div><b>${L.length}</b><span>prodotti</span></div><div><b style="color:${avg?grade(avg)[1]:'inherit'}">${avg||'—'}</b><span>punteggio medio</span></div><div><b>${L.filter(p=>p.comprato).length}</b><span>in casa</span></div></div>
 <p class="tiny muted" style="margin:10px 4px 0">${FX.web?'Dati da Open Food Facts, il database libero dei prodotti alimentari. Se un prodotto manca, basta una foto dell’etichetta.':'La prima volta mi serve anche la foto dell’etichetta (valori e ingredienti). Da lì in poi il prodotto lo riconosco al volo dal codice.'}</p>
 ${L.length?`<div class="btns"><button class="btn tint wide" data-act="fxCompose">${ic('spark',18)} Componi un piatto con i tuoi prodotti</button></div>`:''}
 </div><div>
 <h2 style="margin-top:4px">Storico</h2>
 <input type="text" id="fxQ" placeholder="Cerca per nome, marca o categoria" value="${esc(UI.fxq||'')}" aria-label="Cerca">
 <div class="pick" style="margin-top:10px">${[['tutti','Tutti'],['casa','In casa'],['pref','Preferiti'],['top','Ottimi'],['no','Da evitare']].map(([k,l])=>`<button class="chip ${f===k?'on':''}" data-act="fxF" data-f="${k}">${l}</button>`).join('')}</div>
 <div id="fxList">${listHTML()}</div>
 </div></div>`};
A.fxF=b=>{UI.fxf=b.dataset.f;render()};

/* ---------- componi piatti ---------- */
const SH={Colazione:.22,Pranzo:.33,Spuntino:.1,Cena:.3,'Pre-allenamento':.08,'Post-allenamento':.1};
const TIPI=['Colazione','Pranzo','Spuntino','Cena'];
function slotKcal(d,tipo){const m=S.piani[d]?.pasti?.find(x=>x.tipo===tipo&&!x.fisso);if(m){const k=sumIng(m.ingredienti).kcal;if(k)return Math.round(k/10)*10}
 const t=targets(d),tot=slots(d).reduce((a,s)=>a+(SH[s[0]]||.1),0)||1;return Math.round(t.kcal*(SH[tipo]||.1)/tot/10)*10}
const slotOra=(d,tipo)=>slots(d).find(s=>s[0]===tipo)?.[1]||({Colazione:'07:30',Pranzo:'13:00',Spuntino:'16:30',Cena:'20:30'})[tipo]||'13:00';
function dayChips(sel,act){return`<div class="pick">${Array.from({length:7},(_,i)=>addD(today(),i)).map((x,i)=>`<button class="chip ${x===sel?'on':''}" data-act="${act}" data-d="${x}">${i===0?'Oggi':i===1?'Domani':G[wd(x)]+' '+(+x.slice(8))}</button>`).join('')}</div>`}
function altCard(m,btns){const s=sumIng(m.ingredienti);return`<div class="opt"><div class="sum"><div class="main"><div class="tiny muted">${esc(m.tipo)}${m.minuti?' · '+r0(m.minuti)+' min':''}${m.attrezzo?' · '+esc(m.attrezzo):''}</div><h3 style="margin-top:2px">${esc(m.nome)}</h3></div><div style="text-align:right"><div style="font-size:20px;font-weight:700" class="num">${fmt(s.kcal)}</div><div class="tiny muted">kcal</div></div></div>
 <table class="ing">${m.ingredienti.map(g=>`<tr><td>${esc(g.nome)}</td><td>${r0(g.g)} g</td><td>${r0(g.kcal)} kcal</td></tr>`).join('')}</table>
 <div class="tiny muted num" style="margin-top:6px">P ${fmt(s.p)} g · C ${fmt(s.c)} g · G ${fmt(s.f)} g</div>
 ${m.procedimento?`<details><summary>Come si prepara</summary><p>${esc(m.procedimento)}</p></details>`:''}<div class="btns">${btns}</div></div>`}
A.fxCompose=b=>{const d=b?.dataset?.d||today();UI.fxc={d,tipo:d===today()?pastoNow():'Pranzo',home:false,prod:b?.dataset?.id||'',req:'',L:null};if(UI.fxc.tipo==='Spuntino'&&nowHM()>'18:30')UI.fxc.tipo='Cena';compSheet()};
function compSheet(){const c=UI.fxc,k=slotKcal(c.d,c.tipo),pr=c.prod&&getP(c.prod),home=S.prodotti.list.filter(p=>p.comprato).length;
 sheet('Componi un piatto',`${dayChips(c.d,'fxCD')}
 <div class="seg" style="margin-top:10px">${TIPI.map(t=>`<button class="${t===c.tipo?'on':''}" data-act="fxCT" data-t="${t}">${t}</button>`).join('')}</div>
 <div class="card" style="margin-top:12px"><div class="sum"><div><div class="tiny muted">Obiettivo per questo pasto</div><b class="num" style="font-size:24px">${fmt(k)} kcal</b></div>${tile('flame',C.orange,'lg')}</div>
 ${pr?`<div class="note blue small">Con dentro: <b>${esc(pr.nome)}</b><button class="lnk" data-act="fxCNoProd">togli</button></div>`:''}
 <div class="chips" style="margin-top:12px"><button class="chip ${c.home?'on':''}" data-act="fxCHome">${ic('spesa',16)}Solo cose che ho in casa${home?` (${home})`:''}</button></div>
 <label class="field" style="padding:12px 0 0"><span>Ti va qualcosa in particolare?</span><input type="text" id="fxReq" value="${esc(c.req)}" placeholder="Es. qualcosa di caldo, piccante, senza cucinare"></label>
 <div class="btns"><button class="btn wide" data-act="fxCGo">${ic('spark',18)} Proponimi 3 piatti</button></div>
 <p class="tiny muted" style="margin:8px 0 0">Uso dieta, paletti, salute e i prodotti che hai scansionato.</p></div>
 <div id="fxRes">${c.L?c.L.map((m,j)=>altCard(m,`<button class="btn sm" data-act="fxCPlan" data-j="${j}">Metti nel piano</button><button class="btn tint sm" data-act="fxCEat" data-j="${j}">L’ho mangiato</button>`)).join(''):''}</div>`)}
const keepReq=()=>{const v=$('#fxReq');if(v&&UI.fxc)UI.fxc.req=v.value};
A.fxCD=b=>{keepReq();UI.fxc.d=b.dataset.d;UI.fxc.L=null;compSheet()};
A.fxCT=b=>{keepReq();UI.fxc.tipo=b.dataset.t;UI.fxc.L=null;compSheet()};
A.fxCHome=()=>{keepReq();UI.fxc.home=!UI.fxc.home;compSheet()};
A.fxCNoProd=()=>{keepReq();UI.fxc.prod='';compSheet()};
A.fxCGo=async b=>{keepReq();const c=UI.fxc,t=targets(c.d),k=slotKcal(c.d,c.tipo),f=k/(t.kcal||1),pr=c.prod&&getP(c.prod),ora=slotOra(c.d,c.tipo);
 if(c.home&&!S.prodotti.list.some(p=>p.comprato))return toast('Segna prima qualche prodotto come “in casa” dallo storico');
 const hint=`Crea TRE alternative diverse per ${c.tipo} alle ${ora} (tre oggetti in "pasti", tutti di tipo ${c.tipo}), ognuna da circa ${k} kcal: una velocissima, una sfiziosa, una diversa dal solito. ${c.home?`Usa SOLO questi prodotti che l'utente ha in casa, più basi da dispensa (olio, sale, spezie, aceto) e verdure comuni: ${libCtx(true,40)}.`:'Se puoi usa i prodotti salvati dall\'utente.'} ${pr?`Ogni piatto deve contenere ${pr.nome}${pr.marca?' ('+pr.marca+')':''}.`:''} ${c.req?'Richiesta: '+c.req:''}`;
 busy(b,true,'Cucino idee…');
 try{const r=await aiJson(genPrompt(c.d,{only:[c.tipo],kcal:k*3,prot:t.prot*f*3,carb:t.carb*f*3,fat:t.fat*f*3,hint}),{cache:false});
  const L=cleanMeals(r?.pasti).slice(0,3);if(!L.length)throw{code:'invalid_json'};
  L.forEach(m=>{m.tipo=c.tipo;m.ora=ora;const s=sumIng(m.ingredienti).kcal;if(s&&Math.abs(1-k/s)>.03)scaleMeal(m,k/s)});c.L=L;compSheet();$('#fxRes')?.scrollIntoView({behavior:'smooth'})}
 catch(e){busy(b,false);toast(aiErr(e))}};
function putInPlan(d,m){let pl=S.piani[d];if(!pl)pl=S.piani[d]={pasti:[],nota:'',hint:'',gen:Date.now()};const i=pl.pasti.findIndex(x=>x.tipo===m.tipo&&!x.mangiato&&!x.fisso);if(i>=0)pl.pasti[i]=m;else pl.pasti.push(m);pl.pasti.sort((a,b)=>a.ora<b.ora?-1:1);save('piani')}
A.fxCPlan=b=>{const c=UI.fxc,m=structuredClone(c.L[+b.dataset.j]);putInPlan(c.d,m);closeSheet();toast(`${m.tipo} di ${c.d===today()?'oggi':GL[wd(c.d)]} sistemato`)};
function logMeal(m){const s=sumIng(m.ingredienti),d=today(),dd=day(d);dd.voci.push({id:uid(),ora:nowHM(),pasto:m.tipo,nome:m.nome,kcal:r0(s.kcal),p:r0(s.p),c:r0(s.c),f:r0(s.f),fonte:'piano'});dd.voci.sort((a,c)=>a.ora<c.ora?-1:1);saveDay(d);return s}
A.fxCEat=b=>{const s=logMeal(UI.fxc.L[+b.dataset.j]);closeSheet();toast(`Registrato: ${fmt(s.kcal)} kcal`)};
/* alternative a un pasto del piano (sostituisce "Cambia piatto") */
A.swap=async b=>{const d=b.dataset.d,i=+b.dataset.i,pl=S.piani[d],m=pl?.pasti[i];if(!m)return;
 if(m.fisso)return toast('È una tua voglia: la cambi da “Ho voglia di…”');
 const s=sumIng(m.ingredienti);busy(b,true,'Cerco…');
 try{const r=await aiJson(genPrompt(d,{only:[m.tipo],kcal:s.kcal*3,prot:s.p*3,carb:s.c*3,fat:s.f*3,hint:`Crea TRE alternative DIVERSE da "${m.nome}" per ${m.tipo} alle ${m.ora} (tre oggetti in "pasti"), stesso luogo (${m.dove||'casa'}) e stessi vincoli, ognuna da circa ${r0(s.kcal)} kcal: una velocissima, una sfiziosa, una diversa dal solito.`}),{cache:false});
  const L=cleanMeals(r?.pasti).slice(0,3);if(!L.length)throw{code:'invalid_json'};
  L.forEach(x=>{x.ora=m.ora;x.tipo=m.tipo;const k=sumIng(x.ingredienti).kcal;if(k&&Math.abs(1-s.kcal/k)>.03)scaleMeal(x,s.kcal/k)});
  UI.fxAlt={d,i,L};busy(b,false);sheet('Alternative',`<p class="small muted" style="margin:0">Stesse calorie di “${esc(m.nome)}”, circa ${fmt(s.kcal)} kcal.</p>${L.map((x,j)=>altCard(x,`<button class="btn sm" data-act="fxAltPick" data-j="${j}">Scelgo questa</button>`)).join('')}`)}
 catch(e){busy(b,false);toast(aiErr(e))}};
A.fxAltPick=b=>{const a=UI.fxAlt,pl=S.piani[a?.d];if(!pl)return;pl.pasti[a.i]=a.L[+b.dataset.j];save('piani');closeSheet();toast('Piatto cambiato')};

/* ---------- ho voglia di… ---------- */
const VOG=[['Sushi','bowl',C.red],['Pizza','pizza',C.orange],['Burger King','burger',C.brown],['McDonald’s','burger',C.yellow],['Kebab','burger',C.orange],['Poke','bowl',C.mint],['Cinese','bowl',C.red],['Piadina','bar',C.yellow],['Gelato','cup',C.teal],['Aperitivo','glass',C.pink],['Dolce','star',C.purple],['Fritto','flame',C.orange]];
const LVC={Furba:C.green,Equilibrata:C.orange,'Mi lascio andare':C.pink};
function vMeal(v){return{tipo:v.tipo,ora:v.ora,dove:'fuori',attrezzo:'',prep:'al momento',minuti:0,nome:v.nome,procedimento:(v.trucchi||[]).join('\n'),ingredienti:structuredClone(v.ingredienti||[]),fisso:true,voglia:v.id}}
function planComp(d,tipo,K){const t=targets(d),slot=slotKcal(d,tipo),extra=Math.round(K-slot);
 if(extra<=0)return{comps:[],txt:'Rientra nel tuo pasto: niente da compensare.'};
 if(isCheat(d))return{comps:[],txt:'È il tuo cheat day: lo copre la banca della settimana.'};
 const same=Math.min(extra,Math.round(Math.max(0,t.kcal-slot)*.2/10)*10),rest=extra-same,comps=[];
 if(rest>0){comps.push({d,kcal:-rest});const nd=Math.min(4,Math.max(1,Math.ceil(rest/220))),per=Math.round(rest/nd/10)*10;let left=rest;for(let i=1;i<=nd;i++){const k=i===nd?left:per;comps.push({d:addD(d,i),kcal:k});left-=k}}
 const parts=[];if(same)parts.push(`gli altri pasti di quel giorno scendono di ~${fmt(same)} kcal`);if(rest)parts.push(comps.slice(1).map(c=>`${G[wd(c.d)]} −${fmt(c.kcal)}`).join(', ')+' kcal');
 return{comps,txt:'Compensazione: '+parts.join('; ')+'.'}}
const okcal=o=>o.voci.reduce((a,v)=>a+n(v.kcal),0)+n(o.bere?.kcal);
A.fxCrave=b=>{const d=b?.dataset?.d||today();UI.fxv={d,tipo:d===today()&&nowHM()<'15:00'?'Pranzo':'Cena',q:'',O:null};vSheet()};
function vSheet(){const v=UI.fxv,k=slotKcal(v.d,v.tipo),list=S.voglie.list.filter(x=>x.d>=today()).sort((a,b)=>a.d<b.d?-1:1);
 sheet('Ho voglia di…',`<p class="small muted" style="margin:0 0 12px">Dimmi cosa ti va: ti dico cosa prendere e sistemo il resto della settimana. Senso di colpa non incluso.</p>
 ${dayChips(v.d,'fxVD')}<div class="seg" style="margin-top:10px">${['Pranzo','Cena','Spuntino'].map(t=>`<button class="${t===v.tipo?'on':''}" data-act="fxVT" data-t="${t}">${t}</button>`).join('')}</div>
 <div class="bev" style="margin-top:12px">${VOG.map(([l,k2,c2],i)=>`<button class="${v.q===l?'sel':''}" data-act="fxVQ" data-i="${i}">${tile(k2,c2,'lg')}${esc(l)}</button>`).join('')}</div>
 <label class="field" style="padding:12px 0 0"><span>Oppure scrivilo tu</span><input type="text" id="fxVq" value="${esc(v.q)}" placeholder="Es. Old Wild West, panino col lampredotto, cannoli"></label>
 <div class="btns"><button class="btn wide" data-act="fxVGo">${ic('spark',18)} Cosa prendo?</button></div>
 <p class="tiny muted" style="margin:8px 0 0">Per quel pasto avresti circa ${fmt(k)} kcal${isCheat(v.d)?', ed è il tuo cheat day':''}.</p>
 <div id="fxRes">${v.O?v.O.map(vCard).join(''):''}</div>
 ${list.length?`<div class="ghead">In programma</div><div class="list">${list.map(x=>`<div class="row"><div class="main"><div>${esc(x.nome)}</div><div class="tiny muted">${esc(x.d===today()?'Oggi':GL[wd(x.d)])} · ${esc(x.tipo)} · ${fmt(x.kcal)} kcal</div></div><button class="btn red" data-act="fxVDel" data-id="${esc(x.id)}" aria-label="Rimuovi">${ic('trash',18)}</button></div>`).join('')}</div>`:''}`)}
function vCard(o,j){const v=UI.fxv,K=okcal(o),pc=planComp(v.d,v.tipo,K);
 return`<div class="opt"><div class="sum"><span class="lvl" style="background:${LVC[o.livello]||C.blue}">${esc(o.livello)}</span><b class="num" style="font-size:20px">${fmt(K)} kcal</b></div>
 <h3 style="margin-top:8px">${esc(o.nome)}</h3>
 <div style="margin-top:6px">${o.voci.map(x=>`<div class="nv"><span class="main">${esc(x.nome)}</span><span class="v">${fmt(x.kcal)} kcal</span></div>`).join('')}
 ${o.bere?.nome?`<div class="nv"><span style="color:var(--blue)">${ic('cup',18)}</span><span class="main">${esc(o.bere.nome)}</span><span class="v">${fmt(o.bere.kcal)} kcal</span></div>`:''}</div>
 ${o.trucchi.length?`<div class="tiny muted" style="margin-top:8px">Trucchi</div><ul class="small" style="margin:4px 0 0;padding-left:18px">${o.trucchi.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${o.evita.length?`<div class="tiny muted" style="margin-top:8px">Lascia stare</div><div class="small">${o.evita.map(esc).join(' · ')}</div>`:''}
 <div class="note blue small">${esc(pc.txt)}</div>
 <div class="btns"><button class="btn sm" data-act="fxVPick" data-j="${j}">Scelgo questa</button></div></div>`}
A.fxVD=b=>{UI.fxv.q=$('#fxVq')?.value||UI.fxv.q;UI.fxv.d=b.dataset.d;UI.fxv.O=null;vSheet()};
A.fxVT=b=>{UI.fxv.q=$('#fxVq')?.value||UI.fxv.q;UI.fxv.tipo=b.dataset.t;UI.fxv.O=null;vSheet()};
A.fxVQ=b=>{const l=VOG[+b.dataset.i][0];UI.fxv.q=l;const i=$('#fxVq');if(i)i.value=l;document.querySelectorAll('[data-act=fxVQ]').forEach(x=>x.classList.toggle('sel',x===b))};
A.fxVGo=async b=>{const v=UI.fxv;v.q=($('#fxVq')?.value||'').trim();if(!v.q)return toast('Dimmi di cosa hai voglia');
 const t=targets(v.d),slot=slotKcal(v.d,v.tipo),cheat=isCheat(v.d),maxK=Math.round((slot+(cheat?t.tdee*.35:.2*Math.max(0,t.kcal-slot)+4*220))/10)*10;
 busy(b,true,'Studio il menu…');
 const pr=`Sei un nutrizionista sportivo italiano, pratico e simpatico, mai moralista. L'utente ha voglia di: ${v.q}, per ${v.tipo} di ${GL[wd(v.d)]} ${v.d}.
${ctxProfilo()}
Per quel pasto normalmente avrebbe circa ${slot} kcal; può arrivare fino a circa ${maxK} kcal, perché il di più lo compensiamo negli altri pasti e nei giorni dopo.${cheat?' È il suo cheat day: niente sensi di colpa, ma senza esagerare.':''}
Proponi 3 opzioni dello stesso tipo di cibo: "Furba" (circa ${Math.round(slot*1.1)} kcal), "Equilibrata" (circa ${Math.round((slot+maxK)/2)} kcal), "Mi lascio andare" (circa ${maxK} kcal). Per le catene (Burger King, McDonald's, Old Wild West, Poke House…) usa prodotti reali del menu italiano con le kcal della loro tabella nutrizionale se le conosci, altrimenti stime realistiche. Per ogni voce indica i grammi indicativi. Includi sempre cosa bere (meglio acqua o bibite zero; se proponi birra o vino indica le kcal), 2-3 trucchi concreti e cosa lasciar stare. Rispetta paletti e salute.
Rispondi solo JSON: {"opzioni":[{"livello":"Furba","nome":"…","voci":[{"nome":"…","g":150,"kcal":0,"p":0,"c":0,"f":0}],"bere":{"nome":"Acqua frizzante 0,5 l","ml":500,"kcal":0},"trucchi":["…"],"evita":["…"]}]}`;
 try{const r=await aiJson(pr,{cache:false});
  const O=(Array.isArray(r?.opzioni)?r.opzioni:[]).map(o=>({livello:String(o.livello||'Opzione'),nome:String(o.nome||v.q).slice(0,80),voci:(Array.isArray(o.voci)?o.voci:[]).map(x=>({nome:String(x.nome||''),g:n(x.g),kcal:n(x.kcal),p:n(x.p),c:n(x.c),f:n(x.f)})).filter(x=>x.nome),bere:o.bere?{nome:String(o.bere.nome||''),ml:n(o.bere.ml),kcal:n(o.bere.kcal)}:null,trucchi:(Array.isArray(o.trucchi)?o.trucchi:[]).map(String).slice(0,4),evita:(Array.isArray(o.evita)?o.evita:[]).map(String).slice(0,4)})).filter(o=>o.voci.length).slice(0,3);
  if(!O.length)throw{code:'invalid_json'};v.O=O;vSheet();$('#fxRes')?.scrollIntoView({behavior:'smooth'})}
 catch(e){busy(b,false);toast(aiErr(e))}};
A.fxVPick=b=>{const v=UI.fxv,o=v.O[+b.dataset.j],K=okcal(o);
 S.voglie.list=S.voglie.list.filter(x=>!(x.d===v.d&&x.tipo===v.tipo));
 const pl=S.piani[v.d];if(pl)pl.pasti=pl.pasti.filter(m=>!(m.fisso&&m.tipo===v.tipo));
 const pc=planComp(v.d,v.tipo,K);
 const ing=o.voci.map(x=>({nome:x.nome,g:x.g,kcal:x.kcal,p:x.p,c:x.c,f:x.f}));if(o.bere?.nome)ing.push({nome:o.bere.nome,g:n(o.bere.ml),kcal:n(o.bere.kcal),p:0,c:0,f:0});
 const item={id:uid(),d:v.d,tipo:v.tipo,ora:slotOra(v.d,v.tipo),nome:`${v.q}: ${o.nome}`.slice(0,90),kcal:Math.round(K),ingredienti:ing,trucchi:o.trucchi,comp:pc.comps};
 S.voglie.list.push(item);S.voglie.list=S.voglie.list.filter(x=>x.d>=addD(today(),-14));save('voglie');
 if(pl){FX.afterGen(v.d);autoAlign(v.d,true);save('piani')}
 closeSheet();toast(`Fatto. ${pc.txt}`)};
A.fxVDel=b=>{const v=S.voglie.list.find(x=>x.id===b.dataset.id);if(!v)return;S.voglie.list=S.voglie.list.filter(x=>x!==v);save('voglie');
 const pl=S.piani[v.d];if(pl){pl.pasti=pl.pasti.filter(m=>m.voglia!==v.id);autoAlign(v.d,true);save('piani')}
 vSheet();toast('Voglia tolta. Se serve, rigenera i pasti di quel giorno')};

/* ---------- bevande e liquidi ---------- */
const BEV=[['Acqua 50 cl','drop',C.teal,500,0,0,1],['Caffè','coffee',C.brown,30,2,0,1],['Caffè zuccherato','coffee',C.brown,30,22,5,1],['Cappuccino','coffee',C.brown,150,90,7,1],['Tè o tisana','cup',C.green,250,0,0,1],['Coca-Cola 33 cl','cup',C.red,330,139,35,1],['Bibita zero 33 cl','cup',C.gray,330,1,0,1],['Succo 20 cl','cup',C.orange,200,90,20,1],['Tè freddo 50 cl','cup',C.yellow,500,150,36,1],['Energy drink 25 cl','bolt',C.indigo,250,115,27,1],['Shake proteico','bolt',C.blue,300,120,3,1],['Birra media 40 cl','glass',C.yellow,400,170,0,0],['Calice di vino','glass',C.pink,125,95,1,0],['Spritz','glass',C.orange,200,160,12,0],['Gin tonic','glass',C.mint,200,170,15,0]];
A.fxDrink=()=>sheet('Cosa hai bevuto?',`<div class="bev">${BEV.map((x,i)=>`<button data-act="fxBev" data-i="${i}">${tile(x[1],x[2],'lg')}<span>${esc(x[0])}</span><small>${x[4]} kcal</small></button>`).join('')}</div>
 <div class="ghead">Altro</div><div class="card"><input type="text" id="fxBn" placeholder="Nome (es. spremuta d’arancia)"><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px"><label><span class="tiny muted">ml</span><input type="number" id="fxBm" inputmode="numeric" value="250"></label><label><span class="tiny muted">kcal</span><input type="number" id="fxBk" inputmode="numeric" value="0"></label><label><span class="tiny muted">Zuccheri g</span><input type="number" id="fxBz" inputmode="decimal" value="0"></label></div><div class="btns"><button class="btn sm" data-act="fxBevC">Registra</button></div></div>
 <p class="tiny muted" style="margin:10px 4px 0">Valori medi indicativi. Acqua, tè, caffè e bibite contano nei liquidi, gli alcolici no. Le calorie finiscono nel diario.</p>`);
function logBev(nome,ml,kcal,zucc,idr){const d=today(),dd=day(d);if(idr)dd.ml=n(dd.ml)+n(ml);
 if(n(kcal)>0){dd.voci.push({id:uid(),ora:nowHM(),pasto:'Bevande',nome,kcal:r0(kcal),p:0,c:r0(zucc),f:0,fonte:'manuale'});dd.voci.sort((a,c)=>a.ora<c.ora?-1:1)}
 saveDay(d);closeSheet();
 const tot=n(dd.acqua)*250+n(dd.ml);
 toast(flags().has('glic')&&n(zucc)>10?`Registrato. ${r0(zucc)} g di zuccheri: con la glicemia meglio la versione zero`:!idr?'Registrato. Un bicchiere d’acqua per ogni drink e domani ringrazi':`Registrato: oggi ${L1(tot)} l di liquidi`)}
A.fxBev=b=>{const x=BEV[+b.dataset.i];logBev(x[0],x[3],x[4],x[5],x[6])};
A.fxBevC=()=>{const nm=$('#fxBn')?.value.trim()||'Bevanda';logBev(nm,n($('#fxBm')?.value),n($('#fxBk')?.value),n($('#fxBz')?.value),!/birr|vino|spritz|gin|vodka|rum|whisk|amaro|liquor|prosecco|cocktail|aperol/i.test(nm))};

/* ---------- profilo: salute e paletti ---------- */
A.fxCond=b=>{const v=b.dataset.v,c=conds();S.profilo.salute={...(S.profilo.salute||{}),cond:c.includes(v)?c.filter(x=>x!==v):[...c,v]};b.classList.toggle('on');save('profilo')};
A.fxPal=b=>{const v=b.dataset.v,c=S.profilo.paletti||[];S.profilo.paletti=c.includes(v)?c.filter(x=>x!==v):[...c,v];b.classList.toggle('on');save('profilo')};

/* ---------- spesa: prezzi e invio ---------- */
const CAT=[['eurospin','Eurospin',.80],['lidl','Lidl',.83],['aldi','Aldi',.84],['emisfero','Emisfero',.94],['rossetto','Rossetto',.97],['famila','Famila',1],['esselunga','Esselunga',1.07]];
const PR=[[/whey|proteine in polvere/,28],[/barrett/,22],[/creatina/,35],[/bresaola/,32],[/prosciutto crudo/,24],[/prosciutto cotto|fesa/,16],[/salmone affumicato/,30],[/salmone/,20],[/tonno/,14],[/gamber/,16],[/merluzz|nasell|platess|orata|branzin|pesce/,12],[/pollo/,10.5],[/tacchino/,12],[/manzo|bovino|vitell|macinat|hamburger/,13],[/maiale|lonza/,8.5],[/albume/,5],[/uov/,5.5],[/fiocchi di latte|cottage/,8],[/yogurt greco|skyr/,5.5],[/yogurt/,3.5],[/kefir/,4],[/latte/,1.4],[/ricotta/,6],[/mozzarell/,9],[/parmigian|grana/,20],[/feta/,12],[/formagg/,13],[/tofu/,9],[/tempeh/,16],[/gnocch/,3.5],[/riso/,2.8],[/pasta|spaghett|penne|fusill/,1.9],[/farro|orzo|quinoa|cous/,4.5],[/avena/,2.6],[/pane|piadin|tortill/,4.2],[/gallett|cracker|fette biscott|wasa/,7.5],[/cereal/,6],[/patat/,1.4],[/ceci|lenticch|fagiol|piselli/,3.2],[/olio/,9.5],[/burro di arachidi/,9],[/frutta secca|mandorl|noci|nocciol|anacard|pistacch/,18],[/miele/,10],[/cioccolat/,14],[/insalat|rucol|spinac|lattug/,6],[/melanzan|zucchin|peperon|broccol|cavol|carot|finocch|fagiolin|asparag|zucca|cetriol|sedano|fungh/,2.8],[/pomodor/,2.8],[/passata/,1.8],[/cipoll|aglio/,2.2],[/avocado/,6],[/frag|mirtill|lampon/,9],[/banan/,1.9],[/mela|pera|aranc|kiwi|mandarin/,2.3]];
const REPD={'Integratori e barrette':25,'Carne e pesce':13,'Latticini e uova':7,'Frutta e verdura':2.6,'Pane, pasta e cereali':3,'Dispensa':6,'Altro':5};
function eurKg(it){const k=String(it.key||'').startsWith('m-')||String(it.key||'').startsWith('p-')?norm(it.nome):(it.key||norm(it.nome));for(const [re,v] of PR)if(re.test(k))return v;return REPD[it.rep]||5}
const stima=()=>S.spesa.items.reduce((a,it)=>a+(n(it.g)?n(it.g)/1000*eurKg(it):2.5),0);
function spesaText(){const g={};S.spesa.items.filter(i=>!i.preso).forEach(i=>(g[i.rep||'Altro']??=[]).push(`- ${i.nome}${qty(i)?' — '+qty(i):''}`));
 const body=Object.entries(g).map(([r,l])=>r+'\n'+l.join('\n')).join('\n\n');return body?`Lista della spesa Forma (${S.spesa.giorni} giorni)\n\n${body}`:''}
FX.spesaSide=()=>{const items=S.spesa.items;if(!items.length)return'';
 const base=stima(),Fa=S.prezzi.fattori||{},rows=CAT.map(([k,l,i])=>({k,l,v:base*i*(n(Fa[k])||1),cal:!!n(Fa[k])})).sort((a,b)=>a.v-b.v),min=rows[0].v,max=rows.at(-1).v||1;
 const txt=spesaText(),tg=`https://t.me/share/url?url=${encodeURIComponent('Lista della spesa')}&text=${encodeURIComponent(txt)}`,wa=`https://wa.me/?text=${encodeURIComponent(txt)}`;
 return`<div class="card"><div class="sum"><h3>Quanto spendo?</h3>${tile('store',C.green)}</div><p class="small muted" style="margin:4px 0 6px">Stima per questa lista, ${S.spesa.giorni} giorni</p>
 ${rows.map((r,i)=>`<div class="cbar"><span>${esc(r.l)}${r.cal?` <span style="color:var(--green)" title="Tarato sui tuoi scontrini">${ic('check',14)}</span>`:''}</span><div class="track"><i style="width:${Math.max(6,r.v/max*100)}%;background:${i===0?'var(--green)':'var(--blue)'};opacity:${i===0?1:.55}"></i></div><b>${eur(r.v)}</b></div>`).join('')}
 <p class="small" style="margin:10px 0 0"><b>${esc(rows[0].l)}</b> conviene: circa <b class="num">${eur(max-min)}</b> in meno di ${esc(rows.at(-1).l)}, ≈ <b class="num">${eur((max-min)*30/S.spesa.giorni)}</b> al mese.</p>
 <p class="tiny muted" style="margin:8px 0 0">Prezzi medi stimati, non presi dai volantini: servono a confrontare, non a pagare. Dopo la spesa inserisci lo scontrino e la stima si tara su di te.</p>
 <div class="btns"><button class="btn tint sm" data-act="fxReceipt">${ic('pen',16)} Ho lo scontrino</button></div></div>
 <div class="card"><div class="sum"><h3>Manda in famiglia</h3>${tile('tg',C.blue)}</div>
 ${txt?`<div class="share"><a class="btn" href="${esc(tg)}" target="_blank" rel="noopener">${ic('send',18)} Telegram</a><a class="btn tint" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a></div>
 <div class="btns"><button class="btn plain sm" data-act="spCopy">${ic('copy',16)} Copia il testo</button></div>
 <p class="tiny muted" style="margin:6px 0 0">Con il bot di famiglia la lista diventa una checklist condivisa: chi prende una cosa la spunta e gli altri lo vedono subito. Basta mandare la lista al bot con il tasto Telegram.</p>`:`<p class="small muted" style="margin:6px 0 0">Hai già spuntato tutto: niente da mandare.</p>`}</div>`};
A.fxReceipt=()=>sheet('Scontrino',`<p class="small muted" style="margin-top:0">Quanto hai speso davvero per questa lista? Uso la cifra per tarare le stime di quel supermercato.</p>
 <div class="list"><label class="field inl"><span>Supermercato</span><select id="fxRc">${CAT.map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></label><label class="field inl"><span>Totale (€)</span><input type="number" id="fxRv" inputmode="decimal" step="0.01" placeholder="0,00"></label></div>
 <div class="btns"><button class="btn wide" data-act="fxRcSave">Salva</button></div>`);
A.fxRcSave=()=>{const k=$('#fxRc').value,v=n($('#fxRv').value),c=CAT.find(x=>x[0]===k);if(!v||!c)return toast('Inserisci il totale');const est=stima()*c[2];if(!est)return toast('Prima genera la lista');
 S.prezzi.fattori={...S.prezzi.fattori,[k]:Math.max(.6,Math.min(1.6,v/est))};save('prezzi');closeSheet();toast(`Stime di ${c[1]} tarate`)};

/* ---------- eventi ---------- */
document.addEventListener('input',e=>{const el=e.target;
 if(el.id==='fxQ'){UI.fxq=el.value;const box=$('#fxList');if(box)box.innerHTML=listHTML()}
 if(el.id==='fxPor'){const p=getP(el.dataset.id),box=$('#fxPorBox');if(p&&box)box.innerHTML=portion(p,n(el.value))}
});
TABS.splice(0,TABS.length,['oggi','Oggi'],['cibo','Cibo'],['scan','Scansiona'],['palestra','Allenamento'],['spesa','Spesa']);
FX.score=score;FX.validEan=validEan;FX.fromOFF=fromOFF;FX.OFFF=OFFF;FX.prow=prow;FX.altCard=altCard;FX.openProd=openProd;FX.addProd=addProd;FX.getP=getP;FX.grade=grade;FX.tile=tile;FX.C=C;FX.flags=flags;FX.pal=pal;
})();
