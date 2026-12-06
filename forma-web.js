/* Forma · modulo per la versione web (GitHub Pages / NAS):
   mirino dal vivo per il codice a barre, AI con chiave Anthropic, calendario .ics, dati persistenti. */
(()=>{
'use strict';
const F=window.FORMA,FX=window.FX;if(!F||!FX)return;
const {S,A,UI,$,esc,n,today,addD,toast,sheet,closeSheet,ic}=F;
FX.web=true;
try{navigator.storage?.persist?.()}catch{}
if('serviceWorker' in navigator&&/^https:|^http:\/\/localhost/.test(location.href))navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---------- stile ---------- */
const st=document.createElement('style');st.textContent=`
.cam{position:fixed;inset:0;z-index:80;background:#000;color:#fff;display:flex;flex-direction:column}
.cam video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cam .mask{position:absolute;inset:0;pointer-events:none}
.cam .win{position:absolute;left:8%;right:8%;top:34%;height:22%;border-radius:22px;box-shadow:0 0 0 200vmax #000000a6}
.cam .win::before{content:"";position:absolute;inset:0;border-radius:22px;border:3px solid #ffffffd9}
.cam .line{position:absolute;left:6%;right:6%;top:50%;height:2px;border-radius:2px;background:#ff453a;box-shadow:0 0 12px #ff453a;animation:scanl 1.6s ease-in-out infinite alternate}
@keyframes scanl{from{transform:translateY(-34px)}to{transform:translateY(34px)}}
.cam .top,.cam .bot{position:relative;z-index:2;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 12px) 16px 12px}
.cam .top{justify-content:space-between}
.cam .bot{margin-top:auto;flex-direction:column;padding:16px 16px calc(env(safe-area-inset-bottom) + 22px)}
.cam .hint{font-size:17px;font-weight:600;text-align:center;text-shadow:0 1px 6px #0009}
.cam .sub2{font-size:14px;opacity:.8;text-align:center;margin-top:-4px}
.cam .cbtn{border:0;border-radius:99px;background:#ffffff2e;color:#fff;font-weight:600;padding:11px 18px;min-height:44px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.cam .cbtn.on{background:#ffd60a;color:#000}
.cam .row2{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.cam .found{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);z-index:3;background:#30d158;color:#fff;border-radius:18px;padding:12px 18px;font-weight:700;font-size:17px;box-shadow:0 10px 30px #0006}
.cam .err{position:relative;z-index:2;margin:auto 24px;text-align:center;font-size:16px;line-height:1.45}
@media(prefers-reduced-motion:reduce){.cam .line{animation:none}}`;
document.head.append(st);

/* ---------- privacy: cosa può arrivare all'AI ---------- */
const PK='forma.privacy',LOGK='forma.ailog';
const PRIV=[['salute','Salute','condizioni e indicazioni del medico','heart','#ff375f'],['corpo','Peso e misure','età, altezza, peso, misure','scale','#30d158'],['dieta','Dieta del dietologo','il testo della dieta','list','#ff9f0a'],['scheda','Scheda del PT','esercizi e carichi','palestra','#5e5ce6'],['foto','Foto','pasti, etichette, macchinari','camera','#40c8e0'],['prodotti','Prodotti scansionati','nomi e valori dello storico','scan','#bf5af2']];
const pget=()=>{try{return JSON.parse(localStorage.getItem(PK)||'{}')}catch{return{}}};
const pset=o=>{try{localStorage.setItem(PK,JSON.stringify({...pget(),...o}))}catch{}};
window.FXP={allow:k=>{const v=pget();return k==='ai'?v.ai!==false:v[k]!==false}};
const logs=()=>{try{return JSON.parse(localStorage.getItem(LOGK)||'[]')}catch{return[]}};
function logSend(prov,model,msgs,imgs){const v=pget();if(v.log===false)return;const last=msgs[msgs.length-1],txt=typeof last.content==='string'?last.content:(last.content.find(x=>x.type==='text')?.text||'');
 const L=[{t:Date.now(),prov,model,chars:msgs.reduce((a,m)=>a+(typeof m.content==='string'?m.content.length:0),0)+txt.length,imgs,txt:txt.slice(0,4000)},...logs()].slice(0,15);try{localStorage.setItem(LOGK,JSON.stringify(L))}catch{}}

/* ---------- AI: Claude, ChatGPT o Gemini, con la chiave sul telefono ---------- */
const AIK='forma.ai';
const cfg=()=>{try{return JSON.parse(localStorage.getItem(AIK)||'{}')}catch{return{}}};
const setCfg=o=>{try{localStorage.setItem(AIK,JSON.stringify({...cfg(),...o}))}catch{}};
const MODELS=[['claude-sonnet-5-5','Claude Sonnet 5.5 (consigliato)','anthropic'],['claude-haiku-5-5','Claude Haiku 5.5 (più economico)','anthropic'],['claude-opus-5-5','Claude Opus 5.5 (il più bravo)','anthropic'],
 ['gpt-6.2-sol','ChatGPT · GPT-6.2 Sol (consigliato)','openai'],['gpt-6.1-terra','ChatGPT · GPT-6.1 Terra (più economico)','openai'],['gpt-6.2-astra','ChatGPT · GPT-6.2 Astra (il più bravo)','openai'],
 ['g-flash','Gemini Flash (consigliato, c’è nel piano gratuito)','gemini'],['g-lite','Gemini Flash-Lite (più leggero)','gemini'],['g-pro','Gemini Pro (solo piano a pagamento)','gemini']];
const PROV={anthropic:'Claude',openai:'ChatGPT',gemini:'Gemini'};
const provOf=(key,forced)=>forced&&forced!=='auto'?forced:/^sk-ant-/.test(key||'')?'anthropic':/^sk-/.test(key||'')?'openai':'gemini';
function pick(c){const pr=c.server?'anthropic':provOf(c.key,c.prov);const m=MODELS.find(x=>x[0]===c.model&&x[2]===pr)||MODELS.find(x=>x[2]===pr);return{pr,model:m[0]}}
async function b64(blob){const url=URL.createObjectURL(blob);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
 const k=Math.min(1,1568/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85).split(',')[1]}finally{URL.revokeObjectURL(url)}}
const net=async(url,o)=>{try{return await fetch(url,o)}catch(e){throw{code:e?.name==='AbortError'?'cancelled':'offline'}}};
/* Gemini: elenco dei modelli che la chiave può usare, dal più adatto al meno adatto.
   Se uno non ha quota gratuita o l'ha finita per oggi passo al successivo; se Google chiede una pausa aspetto e riprovo. */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function gCands(c,kind){const now=Date.now();if(c.gcand?.[kind]&&now-(c.gts||0)<864e5)return c.gcand[kind];let L=[];
 try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=300',{headers:{'x-goog-api-key':c.key}});
  if(r.status===400||r.status===401||r.status===403){const t=await r.text().catch(()=>'');throw{code:'bad_key',message:gMsg(t)}}
  const j=await r.json();L=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')&&/gemini/.test(m.name)&&!/image|tts|audio|live|embed|vision|exp|robot|computer|learnlm|gemma|native/.test(m.name)).map(m=>m.name)}catch(e){if(e?.code)throw e}
 const ver=m=>n((m.match(/gemini-(\d+(?:\.\d+)?)/)||[])[1]),pre=m=>/preview|latest/.test(m)?1:0,isLite=m=>/lite/.test(m),isPro=m=>/-pro/.test(m);
 const rank=m=>kind==='g-pro'?(isPro(m)?0:isLite(m)?2:1):kind==='g-lite'?(isLite(m)?0:isPro(m)?2:1):(isPro(m)?2:isLite(m)?1:0);
 L.sort((a,b)=>rank(a)-rank(b)||pre(a)-pre(b)||ver(b)-ver(a));
 for(const a of ['models/gemini-flash-latest','models/gemini-flash-lite-latest'])if(!L.includes(a))L.push(a);
 setCfg({gcand:{...(c.gcand||{}),[kind]:L},gts:now});return L}
const gMsg=t=>{try{return JSON.parse(t).error?.message||t}catch{return t}};
const gBad=()=>{const c=cfg(),d=new Date().toISOString().slice(0,10);return Object.fromEntries(Object.entries(c.gbad||{}).filter(([,v])=>v==='zero'||v===d))};
const markBad=(m,why)=>setCfg({gbad:{...gBad(),[m]:why}});
async function gemini(c,kind,body,opts){const cands=await gCands(c,kind),bad=gBad();let tried=0,last='';
 for(const m of cands){if(bad[m])continue;tried++;
  for(let a=0;a<3;a++){const r=await net(`https://generativelanguage.googleapis.com/v1beta/${m}:generateContent`,{method:'POST',signal:opts.signal,headers:{'content-type':'application/json','x-goog-api-key':c.key},body:JSON.stringify(body)});
   if(r.ok){setCfg({glast:m});return{j:await r.json(),m}}
   const t=await r.text().catch(()=>''),msg=gMsg(t);last=msg;let det=[];try{det=JSON.parse(t).error?.details||[]}catch{}
   const quota=det.flatMap(d=>d.violations||[]).map(v=>(v.quotaId||'')+' '+(v.quotaMetric||'')).join(' ');
   if(r.status===429){
    if(/limit:\s*0\b/.test(msg)){markBad(m,'zero');break}
    if(/PerDay/i.test(quota)||/per day|daily/i.test(msg)){markBad(m,new Date().toISOString().slice(0,10));break}
    const sec=Math.min(60,Math.max(3,Math.ceil(parseFloat((det.find(d=>d.retryDelay)||{}).retryDelay)||15)));
    if(a<2){toast(`Gemini chiede una pausa: riprovo tra ${sec} secondi…`);await wait(sec*1000+400);continue}
    break}
   if(r.status===404||(r.status===400&&/not found|not supported|is not available/i.test(msg))){markBad(m,'zero');break}
   if(r.status===503||r.status===500){if(a<2){await wait(2500*(a+1));continue}break}
   throw{code:r.status===400&&/api.?key|API_KEY/i.test(msg)||r.status===401||r.status===403?'bad_key':r.status===400&&/image/i.test(msg)?'image_rejected':'api',message:msg.slice(0,300)}}
 }
 throw{code:tried?'quota':'quota',message:last.slice(0,300)}}
async function call(input,opts={}){const c=cfg();if(!window.FXP.allow('ai'))throw{code:'ai_off'};if(!c.key&&!c.server)throw{code:'na'};
 if(opts.images?.length&&!window.FXP.allow('foto'))throw{code:'priv_foto'};
 const msgs=typeof input==='string'?[{role:'user',content:input}]:input.map(m=>({role:m.role,content:String(m.content)}));
 if(opts.images?.length){const last=msgs[msgs.length-1],parts=[];for(const im of opts.images.slice(0,4))parts.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:await b64(im)}});parts.push({type:'text',text:last.content});last.content=parts}
 const {pr,model}=pick(c),sys=opts.system||'Rispondi sempre in italiano.',max=opts.max||4096,done=(text,trunc)=>{opts.onText?.({text,delta:text});return{text,truncated:!!trunc}};
 {const last=msgs[msgs.length-1],tx=typeof last.content==='string'?last.content:(last.content.find(x=>x.type==='text')?.text||'');await window.FXP.confirmSend?.(c.server?'Server NAS':PROV[pr],(msgs.length>1?`[più ${msgs.length-1} messaggi precedenti della conversazione]\n\n`:'')+tx,opts.images?.length||0)}
 const fail=async r=>{const t=await r.text().catch(()=>'');return{code:r.status===401||r.status===403||/API_KEY_INVALID|insufficient_quota|billing/i.test(t)?'bad_key':r.status===429||r.status===529||r.status===503?'rate_limited':r.status===400&&/image/i.test(t)?'image_rejected':'api',message:t.slice(0,200)}};
 if(pr==='gemini'){logSend('Gemini',(cfg().glast||'').replace('models/','')||'Flash',msgs,opts.images?.length||0);
  const contents=msgs.map(m=>({role:m.role==='assistant'?'model':'user',parts:typeof m.content==='string'?[{text:m.content}]:m.content.map(x=>x.type==='text'?{text:x.text}:{inline_data:{mime_type:'image/jpeg',data:x.source.data}})}));
  const {j,m:used}=await gemini(c,model,{systemInstruction:{parts:[{text:sys}]},contents,generationConfig:{maxOutputTokens:Math.max(max,8192),...(opts.json?{responseMimeType:'application/json'}:{})}},opts);const cd=j.candidates?.[0];if(!cd)throw{code:'refused'};
  return done((cd.content?.parts||[]).map(x=>x.text||'').join(''),cd.finishReason==='MAX_TOKENS')}
 if(pr==='openai'){logSend('ChatGPT',model,msgs,opts.images?.length||0);
  const om=msgs.map(m=>({role:m.role,content:typeof m.content==='string'?m.content:m.content.map(x=>x.type==='text'?{type:'text',text:x.text}:{type:'image_url',image_url:{url:'data:image/jpeg;base64,'+x.source.data}})}));
  const r=await net('https://api.openai.com/v1/chat/completions',{method:'POST',signal:opts.signal,headers:{'content-type':'application/json',authorization:'Bearer '+c.key},body:JSON.stringify({model,max_completion_tokens:max,messages:[{role:'developer',content:sys},...om],...(opts.json?{response_format:{type:'json_object'}}:{})})});
  if(!r.ok)throw await fail(r);const j=await r.json();return done(j.choices?.[0]?.message?.content||'',j.choices?.[0]?.finish_reason==='length')}
 logSend(c.server?'Server NAS':'Claude',model,msgs,opts.images?.length||0);
 const h={'content-type':'application/json','anthropic-version':'2023-06-01'};if(!c.server){h['x-api-key']=c.key;h['anthropic-dangerous-direct-browser-access']='true'}
 const r=await net((c.server?c.server.replace(/\/+$/,''):'https://api.anthropic.com')+'/v1/messages',{method:'POST',headers:h,signal:opts.signal,body:JSON.stringify({model,max_tokens:max,system:sys,messages:msgs})});
 if(!r.ok)throw await fail(r);const j=await r.json();return done((j.content||[]).filter(b=>b.type==='text').map(b=>b.text).join(''),j.stop_reason==='max_tokens')}
