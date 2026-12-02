/* Forma · modulo Palestra: macchinari con note e regolazioni, schede di esecuzione senza AI,
   registrazione delle serie per macchinario, timer di recupero con suono in cuffia, voce e notifica. */
(()=>{
'use strict';
const F=window.FORMA,FX=window.FX;if(!F||!FX)return;
const {S,DEF,KEYS,A,UI,VIEWS,$,esc,n,r0,fmt,today,addD,wd,G,GL,fmtD,uid,ic,merge,save,render,sheet,closeSheet,toast,head}=F;
const tile=FX.tile,C=FX.C;

/* ---------- dati ---------- */
DEF.macchine={list:[],link:{},opz:{voce:true,bip:true,notifica:false,bloccato:false,schermo:true}};
DEF.serie={list:[]};
for(const k of ['macchine','serie'])if(!KEYS.includes(k))KEYS.push(k);
for(const k of ['macchine','serie'])S[k]=S[k]?merge(DEF[k],S[k]):structuredClone(DEF[k]);
const M=()=>S.macchine.list,getM=id=>M().find(m=>m.id===id);
const exKey=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();

/* ---------- schede dei macchinari (senza AI) ---------- */
const LIB=[
 ['lat','Lat machine',/lat ?machine|lat ?pull|pulldown|trazioni al cavo|lat pulley/,['dorsali','bicipiti','romboidi'],['Ginocchia bloccate sotto i rulli','Presa poco più larga delle spalle'],['Petto in fuori, leggera inclinazione indietro','Tira la barra al petto portando i gomiti verso i fianchi','Risali lento fino a braccia quasi tese'],['Tirare dietro la nuca','Dondolare col busto per tirare di più'],'Pensa a portare i gomiti in tasca: lavorano le spalle, non le mani.'],
 ['legpress','Leg press',/leg ?press|pressa/,['quadricipiti','glutei','femorali'],['Schienale che non ti fa staccare il bacino','Piedi alla larghezza delle spalle, a metà pedana'],['Sblocca le sicure','Scendi finché le ginocchia arrivano a circa 90°','Spingi con i talloni senza bloccare le ginocchia in fondo'],['Staccare il bacino dallo schienale','Ginocchia che cadono verso l’interno','Bloccare le ginocchia in estensione'],'Piedi più alti = più glutei e femorali, più bassi = più quadricipiti.'],
 ['chest','Chest press',/chest ?press|distensioni.*macchin/,['pettorali','tricipiti','deltoidi anteriori'],['Sedile con le maniglie all’altezza del petto, non del collo'],['Scapole indietro e in basso','Spingi in avanti senza bloccare i gomiti','Torna lento finché senti allungare il petto'],['Spalle che salgono verso le orecchie','Gomiti troppo alti'],'Le maniglie vanno a metà petto: se sono alte lavorano le spalle.'],
 ['pec','Pectoral machine',/pectoral|butterfly|pec ?deck|peck ?deck|croci.*macchin/,['pettorali'],['Sedile con le braccia parallele al pavimento','Perno di partenza che non ti spinga oltre l’allungamento comodo'],['Gomiti leggermente piegati e fermi','Chiudi le braccia davanti al petto','Riapri lento senza far sbattere i pesi'],['Usare l’inerzia','Aprire troppo dietro le spalle'],'Ferma un secondo a braccia chiuse: lì il petto lavora di più.'],
 ['legext','Leg extension',/leg ?ext|estensioni.*gamb|quadricipiti.*macchin/,['quadricipiti'],['Ginocchio allineato con il perno della macchina','Rullo appoggiato sopra la caviglia'],['Estendi le gambe fino quasi a distenderle','Fermati un attimo in alto','Scendi lento'],['Calci veloci','Sedere che si stacca dal sedile'],'Il perno del ginocchio è la regolazione più importante: segnala nelle note.'],
 ['legcurl','Leg curl',/leg ?curl|femorali.*macchin|curl.*gamb/,['femorali','polpacci'],['Ginocchio allineato con il perno','Rullo sopra il tallone, non sul polpaccio'],['Piega le gambe portando i talloni verso i glutei','Scendi lento, senza far toccare i pesi'],['Inarcare la schiena','Movimento a scatti'],'Punte dei piedi verso di te per lavorare meglio i femorali.'],
 ['row','Pulley / rematore al cavo',/pulley|low ?row|rematore.*(cavo|macchin|seduto)|seated row/,['dorsali','romboidi','trapezio medio'],['Piedi sulla pedana, ginocchia leggermente piegate'],['Schiena dritta, petto in fuori','Tira la maniglia verso l’ombelico','Stringi le scapole, poi torna lento'],['Dondolare il busto avanti e indietro','Tirare con le braccia invece che con la schiena'],'Pensa a stringere una matita tra le scapole.'],
 ['shoulder','Shoulder press',/shoulder ?press|lento avanti|military.*macchin|spalle.*macchin/,['deltoidi','tricipiti'],['Sedile con le maniglie all’altezza delle spalle'],['Spingi verso l’alto senza bloccare i gomiti','Scendi fino all’altezza delle orecchie'],['Inarcare la zona lombare','Scendere troppo con carichi alti'],'Addominali contratti: proteggono la schiena.'],
 ['cavi','Croci ai cavi / cable cross',/croci.*cav|cable ?cross|crossover|croce ai cavi/,['pettorali'],['Pulegge in alto per il petto basso, in basso per il petto alto'],['Un piede avanti, busto leggermente inclinato','Chiudi le mani davanti al petto a gomiti morbidi','Riapri controllando'],['Piegare troppo i gomiti (diventa una spinta)'],'Movimento ad abbraccio, come intorno a un albero.'],
 ['smith','Multipower (Smith)',/smith|multipower/,['dipende dall’esercizio'],['Ganci di sicurezza poco sotto il punto più basso del movimento'],['Sblocca ruotando il bilanciere','Esegui il movimento lungo la guida','Riaggancia ruotando a fine serie'],['Non impostare le sicure'],'Segna nelle note a che altezza metti le sicure.'],
 ['panca','Panca piana con bilanciere',/panca piana|bench ?press|distensioni.*panca/,['pettorali','tricipiti','deltoidi anteriori'],['Occhi sotto il bilanciere','Presa poco più larga delle spalle'],['Scapole strette, piedi a terra','Scendi al petto controllando','Spingi in alto e leggermente indietro'],['Rimbalzare sul petto','Sollevare il sedere dalla panca'],'Con carichi pesanti chiedi qualcuno che ti assista.'],
 ['hack','Hack squat',/hack ?squat/,['quadricipiti','glutei'],['Spalle sotto i cuscinetti, piedi a metà pedana'],['Sblocca le sicure','Scendi fino a 90° o poco sotto','Risali spingendo sui talloni'],['Talloni che si staccano','Ginocchia che cadono verso l’interno'],'Scendi lento in 2-3 secondi.'],
 ['adduttori','Adductor (interno coscia)',/adductor|adduttor|interno coscia/,['adduttori'],['Apertura di partenza comoda, senza tirare'],['Chiudi le gambe controllando','Riapri lento'],['Aprire troppo all’inizio'],'Aumenta l’apertura poco alla volta, settimana dopo settimana.'],
 ['abduttori','Abductor (esterno coscia)',/abductor|abduttor|esterno coscia/,['medio gluteo'],['Schiena appoggiata, piedi sui supporti'],['Apri le gambe spingendo con l’esterno delle ginocchia','Torna lento'],['Usare lo slancio'],'Busto leggermente in avanti per sentire di più i glutei.'],
 ['calf','Calf machine',/calf|polpacci/,['polpacci'],['Spalle sotto i cuscinetti, avampiede sul bordo'],['Scendi con i talloni fino all’allungamento','Sali in punta il più possibile','Fermati un secondo in alto'],['Ripetizioni piccole e veloci'],'Il polpaccio vuole movimento completo e lento.'],
 ['tricipiti','Push down ai cavi',/push ?down|pushdown|tricipiti.*cav|french.*cav/,['tricipiti'],['Puleggia in alto, corda o barra'],['Gomiti fermi ai fianchi','Estendi le braccia verso il basso','Risali fino a 90°'],['Gomiti che si muovono avanti'],'Allarga la corda in basso per un tricipite più contratto.'],
 ['curlcavo','Curl ai cavi / Scott',/curl.*(cav|macchin|scott)|panca scott|bicipiti.*macchin/,['bicipiti'],['Sedile con l’ascella appoggiata al bordo (Scott)'],['Piega i gomiti portando le mani alle spalle','Scendi lento fino quasi a distendere'],['Staccare i gomiti dal supporto'],'La discesa lenta vale quanto la salita.'],
 ['dip','Dip / parallele assistite',/dip|parallele/,['tricipiti','pettorali'],['Contrappeso: più peso = più aiuto'],['Scendi fino a gomiti a circa 90°','Risali senza bloccare i gomiti'],['Scendere troppo con le spalle in avanti'],'Busto dritto per i tricipiti, inclinato per il petto.'],
 ['tapis','Tapis roulant',/tapis|treadmill|camminata/,['cardio'],['Clip di sicurezza agganciata ai vestiti'],['Parti piano e aumenta','Pendenza 6-10% a passo svelto brucia molto senza correre'],['Aggrapparsi ai corrimano'],'Camminata in salita: ottima per dimagrire e leggera sulle ginocchia.'],
 ['ellittica','Ellittica',/ellittic|cross ?trainer/,['cardio'],['Resistenza che ti fa sudare ma parlare'],['Spingi anche con le braccia','Mantieni un ritmo costante'],['Appoggiarsi tutto sulle maniglie'],'Basso impatto: buona nei giorni di riposo attivo.'],
 ['bike','Cyclette / bike',/cyclette|bike|spinning/,['cardio'],['Sellino all’altezza dell’anca: gamba quasi tesa in basso'],['Pedala con cadenza regolare'],['Sellino troppo basso: carica le ginocchia'],'Segna l’altezza del sellino nelle note.'],
 ['vogatore','Vogatore',/vogator|rower/,['cardio','dorsali','gambe'],['Piedi fissati, cinghia sulla parte larga del piede'],['Spingi prima con le gambe, poi tira con le braccia','Torna nell’ordine inverso'],['Tirare solo con le braccia'],'Gambe 60%, schiena 20%, braccia 20%.'],
];
const libByKey=k=>LIB.find(x=>x[0]===k);
const guessLib=name=>{const s=exKey(name);return(LIB.find(x=>x[2].test(s))||[])[0]||''};

/* ---------- collegamenti esercizio ↔ macchinario ---------- */
function machineFor(exName){const k=exKey(exName),id=S.macchine.link[k];if(id&&getM(id))return getM(id);
 const g=guessLib(exName);return g?M().find(m=>m.lib===g)||null:null}
function autoLink(m){for(const g of S.profilo.scheda.giorni||[])for(const e of g.esercizi||[]){const k=exKey(e.nome);if(S.macchine.link[k])continue;
 if((m.lib&&guessLib(e.nome)===m.lib)||exKey(m.nome)&&(k.includes(exKey(m.nome))||exKey(m.nome).includes(k)))S.macchine.link[k]=m.id}}
const regTxt=m=>[m.sedile&&`Sedile ${m.sedile}`,m.schienale&&`Schienale ${m.schienale}`,m.perno&&`Perno/leve ${m.perno}`,m.altro].filter(Boolean).join(' · ');

/* ---------- storico serie ---------- */
function addSet(o){S.serie.list.push({id:uid(),d:today(),t:Date.now(),...o});if(S.serie.list.length>4000)S.serie.list.splice(0,S.serie.list.length-4000);save('serie')}
const setsOf=(f)=>S.serie.list.filter(f);
function lastSession(f,beforeToday=true){const L=setsOf(f).filter(x=>!beforeToday||x.d<today());if(!L.length)return null;const d=L[L.length-1].d;return{d,sets:L.filter(x=>x.d===d)}}
const sesTxt=s=>s?`${s.sets.length}×${s.sets.map(x=>r0(x.rip)).join('/')} a ${s.sets.map(x=>fmtKg(x.kg)).filter((v,i,a)=>a.indexOf(v)===i).join('/')} kg · ${new Date(s.d+'T12:00').toLocaleDateString('it-IT',{day:'numeric',month:'short'})}`:'';
const fmtKg=v=>n(v).toLocaleString('it-IT',{maximumFractionDigits:1});
const kgv=v=>v===''||v==null?'':fmtKg(v);

/* ---------- timer di recupero ---------- */
let AC=null,WL=null,TM=null,AUD=null;
function unlockAudio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch{}}
async function wake(){if(!S.macchine.opz.schermo)return;try{if(!WL&&'wakeLock' in navigator){WL=await navigator.wakeLock.request('screen');WL.addEventListener?.('release',()=>{WL=null})}}catch{}}
function sleepOk(){try{WL?.release()}catch{}WL=null}
function bip(){if(!S.macchine.opz.bip)return;try{if(navigator.audioSession)navigator.audioSession.type='transient'}catch{}unlockAudio();if(!AC)return;const t0=AC.currentTime;
 [0,.22,.44].forEach((d,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=i===2?1480:1180;g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(.18,t0+d+.02);g.gain.linearRampToValueAtTime(0,t0+d+.16);o.connect(g);g.connect(AC.destination);o.start(t0+d);o.stop(t0+d+.18)})}
function say(txt){if(!S.macchine.opz.voce||!('speechSynthesis' in window))return;try{const u=new SpeechSynthesisUtterance(txt);u.lang='it-IT';u.rate=1.05;speechSynthesis.cancel();speechSynthesis.speak(u)}catch{}}
async function notify(txt){if(!S.macchine.opz.notifica||!document.hidden)return;try{if(Notification.permission!=='granted')return;const r=await navigator.serviceWorker?.getRegistration();if(r)r.showNotification('Forma',{body:txt,tag:'recupero',renotify:true,silent:false});else new Notification('Forma',{body:txt})}catch{}}
/* traccia audio: silenzio per tutto il recupero e bip alla fine. Suona anche a schermo bloccato. */
function wavUrl(sec){const sr=8000,len=Math.round(sr*(sec+1.2)),buf=new ArrayBuffer(44+len*2),v=new DataView(buf);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+len*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,len*2,true);
 const start=sr*sec;for(let i=0;i<len;i++){let s=0;const t=i-start;if(t>=0){const k=t/sr,seg=Math.floor(k/.25);if(seg<3&&k%.25<.16)s=Math.sin(2*Math.PI*(seg===2?1480:1180)*k)*.35}v.setInt16(44+i*2,s*32767,true)}
 return URL.createObjectURL(new Blob([buf],{type:'audio/wav'}))}
