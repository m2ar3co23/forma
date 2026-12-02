/* Forma · privacy (blocco Face ID, backup cifrato, conferma invii AI, cancella tutto) e import da PDF sul telefono. */
(()=>{
'use strict';
const F=window.FORMA,FX=window.FX;if(!F||!FX)return;
const {S,DEF,KEYS,A,UI,DIARIO,$,esc,n,today,uid,ic,merge,save,sheet,closeSheet,toast}=F;
const tile=FX.tile,C=FX.C;
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
const b64=u8=>btoa(String.fromCharCode(...new Uint8Array(u8)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const rand=k=>crypto.getRandomValues(new Uint8Array(k));
async function sha(s){return b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))}

/* ---------- stile ---------- */
const st=document.createElement('style');st.textContent=`
.flock{position:fixed;inset:0;z-index:200;display:grid;place-items:center;background:light-dark(#f2f2f7f2,#000000f2);-webkit-backdrop-filter:blur(30px);backdrop-filter:blur(30px);padding:24px}
.flock .box{display:grid;justify-items:center;gap:14px;text-align:center;max-width:320px;width:100%}
.flock img{width:84px;height:84px;border-radius:20px;box-shadow:0 8px 24px #0003}
.flock h2{margin:0;font-size:24px}
input[type=password]{width:100%;border:0;background:var(--fill2);border-radius:10px;padding:10px 12px;font-size:16px;outline:none}
.flock input{text-align:center;letter-spacing:8px;font-size:22px;padding:12px;border-radius:12px;background:var(--card)}
.cfm{position:fixed;inset:0;z-index:150;background:#0007;display:flex;align-items:flex-end;justify-content:center}
.cfm .in{background:var(--bg);width:100%;max-width:640px;max-height:86vh;border-radius:16px 16px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px}
.cfm pre{flex:1;overflow:auto;background:var(--card);border-radius:12px;padding:12px;font:13px/1.45 ui-monospace,Menlo,monospace;white-space:pre-wrap;margin:0;min-height:120px}
@media(min-width:700px){.cfm{align-items:center}.cfm .in{border-radius:16px}}`;
document.head.append(st);

/* ---------- blocco con Face ID / Touch ID (oppure PIN) ---------- */
const LK='forma.lock';let hiddenAt=0;
async function bioAvail(){try{return!!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch{return false}}
function showLock(){if(!LS(LK)||$('.flock'))return;const c=LS(LK);const el=document.createElement('div');el.className='flock';el.setAttribute('role','dialog');el.setAttribute('aria-label','Forma è bloccata');
 el.innerHTML=`<div class="box"><img src="icon-180.png" alt=""><h2>Forma è bloccata</h2><p class="small muted" style="margin:0">I tuoi dati restano su questo telefono.</p>
 ${c.bio?`<button class="btn wide" data-lk="bio">${ic('user',18)} Sblocca con Face ID</button>`:''}
 ${c.pin?`<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" id="lkPin" placeholder="PIN" autocomplete="off" aria-label="PIN"><button class="btn ${c.bio?'tint':''} wide" data-lk="pin">Sblocca con il PIN</button>`:''}</div>`;
 document.body.append(el);document.body.classList.add('lock-on');
 el.addEventListener('click',async e=>{const b=e.target.closest('[data-lk]');if(!b)return;
  if(b.dataset.lk==='bio'){try{await navigator.credentials.get({publicKey:{challenge:rand(32),allowCredentials:[{type:'public-key',id:unb64(c.bio)}],userVerification:'required',timeout:60000}});unlock(el)}catch{toast('Sblocco non riuscito')}}
  else{const v=$('#lkPin').value;if(v&&await sha(c.salt+v)===c.pin)unlock(el);else{toast('PIN sbagliato');$('#lkPin').value=''}}});
 el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='lkPin')el.querySelector('[data-lk=pin]').click()});
 if(c.bio)setTimeout(()=>el.querySelector('[data-lk=bio]')?.focus(),50)}
