/* Forma · tutto sul telefono, senza AI: lettura di foto e PDF (OCR locale), dieta e scheda interpretate,
   pasti creati dalla dieta, calorie da una tabella alimenti. L'AI resta un extra facoltativo. */
(()=>{
'use strict';
const F=window.FORMA,FX=window.FX;if(!F||!FX)return;
const {S,A,UI,$,esc,n,r0,fmt,today,addD,wd,G,GL,uid,ic,save,render,sheet,closeSheet,toast,targets,day,saveDay,totDay,sumIng,isGym,isCheat,hmAdd,sessione}=F;
const tile=FX.tile,C=FX.C;
const aiOk=k=>!!window.FXAI?.ready?.()&&window.FXP?.allow(k||'ai')!==false;

/* ---------- tabella alimenti (valori medi per 100 g, crudo dove serve) ----------
   [nomi, kcal, proteine, carboidrati, grassi, peso di un pezzo o porzione in g, tipo] */
const FOOD=[
 [['pasta integrale','spaghetti integrali','penne integrali'],340,13,66,2.5,80],[['pasta','spaghetti','penne','fusilli','maccheroni','rigatoni','farfalle','linguine','tagliatelle'],353,12.5,72,1.5,80],
 [['riso integrale'],362,7.5,77,2.7,80],[['riso','basmati','riso venere','risotto'],350,7,79,0.6,80],[['farro'],335,15,67,2.5,80],[['orzo'],320,10,73,1.5,80],[['quinoa'],368,14,64,6,70],[['cous cous','couscous'],360,12.5,72,1.5,70],
 [['pane integrale','pane di segale'],245,9,46,3,30],[['pane','panino','baguette','rosetta'],270,8.5,55,1,30],[['piadina'],300,8,49,8,100],[['fette biscottate integrali'],390,12,70,6,9],[['fette biscottate','fetta biscottata'],410,11,75,6,9],
 [['gallette di mais','galletta di mais'],380,8,80,3,8],[['gallette','galletta','gallette di riso'],390,8,82,3,8],[['crackers','cracker'],430,10,70,11,25],[['grissini','grissino'],410,12,68,9,5],[['biscotti','biscotto','frollini'],450,7,72,15,8],
 [['fiocchi d\'avena','fiocchi di avena','avena','porridge'],370,13,59,7,40],[['muesli'],370,10,64,7,40],[['corn flakes','cereali'],375,7,84,1,30],[['patate dolci','patata dolce'],86,1.6,20,0.1,150],[['patate','patata'],77,2,17,0.1,200],[['gnocchi'],150,4,32,0.5,150],
 [['petto di pollo','pollo'],100,23,0,1,150],[['fesa di tacchino','tacchino'],107,24,0,1,150],[['bresaola'],151,32,0,2.6,50],[['prosciutto crudo','crudo'],220,26,0,13,50],[['prosciutto cotto','cotto'],140,20,1,6.5,50],
 [['macinato','carne trita'],160,20,0,9,120],[['hamburger'],220,18,0,16,120],[['manzo','vitello','carne rossa','bistecca','fettina'],130,22,0,5,150],[['lonza','maiale'],150,22,0,6,150],
 [['salmone affumicato'],147,25,0,4.5,50],[['salmone'],185,20,0,12,150],[['tonno al naturale','tonno naturale'],103,24,0,0.8,80],[['tonno'],190,25,0,10,80],[['sgombro'],170,17,0,11,150],
 [['merluzzo','nasello','platessa','sogliola','pesce bianco','pesce'],75,17,0,0.8,200],[['orata','branzino','spigola'],110,20,0,3,200],[['pesce spada'],109,17,1,4,150],[['gamberi','gamberetti'],70,15,0,0.6,150],[['polpo','seppia','calamari'],65,12,1,1,200],
 [['albume','albumi'],43,11,0.7,0.2,33],[['uova','uovo'],128,12.5,0,8.5,60],
 [['ceci lessati','ceci in scatola'],120,7,19,2.5,150],[['lenticchie lessate','lenticchie in scatola'],95,7,15,0.5,150],[['fagioli lessati','fagioli in scatola'],90,6,13,0.5,150],[['ceci'],334,21,47,6,50],[['lenticchie'],325,23,51,2.5,50],[['fagioli'],300,23,47,2,50],[['piselli'],70,5.5,6.5,0.6,150],[['legumi'],110,7,17,1,150],
 [['tofu'],120,13,1.5,7,100],[['tempeh'],190,19,9,11,100],[['seitan'],120,21,4,2,100],
 [['latte scremato'],34,3.5,5,0.2,200],[['latte parzialmente scremato','latte ps','latte p.s.','latte senza lattosio'],46,3.5,5,1.6,200],[['latte'],64,3.3,4.9,3.6,200],[['bevanda di soia','latte di soia'],40,3.3,2,1.8,200],[['bevanda di avena','latte di avena'],45,0.8,7,1.5,200],[['bevanda di mandorla','latte di mandorla'],24,0.6,3,1.1,200],
 [['yogurt greco 0','greco 0','yogurt greco magro'],57,10,3.9,0.2,170],[['yogurt greco'],80,9,3.5,3,170],[['skyr'],63,11,4,0.2,150],[['yogurt magro','yogurt 0'],43,4.3,5.5,0.2,125],[['yogurt'],65,3.8,4.3,3.9,125],[['kefir'],55,3.5,4.5,2.5,150],
 [['fiocchi di latte','cottage'],100,12,3,4.5,150],[['ricotta'],146,9,3.5,11,100],[['mozzarella light'],160,20,1,8,125],[['mozzarella'],253,18.7,0.7,19.5,125],[['parmigiano','grana'],392,33,0,28,10],[['feta'],250,15,1,21,50],[['stracchino','crescenza'],300,18,0,25,50],[['formaggio'],380,25,0,30,50],
 [['mela','mele'],52,0.3,14,0.2,180],[['pera','pere'],57,0.4,15,0.1,170],[['banana','banane'],89,1.1,23,0.3,120],[['arancia','arance','spremuta'],47,0.9,12,0.1,200],[['kiwi'],61,1.1,15,0.5,80],[['mandarino','mandarini','clementine'],53,0.8,13,0.3,90],
 [['fragole'],32,0.7,7.7,0.3,150],[['mirtilli','frutti di bosco','lamponi'],57,0.7,14,0.3,100],[['uva'],69,0.7,18,0.2,150],[['pesca','pesche'],39,0.9,10,0.3,150],[['ananas'],50,0.5,13,0.1,150],[['anguria','melone'],32,0.6,8,0.2,250],[['frutta'],50,0.6,12,0.2,150],
 [['mandorle'],600,21,22,50,30],[['noci'],654,15,14,65,30],[['nocciole'],628,15,17,61,30],[['frutta secca','frutta a guscio','anacardi','pistacchi'],600,20,20,50,30],[['burro di arachidi','crema di arachidi'],590,25,20,50,15],[['avocado'],160,2,9,15,100],[['datteri'],280,2.5,75,0.4,10],
 [['insalata','lattuga','rucola','valeriana','songino','iceberg'],17,1.4,3,0.2,100,'v'],[['spinaci','bietole','cicoria'],23,2.9,3.6,0.4,200,'v'],[['zucchine','zucchina'],17,1.2,3.1,0.3,200,'v'],[['pomodori','pomodoro','pomodorini'],18,0.9,3.9,0.2,200,'v'],
 [['broccoli','cavolfiore','cavolo','cavoletti'],30,2.8,5,0.4,200,'v'],[['carote','carota'],41,0.9,10,0.2,150,'v'],[['peperoni','peperone'],26,1,6,0.3,200,'v'],[['melanzane','melanzana'],25,1,6,0.2,200,'v'],[['finocchi','finocchio'],31,1.2,7.3,0.2,200,'v'],
 [['fagiolini'],31,1.8,7,0.1,200,'v'],[['funghi'],22,3.1,3.3,0.3,200,'v'],[['asparagi'],20,2.2,3.9,0.1,200,'v'],[['cetrioli','cetriolo'],15,0.7,3.6,0.1,200,'v'],[['minestrone','passato di verdure','vellutata'],40,1.8,6,1,300,'v'],[['verdura','verdure','ortaggi','contorno'],25,1.5,4,0.2,200,'v'],
 [['passata di pomodoro','passata','sugo di pomodoro'],30,1.3,5,0.2,100],
 [['olio extravergine','olio evo','olio di oliva','olio'],899,0,0,99.9,10,'c'],[['burro'],717,0.9,0.1,81,10,'c'],[['miele'],304,0.3,82,0,7,'c'],[['marmellata','confettura'],250,0.4,60,0.1,15,'c'],[['zucchero'],400,0,100,0,5,'c'],[['cioccolato fondente','cioccolato'],546,7.8,46,31,10],[['pesto'],450,5,6,45,15,'c'],
 [['proteine in polvere','whey','proteine del siero'],380,78,8,5,30],[['barretta proteica','barretta'],350,33,30,10,55],[['caffè','caffe','tè','te verde','tisana'],2,0.1,0.3,0,30],
 [['pizza'],270,11,33,10,330],[['sushi'],150,6,28,1.5,200]
].map(([names,kcal,p,c,f,unit,tipo])=>({names,kcal,p,c,f,unit,tipo:tipo||''}));
const NUM={un:1,uno:1,una:1,mezzo:.5,mezza:.5,due:2,tre:3,quattro:4,cinque:5,sei:6,sette:7,otto:8};
const norm=s=>String(s||'').toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ').trim();
/* vince l'alimento citato per primo ("pasta al pomodoro" è pasta); a parità, il nome più lungo */
function findFood(name){const s=norm(name);let best=null,bp=1e9,bl=0;for(const f of FOOD)for(const nm of f.names){const i=s.search(new RegExp('(^|[^a-zà-ù])'+nm.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));if(i<0)continue;if(i<bp||(i===bp&&nm.length>bl)){best=f;bp=i;bl=nm.length}}return best}
/* "80 g di pasta", "2 uova", "1 cucchiaio d'olio", "verdura a piacere" → {nome,g,kcal,p,c,f,noto} */
function parseItem(txt){const raw=String(txt).replace(/\s+/g,' ').trim();if(!raw)return null;const t=norm(raw);const f=findFood(t);let g=0,m;
 if(m=t.match(/(\d+(?:[.,]\d+)?)\s*(kg|g|gr|grammi|ml|cl|l|litr[oi])\b\.?/)){g=n(m[1]);if(m[2]==='kg'||/^l/.test(m[2]))g*=1000;else if(m[2]==='cl')g*=10}
 else{m=t.match(/(?:^|\s|n\.?\s*|nr\.?\s*)(\d+(?:[.,]\d+)?|un[oa]?|mezz[oa]|due|tre|quattro|cinque|sei|sette|otto)\s*(fett[ae]|vasett[oi]|cucchia[iy]n[oi]|cucchia[io]|tazz[ae]|tazzin[ae]|bicchier[ei]|pezz[oi]|misurin[oi]|panin[oi]|scatolett[ae]|porzion[ei]|confezion[ei])?/);
  const q=m?(NUM[m[1]]??n(m[1])):0,u=m?.[2]||'';
  if(q){const unitG=/cucchiain/.test(u)?5:/cucchia/.test(u)?10:/tazzin/.test(u)?50:/tazz|bicchier/.test(u)?200:/misurin/.test(u)?30:/panin/.test(u)?80:/scatolett/.test(u)?80:/vasett/.test(u)?(f?.unit||125):(f?.unit||100);g=q*unitG}
  else if(/a piacere|libera|libere|q\.?b\.?|a volont/.test(t))g=f?.tipo==='v'?200:f?.tipo==='c'?5:(f?.unit||0);
  else g=f?.unit||0}
 const nome=raw.replace(/\(.*?\)/g,'').replace(/[-–•·]\s*$/,'').replace(/\s{2,}/g,' ').trim().slice(0,70);
 if(!f)return{nome,g:r0(g),kcal:0,p:0,c:0,f:0,noto:false};const k=g/100;
 return{nome,g:r0(g),kcal:r0(f.kcal*k),p:Math.round(f.p*k*10)/10,c:Math.round(f.c*k*10)/10,f:Math.round(f.f*k*10)/10,noto:true}}
FX.parseItem=parseItem;FX.findFood=findFood;

/* ---------- dieta: pasti, righe e alternative ---------- */
const SEC=[['Colazione',/^(prima )?colazione\b/],['Spuntino mattina',/^spuntino (di )?(meta'?|metà|della) ?mattin|^spuntino mattin|^metà mattin|^meta mattin/],['Pranzo',/^pranzo\b/],['Spuntino',/^(spuntino|merenda)\b/],['Cena',/^cena\b/],['Pre-allenamento',/^pre[- ]?(allenamento|workout|wo)\b/],['Post-allenamento',/^post[- ]?(allenamento|workout|wo)\b/],['Prima di dormire',/^(prima di (andare a )?dormire|serale)\b/]];
const DAYS=['domenica','lunedi','martedi','mercoledi','giovedi','venerdi','sabato'];
const deacc=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
function parseDieta(text){const out={giorni:{}},note=[];let dk='*',sec=null;
 const lines=String(text||'').replace(/\r/g,'').split('\n');
 for(let raw of lines){let l=raw.replace(/^[\s•●▪◦*·\-–]+/,'').trim();if(!l)continue;const ln=deacc(norm(l));
  const dm=DAYS.findIndex(d=>new RegExp(`^${d}\\b`).test(ln));if(dm>=0&&l.length<40){dk=DAYS[dm];sec=null;const rest=l.replace(/^\S+\s*[:\-–]?\s*/,'');if(!rest)continue;l=rest}
  const sm=SEC.find(([,re])=>re.test(deacc(norm(l))));
  if(sm){sec=sm[0];(out.giorni[dk]??={})[sec]??=[];const rest=l.replace(/^[^:–\-]*[:–\-]\s*/,'').trim();if(rest&&rest!==l)addRow(out.giorni[dk][sec],rest);continue}
  if(!sec){note.push(l);continue}
  if(/^(note|nota|indicazioni|consigli|attenzione|bere|acqua)\b/i.test(l)){note.push(l);continue}
  addRow(out.giorni[dk][sec],l)}
 out.note=note.slice(0,12);return out}
function addRow(arr,l){const alts=l.split(/\s+oppure\s+|\s+in alternativa\s+|\s+o\s+(?=\d)|\s*\/\s*(?=[a-zà-ù\d])|\s+o\s+(?=[a-zà-ù])/i).map(s=>s.trim()).filter(Boolean);
 const items=alts.map(a=>a.split(/\s*\+\s*|\s*,\s*(?=\d|[a-zà-ù]+\s+\d)|\s+e\s+(?=\d)/i).map(parseItem).filter(Boolean));
 /* "pasta o riso 80 g": la quantità vale per tutte le alternative */
 const qAlt=items.find(x=>x.length===1&&x[0].g);for(const x of items)if(x.length===1&&!x[0].g&&qAlt){const it=parseItem(x[0].nome+' '+qAlt[0].g+' g');it.nome=x[0].nome;x[0]=it}
 if(items.some(x=>x.length))arr.push(items.filter(x=>x.length))}
FX.parseDieta=parseDieta;
function dietaFor(d){const P=parseDieta(S.profilo.dieta.testo),k=DAYS[wd(d)];return P.giorni[k]||P.giorni['*']||null}
const hasDieta=()=>{const P=parseDieta(S.profilo.dieta.testo);return Object.values(P.giorni).some(g=>Object.values(g).some(r=>r.length))};

/* ---------- pasti dalla dieta, senza AI ---------- */
function slotTime(sec,d){const p=S.profilo,gy=p.palestra.ora,ses=sessione();return({Colazione:p.pasti.colazione,'Spuntino mattina':'10:30',Pranzo:p.pasti.pranzo,Spuntino:p.pasti.spuntino,Cena:p.pasti.cena,'Pre-allenamento':hmAdd(gy,-75),'Post-allenamento':hmAdd(gy,ses.min+10),'Prima di dormire':'22:30'})[sec]||'12:00'}
const cleanName=s=>String(s).replace(/\(.*?\)/g,'').replace(/\b\d+(?:[.,]\d+)?\s*%/g,'§').replace(/\b\d+(?:[.,]\d+)?\s*(kg|g|gr|grammi|ml|cl|l)\b\.?/gi,'').replace(/\b(n\.?|nr\.?)\s*\d+/gi,'')
 .replace(/^\s*(\d+(?:[.,]\d+)?|un[oa]?|mezz[oa]|due|tre|quattro|cinque)\s+(fett[ae]|vasett[oi]|cucchia\w*|tazz\w*|bicchier\w*|pezz\w*|misurin\w*|porzion\w*)?\s*/i,'').replace(/^\s*(di|d')\s*/i,'').replace(/\b(a piacere|q\.?b\.?|a volontà|fresc[ao]|cott[ao])\b/gi,'').replace(/§/g,'').replace(/\s{2,}/g,' ').replace(/[\s,;:\-–]+$/,'').trim();
function mealName(items){const main=items.filter(i=>!/olio|burro|sale|spezie|aceto|limone|zucchero|miele|caff|tè|tisana/i.test(i.nome));
 const L=[...new Set((main.length?main:items).slice(0,3).map(i=>cleanName(i.nome).toLowerCase()).filter(Boolean))];if(!L.length)return'Pasto';
 const t=L.length>1?L.slice(0,-1).join(', ')+' e '+L[L.length-1]:L[0];return t.charAt(0).toUpperCase()+t.slice(1)}
function localDay(d,shift=0){const D=dietaFor(d);if(!D)return null;const gym=isGym(d),seed=(+d.replaceAll('-',''))+shift,lav=S.profilo.lavoro.giorni.includes(wd(d)),pasti=[];
 for(const [sec,rows] of Object.entries(D)){if(!rows.length)continue;if(/allenamento/.test(sec)&&!gym)continue;
  const items=rows.flatMap((alts,ri)=>structuredClone(alts[(seed+ri*3)%alts.length]));
  pasti.push({tipo:sec,ora:slotTime(sec,d),dove:sec==='Pranzo'&&lav&&S.profilo.lavoro.pranzo==='lavoro'?'lavoro':'casa',attrezzo:'',prep:'al momento',minuti:0,nome:mealName(items),procedimento:'',ingredienti:items.map(({noto,...x})=>x),dieta:true,nonTrovati:items.filter(i=>!i.noto).map(i=>i.nome)})}
 if(!pasti.length)return null;pasti.sort((a,b)=>a.ora<b.ora?-1:1);
 const tot=sumIng(pasti.flatMap(m=>m.ingredienti)).kcal,miss=[...new Set(pasti.flatMap(m=>m.nonTrovati))];
 return{pasti,nota:`Dalla tua dieta, senza AI: circa ${fmt(tot)} kcal.${miss.length?` Calorie da completare per: ${miss.slice(0,4).join(', ')}${miss.length>4?'…':''}.`:''}`,hint:'',gen:Date.now(),locale:true}}
const PK='forma.pianifica';
const mode=()=>{try{return localStorage.getItem(PK)||''}catch{return''}};
const useLocal=()=>mode()==='dieta'||(mode()!=='ai'&&(!aiOk()||hasDieta()));
function genLocal(d,shift){const pl=localDay(d,shift);if(!pl)return false;S.piani[d]=pl;FX.afterGen?.(d);save('piani');return true}
const ct0=FX.ciboTools;FX.ciboTools=d=>FX.ciboModeChip()+(ct0?ct0(d):'');
const noDieta=()=>sheet('Mi serve la dieta',`<div class="empty">${tile('list',C.orange,'xl')}<p>Per creare i pasti senza AI uso la tua dieta. Caricala da foto o PDF: la leggo io, sul telefono.</p></div><div class="btns"><button class="btn wide" data-act="importDieta">${ic('camera',18)} Carica la dieta</button></div>`);
const g0=A.gen,w0=A.genWeek,m0=A.genMissing,s0=A.swap;
A.gen=b=>{if(!useLocal())return g0(b);const d=b.dataset.d;if(!genLocal(d))return aiOk()?g0(b):noDieta();render();toast('Pasti creati dalla tua dieta')};
A.genWeek=b=>{if(!useLocal())return w0(b);const from=b.dataset.d;let ok=0;for(let i=0;i<7;i++)if(genLocal(addD(from,i)))ok++;if(!ok)return aiOk()?w0(b):noDieta();render();toast(`Settimana pronta: ${ok} giorni, alternative a rotazione`)};
A.genMissing=b=>{if(!useLocal())return m0(b);let ok=0;for(let i=0;i<S.spesa.giorni;i++){const d=addD(today(),i);if(!S.piani[d]&&genLocal(d))ok++}if(!ok&&!hasDieta())return noDieta();render();toast('Pasti creati: ora genera la lista')};
A.swap=b=>{const d=b.dataset.d,i=+b.dataset.i,m=S.piani[d]?.pasti[i];if(!m)return;if(!(m.dieta||useLocal())||!hasDieta())return s0(b);
 const L=[];for(let s=1;s<=12&&L.length<3;s++){const pl=localDay(d,s),x=pl?.pasti.find(p=>p.tipo===m.tipo);if(x&&x.nome!==m.nome&&!L.some(y=>y.nome===x.nome))L.push(x)}
 if(!L.length)return toast('La dieta non prevede alternative per questo pasto');UI.fxAlt={d,i,L};
 sheet('Alternative dalla tua dieta',`<p class="small muted" style="margin:0">Sono le alternative scritte nella dieta per ${esc(m.tipo.toLowerCase())}.</p>${L.map((x,j)=>FX.altCard?FX.altCard(x,`<button class="btn sm" data-act="fxAltPick" data-j="${j}">Scelgo questa</button>`):`<div class="opt"><h3>${esc(x.nome)}</h3><div class="btns"><button class="btn sm" data-act="fxAltPick" data-j="${j}">Scelgo questa</button></div></div>`).join('')}`)};
FX.ciboModeChip=()=>`<div class="seg" style="margin-top:12px">${[['dieta','Dalla dieta, senza AI'],['ai','Con l’AI']].map(([k,l])=>`<button class="${(useLocal()?'dieta':'ai')===k?'on':''}" data-act="lcMode" data-k="${k}">${l}</button>`).join('')}</div>`;
A.lcMode=b=>{if(b.dataset.k==='ai'&&!aiOk())return toast('Per usare l’AI inserisci una chiave nel profilo');try{localStorage.setItem(PK,b.dataset.k)}catch{}render()};

/* ---------- "Scrivi pasto" senza AI ---------- */
const a0=A.analyze;
A.analyze=async b=>{const note=$('#phNote')?.value.trim()||'';if(UI.photo||aiOk()||!note)return a0(b);
 const ing=note.split(/\s*,\s*|\s*\+\s*|\s+e\s+(?=\d|un[oa]?\s|due\s|tre\s)|\n/i).map(parseItem).filter(Boolean),miss=ing.filter(i=>!i.noto);
 if(!ing.length)return toast('Scrivi cosa hai mangiato, con le quantità');
 UI.res={nome:mealName(ing),ing:ing.map(({noto,...g})=>({...g,base:g.g||1,k0:g.kcal,p0:g.p,c0:g.c,f0:g.f})),aff:miss.length?'bassa':ing.every(i=>/\d/.test(i.nome))?'media':'bassa',note:miss.length?`Non conosco: ${miss.map(i=>i.nome).join(', ')}. Correggi i grammi o aggiungi le calorie a mano.`:'Calcolato sul telefono con la tabella alimenti, senza AI.',fonte:'testo'};
 b.hidden=true;const R=UI.res,s=sumIng(R.ing);$('#res').innerHTML=`<div class="card" style="margin-top:14px"><div class="sum"><h3>${esc(R.nome)}</h3><span class="k num" style="font-size:22px;font-weight:700">${fmt(s.kcal)} kcal</span></div>
 <div class="tiny muted">P ${fmt(s.p)} · C ${fmt(s.c)} · G ${fmt(s.f)} · senza AI</div>
 ${R.ing.map((g,i)=>`<div class="kg" style="justify-content:space-between"><span style="flex:1">${esc(g.nome)}</span><input type="number" inputmode="decimal" data-rg="${i}" value="${r0(g.g)}" aria-label="Grammi"><span class="tiny muted num" style="width:64px;text-align:right">${r0(g.kcal)} kcal</span></div>`).join('')}
 <div class="note small">${esc(R.note)}</div><div class="btns"><button class="btn wide" data-act="logRes">Registra nel diario</button></div></div>`};

/* ---------- import di dieta e scheda: foto o PDF, letti sul telefono ---------- */
const libs={};
function loadLib(src,glob){if(libs[src])return libs[src];libs[src]=new Promise((res,rej)=>{if(window[glob])return res(window[glob]);const s=document.createElement('script');s.src=src;s.crossOrigin='anonymous';s.onload=()=>window[glob]?res(window[glob]):rej();s.onerror=()=>{delete libs[src];rej()};document.head.append(s)});return libs[src]}
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let OCRW=null;
async function ocrWorker(prog){if(OCRW)return OCRW;const T=await loadLib('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js','Tesseract');prog?.('Preparo la lettura del testo (la prima volta scarica il dizionario italiano, circa 10 MB)…');OCRW=await T.createWorker('ita');return OCRW}
async function prepImg(src){const img=src instanceof HTMLCanvasElement?src:await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(src)});
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,k=Math.min(2.2,2200/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const x=c.getContext('2d');x.filter='grayscale(1) contrast(1.35)';x.drawImage(img,0,0,c.width,c.height);return c}
async function readFiles(files,prog){let out=[];
 for(const [fi,f] of files.entries()){
  if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){const lib=await loadLib(PDFJS+'pdf.min.js','pdfjsLib');lib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';const doc=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise;
   let txt='';for(let p=1;p<=Math.min(doc.numPages,30);p++){prog?.(`Leggo il PDF, pagina ${p} di ${doc.numPages}…`);const tc=await(await doc.getPage(p)).getTextContent(),rows=[];
    for(const it of tc.items){if(!it.str||!it.str.trim())continue;const y=it.transform[5];let r=rows.find(r=>Math.abs(r.y-y)<3);if(!r){r={y,it:[]};rows.push(r)}r.it.push({x:it.transform[4],s:it.str})}
    rows.sort((a,b)=>b.y-a.y);txt+=rows.map(r=>r.it.sort((a,b)=>a.x-b.x).map(i=>i.s).join(' ').replace(/\s+/g,' ').trim()).join('\n')+'\n\n'}
   if(txt.replace(/\s/g,'').length<40){const w=await ocrWorker(prog);for(let p=1;p<=Math.min(doc.numPages,8);p++){prog?.(`PDF scansionato: leggo la pagina ${p}…`);const pg=await doc.getPage(p),vp=pg.getViewport({scale:2}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;txt+=(await w.recognize(await prepImg(c))).data.text+'\n\n'}}
   out.push(txt)}
  else{const w=await ocrWorker(prog);prog?.(`Leggo la foto ${fi+1} di ${files.length}…`);out.push((await w.recognize(await prepImg(f))).data.text)}}
 return out.join('\n\n').replace(/[ \t]+\n/g,'\n').trim()}
const fin=document.createElement('input');fin.type='file';fin.accept='image/*,application/pdf,.pdf';fin.multiple=true;fin.hidden=true;document.body.append(fin);
const fcam=document.createElement('input');fcam.type='file';fcam.accept='image/*';fcam.setAttribute('capture','environment');fcam.hidden=true;document.body.append(fcam);
const IMP={kind:'dieta',files:[],text:''};
function impSheet(){const k=IMP.kind,nm=k==='dieta'?'la dieta':'la scheda';
 sheet(k==='dieta'?'Dieta del dietologo':'Scheda del PT',`<p class="small muted" style="margin-top:0">Fotografa i fogli o carica il PDF: leggo e interpreto ${nm} qui sul telefono, senza AI e senza inviare niente.</p>
 <div class="pact" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button data-act="lcCam">${tile('camera',C.orange,'lg')}Fotografa</button><button data-act="lcFile">${tile('list',C.blue,'lg')}PDF o foto</button><button data-act="lcText">${tile('pen',C.gray,'lg')}Incolla testo</button></div>
 ${IMP.files.length?`<div class="note blue small">${IMP.files.length} ${IMP.files.length===1?'file':'file'} pronti: ${IMP.files.map(f=>esc(f.name||'foto')).join(', ')}. Se ${nm} ha più pagine, aggiungi le altre foto.</div><div class="btns"><button class="btn wide" data-act="lcRead">${ic('spark',18)} Leggi e interpreta</button><button class="btn plain sm" data-act="lcClear">Ricomincia</button></div>`:''}
 <div id="lcOut">${IMP.text?preview():''}</div>`)}
function preview(){const k=IMP.kind;
 if(k==='scheda'){const r=FX.parseScheda(IMP.text);const ne=r.giorni.reduce((a,g)=>a+g.esercizi.length,0);
  return`${r.giorni.length?`<div class="ghead">Ho capito ${r.giorni.length} ${r.giorni.length===1?'giorno':'giorni'} e ${ne} esercizi</div>${r.giorni.map(g=>`<div class="card" style="margin-top:8px"><h3>${esc(g.nome)}</h3>${g.esercizi.map(e=>`<div class="nv"><span class="main">${esc(e.nome)}${e.note?`<div class="tiny muted">${esc(e.note)}</div>`:''}</span><span class="v">${esc(e.serie)}×${esc(e.rip)}${e.recupero?' · '+esc(e.recupero):''}${e.carico?' · '+esc(e.carico):''}</span></div>`).join('')}</div>`).join('')}`:`<div class="note">Non trovo esercizi nel formato “4x10”. Controlla il testo qui sotto (la foto può essere storta o sfocata) oppure prova con l’AI.</div>`}
  ${editBox()}<div class="btns"><button class="btn wide" data-act="lcSave" ${r.giorni.length?'':'disabled'}>${ic('check',18)} Salva la scheda</button>${aiOk('scheda')?`<button class="btn tint" data-act="lcAI">${ic('spark',18)} Migliora con l’AI</button>`:''}</div>`}
 const P=parseDieta(IMP.text),gk=Object.keys(P.giorni),one=P.giorni['*']||P.giorni[gk[0]]||{},secs=Object.entries(one);
 const kc=secs.reduce((a,[,rows])=>a+rows.reduce((x,alts)=>x+sumIng(alts[0]).kcal,0),0);
 return`${secs.length?`<div class="ghead">Ho capito ${secs.length} pasti${gk.length>1&&!P.giorni['*']?` e ${gk.length} giorni diversi`:''} · circa ${fmt(kc)} kcal al giorno</div>${secs.map(([s,rows])=>`<div class="card" style="margin-top:8px"><div class="sum"><h3>${esc(s)}</h3><span class="tiny muted num">${fmt(rows.reduce((x,alts)=>x+sumIng(alts[0]).kcal,0))} kcal</span></div>${rows.map(alts=>`<div class="nv"><span class="main">${alts.map(a=>a.map(i=>`${esc(i.nome)}${i.noto?'':' <span style="color:var(--orange)" title="Calorie non trovate">?</span>'}`).join(' + ')).join(' <span class="muted">oppure</span> ')}</span><span class="v">${alts.length>1?`${alts.length} alternative`:''}</span></div>`).join('')}</div>`).join('')}
  <p class="tiny muted" style="margin:8px 4px 0">Calorie calcolate sul telefono con la tabella alimenti, sulla prima alternativa. ? = alimento che non conosco: lo tengo, ma senza calorie.</p>`:`<div class="note">Non trovo i pasti (Colazione, Pranzo, Cena…). Controlla il testo qui sotto oppure prova con l’AI.</div>`}
 ${editBox()}<div class="btns"><button class="btn wide" data-act="lcSave" ${secs.length?'':'disabled'}>${ic('check',18)} Salva la dieta</button>${aiOk('dieta')?`<button class="btn tint" data-act="lcAI">${ic('spark',18)} Migliora con l’AI</button>`:''}</div>`}
const editBox=()=>`<details style="margin-top:12px"><summary>Vedi e correggi il testo letto</summary><textarea id="lcTxt" style="min-height:200px;margin-top:8px">${esc(IMP.text)}</textarea><div class="btns"><button class="btn tint sm" data-act="lcReparse">${ic('refresh',16)} Reinterpreta</button></div></details>`;
A.importDieta=()=>{IMP.kind='dieta';IMP.files=[];IMP.text=S.profilo.dieta.testo||'';impSheet()};
A.importScheda=()=>{IMP.kind='scheda';IMP.files=[];IMP.text=S.profilo.scheda.testo||'';impSheet()};
A.lcCam=()=>{fcam.value='';fcam.click()};A.lcFile=()=>{fin.value='';fin.click()};
A.lcClear=()=>{IMP.files=[];IMP.text='';impSheet()};
A.lcText=()=>{sheet('Incolla il testo',`<textarea id="lcPaste" style="min-height:260px" placeholder="Incolla qui ${IMP.kind==='dieta'?'la dieta':'la scheda'}">${esc(IMP.text)}</textarea><div class="btns"><button class="btn wide" data-act="lcPasteGo">Interpreta</button></div>`)};
A.lcPasteGo=()=>{IMP.text=$('#lcPaste').value.trim();impSheet()};
A.lcReparse=()=>{IMP.text=$('#lcTxt').value;const o=$('#lcOut');if(o)o.innerHTML=preview()};
const addFiles=e=>{IMP.files=IMP.files.concat([...e.target.files]).slice(0,10);if(IMP.files.length)impSheet()};
fin.addEventListener('change',addFiles);fcam.addEventListener('change',addFiles);
A.lcRead=async b=>{const out=$('#lcOut'),prog=t=>{if(out)out.innerHTML=`<div class="empty"><span class="spin"></span><p>${esc(t)}</p></div>`};F.busy(b,true,'Leggo…');
 try{IMP.text=await readFiles(IMP.files,prog);IMP.files=[];if(!IMP.text)throw 0;impSheet()}
 catch{F.busy(b,false);if(out)out.innerHTML=`<div class="note">Non riesco a leggere. Serve la connessione la prima volta (scarico il lettore di testo), e la foto deve essere dritta e a fuoco. Se il PDF ha una password, salvalo senza.</div>`}};
A.lcSave=()=>{const t=($('#lcTxt')?.value??IMP.text).trim();if(!t)return;
 if(IMP.kind==='scheda'){const r=FX.parseScheda(t);S.profilo.scheda={testo:t,giorni:r.giorni,note:r.note||S.profilo.scheda.note||''};save('profilo');UI.gsel=null;closeSheet();toast(`Scheda salvata: ${r.giorni.length} giorni, ${r.giorni.reduce((a,g)=>a+g.esercizi.length,0)} esercizi`)}
 else{const D=S.profilo.dieta,P=parseDieta(t),one=P.giorni['*']||Object.values(P.giorni)[0]||{},kc=Object.values(one).reduce((a,rows)=>a+rows.reduce((x,alts)=>x+sumIng(alts[0]).kcal,0),0);
  D.testo=t;const k=[...new Set([...t.matchAll(/(\d[\d.]{2,5})\s*(?:kcal|calorie)/gi)].map(m=>n(m[1].replace(/\./g,''))).filter(x=>x>=1000&&x<=4500))].sort((a,b)=>a-b);
  if(k.length>=2&&/allenament|palestra|training/i.test(t)){D.kcal=k[0];D.kcalPalestra=k[k.length-1]}else D.kcal=k.length?k[k.length-1]:Math.round(kc/10)*10;save('profilo');try{localStorage.setItem(PK,'dieta')}catch{}
  closeSheet();toast(`Dieta salvata (${fmt(D.kcal)} kcal). Ora in Cibo premi “Crea i pasti”`)}};
A.lcAI=async b=>{const t=($('#lcTxt')?.value??IMP.text).trim();F.busy(b,true,'Chiedo all’AI…');
 try{if(IMP.kind==='scheda'){const r=await window.FXAI.sample.json(`Riordina questa scheda di allenamento, trascrivendola fedelmente senza inventare. Formato del testo in uscita: una riga per giorno ("Giorno A – Petto") seguita da una riga per esercizio nel formato "Nome esercizio 4x10 rec 90\\" 40kg note".\nTESTO LETTO DA FOTO/PDF (può contenere errori di lettura):\n${t.slice(0,8000)}\nJSON: {"testo":"…"}`);if(!r?.testo)throw{code:'invalid_json'};IMP.text=String(r.testo)}
  else{const r=await window.FXAI.sample.json(`Riordina questa dieta del dietologo, trascrivendola fedelmente senza cambiare alimenti o grammature. Formato del testo in uscita: titolo del pasto su una riga (Colazione, Spuntino mattina, Pranzo, Spuntino, Cena, Pre-allenamento, Post-allenamento), poi una riga per alimento con la quantità ("Pasta integrale 80 g"); le alternative sulla stessa riga separate da " oppure ". Se la dieta cambia per giorno della settimana, metti il nome del giorno prima dei suoi pasti. Riporta le calorie totali se scritte ("Totale 1850 kcal").\nTESTO LETTO DA FOTO/PDF (può contenere errori di lettura):\n${t.slice(0,8000)}\nJSON: {"testo":"…"}`);if(!r?.testo)throw{code:'invalid_json'};IMP.text=String(r.testo)}
  impSheet();toast('Testo riordinato dall’AI: controlla e salva')}catch(e){F.busy(b,false);toast(F.aiErr(e))}};
})();