function stopTimer(){if(TM){clearInterval(TM.iv);TM.el.remove();TM=null}if(AUD){try{AUD.pause();URL.revokeObjectURL(AUD.src)}catch{}AUD=null}}
function startRest(sec,label){stopTimer();sec=Math.max(10,Math.min(600,r0(sec)||90));unlockAudio();wake();
 if(S.macchine.opz.bloccato){try{AUD=new Audio(wavUrl(sec));AUD.play().catch(()=>{});if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:'Recupero',artist:'Forma',album:label||''})}}catch{}}
 const el=document.createElement('div');el.className='rest';document.body.append(el);const end=Date.now()+sec*1000;TM={el,end,sec,label,iv:0};
 const draw=()=>{const left=Math.max(0,Math.ceil((TM.end-Date.now())/1000)),p=1-left/TM.sec,R=19,Cc=2*Math.PI*R;
  el.innerHTML=`<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="${R}" fill="none" stroke="#ffffff33" stroke-width="5"/><circle cx="24" cy="24" r="${R}" fill="none" stroke="#30d158" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(Cc*p).toFixed(1)} ${Cc.toFixed(1)}" transform="rotate(-90 24 24)"/></svg>
  <div class="rt"><b class="num">${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</b><span>${esc(label||'Recupero')}</span></div>
  <button data-rest="-15" aria-label="Meno 15 secondi">−15</button><button data-rest="15" aria-label="Più 15 secondi">+15</button><button data-rest="x" aria-label="Salta">${ic('x',18)}</button>`;
  if(left<=0){const lab=label||'';clearInterval(TM.iv);el.classList.add('fine');el.innerHTML=`<div class="rt"><b>Via!</b><span>${esc(lab)}</span></div><button data-rest="x">${ic('check',18)} Ok</button>`;
   if(!AUD)bip();say(lab?`Recupero finito. ${lab}`:'Recupero finito');try{navigator.vibrate?.([200,100,200])}catch{}notify(lab?`Recupero finito: ${lab}`:'Recupero finito');setTimeout(()=>{if(TM?.el===el)stopTimer()},6000)}};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-rest]');if(!b)return;const v=b.dataset.rest;if(v==='x')return stopTimer();
  TM.end+=n(v)*1000;TM.sec=Math.max(1,TM.sec+n(v));if(AUD){const rem=Math.max(5,(TM.end-Date.now())/1000);try{AUD.pause();URL.revokeObjectURL(AUD.src)}catch{}AUD=new Audio(wavUrl(rem));AUD.play().catch(()=>{})}draw()});
 draw();TM.iv=setInterval(draw,250)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&TM)wake()});