function unlock(el){el.remove();document.body.classList.remove('lock-on')}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else if(LS(LK)&&hiddenAt&&Date.now()-hiddenAt>(LS(LK).dopo??3)*60000)showLock()});
showLock();
A.pvLock=async()=>{const c=LS(LK);if(c){sheet('Blocco di Forma',`<p class="small muted" style="margin-top:0">Per togliere il blocco conferma il PIN.</p><input type="password" inputmode="numeric" id="lkOff" placeholder="PIN" maxlength="8"><div class="btns"><button class="btn red wide" data-act="pvLockOff">Togli il blocco</button></div>`);return}
 const bio=await bioAvail();sheet('Blocca Forma',`<p class="small muted" style="margin-top:0">Quando apri Forma o ci torni dopo qualche minuto, ti chiede ${bio?'Face ID (o Touch ID)':'un PIN'}. Il PIN serve anche come riserva se Face ID non va.</p>
 <div class="list"><label class="field"><span>Scegli un PIN di 4-8 cifre</span><input type="password" inputmode="numeric" id="lkNew" maxlength="8" placeholder="••••"></label>
 <label class="field inl"><span>Richiedi dopo</span><select id="lkDopo"><option value="0">subito</option><option value="1">1 minuto</option><option value="3" selected>3 minuti</option><option value="10">10 minuti</option></select></label></div>
 <div class="btns"><button class="btn wide" data-act="pvLockOn">${bio?'Attiva con Face ID':'Attiva con il PIN'}</button></div>
 <p class="tiny muted" style="margin:10px 4px 0">Protegge Forma da chi prende in mano il telefono già sbloccato. Non è una cifratura dei dati: per quella c’è il backup cifrato.</p>`)};
A.pvLockOn=async()=>{const pin=$('#lkNew').value.trim();if(!/^\d{4,8}$/.test(pin))return toast('Il PIN deve avere da 4 a 8 cifre');const salt=b64(rand(16)),c={pin:await sha(salt+pin),salt,dopo:n($('#lkDopo').value)};
 if(await bioAvail()){try{const cr=await navigator.credentials.create({publicKey:{challenge:rand(32),rp:{name:'Forma'},user:{id:rand(16),name:'forma',displayName:'Forma'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000,attestation:'none'}});c.bio=b64(cr.rawId)}catch{toast('Face ID non attivato: uso solo il PIN')}}
 LS(LK,c);closeSheet();toast(c.bio?'Blocco attivo con Face ID':'Blocco attivo con il PIN')};
A.pvLockOff=async()=>{const c=LS(LK),v=$('#lkOff').value;if(c&&await sha(c.salt+v)===c.pin){LS(LK,null);closeSheet();toast('Blocco tolto')}else toast('PIN sbagliato')};

/* ---------- conferma prima di ogni invio all'AI ---------- */
window.FXP=window.FXP||{allow:()=>true};
window.FXP.confirmSend=(prov,txt,imgs)=>new Promise((res,rej)=>{if(window.FXP.allow('confirm')===false||!(LS('forma.privacy')||{}).confirm)return res();
 const el=document.createElement('div');el.className='cfm';el.innerHTML=`<div class="in" role="dialog" aria-label="Conferma invio"><div class="sum"><h3>Invio a ${esc(prov)}</h3><span class="badge">${txt.length.toLocaleString('it-IT')} caratteri${imgs?` · ${imgs} foto`:''}</span></div><p class="small muted" style="margin:0">Questo è il testo esatto che sta per uscire dal telefono.</p><pre>${esc(txt)}</pre><div class="btns" style="margin:0"><button class="btn gray" data-c="no" style="flex:1">Annulla</button><button class="btn" data-c="si" style="flex:1">Invia</button></div></div>`;
 document.body.append(el);el.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b&&e.target!==el)return;el.remove();if(b?.dataset.c==='si')res();else rej({code:'cancelled'})})});

