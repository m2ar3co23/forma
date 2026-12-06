{
/* ============ utilità ============ */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n=v=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:0};
const r0=v=>Math.round(n(v));
const fmt=v=>r0(v).toLocaleString('it-IT');
const iso=d=>{const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10)};
const today=()=>iso(new Date());
const addD=(s,k)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+k);return iso(d)};
const wd=s=>new Date(s+'T12:00').getDay();
const monday=s=>addD(s,-((wd(s)+6)%7));
const G=['Dom','Lun','Mar','Mer','Gio','Ven','Sab'],GL=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
const fmtD=s=>new Date(s+'T12:00').toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
const nowHM=()=>new Date().toTimeString().slice(0,5);
const uid=()=>Math.random().toString(36).slice(2,10);
const LAV={sedentario:'sedentario (ufficio, scrivania)',misto:'misto (in piedi e seduto)',piedi:'in piedi / cammina molto',fisico:'fisicamente pesante'};
const ICON={oggi:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/>',cibo:'<path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5a2 2 0 0 0 2 2M9 3v5a2 2 0 0 1-2 2M17 21V3c-2 1.5-3 4-3 7v3h3"/>',palestra:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',agenda:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',spesa:'<path d="M3 4h2.5l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.3a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6.4"/><circle cx="10" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.3-3.6 4.2-5.5 7.5-5.5s6.2 1.9 7.5 5.5"/>',camera:'<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.6"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',pen:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',drop:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',scale:'<rect x="3.5" y="4" width="17" height="16" rx="4"/><path d="M8.5 10.5a4 4 0 0 1 7 0"/><path d="M12 10.5l1.4-2"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',chev:'<path d="M9 5l7 7-7 7"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>'};
const ic=(k,s=22)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

/* ============ dati: struttura con valori predefiniti ============
   Ogni sezione è un documento separato: modificarne una non tocca le altre.
   I campi nuovi aggiunti in futuro vengono riempiti dai predefiniti (merge). */
const SCHEMA=1;
const DEF={
 profilo:{nome:'',sesso:'m',eta:35,altezza:175,peso:85,pesoIniziale:85,pesoObiettivo:75,ritmo:0.5,zona:'fianchi e addome',
  lavoro:{tipo:'sedentario',inizio:'09:00',fine:'18:00',giorni:[1,2,3,4,5],pranzo:'lavoro'},
  palestra:{giorni:[1,3,5],ora:'19:00',durata:0,viaggio:15,kcalSessione:0},
  pasti:{colazione:'07:30',pranzo:'13:00',spuntino:'16:30',cena:'20:45'},
  attrezzi:{casa:['forno','friggitrice ad aria','microonde','piano cottura','frigo'],lavoro:['microonde','friggitrice ad aria','frigo']},
  tempoSeraPalestra:0,mealPrep:{attivo:true,giorno:0,ora:'17:00'},
  integratori:[],snack:'',preferenze:'',esclusi:'',
  dieta:{testo:'',kcal:0,kcalPalestra:0,modalita:'adatta'},
  scheda:{testo:'',giorni:[],note:''},
  cheat:{attivo:true,giorno:6,tipo:'pasto',risparmio:100},acqua:8},
 piani:{},allen:{log:{}},agenda:{eventi:[]},spesa:{items:[],giorni:7},misure:{list:[]},coach:{turns:[]}
};
const KEYS=Object.keys(DEF);
const S=structuredClone(DEF);
const DIARIO={}; // 'YYYY-MM' -> { 'YYYY-MM-DD': {voci:[], acqua:0} }
function merge(d,v){
 if(Array.isArray(d))return Array.isArray(v)?v:d;
 if(d&&typeof d==='object'){const o={...d};if(v&&typeof v==='object'&&!Array.isArray(v))for(const k in v)o[k]=k in d?merge(d[k],v[k]):v[k];return o}
 return v===undefined||v===null?d:v;
}
function migrate(key,body){ /* qui le future conversioni: if((body.schema||1)<2){...} */ return body&&body.data!==undefined?body.data:body }

/* ============ salvataggio: account Claude (db) + copia locale ============ */
let DB=null,UID=null,CLOUD=false,SYNC='local';
const LS='forma.v1.';
const timers={},chains={};
const dkey=m=>'diario-'+m;
const ref=k=>DB.collection('data/users/'+UID).doc(k);
function payload(k){return k.startsWith('diario-')?DIARIO[k.slice(7)]:S[k]}
function prune(){
 const lim=addD(today(),-45);for(const d in S.piani)if(d<lim)delete S.piani[d];
 const lim2=addD(today(),-120);for(const d in S.allen.log)if(d<lim2)delete S.allen.log[d];
 if(S.coach.turns.length>40)S.coach.turns=S.coach.turns.slice(-40);
}
function save(k){
 if(k==='piani'||k==='allen'||k==='coach')prune();
 const at=Date.now();
 try{localStorage.setItem(LS+k,JSON.stringify({at,data:payload(k)}))}catch{}
 if(!CLOUD)return;
 setSync('wait');clearTimeout(timers[k]);
 timers[k]=setTimeout(()=>{
  const body={schema:SCHEMA,at:Date.now(),data:JSON.parse(JSON.stringify(payload(k)??{}))};
  chains[k]=(chains[k]||Promise.resolve()).then(()=>ref(k).set(body)).then(()=>setSync('ok')).catch(e=>{setSync('err');if(e?.code==='quota_exceeded')toast('Spazio dati pieno: esporta un backup e cancella lo storico vecchio.')});
 },700);
}
function readLocal(k){try{const v=localStorage.getItem(LS+k);return v?JSON.parse(v):null}catch{return null}}
function setSync(s){SYNC=s;const p=$('#sync');if(p)p.outerHTML=syncPill()}
function syncPill(){const m={ok:['ok','Salvato nel tuo account'],wait:['wait','Salvataggio…'],err:['err','Non salvato, riprovo alla prossima modifica'],local:['','Solo su questo dispositivo'],load:['wait','Carico i tuoi dati…']}[SYNC]||['','—'];return `<span class="pill ${m[0]}" id="sync"><i></i>${m[1]}</span>`}
async function ensureMonth(m){
 if(DIARIO[m])return DIARIO[m];
 const loc=readLocal(dkey(m));DIARIO[m]=loc?.data||{};
 if(CLOUD){try{const s=await ref(dkey(m)).get();if(s.exists){const b=s.data();if(!loc||(b.at||0)>=(loc.at||0))DIARIO[m]=migrate(dkey(m),b)||{}}}catch{}}
 return DIARIO[m];
}
function day(d){const m=d.slice(0,7);DIARIO[m]??=(readLocal(dkey(m))?.data||{});DIARIO[m][d]??={voci:[],acqua:0};return DIARIO[m][d]}
function saveDay(d){save(dkey(d.slice(0,7)))}

async function boot(){
 for(const k of KEYS){const l=readLocal(k);if(l)S[k]=merge(DEF[k],l.data)}
 render();
 const use=window.claude?.use;if(!use){setSync('local');return}
 SYNC='load';setSync('load');
 const slow=setTimeout(()=>{if(SYNC==='load')toast('Il salvataggio online non risponde: uso la copia su questo dispositivo.')},10000);
 try{
  DB=await use('db');const user=await use('user');UID=user?await user.id():null;
  if(!DB||!UID){clearTimeout(slow);setSync('local');return}
  const snaps=await Promise.all(KEYS.map(k=>ref(k).get()));
  CLOUD=true;
  snaps.forEach((s,i)=>{const k=KEYS[i],loc=readLocal(k);
   if(s.exists){const b=s.data();if(!loc||(b.at||0)>=(loc.at||0)){S[k]=merge(DEF[k],migrate(k,b))}else save(k)}
   else if(loc)save(k);
  });
  const m=today().slice(0,7);delete DIARIO[m];await ensureMonth(m);
  clearTimeout(slow);setSync('ok');render();
 }catch(e){clearTimeout(slow);CLOUD=false;setSync('local')}
}

/* ============ calcoli ============ */
function parseRec(s){s=String(s||'').toLowerCase();let m=s.match(/(\d+)\s*['’]\s*(\d+)?/);if(m&&!/''|"/.test(s.slice(m.index,m.index+4)))return n(m[1])*60+n(m[2]||0);m=s.match(/(\d+(?:[.,]\d+)?)\s*min/);if(m)return n(m[1])*60;m=s.match(/(\d+)/);return m?n(m[1]):90}
function durataGiorno(g){let s=0;for(const e of g.esercizi||[]){const se=n(e.serie)||3,rip=n(String(e.rip).split(/[-–\/]/)[0])||10;s+=se*(rip*3.5+parseRec(e.recupero))+60}return Math.round(s/60)+10}
function sessione(){
 const p=S.profilo,gs=p.scheda.giorni;let min=n(p.palestra.durata);
 if(!min)min=gs.length?Math.round(gs.reduce((a,g)=>a+durataGiorno(g),0)/gs.length/5)*5:60;
 const kcal=n(p.palestra.kcalSessione)||Math.round(min*5*(n(p.peso)/80));
 return{min,kcal};
}
function isGym(d){return S.profilo.palestra.giorni.includes(wd(d))||S.agenda.eventi.some(e=>e.data===d&&e.tipo==='palestra')}
function isCheat(d){return S.profilo.cheat.attivo&&wd(d)===+S.profilo.cheat.giorno}
function targets(d){
 const p=S.profilo,peso=n(p.peso)||70;
 const bmr=10*peso+6.25*n(p.altezza)-5*n(p.eta)+(p.sesso==='m'?5:-161);
 const neat={sedentario:1.25,misto:1.4,piedi:1.55,fisico:1.7}[p.lavoro.tipo]||1.3;
 const lavora=p.lavoro.giorni.includes(wd(d));
 const gym=isGym(d),ses=sessione(),cheat=isCheat(d);
 const tdee=bmr*(lavora?neat:Math.min(neat,1.35))+(gym?ses.kcal:0);
 const floor=Math.max(bmr,p.sesso==='m'?1500:1200);
 const risp=p.cheat.attivo?n(p.cheat.risparmio):0;
 let kcal,fonte='calcolo';
 if(n(p.dieta.kcal)>0&&p.dieta.modalita!=='ignora'){kcal=gym&&n(p.dieta.kcalPalestra)?n(p.dieta.kcalPalestra):n(p.dieta.kcal);fonte='dietologo'}
 else{const def=Math.min(n(p.ritmo)*7700/7,tdee*0.25);kcal=tdee-def}
 if(cheat)kcal=Math.max(kcal,tdee)+6*risp;else kcal=kcal-risp;
 const comp=window.FX?.comp?.(d)||0;kcal-=comp;if(fonte==='calcolo'||comp)kcal=Math.max(floor,kcal);
 kcal=Math.round(kcal/10)*10;
 const prot=Math.round(peso*(peso>n(p.pesoObiettivo)*1.3?1.6:2.0));
 let fat=Math.round(Math.max(peso*0.7,kcal*0.27/9));
 let carb=Math.round((kcal-prot*4-fat*9)/4);
 if(carb<60){carb=60;fat=Math.max(30,Math.round((kcal-prot*4-carb*4)/9))}
 if(window.FX?.glic?.()&&carb*4>kcal*0.4){carb=Math.round(kcal*0.4/4);fat=Math.round((kcal-prot*4-carb*4)/9)}
 return{kcal,prot,fat,carb,gym,cheat,lavora,tdee:Math.round(tdee),bmr:Math.round(bmr),fonte,ses,deficit:Math.round(tdee-kcal)};
}
function settimana(d){const m=monday(d);return Array.from({length:7},(_,i)=>addD(m,i))}
function ritmoReale(d){const w=settimana(d);const def=w.reduce((a,x)=>a+targets(x).deficit,0);return def/7700}
function sumIng(arr){return(arr||[]).reduce((a,i)=>({kcal:a.kcal+n(i.kcal),p:a.p+n(i.p),c:a.c+n(i.c),f:a.f+n(i.f)}),{kcal:0,p:0,c:0,f:0})}
function totDay(d){return day(d).voci.reduce((a,v)=>({kcal:a.kcal+n(v.kcal),p:a.p+n(v.p),c:a.c+n(v.c),f:a.f+n(v.f)}),{kcal:0,p:0,c:0,f:0})}
function totPlan(d){return sumIng((S.piani[d]?.pasti||[]).flatMap(m=>m.ingredienti||[]))}
function gymIndex(d){
 const gs=S.profilo.scheda.giorni;if(!gs.length)return-1;
 const l=S.allen.log[d];if(l&&l.giorno>=0&&l.giorno<gs.length)return l.giorno;
 let c=0;for(let x='2026-01-05';x<d;x=addD(x,1))if(isGym(x))c++;
 return c%gs.length;
}
function pesoAttuale(){const l=[...S.misure.list].sort((a,b)=>a.d<b.d?-1:1);return l.length?n(l.at(-1).kg):n(S.profilo.peso)}

/* ============ Claude (AI) ============ */
let SAMPLE;
async function smp(){if(SAMPLE===undefined)SAMPLE=window.claude?.use?await window.claude.use('sample'):null;if(!SAMPLE&&window.FXAI?.ready())return window.FXAI.sample;if(!SAMPLE)throw{code:'na'};return SAMPLE}
async function aiJson(prompt,o={}){const s=await smp();return s.json(prompt,o)}
async function aiText(input,o={}){const s=await smp();return s(input,o)}
function aiErr(e){return(({not_granted:'Hai negato a questa app l’uso di Claude. Riapri la pagina per riprovare.',rate_limited:'Limite di richieste raggiunto: riprova tra qualche minuto.',image_rejected:'La foto non va bene: provane un’altra.',images_unavailable:'In questa vista non posso analizzare foto.',refused:'Claude non ha potuto rispondere a questa richiesta.',invalid_json:'Risposta non leggibile: riprova.',na:'Per usare l’AI inserisci la chiave nel profilo, sezione Intelligenza artificiale.',bad_key:'Chiave AI non valida o senza credito: controllala nel profilo.',quota:'Hai finito le richieste gratuite di Gemini per oggi su tutti i modelli: si azzerano verso le 9 del mattino. Intanto Forma funziona senza AI (pasti dalla dieta, scanner, calorie).',ai_off:'L’AI è spenta: la riaccendi da Profilo → Intelligenza artificiale.',priv_foto:'Hai scelto di non inviare foto all’AI: descrivi il pasto a parole, oppure riattiva le foto nella privacy del profilo.',offline:'Sei offline o il server AI non risponde.',api:'Il servizio AI ha dato un errore: riprova tra poco.',session_expired:'Sessione scaduta: accedi di nuovo a Claude.',cancelled:'Annullato.'})[e?.code]||'Qualcosa non ha funzionato: riprova.')+(e?.message&&/^(api|bad_key)$/.test(e?.code)?' Google/servizio: '+String(e.message).slice(0,160):'')}
function busy(b,on,txt='Sto pensando…'){if(!b)return;if(on){b.dataset.t=b.innerHTML;b.disabled=true;b.innerHTML=`<span class="spin"></span> ${txt}`}else{b.disabled=false;if(b.dataset.t)b.innerHTML=b.dataset.t}}
const NUTRI='Usa valori nutrizionali standard (tabelle CREA/USDA). Per ogni ingrediente indica i grammi e se il peso è a crudo o cotto nel nome, e kcal/proteine/carboidrati/grassi riferiti a QUEI grammi. Controlla che kcal ≈ 4·p + 4·c + 9·f.';
const ING='{"nome":"riso basmati (crudo)","g":70,"kcal":245,"p":5,"c":54,"f":1}';
function ctxProfilo(){const p=S.profilo,ses=sessione();return[
 window.FXP?.allow('corpo')===false?`Persona adulta che vuole dimagrire mantenendo i muscoli.`:`Persona: ${p.sesso==='m'?'uomo':'donna'}, ${p.eta} anni, ${p.altezza} cm, ${pesoAttuale()} kg, obiettivo ${p.pesoObiettivo} kg. Zona che vuole migliorare: ${p.zona||'—'}.`,
 `Lavoro ${LAV[p.lavoro.tipo]}, ${p.lavoro.inizio}-${p.lavoro.fine}, nei giorni ${p.lavoro.giorni.map(g=>G[g]).join(', ')}; nei giorni di lavoro pranza ${p.lavoro.pranzo==='lavoro'?'al lavoro':'a casa'}.`,
 `Palestra ${p.palestra.giorni.map(g=>G[g]).join(', ')} alle ${p.palestra.ora}, circa ${ses.min} min.`,
 `Orari pasti abituali: colazione ${p.pasti.colazione}, pranzo ${p.pasti.pranzo}, spuntino ${p.pasti.spuntino}, cena ${p.pasti.cena}.`,
 `Attrezzatura a casa: ${p.attrezzi.casa.join(', ')||'—'}. Al lavoro: ${p.attrezzi.lavoro.join(', ')||'nessuna'}.`,
 `La sera della palestra ha ${n(p.tempoSeraPalestra)} minuti per preparare il giorno dopo. Meal prep: ${p.mealPrep.attivo?GL[p.mealPrep.giorno]+' alle '+p.mealPrep.ora:'non lo fa'}.`,
 `Integratori: ${p.integratori.map(i=>`${i.nome} ${i.dose} (${i.quando}, ${i.kcal} kcal)`).join('; ')||'nessuno'}.`,
 p.snack&&`Barrette/snack che usa: ${p.snack}.`,p.preferenze&&`Gli piace: ${p.preferenze}.`,p.esclusi&&`Da evitare (non gli piace o intolleranze): ${p.esclusi}.`,
 p.dieta.testo&&window.FXP?.allow('dieta')!==false&&`DIETA DEL DIETOLOGO (${p.dieta.modalita==='rigida'?'da seguire alla lettera: usa solo alimenti e quantità previsti, al massimo con le sostituzioni consentite':'base da rispettare, adattando le scelte'}):\n${p.dieta.testo.slice(0,5000)}`,
 p.scheda.giorni.length&&window.FXP?.allow('scheda')!==false&&`SCHEDA DEL PT:\n${p.scheda.giorni.map(g=>g.nome+': '+(g.esercizi||[]).map(e=>`${e.nome} ${e.serie}x${e.rip}`).join(', ')).join('\n')}`
,window.FX?.ctx?.()].filter(Boolean).join('\n')}

/* ============ stato UI ============ */
const UI={tab:'oggi',cd:today(),gd:today(),gsel:null,timer:null,photo:null,photoMode:null,res:null};
const TABS=[['oggi','Oggi'],['cibo','Cibo'],['palestra','Allenamento'],['agenda','Agenda'],['spesa','Spesa']];
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),3200)}
function head(title,sub){return`<div class="head"><div class="t"><div class="sub">${esc(sub)}</div><h1>${esc(title)}</h1></div>${window.FX?.headBtns?.()||''}<button class="round" data-act="coach" aria-label="Coach">${ic('spark')}</button><button class="round" data-act="profilo" aria-label="Profilo">${ic('user')}</button></div>`}
function dayTag(t){return t.cheat?`<span class="tag cheat">Cheat day</span>`:t.gym?`<span class="tag gym">Palestra ${esc(S.profilo.palestra.ora)}</span>`:`<span class="tag rest">Riposo</span>`}
function bar(label,v,max,color,txt){const p=max?Math.min(100,v/max*100):0;const over=!txt&&v>max*1.03;return`<div class="b"><div class="l"><span>${label}</span><span class="num ${over?'':'muted'}" ${over?'style="color:var(--red)"':''}>${txt||fmt(v)+' / '+fmt(max)}</span></div><div class="track"><i style="width:${p}%;background:${color}"></i></div></div>`}
function rings(t,tot){const R=[[tot.kcal/t.kcal,'var(--r1)',50],[tot.p/t.prot,'var(--r2)',36],[tot.c/t.carb,'var(--r3)',22]];return`<svg class="rings" viewBox="0 0 120 120" role="img" aria-label="Anelli calorie, proteine, carboidrati">${R.map(([v,c,r])=>{const C=2*Math.PI*r,x=Math.min(v||0,1);return`<circle cx="60" cy="60" r="${r}" fill="none" stroke="${c}" stroke-opacity=".18" stroke-width="12"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(C*x).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/>`}).join('')}</svg>`}

/* ============ OGGI ============ */
function vOggi(){
 const d=today(),t=targets(d),tot=totDay(d),plan=S.piani[d],p=S.profilo,dd=day(d);
 const rest=t.kcal-tot.kcal;
 const nextMeals=(plan?.pasti||[]).map((m,i)=>({m,i})).filter(x=>!x.m.mangiato);
 const w=settimana(d),gymPlan=w.filter(isGym).length,gymDone=w.filter(x=>S.allen.log[x]?.fatto).length;
 const wPast=w.filter(x=>x<=d),kTar=wPast.reduce((a,x)=>a+targets(x).kcal,0),kEat=wPast.reduce((a,x)=>a+totDay(x).kcal,0);
 const cur=pesoAttuale(),start=n(p.pesoIniziale),goal=n(p.pesoObiettivo),pct=start>goal?Math.max(0,Math.min(1,(start-cur)/(start-goal))):0;
 const gi=gymIndex(d),gday=gi>=0?p.scheda.giorni[gi]:null;
 const first=!p.nome&&!S.misure.list.length&&!Object.keys(S.piani).length;
 return head(p.nome?`Ciao ${p.nome}`:'Oggi',fmtD(d))+`
 ${first?`<div class="note blue"><b>Inizia dal profilo.</b> Inserisci peso, lavoro, giorni di palestra, cosa hai in cucina, la dieta del dietologo e la scheda del PT: tutti i calcoli partono da lì.<div class="btns"><button class="btn sm" data-act="profilo">Apri il profilo</button></div></div>`:''}
 ${window.FX?.motto?.(d)||''}
 <div class="grid two" style="margin-top:12px"><div>
 <div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">${dayTag(t)}${t.fonte==='dietologo'?'<span class="tag diet">Dieta del dietologo</span>':''}${syncPill()}</div>
  <div class="hero">${rings(t,tot)}<div class="legend">
   <div class="k1"><span>Calorie</span><span><b class="num">${fmt(tot.kcal)}</b> <span>/ ${fmt(t.kcal)}</span></span></div>
   <div class="k2"><span>Proteine</span><span><b class="num">${fmt(tot.p)}</b> <span>/ ${t.prot} g</span></span></div>
   <div class="k3"><span>Carboidrati</span><span><b class="num">${fmt(tot.c)}</b> <span>/ ${t.carb} g</span></span></div>
   <div class="small" style="margin-top:6px;${rest<0?'color:var(--red)':''}">${rest>=0?`Ti restano <b class="num">${fmt(rest)} kcal</b>`:`Sei sopra di <b class="num">${fmt(-rest)} kcal</b>`}</div>
  </div></div>
  <div class="bars">${bar('Grassi',tot.f,t.fat,'var(--orange)')}${window.FX?window.FX.liquidBar(d):bar('Acqua (bicchieri)',dd.acqua,p.acqua,'var(--blue)')}</div>
 </div>
 ${window.FX?window.FX.qa():''}
 <h2>Prossimi pasti</h2>
 ${nextMeals.length?`<div class="list">${nextMeals.map(({m,i})=>`<div class="row"><span class="time">${esc(m.ora)}</span><div class="main"><div>${esc(m.nome)}</div><div class="tiny muted">${esc(m.tipo)} · ${esc(m.dove||'')}${m.prep&&m.prep!=='al momento'?' · prepara '+esc(m.prep):''}</div></div><span class="num muted small">${fmt(sumIng(m.ingredienti).kcal)}</span><button class="btn tint sm" data-act="eat" data-d="${d}" data-i="${i}" aria-label="Segna come mangiato">${ic('check',18)}</button></div>`).join('')}</div>`
 :`<div class="card empty">${plan?'Hai segnato tutti i pasti di oggi.':'Nessun piano per oggi.'}<div class="btns" style="justify-content:center">${plan?'':`<button class="btn sm" data-act="goPlan" data-d="${d}">Crea i pasti di oggi</button>`}</div></div>`}
 </div><div>
 ${t.gym?`<div class="card"><div class="sum"><div><div class="tiny muted">Allenamento di oggi · ${esc(p.palestra.ora)}</div><h3 style="margin-top:2px">${gday?esc(gday.nome):'Palestra'}</h3><div class="small muted">${gday?`${gday.esercizi.length} esercizi · ~${durataGiorno(gday)} min`:'Importa la scheda del PT per vedere gli esercizi'}</div></div><button class="btn sm" data-act="goGym">${S.allen.log[d]?.fatto?'Fatto':'Apri'}</button></div></div>`:''}
 ${window.FX?.oggiSide?.(d)||''}<div class="card"><h3>Questa settimana</h3><div class="bars">
  ${bar('Allenamenti',gymDone,gymPlan,'var(--green)')}
  ${bar('Calorie fino a oggi',kEat,kTar,'var(--r1)')}
  ${bar(`Verso ${goal} kg`,Math.round(pct*100),100,'var(--r3)',Math.round(pct*100)+'% del percorso')}
 </div><div class="split"><div><b class="num">${cur.toFixed(1)}</b><span>kg oggi</span></div><div><b class="num">${(start-cur>0?'−':'+')+Math.abs(start-cur).toFixed(1)}</b><span>kg dall’inizio</span></div><div><b class="num">${ritmoReale(d).toFixed(2)}</b><span>kg/sett previsti</span></div></div></div>
 <div class="card"><div class="sum"><h3>Peso e misure</h3><button class="btn plain" data-act="weigh">Aggiungi</button></div><div class="chart" id="wchart"></div><div class="tiny muted" id="wnote"></div></div>
 <div class="card"><div class="sum"><h3>Chiedi al coach</h3>${ic('spark')}</div><p class="small muted" style="margin:6px 0 10px">Conosce profilo, dieta, scheda e quello che hai mangiato. Se una cosa non funziona te lo dice.</p>
  <div class="chips">${['Quello che facciamo va bene per togliere grasso sui fianchi?','Come sto andando questa settimana?','Posso permettermi il cheat day?'].map(q=>`<button class="chip" data-act="coachQ" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>
 </div></div>`;
}
function drawWeight(){
 const box=$('#wchart');if(!box)return;
 const L=[...S.misure.list].filter(x=>n(x.kg)).sort((a,b)=>a.d<b.d?-1:1).slice(-30);
 const note=$('#wnote');
 if(L.length<2){box.innerHTML=`<div class="empty small">Registra il peso almeno due volte per vedere l’andamento.</div>`;return}
 const draw=()=>{const W=box.clientWidth,H=box.clientHeight,pad=28;const ys=L.map(x=>n(x.kg)),goal=n(S.profilo.pesoObiettivo);
  const lo=Math.min(...ys,goal)-0.5,hi=Math.max(...ys)+0.5;const X=i=>pad+(W-pad*1.4)*i/(L.length-1),Y=v=>8+(H-30)*(hi-v)/(hi-lo);
  const pts=L.map((x,i)=>`${X(i).toFixed(1)},${Y(n(x.kg)).toFixed(1)}`).join(' ');
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}"><line x1="${pad}" x2="${W-4}" y1="${Y(goal)}" y2="${Y(goal)}" stroke="var(--green)" stroke-dasharray="4 4"/><text x="${W-4}" y="${Y(goal)-5}" text-anchor="end" font-size="11" fill="var(--green)">obiettivo ${goal}</text><polyline points="${pts}" fill="none" stroke="var(--r3)" stroke-width="2.5" stroke-linejoin="round"/>${L.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(n(x.kg))}" r="3" fill="var(--r3)"/>`).join('')}<text x="0" y="${Y(ys[0])+4}" font-size="11" fill="var(--ink2)">${ys[0]}</text><text x="${X(0)}" y="${H-4}" font-size="11" fill="var(--ink2)">${esc(L[0].d.slice(5).split('-').reverse().join('/'))}</text><text x="${X(L.length-1)}" y="${H-4}" text-anchor="end" font-size="11" fill="var(--ink2)">${esc(L.at(-1).d.slice(5).split('-').reverse().join('/'))}</text></svg>`};
 draw();(window._ro?.disconnect());window._ro=new ResizeObserver(draw);window._ro.observe(box);
 const fi=L.filter(x=>n(x.fianchi));if(note&&fi.length>=2)note.textContent=`Circonferenza fianchi: ${fi[0].fianchi} → ${fi.at(-1).fianchi} cm. È la misura che conta per l’obiettivo “fianchi”, più della bilancia.`;
}

/* ============ CIBO ============ */
function vCibo(){
 const d=UI.cd,t=targets(d),plan=S.piani[d],dd=day(d),tot=totDay(d),tp=totPlan(d),p=S.profilo;
 const strip=Array.from({length:14},(_,i)=>addD(today(),i-3));
 const diff=plan?tp.kcal-t.kcal:0,off=plan&&Math.abs(diff)>t.kcal*0.03;
 const tomorrowLunchNote=isGym(addD(d,-1))&&p.lavoro.giorni.includes(wd(d))&&n(p.tempoSeraPalestra)<15;
 return head('Alimentazione',fmtD(d))+`
 <div class="days">${strip.map(x=>`<button class="${x===d?'on':''}" data-act="cday" data-d="${x}"><small>${G[wd(x)]}</small><b>${+x.slice(8)}</b><i class="${isCheat(x)?'c':isGym(x)?'g':''}"></i></button>`).join('')}</div>
 <div class="grid two" style="margin-top:8px"><div>
 <div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap">${dayTag(t)}${t.fonte==='dietologo'?'<span class="tag diet">Dieta del dietologo</span>':''}</div>
  <div class="split"><div><b class="num">${fmt(t.kcal)}</b><span>kcal</span></div><div><b class="num">${t.prot} g</b><span>proteine</span></div><div><b class="num">${t.carb} g</b><span>carboidrati</span></div></div>
  <div class="tiny muted" style="margin-top:10px">Grassi ${t.fat} g · fabbisogno stimato ${fmt(t.tdee)} kcal${t.gym?` (incluse ~${t.ses.kcal} kcal di allenamento)`:''} · ${t.cheat?'oggi recuperi la “banca” della settimana':`deficit ${fmt(t.deficit)} kcal`}</div>
  ${tomorrowLunchNote?`<div class="note">Ieri sera palestra: il pranzo di oggi va preparato nel meal prep o la mattina, oppure scaldato al lavoro. Lo tengo già in conto.</div>`:''}
  <label class="field" style="padding:12px 0 0"><span>Indicazioni per questo giorno (facoltative)</span><textarea id="hint" placeholder="Es. a pranzo mangio fuori, ho del salmone da finire, stasera cena da amici…" style="min-height:70px">${esc(plan?.hint||'')}</textarea></label>
  <div class="btns"><button class="btn" data-act="gen" data-d="${d}">${ic('spark',18)} ${plan?'Rigenera i pasti':'Crea i pasti'}</button><button class="btn tint" data-act="genWeek" data-d="${d}">Crea 7 giorni</button></div>
 </div>
 ${window.FX?.ciboTools?.(d)||''}
 ${plan?`<h2>Pasti previsti</h2>${plan.nota?`<div class="note blue">${esc(plan.nota)}</div>`:''}${plan.pasti.map((m,i)=>mealCard(m,i,d)).join('')}
  <div class="card" style="margin-top:12px"><div class="sum"><div><div class="tiny muted">Totale del piano</div><b class="num" style="font-size:20px">${fmt(tp.kcal)} kcal</b> <span class="small muted num">P ${fmt(tp.p)} · C ${fmt(tp.c)} · G ${fmt(tp.f)}</span></div>${off?`<button class="btn sm" data-act="align" data-d="${d}">Allinea a ${fmt(t.kcal)}</button>`:`<span class="badge ok">In linea col target</span>`}</div>${off?`<div class="tiny" style="color:var(--orange);margin-top:6px">Scostamento ${diff>0?'+':''}${fmt(diff)} kcal: “Allinea” ricalcola le grammature.</div>`:''}</div>`:''}
 </div><div>
 <h2 style="margin-top:4px">Diario di ${d===today()?'oggi':'questo giorno'}</h2>
 <div class="card"><div class="sum"><div><b class="num" style="font-size:20px">${fmt(tot.kcal)}</b> <span class="muted">/ ${fmt(t.kcal)} kcal</span></div><span class="small muted num">P ${fmt(tot.p)} · C ${fmt(tot.c)} · G ${fmt(tot.f)}</span></div>
  <div class="bars">${bar('Calorie',tot.kcal,t.kcal,'var(--r1)')}${bar('Proteine',tot.p,t.prot,'var(--r2)')}</div>
  <div class="btns"><button class="btn tint sm" data-act="photoFood" data-d="${d}">${ic('camera',18)} Foto</button><button class="btn tint sm" data-act="textFood" data-d="${d}">${ic('pen',18)} Scrivi</button>${plan&&d===today()?`<button class="btn tint sm" data-act="recal" data-d="${d}">${ic('refresh',18)} Ricalibra il resto</button>`:''}</div>
 </div>
 ${dd.voci.length?`<div class="list" style="margin-top:12px">${dd.voci.map(v=>`<div class="row"><span class="time">${esc(v.ora)}</span><div class="main"><div>${esc(v.nome)}</div><div class="tiny muted">${esc(v.pasto)} · ${({foto:'da foto',testo:'da descrizione',piano:'dal piano',manuale:'manuale'})[v.fonte]||''} · P ${r0(v.p)} C ${r0(v.c)} G ${r0(v.f)}</div></div><span class="num small">${fmt(v.kcal)}</span><button class="btn red" data-act="delVoce" data-d="${d}" data-id="${v.id}" aria-label="Elimina">${ic('trash',18)}</button></div>`).join('')}</div>`:`<div class="card empty" style="margin-top:12px">Niente registrato. Fotografa il piatto o segna un pasto del piano.</div>`}
 ${cheatCard(d)}
 </div></div>`;
}
function mealCard(m,i,d){const s=sumIng(m.ingredienti);return`<div class="meal ${m.mangiato?'done':''}"><div class="top"><div class="main"><div class="tiny muted">${esc(m.ora)} · ${esc(m.tipo)}</div><h3 style="margin-top:2px">${esc(m.nome)}</h3>
 <div class="badges"><span class="badge">${esc(m.dove||'casa')}</span>${m.attrezzo?`<span class="badge">${esc(m.attrezzo)}</span>`:''}${m.prep&&m.prep!=='al momento'?`<span class="badge warn">Prepara: ${esc(m.prep)}</span>`:''}${m.minuti?`<span class="badge">${r0(m.minuti)} min</span>`:''}</div></div>
 <div style="text-align:right"><div class="k">${fmt(s.kcal)}</div><div class="tiny muted">kcal</div></div></div>
 <table class="ing">${(m.ingredienti||[]).map(g=>`<tr><td>${esc(g.nome)}</td><td>${r0(g.g)} g</td><td>${r0(g.kcal)} kcal</td></tr>`).join('')}</table>
 <div class="tiny muted num" style="margin-top:6px">P ${fmt(s.p)} g · C ${fmt(s.c)} g · G ${fmt(s.f)} g</div>
 ${m.procedimento?`<details><summary>Come si prepara</summary><p>${esc(m.procedimento)}</p></details>`:''}
 <div class="btns"><button class="btn ${m.mangiato?'gray':''} sm" data-act="eat" data-d="${d}" data-i="${i}">${m.mangiato?'Mangiato ✓':'Segna mangiato'}</button><button class="btn plain sm" data-act="swap" data-d="${d}" data-i="${i}">Alternative</button></div></div>`}
function cheatCard(d){const p=S.profilo;if(!p.cheat.attivo)return'';const w=settimana(d),cd=w.find(isCheat);if(!cd)return'';const t=targets(cd),bank=6*n(p.cheat.risparmio);
 const eaten=w.filter(x=>x<cd&&x<=today()).reduce((a,x)=>a+(totDay(x).kcal-targets(x).kcal),0);
 return`<div class="card" style="margin-top:16px"><div class="sum"><h3>Cheat ${p.cheat.tipo==='giorno'?'day':'meal'} · ${GL[wd(cd)]}</h3><span class="tag cheat num">${fmt(t.kcal)} kcal</span></div>
 <p class="small" style="margin:8px 0 0">Gli altri giorni metti da parte ${fmt(p.cheat.risparmio)} kcal: la banca della settimana è <b class="num">${fmt(bank)} kcal</b>, che si aggiungono al tuo mantenimento (${fmt(t.tdee)}).${p.cheat.tipo==='pasto'?` Per un pasto libero significa circa <b class="num">${fmt(Math.max(0,t.kcal-t.kcal*0.55))} kcal</b> a cena, con colazione e pranzo leggeri e proteici.`:''}</p>
 ${eaten>0?`<p class="small" style="margin:8px 0 0;color:var(--orange)">Finora questa settimana sei sopra di ${fmt(eaten)} kcal: la banca reale si riduce a ${fmt(Math.max(0,bank-eaten))} kcal.</p>`:''}
 <p class="tiny muted" style="margin:8px 0 0">Il ritmo settimanale scende a ~${ritmoReale(d).toFixed(2)} kg perché il giorno libero è a mantenimento: è previsto.</p></div>`}

/* ============ ALLENAMENTO ============ */
function vGym(){
 const d=UI.gd,p=S.profilo,gs=p.scheda.giorni;
 if(!gs.length)return head('Allenamento',fmtD(d))+`<div class="card empty">${ic('palestra',40)}<h3 style="color:var(--ink)">Carica la scheda del PT</h3><p>Incolla il testo o fotografa il foglio: la trasformo in esercizi con serie, ripetizioni e recuperi.</p><div class="btns" style="justify-content:center"><button class="btn" data-act="importScheda">Importa la scheda</button><button class="btn tint" data-act="photoMachine">${ic('camera',18)} Fotografa un macchinario</button></div></div>`;
 const idx=UI.gsel??gymIndex(d),g=gs[Math.max(0,idx)]||gs[0],log=S.allen.log[d]||{},ses=sessione();
 const last=prevKg();
 return head('Allenamento',fmtD(d))+`
 <div class="seg" role="tablist">${gs.map((x,i)=>`<button class="${i===idx?'on':''}" data-act="gsel" data-i="${i}">${esc(x.nome.split(/[-–:]/)[0].trim()||'Giorno '+(i+1))}</button>`).join('')}</div>
 <div class="grid two" style="margin-top:14px"><div>
 <div class="card"><div class="sum"><div><div class="tiny muted">${isGym(d)?'Oggi è giorno di palestra':'Oggi non è previsto allenamento'}</div><h3 style="margin-top:2px">${esc(g.nome)}</h3><div class="small muted">${g.esercizi.length} esercizi · ~${durataGiorno(g)} min · ~${ses.kcal} kcal</div></div>${log.fatto?'<span class="badge ok">Completato</span>':''}</div>
 <div class="btns"><button class="btn tint sm" data-act="photoMachine">${ic('camera',18)} Fotografa un macchinario</button><button class="btn plain sm" data-act="importScheda">Aggiorna scheda</button></div></div>
 ${g.esercizi.map((e,ei)=>{const sets=log.giorno===idx?(log.set?.[ei]||[]):[];const se=Math.max(1,Math.min(12,n(e.serie)||3));return`<div class="ex"><div class="sum"><div class="main"><h3>${esc(e.nome)}</h3><div class="small muted">${esc(e.serie)} × ${esc(e.rip)} · recupero ${esc(e.recupero||'—')}${e.carico?' · '+esc(e.carico):''}</div>${e.note?`<div class="tiny muted" style="margin-top:4px">${esc(e.note)}</div>`:''}</div><button class="btn plain sm" data-act="howto" data-i="${ei}">Come si fa</button></div>
  <div class="sets">${Array.from({length:se},(_,si)=>`<button class="set ${sets[si]?'ok':''}" data-act="set" data-e="${ei}" data-s="${si}" data-g="${idx}" aria-label="Serie ${si+1}">${si+1}</button>`).join('')}</div>
  <div class="kg"><span class="muted">Carico</span><input type="number" inputmode="decimal" step="0.5" value="${esc(log.giorno===idx?(log.kg?.[ei]??''):'')}" data-kg="${ei}" data-g="${idx}" placeholder="${esc(last[g.nome+'|'+e.nome]??'kg')}"><span class="tiny muted">${last[g.nome+'|'+e.nome]?`ultima volta ${esc(last[g.nome+'|'+e.nome])} kg`:''}</span></div></div>`}).join('')}
 <div class="btns"><button class="btn wide ${log.fatto?'gray':''}" data-act="gymDone" data-g="${idx}">${log.fatto?'Segnato come completato':'Allenamento completato'}</button></div>
 </div><div>
 ${p.scheda.note?`<div class="card"><h3>Note del PT</h3><p class="small" style="margin:6px 0 0;white-space:pre-wrap">${esc(p.scheda.note)}</p></div>`:''}
 <h2 style="margin-top:4px">Storico</h2>${hist()}</div></div>`;
}
function prevKg(){const o={},gs=S.profilo.scheda.giorni;for(const d of Object.keys(S.allen.log).sort()){if(d>=UI.gd)break;const l=S.allen.log[d],g=gs[l.giorno];if(!g)continue;for(const k in l.kg||{})if(n(l.kg[k])&&g.esercizi[k])o[g.nome+'|'+g.esercizi[k].nome]=l.kg[k]}return o}
function hist(){const L=Object.entries(S.allen.log).filter(([,l])=>l.fatto).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,8);if(!L.length)return`<div class="card empty small">Gli allenamenti completati compaiono qui.</div>`;return`<div class="list">${L.map(([d,l])=>`<div class="row"><div class="main"><div>${esc(S.profilo.scheda.giorni[l.giorno]?.nome||'Allenamento')}</div><div class="tiny muted" style="text-transform:capitalize">${esc(fmtD(d))}</div></div>${ic('check',18)}</div>`).join('')}</div>`}

/* ============ AGENDA ============ */
function agendaEvents(from,days){
 const p=S.profilo,ses=sessione(),out=[];
 for(let i=0;i<days;i++){const d=addD(from,i);
  if(p.palestra.giorni.includes(wd(d))){const gi=gymIndex(d),g=p.scheda.giorni[gi];const v=n(p.palestra.viaggio);out.push({d,ora:hmAdd(p.palestra.ora,-v),dur:ses.min+2*v,titolo:'Palestra'+(g?' – '+g.nome:''),tipo:'palestra',auto:1,dett:`Allenamento ${ses.min} min + ${v} min di spostamento all’andata e al ritorno`})}
  if(p.mealPrep.attivo&&wd(d)===+p.mealPrep.giorno)out.push({d,ora:p.mealPrep.ora,dur:90,titolo:'Meal prep della settimana',tipo:'cucina',auto:1,dett:'Prepara i pasti segnati “meal prep”'});
  if(isGym(d)&&n(p.tempoSeraPalestra)<15&&p.lavoro.giorni.includes(wd(addD(d,1)))&&!(p.mealPrep.attivo))out.push({d,ora:hmAdd(p.lavoro.inizio,-60),dur:15,titolo:'Prepara il pranzo di domani',tipo:'cucina',auto:1,dett:'Stasera hai palestra: preparalo stamattina'});
 }
 for(const e of S.agenda.eventi){if(e.data>=from&&e.data<addD(from,days))out.push({d:e.data,ora:e.ora,dur:n(e.durata),titolo:e.titolo,tipo:e.tipo,id:e.id})}
 return out.sort((a,b)=>(a.d+a.ora)<(b.d+b.ora)?-1:1);
}
function hmAdd(hm,min){const[h,m]=String(hm||'00:00').split(':').map(Number);let t=h*60+m+min;t=(t+1440)%1440;return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}
function vAgenda(){
 const from=today(),ev=agendaEvents(from,14);const by={};ev.forEach(e=>(by[e.d]??=[]).push(e));
 const col={palestra:'var(--green)',cucina:'var(--orange)',pt:'var(--blue)',dietologo:'var(--r1)',altro:'var(--ink3)'};
 return head('Agenda','Prossime due settimane')+`<div class="grid two"><div>
 ${Object.keys(by).length?Object.keys(by).map(d=>`<div class="ghead" style="text-transform:capitalize">${esc(fmtD(d))}</div><div class="list">${by[d].map(e=>`<div class="row"><span class="time">${esc(e.ora)}</span><span style="width:4px;align-self:stretch;border-radius:4px;background:${col[e.tipo]||col.altro}"></span><div class="main"><div>${esc(e.titolo)}</div><div class="tiny muted">${e.dur?esc(Math.floor(e.dur/60)+' h '+(e.dur%60)+' min'):''}${e.dett?' · '+esc(e.dett):''}</div></div>${e.id?`<button class="btn red" data-act="delEv" data-id="${e.id}" aria-label="Elimina">${ic('trash',18)}</button>`:''}</div>`).join('')}</div>`).join(''):`<div class="card empty">Imposta i giorni di palestra nel profilo.</div>`}
 </div><div>
 <div class="card"><h3>Aggiungi un appuntamento</h3>
  <label class="field" style="padding:10px 0 0"><span>Cosa</span><input type="text" id="evT" placeholder="Es. Controllo con il dietologo"></label>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"><label><span class="tiny muted">Giorno</span><input type="date" id="evD" value="${today()}"></label><label><span class="tiny muted">Ora</span><input type="time" id="evH" value="18:00"></label></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"><label><span class="tiny muted">Durata (min)</span><input type="number" id="evM" value="60" inputmode="numeric"></label><label><span class="tiny muted">Tipo</span><select id="evY"><option value="pt">Con il PT</option><option value="palestra">Palestra extra</option><option value="dietologo">Dietologo</option><option value="altro">Altro</option></select></label></div>
  <div class="btns"><button class="btn" data-act="addEv">Aggiungi</button></div></div>
 <div class="card"><h3>Apple Calendar</h3><p class="small muted" style="margin:6px 0 0">Scarico un file calendario con palestra e meal prep delle prossime due settimane, con avviso 30 minuti prima: aprilo e l’iPhone ti chiede di aggiungere gli eventi.</p>
  <div class="btns"><button class="btn" data-act="calCopy">${ic('agenda',18)} Aggiungi 2 settimane al Calendario</button></div>
  <p class="tiny muted" style="margin:10px 0 0">Gli orari della palestra includono gli spostamenti (${esc(S.profilo.palestra.viaggio)} min) e la durata stimata dalla scheda (${sessione().min} min).</p></div>
 </div></div>`;
}

/* ============ SPESA ============ */
const REP=[['Integratori e barrette',/whey|proteine in polvere|barrett|creatina|integrat|caseine|bcaa/],['Carne e pesce',/pollo|tacchino|manzo|vitell|maiale|lonza|bresaola|prosciutto|salmone|tonno|merluzz|pesce|gamber|orata|branzin|platess|sgombr|hamburger|carne|affettat|fesa/],['Latticini e uova',/latte|yogurt|skyr|formagg|mozzarell|ricotta|parmigian|grana|fiocchi di latte|uov|album|kefir|feta|stracchin/],['Frutta e verdura',/insalat|zucchin|pomodor|spinac|broccol|carot|peperon|melanzan|frutt|mela|banan|kiwi|aranc|limon|cipoll|aglio|verdur|patat|fagiolin|cavol|fungh|rucol|lattug|finocch|asparag|avocado|frag|mirtill|pera|prezzemol|basilic|cetriol|sedano|zucca/],['Pane, pasta e cereali',/pane|pasta|riso|farro|orzo|quinoa|avena|gallett|cracker|cereal|piadin|tortill|cous|fett[ae] biscott|wasa|grissin|gnocch/],['Dispensa',/olio|aceto|sale|spezi|miele|marmellat|ceci|lenticch|fagiol|piselli|passata|burro|frutta secca|mandorl|noc|cioccolat|caff|cacao|zucchero|dolcific|sugo|pesto|salsa|senape|ketchup|maionese|farina|lievito/]];
const norm=s=>String(s||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/\b(crud[oaie]|cott[oaie]|fresc[oaie]|surgelat[oaie]|in scatola|sgocciolat[oaie])\b/g,'').replace(/\s+/g,' ').trim();
function reparto(k){for(const[r,re]of REP)if(re.test(k))return r;return'Altro'}
function vSpesa(){
 const sp=S.spesa,items=sp.items;const days=Array.from({length:sp.giorni},(_,i)=>addD(today(),i)),missing=days.filter(d=>!S.piani[d]);
 const groups={};items.forEach((it,i)=>(groups[it.rep||'Altro']??=[]).push([it,i]));
 const order=[...REP.map(r=>r[0]),'Altro'];
 return head('Lista della spesa',`Per i prossimi ${sp.giorni} giorni`)+`<div class="grid two"><div>
 <div class="seg">${[3,5,7].map(g=>`<button class="${sp.giorni===g?'on':''}" data-act="spDays" data-g="${g}">${g} giorni</button>`).join('')}</div>
 ${missing.length?`<div class="note">Mancano i pasti per ${missing.length} ${missing.length===1?'giorno':'giorni'} (${missing.map(d=>G[wd(d)]+' '+(+d.slice(8))).join(', ')}).<div class="btns"><button class="btn sm" data-act="genMissing">Crea i pasti mancanti</button></div></div>`:''}
 <div class="btns"><button class="btn" data-act="spGen">${ic('refresh',18)} Genera dai pasti</button><button class="btn tint" data-act="spCopy">${ic('copy',18)} Copia</button></div>
 ${items.length?order.filter(r=>groups[r]).map(r=>`<div class="ghead">${esc(r)}</div><div class="list">${groups[r].map(([it,i])=>`<div class="row ${it.preso?'done':''}"><button class="set ${it.preso?'ok':''}" style="width:30px;height:30px;border-width:1.5px" data-act="spTick" data-i="${i}" aria-label="Preso">${it.preso?ic('check',16):''}</button><div class="main">${esc(it.nome)}</div><span class="num muted small">${qty(it)}</span>${it.manuale?`<button class="btn red" data-act="spDel" data-i="${i}" aria-label="Elimina">${ic('x',16)}</button>`:''}</div>`).join('')}</div>`).join(''):`<div class="card empty" style="margin-top:14px">Premi “Genera dai pasti”: sommo gli ingredienti dei pasti previsti e li divido per reparto.</div>`}
 </div><div>
 ${window.FX?.spesaSide?.()||''}<div class="card"><h3>Aggiungi a mano</h3><div class="composer" style="margin-top:8px"><input type="text" id="spNew" placeholder="Es. detersivo, caffè…"><button class="btn" data-act="spAdd">${ic('plus',18)}</button></div></div>
 <div class="note blue small">Le quantità sono a crudo e sommano i pasti di più giorni: arrotonda alla confezione più vicina. Gli articoli già spuntati restano spuntati quando rigeneri.</div>
 </div></div>`;
}
function qty(it){if(!n(it.g))return'';if(/uov/.test(it.key)&&!/album/.test(it.key))return`${r0(it.g)} g · ≈ ${Math.max(1,Math.round(n(it.g)/55))} uova`;return n(it.g)>=1000?(n(it.g)/1000).toLocaleString('it-IT',{maximumFractionDigits:2})+' kg':r0(it.g)+' g'}

/* ============ render ============ */
const VIEWS={oggi:vOggi,cibo:vCibo,palestra:vGym,agenda:vAgenda,spesa:vSpesa};
function render(){
 $('#tabs').innerHTML=TABS.map(([k,l])=>`<a href="#${k}" class="${UI.tab===k?'on':''}" aria-label="${l}">${ic(k==='palestra'?'palestra':k,26)}${l}</a>`).join('');
 const y=scrollY;$('#app').innerHTML=VIEWS[UI.tab]();scrollTo(0,y);
 if(UI.tab==='oggi')drawWeight();
}
function route(){const h=location.hash.slice(1);UI.tab=VIEWS[h]?h:'oggi';render();scrollTo(0,0)}
addEventListener('hashchange',route);

/* ============ sheet ============ */
function sheet(title,html){$('#shT').textContent=title;$('#shB').innerHTML=html;$('#ov').hidden=false;document.body.classList.add('lock');$('#shB').scrollTop=0}
function closeSheet(){$('#ov').hidden=true;document.body.classList.remove('lock');UI.photo=null;render()}
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')closeSheet()});

/* ============ profilo ============ */
const ATTR=['forno','friggitrice ad aria','microonde','piano cottura','frigo','freezer','bollitore','tostapane','frullatore','vaporiera','piastra','nessuna'];
function getP(path){return path.split('.').reduce((o,k)=>o?.[k],S)}
function setP(path,v){const ks=path.split('.'),last=ks.pop();const o=ks.reduce((o,k)=>o[k],S);o[last]=v}
const F=(lab,path,type='text',extra='')=>{const v=getP(path);return`<label class="field inl"><span>${lab}</span><input type="${type}" data-b="${path}" value="${esc(v)}" ${type==='number'?'inputmode="decimal" step="any"':''} ${extra}></label>`};
const SEL=(lab,path,opts)=>`<label class="field inl"><span>${lab}</span><select data-b="${path}">${opts.map(([v,l])=>`<option value="${v}" ${String(getP(path))===String(v)?'selected':''}>${l}</option>`).join('')}</select></label>`;
const DAYS=(path)=>`<div class="field"><div class="chips">${[1,2,3,4,5,6,0].map(g=>`<button class="chip ${getP(path).includes(g)?'on':''}" data-act="tday" data-p="${path}" data-v="${g}">${G[g]}</button>`).join('')}</div></div>`;
function vProfilo(){const p=S.profilo,t=targets(today());return`
 <div class="note blue" id="tprev">${tprev()}</div>
 <div class="ghead">Tu</div><div class="list">${F('Nome','profilo.nome')}${SEL('Sesso','profilo.sesso',[['m','Uomo'],['f','Donna']])}${F('Età','profilo.eta','number')}${F('Altezza (cm)','profilo.altezza','number')}${F('Peso attuale (kg)','profilo.peso','number')}</div>
 <div class="ghead">Obiettivo</div><div class="list">${F('Peso di partenza (kg)','profilo.pesoIniziale','number')}${F('Peso obiettivo (kg)','profilo.pesoObiettivo','number')}${SEL('Ritmo','profilo.ritmo',[[0.25,'0,25 kg/settimana'],[0.5,'0,5 kg/settimana'],[0.75,'0,75 kg/settimana']])}${F('Zona da migliorare','profilo.zona')}${F('Bicchieri d’acqua al giorno','profilo.acqua','number')}</div>
 <div class="gfoot">Oltre 0,75 kg a settimana si perde più muscolo: non lo propongo.</div>
 <div class="ghead">Lavoro</div><div class="list">${SEL('Tipo di lavoro','profilo.lavoro.tipo',Object.entries(LAV))}${F('Inizio','profilo.lavoro.inizio','time')}${F('Fine','profilo.lavoro.fine','time')}${SEL('Pranzo nei giorni di lavoro','profilo.lavoro.pranzo',[['lavoro','Al lavoro'],['casa','A casa']])}${DAYS('profilo.lavoro.giorni')}</div>
 <div class="ghead">Palestra</div><div class="list">${DAYS('profilo.palestra.giorni')}${F('Orario','profilo.palestra.ora','time')}${F('Durata (min, 0 = dalla scheda)','profilo.palestra.durata','number')}${F('Spostamento (min per tratta)','profilo.palestra.viaggio','number')}${F('Kcal a sessione (0 = stima)','profilo.palestra.kcalSessione','number')}${F('Minuti liberi la sera della palestra','profilo.tempoSeraPalestra','number')}</div>
 <div class="gfoot">Se la sera della palestra non hai tempo, il pranzo del giorno dopo lo sposto sul meal prep o su qualcosa da fare in 10 minuti la mattina.</div>
 <div class="ghead">Orari dei pasti</div><div class="list">${F('Colazione','profilo.pasti.colazione','time')}${F('Pranzo','profilo.pasti.pranzo','time')}${F('Spuntino','profilo.pasti.spuntino','time')}${F('Cena','profilo.pasti.cena','time')}</div>
 <div class="ghead">Meal prep</div><div class="list">${SEL('Lo faccio','profilo.mealPrep.attivo',[[true,'Sì'],[false,'No']])}${SEL('Giorno','profilo.mealPrep.giorno',[1,2,3,4,5,6,0].map(g=>[g,GL[g]]))}${F('Ora','profilo.mealPrep.ora','time')}</div>
 <div class="ghead">Cosa hai a casa</div><div class="list"><div class="field"><div class="chips">${ATTR.filter(a=>a!=='nessuna').map(a=>`<button class="chip ${p.attrezzi.casa.includes(a)?'on':''}" data-act="tattr" data-w="casa" data-v="${a}">${a}</button>`).join('')}</div></div></div>
 <div class="ghead">Cosa hai al lavoro</div><div class="list"><div class="field"><div class="chips">${ATTR.map(a=>`<button class="chip ${p.attrezzi.lavoro.includes(a)?'on':''}" data-act="tattr" data-w="lavoro" data-v="${a}">${a}</button>`).join('')}</div></div></div>
 <div class="gfoot">Al lavoro non ti propongo piatti che servono forno o fornelli: solo cose da scaldare, da friggitrice o già pronte.</div>
 <div class="ghead">Integratori</div><div class="list">${p.integratori.map((x,i)=>`<div class="field"><div style="display:grid;grid-template-columns:1.4fr 1fr;gap:8px"><input type="text" data-b="profilo.integratori.${i}.nome" value="${esc(x.nome)}" placeholder="Nome"><input type="text" data-b="profilo.integratori.${i}.dose" value="${esc(x.dose)}" placeholder="Dose"></div><div style="display:grid;grid-template-columns:1.4fr 1fr auto;gap:8px;margin-top:8px"><input type="text" data-b="profilo.integratori.${i}.quando" value="${esc(x.quando)}" placeholder="Quando"><input type="number" inputmode="decimal" data-b="profilo.integratori.${i}.kcal" value="${esc(x.kcal)}" placeholder="kcal"><button class="btn red" data-act="delInt" data-i="${i}" aria-label="Elimina">${ic('trash',18)}</button></div></div>`).join('')}<div class="field"><button class="btn plain" data-act="addInt">${ic('plus',18)} Aggiungi integratore</button></div></div>
 ${window.FX?.profiloExtra?.()||''}<div class="ghead">Abitudini e gusti</div><div class="list"><label class="field"><span>Barrette e snack che usi</span><textarea data-b="profilo.snack" style="min-height:60px" placeholder="Es. barretta proteica 20 g prot / 200 kcal">${esc(p.snack)}</textarea></label><label class="field"><span>Cosa ti piace</span><textarea data-b="profilo.preferenze" style="min-height:60px">${esc(p.preferenze)}</textarea></label><label class="field"><span>Da evitare (non ti piace, intolleranze)</span><textarea data-b="profilo.esclusi" style="min-height:60px">${esc(p.esclusi)}</textarea></label></div>
 <div class="ghead">Cheat day</div><div class="list">${SEL('Attivo','profilo.cheat.attivo',[[true,'Sì'],[false,'No']])}${SEL('Giorno','profilo.cheat.giorno',[1,2,3,4,5,6,0].map(g=>[g,GL[g]]))}${SEL('Tipo','profilo.cheat.tipo',[['pasto','Un pasto libero'],['giorno','Giornata libera']])}${SEL('Kcal da mettere da parte al giorno','profilo.cheat.risparmio',[[50,'50'],[100,'100'],[150,'150'],[200,'200']])}</div>
 <div class="ghead">Dieta del dietologo</div><div class="list"><label class="field"><span>Testo della dieta (incolla o importa da foto)</span><textarea data-b="profilo.dieta.testo" placeholder="Colazione: …">${esc(p.dieta.testo)}</textarea></label>${F('Kcal giornaliere indicate (0 = calcolo io)','profilo.dieta.kcal','number')}${F('Kcal nei giorni di palestra (se diverse)','profilo.dieta.kcalPalestra','number')}${SEL('Come usarla','profilo.dieta.modalita',[['adatta','Base da rispettare, adattando le scelte'],['rigida','Alla lettera'],['ignora','Non usarla per le calorie']])}<div class="field"><button class="btn plain" data-act="importDieta">${ic('camera',18)} Importa da foto o testo</button></div></div>
 <div class="gfoot">Se c’è, la dieta del dietologo ha la precedenza sui miei calcoli. Le scelte mediche restano sue.</div>
 <div class="ghead">Scheda del PT</div><div class="list"><div class="field"><div class="small">${p.scheda.giorni.length?p.scheda.giorni.map(g=>`<b>${esc(g.nome)}</b> · ${g.esercizi.length} esercizi`).join('<br>'):'Nessuna scheda caricata.'}</div></div><div class="field"><button class="btn plain" data-act="importScheda">${ic('camera',18)} Importa o aggiorna la scheda</button></div></div>
 <div class="ghead">I tuoi dati</div><div class="list"><div class="field"><div class="small">${syncPill()}</div><p class="small muted" style="margin:8px 0 0">${CLOUD?'Salvati nel tuo account Claude, in uno spazio privato che solo tu vedi. Cambiando telefono basta accedere a Claude con lo stesso account e riaprire Forma.':'Sono salvati su questo telefono. Tieni Forma aggiunta alla schermata Home (così iOS non li cancella) e fai ogni tanto un backup qui sotto.'} Le foto dei pasti non vengono conservate: tengo solo il risultato.</p></div><div class="field"><button class="btn plain" data-act="export">Esporta backup (.json)</button><button class="btn plain" data-act="import">Importa backup</button></div></div>
 <div style="height:20px"></div>`}
function tprev(){const t=targets(today()),w=settimana(today());const avg=Math.round(w.reduce((a,x)=>a+targets(x).kcal,0)/7);return`Oggi: <b class="num">${fmt(t.kcal)} kcal</b> · P ${t.prot} · C ${t.carb} · G ${t.fat}. Media settimana ${fmt(avg)} kcal, ritmo previsto ~${ritmoReale(today()).toFixed(2)} kg/sett.${t.fonte==='dietologo'?' Calorie dal dietologo.':''}`}

/* ============ azioni ============ */
const A={};
A.closeSheet=closeSheet;
A.profilo=()=>sheet('Profilo',vProfilo());
A.cday=b=>{UI.cd=b.dataset.d;render()};
A.goPlan=b=>{UI.cd=b.dataset.d;location.hash='cibo'};
A.goGym=()=>{UI.gd=today();UI.gsel=null;location.hash='palestra'};
A.gsel=b=>{UI.gsel=+b.dataset.i;render()};
A.water=()=>{const d=today();day(d).acqua++;saveDay(d);render();toast(`Acqua: ${day(d).acqua} / ${S.profilo.acqua}`)};
A.tday=b=>{const a=getP(b.dataset.p),v=+b.dataset.v,i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);b.classList.toggle('on');save('profilo');$('#tprev').innerHTML=tprev()};
A.tattr=b=>{const a=S.profilo.attrezzi[b.dataset.w],v=b.dataset.v,i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);b.classList.toggle('on');save('profilo')};
A.addInt=()=>{S.profilo.integratori.push({nome:'',dose:'',quando:'',kcal:0});save('profilo');A.profilo();$('#shB').scrollTop=1e5};
A.delInt=b=>{S.profilo.integratori.splice(+b.dataset.i,1);save('profilo');const y=$('#shB').scrollTop;A.profilo();$('#shB').scrollTop=y};

/* pesata */
A.weigh=()=>sheet('Peso e misure',`<div class="list">${`<label class="field inl"><span>Giorno</span><input type="date" id="wD" value="${today()}"></label><label class="field inl"><span>Peso (kg)</span><input type="number" inputmode="decimal" step="0.1" id="wK" value="${pesoAttuale()}"></label><label class="field inl"><span>Vita (cm)</span><input type="number" inputmode="decimal" step="0.5" id="wV" placeholder="facoltativo"></label><label class="field inl"><span>Fianchi (cm)</span><input type="number" inputmode="decimal" step="0.5" id="wF" placeholder="facoltativo"></label>`}</div><div class="gfoot">Pesati la mattina, dopo il bagno, prima di mangiare. Misura i fianchi nel punto più largo.</div><div class="btns"><button class="btn wide" data-act="saveW">Salva</button></div>
 ${S.misure.list.length?`<div class="ghead">Registrazioni</div><div class="list">${[...S.misure.list].sort((a,b)=>a.d<b.d?1:-1).slice(0,15).map(m=>`<div class="row"><div class="main">${esc(m.d.split('-').reverse().join('/'))}</div><span class="num small">${n(m.kg)} kg${m.vita?' · vita '+m.vita:''}${m.fianchi?' · fianchi '+m.fianchi:''}</span><button class="btn red" data-act="delW" data-d="${m.d}">${ic('trash',18)}</button></div>`).join('')}</div>`:''}`);
A.saveW=()=>{const d=$('#wD').value||today(),kg=n($('#wK').value);if(!kg)return toast('Inserisci il peso');const L=S.misure.list.filter(x=>x.d!==d);L.push({d,kg,vita:n($('#wV').value)||null,fianchi:n($('#wF').value)||null});S.misure.list=L;save('misure');if(d>=(L.map(x=>x.d).sort().at(-1)||d)){S.profilo.peso=kg;save('profilo')}closeSheet();toast('Peso salvato: i target sono aggiornati')};
A.delW=b=>{S.misure.list=S.misure.list.filter(x=>x.d!==b.dataset.d);save('misure');A.weigh()};

/* pasti: segna mangiato */
A.eat=b=>{const d=b.dataset.d,i=+b.dataset.i,m=S.piani[d]?.pasti[i];if(!m)return;const dd=day(d);
 if(m.mangiato){dd.voci=dd.voci.filter(v=>v.id!==m.voce);m.mangiato=false;m.voce=null}
 else{const s=sumIng(m.ingredienti),id=uid();dd.voci.push({id,ora:m.ora||nowHM(),pasto:m.tipo,nome:m.nome,kcal:r0(s.kcal),p:r0(s.p),c:r0(s.c),f:r0(s.f),fonte:'piano'});m.mangiato=true;m.voce=id}
 dd.voci.sort((a,b)=>a.ora<b.ora?-1:1);saveDay(d);save('piani');render()};
A.delVoce=b=>{const d=b.dataset.d,dd=day(d);dd.voci=dd.voci.filter(v=>v.id!==b.dataset.id);for(const m of S.piani[d]?.pasti||[])if(m.voce===b.dataset.id){m.mangiato=false;m.voce=null;save('piani')}saveDay(d);render()};

/* pasti: generazione */
function slots(d){const p=S.profilo,t=targets(d),lav=p.lavoro.giorni.includes(wd(d));const s=[['Colazione',p.pasti.colazione,'casa'],['Pranzo',p.pasti.pranzo,lav&&p.lavoro.pranzo==='lavoro'?'lavoro':'casa'],['Spuntino',p.pasti.spuntino,lav&&p.pasti.spuntino<p.lavoro.fine?'lavoro':'casa'],['Cena',p.pasti.cena,'casa']];
 if(t.gym){const o=p.palestra.ora;s.push(['Pre-allenamento',hmAdd(o,-75),'dove ti trovi']);if(p.pasti.cena<hmAdd(o,sessione().min))s.push(['Post-allenamento',hmAdd(o,sessione().min+10),'palestra o casa'])}
 return s.sort((a,b)=>a[1]<b[1]?-1:1)}
function genPrompt(d,{only,kcal,prot,carb,fat,hint,keep}={}){
 const t=targets(d),p=S.profilo,prevGym=isGym(addD(d,-1)),lav=p.lavoro.giorni.includes(wd(d));
 const sl=slots(d).filter(s=>!only||only.includes(s[0]));
 const K=kcal??t.kcal,P=prot??t.prot,C=carb??t.carb,Fa=fat??t.fat;
 return `Sei un nutrizionista sportivo italiano. Crea ${only?'SOLO questi pasti':'i pasti'} per ${GL[wd(d)]} ${d}.