FX.startRest=startRest;

/* ---------- stile ---------- */
const st=document.createElement('style');st.textContent=`
.rest{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(86px + env(safe-area-inset-bottom));z-index:35;display:flex;align-items:center;gap:8px;background:#1c1c1e;color:#fff;border-radius:99px;padding:6px 8px 6px 6px;box-shadow:0 10px 30px #0005;max-width:94vw}
.rest.fine{background:#30d158}
.rest .rt{display:grid;line-height:1.1;padding:0 6px;min-width:84px}.rest .rt b{font-size:22px}.rest .rt span{font-size:12px;opacity:.8;max-width:150px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rest button{border:0;background:#ffffff26;color:#fff;border-radius:99px;min-width:44px;height:40px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:0 10px;cursor:pointer}
.mx{background:var(--card);border-radius:18px;padding:16px;margin-top:12px}
.mx .mchip{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:99px;padding:5px 10px 5px 5px;background:var(--fill2);font-size:13px;font-weight:600;cursor:pointer;margin-top:8px;color:var(--ink)}
.mx .mchip img{width:22px;height:22px;border-radius:50%;object-fit:cover}
.regnote{display:flex;gap:8px;align-items:flex-start;background:light-dark(#ffcc0026,#ffd60a22);border-radius:12px;padding:8px 10px;margin-top:8px;font-size:14px}
.stab{width:100%;border-collapse:collapse;margin-top:10px}
.stab th{font-size:12px;color:var(--ink2);font-weight:600;text-align:left;padding:0 4px 4px}
.stab td{padding:3px 4px;vertical-align:middle}
.stab td:first-child{width:30px;font-weight:700;color:var(--ink2);font-variant-numeric:tabular-nums}
.stab input{width:100%;text-align:center;padding:9px 6px}
.stab .ok{width:44px;height:40px;border-radius:12px;border:0;background:var(--fill2);color:var(--ink3);display:grid;place-items:center;cursor:pointer}
.stab tr.done .ok{background:var(--green);color:#fff}
.stab tr.done input{color:var(--ink2)}
.mlist .mimg{width:44px;height:44px;border-radius:12px;object-fit:cover;flex:none}
.mph{width:100%;max-height:200px;object-fit:cover;border-radius:14px;display:block}
.spark{width:100%;height:70px;display:block;margin-top:8px}
@media(prefers-reduced-motion:reduce){.rest{transition:none}}`;
document.head.append(st);

