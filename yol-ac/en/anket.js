/* YOL AÇ · ortak anket (iki tasarım da bunu kullanır)
   Kullanım: <script src="anket.js"></script>, sonra bir düğmeye data-start ver.
   Cevaplar ŞİMDİLİK sadece bu tarayıcıya kaydedilir (localStorage). Veri tabanı bağlanınca finish() içine gönderim eklenecek. */
(function(){
const ARROW='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
const BACK='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>';
const ICO={
  lock:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="9" width="12" height="8" rx="2"/><path d="M7 9V6.5a3 3 0 016 0V9"/></svg>',
  user:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10" cy="7" r="3"/><path d="M4 17c1-3 3.5-4.5 6-4.5s5 1.5 6 4.5"/></svg>',
  skip:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5l6 5-6 5M11 5l6 5-6 5"/></svg>',
  chart:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 16V9M10 16V4M16 16v-5"/></svg>'
};
const EGITIM=['Okuryazar değil','Okuryazar ama okul bitirmemiş','İlkokul','Ortaokul','Lise','Üniversite ve üzeri','Bilmiyorum / belirtmek istemiyorum'];
const yes=k=>a=>a[k]==='Evet';
const STEPS=[
  {id:'onay', type:'consent'},
  {id:'yer', where:'1 / 10', q:'Where did you spend most of your childhood?', type:'one', opts:['Köyde','İlçede ya da kasabada','İl merkezinde','Büyükşehirde'], show:['In a village','In a small town','In a mid-sized city (provincial centre)','In a big city']},
  {id:'aile', where:'2 / 10', q:'Thinking of the people who raised you, what is the highest level of schooling any of them reached?', hint:'Your mother, father, grandmother, aunt… whoever raised you.', type:'one', opts:['Okula gitmedi','İlkokul','Ortaokul','Lise','Üniversite','Bilmiyorum'], show:['Never went to school','Primary school','Middle school','High school','University','I don’t know']},
  {id:'rehber', where:'3 / 10', q:'When you were a child, did you have someone to guide you on your education or your future?', type:'one', opts:['Evet','Hayır'], show:['Yes','No']},
  {id:'ogretmen', where:'4 / 10', q:'Did a teacher ever make you love a subject, or put you off one?', type:'one', opts:['Sevdirdi','Soğuttu','İkisi de','Hiçbiri'], show:['Made me love one','Put me off one','Both','Neither']},
  {id:'merak', where:'5 / 10', q:'As a child, was there something you wanted to try but never had the chance to?', type:'one', opts:['Evet','Hayır'], show:['Yes','No']},
  {id:'merak_ne', where:'5 / 10', when:yes('merak'), q:'What was it?', hint:'One sentence is enough.', type:'text', ph:'For example: I wanted to play the guitar, but there was no one in my village who could teach me.',
    tips:['An instrument, a sport, a course, a job…','What got in the way: money, distance, or nobody telling you it was possible?']},
  {id:'olsaydi', where:'5 / 10', when:yes('merak'), q:'If you had had that chance, how would your life be different today?', hint:'You can skip this one if you like.', type:'text', max:500, ph:'For example: I might be working in music today.'},
  {id:'erken', where:'6 / 10', q:'If you had got to know yourself and discovered what you love earlier on, do you think your life could be different today?', type:'one', opts:['Evet','Hayır','Emin değilim'], show:['Yes','No','Not sure']},
  {id:'simdi', where:'7 / 10', q:'What are you doing at the moment?', type:'one', opts:['Okuyorum','Çalışıyorum','İkisi de','İkisi de değil'], show:['Studying','Working','Both','Neither']},
  {id:'secim2', where:'8 / 10', q:'Did you know about your current field of study or job before you chose it?', type:'one', opts:['Adını bile duymamıştım','Duymuştum ama ne olduğunu bilmiyordum','Biliyordum ama bana göre değil sanıyordum','Biliyordum, hedefimdi'], show:['I had never even heard of it','I had heard of it, but didn’t know what it involved','I knew about it, but thought it wasn’t for me','I knew about it, and it was my goal']},
  {id:'destek', where:'9 / 10', q:'Looking back, what kind of support would you have wanted most as a child?', type:'one', opts:['Bana yol gösteren biri','Bana inanan biri','Daha iyi bir okul','Bir kurs ya da etkinlik','Meslekleri yakından tanımak','Maddi destek','Başka bir şey','Hiçbiri'], show:['Someone to guide me','Someone who believed in me','A better school','A course or activity','A closer look at different jobs','Financial support','Something else','None of these']},
  {id:'mektup', where:'10 / 10', q:'If you could go back to being 10 years old, what would you do differently in your life?', type:'text', ph:'For example: I would ask more questions.', share:true,
    tips:['School, family, friends, a decision…','Who would you ask for help? What would you try?']}
];

let A={}, hist=[], cur=0, started=0;
const KEY='yolac-taslak-en';
const DIREKT=/[?&]anket(?=[=&]|$)/;
const $=s=>document.querySelector(s);
const visible=()=>STEPS.filter(s=>!s.when||s.when(A));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify({A,hist,cur,started,sv:2})); }catch(e){} };

