// Bir günlüğüne: tek şehir, tek karakter. Yeni meslek = MESLEK'e bir kayıt + bir sahne fonksiyonu.
(() => {
const $=s=>document.querySelector(s), cv=$('#cv'), c=cv.getContext('2d'), soz=$('#soz'), sec=$('#sec'), kart=$('#kart'), cubuk=$('#cubuk');
const N='#1f2a66',R='#b4532f',INK='#141414',CR='#f5f4f0',YE='#5f8f63',KO='#467049',SA='#e8a33d',MA='#aeb9dc',TEN='#f0c6a4';
const H=540, SAKIN=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W=960,S=1,sahne=null,T=0,fare={x:0,y:0,bas:false};
const sevdi=[];let simdi=null;
const TAU=Math.PI*2, rnd=(a,b)=>a+Math.random()*(b-a), kis=(v,a,b)=>Math.max(a,Math.min(b,v)), yum=t=>t<.5?2*t*t:1-(2-2*t)**2/2, kar=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---- çizim yardımcıları ---- */
const kut=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const dai=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const elp=(x,y,a,b,f,d=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,d,0,TAU);c.fill()};
const cok=(f,...p)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()};
const ciz=(s,w,...p)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
const yaz=(t,x,y,b,f,al='center')=>{c.font=`800 ${b}px "Plus Jakarta Sans",sans-serif`;c.textAlign=al;c.fillStyle=f;c.fillText(t,x,y)};
const yer=(x,y,s,fn,d=0)=>{c.save();c.translate(x,y);c.rotate(d);c.scale(s,s);fn();c.restore()};
const bulut=(x,y,s,f)=>yer(x,y,s,()=>{dai(-26,4,18,f);dai(0,-8,26,f);dai(28,2,20,f);kut(-44,2,92,20,10,f)});
const gok=(a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)};
const tepe=(f,y,a,k,o=0)=>{c.fillStyle=f;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+20;x+=20)c.lineTo(x,y+Math.sin((x+o)*k)*a+Math.sin((x+o)*k*2.3)*a*.4);c.lineTo(W+20,H);c.fill()};
const agac=(x,y,s=1)=>yer(x,y,s,()=>{kut(-4,-26,8,26,2,'#7a5a3e');dai(0,-44,24,YE);dai(-14,-32,16,YE);dai(15,-32,16,KO)});

// meslek kıyafetli insan. yuz: 1 mutlu, -1 üzgün
function insan(x,y,s,renk,o={}){yer(x,y,s,()=>{
  const yur=o.yuru?Math.sin(T*11+(o.faz||0)):0, z=o.yuru?Math.abs(yur)*2:Math.sin(T*2+(o.faz||0))*.6, k=o.is;
  ciz(INK,5,-5,-8,-5+yur*6,0);ciz(INK,5,5,-8,5-yur*6,0);
  c.translate(0,-z-4);
  const g=k=='doktor'||k=='astronot'?'#fff':k=='hakim'?'#1b1b1f':k=='arkeolog'?'#c9a873':renk;
  c.fillStyle=g;c.beginPath();c.moveTo(-11,0);c.lineTo(-11,-19);c.arc(0,-19,11,Math.PI,0);c.lineTo(11,0);c.fill();
  if(g=='#fff'){c.strokeStyle='#cfd3df';c.lineWidth=1;c.stroke()}
  if(k=='kaymakam'||k=='buyukelci'){cok('#fff',-4,-29,4,-29,0,-20);cok(R,-1.8,-26,1.8,-26,2.4,-13,0,-10,-2.4,-13)}
  if(k=='pilot'){cok('#fff',-4,-29,4,-29,0,-20);ciz(SA,1.8,-10,-7,-5,-7);ciz(SA,1.8,5,-7,10,-7)}
  if(k=='hakim'){cok(R,-9,-27,-3,-29,3,-8,-3,-6);cok(KO,9,-27,3,-29,-1,-14,3,-6);cok('#fff',-3,-29,3,-29,0,-22)}
  if(k=='mimar'){cok('#fff',-4,-29,4,-29,0,-21);kut(-17,-20,6,22,2,'#fff');kut(-17,-20,6,3,1,'#bcd3f5')}
  if(k=='astronot'){kut(-7,-20,14,9,2,'#c9ccd8');dai(-3,-15.5,1.8,R);dai(3,-15.5,1.8,'#4f7fe0');kut(-15,-26,5,20,2,'#c9ccd8')}
  if(k=='doktor'){c.strokeStyle=N;c.lineWidth=1.6;c.beginPath();c.arc(0,-24,6,0,Math.PI);c.stroke();ciz(N,1.6,0,-18,0,-13);dai(0,-12,2.2,N)}
  const kol=o.kol;if(kol)ciz(g=='#fff'?'#dfe3ee':g,5,8,-20,8+Math.cos(kol)*15,-20-Math.sin(kol)*15);
  dai(0,-40,11,o.ten||(k?TEN:renk));
  const gz=(T*.7+(o.faz||0))%3<.09?.3:1.6, b=o.bak||0, gc=k||o.ten?INK:'#fff';
  elp(-4+b*2,-41,1.5,gz,gc);elp(4+b*2,-41,1.5,gz,gc);
  c.strokeStyle=gc;c.lineWidth=1.6;c.lineCap='round';c.beginPath();if((o.yuz??1)>0)c.arc(b*2,-38.5,4,.25,Math.PI-.25);else c.arc(b*2,-31.5,4,Math.PI+.4,-.4);c.stroke();
  if(k=='pilot'){kut(-11,-54,22,8,3,N);kut(-9,-47,20,3,1.5,INK);dai(0,-50,2,SA)}
  if(k=='arkeolog'){elp(0,-48,18,3.6,'#7a5a3e');kut(-9,-59,18,11,5,'#7a5a3e');ciz(INK,2,-8.5,-50,8.5,-50)}
  if(k=='astronot'){c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(0,-40,14.5,0,TAU);c.stroke();c.globalAlpha=.25;dai(0,-40,13,'#8fb0e6');c.globalAlpha=1}
  if(k=='mimar'){c.fillStyle='#fff';c.beginPath();c.arc(0,-46,11.5,Math.PI,0);c.fill();kut(-13,-47,27,3,1.5,'#e6e6e6')}
})}

/* ---- arayüz ---- */
const soyle=t=>{if(soz.textContent!==t)soz.textContent=t};
function secenek(l,sar=true){sec.className=sar?'sar':'';sec.replaceChildren(...l.map(([t,f])=>{const b=document.createElement(f?'button':'span');b.textContent=t;if(f)b.onclick=f;return b}))}
function kartAc(ust,bas,par,dug){kart.replaceChildren();const ek=(e,t,k)=>{const n=document.createElement(e);n.textContent=t;if(k)n.className=k;kart.append(n);return n};
  ek('small',ust);const h=ek('h2',bas);h.tabIndex=-1;par.forEach(([t,k])=>ek('p',t,k));dug.forEach(([t,f,k])=>ek('button',t,k).onclick=()=>{kart.hidden=true;f()});kart.hidden=false;kart.scrollTop=0;h.focus({preventScroll:true})}
const ilerle=v=>{cubuk.hidden=v==null;if(v!=null)cubuk.firstChild.style.width=kis(v,0,1)*100+'%'};
function boyut(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=r.width*d;cv.height=r.height*d;S=cv.height/H;W=cv.width/S;sahne?.boyut?.()}

/* ---- meslekler ---- */
const MESLEK={
 kaymakam:{ad:'Kaymakam',x:330,saat:'Saat 07:00',bas:'Günaydın kaymakam.',
  hik:'Gece çok kar yağdı, üç köyün yolu kapandı. Elinde tek kar aracı var. Önce hangi köye gideceğine sen karar vereceksin.',nas:'Haritada bir köye dokun.',
  ger:'Kaymakam bu kararı tek başına vermez. Sağlıkçılarla, yol ekipleriyle ve muhtarlarla konuşur.',sor:['Karar vermeyi','İnsanlara yardım etmeyi','İşleri sıraya koymayı'],kur:kaymakam},
 hakim:{ad:'Hâkim',x:700,saat:'Saat 09:30',bas:'Duruşma başlıyor.',
  hik:'Bir bisiklet var, iki çocuk da “benim” diyor. İkisini de dinle, delillere bak, adil bir karar ver.',nas:'Kişilere ve eşyalara dokun.',
  ger:'Hâkim kararını duygusuna göre değil, kanunlara ve delillere göre verir. Taraflar karara itiraz edebilir.',sor:['İki tarafı da dinlemeyi','İpuçlarını birleştirmeyi','Adil olmaya çalışmayı'],kur:hakim},
 doktor:{ad:'Doktor',x:1070,saat:'Saat 08:00',bas:'Nöbet sende, doktor.',
  hik:'Üç hasta seni bekliyor. Dinle, muayene et, sorunu bul. Biri ameliyata girecek.',nas:'Hastanın üstündeki noktalara ya da aşağıdaki düğmelere dokun.',
  ger:'Cerrah olmak uzun sürer: önce tıp fakültesi, sonra yıllarca uzmanlık eğitimi.',sor:['Sorunun ne olduğunu bulmayı','Ameliyatı','Birini iyileştirmeyi'],kur:doktor},
 mimar:{ad:'Mimar',x:1440,saat:'Saat 11:00',bas:'Şehrin senden bir bina bekliyor.',
  hik:'Boş arsaya ne yapılacağına sen karar vereceksin. Sonra yedi katı üst üste yerleştir.',nas:'Vinç ortaya gelince dokun. Klavyede boşluk.',
  ger:'Mimar binayı önce çizer. Mühendisler ve ustalarla birlikte, bazen yıllar içinde ayağa kalkar.',sor:['Ne yapılacağını seçmeyi','Katları yerleştirmeyi','Bitmiş binaya bakmayı'],kur:mimar},
 arkeolog:{ad:'Arkeolog',x:1790,saat:'Saat 06:00',bas:'Kazı alanına hoş geldin.',
  hik:'Bu toprağın altında çok eski bir testinin beş parçası var. Fırçala, hepsini bul, testiyi yeniden kur.',nas:'Parmağını ya da fareni basılı tutup sürükle. Klavyede oklar.',
  ger:'Arkeolog bulduğu her parçayı çizer, ölçer ve kaydeder. Bu, kazmaktan uzun sürer.',sor:['Aramayı','Parçaları birleştirmeyi','Geçmişi merak etmeyi'],kur:arkeolog},
 buyukelci:{ad:'Büyükelçi',x:2160,saat:'Saat 14:00',bas:'Hoş geldiniz sayın büyükelçi.',
  hik:'Kuzey ve Güney adında iki ülke aynı nehir yüzünden kavgalı. İkisinin de güvenini kazan, anlaşmayı imzalat.',nas:'Ne söyleyeceğini seç, güven çubuklarını izle.',
  ger:'Büyükelçi ülkesini başka bir ülkede temsil eder. Bir anlaşma bazen yıllar sürer.',sor:['İnsanları ikna etmeyi','Orta yolu bulmayı','Başka ülkeleri tanımayı'],kur:buyukelci},
 pilot:{ad:'Pilot',x:2560,saat:'Saat 15:00',bas:'Hoş geldin kaptan.',
  hik:'Uçakta 120 yolcu var ve yolda fırtına çıktı. Uçağı kara bulutların arasından geçirip piste indir.',nas:'Parmağını ya da fareni yukarı aşağı oynat. Klavyede ↑ ↓.',
  ger:'Pilot her uçuştan önce hava durumunu ve uçağı uzun bir listeyle kontrol eder.',sor:['Uçağı yönetmeyi','Yolu bulmayı','Yolcuları güvenle indirmeyi'],kur:pilot},
 astronot:{ad:'Astronot',x:2990,saat:'Saat 06:00',bas:'Uzaya gidiyorsun.',
  hik:'Uzay istasyonunun enerjisi kesildi, ekip seni bekliyor. Roketle çık, kabloları bağla, istasyonu kurtar.',nas:'Parçaya dokununca döner. Klavyede oklar ve boşluk.',
  ger:'Astronotlar uzaya çıkmadan önce yıllarca çalışır, onarımları su altında prova eder.',sor:['Uzaya çıkmayı','Bulmacayı çözmeyi','Ekibi kurtarmayı'],kur:astronot},
};
const YOLDA=['Bilim insanı','Mühendis','Yazılımcı','Avukat','Astronom','Eczacı','Veteriner','Gazeteci','Öğretmen','Psikolog','Ressam','Tasarımcı','Girişimci','Yönetmen','Hemşire','Sporcu'];