/* ---------- vista Allenamento (sostituisce quella base) ---------- */
const baseGym=VIEWS.palestra;
VIEWS.palestra=()=>{const mode=UI.gmode||'oggi';
 const seg=`<div class="seg" style="margin-bottom:12px">${[['oggi','Allenamento'],['macchine','Macchinari'],['progressi','Progressi']].map(([k,l])=>`<button class="${mode===k?'on':''}" data-act="pgMode" data-m="${k}">${l}</button>`).join('')}</div>`;
 if(mode==='macchine')return head('Macchinari',M().length===1?'1 salvato':`${M().length} salvati`)+seg+vMachines();
 if(mode==='progressi')return head('Progressi','Le tue serie')+seg+vProgress();
 const gs=S.profilo.scheda.giorni;if(!gs.length)return baseGym().replace('<div class="card empty">',seg+'<div class="card empty">');
 const d=UI.gd,idx=UI.gsel??F.gymIndex(d),g=gs[Math.max(0,idx)]||gs[0],log=S.allen.log[d]||{};
 return head('Allenamento',fmtD(d))+seg+`
 <div class="seg" role="tablist">${gs.map((x,i)=>`<button class="${i===idx?'on':''}" data-act="gsel" data-i="${i}">${esc(x.nome.split(/[-–:]/)[0].trim()||'Giorno '+(i+1))}</button>`).join('')}</div>
 <div class="grid two" style="margin-top:14px"><div>
 <div class="card"><div class="sum"><div><div class="tiny muted">${F.isGym(d)?'Oggi è giorno di palestra':'Oggi non è previsto allenamento'}</div><h3 style="margin-top:2px">${esc(g.nome)}</h3><div class="small muted">${g.esercizi.length} esercizi · ~${F.durataGiorno(g)} min</div></div>${log.fatto?'<span class="badge ok">Completato</span>':''}</div>
 <div class="btns"><button class="btn tint sm" data-act="pgAddM">${ic('plus',18)} Aggiungi macchinario</button><button class="btn plain sm" data-act="pgSettings">${ic('drop',18)} Timer e suoni</button></div></div>
 ${g.esercizi.map((e,ei)=>exCard(e,ei,idx)).join('')}
 <div class="btns"><button class="btn wide ${log.fatto?'gray':''}" data-act="pgDone" data-g="${idx}">${log.fatto?'Segnato come completato':'Allenamento completato'}</button></div>
 </div><div>
 ${S.profilo.scheda.note?`<div class="card"><h3>Note del PT</h3><p class="small" style="margin:6px 0 0;white-space:pre-wrap">${esc(S.profilo.scheda.note)}</p></div>`:''}
 <div class="card"><h3>Oggi</h3>${todaySummary()}</div>
 <div class="note blue small">Tocca ${ic('check',14)} quando finisci una serie: parte il recupero e a fine pausa senti un bip${S.macchine.opz.voce?' e una voce':''} in cuffia. Lo schermo resta acceso durante l’allenamento.</div>
 </div></div>`};
function exCard(e,ei,gi){const m=machineFor(e.nome),key=exKey(e.nome),lib=libByKey(m?.lib||guessLib(e.nome)),se=Math.max(1,Math.min(12,n(e.serie)||3));
 const todaySets=setsOf(x=>x.d===today()&&x.ex===key),last=lastSession(x=>x.ex===key),lastKg=last?last.sets[last.sets.length-1].kg:'';
 const tgtRip=String(e.rip||'').split(/[-–\/]/)[0].replace(/\D/g,'')||'';
 return`<div class="mx"><div class="sum"><div class="main"><h3>${esc(e.nome)}</h3><div class="small muted">${esc(e.serie)} × ${esc(e.rip)} · recupero ${esc(e.recupero||'—')}${e.carico?' · '+esc(e.carico):''}</div>${e.note?`<div class="tiny muted" style="margin-top:4px">${esc(e.note)}</div>`:''}</div><button class="btn plain sm" data-act="pgHow" data-ex="${esc(e.nome)}">Come si fa</button></div>
 ${m?`<button class="mchip" data-act="pgOpenM" data-id="${esc(m.id)}">${m.foto?`<img src="${m.foto}" alt="">`:tile('palestra',C.indigo)}${esc(m.nome)}</button>`:`<button class="mchip" data-act="pgLink" data-ex="${esc(e.nome)}">${tile('plus',C.gray)}Collega un macchinario</button>`}
 ${m&&regTxt(m)?`<div class="regnote">${ic('pen',16)}<span><b>Regolazioni:</b> ${esc(regTxt(m))}${m.note?`<br><span class="muted">${esc(m.note)}</span>`:''}</span></div>`:m?.note?`<div class="regnote">${ic('pen',16)}<span>${esc(m.note)}</span></div>`:''}
 ${lib&&!m?.nascondiTip?`<div class="tiny muted" style="margin-top:8px">${ic('spark',14)} ${esc(lib[7])}</div>`:''}
 ${last?`<div class="tiny muted" style="margin-top:6px">Ultima volta: ${esc(sesTxt(last))}</div>`:''}
 <table class="stab"><thead><tr><th>#</th><th>kg</th><th>Ripetizioni</th><th></th></tr></thead><tbody>
 ${Array.from({length:se},(_,si)=>{const done=todaySets[si];return`<tr class="${done?'done':''}"><td>${si+1}</td><td><input type="text" inputmode="decimal" autocomplete="off" id="kg-${gi}-${ei}-${si}" value="${esc(kgv(done?done.kg:(todaySets[si-1]?.kg??lastKg)))}" placeholder="kg" aria-label="Chili serie ${si+1}"></td><td><input type="number" inputmode="numeric" id="rp-${gi}-${ei}-${si}" value="${esc(done?done.rip:tgtRip)}" placeholder="rip" aria-label="Ripetizioni serie ${si+1}"></td><td><button class="ok" data-act="pgSet" data-g="${gi}" data-e="${ei}" data-s="${si}" aria-label="Serie ${si+1} fatta">${ic('check',20)}</button></td></tr>`}).join('')}
 </tbody></table>
 ${todaySets.length>se?`<div class="tiny muted" style="margin-top:6px">+${todaySets.length-se} serie extra registrate</div>`:''}
 <div class="btns" style="margin-top:6px"><button class="btn plain sm" data-act="pgExtra" data-g="${gi}" data-e="${ei}">${ic('plus',16)} Serie extra</button></div></div>`}
