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
  {id:'yer', where:'1 / 10', q:'Çocukluğunun çoğunu nerede geçirdin?', type:'one', opts:['Köyde','İlçede ya da kasabada','İl merkezinde','Büyükşehirde']},
  {id:'aile', where:'2 / 10', q:'Seni büyütenlerden en çok okuyan, okulu nereye kadar okudu?', hint:'Annen, baban, ninen, teyzen… seni kim büyüttüyse.', type:'one', opts:['Okula gitmedi','İlkokul','Ortaokul','Lise','Üniversite','Bilmiyorum']},
  {id:'rehber', where:'3 / 10', q:'Çocukken eğitimin ya da geleceğin konusunda sana yol gösteren biri var mıydı?', type:'one', opts:['Evet','Hayır']},
  {id:'ogretmen', where:'4 / 10', q:'Bir öğretmen sana bir dersi sevdirdi mi, yoksa soğuttu mu?', type:'one', opts:['Sevdirdi','Soğuttu','İkisi de','Hiçbiri']},
  {id:'merak', where:'5 / 10', q:'Çocukken denemek isteyip imkânın olmadığı bir şey var mıydı?', type:'one', opts:['Evet','Hayır']},
  {id:'merak_ne', where:'5 / 10', when:yes('merak'), q:'Neydi o?', hint:'Tek cümle yeter.', type:'text', ph:'Örneğin: gitar çalmak isterdim ama köyde öğretecek kimse yoktu.',
    tips:['Bir enstrüman, bir spor, bir kurs, bir meslek…','Seni ne durdurdu: para, uzaklık, kimsenin söylememesi?']},
  {id:'olsaydi', where:'5 / 10', when:yes('merak'), q:'O imkânın olsaydı, bugün hayatında ne farklı olurdu?', hint:'İstersen geçebilirsin.', type:'text', max:500, ph:'Örneğin: belki bugün müzikle uğraşıyor olurdum.'},
  {id:'erken', where:'6 / 10', q:'Kendini daha erken tanısaydın ve neleri sevdiğini daha erken keşfetseydin, bugün farklı bir hayatın olabileceğini düşünüyor musun?', type:'one', opts:['Evet','Hayır','Emin değilim']},
  {id:'simdi', where:'7 / 10', q:'Şu an ne yapıyorsun?', type:'one', opts:['Okuyorum','Çalışıyorum','İkisi de','İkisi de değil']},
  {id:'secim2', where:'8 / 10', q:'Bugün okuduğun bölümü ya da yaptığın işi, seçmeden önce biliyor muydun?', type:'one', opts:['Adını bile duymamıştım','Duymuştum ama ne olduğunu bilmiyordum','Biliyordum ama bana göre değil sanıyordum','Biliyordum, hedefimdi']},
  {id:'destek', where:'9 / 10', q:'Geriye dönüp baktığında, çocukken en çok hangi desteği isterdin?', type:'one', opts:['Bana yol gösteren biri','Bana inanan biri','Daha iyi bir okul','Bir kurs ya da etkinlik','Meslekleri yakından tanımak','Maddi destek','Başka bir şey','Hiçbiri']},
  {id:'mektup', where:'10 / 10', q:'10 yaşındaki hâline dönebilseydin, hayatında neyi farklı yapardın?', type:'text', ph:'Örneğin: daha çok soru sorardım.', share:true,
    tips:['Okul, aile, arkadaşlar, bir karar…','Kimden yardım isterdin, neyi denerdin?']}
];

let A={}, hist=[], cur=0, started=0;
const KEY='yolac-taslak';
const DIREKT=/[?&]anket(?=[=&]|$)/;
const $=s=>document.querySelector(s);
const visible=()=>STEPS.filter(s=>!s.when||s.when(A));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify({A,hist,cur,started,sv:2})); }catch(e){} };