${ctxProfilo()}

GIORNATA: ${t.cheat?(p.cheat.tipo==='pasto'?'CHEAT DAY con un pasto libero a cena: tieni colazione e pranzo leggeri e molto proteici, la cena è libera ma indica una stima ragionevole (es. pizza margherita intera ~850 kcal) per stare nel totale':'CHEAT DAY a mantenimento: scelte più libere ma il totale resta quello'):t.gym?`giorno di PALESTRA alle ${p.palestra.ora} (~${t.ses.min} min): più carboidrati attorno all'allenamento, pre-allenamento digeribile 60-90 min prima, proteine dopo`:'giorno di RIPOSO: carboidrati più bassi, verdure abbondanti'}. ${lav?`Lavora ${p.lavoro.inizio}-${p.lavoro.fine}.`:'Non lavora.'}
${prevGym&&lav?`La sera prima ha la palestra e solo ${n(p.tempoSeraPalestra)} min liberi: il pranzo di oggi NON deve richiedere preparazione la sera prima. Usa: meal prep${p.mealPrep.attivo?' ('+GL[p.mealPrep.giorno]+')':''}, preparazione la mattina in ≤10 min, oppure cottura sul posto con l'attrezzatura del lavoro.`:''}
${keep?`Pasti già consumati o fissati oggi (non rifarli): ${keep}`:''}
${hint?`Indicazioni dell'utente per oggi: ${hint}`:''}