function todaySummary(){const L=setsOf(x=>x.d===today());if(!L.length)return`<p class="small muted" style="margin:6px 0 0">Nessuna serie ancora.</p>`;
 const vol=L.reduce((a,x)=>a+n(x.kg)*n(x.rip),0),exs=[...new Set(L.map(x=>x.ex))];
 return`<div class="split"><div><b class="num">${L.length}</b><span>serie</span></div><div><b class="num">${exs.length}</b><span>esercizi</span></div><div><b class="num">${fmt(vol)}</b><span>kg sollevati</span></div></div>`}
A.pgMode=b=>{UI.gmode=b.dataset.m;render()};
A.gsel=b=>{UI.gsel=+b.dataset.i;render()};
function logSet(gi,ei,si,extra){const g=S.profilo.scheda.giorni[gi],e=g?.esercizi[ei];if(!e)return;const key=exKey(e.nome),m=machineFor(e.nome);
 const kg=n($(`#kg-${gi}-${ei}-${si}`)?.value),rip=n($(`#rp-${gi}-${ei}-${si}`)?.value);
 const todaySets=setsOf(x=>x.d===today()&&x.ex===key);
 if(!extra&&todaySets[si]){S.serie.list=S.serie.list.filter(x=>x.id!==todaySets[si].id);save('serie');stopTimer();render();return}
 if(!rip)return toast('Scrivi quante ripetizioni hai fatto');
 addSet({ex:key,exNome:e.nome,m:m?.id||'',kg,rip,g:gi});
 const l=F.logFor(gi);(l.set[ei]??=[])[si]=true;save('allen');
 const se=Math.max(1,n(e.serie)||3),doneN=todaySets.length+1,next=doneN<se?`${e.nome}, serie ${doneN+1} di ${se}`:nextEx(g,ei);
 const pr=prCheck(key,kg,rip);render();if(pr)toast(pr);
 startRest(F.parseRec(e.recupero),next)}
function nextEx(g,ei){const nx=g.esercizi[ei+1];return nx?`Prossimo: ${nx.nome}`:'Ultimo esercizio finito'}
function prCheck(key,kg,rip){const prev=setsOf(x=>x.ex===key&&x.d<today());if(!prev.length||!kg)return'';const best=Math.max(...prev.map(x=>n(x.kg)));return kg>best?`Nuovo record: ${fmtKg(kg)} kg (prima ${fmtKg(best)}). Bravo.`:''}
A.pgSet=b=>{unlockAudio();logSet(+b.dataset.g,+b.dataset.e,+b.dataset.s,false)};
A.pgExtra=b=>{const gi=+b.dataset.g,ei=+b.dataset.e,e=S.profilo.scheda.giorni[gi].esercizi[ei],key=exKey(e.nome),L=setsOf(x=>x.d===today()&&x.ex===key),last=L[L.length-1];
 sheet('Serie extra',`<div class="list"><label class="field inl"><span>kg</span><input type="text" inputmode="decimal" autocomplete="off" id="kg-${gi}-${ei}-x" value="${esc(kgv(last?.kg??''))}"></label><label class="field inl"><span>Ripetizioni</span><input type="number" inputmode="numeric" id="rp-${gi}-${ei}-x" value="${esc(last?.rip??'')}"></label></div><div class="btns"><button class="btn wide" data-act="pgExtraGo" data-g="${gi}" data-e="${ei}">Registra e avvia il recupero</button></div>`)};
A.pgExtraGo=b=>{const gi=+b.dataset.g,ei=+b.dataset.e,kg=$(`#kg-${gi}-${ei}-x`).value,rp=$(`#rp-${gi}-${ei}-x`).value;closeSheet();
 const tmp=document.createElement('div');tmp.hidden=true;tmp.innerHTML=`<input id="kg-${gi}-${ei}-x" value="${esc(kg)}"><input id="rp-${gi}-${ei}-x" value="${esc(rp)}">`;document.body.append(tmp);logSet(gi,ei,'x',true);tmp.remove()};
A.pgDone=b=>{const l=F.logFor(+b.dataset.g);l.fatto=!l.fatto;save('allen');if(l.fatto){stopTimer();sleepOk();const L=setsOf(x=>x.d===today());toast(`Allenamento salvato: ${L.length} serie. Ora proteine e acqua.`)}render()};

/* ---------- macchinari ---------- */
function vMachines(){const L=[...M()].sort((a,b)=>a.nome.localeCompare(b.nome));
 return`<div class="grid two"><div>
 <div class="btns" style="margin-top:0"><button class="btn" data-act="pgAddM">${ic('plus',18)} Aggiungi per nome</button><button class="btn tint" data-act="pgAddPhoto">${ic('camera',18)} Da foto</button></div>
 ${L.length?`<div class="list mlist" style="margin-top:12px">${L.map(m=>{const ls=lastSession(x=>x.m===m.id,false);return`<button class="row prow" data-act="pgOpenM" data-id="${esc(m.id)}">${m.foto?`<img class="mimg" src="${m.foto}" alt="">`:tile((libByKey(m.lib)||[])[3]?.[0]==='cardio'?'flame':'palestra',C.indigo,'lg')}<div class="main"><div>${esc(m.nome)}</div><div class="tiny muted">${esc(regTxt(m)||((libByKey(m.lib)||[])[1]||'Senza regolazioni salvate'))}${ls?' · '+esc(sesTxt(ls)):''}</div></div>${ic('chev',16)}</button>`}).join('')}</div>`
 :`<div class="card empty" style="margin-top:12px">${tile('palestra',C.indigo,'xl')}<p style="margin:0">Aggiungi i macchinari della tua palestra: salvi regolazioni e note, e li ritrovi dentro la scheda insieme alle serie fatte.</p></div>`}
 </div><div>
 <div class="card"><h3>Come funziona</h3><p class="small muted" style="margin:6px 0 0">Scrivi il nome (es. “Lat machine Technogym” o “Leg press 45°”): riconosco il tipo e lo collego da solo agli esercizi della scheda. Nelle note metti sedile, schienale, perni e pesi: te li mostro ogni volta che fai quell’esercizio.</p></div>
 </div></div>`}