// kâğıt kitteki kartlar; ilk meslek oynanır. Sıra karekodlardaki ?k=1..8 ile aynı, değiştirme.
const KARTLAR=[['Çizmeyi','mimar','tasarımcı','ressam'],['Hesaplamayı','pilot','astronom','eczacı'],['Anlatmayı','buyukelci','öğretmen','avukat'],['Soru sormayı','hakim','gazeteci','psikolog'],['Grubu toplamayı','kaymakam','girişimci','yönetmen'],['İcat etmeyi','astronot','mühendis','yazılımcı'],['Yardım etmeyi','doktor','hemşire','veteriner'],['Tekrar denemeyi','arkeolog','bilim insanı','sporcu']];
function kartSec(){kartAc('Kâğıt kitten mi geliyorsun?','Hangi kartı seçtin?',[],[...KARTLAR.map((k,i)=>[k[0]+' sevdim',()=>kartim(i),'acik yarim']),['Kartım yok, gezeceğim',()=>cv.focus({preventScroll:true})]])}
function kartim(i){const[s,id,b,c2]=KARTLAR[i],ad=MESLEK[id].ad;kartAc('Kartın: '+s.toLocaleLowerCase('tr')+' sevdim',ad+' olmayı dene.',[[`Bakalım bu işte de ${s.toLocaleLowerCase('tr')} sevecek misin?`],[`Kartındaki ${b} ve ${c2} yakında gelecek.`,'not']],[['Götür beni',()=>sahne.git(id)],['Önce şehri gezeceğim',()=>cv.focus({preventScroll:true}),'acik']])}
function gir(id){const m=MESLEK[id];$('#ad').textContent=m.ad;simdi=id;$('#cik').hidden=false;ilerle(null);secenek([]);soyle('');
  sahne=m.kur(son=>bitir(id,son));sahne.bekle=true;
  kartAc(m.saat,m.bas,[[m.hik],[m.nas,'not']],[['Başla',()=>{sahne.bekle=false;cv.focus({preventScroll:true});sahne.basla?.()}]])}
function bitir(id,son){const m=MESLEK[id];sahne.bekle=true;ilerle(null);secenek([]);soyle('');
  kartAc('Gün bitti','En çok neyi sevdin?',[[son],['Gerçekte: '+m.ger,'not']],[...m.sor.map(t=>[t,()=>{const e=t.toLocaleLowerCase('tr');if(!sevdi.includes(e))sevdi.push(e);sehreDon(id)},'acik']),['Bu bana göre değilmiş',()=>sehreDon(id),'acik']])}
function sehreDon(id){kart.hidden=true;$('#ad').textContent='Bir günlüğüne';$('#cik').hidden=true;ilerle(null);sahne=sehir(id);cv.focus({preventScroll:true})}

/* ---- şehir ---- */
let sonYer=215;
function sehir(id){
  const EN=3240,Z=440;let x=id?MESLEK[id].x:sonYer,hedef=null,git=null,yon=1,tus=0;
  const kam=()=>kis(x-W/2,0,Math.max(0,EN-W));
  soyle(sevdi.length?'Bugün sevdiklerin: '+sevdi.join(', ')+'. Şimdi kim olmak istersin?':'Merak ettiğin yere dokun, bir günlüğüne o ol.');
  const yuru=k=>{git=k;hedef=MESLEK[k].x};
  secenek([...Object.keys(MESLEK).map(k=>[MESLEK[k].ad,()=>yuru(k)]),...YOLDA.map(a=>[a+' (yakında)'])],false);
  const insanlar=[[420,R,34,0],[820,'#5a6bb0',-28,2],[1130,YE,30,4],[1480,R,-36,1],[1780,'#8a5a83',26,3],[2250,N,-24,5]].map(([a,f,v,z])=>({a,f,v,z}));
  const pencere=(a,b,n,m,dx=34,dy=40)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++)kut(a+i*dx,b+j*dy,18,24,2,(i*3+j+(T/4|0))%5?'#cfdcf2':'#ffe2a3')};
  const bina={
   kaymakam(){kut(-95,-150,190,150,4,'#efe7d8');cok('#d8cbb2',-108,-150,0,-198,108,-150);for(let i=0;i<4;i++)kut(-78+i*45,-140,14,140,2,'#fff');kut(-18,-70,36,70,3,N);
    ciz('#888',4,0,-198,0,-262);const d=Math.sin(T*3)*3;c.save();c.transform(1,d*.02,0,1,2,-260);kut(0,0,54,36,1,'#e30a17');dai(19,18,9,'#fff');dai(21.2,18,7.2,'#e30a17');c.fillStyle='#fff';c.beginPath();for(let i=0;i<10;i++){const r=i%2?1.7:4.5,a=Math.PI+i*Math.PI/5;c.lineTo(31+Math.cos(a)*r,18+Math.sin(a)*r)}c.fill();c.restore()},
   hakim(){kut(-105,-14,210,14,2,'#cfc6b4');kut(-96,-150,192,136,3,'#e9e3d6');for(let i=0;i<5;i++){kut(-88+i*40,-142,16,128,3,'#fff')}kut(-104,-166,208,18,3,'#bfb49c');cok('#d8cfbd',-104,-166,0,-214,104,-166);kut(-15,-76,30,62,2,'#5b3218');ciz(SA,3,0,-204,0,-174);ciz(SA,3,-20,-198,20,-198);for(const a of[-20,20]){c.fillStyle=SA;c.beginPath();c.arc(a,-186+Math.sin(T*2)*a*.08,8,0,Math.PI);c.fill()}},
   doktor(){kut(-110,-190,220,190,4,'#fff');kut(-110,-190,220,16,3,'#4f9bb8');pencere(-96,-160,6,2);kut(-22,-60,44,60,2,'#8fc1d6');kut(-34,-72,68,12,3,'#d8432f');yaz('ACİL',0,-62.5,10,'#fff');dai(0,-206,20,'#4f9bb8');yaz('H',0,-198,24,'#fff');yer(-150,0,.9,()=>{kut(-38,-44,70,36,5,'#fff');kut(-38,-28,70,6,0,'#d8432f');cok('#fff',32,-34,46,-22,46,-8,32,-8);kut(32,-30,9,9,1,'#8fc1d6');dai(-20,-6,8,INK);dai(26,-6,8,INK);dai(-10,-47,5,Math.sin(T*9)>0?'#ff4d3d':'#4f7fe0')})},
   mimar(){for(let i=0;i<4;i++){kut(-70,-40*(i+1),110,40,1,i%2?'#fbf3e4':'#efe3cc');kut(-70,-40*i-5,110,5,0,R);for(let j=0;j<3;j++)kut(-60+j*34,-40*i-32,20,20,2,'#bcd3f5')}ciz(SA,7,84,0,84,-262);ciz(SA,6,-80,-250,130,-250);ciz(SA,3,84,-284,-80,-250);ciz(SA,3,84,-284,130,-250);const h=Math.sin(T*.8)*16;ciz(INK,2,-15,-248,-15,-214+h);kut(-65,-214+h,100,30,1,'#fbf3e4');kut(110,-250,22,26,2,'#6d748c')},
   arkeolog(){cok('#d9b27c',-120,0,-70,-34,40,-40,120,0);cok('#efe3c8',-60,-30,0,-120,60,-30);cok('#d6c49c',0,-120,60,-30,16,-30);cok('#5b4630',-14,-30,0,-78,14,-30);for(const a of[-100,82]){ciz('#7a5a3e',3,a,-2,a,-30)}ciz(R,2,-100,-26,82,-26);yer(96,-12,.5,()=>testi())},
   buyukelci(){kut(-100,-160,200,160,4,'#f6efe0');cok('#5d6478',-110,-160,-84,-196,84,-196,110,-160);pencere(-84,-142,2,2);pencere(34,-142,2,2);kut(-20,-84,40,84,20,N);kut(-30,-100,60,8,2,'#d8cbb2');['#2f6f8f','#7a8f35',R,SA,'#8a5a83'].forEach((f,i)=>{const x=-72+i*36;ciz('#888',3,x,-194,x,-250);const d=Math.sin(T*3+i)*3;cok(f,x+2,-250,x+28,-247+d,x+28,-230+d,x+2,-232)})},
   astronot(){kut(-110,-90,86,90,4,'#e9ecf5');c.fillStyle='#c9ccd8';c.beginPath();c.arc(-67,-90,43,Math.PI,0);c.fill();ciz('#6d748c',4,-67,-128,-48,-152);kut(-82,-50,30,50,2,N);kut(0,-10,130,10,2,'#6d748c');ciz(R,5,112,-6,112,-210);ciz(R,5,96,-6,96,-210);for(let i=0;i<7;i++)ciz(R,3,96,-14-i*28,112,-34-i*28);ciz(R,4,96,-120,66,-120);yer(48,-10,1.05,()=>roket(Math.sin(T*.8)>.6))},
   pilot(){kut(-150,-6,330,8,2,'#6d748c');kut(-120,-190,34,190,3,'#dfe3ee');cok(N,-138,-232,-68,-232,-78,-190,-128,-190);kut(-130,-222,54,18,2,'#bcd3f5');ciz(R,3,-103,-232,-103,-262);dai(-103,-264,4,Math.sin(T*5)>0?'#ff5a3c':R);yer(70,-44,.9,()=>ucak(0))}};
  return{sehir:true,git:yuru,
   down(a,b){const w=a+kam();let k=Object.keys(MESLEK).find(k=>Math.abs(MESLEK[k].x-w)<130&&b>150&&b<Z+30);if(k)yuru(k);else{git=null;hedef=kis(w,60,EN-60)}},
   key(k,on){tus=k=='ArrowRight'?(on?1:0):k=='ArrowLeft'?(on?-1:0):tus;if(tus){hedef=git=null}if(on&&(k=='Enter'||k==' ')){const y=Object.keys(MESLEK).find(q=>Math.abs(MESLEK[q].x-x)<120);if(y)yuru(y)}},
   update(dt){const v=git?520:300;if(tus)x=kis(x+tus*300*dt,60,EN-60),yon=tus;else if(hedef!=null){const f=hedef-x;yon=Math.sign(f)||yon;x+=kis(f,-v*dt,v*dt);if(Math.abs(hedef-x)<1){hedef=null;if(git){const g=git;sonYer=x;git=null;gir(g);return}}}
    for(const p of insanlar){p.a+=p.v*dt;if(p.a>EN+40)p.a=-40;if(p.a<-40)p.a=EN+40}},
   draw(){const k=kam();gok('#cfe0f7','#f7f0e2');dai(W*.8-k*.03,92,34,'#ffd37a');
    for(let i=0;i<9;i++)bulut(((i*330+T*9-k*.2)%2900+2900)%2900-120,70+i*53%90,.8+i%3*.2,'#fff');
    tepe('#c5d6bd',360,24,.006,k*.3);tepe('#a9c4a2',398,16,.009,k*.55);
    c.save();c.translate(-k,0);kut(0,Z-6,EN,H,0,'#b9cda9');kut(0,Z+22,EN,52,0,'#6d748c');for(let i=0;i<EN;i+=70)kut(i,Z+46,34,4,2,'#fff');
    const u=(T*90)%(EN+900)-400;yer(u,150+Math.sin(T)*8,.5,()=>ucak(0));
    for(const a of[60,190,510,560,880,1255,1610,1950,2320,2740,3170])agac(a,Z,1+a%3*.12);
    for(const k in bina)yer(MESLEK[k].x,Z,1,bina[k]);
    for(const q in MESLEK){const m=MESLEK[q],y=Z-({hakim:245,doktor:256,mimar:314,arkeolog:155,buyukelci:282,pilot:170,astronot:240}[q]||290)-Math.sin(T*2.2+m.x)*4;c.font='800 19px "Plus Jakarta Sans",sans-serif';const w=c.measureText(m.ad).width+30;kut(m.x-w/2,y-24,w,36,18,N);cok(N,m.x-7,y+10,m.x+7,y+10,m.x,y+20);yaz(m.ad,m.x,y+1,19,'#fff')}
    for(const p of insanlar)insan(p.a,Z+12,.95,p.f,{yuru:1,faz:p.z,bak:Math.sign(p.v)});
    for(let i=0;i<4;i++){const s=i%2?-1:1,a=((T*(70+i*14)*s+i*640)%(EN+200)+EN+200)%(EN+200)-100;yer(a,Z+(s>0?66:42),1,()=>{kut(-34,-22,68,18,6,[R,'#fff',N,SA][i]);kut(-18,-36,38,18,6,'#cfdcf2');dai(-18,-4,7,INK);dai(18,-4,7,INK)})}
    insan(x,Z+18,1.35,R,{yuru:tus||hedef!=null,bak:yon,kol:hedef==null&&!tus?1.1+Math.sin(T*5)*.3:0});
    c.restore()}}
}