PASTI DA CREARE (tipo, ora, luogo): ${sl.map(s=>s[0]+' '+s[1]+' ('+s[2]+')').join('; ')}.
OBIETTIVO ${only?'PER QUESTI PASTI INSIEME':'DELLA GIORNATA'}: ${Math.round(K)} kcal (tolleranza ±2%), proteine ${Math.round(P)} g, carboidrati ${Math.round(C)} g, grassi ${Math.round(Fa)} g.
REGOLE:
- Ogni pasto deve essere fattibile con l'attrezzatura del luogo in cui si mangia. Al lavoro (${p.attrezzi.lavoro.join(', ')||'niente'}) niente piatti che richiedono forno o fornelli: solo cose portate pronte, da scaldare o da cuocere con quell'attrezzatura. Niente preparazioni lunghe (pollo intero, lasagne) nei giorni feriali se non come meal prep.
- Se un integratore si assume in quel momento (es. whey post-allenamento), mettilo tra gli ingredienti e contalo.
- Piatti italiani realistici, porzioni pesabili, alimenti da supermercato.
- ${NUTRI}
${window.FX?.genRules?.(d)||''}
- Somma gli ingredienti e correggi le grammature finché il totale rientra nell'obiettivo.
FORMATO: solo JSON {"pasti":[{"tipo":"Pranzo","ora":"13:00","dove":"lavoro","attrezzo":"microonde","prep":"al momento|la mattina|la sera prima|meal prep","minuti":10,"nome":"…","ingredienti":[${ING}],"procedimento":"passi brevi"}],"nota":"una frase utile per la giornata"}`;
}
function cleanMeals(arr){return(Array.isArray(arr)?arr:[]).map(m=>({tipo:String(m.tipo||'Pasto'),ora:String(m.ora||'12:00').slice(0,5),dove:String(m.dove||''),attrezzo:String(m.attrezzo||''),prep:String(m.prep||'al momento'),minuti:n(m.minuti),nome:String(m.nome||'Pasto'),procedimento:String(m.procedimento||''),ingredienti:(Array.isArray(m.ingredienti)?m.ingredienti:[]).map(g=>({nome:String(g.nome||''),g:n(g.g),kcal:n(g.kcal),p:n(g.p),c:n(g.c),f:n(g.f)})).filter(g=>g.nome)})).filter(m=>m.ingredienti.length)}
async function genDay(d,hint){
 const r=await aiJson(genPrompt(d,{hint}),{cache:false});const pasti=cleanMeals(r?.pasti);if(!pasti.length)throw{code:'invalid_json'};
 S.piani[d]={pasti:pasti.sort((a,b)=>a.ora<b.ora?-1:1),nota:String(r.nota||''),hint:hint||'',gen:Date.now()};window.FX?.afterGen?.(d);
 autoAlign(d);save('piani');
}
function scaleMeal(m,f){for(const g of m.ingredienti){if(/whey|proteine in polvere|integrat|creatina|barrett/i.test(g.nome))continue;const k=Math.max(5,Math.round(g.g*f/5)*5)/(g.g||1);g.g=Math.round(g.g*k);g.kcal=Math.round(g.kcal*k);g.p=Math.round(g.p*k*10)/10;g.c=Math.round(g.c*k*10)/10;g.f=Math.round(g.f*k*10)/10}}
function autoAlign(d,force){const pl=S.piani[d];if(!pl)return;const t=targets(d),eaten=pl.pasti.filter(m=>m.mangiato||m.fisso),open=pl.pasti.filter(m=>!m.mangiato&&!m.fisso);const fixed=sumIng(eaten.flatMap(m=>m.ingredienti)).kcal,cur=sumIng(open.flatMap(m=>m.ingredienti)).kcal;if(!cur)return;const goal=t.kcal-fixed;if(goal<=100)return;const diff=goal-cur;if(!force&&Math.abs(diff)<=t.kcal*0.03)return;for(let k=0;k<3;k++){const c2=sumIng(open.flatMap(m=>m.ingredienti)).kcal;open.forEach(m=>scaleMeal(m,goal/c2))}}
A.gen=async b=>{const d=b.dataset.d,hint=$('#hint')?.value.trim()||'';busy(b,true,'Creo i pasti…');try{await genDay(d,hint);render();toast('Pasti pronti')}catch(e){busy(b,false);toast(aiErr(e))}};
A.genWeek=async b=>{const from=b.dataset.d;busy(b,true,'1 di 7…');let ok=0;try{for(let i=0;i<7;i++){b.innerHTML=`<span class="spin"></span> ${i+1} di 7…`;const d=addD(from,i);if(S.piani[d]&&i>0){ok++;continue}await genDay(d,i===0?($('#hint')?.value.trim()||''):'');ok++}render();toast('Settimana pronta')}catch(e){render();toast(`Creati ${ok} giorni. `+aiErr(e))}};
A.genMissing=async b=>{const days=Array.from({length:S.spesa.giorni},(_,i)=>addD(today(),i)).filter(d=>!S.piani[d]);busy(b,true);let ok=0;try{for(const d of days){b.innerHTML=`<span class="spin"></span> ${ok+1} di ${days.length}…`;await genDay(d,'');ok++}render();toast('Pasti creati: ora genera la lista')}catch(e){render();toast(aiErr(e))}};
A.align=b=>{autoAlign(b.dataset.d,true);save('piani');render();toast('Grammature ricalcolate')};
A.swap=async b=>{const d=b.dataset.d,i=+b.dataset.i,pl=S.piani[d],m=pl.pasti[i],s=sumIng(m.ingredienti);busy(b,true,'Cerco…');
 try{const r=await aiJson(genPrompt(d,{only:[m.tipo],kcal:s.kcal,prot:s.p,carb:s.c,fat:s.f,hint:`Proponi un piatto DIVERSO da "${m.nome}", stesso luogo (${m.dove}) e stessi vincoli. Crea un solo pasto di tipo ${m.tipo} alle ${m.ora}.`}),{cache:false});const nm=cleanMeals(r?.pasti)[0];if(!nm)throw{code:'invalid_json'};nm.ora=m.ora;nm.tipo=m.tipo;pl.pasti[i]=nm;const f=s.kcal/(sumIng(nm.ingredienti).kcal||s.kcal);if(Math.abs(1-f)>0.03)scaleMeal(nm,f);save('piani');render()}catch(e){busy(b,false);toast(aiErr(e))}};
A.recal=async b=>{const d=b.dataset.d,pl=S.piani[d],t=targets(d),tot=totDay(d);const open=pl.pasti.filter(m=>!m.mangiato&&m.ora>=nowHM().slice(0,5));if(!open.length)return toast('Non ci sono pasti rimasti da ricalibrare');
 const rk=t.kcal-tot.kcal,rp=Math.max(0,t.prot-tot.p),rc=Math.max(0,t.carb-tot.c),rf=Math.max(0,t.fat-tot.f);
 if(rk<250)return sheet('Ricalibra',`<div class="note">Ti restano solo ${fmt(Math.max(0,rk))} kcal${rk<0?' (sei sopra)':''}. Per il resto della giornata: verdure a volontà, una fonte magra di proteine (es. 150 g di albume, 170 g di yogurt greco 0%) e niente condimenti extra. Non serve compensare digiunando: domani si riparte normale.</div>`);
 busy(b,true,'Ricalibro…');
 try{const keep=day(d).voci.map(v=>`${v.ora} ${v.nome} (${r0(v.kcal)} kcal)`).join('; ');const r=await aiJson(genPrompt(d,{only:open.map(m=>m.tipo),kcal:rk,prot:rp,carb:rc,fat:rf,keep}),{cache:false});const nm=cleanMeals(r?.pasti);if(!nm.length)throw{code:'invalid_json'};
  pl.pasti=pl.pasti.filter(m=>!open.includes(m)).concat(nm).sort((a,b)=>a.ora<b.ora?-1:1);autoAlign(d);save('piani');render();toast(`Resto della giornata ricalibrato su ${fmt(rk)} kcal`)}catch(e){busy(b,false);toast(aiErr(e))}};

/* registrazione pasti: foto e testo */
function pickPhoto(mode){UI.photoMode=mode;const f=$('#fileIn');f.value='';f.click()}
A.photoFood=b=>{UI.logD=b.dataset.d||today();pickPhoto('food')};
A.photoMachine=()=>pickPhoto('machine');
$('#fileIn').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;UI.photo=f;const url=URL.createObjectURL(f);
 if(UI.photoMode==='food')sheet('Analisi del pasto',`<img class="preview" src="${url}" alt="Foto del pasto"><label class="field" style="padding:12px 0 0"><span>Dettagli che dalla foto non si vedono (facoltativo)</span><input type="text" id="phNote" placeholder="Es. condito con un cucchiaio d’olio, pasta 100 g"></label>${pastoSel()}<div class="btns"><button class="btn wide" data-act="analyze">${ic('spark',18)} Calcola calorie</button></div><div id="res"></div>`);
 else if(UI.photoMode==='machine')sheet('Macchinario',`<img class="preview" src="${url}" alt="Foto del macchinario"><div class="btns"><button class="btn wide" data-act="machine">${ic('spark',18)} Riconosci e spiegami come si usa</button></div><div id="res"></div>`);
 else if(UI.photoMode==='scheda'||UI.photoMode==='dieta')A.importRun(null,true);
});
function pastoSel(){const h=nowHM(),def=h<'10:30'?'Colazione':h<'15:00'?'Pranzo':h<'18:30'?'Spuntino':'Cena';return`<label class="field inl" style="padding:12px 0 0"><span>Pasto</span><select id="phP">${['Colazione','Pranzo','Spuntino','Pre-allenamento','Post-allenamento','Cena','Fuori pasto'].map(x=>`<option ${x===def?'selected':''}>${x}</option>`).join('')}</select></label>`}
A.textFood=b=>{UI.logD=b.dataset.d||today();UI.photo=null;sheet('Cosa hai mangiato',`<label class="field" style="padding:0"><span>Descrivi il pasto, con le quantità se le sai</span><textarea id="phNote" placeholder="Es. 80 g di pasta al pomodoro, 1 mela, una barretta proteica"></textarea></label>${pastoSel()}<div class="btns"><button class="btn wide" data-act="analyze">${ic('spark',18)} Calcola calorie</button></div><div id="res"></div>`)};
A.analyze=async b=>{const note=$('#phNote')?.value.trim()||'';if(!UI.photo&&!note)return toast('Scrivi cosa hai mangiato');busy(b,true,'Analizzo…');
 const pr=`${UI.photo?'Analizza la foto di un pasto. Riconosci ogni alimento e stima il peso in grammi usando riferimenti visivi (piatto standard 26 cm, posate, confezioni). Considera condimenti probabili (olio, salse) e dichiarali.':'Stima un pasto descritto a parole. Se una quantità manca usa una porzione media italiana e dichiaralo.'}