function vProgress(){const ex=[...new Set(S.serie.list.map(x=>x.ex))];if(!ex.length)return`<div class="card empty">${tile('bolt',C.green,'xl')}<p style="margin:0">Registra le serie durante l’allenamento: qui vedi i progressi per esercizio e per macchinario.</p></div>`;
 return`<div class="list">${ex.map(k=>{const L=setsOf(x=>x.ex===k),days=[...new Set(L.map(x=>x.d))],best=Math.max(...L.map(x=>n(x.kg))),first=L.filter(x=>x.d===days[0]),bf=Math.max(...first.map(x=>n(x.kg)));const nome=L[L.length-1].exNome||k;
  return`<button class="row prow" data-act="pgHist" data-ex="${esc(k)}"><div class="main"><div>${esc(nome)}</div><div class="tiny muted">${days.length} ${days.length===1?'sessione':'sessioni'} · record ${fmtKg(best)} kg${best>bf?` · <span style="color:var(--green)">+${fmtKg(best-bf)} kg dall’inizio</span>`:''}</div></div>${ic('chev',16)}</button>`}).join('')}</div>`}
function spark(points){if(points.length<2)return'';const W=300,H=70,mn=Math.min(...points),mx=Math.max(...points),X=i=>8+(W-16)*i/(points.length-1),Y=v=>H-10-(H-20)*(mx===mn?.5:(v-mn)/(mx-mn));
 return`<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Andamento del carico"><polyline points="${points.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${points.map((v,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="3" fill="var(--green)"/>`).join('')}</svg>`}
function histHTML(f){const L=setsOf(f),days=[...new Set(L.map(x=>x.d))].reverse();if(!L.length)return`<p class="small muted">Nessuna serie registrata.</p>`;
 const best=[...days].reverse().map(d=>Math.max(...L.filter(x=>x.d===d).map(x=>n(x.kg))));
 return`${best.length>1?spark(best)+'<div class="tiny muted">Carico massimo per sessione</div>':''}<div class="list" style="margin-top:10px">${days.slice(0,12).map(d=>{const s=L.filter(x=>x.d===d);return`<div class="row"><div class="main"><div style="text-transform:capitalize">${esc(fmtD(d))}</div><div class="tiny muted">${s.map(x=>`${fmtKg(x.kg)} kg × ${r0(x.rip)}`).join(' · ')}</div></div></div>`}).join('')}</div>`}
A.pgHist=b=>{const k=b.dataset.ex,L=setsOf(x=>x.ex===k);sheet(L[L.length-1]?.exNome||k,histHTML(x=>x.ex===k))};
function mSheet(m){const lib=libByKey(m.lib),exs=(S.profilo.scheda.giorni||[]).flatMap(g=>g.esercizi.map(e=>e.nome)).filter((v,i,a)=>a.indexOf(v)===i);
 sheet(m.nome||'Macchinario',`${m.foto?`<img class="mph" src="${m.foto}" alt="Foto del macchinario">`:''}
 <div class="list" style="margin-top:${m.foto?12:0}px"><label class="field"><span>Nome</span><input type="text" id="mN" value="${esc(m.nome)}" placeholder="Es. Lat machine Technogym"></label>
 <label class="field inl"><span>Tipo</span><select id="mL"><option value="">Altro</option>${LIB.map(x=>`<option value="${x[0]}" ${m.lib===x[0]?'selected':''}>${esc(x[1])}</option>`).join('')}</select></label></div>
 <div class="ghead">Regolazioni</div><div class="list"><label class="field inl"><span>Sedile</span><input type="text" id="mS" value="${esc(m.sedile||'')}" placeholder="es. 4"></label><label class="field inl"><span>Schienale</span><input type="text" id="mB" value="${esc(m.schienale||'')}" placeholder="es. 2"></label><label class="field inl"><span>Perni / leve</span><input type="text" id="mP" value="${esc(m.perno||'')}" placeholder="es. foro 3"></label><label class="field inl"><span>Altro</span><input type="text" id="mA" value="${esc(m.altro||'')}" placeholder="es. maniglie larghe"></label>
 <label class="field"><span>Note (pesi, sensazioni, cosa ricordare)</span><textarea id="mO" style="min-height:70px" placeholder="Es. il pacco pesi parte da 5 kg; con 45 kg l’ultima serie è tirata">${esc(m.note||'')}</textarea></label></div>
 ${exs.length?`<div class="ghead">Esercizi della scheda su questo macchinario</div><div class="list"><div class="field"><div class="chips">${exs.map(x=>`<button class="chip ${S.macchine.link[exKey(x)]===m.id?'on':''}" data-act="pgLinkT" data-id="${esc(m.id)}" data-ex="${esc(x)}">${esc(x)}</button>`).join('')}</div></div></div>`:''}
 <div class="btns"><button class="btn wide" data-act="pgSaveM" data-id="${esc(m.id)}">Salva</button></div>
 <div class="btns"><button class="btn tint sm" data-act="pgFree" data-id="${esc(m.id)}">${ic('plus',16)} Registra serie qui</button><button class="btn tint sm" data-act="pgPhoto" data-id="${esc(m.id)}">${ic('camera',16)} ${m.foto?'Cambia foto':'Aggiungi foto'}</button></div>
 ${lib?`<div class="ghead">${esc(lib[1])}: come si usa</div>${libCard(lib)}`:''}
 ${window.FXAI?.ready?.()?`<div class="btns"><button class="btn plain sm" data-act="pgAsk" data-id="${esc(m.id)}">${ic('spark',16)} Chiedi consigli all’AI su questo macchinario</button></div><div id="pgAI"></div>`:''}
 <div class="ghead">Storico</div>${histHTML(x=>x.m===m.id)}
 <div class="btns"><button class="btn red" data-act="pgDelM" data-id="${esc(m.id)}">${ic('trash',18)} Elimina macchinario</button></div>`)}
function libCard(l){const Ls=a=>a.map(x=>`<li>${esc(x)}</li>`).join('');return`<div class="card"><div class="badges" style="margin-top:0">${l[3].map(x=>`<span class="badge">${esc(x)}</span>`).join('')}</div>
 <div class="tiny muted" style="margin-top:10px">Prima di iniziare</div><ul class="small" style="margin:4px 0 0;padding-left:18px">${Ls(l[4])}</ul>
 <div class="tiny muted" style="margin-top:10px">Esecuzione</div><ol class="small" style="margin:4px 0 0;padding-left:18px">${Ls(l[5])}</ol>
 <div class="tiny muted" style="margin-top:10px">Errori da evitare</div><ul class="small" style="margin:4px 0 0;padding-left:18px">${Ls(l[6])}</ul>
 <div class="note blue small">${esc(l[7])}</div><p class="tiny muted" style="margin:8px 0 0">Se senti dolore articolare fermati e chiedi al tuo PT.</p></div>`}
A.pgOpenM=b=>{const m=getM(b.dataset.id);if(m)mSheet(m)};
A.pgAddM=()=>{sheet('Nuovo macchinario',`<div class="list"><label class="field"><span>Nome del macchinario</span><input type="text" id="mNew" placeholder="Es. Leg press 45°, Lat machine, Chest press Panatta"></label></div><div class="btns"><button class="btn wide" data-act="pgAddGo">Aggiungi</button></div><div class="ghead">Oppure scegli un tipo</div><div class="chips">${LIB.map(x=>`<button class="chip" data-act="pgAddLib" data-k="${x[0]}">${esc(x[1])}</button>`).join('')}</div>`);setTimeout(()=>$('#mNew')?.focus(),200)};
function createM(nome,lib){const m={id:uid(),nome:nome.slice(0,60),lib:lib||guessLib(nome),sedile:'',schienale:'',perno:'',altro:'',note:'',foto:''};S.macchine.list.push(m);autoLink(m);save('macchine');return m}
A.pgAddGo=()=>{const v=$('#mNew')?.value.trim();if(!v)return toast('Scrivi il nome');const m=createM(v);toast(m.lib?`Riconosciuto: ${libByKey(m.lib)[1]}`:'Aggiunto');mSheet(m)};
A.pgAddLib=b=>{const l=libByKey(b.dataset.k);const m=createM(l[1],l[0]);mSheet(m)};
A.pgSaveM=b=>{const m=getM(b.dataset.id);if(!m)return;Object.assign(m,{nome:$('#mN').value.trim()||m.nome,lib:$('#mL').value,sedile:$('#mS').value.trim(),schienale:$('#mB').value.trim(),perno:$('#mP').value.trim(),altro:$('#mA').value.trim(),note:$('#mO').value.trim()});autoLink(m);save('macchine');closeSheet();toast('Macchinario salvato')};
A.pgLinkT=b=>{const k=exKey(b.dataset.ex),id=b.dataset.id;if(S.macchine.link[k]===id)delete S.macchine.link[k];else S.macchine.link[k]=id;save('macchine');b.classList.toggle('on')};
A.pgLink=b=>{const ex=b.dataset.ex,L=M();sheet('Collega un macchinario',`<p class="small muted" style="margin-top:0">${esc(ex)}</p>${L.length?`<div class="list">${L.map(m=>`<button class="row prow" data-act="pgLinkGo" data-id="${esc(m.id)}" data-ex="${esc(ex)}"><div class="main">${esc(m.nome)}</div>${ic('chev',16)}</button>`).join('')}</div>`:''}<div class="btns"><button class="btn tint" data-act="pgLinkNew" data-ex="${esc(ex)}">${ic('plus',18)} Nuovo macchinario per questo esercizio</button></div>`)};
A.pgLinkGo=b=>{S.macchine.link[exKey(b.dataset.ex)]=b.dataset.id;save('macchine');closeSheet()};
A.pgLinkNew=b=>{const ex=b.dataset.ex,m=createM(ex);S.macchine.link[exKey(ex)]=m.id;save('macchine');mSheet(m)};
A.pgDelM=b=>{const id=b.dataset.id;S.macchine.list=M().filter(m=>m.id!==id);for(const k in S.macchine.link)if(S.macchine.link[k]===id)delete S.macchine.link[k];save('macchine');closeSheet();toast('Macchinario eliminato: le serie restano nei progressi')};
A.pgHow=b=>{const ex=b.dataset.ex,m=machineFor(ex),l=libByKey(m?.lib||guessLib(ex));
 sheet(ex,`${l?libCard(l):`<div class="card small muted">Non ho una scheda pronta per questo esercizio. ${m?'':'Collegalo a un macchinario per salvare regolazioni e note.'}</div>`}
 ${window.FXAI?.ready?.()?`<div class="btns"><button class="btn plain sm" data-act="howto2" data-ex="${esc(ex)}">${ic('spark',16)} Spiegazione dettagliata con l’AI</button></div>`:''}`)};
A.howto2=b=>{const gs=S.profilo.scheda.giorni,idx=UI.gsel??F.gymIndex(UI.gd),g=gs[Math.max(0,idx)]||gs[0],i=g.esercizi.findIndex(e=>e.nome===b.dataset.ex);if(i>=0)A.howto({dataset:{i:String(i)}})};
A.pgAsk=async b=>{const m=getM(b.dataset.id),out=$('#pgAI');if(!m||!out)return;F.busy(b,true,'Chiedo…');
 const exs=Object.keys(S.macchine.link).filter(k=>S.macchine.link[k]===m.id);
 try{const r=await window.FXAI.sample.json(`Sei un personal trainer. Macchinario: "${m.nome}"${m.lib?` (${libByKey(m.lib)[1]})`:''}. Regolazioni salvate: ${regTxt(m)||'nessuna'}. Note: ${m.note||'nessuna'}. Esercizi della scheda su questo macchinario: ${exs.join(', ')||'nessuno'}.\nDai 3-5 consigli pratici in italiano per usarlo bene e in sicurezza, con le regolazioni da controllare. JSON: {"consigli":["…"]}`);
  out.innerHTML=`<div class="card"><ul class="small" style="margin:0;padding-left:18px">${(Array.isArray(r?.consigli)?r.consigli:[]).slice(0,5).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;b.remove()}catch(e){F.busy(b,false);toast(F.aiErr(e))}};