/* ---- pilot ---- */
function ucak(d){yer(0,0,1,()=>{cok('#d4d9e8',-22,-4,-58,-34,-40,-34,8,-6);kut(-70,-16,140,30,15,'#fff');cok(N,-70,-6,-88,-40,-66,-40,-46,-14);cok(N,-60,6,-84,14,-74,14,-46,8);for(let i=0;i<6;i++)kut(-38+i*14,-8,7,8,3,'#8fb0e6');c.fillStyle='#8fb0e6';c.beginPath();c.moveTo(52,-10);c.quadraticCurveTo(66,-6,66,2);c.lineTo(50,0);c.fill();ciz(R,3,-60,7,62,7);cok('#b9c1d8',2,4,-40,40,-20,40,34,6)},d)}
function pilot(bit){
  let y=230,ty=230,yol=0,carp=0,sars=0,once=0,inis=0,b=[],tus=0,yag=Array.from({length:60},()=>[Math.random(),Math.random()]);const SURE=30,PX=()=>Math.min(170,W*.27);
  return{basla(){soyle('Kara bulutlardan kaç.');ilerle(0)},hedef:()=>({y,b,PX:PX()}),
   move(a,q){ty=kis(q,50,H-120)},down(a,q){ty=kis(q,50,H-120)},key(k,on){tus=k=='ArrowUp'?(on?-1:0):k=='ArrowDown'?(on?1:0):tus},
   update(dt){sars=Math.max(0,sars-dt);if(tus)ty=kis(ty+tus*330*dt,50,H-120);
    if(yol<SURE){yol+=dt;ilerle(yol/SURE);y+=(ty-y)*Math.min(1,dt*5);once-=dt;if(once<0&&yol<SURE-3){once=rnd(.85,1.25);b.push({x:W+70,y:Math.random()<.4?kis(y+rnd(-40,40),70,H-140):rnd(70,H-140),s:rnd(.75,1.1),g:0})}
     for(const o of b){o.x-=(W<500?190:270)*dt;if(!o.g&&Math.hypot((o.x-PX())/(62+38*o.s),(o.y-y)/(12+24*o.s))<.92){o.g=1;carp++;sars=.5;soyle('Sarsıldık! Yolculara “kemerlerinizi bağlayın” dedin.')}}b=b.filter(o=>o.x>-90)}
    else{if(!inis)soyle('Fırtına bitti. Piste iniyorsun.');inis+=dt;y+=(H-78-y)*Math.min(1,dt*1.3);if(inis>4.2)bit(carp?`Uçağı indirdin. Yolda ${carp} kez sarsıldınız ama 120 yolcunun hepsi iyi.`:'Uçağı hiç sarsmadan indirdin. 120 yolcu seni alkışladı.')}},
   draw(){const f=kis((yol-SURE+4)/4,0,1);gok(f>.5?'#a9c6ee':'#4b5788',f>.5?'#f7e6cf':'#8d99c4');c.globalAlpha=f;dai(W*.78,110,34,'#ffd37a');c.globalAlpha=1;
    for(let i=0;i<7;i++)bulut(((i*260-yol*60)%1900+1900)%1900-120,60+i*71%240,1,f>.5?'#d9e4f4':'#6a76a8');
    tepe('#56738a',430,26,.007,yol*70);tepe('#4b6a55',476,16,.011,yol*150);
    if(inis){const a=Math.max(0,W-inis*W*.55);kut(a,H-52,W,52,0,'#5d6478');for(let i=0;i<14;i++)kut(a+i*80-(inis*200)%80,H-28,40,5,2,'#fff')}
    if(f<1){c.globalAlpha=1-f;for(const[a,q]of yag){const px=((a*W-T*160)%W+W)%W,py=(q*H+T*620)%H;ciz('rgba(255,255,255,.35)',1.5,px,py,px-5,py+16)}c.globalAlpha=1}
    for(const o of b){if((T*1.7+o.s*9)%2<.18)yer(o.x,o.y+20,o.s,()=>cok('#ffd84d',6,0,-10,28,2,28,-6,54,16,20,4,20));bulut(o.x,o.y,o.s*1.25,'#2b3150')}
    const sy=sars&&!SAKIN?Math.sin(T*60)*sars*14:0;yer(PX()+(inis>2?Math.min(80,(inis-2)*40):0),y+sy,.8,()=>ucak(kis((ty-y)*.004,-.35,.35)*(inis?0:1)))}}
}