async function json(prompt,opts={}){const r=await call(prompt+'\n\nRispondi SOLO con JSON valido, senza testo prima o dopo e senza blocchi di codice.',{...opts,json:true});
 const t=r.text,a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw{code:'invalid_json'};try{return JSON.parse(t.slice(a,b+1))}catch{throw{code:'invalid_json'}}}
call.json=json;
window.FXAI={ready:()=>{const c=cfg();return!!(c.key||c.server)&&window.FXP.allow('ai')},sample:call};

/* ---------- profilo: AI e privacy ---------- */
const swi=(on,act,k)=>`<button class="chip ${on?'on':''}" data-act="${act}" data-k="${k}" aria-pressed="${on}" style="min-width:64px">${on?'Sì':'No'}</button>`;
function provNote(pr){return pr==='gemini'?'<b>Gemini gratuito:</b> Google può usare richieste e risposte per migliorare i suoi prodotti. Con il piano a pagamento no. Per questo con Gemini la salute parte spenta.'
 :pr==='openai'?'<b>ChatGPT via API:</b> per impostazione predefinita OpenAI non usa i dati dell’API per addestrare i modelli.'
 :'<b>Claude via API:</b> per impostazione predefinita Anthropic non usa i dati dell’API per addestrare i modelli.'}
const prevProf=FX.profiloExtra;
FX.profiloExtra=()=>{const c=cfg(),v=pget(),pr=pick(c).pr,on=window.FXP.allow('ai'),L=logs();return`<div class="ghead">Intelligenza artificiale</div><div class="list">
 <div class="field inl"><span>Usa l’AI</span>${swi(on,'fxPv','ai')}</div>
 <label class="field"><span>Chiave API di Claude, ChatGPT o Gemini (resta solo su questo telefono)</span><input type="password" id="fxKey" autocomplete="off" placeholder="incolla qui la chiave" value="${esc(c.key||'')}"></label>
 <label class="field"><span>Oppure indirizzo del server Forma sul NAS (facoltativo)</span><input type="text" id="fxSrv" autocomplete="off" placeholder="https://nas.tuarete.ts.net" value="${esc(c.server||'')}"></label>
 <label class="field inl"><span>Servizio</span><select id="fxProv">${[['auto','Riconosci dalla chiave'],['gemini','Gemini (Google)'],['openai','ChatGPT (OpenAI)'],['anthropic','Claude (Anthropic)']].map(([v,l])=>`<option value="${v}" ${(c.prov||'auto')===v?'selected':''}>${l}</option>`).join('')}</select></label>
 <label class="field inl"><span>Modello</span><select id="fxMod">${MODELS.filter(m=>!c.key&&!c.server||m[2]===pr).map(([vv,l])=>`<option value="${vv}" ${pick(c).model===vv?'selected':''}>${l}</option>`).join('')}</select></label>
 <div class="field"><button class="btn tint sm" data-act="fxAiSave">${ic('check',16)} Salva e prova</button> <span class="tiny muted" id="fxAiSt">${window.FXAI.ready()?'Configurata: '+PROV[pr]:on?'Non configurata: piatti, voglie, coach e foto restano spenti':'AI spenta'}</span></div></div>
 <div class="gfoot">Riconosco da solo la chiave: Claude (platform.claude.com), ChatGPT (platform.openai.com) o Gemini (aistudio.google.com, c’è un piano gratuito). Non finisce nel backup né su GitHub.</div>
 <div class="ghead">Privacy: cosa può leggere l’AI</div>
 ${c.key||c.server?`<div class="note blue small" style="margin:0 0 10px">${provNote(pr)}</div>`:''}
 <div class="list">${PRIV.map(([k,l,d,icn,col])=>`<div class="field inl"><span style="display:flex;gap:10px;align-items:center">${FX.tile(icn,col)}<span>${l}<span class="tiny muted" style="display:block">${d}</span></span></span>${swi(v[k]!==false,'fxPv',k)}</div>`).join('')}
 <div class="field inl"><span>Registro degli invii<span class="tiny muted" style="display:block">gli ultimi 15, solo su questo telefono</span></span>${swi(v.log!==false,'fxPv','log')}</div>
 <div class="field"><button class="btn plain sm" data-act="fxLog">${ic('list',16)} Vedi cosa ho inviato${L.length?` (${L.length})`:''}</button></div></div>
 <div class="gfoot">Il tuo nome non viene mai inviato. Quello che spegni qui non arriva all’AI, e le funzioni si adattano: per esempio, con le foto spente l’analisi del pasto funziona solo a parole. Scansioni, punteggi e alternative non usano l’AI.</div>`+prevProf()};