/* serie libere su un macchinario */
A.pgFree=b=>{const m=getM(b.dataset.id);if(!m)return;const L=setsOf(x=>x.m===m.id&&x.d===today()),last=lastSession(x=>x.m===m.id),lk=L[L.length-1]?.kg??last?.sets.at(-1).kg??'';
 sheet(m.nome,`${regTxt(m)?`<div class="regnote" style="margin-top:0">${ic('pen',16)}<span>${esc(regTxt(m))}</span></div>`:''}
 <div class="list" style="margin-top:12px"><label class="field inl"><span>kg</span><input type="text" inputmode="decimal" autocomplete="off" id="fK" value="${esc(kgv(lk))}"></label><label class="field inl"><span>Ripetizioni</span><input type="number" inputmode="numeric" id="fR" value="${esc(L[L.length-1]?.rip??'')}"></label><label class="field inl"><span>Recupero (s)</span><input type="number" inputmode="numeric" id="fT" value="${esc(m.rec||90)}"></label></div>
 <div class="btns"><button class="btn wide" data-act="pgFreeGo" data-id="${esc(m.id)}">${ic('check',18)} Serie fatta, avvia il recupero</button></div>
 ${L.length?`<div class="ghead">Oggi su questo macchinario</div><div class="list">${L.map((x,i)=>`<div class="row"><span class="time">${i+1}</span><div class="main">${fmtKg(x.kg)} kg × ${r0(x.rip)}</div></div>`).join('')}</div>`:''}
 ${last?`<p class="tiny muted" style="margin:10px 4px 0">Ultima volta: ${esc(sesTxt(last))}</p>`:''}`)};