document.body.insertAdjacentHTML('beforeend',`
<div id="survey">
  <div class="sbar"><div class="wrap"><button class="back" id="aBack" aria-label="Back">${BACK}</button><span class="where" id="aWhere"></span><span class="qn" id="aQn"></span><button class="gez" id="aGez">Explore the site</button></div><div class="prog"><i id="aProg"></i></div></div>
  <div class="stage"><div id="aStep" class="step"></div></div>
</div><div id="toast"></div>`);

// kaldığı yerden devam
let draft=false;
try{ const d=JSON.parse(localStorage.getItem(KEY)||'null'); if(d&&d.cur>0){
  if(!d.sv){ const yeni=i=>i+(i>6)+(i>9); d.cur=yeni(d.cur); d.hist=(d.hist||[]).map(yeni); }   // 25 Aralık'tan önceki taslak: araya iki soru girdi
  A=d.A||{}; hist=d.hist||[]; cur=d.cur; started=d.started||Date.now(); draft=true; } }catch(e){}

function start(){
  document.body.classList.add('in'); scrollTo(0,0);
  if(!started) started=Date.now();
  render(cur||0,true);
}
function next(){
  STEPS.forEach(s=>{ if(s.when&&!s.when(A)) delete A[s.id]; });
  const vs=visible(), nx=vs[vs.indexOf(STEPS[cur])+1];
  hist.push(cur);
  if(!nx) return finish();
  render(STEPS.indexOf(nx));
}
// anketten siteye çık: cevaplar taslakta kalır, düğmeler 'Ankete dön' olur
function gez(){
  draft=cur>0; setLabels(); document.body.classList.remove('in'); scrollTo(0,0);
  if(DIREKT.test(location.search)) history.replaceState(null,'',location.pathname);   // yenileyince anket yeniden açılmasın
  if(draft) toast('Your answers are saved.',2600);
}
$('#aGez').onclick=gez;
$('#aBack').onclick=()=>{ if(!hist.length) return gez(); render(hist.pop()); };

function render(i,first){
  cur=i; save();
  const s=STEPS[i], el=$('#aStep'), vs=visible(), n=vs.indexOf(s), tot=vs.length-1;
  $('#aWhere').textContent = s.type==='consent' ? 'Before you start' : 'Question '+s.where;
  $('#aQn').textContent = '';
  $('#aProg').style.width=(i/(STEPS.length-1)*100)+'%';
  const build=()=>{ el.className='step enter'; el.innerHTML=html(s); bind(s,el); scrollTo({top:0}); };
  if(first) return build();
  el.className='step leave'; setTimeout(build,170);
}