A.fxPv=b=>{const k=b.dataset.k,cur=k==='ai'?window.FXP.allow('ai'):k==='log'?pget().log!==false:pget()[k]!==false;pset({[k]:!cur});if(k==='log'&&cur)try{localStorage.removeItem(LOGK)}catch{}
 const y=$('#shB').scrollTop;A.profilo();$('#shB').scrollTop=y;toast(k==='ai'?(cur?'AI spenta':'AI accesa'):`${(PRIV.find(x=>x[0]===k)||[,'Registro'])[1]}: ${cur?'non viene più inviato':'può essere inviato'}`)};
A.fxAiSave=async b=>{const key=$('#fxKey').value.replace(/\s+/g,''),prevPr=pick(cfg()).pr;setCfg({key,prov:$('#fxProv').value,server:$('#fxSrv').value.trim(),model:$('#fxMod').value,gcand:{},gts:0,gbad:{}});const pm=pick(cfg());
 if(pm.pr==='gemini'&&prevPr!=='gemini'&&pget().salute===undefined)pset({salute:false});
 const s=$('#fxAiSt');if(!window.FXAI.ready()){if(s)s.textContent=window.FXP.allow('ai')?'Non configurata':'AI spenta';return}
 F.busy(b,true,'Provo…');try{await call('Rispondi solo: ok',{max:20});if(s)s.textContent=`Funziona ✓ (${PROV[pm.pr]}${pm.pr==='gemini'&&cfg().glast?' · '+cfg().glast.replace('models/',''):''})`;toast(`AI collegata: ${PROV[pm.pr]}`);const y=$('#shB').scrollTop;A.profilo();$('#shB').scrollTop=y}catch(e){if(s)s.textContent=F.aiErr(e);toast(F.aiErr(e))}F.busy(b,false)};