${note?'Indicazioni dell’utente: '+note:''}
Barrette/snack abituali dell’utente (usa questi valori se li riconosci): ${S.profilo.snack||'—'}. Integratori: ${S.profilo.integratori.map(i=>i.nome+' '+i.dose+' '+i.kcal+' kcal').join('; ')||'—'}.
${NUTRI}
Rispondi solo JSON: {"nome":"nome breve del pasto","ingredienti":[${ING}],"affidabilita":"alta|media|bassa","note":"cosa potrebbe sfuggire"}`;
 try{const o=UI.photo?{images:[UI.photo]}:{};const r=await aiJson(pr,o);const ing=cleanMeals([{nome:r?.nome,ingredienti:r?.ingredienti}])[0]?.ingredienti||[];if(!ing.length)throw{code:'invalid_json'};
  UI.res={nome:String(r.nome||'Pasto'),ing:ing.map(g=>({...g,base:g.g||1,k0:g.kcal,p0:g.p,c0:g.c,f0:g.f})),aff:String(r.affidabilita||''),note:String(r.note||''),fonte:UI.photo?'foto':'testo'};busy(b,false);b.hidden=true;showRes()}catch(e){busy(b,false);toast(aiErr(e))}};
function showRes(){const R=UI.res,s=sumIng(R.ing);$('#res').innerHTML=`<div class="card" style="margin-top:14px"><div class="sum"><h3>${esc(R.nome)}</h3><span class="k num" style="font-size:22px;font-weight:700">${fmt(s.kcal)} kcal</span></div>
 <div class="tiny muted">P ${fmt(s.p)} · C ${fmt(s.c)} · G ${fmt(s.f)} · affidabilità ${esc(R.aff||'—')}</div>
 ${R.ing.map((g,i)=>`<div class="kg" style="justify-content:space-between"><span style="flex:1">${esc(g.nome)}</span><input type="number" inputmode="decimal" data-rg="${i}" value="${r0(g.g)}" aria-label="Grammi"><span class="tiny muted num" style="width:64px;text-align:right">${r0(g.kcal)} kcal</span></div>`).join('')}
 ${R.note?`<div class="note small">${esc(R.note)}</div>`:''}<div class="gfoot" style="margin:8px 0 0">Correggi i grammi se li conosci: le calorie si aggiornano. Con la bilancia l’errore scende dal ±20% al ±5%.</div>
 <div class="btns"><button class="btn wide" data-act="logRes">Registra nel diario</button></div></div>`}
A.logRes=()=>{const R=UI.res,s=sumIng(R.ing),d=UI.logD||today(),dd=day(d);dd.voci.push({id:uid(),ora:d===today()?nowHM():($('#phP')?.value==='Colazione'?'08:00':'13:00'),pasto:$('#phP')?.value||'Pasto',nome:R.nome,kcal:r0(s.kcal),p:r0(s.p),c:r0(s.c),f:r0(s.f),fonte:R.fonte});dd.voci.sort((a,b)=>a.ora<b.ora?-1:1);saveDay(d);UI.res=null;closeSheet();const t=targets(d),tot=totDay(d);toast(`Registrato. Restano ${fmt(t.kcal-tot.kcal)} kcal`)};

/* macchinari e tutorial */
function tutHTML(r){for(const k of ['muscoli','regolazioni','passi','errori'])if(!Array.isArray(r[k]))r[k]=r[k]?[String(r[k])]:[];const L=a=>(Array.isArray(a)?a:[]).map(x=>`<li>${esc(x)}</li>`).join('');return`<div class="card" style="margin-top:14px"><h3>${esc(r.macchinario||r.esercizio||'')}</h3>${r.muscoli?.length?`<div class="badges">${r.muscoli.map(m=>`<span class="badge">${esc(m)}</span>`).join('')}</div>`:''}
 ${r.esercizioScheda?`<div class="note blue small">Nella tua scheda: <b>${esc(r.esercizioScheda)}</b>${r.consiglio?' — '+esc(r.consiglio):''}</div>`:r.consiglio?`<div class="note blue small">${esc(r.consiglio)}</div>`:''}
 ${r.regolazioni?.length?`<div class="ghead" style="margin-left:0">Prima di iniziare</div><ul class="small">${L(r.regolazioni)}</ul>`:''}
 <div class="ghead" style="margin-left:0">Esecuzione</div><ol class="small">${L(r.passi)}</ol>
 ${r.errori?.length?`<div class="ghead" style="margin-left:0">Errori da evitare</div><ul class="small">${L(r.errori)}</ul>`:''}
 ${r.respirazione?`<p class="small"><b>Respirazione:</b> ${esc(r.respirazione)}</p>`:''}
 <p class="tiny muted">Se senti dolore articolare fermati e chiedi al tuo PT.</p></div>`}
const TUT=`{"macchinario":"nome","esercizio":"nome esercizio","muscoli":["…"],"esercizioScheda":"esercizio della scheda che corrisponde, o stringa vuota","consiglio":"serie×ripetizioni e carico secondo la scheda","regolazioni":["sedile, schienale, perni…"],"passi":["4-6 passi chiari"],"errori":["3-4 errori comuni"],"respirazione":"…"}`;
A.machine=async b=>{busy(b,true,'Riconosco…');try{const r=await aiJson(`Sei un personal trainer. Identifica il macchinario o l’attrezzo da palestra nella foto e spiega in italiano come si usa in modo sicuro, per un principiante.\nSCHEDA DEL PT:\n${window.FXP?.allow('scheda')===false?'non condivisa':S.profilo.scheda.giorni.map(g=>g.nome+': '+g.esercizi.map(e=>`${e.nome} ${e.serie}x${e.rip} rec ${e.recupero}`).join(', ')).join('\n')||'nessuna'}\nRispondi solo JSON: ${TUT}`,{images:[UI.photo]});busy(b,false);b.hidden=true;$('#res').innerHTML=tutHTML(r||{})}catch(e){busy(b,false);toast(aiErr(e))}};
A.howto=async b=>{const gs=S.profilo.scheda.giorni,idx=UI.gsel??gymIndex(UI.gd),g=gs[Math.max(0,idx)]||gs[0],e=g.esercizi[+b.dataset.i];sheet(e.nome,`<div class="empty"><span class="spin"></span><p>Preparo il tutorial…</p></div>`);
 try{const r=await aiJson(`Sei un personal trainer. Spiega in italiano come eseguire l'esercizio "${e.nome}" (${e.serie}x${e.rip}, recupero ${e.recupero}${e.carico?', carico '+e.carico:''}${e.note?', note del PT: '+e.note:''}) per chi lo fa per la prima volta, in modo sicuro. Indica anche su quale macchinario o attrezzo si fa e come regolarlo.\nRispondi solo JSON: ${TUT}`,{cache:{gcTime:86400000}});if(!$('#ov').hidden)$('#shB').innerHTML=tutHTML({...r,esercizioScheda:'',consiglio:`${e.serie} × ${e.rip}, recupero ${e.recupero||'—'}${e.carico?', '+e.carico:''}`})}catch(err){$('#shB').innerHTML=`<div class="empty">${esc(aiErr(err))}</div>`}};