function html(s){
  const q=s.q?`<h2>${esc(s.q)}</h2>`:'', hint=s.hint?`<p class="hint">${esc(s.hint)}</p>`:'';
  if(s.type==='consent') return `
    <h2>What to know before you start</h2>
    <ul class="consent">
      <li>${ICO.lock}<span><b>Your answers are anonymous.</b></span></li>
      <li>${ICO.user}<span><b>For people aged 18 and over.</b> You will be describing your childhood as you see it today.</span></li>
      <li>${ICO.skip}<span><b>You can skip any question.</b> If you close the page, you can pick up where you left off.</span></li>
      <li>${ICO.chart}<span><b>Answers are analysed collectively</b> and used only for this research.</span></li>
    </ul>
    <p class="disc">This study was prepared by Yiğit Mutlu as part of the Vicdanlı Bilim Gönüllüsü (Conscientious Science Volunteers) Programme, run jointly by the Sani Şener Foundation and YGA. It does not reflect the official views of either organisation. Questions and feedback: contact@yidmutlu.com</p>
    <label class="check"><input type="checkbox" id="aOk" ${A.onay?'checked':''}> <span>I am 18 or older and I am taking part voluntarily.</span></label>
    <div class="actions"><button class="btn" id="aGo" ${A.onay?'':'disabled'}>Start ${ARROW}</button></div>`;
  if(s.type==='one'){
    return q+hint+`<ul class="opts">${s.opts.map((o,j)=>`<li><button class="opt${A[s.id]===o?' on':''}" data-v="${esc(o)}">${esc((s.show&&s.show[j])||o)}<span class="dot"></span></button></li>`).join('')}</ul>`;
  }
  if(s.type==='pair'){
    const v=A[s.id]||{};
    return q+hint+`<div class="pair">${s.keys.map((k,j)=>`<div><h3>${s.labels[j]}</h3><ul class="opts" data-key="${k}">${s.opts.map(o=>`<li><button class="opt${v[k]===o?' on':''}" data-v="${esc(o)}">${esc(o)}<span class="dot"></span></button></li>`).join('')}</ul></div>`).join('')}</div>
      <div class="actions"><button class="btn" id="aGo" ${v.anne&&v.baba?'':'disabled'}>Devam ${ARROW}</button><button class="skip" id="aSkip">Geç</button></div>`;
  }
  if(s.type==='text'){
    const tips=s.tips?`<div class="tips"><b>Some prompts to get you started</b><ul>${s.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:'';
    const sh=s.share?`<label class="check"><input type="checkbox" id="aShareOk" ${A.izin?'checked':''}> <span>This answer may be shown on the site, without my name.</span></label>`:'';
    return q+hint+`<textarea id="aF" maxlength="${s.max||1500}" placeholder="${esc(s.ph||'')}">${esc(A[s.id]||'')}</textarea>`+tips+sh+
      `<div class="actions"><button class="btn" id="aGo">Continue ${ARROW}</button><button class="skip" id="aSkip">Skip</button><span class="chars" id="aCh"></span></div>`;
  }
}

function bind(s,el){
  const go=el.querySelector('#aGo'), skip=el.querySelector('#aSkip');
  if(s.type==='consent'){ const ok=el.querySelector('#aOk'); ok.onchange=()=>{ go.disabled=!ok.checked; }; go.onclick=()=>{ A.onay=true; next(); }; return; }
  if(s.type==='one') el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    el.querySelectorAll('.opt').forEach(x=>x.classList.remove('on')); b.classList.add('on'); A[s.id]=b.dataset.v; save(); setTimeout(next,260);
  });
  if(s.type==='pair') el.querySelectorAll('.opts').forEach(ul=>ul.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    ul.querySelectorAll('.opt').forEach(x=>x.classList.remove('on')); b.classList.add('on');
    A[s.id]=Object.assign({},A[s.id],{[ul.dataset.key]:b.dataset.v}); save();
    go.disabled=!(A[s.id].anne&&A[s.id].baba);
    if(!go.disabled && innerWidth<760) go.scrollIntoView({behavior:'smooth',block:'center'});
  }));
  const f=el.querySelector('#aF');
  if(f){
    const ch=el.querySelector('#aCh');
    f.oninput=()=>{ A[s.id]=f.value.trim(); save(); ch.textContent=f.value.length?`${f.value.length} / ${s.max||1500}`:''; f.style.height='auto'; f.style.height=Math.max(160,f.scrollHeight+2)+'px'; };
  }
  const so=el.querySelector('#aShareOk'); if(so) so.onchange=()=>{ A.izin=so.checked; save(); };
  if(go) go.onclick=()=>next();
  if(skip) skip.onclick=()=>{ delete A[s.id]; next(); };
}

const SB_URL='https://woimoagfimtsfguiqtyp.supabase.co', SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvaW1vYWdmaW10c2ZndWlxdHlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2Nzg4MjgsImV4cCI6MjExMjI1NDgyOH0.Nc0BhOh-bMpAJ0qLhe7Bbhcjrw43CfxqdTW5w9efUhM';
async function sbSend(rec){ try{ const r=await fetch(SB_URL+'/rest/v1/yolac_cevaplar',{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({v:5,cevap:rec.cevap,paylas:!!rec.cevap.izin})}); return r.ok; }catch(e){ return false; } }
async function sbOzet(){ try{ const r=await fetch(SB_URL+'/rest/v1/rpc/yolac_ozet',{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'},body:'{}'}); return r.ok? await r.json():null; }catch(e){ return null; } }
window.YOLAC_OZET=sbOzet;
const SHARE_TXT='Who guided you when you were a child? A 3-minute, anonymous survey.', SHARE_URL='https://yidmutlu.com/yol-ac/en/';
function finish(){
  const rec={v:3, gun:new Date().toISOString().slice(0,10), sure_sn:Math.round((Date.now()-started)/1000), cevap:Object.assign(JSON.parse(JSON.stringify(A)),{dil:'en'})};
  try{ localStorage.removeItem(KEY); }catch(e){}
  const sent=sbSend(rec);
  A={}; hist=[]; cur=0; started=0; draft=false; setLabels();
  $('#aProg').style.width='100%'; $('#aWhere').textContent='Done'; $('#aQn').textContent='';
  const el=$('#aStep'); el.className='step leave';
  setTimeout(()=>{
    el.className='step enter end';
    el.innerHTML=`<h2>Thank you.</h2>
      <p class="hint" id="aSent">Sending your answers…</p>
      <div class="box">
        <p>This project is only just beginning. What you have shared will help show what kind of programme is needed so that a child’s birthplace in Türkiye no longer decides so much of their future.</p>
        <p>The combined results will be shared on this site.</p>
      </div>
      <div class="actions"><button class="btn" id="aShare">Share with a friend ${ARROW}</button><a class="skip" id="aWa" target="_blank" rel="noopener">Share on WhatsApp</a><button class="skip" id="aHome">Back to the site</button></div>`;
    $('#aWa').href='https://wa.me/?text='+encodeURIComponent(SHARE_TXT+' '+SHARE_URL);
    $('#aShare').onclick=async()=>{
      const d={title:'yol aç',text:SHARE_TXT,url:SHARE_URL};
      try{ if(navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(d.url); toast('Link copied'); } }catch(e){}
    };
    $('#aHome').onclick=()=>{ document.body.classList.remove('in'); scrollTo(0,0); };
    sent.then(ok=>{ const h=$('#aSent'); if(h) h.textContent=ok?'Your answers were saved anonymously.':'There was a connection problem and your answers could not be saved. Could you try again a little later?'; if(ok&&window.ANKET_END) setTimeout(()=>window.ANKET_END(rec,el),600); });
    scrollTo({top:0});
  },170);
}
function toast(t,ms){ const el=$('#toast'); el.textContent=t; el.classList.add('on'); setTimeout(()=>el.classList.remove('on'),ms||1800); }
function setLabels(){ document.querySelectorAll('[data-label]').forEach(l=>l.textContent=draft?'Resume survey':(l.dataset.label||'Take the survey')); }

document.addEventListener('click',e=>{ const b=e.target.closest('[data-start]'); if(b){ e.preventDefault(); start(); } });
setLabels();
window.Anket={start, ARROW};
if(DIREKT.test(location.search)) start();   // yidmutlu.com/yol-ac/?anket : story linki, anket doğrudan açılır
})();