/* ---- hâkim ---- */
function hakim(bit){
  const D=[['Ayşe’yi dinle',.17,'Ayşe: “Bu bisikleti dedem doğum günümde aldı. Geçen ay kapımızın önünden kayboldu.”'],['Kerem’i dinle',.83,'Kerem: “Pazarda bir adamdan aldım. Biriktirdiğim bütün parayı verdim, çalıntı olduğunu bilmiyordum.”'],['Faturaya bak',.36,'Faturada Ayşe’nin dedesinin adı ve bisikletin seri numarası yazıyor.'],['Bisikleti incele',.5,'Gidonun altındaki seri numarası faturadakiyle aynı.'],['Tanığı dinle',.66,'Komşu: “Kerem’i pazarda gördüm, para verip aldı. Satan adamı tanımıyorum.”']];
  let bak=new Set(),son=-1,karar=0,k=0;const Y=[400,400,360,388,400];
  const sor=()=>{const l=D.map((d,i)=>[d[0],()=>dinle(i)]).filter((_,i)=>!bak.has(i));if(bak.size>=4)l.unshift(['Kararımı verdim',()=>ver()]);secenek(l,innerWidth>600)};
  const dinle=i=>{if(k||bak.has(i))return;bak.add(i);son=i;ilerle(bak.size/6);soyle(D[i][2]);if(bak.size==5)setTimeout(()=>{if(sahne===ben&&!k)ver()},2600);sor()};
  const ver=()=>{if(k)return;k=1;soyle('Herkes ayağa kalktı. Kararın ne?');secenek([['Bisiklet Ayşe’nin',()=>vur(1)],['Bisiklet Kerem’de kalsın',()=>vur(2)],['Ayşe’nin, Kerem’in parasını satıcı ödesin',()=>vur(3)]])};
  const vur=n=>{if(karar)return;karar=n;k=2;secenek([]);ilerle(1);soyle('Karar açıklandı.');t=0};let t=0;
  const SON=['','Bisiklet Ayşe’ye döndü. Kerem parasını kaybettiği için üzgün ayrıldı, ama faturanın ne işe yaradığını artık biliyor.','Bisiklet Kerem’de kaldı. Ayşe’nin faturası olduğu için ailesi karara itiraz etti, dosya bir üst mahkemeye gidecek.','Bisiklet Ayşe’ye döndü, Kerem’in parası için satıcı aranıyor. İkisi salondan birlikte çıktı.'];
  const ben={basla(){ilerle(0);soyle('İki çocuk aynı bisikletin kendisine ait olduğunu söylüyor. Önce dinle, sonra karar ver.');sor()},
   coz(){const l=[...sec.querySelectorAll('button')],b=k?l.at(-1):l[0];b&&b.click()},
   down(a,b){const i=D.findIndex((d,i)=>Math.abs(d[1]*W-a)<Math.max(30,W*.075)&&b>Y[i]-120&&b<Y[i]+30);if(i>=0)dinle(i)},
   update(dt){if(karar){t+=dt;if(t>2.6)bit(SON[karar])}},
   draw(){gok('#e9dcc6','#f6eee0');for(let i=0;i<W/120+1;i++){kut(i*120+30,60,14,330,2,'#dbc9ab');kut(i*120+24,52,26,10,2,'#dbc9ab')}
    kut(0,410,W,H,0,'#b98a5e');kut(0,404,W,8,0,'#8f6440');yer(W/2,96,W<500?.9:1.1,()=>{ciz(SA,6,0,-30,0,44);ciz(SA,5,-54,-20,54,-20);const s=Math.sin(T*1.2)*5;for(const[a,q]of[[-54,s],[54,-s]]){ciz(SA,2,a,-20,a-18,16+q);ciz(SA,2,a,-20,a+18,16+q);c.fillStyle=SA;c.beginPath();c.arc(a,16+q,22,0,Math.PI);c.fill()}kut(-20,42,40,7,3,SA)});
    insan(W/2,262,2.1,INK,{is:'hakim',kol:karar?(t<.9?1.2-Math.abs(Math.sin(t*7))*1.4:-.2):0});kut(W/2-120,222,240,96,6,'#7a4a2b');kut(W/2-132,212,264,14,4,'#935b36');
    yer(W/2+84,212,1,()=>{kut(-16,-6,32,6,2,'#5b3218');c.rotate(karar&&t<.9?-.9+Math.abs(Math.cos(t*7))*.9:-.1);kut(-34,-15,40,5,2,'#5b3218');kut(-4,-23,16,20,3,'#5b3218')});
    const s=W<500?1.5:1.9,m=karar==0?1:0;insan(D[0][1]*W,Y[0]+34,s,R,{ten:TEN,yuz:karar==2?-1:karar?1:-1,bak:1,faz:1});insan(D[1][1]*W,Y[1]+34,s,N,{ten:TEN,yuz:karar>1?1:-1,bak:-1,faz:2});insan(D[4][1]*W,Y[4]+34,s*.92,YE,{ten:TEN,bak:-1,faz:3});
    yer(D[2][1]*W,Y[2]+20,W<500?.8:1.1,()=>{kut(-18,-46,36,48,2,'#fff');for(let i=0;i<4;i++)kut(-12,-38+i*9,i==3?14:24,3,1,'#9aa3c4');dai(8,-6,5,R)});
    yer(D[3][1]*W,Y[3]+34,W<500?.8:1.15,()=>{for(const a of[-26,26]){c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.arc(a,-18,17,0,TAU);c.stroke();for(let i=0;i<4;i++){const q=i*Math.PI/4;ciz('#9aa3c4',1,a-Math.cos(q)*15,-18-Math.sin(q)*15,a+Math.cos(q)*15,-18+Math.sin(q)*15)}}ciz(R,4,-26,-18,-12,-44,16,-44,0,-18,-26,-18);ciz(R,4,0,-18,-14,-48);ciz(R,4,26,-18,14,-52,22,-56);ciz(INK,5,-22,-50,-8,-50)});
    if(!k&&!sahne.bekle)D.forEach((d,i)=>{const x=d[1]*W,y=Y[i]-(i==2?52:i==3?50:72)-(W<500?0:22)-Math.sin(T*3+i)*3;if(bak.has(i)){dai(x,y,11,KO);ciz('#fff',3,x-5,y,x-1,y+4,x+5,y-4)}else{dai(x,y,13,'#fff');yaz('?',x,y+6,17,R)}})}};
  return ben}

/* ---- mimar ---- */
function mimar(bit){
  const KAT=7,KH=40,Z=478;let tur=null,k=[],x=0,dus=null,t=0,dev=0,duser=[],son=0,tam=0;const BW=()=>Math.min(230,W*.5),RN={Kütüphane:R,Okul:N,Müze:KO};
  const sallan=()=>W/2+Math.sin(t*(1.15+k.length*.13))*Math.min(260,W/2-BW()*.35),ust=()=>Z-k.length*KH;
  const birak=()=>{if(!tur||dus||son||k.length>=KAT)return;dus={x:sallan(),y:128,v:0}};
  return{basla(){ilerle(0);soyle('Bu bina ne olsun?');secenek(Object.keys(RN).map(a=>[a,()=>{tur=a;t=0;soyle('Vinç tam ortadayken dokun, katı bırak.');secenek([['Katı bırak',birak]])}]))},
   coz(){if(!tur)sec.querySelector('button').click();else if(Math.abs(sallan()-(k.at(-1)??W/2))<14)birak()},
   down(){birak()},key(q,on){if(on&&(q==' '||q=='Enter'))birak()},ist:()=>k.length,
   update(dt){t+=dt;duser.forEach(d=>{d.v+=900*dt;d.y+=d.v*dt;d.r+=d.d*dt});duser=duser.filter(d=>d.y<H+80);
    if(dus){dus.v+=1300*dt;dus.y+=dus.v*dt;if(dus.y>=ust()-KH){const o=k.at(-1)??W/2,f=dus.x-o;if(Math.abs(f)>BW()*.42){dev++;duser.push({x:dus.x,y:dus.y,v:-120,r:0,d:Math.sign(f)*2});soyle('Kat kaydı, yerine oturmadı. Bir daha dene.')}else{const iyi=Math.abs(f)<9;if(iyi)tam++;k.push(iyi?o:dus.x);ilerle(k.length/KAT);soyle(k.length==KAT?'Çatı da yerinde!':iyi?'Tam yerine oturdu!':`${k.length}. kat tamam, ${KAT-k.length} kat kaldı.`);if(k.length==KAT){son=.01;secenek([])}}dus=null}}
    if(son){son+=dt;if(son>3.4)bit(`${tur} açıldı! ${tam>=4?'Katların çoğu milim milim oturdu.':dev?'Birkaç kat kaydı ama vazgeçmedin.':'Biraz eğri büğrü ama ayakta, hem de kendine has.'} Her gün yüzlerce insan senin çizdiğin kapıdan geçecek.`)}},
   draw(){gok('#cfe0f7','#f9ead2');dai(W*.14,96,28,'#ffd37a');for(let i=0;i<5;i++)bulut((i*260+T*8)%(W+240)-120,90+i*47%120,.8,'#fff');c.globalAlpha=.55;for(let i=0;i<W/70+1;i++){const h=70+i*53%130;kut(i*70-10,Z-h,58,h,2,'#a9b9d8')}c.globalAlpha=1;
    kut(0,Z,W,H,0,'#b9cda9');kut(W/2-BW()/2-26,Z-5,BW()+52,12,3,'#8d94ab');const bw=BW(),f=tur?RN[tur]:R;
    const kat=(x,y,i)=>{kut(x-bw/2,y,bw,KH,2,i%2?'#fbf3e4':'#efe3cc');kut(x-bw/2,y+KH-5,bw,5,0,f);const n=Math.max(3,bw/42|0);for(let j=0;j<n;j++)if(!(i==0&&j==(n>>1)))kut(x-bw/2+bw/n*(j+.5)-9,y+7,18,20,2,son&&son*9>i+j*.4?'#ffe08a':'#bcd3f5');else kut(x-12,y+4,24,KH-4,2,f)};
    k.forEach((x,i)=>kat(x,Z-(i+1)*KH,i));
    if(son){const X=k.at(-1),y=Z-KAT*KH,p=yum(kis(son/.7,0,1));c.save();c.translate(0,-(1-p)*140);cok(f,X-bw/2-12,y,X,y-46,X+bw/2+12,y);c.restore();if(son>1){const q=tur.toLocaleUpperCase('tr');c.font='800 17px "Plus Jakarta Sans",sans-serif';const w=c.measureText(q).width+22;kut(k[0]-w/2,Z-KH-14,w,26,5,INK);yaz(q,k[0],Z-KH+5,17,'#fff')}for(let i=0;i<5;i++)insan(k[0]+(i%2?1:-1)*Math.max(8,190-son*60+i*26),Z+16,1,[R,N,YE,'#8a5a83',SA][i],{ten:TEN,yuru:1,faz:i});if(!SAKIN)for(let i=0;i<26;i++)kut((i*97)%W,(son*190+i*61)%H,7,11,1,[R,N,SA,YE][i%4])}
    else{const vx=tur?sallan():W/2;ciz(SA,9,0,46,W,46);for(let i=0;i<W/30;i++)ciz(SA,2,i*30,46,i*30+15,34,i*30+30,46);kut(vx-20,38,40,18,4,INK);if(tur&&!dus){ciz(INK,2,vx,56,vx-bw*.3,128);ciz(INK,2,vx,56,vx+bw*.3,128);kat(vx,128,k.length);const o=k.at(-1)??W/2;c.globalAlpha=.28;kut(vx-bw/2,ust()-4,bw,4,0,Math.abs(vx-o)<14?KO:INK);c.globalAlpha=1}if(dus)kat(dus.x,dus.y,k.length)}
    duser.forEach(d=>yer(d.x,d.y,1,()=>kut(-bw/2,0,bw,KH,2,'#efe3cc'),d.r));if(!son)insan(W<500?34:W/2-bw/2-90,Z+22,W<500?1.4:2,N,{is:'mimar',bak:1,kol:.8+Math.sin(T*2)*.2})}}
}