document.body.insertAdjacentHTML('beforeend',`
<div id="survey">
  <div class="sbar"><div class="wrap"><button class="back" id="aBack" aria-label="Geri">${BACK}</button><span class="where" id="aWhere"></span><span class="qn" id="aQn"></span><button class="gez" id="aGez">Siteyi keşfet</button></div><div class="prog"><i id="aProg"></i></div></div>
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
  if(draft) toast('Cevapların duruyor.',2600);
}
$('#aGez').onclick=gez;
$('#aBack').onclick=()=>{ if(!hist.length) return gez(); render(hist.pop()); };

function render(i,first){
  cur=i; save();
  const s=STEPS[i], el=$('#aStep'), vs=visible(), n=vs.indexOf(s), tot=vs.length-1;
  $('#aWhere').textContent = s.type==='consent' ? 'Başlamadan önce' : 'Soru '+s.where;
  $('#aQn').textContent = '';
  $('#aProg').style.width=(i/(STEPS.length-1)*100)+'%';
  const build=()=>{ el.className='step enter'; el.innerHTML=html(s); bind(s,el); scrollTo({top:0}); };
  if(first) return build();
  el.className='step leave'; setTimeout(build,170);
}

function html(s){
  const q=s.q?`<h2>${esc(s.q)}</h2>`:'', hint=s.hint?`<p class="hint">${esc(s.hint)}</p>`:'';
  if(s.type==='consent') return `
    <h2>Başlamadan önce bilmen gerekenler</h2>
    <ul class="consent">
      <li>${ICO.lock}<span><b>Cevapların anonim.</b></span></li>
      <li>${ICO.user}<span><b>18 yaş ve üstü</b> için. Çocukluğunu, bugünkü gözünle anlatıyorsun.</span></li>
      <li>${ICO.skip}<span><b>Her soruyu geçebilirsin.</b> Sayfayı kapatırsan, kaldığın yerden devam edersin.</span></li>
      <li>${ICO.chart}<span><b>Cevaplar toplu olarak incelenir</b> ve sadece bu araştırma için kullanılır.</span></li>
    </ul>
    <p class="disc">Bu araştırma, Sani Şener Vakfı ve YGA iş birliğiyle yürütülen Vicdanlı Bilim Gönüllüsü Programı kapsamında Yiğit Mutlu tarafından hazırlanmıştır. Kurumların resmî görüşünü yansıtmaz. Soru ve görüşlerin için: contact@yidmutlu.com</p>
    <label class="check"><input type="checkbox" id="aOk" ${A.onay?'checked':''}> <span>18 yaşından büyüğüm ve gönüllü olarak katılıyorum.</span></label>
    <div class="actions"><button class="btn" id="aGo" ${A.onay?'':'disabled'}>Sorulara geç ${ARROW}</button></div>`;
  if(s.type==='one'){
    return q+hint+`<ul class="opts">${s.opts.map(o=>`<li><button class="opt${A[s.id]===o?' on':''}" data-v="${esc(o)}">${esc(o)}<span class="dot"></span></button></li>`).join('')}</ul>`;
  }
  if(s.type==='pair'){
    const v=A[s.id]||{};
    return q+hint+`<div class="pair">${s.keys.map((k,j)=>`<div><h3>${s.labels[j]}</h3><ul class="opts" data-key="${k}">${s.opts.map(o=>`<li><button class="opt${v[k]===o?' on':''}" data-v="${esc(o)}">${esc(o)}<span class="dot"></span></button></li>`).join('')}</ul></div>`).join('')}</div>
      <div class="actions"><button class="btn" id="aGo" ${v.anne&&v.baba?'':'disabled'}>Devam ${ARROW}</button><button class="skip" id="aSkip">Geç</button></div>`;
  }
  if(s.type==='text'){
    const tips=s.tips?`<div class="tips"><b>Aklına gelmesi için</b><ul>${s.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:'';
    const sh=s.share?`<label class="check"><input type="checkbox" id="aShareOk" ${A.izin?'checked':''}> <span>Bu cümlem, adım olmadan sitede gösterilebilir.</span></label>`:'';
    return q+hint+`<textarea id="aF" maxlength="${s.max||1500}" placeholder="${esc(s.ph||'')}">${esc(A[s.id]||'')}</textarea>`+tips+sh+
      `<div class="actions"><button class="btn" id="aGo">Devam ${ARROW}</button><button class="skip" id="aSkip">Geç</button><span class="chars" id="aCh"></span></div>`;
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
const SHARE_TXT='Çocukluğunda sana kim yol gösterdi? 3 dakikalık, anonim bir araştırma.', SHARE_URL='https://yidmutlu.com/yol-ac/';
function finish(){
  const rec={v:3, gun:new Date().toISOString().slice(0,10), sure_sn:Math.round((Date.now()-started)/1000), cevap:JSON.parse(JSON.stringify(A))};
  try{ localStorage.removeItem(KEY); }catch(e){}
  const sent=sbSend(rec);
  A={}; hist=[]; cur=0; started=0; draft=false; setLabels();
  $('#aProg').style.width='100%'; $('#aWhere').textContent='Bitti'; $('#aQn').textContent='';
  const el=$('#aStep'); el.className='step leave';
  setTimeout(()=>{
    el.className='step enter end';
    el.innerHTML=`<h2>Teşekkürler.</h2>
      <p class="hint" id="aSent">Cevapların gönderiliyor…</p>
      <div class="box">
        <p>Bu proje henüz ilk adımında. Senin anlattıkların, Türkiye'de bir çocuğun doğduğu yerin geleceğini bu kadar belirlememesi için nasıl bir program kurulması gerektiğini gösterecek.</p>
        <p>Sonuçlar toplu hâlde bu sitede paylaşılacak.</p>
      </div>
      <div class="actions"><button class="btn" id="aShare">Bir arkadaşına gönder ${ARROW}</button><a class="skip" id="aWa" target="_blank" rel="noopener">WhatsApp'tan gönder</a><button class="skip" id="aHome">Ana sayfaya dön</button></div>`;
    $('#aWa').href='https://wa.me/?text='+encodeURIComponent(SHARE_TXT+' '+SHARE_URL);
    $('#aShare').onclick=async()=>{
      const d={title:'yol aç',text:SHARE_TXT,url:SHARE_URL};
      try{ if(navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(d.url); toast('Bağlantı kopyalandı'); } }catch(e){}
    };
    $('#aHome').onclick=()=>{ document.body.classList.remove('in'); scrollTo(0,0); };
    sent.then(ok=>{ const h=$('#aSent'); if(h) h.textContent=ok?'Cevapların anonim olarak kaydedildi.':'Bağlantı sorunu oldu, cevapların kaydedilemedi. Biraz sonra tekrar dener misin?'; if(ok&&window.ANKET_END) setTimeout(()=>window.ANKET_END(rec,el),600); });
    scrollTo({top:0});
  },170);
}
function toast(t,ms){ const el=$('#toast'); el.textContent=t; el.classList.add('on'); setTimeout(()=>el.classList.remove('on'),ms||1800); }
function setLabels(){ document.querySelectorAll('[data-label]').forEach(l=>l.textContent=draft?'Ankete dön':(l.dataset.label||'Ankete başla')); }

document.addEventListener('click',e=>{ const b=e.target.closest('[data-start]'); if(b){ e.preventDefault(); start(); } });
setLabels();
window.Anket={start, ARROW};
if(DIREKT.test(location.search)) start();   // yidmutlu.com/yol-ac/?anket : story linki, anket doğrudan açılır
})();