A.fxLog=()=>{const L=logs();sheet('Cosa ho inviato all’AI',L.length?`<p class="small muted" style="margin-top:0">Gli ultimi invii, con il testo esatto della richiesta. Restano solo su questo telefono.</p>${L.map((x,i)=>`<details class="card" style="margin-top:10px"><summary style="margin:0">${esc(new Date(x.t).toLocaleString('it-IT',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))} · ${esc(x.prov)} · ${fmtK(x.chars)} caratteri${x.imgs?` · ${x.imgs} foto`:''}</summary><p class="tiny" style="max-height:260px;overflow:auto">${esc(x.txt)}</p></details>`).join('')}<div class="btns"><button class="btn red" data-act="fxLogDel">${ic('trash',18)} Cancella il registro</button></div>`:`<div class="empty">Ancora nessun invio.</div>`)};
const fmtK=v=>Number(v).toLocaleString('it-IT');
A.fxLogDel=()=>{try{localStorage.removeItem(LOGK)}catch{}closeSheet();toast('Registro cancellato')};

/* ---------- alternative migliori senza AI: storico + Open Food Facts ---------- */
async function offSearch(tag,code){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),10000);
 try{const u=`https://world.openfoodfacts.org/api/v2/search?categories_tags=${encodeURIComponent(tag)}&countries_tags=en:italy&nutrition_grades_tags=a|b|c&sort_by=unique_scans_n&page_size=40&fields=code,${FX.OFFF}`;
  const r=await fetch(u,{signal:ctl.signal});if(!r.ok)return[];const j=await r.json();return(j.products||[]).filter(x=>x.code&&x.code!==code)}catch{return[]}finally{clearTimeout(t)}}