/* set, carichi, timer recupero */
function logFor(g){const d=UI.gd;let l=S.allen.log[d];if(!l||l.giorno!==g){l=S.allen.log[d]={giorno:g,set:{},kg:{},fatto:false}}return l}
A.set=b=>{const g=+b.dataset.g,e=+b.dataset.e,s=+b.dataset.s,l=logFor(g);const a=l.set[e]??=[];a[s]=!a[s];b.classList.toggle('ok',!!a[s]);save('allen');
 if(a[s]){const ex=S.profilo.scheda.giorni[g].esercizi[e];startTimer(parseRec(ex.recupero))}};
function startTimer(sec){clearInterval(UI.timer);$('#tmr')?.remove();const el=document.createElement('button');el.className='timer';el.id='tmr';el.setAttribute('aria-label','Chiudi timer');document.body.append(el);let left=sec;const tick=()=>{el.innerHTML=`Recupero <span class="num">${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</span> <span style="opacity:.6">${ic('x',16)}</span>`;if(left<=0){clearInterval(UI.timer);el.textContent='Via con la prossima serie';try{navigator.vibrate?.(300)}catch{}setTimeout(()=>el.remove(),2500)}left--};tick();UI.timer=setInterval(tick,1000);el.onclick=()=>{clearInterval(UI.timer);el.remove()}}
A.gymDone=b=>{const l=logFor(+b.dataset.g);l.fatto=!l.fatto;save('allen');render();if(l.fatto)toast('Allenamento salvato')};