/* ---------- backup cifrato ---------- */
async function keyFrom(pw,salt){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:310000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
function snapshot(){const months={};for(const k in localStorage){if(k.startsWith('forma.v1.diario-'))try{months[k.slice(16)]=JSON.parse(localStorage.getItem(k)).data}catch{}}Object.assign(months,DIARIO);return{app:'Forma',schema:1,esportato:new Date().toISOString(),stato:S,diario:months}}
function download(name,data,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
const baseExport=A.export;
A.export=()=>sheet('Backup',`<div class="list"><button class="row prow" data-act="pvBkEnc">${tile('shield',C.green,'lg')}<div class="main"><div>Backup cifrato</div><div class="tiny muted">Protetto da password (AES-256). Consigliato se lo salvi su iCloud, mail o chiavette.</div></div>${ic('chev',16)}</button>
 <button class="row prow" data-act="pvBkPlain">${tile('copy',C.gray,'lg')}<div class="main"><div>Backup normale</div><div class="tiny muted">File leggibile da chiunque lo apra.</div></div>${ic('chev',16)}</button></div>`);
A.pvBkPlain=()=>{closeSheet();baseExport()};
A.pvBkEnc=()=>sheet('Backup cifrato',`<div class="list"><label class="field"><span>Password (almeno 8 caratteri)</span><input type="password" id="bkP1" autocomplete="new-password"></label><label class="field"><span>Ripeti la password</span><input type="password" id="bkP2" autocomplete="new-password"></label></div><p class="tiny muted" style="margin:8px 4px 0">Se perdi la password il backup non si può aprire: nessuno può recuperarla.</p><div class="btns"><button class="btn wide" data-act="pvBkEncGo">${ic('shield',18)} Crea il backup</button></div>`);
A.pvBkEncGo=async b=>{const p1=$('#bkP1').value,p2=$('#bkP2').value;if(p1.length<8)return toast('Almeno 8 caratteri');if(p1!==p2)return toast('Le password non coincidono');F.busy(b,true,'Cifro…');
 try{const salt=rand(16),iv=rand(12),key=await keyFrom(p1,salt),ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(snapshot())));
  download(`forma-backup-cifrato-${today()}.json`,JSON.stringify({app:'Forma',cifrato:1,kdf:'PBKDF2-SHA256-310000',salt:b64(salt),iv:b64(iv),data:b64(ct)}),'application/json');closeSheet();toast('Backup cifrato scaricato')}catch{F.busy(b,false);toast('Non sono riuscito a cifrare')}};
function applyBackup(j){if(j?.app!=='Forma'||!j.stato)throw 0;for(const k of KEYS)if(j.stato[k]){S[k]=merge(DEF[k],j.stato[k]);save(k)}for(const m in j.diario||{}){DIARIO[m]=j.diario[m];save('diario-'+m)}}
let pendingEnc=null;
document.addEventListener('change',async e=>{if(e.target.id!=='jsonIn')return;e.stopImmediatePropagation();const f=e.target.files[0];if(!f)return;
 try{const j=JSON.parse(await f.text());if(j.cifrato){pendingEnc=j;sheet('Backup cifrato',`<label class="field" style="padding:0"><span>Password del backup</span><input type="password" id="bkIn" autocomplete="current-password"></label><div class="btns"><button class="btn wide" data-act="pvBkOpen">Apri e importa</button></div>`);setTimeout(()=>$('#bkIn')?.focus(),200);return}
  applyBackup(j);closeSheet();toast('Backup importato')}catch{toast('File non valido')}},true);
A.pvBkOpen=async b=>{const j=pendingEnc;if(!j)return;F.busy(b,true,'Apro…');
 try{const key=await keyFrom($('#bkIn').value,unb64(j.salt)),pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(j.iv)},key,unb64(j.data));applyBackup(JSON.parse(new TextDecoder().decode(pt)));pendingEnc=null;closeSheet();toast('Backup cifrato importato')}
 catch{F.busy(b,false);toast('Password sbagliata o file danneggiato')}};

/* ---------- cancella tutto ---------- */
A.pvWipe=()=>sheet('Cancella tutti i dati',`<p class="small" style="margin-top:0">Cancello da questo telefono profilo, dieta, scheda, diario, prodotti, macchinari, serie, chiave AI e impostazioni. Non si può annullare: se vuoi, fai prima un backup.</p><label class="field" style="padding:0"><span>Scrivi CANCELLA per confermare</span><input type="text" id="wpC" autocomplete="off" autocapitalize="characters"></label><div class="btns"><button class="btn red wide" data-act="pvWipeGo" style="background:var(--red);color:#fff">Cancella tutto</button></div>`);
A.pvWipeGo=async()=>{if($('#wpC').value.trim().toUpperCase()!=='CANCELLA')return toast('Scrivi CANCELLA per confermare');
 try{for(const k of Object.keys(localStorage))if(k.startsWith('forma'))localStorage.removeItem(k)}catch{}
 try{for(const k of await caches.keys())await caches.delete(k)}catch{}try{for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister()}catch{}
 try{speechSynthesis.cancel()}catch{}location.replace(location.pathname)};