A.fxBetter=async b=>{const p=FX.getP(b.dataset.id);if(!p)return;const box=$('#fxBetter');if(!box)return;const me=FX.score(p).perTe;
 box.innerHTML=`<div class="ghead">Alternative migliori</div><div class="card empty"><span class="spin"></span><p>Confronto con i prodotti simili…</p></div>`;box.scrollIntoView({behavior:'smooth',block:'start'});
 /* 1. dal tuo storico, stessa categoria */
 const loc=S.prodotti.list.filter(x=>x.id!==p.id&&(x.cat===p.cat||(x.catTags||[]).some(t=>(p.catTags||[]).slice(-2).includes(t)))).map(x=>({x,v:FX.score(x).perTe})).filter(o=>o.v>=me+8).sort((a,c)=>c.v-a.v).slice(0,3);
 /* 2. da Open Food Facts: dalla categoria più precisa a quella più ampia */
 let web=[];const tags=[...(p.catTags||[])].reverse();
 for(const tg of tags.slice(0,3)){const res=await offSearch(tg,p.ean);
  const cand=res.map(r=>{try{const q=FX.fromOFF(r.code,r);return q.per100?q:null}catch{return null}}).filter(Boolean).filter(q=>!S.prodotti.list.some(x=>x.ean===q.ean));
  web=cand.map(q=>({q,v:FX.score(q).perTe,s:FX.score(q)})).filter(o=>o.v>=me+8&&!o.s.viol.length).sort((a,c)=>(c.v-a.v)||(c.q.pop-a.q.pop)).slice(0,5);if(web.length>=3)break}
 FX._alt=web.map(o=>o.q);
 const why=(q)=>{const a=p.per100,c2=q.per100,d=[];if(c2.zuccheri<a.zuccheri-2)d.push(`−${r(a.zuccheri-c2.zuccheri)} g zuccheri`);if(c2.sale<a.sale-.2)d.push(`−${r(a.sale-c2.sale)} g sale`);if(c2.saturi<a.saturi-1)d.push(`−${r(a.saturi-c2.saturi)} g saturi`);if(c2.proteine>a.proteine+2)d.push(`+${r(c2.proteine-a.proteine)} g proteine`);if(c2.kcal<a.kcal-20)d.push(`−${Math.round(a.kcal-c2.kcal)} kcal`);if(q.add.length<p.add.length)d.push('meno additivi');return d.slice(0,3).join(' · ')||'punteggio più alto'};
 const r=v=>(Math.round(v*10)/10).toLocaleString('it-IT');
 box.innerHTML=`<div class="ghead">Alternative migliori</div>
 ${loc.length?`<div class="list">${loc.map(o=>FX.prow(o.x)).join('')}</div><div class="gfoot">Già nel tuo storico.</div>`:''}
 ${web.length?`<div class="list" style="margin-top:10px">${web.map((o,i)=>{const g=FX.grade(o.v);return`<button class="row prow" data-act="fxAltOpen" data-i="${i}">${o.q.img?`<img src="${esc(o.q.img)}" alt="" style="width:44px;height:44px;object-fit:contain;border-radius:10px;background:#fff;flex:none">`:`<span style="width:44px;height:44px;border-radius:10px;background:var(--fill2);flex:none;display:grid;place-items:center;color:var(--ink3)">${ic('image',20)}</span>`}<span class="sc" style="background:${g[1]}">${o.v}</span><div class="main"><div>${esc(o.q.nome)}</div><div class="tiny muted">${esc(o.q.marca||o.q.cat)} · ${esc(why(o.q))}</div></div>${ic('chev',16)}</button>`}).join('')}</div>
  <div class="gfoot">Da Open Food Facts: prodotti venduti in Italia della stessa categoria, punteggio calcolato sul tuo profilo e sui tuoi paletti. Nessuna AI.</div>`:''}
 ${!loc.length&&!web.length?`<div class="card small muted">${me>=75?'È già tra i migliori della sua categoria.':'Non ho trovato alternative migliori con dati completi. Riprova quando sei online, o scansiona altri prodotti simili.'}</div>`:''}
 ${window.FXAI.ready()?`<div class="btns"><button class="btn plain sm" data-act="fxBetterAI" data-id="${esc(p.id)}">${ic('spark',16)} Chiedi anche un consiglio all’AI</button></div><div id="fxBetterAI"></div>`:''}`};