/* ---- büyükelçi ---- */
function buyukelci(bit){
  let g=[35,35],gg=[35,35],tur=0,bekle=0,son=0,kon=-1,imza=false;
  const TUR=[['İki ülke aynı nehri paylaşıyor ve kavgalı. Önce ne yaparsın?',-1,[['Yalnız Kuzey’le görüş',25,-5,'Kuzey memnun. Güney “Bizi neden çağırmadınız?” diyor.'],['Yalnız Güney’le görüş',-5,25,'Güney memnun. Kuzey “Bizi neden çağırmadınız?” diyor.'],['İkisini aynı masaya çağır',15,15,'İkisi de masada. Hâlâ surat asıyorlar ama geldiler.']]],
   ['Kuzey: “Baraj yapacağız, suyu tutmamız gerek.”',0,[['Su sizde kalsın',30,-35,'Güney dosyalarını topluyor: “Tarlalarımız kurur!”'],['Kışın biriktirin, yazın bırakın',20,22,'İki taraf da not almaya başladı.'],['Baraj yapmayın',-35,25,'Kuzey ayağa kalktı: “Elektriğimiz ne olacak?”']]],
   ['Güney: “Yazın suyu bırakacaklarını nereden bileceğiz?”',1,[['Suyu birlikte ölçün',16,26,'Ortak ölçüm fikri ikisinin de hoşuna gitti.'],['Söz verdiler, yeter',8,-20,'Güney başını sallıyor: “Söz yetmez.”'],['Sözünü tutmayan ceza ödesin',-12,20,'Güney rahatladı, Kuzey biraz gerildi.']]],
   ['Görüşme tıkandı, heyetler yorgun. Son hamlen ne?',-1,[['Bir gün ara ver',18,18,'Ertesi sabah herkes daha sakin geldi.'],['Nehre ortak bir köprü öner',24,24,'Haritanın üstüne birlikte eğildiler.']]]];
  const iyi=()=>gg[0]>=65&&gg[1]>=65,sor=()=>{kon=TUR[tur][1];soyle(TUR[tur][0]);secenek(TUR[tur][2].map(o=>[o[0],()=>sec_(o)]))};
  const sec_=o=>{if(bekle||son)return;gg=[kis(gg[0]+o[1],0,100),kis(gg[1]+o[2],0,100)];kon=-1;soyle(o[3]);secenek([]);bekle=.01;tur++;ilerle(Math.min(1,tur/3))};
  return{basla(){ilerle(0);sor()},coz(){sec.querySelectorAll('button')[1]?.click()},
   update(dt){g=g.map((v,i)=>v+(gg[i]-v)*Math.min(1,dt*4));if(bekle){bekle+=dt;if(bekle>2.5){bekle=0;if(tur==3&&!iyi())sor();else if(tur>=3){imza=gg[0]>=55&&gg[1]>=55;son=.01;soyle(imza?'İki taraf da imzaladı!':'Bugün imza çıkmadı.')}else sor()}}
    if(son){son+=dt;if(son>3)bit(imza?'Anlaşma imzalandı. Kuzey elektriğini üretecek, Güney tarlasını sulayacak. Kimse istediğinin hepsini almadı ama ikisi de kazandı.':'Bugün imza çıkmadı ama kapıyı kapatmadın. Heyetler gelecek hafta yeniden buluşacak. Diplomaside bu da bir adımdır.')}},
   draw(){gok('#e4e8f3','#f7f3ea');for(let i=0;i<3;i++){const x=W*(i+.5)/3,w=Math.min(130,W*.26);kut(x-w/2,54,w,150,4,'#fff');kut(x-w/2+7,61,w-14,136,2,'#bcd8ee');c.save();c.beginPath();c.rect(x-w/2+7,61,w-14,136);c.clip();dai(x-w*.3,206,46,'#8fb58b');dai(x+w*.3,210,56,'#a9c4a2');bulut(x+Math.sin(T*.3+i)*20,96,.5,'#fff');c.restore()}
    kut(0,430,W,H,0,'#a33f35');kut(0,424,W,8,0,'#7d2d26');const bay=(x,a,b)=>{ciz('#a98242',5,x,424,x,228);dai(x,224,6,SA);const d=Math.sin(T*2+x)*4;cok(a,x,232,x+50,238+d,x+46,284+d,x,278);cok(b,x+18,234+d*.4,x+34,236+d*.6,x+32,282+d*.7,x+17,280+d*.4)};bay(W<500?8:W*.12,'#2f6f8f','#fff');bay(W<500?W-54:W*.88-50,'#7a8f35','#ffe08a');
    const s=W<500?1.8:2.5,sm=son&&imza?Math.min(1,son):0,ax=W*(W<500?.22:.27)+sm*W*.08,bx=W-ax;const ki=(x,f,i)=>{insan(x,410-(kon==i?Math.abs(Math.sin(T*6))*5:0),s,f,{ten:i?'#c98d62':TEN,yuz:g[i]>=50?1:-1,bak:i?-1:1,kol:0,faz:i*2})};ki(ax,'#2f6f8f',0);ki(bx,'#7a8f35',1);insan(W/2,400,s,'#3a3f52',{is:'buyukelci',kol:bekle?.6+Math.sin(T*8)*.4:0});
    kut(W*.08,392,W*.84,22,8,'#7a4a2b');kut(W*.08+20,412,W*.84-40,70,4,'#5b3218');
    yer(W/2,388,1,()=>{kut(-44,-6,88,10,2,'#fff');ciz('#5a9bd0',3,-34,-2,-14,1,6,-3,34,0);if(son&&imza){ciz(N,2,-30,2,-22,-3,-16,2);ciz(R,2,14,2,20,-3,28,2)}});
    [[ax,'Kuzey','#2f6f8f'],[bx,'Güney','#7a8f35']].forEach(([x,a,f],i)=>{const w=W<500?104:150;kut(x-w/2,440,w,46,10,'#fff');yaz(a+'’in güveni',x,458,W<500?12:14,INK);kut(x-w/2+10,466,w-20,10,5,'#e6e3da');kut(x-w/2+10,466,(w-20)*g[i]/100,10,5,g[i]>=65?KO:f)});
    if(kon>=0){const x=kon?bx:ax,y=410-58*s;kut(x-24,y-32,48,28,12,'#fff');cok('#fff',x-6,y-6,x+8,y-6,x,y+6);for(let i=0;i<3;i++)dai(x-12+i*12,y-18+Math.sin(T*7+i)*2.5,3.4,INK)}
    if(son&&imza&&!SAKIN)for(let i=0;i<28;i++)kut((i*83)%W,(son*170+i*57)%H,7,11,1,[R,N,SA,YE][i%4])}}
}

/* ---- doktor ---- */
const HAS=[{ad:'Deniz, 9 yaşında',b:3.5,f:'#8fc1d6',der:'“Yutkunurken çok acıyor.”',sorun:'bogaz',bul:'Boğazı kıpkırmızı. Test yapıldı, iltihap var. Ne yaparsın?',ilac:'İlaç yaz'},
 {ad:'Ayşe teyze',b:4.3,f:'#c9b6d9',der:'“Merdivenden düştüm, çantamı bile kaldıramıyorum.”',sorun:'kol',bul:'Kolu şişmiş. Röntgende kırık görünüyor. Ne yaparsın?',ilac:'Alçıya al'},
 {ad:'Murat Bey',b:4.5,f:'#a9d1b4',der:'“Karnım çok ağrıyor, yürüyemiyorum.”',sorun:'karin',bul:'Karnının sağ altı çok hassas. Apandisi iltihaplanmış, bekleyemez.',ilac:'Ameliyata al'}];