/* import scheda e dieta */
A.importScheda=()=>{UI.imp='scheda';sheet('Scheda del PT',`<p class="small muted" style="margin-top:0">Incolla la scheda così com’è, caricala da PDF oppure fotografa il foglio. La trasformo in giorni ed esercizi.</p><textarea id="impT" placeholder="Giorno A – Petto/Tricipiti&#10;Panca piana 4x8 rec 90&quot;&#10;…">${esc(S.profilo.scheda.testo)}</textarea><div class="btns"><button class="btn" data-act="importRun">${ic('spark',18)} Importa dal testo</button><button class="btn tint" data-act="importPhoto">${ic('camera',18)} Da foto</button><button class="btn tint" data-act="fxPdf">${ic('list',18)} Da PDF</button></div><div id="res"></div>`)};
A.importDieta=()=>{UI.imp='dieta';sheet('Dieta del dietologo',`<p class="small muted" style="margin-top:0">Incolla il testo, caricala da PDF o fotografa la dieta. Ne ricavo calorie e regole senza cambiarla.</p><textarea id="impT">${esc(S.profilo.dieta.testo)}</textarea><div class="btns"><button class="btn" data-act="importRun">${ic('spark',18)} Importa dal testo</button><button class="btn tint" data-act="importPhoto">${ic('camera',18)} Da foto</button><button class="btn tint" data-act="fxPdf">${ic('list',18)} Da PDF</button></div><div id="res"></div>`)};
A.importPhoto=()=>pickPhoto(UI.imp);
A.importRun=async(b,fromPhoto)=>{const txt=fromPhoto?'':($('#impT')?.value.trim()||'');if(!fromPhoto&&!txt)return toast('Incolla il testo o usa una foto');const out=$('#res');if(out)out.innerHTML=`<div class="empty"><span class="spin"></span><p>Leggo ${UI.imp==='scheda'?'la scheda':'la dieta'}…</p></div>`;
 const o=fromPhoto?{images:[UI.photo]}:{};
 try{if(UI.imp==='scheda'){const r=await aiJson(`Trascrivi fedelmente questa scheda di allenamento di un personal trainer in JSON, senza inventare né cambiare nulla. Se manca un dato lascia stringa vuota.\n${txt?'TESTO:\n'+txt:'La scheda è nella foto.'}\nRispondi solo JSON: {"giorni":[{"nome":"Giorno A – Petto e tricipiti","esercizi":[{"nome":"Panca piana con bilanciere","serie":4,"rip":"8-10","recupero":"90\\"","carico":"","note":""}]}],"note":"indicazioni generali del PT"}`,o);
   const gs=(r?.giorni||[]).map((g,i)=>({nome:String(g.nome||'Giorno '+(i+1)),esercizi:(g.esercizi||[]).map(e=>({nome:String(e.nome||''),serie:String(e.serie??''),rip:String(e.rip??''),recupero:String(e.recupero??''),carico:String(e.carico??''),note:String(e.note??'')})).filter(e=>e.nome)})).filter(g=>g.esercizi.length);
   if(!gs.length)throw{code:'invalid_json'};S.profilo.scheda={testo:txt||S.profilo.scheda.testo,giorni:gs,note:String(r.note||'')};save('profilo');UI.gsel=null;closeSheet();toast(`Scheda importata: ${gs.length} giorni`)}
  else{const r=await aiJson(`Questa è la dieta prescritta da un dietologo. Trascrivila fedelmente in italiano (pasti, alimenti, grammature, alternative, regole), senza modificarla. Indica le kcal giornaliere se scritte, altrimenti stimale dai grammi; e le kcal dei giorni di allenamento se diverse.\n${txt?'TESTO:\n'+txt:'La dieta è nella foto.'}\nRispondi solo JSON: {"testo":"trascrizione completa e ordinata","kcal":0,"kcalPalestra":0,"kcalStimate":true}`,o);
   if(!r?.testo)throw{code:'invalid_json'};const D=S.profilo.dieta;D.testo=String(r.testo);if(n(r.kcal))D.kcal=Math.round(n(r.kcal));if(n(r.kcalPalestra))D.kcalPalestra=Math.round(n(r.kcalPalestra));save('profilo');A.profilo();toast(r.kcalStimate?'Dieta importata: kcal stimate dai grammi, controllale':'Dieta importata')}}
 catch(e){if(out)out.innerHTML='';toast(aiErr(e))}};