/* ---------- pannello privacy nel profilo ---------- */
const prevProf=FX.profiloExtra;
FX.profiloExtra=()=>{const lk=LS(LK),pv=LS('forma.privacy')||{};return`<div class="ghead">Protezione dei dati</div><div class="list">
 <button class="row prow" data-act="pvLock">${tile('shield',C.green)}<div class="main"><div>Blocco con Face ID</div><div class="tiny muted">${lk?(lk.bio?'Attivo con Face ID e PIN':'Attivo con PIN'):'Spento'}</div></div>${ic('chev',16)}</button>
 <div class="row"><span style="display:flex;gap:12px;align-items:center;flex:1">${tile('spark',C.orange)}<span>Conferma ogni invio all’AI<span class="tiny muted" style="display:block">ti mostro il testo prima che esca</span></span></span><button class="chip ${pv.confirm?'on':''}" data-act="pvConfirm" style="min-width:64px">${pv.confirm?'Sì':'No'}</button></div>
 <button class="row prow" data-act="export">${tile('copy',C.blue)}<div class="main"><div>Backup</div><div class="tiny muted">Normale o cifrato con password</div></div>${ic('chev',16)}</button>
 <button class="row prow" data-act="pvOut">${tile('send',C.purple)}<div class="main"><div>Cosa esce dal telefono</div><div class="tiny muted">Tutti i collegamenti, uno per uno</div></div>${ic('chev',16)}</button>
 <button class="row prow" data-act="pvWipe">${tile('trash',C.red)}<div class="main"><div style="color:var(--red)">Cancella tutti i dati</div></div>${ic('chev',16)}</button></div>
 <div class="gfoot">Forma non ha account, server, pubblicità o statistiche: i dati vivono solo in questo telefono.</div>`+prevProf()};