const HNOK={bogaz:[0,-31,'Boğazına bak','Boğazı temiz.'],kalp:[4,-23,'Kalbini dinle','Kalbi düzenli atıyor.'],karin:[-3,-12,'Karnına bak','Karnı yumuşak, acımıyor.'],kol:[19,-14,'Koluna bak','Kolunu rahatça oynatıyor.']};
function doktor(bit){
  let i=0,bak={},el=null,bul=0,iyi=0,gel=0,yan=0,ame=0,dikis=0,nabiz=0,iska=0,vur=0,son=0;const DK=6,TUR=1.35;
  const s=()=>HAS[i].b*(W<500?1:1.18),ox=()=>W*(W<500?.6:.52),OY=432,nk=k=>[ox()+HNOK[k][0]*s(),OY-4*s()+HNOK[k][1]*s()];
  const nok=()=>secenek(Object.keys(HNOK).filter(k=>!bak[k]).map(k=>[HNOK[k][2],()=>bakis(k)])),yeni=()=>{bak={};bul=iyi=gel=0;el=null;soyle(`${HAS[i].ad}: ${HAS[i].der}`);nok()};
  const bakis=k=>{if(bul||iyi||ame||bak[k])return;bak[k]=1;el={k,t:0};if(k==HAS[i].sorun){bul=1;soyle(HAS[i].bul);secenek(kar(HAS.map(h=>h.ilac)).map(a=>[a,()=>ver(a)]))}else{soyle(HNOK[k][3]);nok()}};
  const ver=a=>{if(iyi||ame)return;if(a!=HAS[i].ilac){yan++;soyle(`“${a}” bu hastaya iyi gelmez. Bulduğun şeyi düşün.`);return}secenek([]);if(i==2){ame=1;nabiz=0;soyle('Ameliyathanedesin. Halka daralıp çizgiye değince dokun, dikişi at.');secenek([['Dikiş at',dik]])}else{iyi=.01;soyle(i?'Alçı tamam. Altı hafta dinlenecek.':'İlacını yazdın. Birkaç güne toparlar.')}};
  const faz=()=>nabiz/TUR%1,dik=()=>{if(!ame||son||sahne.bekle)return;const f=faz();if(f>.7&&f<.98){dikis++;vur=.4;nabiz=0;ilerle(2/3+dikis/DK/3);soyle(dikis<DK?`Güzel. ${DK-dikis} dikiş kaldı.`:'Bitti. Kalbi düzenli atıyor.');if(dikis==DK){son=.01;secenek([])}}else{iska++;soyle(f<=.7?'Biraz erken. Halkayı bekle.':'Biraz geç kaldın. Sıradakini yakala.')}};
  return{basla(){ilerle(0);yeni()},coz(){if(ame){if(faz()>.74&&faz()<.92)dik()}else if(gel>=1&&!iyi){bakis(HAS[i].sorun);ver(HAS[i].ilac)}},
   down(a,b){if(ame)return dik();const k=Object.keys(HNOK).map(k=>[k,Math.hypot(nk(k)[0]-a,nk(k)[1]-b)]).sort((x,y)=>x[1]-y[1])[0];if(k[1]<30)bakis(k[0])},key(k,on){if(on&&ame&&(k==' '||k=='Enter'))dik()},
   update(dt){gel=Math.min(1,gel+dt*1.5);vur=Math.max(0,vur-dt);if(el)el.t+=dt;if(ame&&!son)nabiz+=dt;if(iyi){iyi+=dt;if(iyi>2.2){i++;ilerle(i/3);yeni()}}if(son){son+=dt;if(son>2.6)bit(`Üç hastan da iyileşiyor. ${iska>2?'Dikişte acele etmedin, her birini yerine oturtana kadar denedin.':'Ameliyatta elin hiç titremedi.'} Murat Bey uyanınca ilk seni sordu.`)}},
   draw(){if(ame){gok('#0f3a44','#1b5661');dai(W/2,-30,130,'#e9f6f4');c.globalAlpha=.1;cok('#fff',W/2-120,60,W/2+120,60,W*.98,H,W*.02,H);c.globalAlpha=1;
     kut(0,190,W,H,0,'#3f8f86');for(let k=0;k<6;k++)ciz('#377f77',3,W*k/5-40,200,W*k/5+20,H);const x0=W/2-Math.min(230,W*.4),gx=Math.min(460,W*.8)/(DK);kut(x0-14,262,Math.min(460,W*.8)+28,150,26,'#f0c6a4');ciz('#b5654c',4,x0+8,338,x0+gx*DK-8,338);
     for(let k=0;k<dikis;k++){const x=x0+gx*(k+.5);ciz(INK,3,x-7,322,x+7,354);ciz(INK,3,x+7,322,x-7,354)}
     if(!son){const x=x0+gx*(dikis+.5),f=faz(),ok=f>.7&&f<.98;c.lineWidth=4;c.strokeStyle='#fff';c.beginPath();c.arc(x,338,24,0,TAU);c.stroke();c.lineWidth=6;c.strokeStyle=ok?'#2fbf71':SA;c.beginPath();c.arc(x,338,24+70*(1-Math.min(1,f/.84)),0,TAU);c.stroke();ciz('#dfe3ee',5,x+16,322,x+70,270);kut(x+58,250,20,28,8,'#e9f6f4')}
     const mw=Math.min(280,W*.6),mx=W<500?14:W/2-mw/2-150;kut(mx,84,mw,84,8,INK);c.strokeStyle='#2fe08a';c.lineWidth=2.5;c.beginPath();for(let q=0;q<=mw-20;q+=3){const p=((q/ (mw-20))*3+T*1.2)%1,yy=p>.4&&p<.46?-28:p>=.46&&p<.52?16:p>.62&&p<.7?-7:0;c.lineTo(mx+10+q,132+yy)}c.stroke();if(vur){c.globalAlpha=vur*2;yaz('✓',W/2+(W<500?90:110),146,54,'#2fe08a');c.globalAlpha=1}return}
    gok('#dcebf3','#f5f9fb');kut(0,OY-8,W,H,0,'#bcd0dc');kut(W*.05,64,Math.min(170,W*.36),110,6,'#fff');kut(W*.05+8,72,Math.min(170,W*.36)-16,94,3,'#bcd3f5');bulut(W*.05+60+Math.sin(T*.3)*16,124,.5,'#fff');yer(W-(W<500?58:130),116,1,()=>{kut(-44,-46,88,92,5,'#24365c');for(let q=0;q<4;q++){c.strokeStyle='#cfe0f7';c.lineWidth=3;c.beginPath();c.ellipse(0,-22+q*14,24-q*2,8,0,Math.PI*.1,Math.PI*.9);c.stroke()}ciz('#cfe0f7',4,0,-34,0,34)});
    const x=ox()+(1-yum(gel))*W;kut(ox()-(W<500?100:170),OY-62,W<500?215:340,18,6,'#fff');kut(ox()-(W<500?100:170),OY-46,W<500?215:340,34,3,'#9db7c8');
    const h=HAS[i],acik=!iyi;yer(x,OY,s(),()=>{const o={ten:i==1?'#dba982':TEN,yuz:acik?-1:1,bak:-1};insan(0,0,1,h.f,o);if(i==1){dai(0,-55,6,'#b9b9c4');c.fillStyle='#b9b9c4';c.beginPath();c.arc(0,-46,11.4,Math.PI,0);c.fill()}else{c.fillStyle=i?'#3a2a20':'#5b3a22';c.beginPath();c.arc(0,-46,11.4,Math.PI,0);c.fill()}ciz(h.f,5.5,9,-21,19,-13);if(iyi&&i==1){ciz('#fff',8,10,-21,20,-12);ciz('#fff',1.6,-6,-32,18,-10)}else dai(20,-12,3,i==1?'#dba982':TEN)});
    insan(W<500?W*.2:ox()-250,OY+34,W<500?2.4:3.1,N,{is:'doktor',bak:1,kol:.2+Math.sin(T*2)*.1});
    if(gel==1&&!iyi&&!sahne.bekle)for(const k in HNOK){const[a,b]=nk(k);if(bak[k]&&k!=h.sorun){dai(a,b,10,KO);ciz('#fff',3,a-4,b,a-1,b+3,a+5,b-4)}else{const p=(T*1.2)%1;c.globalAlpha=1-p;dai(a,b,10+p*14,'#fff');c.globalAlpha=1;dai(a,b,10,bak[k]?'#d8432f':'#fff');dai(a,b,6.5,bak[k]?'#fff':R)}}
    if(iyi)for(let q=0;q<6;q++){const p=iyi*.7-q*.1;if(p>0&&p<1){c.globalAlpha=1-p;yer(ox()+(q-2.5)*34,OY-190-p*80,1,()=>{dai(-6,-4,7,'#d8432f');dai(6,-4,7,'#d8432f');cok('#d8432f',-12.4,-1,12.4,-1,0,14)});c.globalAlpha=1}}}}
}

/* ---- astronot ---- */
function roket(ates){if(ates)for(let i=0;i<3;i++){const h=46+Math.sin(T*40+i)*14-i*12;cok([R,SA,"#fff3c4"][i],-15+i*4,0,15-i*4,0,0,h)}cok(R,-20,-8,-42,6,-20,-52);cok(R,20,-8,42,6,20,-52);c.fillStyle="#fff";c.beginPath();c.moveTo(-22,0);c.lineTo(-22,-110);c.quadraticCurveTo(-18,-160,0,-186);c.quadraticCurveTo(18,-160,22,-110);c.lineTo(22,0);c.fill();c.fillStyle=R;c.beginPath();c.moveTo(-17,-146);c.quadraticCurveTo(-10,-172,0,-186);c.quadraticCurveTo(10,-172,17,-146);c.fill();dai(0,-112,12,N);dai(0,-112,8,"#8fb0e6");kut(-22,-40,44,7,0,N)}
function astronot(bit){
  const G=4,D=[[0,-1],[1,0],[0,1],[-1,0]],p=Array.from({length:16},()=>({b:0,a:0,g:0,on:false})),gor=new Set([4]),yig=[4];
  while(yig.length){const q=yig.at(-1),x=q%G,y=q/G|0,s=kar([0,1,2,3]).find(d=>{const a=x+D[d][0],b=y+D[d][1];return a>=0&&b>=0&&a<G&&b<G&&!gor.has(b*G+a)});if(s==null){yig.pop();continue}const n=(y+D[s][1])*G+x+D[s][0];p[q].b|=1<<s;p[n].b|=1<<(s+2)%4;gor.add(n);yig.push(n)}
  p.forEach(t=>{t.a=t.g=1+(Math.random()*3|0)});
  let im=4,tus=false,bitti=0,ham=0,kalk=0,uc=0;const don=t=>{const r=t.a%4;return((t.b<<r)|(t.b>>(4-r)))&15};
  const ak=()=>{p.forEach(t=>t.on=false);const l=[4];p[4].on=true;while(l.length){const q=l.pop(),x=q%G,y=q/G|0,m=don(p[q]);D.forEach(([dx,dy],d)=>{const a=x+dx,b=y+dy,n=b*G+a;if(m>>d&1&&a>=0&&b>=0&&a<G&&b<G&&!p[n].on&&don(p[n])>>(d+2)%4&1){p[n].on=true;l.push(n)}})}};
  const say=()=>p.filter(t=>t.on).length,olc=()=>{const s=Math.min(76,(W-40)/4);return{s,x:W/2-s*2,y:H-s*4-26}};
  const cevir=k=>{if(bitti||uc<1||sahne.bekle)return;p[k].a++;ham++;ak();ilerle(say()/16);if(say()==16){bitti=.01;soyle('Enerji geri geldi! Dünya’dan alkış sesleri geliyor.')}else soyle(`${say()} parça bağlandı, ${16-say()} kaldı.`)};
  ak();return{hazir:()=>uc>=1,basla(){kalk=.01;soyle('3... 2... 1...')},coz(){const k=p.findIndex(t=>t.a%4&&don({b:t.b,a:t.a})!=t.b);if(k>=0)cevir(k)},
   down(a,b){tus=false;const o=olc(),x=Math.floor((a-o.x)/o.s),y=Math.floor((b-o.y)/o.s);if(x>=0&&y>=0&&x<4&&y<4)cevir(im=y*4+x)},
   key(k,on){if(!on)return;tus=true;const x=im%4,y=im/4|0;if(k=='ArrowLeft'&&x)im--;if(k=='ArrowRight'&&x<3)im++;if(k=='ArrowUp'&&y)im-=4;if(k=='ArrowDown'&&y<3)im+=4;if(k==' '||k=='Enter')cevir(im)},
   update(dt){if(uc<1){const o=kalk;kalk+=dt;if(o<1.6&&kalk>=1.6)soyle('Ateşleme! Kalkış başladı.');if(kalk>5.6){uc=1;ilerle(say()/16);soyle('İstasyondasın. Şimşek işaretli parçadan başla, kabloları bağla.')}return}uc+=dt;p.forEach(t=>t.g+=(t.a-t.g)*Math.min(1,dt*14));if(bitti){bitti+=dt;if(bitti>2.6)bit(`${ham} hamlede uzay istasyonunun enerjisini geri getirdin. Ekipteki herkes sana sarıldı, pencerede de Dünya duruyordu.`)}},
   draw(){if(uc<1){const h=Math.max(0,kalk-1.6),y=h*h*46,f=kis(y/420,0,1),k=!SAKIN&&kalk>1?Math.sin(T*50)*2.5:0;gok('#8fb8ee','#f7e2c4');c.globalAlpha=f;gok('#05081c','#1c2757');for(let i=0;i<60;i++)dai(i*137%W,(i*53+y*.6)%H,1.5,'#fff');c.globalAlpha=1;
     c.save();c.translate(0,y*1.5);tepe('#a9c4a2',430,16,.009);kut(0,462,W,H,0,'#8d94ab');for(let i=0;i<6;i++)ciz(R,5,W/2-86,462-i*44,W/2-62,440-i*44,W/2-86,418-i*44);ciz(R,6,W/2-90,466,W/2-90,190);ciz(R,6,W/2-60,466,W/2-60,190);ciz(R,6,W/2-60,300,W/2-24,300);c.restore();
     if(kalk>1)for(let i=0;i<16;i++){const q=(kalk*1.1+i*.13)%1;c.globalAlpha=(1-q)*(1-f);dai(W/2+(i%2?1:-1)*q*(90+i*13),462+y*1.5-q*20,18+q*34,'#fff');c.globalAlpha=1}
     yer(W/2+k,456-Math.min(y,150),1.15,()=>roket(kalk>1));if(kalk<1.6){yaz(String(3-Math.min(2,kalk/.54|0)),W<500?W-54:W*.72,250,96,N)}return}
    gok('#05081c','#1c2757');for(let i=0;i<70;i++){c.globalAlpha=.35+.6*Math.abs(Math.sin(T+i));dai(i*137%W,i*53%H,1.4,'#fff')}c.globalAlpha=1;
    c.save();const R0=W<500?150:260,ex=W*.86,ey=W<500?40:110;dai(ex,ey,R0*.62+9,'rgba(120,170,255,.22)');c.beginPath();c.arc(ex,ey,R0*.62,0,TAU);c.clip();c.fillStyle='#3f7fc4';c.fill();for(let i=0;i<7;i++){const q=((i*90+T*7)%(R0*2))-R0;elp(ex+q,ey+(i*61%R0)-R0*.5,34+i*5,17+i%3*8,'#5f9a63',i)}for(let i=0;i<4;i++)elp(ex+((i*130+T*12)%(R0*2))-R0,ey-R0*.4+i*50,60,7,'rgba(255,255,255,.6)');c.restore();
    const n=say(),ix=W<500?W*.36:W*.3;yer(ix,110+Math.sin(T*.8)*5,W<500?.62:1,()=>{kut(-150,-5,300,10,4,'#c9ccd8');for(let i=0;i<8;i++){const y=n>=(i+1)*2,x=[-148,-114,-80,-46,16,50,84,118][i];kut(x,-54,28,46,2,y?'#4f7fe0':'#2b3460');kut(x,8,28,46,2,y?'#4f7fe0':'#2b3460');if(y){ciz('#a9c6ff',1.5,x+14,-54,x+14,-8);ciz('#a9c6ff',1.5,x+14,8,x+14,54)}}kut(-34,-24,66,48,14,'#e9ecf5');for(let i=0;i<3;i++)dai(-18+i*18,0,6,n>=16?'#ffe08a':N)});
    const o=olc();kut(o.x-10,o.y-10,o.s*4+20,o.s*4+20,16,'#0f1433');
    p.forEach((t,k)=>{const x=o.x+k%4*o.s+o.s/2,y=o.y+(k/4|0)*o.s+o.s/2,h=o.s/2;kut(x-h+3,y-h+3,o.s-6,o.s-6,9,t.on?'#33407e':'#252d5a');yer(x,y,1,()=>{D.forEach(([dx,dy],d)=>{if(t.b>>d&1)ciz(t.on?SA:'#7f88b3',9,0,0,dx*(h-6),dy*(h-6))});dai(0,0,8,t.on?SA:'#7f88b3');if(t.on)D.forEach(([dx,dy],d)=>{if(t.b>>d&1){const q=(T*1.4+k*.13)%1;dai(dx*(h-6)*q,dy*(h-6)*q,3,'#fff')}})},t.g*Math.PI/2);
     if(k==4)yer(x,y,.62,()=>{dai(0,0,24,'#fff');cok(R,4,-20,-12,4,-1,4,-5,20,13,-5,2,-5)});if(tus&&k==im){c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.roundRect(x-h+3,y-h+3,o.s-6,o.s-6,9);c.stroke()}});
    if(W>640)yer(o.x-110,H-90+Math.sin(T*1.3)*10,1,()=>insan(0,0,2.4,N,{is:'astronot',bak:1,kol:.5+Math.sin(T*3)*.2}),-.12)}}
}