A.pgFreeGo=b=>{const m=getM(b.dataset.id),kg=n($('#fK').value),rip=n($('#fR').value),rec=n($('#fT').value)||90;if(!rip)return toast('Scrivi le ripetizioni');unlockAudio();
 const key=exKey(Object.keys(S.macchine.link).find(k=>S.macchine.link[k]===m.id)||m.nome);
 addSet({ex:key,exNome:m.nome,m:m.id,kg,rip});m.rec=rec;save('macchine');const pr=prCheck(key,kg,rip);if(pr)toast(pr);
 const cnt=setsOf(x=>x.m===m.id&&x.d===today()).length;A.pgFree(b);startRest(rec,`${m.nome}, serie ${cnt+1}`)};
/* foto del macchinario (piccola, resta sul telefono) */
const pin=document.createElement('input');pin.type='file';pin.accept='image/*';pin.setAttribute('capture','environment');pin.hidden=true;document.body.append(pin);
let photoFor=null;
A.pgPhoto=b=>{photoFor=b.dataset.id;pin.value='';pin.click()};
A.pgAddPhoto=()=>{photoFor='new';pin.value='';pin.click()};
async function thumb(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});const k=Math.min(1,320/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.72)}finally{URL.revokeObjectURL(url)}}
pin.addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;const t=await thumb(f).catch(()=>'');
 if(photoFor==='new'){let nome='',lib='';
  if(window.FXAI?.ready?.()&&window.FXP?.allow('foto')!==false){sheet('Riconosco il macchinario',`<div class="empty"><span class="spin"></span><p>Un attimo…</p></div>`);
   try{const r=await window.FXAI.sample.json(`Identifica il macchinario da palestra nella foto. Rispondi in italiano. Tipi possibili: ${LIB.map(x=>x[0]+'='+x[1]).join(', ')}. JSON: {"nome":"nome comune del macchinario, con la marca se si legge","tipo":"uno dei codici sopra o stringa vuota"}`,{images:[f]});nome=String(r?.nome||'').slice(0,60);lib=libByKey(r?.tipo)?r.tipo:''}catch(err){toast(F.aiErr(err))}}
  const m=createM(nome||'Nuovo macchinario',lib);m.foto=t;save('macchine');mSheet(m);if(!nome)setTimeout(()=>{const i=$('#mN');if(i){i.value='';i.placeholder='Scrivi il nome del macchinario';i.focus()}},250)}
 else{const m=getM(photoFor);if(m){m.foto=t;save('macchine');mSheet(m)}}});
/* impostazioni timer */
A.pgSettings=()=>{const o=S.macchine.opz,row=(k,l,d)=>`<div class="field inl"><span>${l}<span class="tiny muted" style="display:block">${d}</span></span><button class="chip ${o[k]?'on':''}" data-act="pgOpt" data-k="${k}" style="min-width:64px">${o[k]?'Sì':'No'}</button></div>`;
 sheet('Timer e suoni',`<div class="list">${row('bip','Bip a fine recupero','si sente in cuffia, sopra la musica')}${row('voce','Voce','“Recupero finito, serie 3 di 4”')}${row('schermo','Schermo sempre acceso','durante l’allenamento, così il timer non si ferma')}${row('notifica','Notifica','se esci dall’app mentre il timer corre')}${row('bloccato','Anche a schermo bloccato','il bip suona anche col telefono in tasca, ma può mettere in pausa la musica')}</div>
 <div class="btns"><button class="btn tint sm" data-act="pgTest">${ic('drop',16)} Prova il suono</button></div>
 <p class="tiny muted" style="margin:10px 4px 0">Su iPhone le notifiche funzionano solo con Forma aggiunta alla schermata Home (iOS 16.4 o successivo). Bip e voce vanno nelle cuffie se sono collegate.</p>`)};
A.pgOpt=async b=>{const k=b.dataset.k,o=S.macchine.opz;o[k]=!o[k];
 if(k==='notifica'&&o[k]){try{const p=await Notification.requestPermission();if(p!=='granted'){o[k]=false;toast('Permesso notifiche non concesso: lo trovi in Impostazioni → Notifiche → Forma')}}catch{o[k]=false;toast('Le notifiche funzionano con Forma aggiunta alla schermata Home')}}
 save('macchine');A.pgSettings()};
A.pgTest=()=>{unlockAudio();const v=S.macchine.opz.bip;S.macchine.opz.bip=true;bip();S.macchine.opz.bip=v;say('Recupero finito. Serie 2 di 4')};
})();