A.fxAltOpen=b=>{const q=FX._alt?.[+b.dataset.i];if(!q)return;FX.addProd(q);FX.openProd(q.id)};
A.fxBetterAI=async b=>{const p=FX.getP(b.dataset.id),out=$('#fxBetterAI');if(!p||!out)return;F.busy(b,true,'Chiedo…');
 try{const r=await call.json(`Sei un nutrizionista italiano, concreto. Prodotto: "${p.nome}"${p.marca?' di '+p.marca:''} (${p.cat}; per 100 ${p.liquido?'ml':'g'}: ${Math.round(p.per100.kcal)} kcal, zuccheri ${p.per100.zuccheri} g, saturi ${p.per100.saturi} g, sale ${p.per100.sale} g, proteine ${p.per100.proteine} g). Obiettivo: dimagrire mantenendo i muscoli.\n${FX.ctx()}\nSuggerisci 3 tipi di alternative più sane, facili da trovare nei supermercati italiani, e cosa guardare in etichetta. Nomina una marca solo se sei sicuro che esista. JSON: {"alternative":[{"nome":"…","perche":"…","cerca":"…"}]}`);
  const A2=(Array.isArray(r?.alternative)?r.alternative:[]).slice(0,3);out.innerHTML=`<div class="card" style="margin-top:10px;padding:4px 16px">${A2.map(a=>`<div class="nv"><span class="main"><b>${esc(a.nome)}</b><div class="small muted">${esc(a.perche||'')}</div>${a.cerca?`<div class="tiny" style="color:var(--blue);margin-top:2px">In etichetta: ${esc(a.cerca)}</div>`:''}</span></div>`).join('')}</div>`;b.remove()}
 catch(e){F.busy(b,false);toast(F.aiErr(e))}};

/* ---------- lettore EAN-13 / EAN-8 / UPC-A (scanline) ---------- */
const LW=[[3,2,1,1],[2,2,2,1],[2,1,2,2],[1,4,1,1],[1,1,3,2],[1,2,3,1],[1,1,1,4],[1,3,1,2],[1,2,1,3],[3,1,1,2]];
const PAR=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
/* distanze tra bordi (immuni all'inchiostro che sbava) + larghezze per i casi ambigui 1/7 e 2/8 */
function dig(r,g){const s=r[0]+r[1]+r[2]+r[3];if(!s)return null;const v=r.map(x=>x*7/s),E1=v[0]+v[1],E2=v[1]+v[2];let best=null,be=9;
 for(let d=0;d<10;d++)for(const p of g?['L','G']:['L']){const w=p==='L'?LW[d]:[LW[d][3],LW[d][2],LW[d][1],LW[d][0]];
  const ee=Math.abs(E1-w[0]-w[1])+Math.abs(E2-w[1]-w[2]);if(ee>.9)continue;
  const e=ee+.25*(Math.abs(v[0]-w[0])+Math.abs(v[1]-w[1])+Math.abs(v[2]-w[2])+Math.abs(v[3]-w[3]));if(e<be){be=e;best=[d,p]}}
 return best}
function guard(seg,m,from,count){for(let k=from;k<from+count;k++)if(Math.abs(seg[k]/m-1)>.8)return false;return true}
function ean13(R,i){if(i+59>R.length)return'';const seg=R.slice(i,i+59),m=seg.reduce((a,b)=>a+b,0)/95;
 if(!guard(seg,m,0,3)||!guard(seg,m,27,5)||!guard(seg,m,56,3))return'';let par='',ds=[];
 for(let k=0;k<6;k++){const r=dig(seg.slice(3+k*4,7+k*4),true);if(!r)return'';ds.push(r[0]);par+=r[1]}
 const f=PAR.indexOf(par);if(f<0)return'';
 for(let k=0;k<6;k++){const r=dig(seg.slice(32+k*4,36+k*4),false);if(!r)return'';ds.push(r[0])}
 return FX.validEan(f+ds.join(''))}
function ean8(R,i){if(i+43>R.length)return'';const seg=R.slice(i,i+43),m=seg.reduce((a,b)=>a+b,0)/67;
 if(!guard(seg,m,0,3)||!guard(seg,m,19,5)||!guard(seg,m,40,3))return'';const ds=[];
 for(let k=0;k<4;k++){const r=dig(seg.slice(3+k*4,7+k*4),false);if(!r)return'';ds.push(r[0])}
 for(let k=0;k<4;k++){const r=dig(seg.slice(24+k*4,28+k*4),false);if(!r)return'';ds.push(r[0])}
 return FX.validEan(ds.join(''))}