/* ---- arkeolog ---- */
const PARCA=[[-60,-72,60,-72,60,-38,20,-30,-8,-40,-60,-34],[-60,-34,-8,-40,4,-6,-14,14,-60,8],[-8,-40,20,-30,60,-38,60,6,22,16,-14,14,4,-6],[-60,8,-14,14,-4,40,-10,72,-60,72],[-14,14,22,16,60,6,60,72,-10,72,-4,40]],PMER=[[0,-52],[-30,-14],[28,-14],[-26,40],[22,42]];
function testi(){c.fillStyle='#c06a3f';c.beginPath();c.moveTo(-18,-66);c.lineTo(18,-66);c.quadraticCurveTo(12,-46,20,-36);c.bezierCurveTo(62,-14,46,44,22,66);c.lineTo(-22,66);c.bezierCurveTo(-46,44,-62,-14,-20,-36);c.quadraticCurveTo(-12,-46,-18,-66);c.fill();
  c.save();c.clip();kut(-60,-22,120,7,0,'#5b2e18');kut(-60,24,120,7,0,'#5b2e18');for(let i=-5;i<6;i++)cok('#f3d9b5',i*13-6,18,i*13,-8,i*13+6,18);kut(-60,-62,120,5,0,'#5b2e18');c.restore()}
const parca=i=>{c.save();c.translate(-PMER[i][0],-PMER[i][1]);c.beginPath();for(let k=0;k<PARCA[i].length;k+=2)c.lineTo(PARCA[i][k],PARCA[i][k+1]);c.closePath();c.clip();testi();c.restore()};
function arkeolog(bit){
  const UST=205,HU=14;let top_,kir,fx=W/2,fy=350,once=null,bitti=0,toz=[],ok={x:0,y:0},par=[],tas=[];
  function kurul(){top_=document.createElement('canvas');top_.width=W;top_.height=H-UST;const g=top_.getContext('2d');g.fillStyle='#b98a55';g.fillRect(0,0,W,H);for(let i=0;i<W*1.6;i++){g.fillStyle=['#a87a47','#c99b66','#96683a'][i%3];g.beginPath();g.arc(Math.random()*W,Math.random()*(H-UST),rnd(1,4),0,TAU);g.fill()}kir=new Set();
   const hu=kar([0,1,2,3,4,5]),w=(W-20)/3;par=PARCA.map((_,i)=>({x:10+w*(hu[i]%3+.5)+rnd(-1,1)*Math.max(0,w/2-56),y:UST+70+(hu[i]/3|0)*150+rnd(-14,14),d:rnd(-.6,.6),t:0}));tas=Array.from({length:9},()=>[rnd(20,W-20),rnd(UST+20,H-20),rnd(6,13)])}
  kurul();
  const fir=(x,y)=>{if(bitti||sahne.bekle)return;const g=top_.getContext('2d');const a=once||{x,y};g.globalCompositeOperation='destination-out';g.lineWidth=58;g.lineCap='round';g.beginPath();g.moveTo(a.x,a.y-UST);g.lineTo(x+.01,y-UST);g.stroke();const n=Math.ceil(Math.hypot(x-a.x,y-a.y)/10)||1;
   for(let i=0;i<=n;i++){const px=a.x+(x-a.x)*i/n,py=a.y+(y-a.y)*i/n;for(let u=-28;u<=28;u+=HU)for(let v=-28;v<=28;v+=HU)if(u*u+v*v<800)kir.add(((px+u)/HU|0)+','+((py+v)/HU|0))}
   if(y>UST)toz.push({x,y,vx:rnd(-60,60),vy:rnd(-90,-20),t:0});once={x,y};
   par.forEach((p,i)=>{if(p.t)return;let v=0,n=0;for(let a=-28;a<=28;a+=HU)for(let b=-28;b<=28;b+=HU){n++;if(kir.has(((p.x+a)/HU|0)+','+((p.y+b)/HU|0)))v++}if(v/n>.72){p.t=.01;const k=par.filter(q=>q.t).length;ilerle(k/5);soyle(k<5?`Bir parça buldun! ${5-k} parça kaldı.`:'Son parça da yerine oturuyor.')}})};
  let ew=W;return{boyut(){if(Math.abs(W-ew)>40&&!bitti){ew=W;kurul();ilerle(0)}},basla(){ilerle(0);soyle('Toprağı fırçala.')},fir,par:()=>par,
   down(a,b){once=null;fx=a;fy=b;fir(a,b)},move(a,b){fx=a;fy=b;if(fare.bas)fir(a,b)},up(){once=null},
   key(k,on){const v=on?1:0;if(k=='ArrowLeft')ok.x=-v;if(k=='ArrowRight')ok.x=v;if(k=='ArrowUp')ok.y=-v;if(k=='ArrowDown')ok.y=v;if(!ok.x&&!ok.y)once=null},
   update(dt){if(ok.x||ok.y){fx=kis(fx+ok.x*300*dt,10,W-10);fy=kis(fy+ok.y*300*dt,UST,H-10);fir(fx,fy)}par.forEach(p=>{if(p.t)p.t=Math.min(1,p.t+dt*1.1)});toz.forEach(q=>{q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=160*dt});toz=toz.filter(q=>q.t<.6);if(par.every(p=>p.t==1)){bitti+=dt;if(bitti>2.6)bit('Testiyi yeniden kurdun. Çok uzun zaman önce biri onunla su taşımıştı, şimdi hikâyesi sende.')}},
   draw(){gok('#ffe3b8','#fbeedd');dai(W*.84,54,26,'#ffb45c');tepe('#dcb98a',178,14,.008);yer(W*.1,UST,.75,()=>{ciz('#7a5a3e',4,0,-90,0,-104);cok('#f3e8cf',-62,0,-50,-54,0,-92,50,-54,62,0);cok('#d6c49c',0,-92,50,-54,62,0,34,0);cok('#5b4630',-16,0,-2,-66,14,0);ciz(R,3,-50,-54,0,-92,50,-54)});insan(W<500?W*.2:W*.26,UST+2,1.6,R,{is:'arkeolog',bak:1,kol:-.4+Math.sin(T*3)*.2});
    kut(0,UST,W,H,0,'#7d5a35');for(const[x,y,r]of tas)elp(x,y,r*1.3,r,'#6b4b2b');par.forEach((p,i)=>{if(!p.t)yer(p.x,p.y,.8,()=>parca(i),p.d)});c.drawImage(top_,0,UST,W,H-UST);
    const vx=W*.55,vy=106;if(bitti){c.save();c.translate(vx,vy);c.rotate(T*.3);for(let i=0;i<10;i++){c.rotate(TAU/10);cok('rgba(255,255,255,.55)',0,0,-14,-150,14,-150)}c.restore()}
    c.globalAlpha=.16;yer(vx,vy,1.15,()=>{testi()});c.globalAlpha=1;
    par.forEach((p,i)=>{if(p.t){const e=yum(p.t);yer(p.x+(vx+PMER[i][0]*1.15-p.x)*e,p.y+(vy+PMER[i][1]*1.15-p.y)*e-Math.sin(e*3.14)*50,.8+.35*e,()=>parca(i),p.d*(1-e))}});
    for(const q of toz){c.globalAlpha=1-q.t/.6;dai(q.x,q.y,5,'#d9b27c');c.globalAlpha=1}
    if(!bitti&&fy>UST-20)yer(fx,fy,1,()=>{ciz('#7a3a22',9,12,-16,42,-54);kut(-14,-18,30,12,3,'#8d94ab');for(let i=0;i<6;i++)ciz('#f3dcc0',4,-11+i*5,-6,-14+i*5.6+Math.sin(T*20+i)*(fare.bas?3:0),14)},.1)}}
}