/* coach */
A.coach=(b,q)=>{sheet('Coach',`<div class="chat" id="chat">${S.coach.turns.length?S.coach.turns.slice(-20).map(t=>`<div class="bub ${t.role==='user'?'u':'a'}">${md(t.content)}</div>`).join(''):`<div class="empty small">Chiedimi se quello che stai facendo funziona, cosa cambiare, come gestire una cena fuori… Ti rispondo con i tuoi numeri.</div>`}</div><div class="composer"><textarea id="cq" placeholder="Scrivi una domanda">${esc(q||'')}</textarea><button class="btn" data-act="coachSend" aria-label="Invia">${ic('chev',18)}</button></div>${S.coach.turns.length?`<div class="btns"><button class="btn plain sm" data-act="coachClear">Nuova conversazione</button></div>`:''}`);if(q)A.coachSend($('[data-act=coachSend]'));else $('#shB').scrollTop=1e5};
A.coachQ=b=>A.coach(null,b.dataset.q);
A.coachClear=()=>{S.coach.turns=[];save('coach');A.coach()};
function md(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^#+\s*/gm,'')}
function coachCtx(){const d=today(),t=targets(d),w=settimana(d).filter(x=>x<=d);const days=w.map(x=>{const tt=targets(x),to=totDay(x);return`${G[wd(x)]}: ${r0(to.kcal)}/${tt.kcal} kcal, P ${r0(to.p)}/${tt.prot}${S.allen.log[x]?.fatto?', allenato':isGym(x)?', allenamento previsto':''}`}).join('; ');
 const ms=[...S.misure.list].sort((a,b)=>a.d<b.d?-1:1).slice(-8).map(m=>`${m.d} ${m.kg} kg${m.fianchi?' fianchi '+m.fianchi:''}${m.vita?' vita '+m.vita:''}`).join('; ');
 return`Sei il coach di dimagrimento dentro l'app Forma. Rispondi in italiano, diretto e concreto, al massimo 180 parole, con 2-4 azioni pratiche.
Regole: sii onesto. Se l'utente crede una cosa sbagliata (es. che si possa dimagrire solo sui fianchi con esercizi mirati), correggilo con gentilezza e spiega cosa funziona davvero (deficit costante, proteine, forza, passi, sonno, pazienza: i fianchi sono spesso tra le ultime zone a scendere). Se qualcosa nei dati non va (calorie sballate, proteine basse, allenamenti saltati, cheat troppo frequenti) dillo chiaramente. Non proporre mai deficit estremi o digiuni. La dieta del dietologo e la scheda del PT hanno la precedenza: se pensi vadano cambiate, suggerisci di parlarne con loro. Per sintomi o dubbi medici rimanda al medico.
${ctxProfilo()}
Target di oggi: ${t.kcal} kcal, P ${t.prot} C ${t.carb} G ${t.fat}; fabbisogno ${t.tdee}; ritmo previsto ${ritmoReale(d).toFixed(2)} kg/sett.
Settimana: ${days||'nessun dato'}.
${window.FXP?.allow('corpo')===false?'':`Peso e misure recenti: ${ms||'nessuna registrazione'}.`}`}
A.coachSend=async b=>{const q=$('#cq').value.trim();if(!q)return;$('#cq').value='';S.coach.turns.push({role:'user',content:q});const chat=$('#chat');chat.querySelector('.empty')?.remove();chat.insertAdjacentHTML('beforeend',`<div class="bub u">${esc(q)}</div><div class="bub a" id="live"><span class="spin"></span></div>`);$('#shB').scrollTop=1e5;busy(b,true,'');
 const turns=[{role:'user',content:coachCtx()},{role:'assistant',content:'Ho tutti i dati. Dimmi pure.'},...S.coach.turns.slice(-12)];
 try{const r=await aiText(turns,{cache:false,onText:({text})=>{const l=$('#live');if(l){l.innerHTML=md(text);$('#shB').scrollTop=1e5}}});S.coach.turns.push({role:'assistant',content:r.text});save('coach');$('#live')?.removeAttribute('id')}catch(e){S.coach.turns.pop();const l=$('#live');if(l){l.textContent=aiErr(e);l.removeAttribute('id')}}busy(b,false)};

/* agenda */
A.addEv=()=>{const t=$('#evT').value.trim();if(!t)return toast('Scrivi cosa');S.agenda.eventi.push({id:uid(),titolo:t,data:$('#evD').value||today(),ora:$('#evH').value||'18:00',durata:n($('#evM').value)||60,tipo:$('#evY').value});save('agenda');render();toast('Appuntamento aggiunto')};
A.delEv=b=>{S.agenda.eventi=S.agenda.eventi.filter(e=>e.id!==b.dataset.id);save('agenda');render()};
A.calCopy=async()=>{const ev=agendaEvents(today(),14);const txt=`Aggiungi questi eventi al mio Calendario di iPhone (con un avviso 30 minuti prima):\n`+ev.map(e=>`- ${e.d.split('-').reverse().join('/')} dalle ${e.ora} per ${e.dur} minuti: ${e.titolo}`).join('\n');copy(txt,'Richiesta copiata: incollala in una chat con Claude sull’iPhone')};
async function copy(txt,msg){try{await navigator.clipboard.writeText(txt);toast(msg)}catch{sheet('Copia il testo',`<p class="small muted">Tieni premuto sul testo e scegli “Copia”.</p><textarea style="min-height:300px" readonly>${esc(txt)}</textarea>`)}}

/* spesa */
A.spDays=b=>{S.spesa.giorni=+b.dataset.g;save('spesa');render()};
A.spGen=()=>{const days=Array.from({length:S.spesa.giorni},(_,i)=>addD(today(),i));const agg={};
 for(const d of days)for(const m of S.piani[d]?.pasti||[]){if(m.mangiato||m.fisso)continue;for(const g of m.ingredienti){const k=norm(g.nome);if(!k)continue;agg[k]??={key:k,nome:k.charAt(0).toUpperCase()+k.slice(1),g:0,rep:reparto(k)};agg[k].g+=n(g.g)}}
 const old=Object.fromEntries(S.spesa.items.map(i=>[i.key,i]));const manual=S.spesa.items.filter(i=>i.manuale);
 S.spesa.items=Object.values(agg).map(i=>({...i,preso:!!old[i.key]?.preso})).concat(manual);
 if(!Object.keys(agg).length)toast('Non ci sono pasti previsti in questi giorni');save('spesa');render()};
A.spTick=b=>{const it=S.spesa.items[+b.dataset.i];it.preso=!it.preso;save('spesa');render()};
A.spDel=b=>{S.spesa.items.splice(+b.dataset.i,1);save('spesa');render()};
A.spAdd=()=>{const v=$('#spNew').value.trim();if(!v)return;const k=norm(v)||v.toLowerCase();S.spesa.items.push({key:'m-'+uid(),nome:v,g:0,rep:reparto(k),manuale:true,preso:false});save('spesa');render()};
A.spCopy=()=>{const g={};S.spesa.items.filter(i=>!i.preso).forEach(i=>(g[i.rep]??=[]).push(`- ${i.nome}${qty(i)?' — '+qty(i):''}`));const txt=Object.entries(g).map(([r,l])=>r+'\n'+l.join('\n')).join('\n\n');if(!txt)return toast('Lista vuota');copy(txt,'Lista copiata')};

/* backup */
A.export=async()=>{const months={};for(const k in localStorage){if(k.startsWith(LS+'diario-'))try{months[k.slice(LS.length+7)]=JSON.parse(localStorage.getItem(k)).data}catch{}}Object.assign(months,DIARIO);
 const data=JSON.stringify({app:'Forma',schema:SCHEMA,esportato:new Date().toISOString(),stato:S,diario:months},null,1);
 try{const dl=await window.claude?.use?.('downloads');if(!dl)throw{code:'unavailable'};await dl.save({filename:`forma-backup-${today()}.json`,data});toast('Backup salvato')}catch(e){if(e?.code==='declined')return;try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=`forma-backup-${today()}.json`;document.body.append(a);a.click();a.remove();toast('Backup scaricato')}catch{copy(data,'Backup copiato negli appunti')}}};