function rowRuns(row){const N=row.length,sm=new Float32Array(N);
 for(let i=0;i<N;i++)sm[i]=(row[i>0?i-1:0]+2*row[i]+row[i<N-1?i+1:N-1])/4;
 let mn=255,mx=0;for(let i=0;i<N;i++){const v=sm[i];if(v<mn)mn=v;if(v>mx)mx=v}const rng=mx-mn;if(rng<35)return null;
 /* picchi chiari e scuri alternati (con isteresi): regge anche gli spazi sottili sfocati */
 const amp=rng*.12,ex=[];let dir=1,ei=0,ev=sm[0];
 for(let i=1;i<N;i++){const v=sm[i];
  if(dir===1){if(v>ev){ev=v;ei=i}else if(ev-v>amp){ex.push([ei,ev,0]);dir=-1;ev=v;ei=i}}
  else{if(v<ev){ev=v;ei=i}else if(v-ev>amp){ex.push([ei,ev,1]);dir=1;ev=v;ei=i}}}
 ex.push([ei,ev,dir===1?0:1]);if(ex.length<20)return null;
 /* bordo = punto a metà tra un picco e il successivo, interpolato al sotto-pixel */
 const edges=[];for(let k=0;k<ex.length-1;k++){const a=ex[k],b=ex[k+1],lv=(a[1]+b[1])/2;let pos=(a[0]+b[0])/2;
  for(let x=a[0];x<b[0];x++){const u=sm[x]-lv,w=sm[x+1]-lv;if(u===0||u*w<0){pos=x+(u===w?0:u/(u-w));break}}edges.push(pos)}
 const runs=[],col=[];let last=0;for(let k=0;k<edges.length;k++){runs.push(edges[k]-last);col.push(ex[k][2]);last=edges[k]}
 runs.push(N-last);col.push(ex[ex.length-1][2]);return{runs,col}}
function scanRow(row){const rr=rowRuns(row);if(!rr)return'';
 for(const rev of [false,true]){const R=rev?[...rr.runs].reverse():rr.runs,Cc=rev?[...rr.col].reverse():rr.col;
  for(let i=0;i<R.length;i++){if(!Cc[i])continue;if(i>0&&R[i-1]<R[i]*3)continue; /* serve una zona bianca prima */
   const c=ean13(R,i)||ean8(R,i);if(c)return c}}
 return''}
function scanImage(data,w,h,rows=13){const found={};
 for(let k=0;k<rows;k++){const y=Math.round(h*(.2+.6*k/(rows-1))),row=new Uint8ClampedArray(w),o=y*w*4;
  for(let x=0;x<w;x++){const p=o+x*4;row[x]=(data[p]*77+data[p+1]*150+data[p+2]*29)>>8}
  const c=scanRow(row);if(c){found[c]=(found[c]||0)+1;if(found[c]>=2)return c}}
 const ks=Object.keys(found);return ks.length===1?'~'+ks[0]:''}
FX.scanImage=scanImage;FX._dec={rowRuns,ean13,ean8,dig,guard};