A.pvConfirm=()=>{const p=LS('forma.privacy')||{};p.confirm=!p.confirm;LS('forma.privacy',p);const y=$('#shB').scrollTop;A.profilo();$('#shB').scrollTop=y;toast(p.confirm?'Ti chiederò conferma prima di ogni invio':'Conferma invii spenta')};
A.pvOut=()=>{const rows=[['scan','#5e5ce6','Open Food Facts','Solo il codice a barre quando scansioni, e la categoria quando cerchi alternative. Mai il tuo profilo.'],['spark','#ff9f0a','AI (Claude, ChatGPT o Gemini)','Solo se l’hai attivata, solo quando usi una funzione AI e solo i dati che permetti nella privacy. Puoi vedere ogni invio nel registro.'],['list','#8e8e93','Librerie (cdnjs, jsDelivr)','Il telefono scarica il programma per leggere PDF e codici. I tuoi file e i tuoi dati restano sul telefono.'],['send','#0a84ff','Telegram e WhatsApp','Solo quando tocchi “Manda in famiglia”, e solo la lista della spesa.'],['palestra','#30d158','GitHub Pages','Ospita la app: riceve la richiesta della pagina come qualsiasi sito, nessun tuo dato.']];
 sheet('Cosa esce dal telefono',`<div class="list">${rows.map(([i,c,t,d])=>`<div class="row" style="align-items:flex-start">${tile(i,c)}<div class="main"><div>${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div><p class="tiny muted" style="margin:12px 4px 0">Tutto il resto (profilo, dieta, scheda, pasti, peso, serie, macchinari, foto) non lascia mai il telefono, tranne quando lo mandi tu all’AI o fai un backup.</p>`)};

/* ---------- import da PDF, tutto sul telefono ---------- */
const libs={};
function loadLib(src,glob){if(libs[src])return libs[src];libs[src]=new Promise((res,rej)=>{if(window[glob])return res(window[glob]);const s=document.createElement('script');s.src=src;s.crossOrigin='anonymous';s.onload=()=>window[glob]?res(window[glob]):rej();s.onerror=()=>{delete libs[src];rej()};document.head.append(s)});return libs[src]}
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
async function pdfDoc(file){const lib=await loadLib(PDFJS+'pdf.min.js','pdfjsLib');lib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';return lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise}
async function pdfText(doc,prog){const out=[];for(let p=1;p<=Math.min(doc.numPages,30);p++){prog?.(`Leggo la pagina ${p} di ${doc.numPages}…`);const tc=await(await doc.getPage(p)).getTextContent(),rows=[];
 for(const it of tc.items){if(!it.str||!it.str.trim())continue;const y=it.transform[5];let r=rows.find(r=>Math.abs(r.y-y)<3);if(!r){r={y,it:[]};rows.push(r)}r.it.push({x:it.transform[4],s:it.str})}
 rows.sort((a,b)=>b.y-a.y);out.push(rows.map(r=>r.it.sort((a,b)=>a.x-b.x).map(i=>i.s).join(' ').replace(/\s+/g,' ').trim()).filter(Boolean).join('\n'))}return out.join('\n\n').trim()}
async function pdfOCR(doc,prog){const T=await loadLib('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js','Tesseract');prog?.('Preparo il riconoscimento del testo (la prima volta scarica il dizionario italiano)…');
 const w=await T.createWorker('ita');let out=[];try{for(let p=1;p<=Math.min(doc.numPages,6);p++){prog?.(`Riconosco il testo della pagina ${p} di ${Math.min(doc.numPages,6)}…`);const pg=await doc.getPage(p),vp=pg.getViewport({scale:2}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;out.push((await w.recognize(c)).data.text)}}finally{await w.terminate()}
 return out.join('\n\n').trim()}
const pdfIn=document.createElement('input');pdfIn.type='file';pdfIn.accept='application/pdf,.pdf';pdfIn.hidden=true;document.body.append(pdfIn);
A.fxPdf=()=>{pdfIn.value='';pdfIn.click()};
pdfIn.addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;const out=$('#res'),ta=$('#impT');const prog=t=>{if(out)out.innerHTML=`<div class="empty"><span class="spin"></span><p>${esc(t)}</p></div>`};
 prog('Apro il PDF sul telefono…');let txt='',ocr=false;
 try{const doc=await pdfDoc(f);txt=await pdfText(doc,prog);if(txt.replace(/\s/g,'').length<40){ocr=true;txt=await pdfOCR(doc,prog)}}
 catch{if(out)out.innerHTML=`<div class="note">Non riesco a leggere il PDF. Se è protetto da password, salvalo senza protezione; altrimenti prova con una foto.</div>`;return}
 if(!txt){if(out)out.innerHTML=`<div class="note">Il PDF sembra vuoto.</div>`;return}
 if(ta)ta.value=txt;const ai=window.FXAI?.ready?.()&&window.FXP?.allow(UI.imp)!==false;
 if(out)out.innerHTML=`<div class="note blue small">${ocr?'PDF scansionato: ho riconosciuto il testo sul telefono. Controllalo qui sopra, l’OCR può sbagliare qualche parola.':'Testo letto dal PDF sul telefono, niente è stato inviato.'}</div>
 <div class="btns"><button class="btn" data-act="fxLocalImp">${ic('shield',18)} Importa senza AI</button>${ai?`<button class="btn tint" data-act="importRun">${ic('spark',18)} Importa con l’AI</button>`:''}</div>
 ${UI.imp==='scheda'?`<p class="tiny muted" style="margin:8px 4px 0">Senza AI riconosco giorni, esercizi, serie × ripetizioni, recuperi e carichi. Con l’AI è più preciso sulle schede impaginate in modo strano.</p>`:`<p class="tiny muted" style="margin:8px 4px 0">Senza AI salvo il testo così com’è e cerco le calorie scritte. Con l’AI lo riordino per pasti.</p>`}`});
/* importa la scheda o la dieta senza AI (funziona anche col testo incollato) */
const E='(?=$|[\\s:.,\\-–)])';
const DAYH=new RegExp(`^(giorno|day|scheda|allenamento|seduta|workout|sessione)${E}|^[A-F]\\s*[-–:).]|^(luned[iì]|marted[iì]|mercoled[iì]|gioved[iì]|venerd[iì]|sabato|domenica)${E}|^(petto|schiena|gambe|spalle|braccia|dorso|full ?body|push|pull|legs|upper|lower)${E}[^0-9]*$`,'i');
const CARDIO=/^(tapis|cyclette|bike|ellittic|vogator|corsa|camminata|cardio|spinning|stepper|rower|cross ?trainer)[^0-9]*(\d+)\s*(?:min|minuti|')/i;
const SETRE=/(\d{1,2})\s*[x×*]\s*(\d{1,3}(?:\s*[-–\/]\s*\d{1,3})?|max|cedimento|esaurimento)/i;
function parseScheda(text){const giorni=[];let cur=null,note=[];
 for(let raw of text.replace(/''|[“”″]/g,'"').replace(/[‘’′]/g,"'").split(/\r?\n/)){const l=raw.replace(/^[\s•●▪◦\-–*·]+/,'').replace(/^\d{1,2}[.)]\s+/,'').trim();if(!l)continue;const m=l.match(SETRE),cm=!m&&l.match(CARDIO);
  if(cm){if(!cur){cur={nome:'Giorno A',esercizi:[]};giorni.push(cur)}const nm=l.slice(0,cm.index+cm[0].length).replace(/\s*\d+\s*(?:min|minuti|')\s*$/i,'').trim();cur.esercizi.push({nome:nm.slice(0,60)||'Cardio',serie:'1',rip:cm[2]+' min',recupero:'',carico:'',note:l.slice(cm.index+cm[0].length).trim().slice(0,120)});continue}
  if(!m){if(DAYH.test(l)&&l.length<60){cur={nome:l.replace(/[:\s]+$/,''),esercizi:[]};giorni.push(cur)}else if(cur&&cur.esercizi.length){const last=cur.esercizi[cur.esercizi.length-1];last.note=(last.note?last.note+' ':'')+l.slice(0,120)}else note.push(l);continue}
  if(!cur){cur={nome:'Giorno A',esercizi:[]};giorni.push(cur)}
  const nome=l.slice(0,m.index).replace(/[:\-–,\s]+$/,'').trim()||'Esercizio',rest=l.slice(m.index+m[0].length);
  const rec=(rest.match(/rec(?:upero)?\.?\s*:?\s*(\d+\s*(?:['’]\s*\d*\s*(?:["”]|'')?|["”]|''|s(?:ec)?|min)?)/i)||rest.match(/(\d+\s*(?:["”]|''|['’]\s*\d+|s\b|sec|min))/i)||[])[1]||'';
  const kg=(rest.match(/(\d+(?:[.,]\d+)?)\s*kg/i)||[])[0]||'';
  const nt=rest.replace(/rec(?:upero)?\.?\s*:?/i,'').replace(rec,'').replace(kg,'').replace(/^[\s,;\-–]+|[\s,;\-–]+$/g,'');
  cur.esercizi.push({nome:nome.slice(0,60),serie:m[1],rip:m[2].replace(/\s+/g,''),recupero:rec.replace(/\s+/g,''),carico:kg,note:nt.slice(0,120)})}
 return{giorni:giorni.filter(g=>g.esercizi.length),note:note.slice(0,8).join(' ').slice(0,400)}}
FX.parseScheda=parseScheda;
function dietKcal(text){const v=[...text.matchAll(/(\d[\d.]{2,5})\s*(?:kcal|calorie)/gi)].map(m=>n(m[1].replace(/\./g,''))).filter(x=>x>=1000&&x<=4500);if(!v.length)return{};const u=[...new Set(v)].sort((a,b)=>a-b);return u.length>=2&&/allenament|palestra|training/i.test(text)?{kcal:u[0],kcalPalestra:u[u.length-1]}:{kcal:u[u.length-1]}}
A.fxLocalImp=()=>{const txt=($('#impT')?.value||'').trim();if(!txt)return toast('Non c’è testo da importare');
 if(UI.imp==='scheda'){const r=parseScheda(txt);if(!r.giorni.length)return toast('Non trovo esercizi nel formato “4x10”: prova con l’AI o sistema il testo');
  S.profilo.scheda={testo:txt,giorni:r.giorni,note:r.note||S.profilo.scheda.note||''};save('profilo');UI.gsel=null;closeSheet();toast(`Scheda importata senza AI: ${r.giorni.length} ${r.giorni.length===1?'giorno':'giorni'}, ${r.giorni.reduce((a,g)=>a+g.esercizi.length,0)} esercizi`)}
 else{const D=S.profilo.dieta,k=dietKcal(txt);D.testo=txt;if(k.kcal)D.kcal=k.kcal;if(k.kcalPalestra)D.kcalPalestra=k.kcalPalestra;save('profilo');A.profilo();toast(k.kcal?`Dieta salvata: ${k.kcal.toLocaleString('it-IT')} kcal trovate nel testo`:'Dieta salvata. Non ho trovato le calorie: inseriscile nel profilo')}};
})();