/* ---- kaymakam ---- */
function kaymakam(bit){
  const K=[{ad:'Yukarı köy',x:.2,y:200,is:'hastanın ilacı bitti',s:['İlaç vaktinde yetişti.','İlaç öğlene yetişti, sağlıkçı o arada telefonla yol gösterdi.','Hasta akşama kadar bekledi. İlacı alınca toparladı.']},
   {ad:'Dere köy',x:.52,y:128,is:'32 çocuk okulsuz',s:['Çocuklar ilk derse yetişti.','Çocuklar öğleden sonraki derslere girdi.','Okul o gün yapılamadı, dersler hafta sonuna kaldı.']},
   {ad:'Çam köy',x:.82,y:226,is:'hayvanlar aç',s:['Yem sabah dağıtıldı.','Yem öğlen ulaştı, köylüler elindekini paylaştı.','Yem akşam ulaştı, hayvanlar bütün gün aç kaldı.']}];
  let sira=[],arac=null,olay=0,saat=7,kur=false,son=0;const kar_=Array.from({length:70},()=>[Math.random(),Math.random(),rnd(1.5,3.5)]);
  const MX=()=>W*.5,MY=440,nk=(k,t)=>{const a=K[k],x=a.x*W,qx=(MX()+x)/2+(k-1)*30+(k==1?50:0),qy=(MY+a.y)/2+(k==1?0:60),u=1-t;return[u*u*MX()+2*u*t*qx+t*t*x,u*u*MY+2*u*t*qy+t*t*a.y]};
  const kalan=()=>[0,1,2].filter(k=>!sira.includes(k)),sor=()=>{soyle(sira.length?'Araç döndü. Şimdi nereye?':'Kar aracını önce nereye göndereceksin?');secenek(kalan().map(k=>[K[k].ad,()=>yolla(k)]))};
  function yolla(k){if(arac||olay||sira.includes(k)||son||sahne.bekle)return;arac={k,t:0};secenek([]);soyle(`Araç ${K[k].ad} yolunda.`)}
  function vardi(k){sira.push(k);saat+=3;ilerle(sira.length/3);const i=sira.length-1;soyle(`Saat ${String(saat).padStart(2,'0')}:00. ${K[k].ad}: ${K[k].s[kur&&i==2?1:i]}`)}
  const ben={basla(){ilerle(0);sor()},yolla,kalan,mesgul:()=>arac||olay||son,
   down(a,b){const k=K.findIndex(q=>Math.hypot(q.x*W-a,q.y-20-b)<62);if(k>=0)yolla(k)},
   update(dt){if(arac){const o=arac.t;arac.t+=dt*.38;if(o<1&&arac.t>=1)vardi(arac.k);if(arac.t>=2.1){arac=null;if(sira.length==1){olay=1;soyle('Muhtar arıyor: “Son köyün yolunu kürekle açmaya başlayalım mı?”');const c2=(e)=>()=>{olay=0;kur=e;soyle(e?'Köylüler küreklerle işe koyuldu.':'“Yol buzlu, kimse riske girmesin” dedin.');secenek([]);setTimeout(()=>{if(sahne===ben)sor()},1600)};secenek([['Olur, dikkatli olun',c2(true)],['Hayır, yol buzlu',c2(false)]])}else if(sira.length==3)son=.01;else sor()}}
    if(son){son+=dt;if(son>.8){son=-1e9;bit(`Üç yol da açıldı. İlk ${K[sira[0]].ad} dedin, ${K[sira[2]].ad} en sona kaldı. ${kur?'Köylüler küreğe sarılınca o yol daha çabuk açıldı.':'Kimseyi buzlu yola çıkarmadın.'} Tek doğru sıra yoktu, seninki buydu.`)}}},
   draw(){gok('#dfe7f5','#f3f6fc');tepe('#cfdaee',120,20,.008);tepe('#e6edf9',210,14,.011,300);tepe('#f6f9ff',330,10,.009,90);for(let i=0;i<16;i++){const x=(i*173+40)%W,y=250+i*67%230;if(Math.abs(x-MX())>70)yer(x,y,.7,()=>{kut(-3,-8,6,10,1,'#7a5a3e');cok('#6f9478',-20,-8,0,-52,20,-8);cok('#fff',-9,-32,0,-52,9,-32)})}
    K.forEach((a,k)=>{const ac=sira.includes(k)?1:arac?.k==k?Math.min(1,arac.t):0,cz=(f,w,s,e,d)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.setLineDash(d||[]);c.beginPath();for(let t=s;t<=e+.001;t+=.04)c.lineTo(...nk(k,Math.min(t,e)));c.stroke();c.setLineDash([])};cz('#fff',26,0,1);cz('#c3d0e8',3,0,1,[2,12]);if(ac){cz('#5d6478',18,0,ac);cz('#fff',2,0,ac,[8,10])}});
    K.forEach((a,k)=>{const x=a.x*W,ok_=sira.includes(k);for(const[d,e,s]of[[-30,4,.8],[28,6,.75],[0,-6,1]])yer(x+d,a.y+e,s,()=>{kut(-18,-26,36,30,2,ok_?'#e9cfae':'#c9ccd8');cok(ok_?R:'#8d94ab',-24,-26,0,-46,24,-26);cok('#fff',-15,-34,0,-47,15,-34);kut(-6,-14,12,18,1,ok_?'#ffe08a':'#5d6478')});
     {const b=W<500?13:16,f=n=>{c.font=`800 ${n}px "Plus Jakarta Sans",sans-serif`},ih=ok_?'':a.is;f(b);let w=c.measureText(a.ad).width;f(b-1.5);w=Math.max(w,c.measureText(ih).width)+18;const X=kis(x,w/2+4,W-w/2-4);kut(X-w/2,a.y+17,w,b+11+(ih?b+4:0),8,'#fff');yaz(a.ad,X,a.y+22+b,b,N);if(ih)yaz(ih,X,a.y+25+b*2,b-1.5,'#9a4423')}if(!ok_){const z=Math.sin(T*3+k)*3,g=W<500?20:26;dai(x+34,a.y-52+z,g,'#fff');yer(x+34,a.y-52+z,g/22,()=>{if(k==0){kut(-4,-12,8,24,2,'#d8432f');kut(-12,-4,24,8,2,'#d8432f')}if(k==1){kut(-12,-9,11,18,1,N);kut(1,-9,11,18,1,R)}if(k==2){cok(SA,-10,11,10,11,6,-6,-6,-6);ciz('#a8683f',2,-6,-6,6,-6);cok(SA,-7,-7,0,-13,7,-7)}})}else{dai(x+34,a.y-52,15,KO);ciz('#fff',4,x+27,a.y-52,x+32,a.y-47,x+42,a.y-57)}});
    yer(MX(),MY+6,.62,()=>{kut(-95,-90,190,90,4,'#efe7d8');cok('#d8cbb2',-108,-90,0,-136,108,-90);for(let i=0;i<4;i++)kut(-78+i*45,-82,14,82,2,'#fff');kut(-14,-52,28,52,2,N)});insan(MX()+(W<500?84:110),MY+20,1.7,N,{is:'kaymakam',bak:-1,kol:olay?2.2:0});
    if(olay){const x=MX()+(W<500?84:110);kut(x-14,MY-112+Math.sin(T*30)*2,20,34,4,INK);kut(x-11,MY-108+Math.sin(T*30)*2,14,22,1,'#8fe0a0')}
    if(arac){const t=arac.t<=1?arac.t:arac.t<1.35?1:Math.max(0,1-(arac.t-1.35)/.75),[x,y]=nk(arac.k,t),[x2]=nk(arac.k,Math.min(1,t+.03)),s=(x2>=x?1:-1)*(arac.t>1.35?-1:1);c.save();c.translate(x,y);c.scale(s*1.05,1.05);kut(-22,-22,36,18,3,SA);kut(-4,-36,18,18,3,SA);kut(0,-33,11,10,1,'#cfdcf2');cok(R,17,-26,28,-2,16,-2);dai(-13,-3,7,INK);dai(8,-3,7,INK);c.restore();if(arac.t<1)for(let i=0;i<7;i++)dai(x+s*rnd(16,44),y-rnd(0,26),rnd(2,5),'#fff')}
    for(const[a,b,r]of kar_)dai(((a*W+Math.sin(T+b*9)*20+T*12)%W+W)%W,(b*H+T*(26+r*14))%H,r,'#fff');
    kut(W-94,34,80,34,10,N);yaz(String(saat).padStart(2,'0')+':00',W-54,58,19,'#fff')}};
  return ben;
}

/* ---- girdi ve döngü ---- */
const nerede=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);fare.bas=true;const[x,y]=nerede(e);if(!sahne.bekle)sahne.down?.(x,y)});
cv.addEventListener('pointermove',e=>{const[x,y]=nerede(e);if(!sahne.bekle)sahne.move?.(x,y)});
for(const o of['pointerup','pointercancel'])cv.addEventListener(o,()=>{fare.bas=false;sahne.up?.()});
const tusla=on=>e=>{if(on&&/^(BUTTON|A)$/.test(e.target.tagName))return;if(e.key.startsWith('Arrow')||e.key==' ')e.preventDefault();if(!sahne.bekle&&!e.repeat)sahne.key?.(e.key,on)};
addEventListener('keydown',tusla(true));addEventListener('keyup',tusla(false));
$('#cik').onclick=()=>sehreDon(simdi);
new ResizeObserver(boyut).observe(cv);boyut();sahne=sehir();
{const k=+new URLSearchParams(location.search).get('k');KARTLAR[k-1]?kartim(k-1):kartSec()}
let son=performance.now();
(function don(t){const dt=kis((t-son)/1000,0,.05);son=t;T+=dt;if(!sahne.bekle)sahne.update(dt);c.setTransform(S,0,0,S,0,0);sahne.draw();requestAnimationFrame(don)})(son);
window.oyun={get sahne(){return sahne},gir}; // denetim betiği için
})();