A.import=()=>{const f=$('#jsonIn');f.value='';f.click()};
$('#jsonIn').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='Forma'||!j.stato)throw 0;for(const k of KEYS)if(j.stato[k]){S[k]=merge(DEF[k],j.stato[k]);save(k)}for(const m in j.diario||{}){DIARIO[m]=j.diario[m];save(dkey(m))}closeSheet();toast('Backup importato')}catch{toast('File non valido')}});

/* eventi globali */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const f=A[b.dataset.act];if(f){e.preventDefault();f(b)}});
document.addEventListener('change',e=>{const el=e.target;
 if(el.dataset.b){let v=el.value;const cur=getP(el.dataset.b);if(el.type==='number')v=n(v);else if(typeof cur==='boolean')v=v==='true';else if(typeof cur==='number'&&el.tagName==='SELECT')v=n(v);setP(el.dataset.b,v);if(el.dataset.b==='profilo.peso'&&!S.misure.list.length)S.profilo.pesoIniziale=Math.max(n(S.profilo.pesoIniziale),v);save('profilo');const tp=$('#tprev');if(tp)tp.innerHTML=tprev()}
 if(el.dataset.kg!==undefined){const l=logFor(+el.dataset.g);l.kg[el.dataset.kg]=el.value;save('allen')}
});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.rg!==undefined&&UI.res){const g=UI.res.ing[+el.dataset.rg],k=n(el.value)/g.base;g.g=n(el.value);g.kcal=g.k0*k;g.p=g.p0*k;g.c=g.c0*k;g.f=g.f0*k;const row=el.parentElement.querySelector('.tiny');if(row)row.textContent=r0(g.kcal)+' kcal';const s=sumIng(UI.res.ing);const h=$('#res .k');if(h)h.textContent=fmt(s.kcal)+' kcal'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#ov').hidden)closeSheet();if(e.key==='Enter'&&e.target.id==='spNew')A.spAdd();if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='cq'){e.preventDefault();A.coachSend($('[data-act=coachSend]'))}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('#ov').hidden)render()});

window.FORMA={S,DEF,KEYS,A,UI,VIEWS,TABS,ICON,DIARIO,$,esc,n,r0,fmt,today,addD,wd,G,GL,fmtD,nowHM,uid,ic,merge,save,render,sheet,closeSheet,toast,targets,day,saveDay,totDay,sumIng,settimana,isGym,isCheat,slots,cleanMeals,scaleMeal,autoAlign,aiJson,aiText,aiErr,busy,ctxProfilo,genPrompt,copy,qty,norm,reparto,hmAdd,sessione,pesoAttuale,head,bar,genDay,agendaEvents,gymIndex,durataGiorno,logFor,parseRec};
let started=false;window.FORMA.start=()=>{if(started)return;started=true;route();boot()};
setTimeout(window.FORMA.start,2500);
}