/* ---------- mirino dal vivo ---------- */
let CAM=null;
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=1250;g.gain.value=.08;o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.09);setTimeout(()=>a.close(),300)}catch{}try{navigator.vibrate?.(60)}catch{}}
function stopCam(){if(!CAM)return;CAM.stop=true;CAM.stream?.getTracks().forEach(t=>t.stop());CAM.el.remove();document.body.classList.remove('lock');CAM=null}
async function openCam(){if(CAM)return;
 if(!navigator.mediaDevices?.getUserMedia){toast('Questo browser non dà accesso alla fotocamera: uso una foto');return A.fxScanGal()}
 const el=document.createElement('div');el.className='cam';el.setAttribute('role','dialog');el.setAttribute('aria-label','Scansione codice a barre');
 el.innerHTML=`<video playsinline muted autoplay></video><div class="mask"><div class="win"><div class="line"></div></div></div>
 <div class="top"><button class="cbtn" data-cam="close">${ic('x',18)} Chiudi</button><button class="cbtn" data-cam="torch" hidden>${ic('bolt',18)} Luce</button></div>
 <div class="bot"><div class="hint">Inquadra il codice a barre</div><div class="sub2">Tienilo dentro il riquadro, in orizzontale</div>
 <div class="row2"><button class="cbtn" data-cam="type">${ic('pen',18)} Scrivi il codice</button><button class="cbtn" data-cam="photo">${ic('image',18)} Da foto</button></div></div>`;
 document.body.append(el);document.body.classList.add('lock');
 CAM={el,stop:false,hits:{},n:0};const video=el.querySelector('video');
 el.addEventListener('click',e=>{const b=e.target.closest('[data-cam]');if(!b)return;const k=b.dataset.cam;
  if(k==='close')stopCam();
  else if(k==='photo'){stopCam();A.fxScanGal()}
  else if(k==='type'){stopCam();typeCode()}
  else if(k==='torch'){const tr=CAM?.stream?.getVideoTracks()[0];if(!tr)return;CAM.torch=!CAM.torch;tr.applyConstraints({advanced:[{torch:CAM.torch}]}).catch(()=>{});b.classList.toggle('on',CAM.torch)}});
 try{CAM.stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}})}
 catch(e){el.querySelector('.mask').remove();el.querySelector('.bot .hint').textContent='';el.insertAdjacentHTML('afterbegin',`<div class="err">${e?.name==='NotAllowedError'?'Serve il permesso per la fotocamera. Su iPhone: Impostazioni → Safari → Fotocamera → Consenti, poi riprova.':'Non riesco ad aprire la fotocamera. Puoi scrivere il codice o usare una foto.'}</div>`);return}
 if(!CAM)return;video.srcObject=CAM.stream;try{await video.play()}catch{}
 const tr=CAM.stream.getVideoTracks()[0];try{if(tr.getCapabilities?.().torch)el.querySelector('[data-cam=torch]').hidden=false}catch{}
 let bd=null;try{if('BarcodeDetector' in window){const f=await window.BarcodeDetector.getSupportedFormats();if(f.includes('ean_13'))bd=new window.BarcodeDetector({formats:['ean_13','ean_8','upc_a']})}}catch{}
 const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
 const done=code=>{if(!CAM||CAM.stop)return;CAM.stop=true;beep();el.insertAdjacentHTML('beforeend',`<div class="found">${ic('check',20)} ${esc(code)}</div>`);setTimeout(()=>{stopCam();FX.scanCode(code)},350)};
 const loop=async()=>{if(!CAM||CAM.stop)return;
  if(video.readyState>=2&&video.videoWidth){const vw=video.videoWidth,vh=video.videoHeight;
   if(bd){try{const r=await bd.detect(video);const c=r.map(x=>FX.validEan(x.rawValue)).find(Boolean);if(c)return done(c)}catch{}}
   /* ritaglio della fascia centrale, come il riquadro a schermo */
   const sw=Math.round(vw*.92),sh=Math.round(vh*.42),sx=Math.round((vw-sw)/2),sy=Math.round((vh-sh)/2),W=Math.min(1500,sw),H=Math.round(sh*W/sw);
   cv.width=W;cv.height=H;cx.drawImage(video,sx,sy,sw,sh,0,0,W,H);
   const r=scanImage(cx.getImageData(0,0,W,H).data,W,H);
   if(r){/* conferma su più fotogrammi: evita letture sbagliate */const c=r.replace('~','');CAM.hits[c]=(CAM.hits[c]||0)+(r[0]==='~'?1:2);if(CAM.hits[c]>=3)return done(c)}}
  setTimeout(loop,90)};
 loop()}
function typeCode(){sheet('Scrivi il codice',`<p class="small muted" style="margin-top:0">Sono le cifre sotto il codice a barre (8 o 13).</p><input type="text" id="fxCode" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="8001234567890"><div class="btns"><button class="btn wide" data-act="fxCodeGo">${ic('search',18)} Cerca</button></div>`);setTimeout(()=>$('#fxCode')?.focus(),200)}
A.fxCodeGo=()=>{const v=($('#fxCode')?.value||'').replace(/\D/g,'');if(!FX.validEan(v))return toast('Codice non valido: controlla le cifre');FX.scanCode(v)};
A.fxScan=()=>openCam();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&CAM)stopCam();if(e.key==='Enter'&&e.target.id==='fxCode')A.fxCodeGo()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&CAM)stopCam()});

/* ---------- calendario: file .ics ---------- */
const pad=x=>String(x).padStart(2,'0');
function icsDT(d,hm,add=0){const[h,m]=String(hm||'00:00').split(':').map(Number),t=new Date(d+'T00:00');t.setMinutes(h*60+m+add);return`${t.getFullYear()}${pad(t.getMonth()+1)}${pad(t.getDate())}T${pad(t.getHours())}${pad(t.getMinutes())}00`}
const icsEsc=s=>String(s||'').replace(/[\\;,]/g,m=>'\\'+m).replace(/\n/g,'\\n');
A.calCopy=()=>{const ev=F.agendaEvents(today(),14);if(!ev.length)return toast('Niente da aggiungere: imposta palestra e meal prep nel profilo');
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Forma//IT','CALSCALE:GREGORIAN'];
 ev.forEach((e,i)=>L.push('BEGIN:VEVENT',`UID:forma-${e.d}-${i}-${(e.titolo||'').length}@forma`,`DTSTAMP:${icsDT(today(),'00:00')}`,`DTSTART:${icsDT(e.d,e.ora)}`,`DTEND:${icsDT(e.d,e.ora,n(e.dur)||30)}`,`SUMMARY:${icsEsc(e.titolo)}`,`DESCRIPTION:${icsEsc(e.dett||'')}`,'BEGIN:VALARM','TRIGGER:-PT30M','ACTION:DISPLAY','DESCRIPTION:Promemoria','END:VALARM','END:VEVENT'));
 L.push('END:VCALENDAR');const blob=new Blob([L.join('\r\n')],{type:'text/calendar'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`forma-${today()}.ics`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 toast(`${ev.length} eventi pronti: aprili per aggiungerli al Calendario`)};
})();
