// Bir günlüğüne: tek şehir, tek karakter. Yeni meslek = MESLEK'e bir kayıt + bir sahne fonksiyonu.
(() => {
const $=s=>document.querySelector(s), cv=$('#cv'), c=cv.getContext('2d'), soz=$('#soz'), sec=$('#sec'), kart=$('#kart'), cubuk=$('#cubuk');
const N='#1f2a66',R='#b4532f',INK='#141414',CR='#f5f4f0',YE='#5f8f63',KO='#467049',SA='#e8a33d',MA='#aeb9dc',TEN='#f0c6a4';
const H=540, SAKIN=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W=960,S=1,sahne=null,T=0,fare={x:0,y:0,bas:false};
const sevdi=[];let simdi=null,el=null; // el: nasıl oynanacağını gösteren el, ilk dokunuşta kaybolur
const TAU=Math.PI*2, rnd=(a,b)=>a+Math.random()*(b-a), kis=(v,a,b)=>Math.max(a,Math.min(b,v)), yum=t=>t<.5?2*t*t:1-(2-2*t)**2/2, kar=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---- çizim yardımcıları ---- */
const KAGIT='#fbf7ec',DUZ={};
const kare3=()=>SAKIN?0:(T*3|0)%3;
const rast=h=>()=>{h=(h*1103515245+12345)&0x7fffffff;return h/0x7fffffff-.5};
const tohum=(oyna,...a)=>{let h=11+(oyna?kare3()*977:0);for(const v of a)h=(h*31+Math.round(v*3))|0;const r=rast(h);r();return r};
const saydam=f=>typeof f!='string'||/rgba|transparent/.test(f);
const renkO=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
const koyu=f=>{if(DUZ[f])return DUZ[f];renkO.fillStyle=f;const h=renkO.fillStyle,n=parseInt(h.slice(1),16),q=[n>>16,n>>8&255,n&255],l=(q[0]*3+q[1]*6+q[2])/10;return DUZ[f]=l>222?'#77788a':'rgb('+q.map(v=>Math.round(v*(l<60?1:.62))).join()+')'};
// boya kalemi: kırpılmış alana zikzak
const karala=(x,y,w,h,f,r,kal,aci)=>{const cx=x+w/2,cy=y+h/2,R=Math.hypot(w,h)/2+4,ad=kal*.86,co=Math.cos(aci),si=Math.sin(aci);c.strokeStyle=f;c.lineWidth=kal;c.lineCap=c.lineJoin='round';c.beginPath();let i=0;
  for(let v=-R;v<=R;v+=ad){const u=(i++%2?1:-1)*R,vv=v+r()*ad*.9;c.lineTo(cx-u*co-vv*si,cy-u*si+vv*co);c.lineTo(cx+u*co-(vv+r()*ad)*si,cy+u*si+(vv+r()*ad)*co)}c.stroke()};
const boyaS=(ciz_,kutu,f,sab)=>{const[x,y,w,h]=kutu,m=Math.min(w,h);c.save();ciz_();c.clip();c.fillStyle=KAGIT;c.fillRect(x-4,y-4,w+8,h+8);const g=c.globalAlpha;c.globalAlpha=g*.62;c.fillStyle=f;c.fillRect(x-4,y-4,w+8,h+8);
  const kal=Math.max(2,Math.min(8,m*.11)),ac=-.5-Math.abs(sab()*.7);c.globalAlpha=g*.6;karala(x,y,w,h,f,sab,kal,ac);if(m>26&&koyu(f)!='#77788a'){c.globalAlpha=g*.2;karala(x,y,w,h,koyu(f),sab,kal*.6,ac+.25)}c.restore()};
const bas=(n,f,boy,anah,keskin)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,y]of n){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const sab=tohum(0,...anah),oy=tohum(1,...anah),os=Math.min(6,.5+boy*.035),q=n.map(([x,y])=>[x+sab()*os,y+sab()*os]);
  const d=(o)=>{const z=q.map(([x,y])=>[x+oy()*o,y+oy()*o]),L=z.length;c.beginPath();if(keskin){z.forEach(([x,y])=>c.lineTo(x,y))}else{c.moveTo((z[0][0]+z[1][0])/2,(z[0][1]+z[1][1])/2);for(let i=1;i<=L;i++){const u=z[i%L],v=z[(i+1)%L];c.quadraticCurveTo(u[0],u[1],(u[0]+v[0])/2,(u[1]+v[1])/2)}}c.closePath()};
  if(saydam(f)||boy<8){d(0);c.fillStyle=f;c.fill();return}
  if(boy<15){d(0);c.fillStyle=f;c.fill();if(boy>=11){c.globalAlpha*=.6;c.strokeStyle=koyu(f);c.lineWidth=1.5;c.stroke();c.globalAlpha/=.6}return}
  boyaS(()=>d(0),[x0-os,y0-os,x1-x0+os*2,y1-y0+os*2],f,sab);if(boy<11)return;
  const g=c.globalAlpha;c.strokeStyle=koyu(f);c.lineCap=c.lineJoin='round';const w=Math.min(3.6,1.3+boy*.028);c.globalAlpha=g*.8;c.lineWidth=w;d(.7);c.stroke();c.globalAlpha=g*.45;c.lineWidth=w*.7;d(1.2+os*.4);c.stroke();c.globalAlpha=g};
const kenar=p=>{const o=[];p.forEach(([x,y],i)=>{const[u,v]=p[(i+1)%p.length],L=Math.hypot(u-x,v-y),m=Math.max(1,Math.min(6,L/40|0));for(let j=0;j<m;j++)o.push([x+(u-x)*j/m,y+(v-y)*j/m])});return o};
const kut=(x,y,w,h,r,f)=>{if(w<=0||h<=0)return;const b=Math.min(w,h);
  if((x<=2&&x+w>=W-2)||w>W*1.4){if(saydam(f)||h<8){c.fillStyle=f;c.fillRect(x,y,w,h);return}h=Math.min(h,1600);const t=tohum(0,w,h),n=[];for(let i=0;i<=w+60;i+=60)n.push([x+i,y+t()*5]);c.save();c.beginPath();n.forEach(q=>c.lineTo(...q));c.lineTo(x+w+60,y+h);c.lineTo(x,y+h);c.closePath();c.clip();c.fillStyle=KAGIT;c.fillRect(x,y-6,w,h+12);const g=c.globalAlpha;c.globalAlpha=g*.6;c.fillStyle=f;c.fillRect(x,y-6,w,h+12);c.globalAlpha=g*.65;c.strokeStyle=f;c.lineWidth=8;c.lineCap='round';c.beginPath();let k=0;for(let v=0;v<h+8;v+=8.5){for(let q=-110;q<=w+170;q+=110){const X=k%2?x+w-q:x+q;c.lineTo(X,y+v+t()*7)}k++}c.stroke();c.globalAlpha=g*.22;c.strokeStyle=koyu(f);c.lineWidth=4;c.stroke();c.restore();return}
  if(r&&r>=b*.32){const n=[];for(let i=0;i<16;i++){const a=i/16*TAU,e=b/Math.max(w,h)>.75?.75:.5,q=(v,m)=>Math.sign(v)*Math.pow(Math.abs(v),e)*m;n.push([x+w/2+q(Math.cos(a),w/2*1.04),y+h/2+q(Math.sin(a),h/2*1.04)])}return bas(n,f,b,[w,h,r])}
  bas(kenar([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),f,b,[w,h,x%97],1)};
const elp=(x,y,a,b,f,d=0)=>{if(a<=0||b<=0)return;const n=[],m=Math.max(8,Math.min(16,a*.5|0));for(let i=0;i<m;i++){const q=i/m*TAU,X=Math.cos(q)*a*1.04,Y=Math.sin(q)*b*1.04;n.push([x+X*Math.cos(d)-Y*Math.sin(d),y+X*Math.sin(d)+Y*Math.cos(d)])}bas(n,f,Math.min(a,b)*2,[a,b])};
const dai=(x,y,r,f)=>{if(r<4){c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fill()}else elp(x,y,r,r,f)};
const cok=(f,...p)=>{const n=[];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){n.push([p[i],p[i+1]]);x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}bas(kenar(n),f,Math.min(x1-x0,y1-y0),[x1-x0,y1-y0],1)};
const ciz=(s,w,...p)=>{const n=[];for(let i=0;i<p.length;i+=2)n.push([p[i],p[i+1]]);const t=tohum(1,p.length,w);c.lineCap=c.lineJoin='round';const g=c.globalAlpha,yol=o=>{c.beginPath();n.forEach(([x,y],i)=>{const X=x+t()*o,Y=y+t()*o;if(!i)return c.moveTo(X,Y);const[u,v]=n[i-1],L=Math.min(9,Math.hypot(x-u,y-v)*.09);c.quadraticCurveTo((x+u)/2+t()*L,(y+v)/2+t()*L,X,Y)});c.stroke()};c.strokeStyle=s;c.globalAlpha=g*.85;c.lineWidth=w;yol(Math.min(1.5,w*.25));if(w>2){c.globalAlpha=g*.5;c.lineWidth=w*.55;yol(w*.5)}c.globalAlpha=g};
const yaz=(t,x,y,b,f,al='center')=>{c.font='700 '+b*.96+'px Mali,"Plus Jakarta Sans",sans-serif';c.textAlign=al;c.fillStyle=f;c.fillText(t,x,y)};
// kâğıdın pütürü: boyanın tutmadığı noktalar, bütün resmin üstüne
let koyuSahne=false;
const putur=(()=>{let d;return()=>{if(!d){const N=320,t=document.createElement('canvas');t.width=t.height=N;const g=t.getContext('2d'),im=g.createImageData(N,N),r=rast(77),B=[];for(let i=0;i<N*N;i++)B.push(r()+.5);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=(a,b)=>B[((y+b+N)%N)*N+(x+a+N)%N],v=(q(0,0)*2+q(1,0)+q(0,1)+q(-1,0)+q(0,-1)+q(1,1))/7,i=(y*N+x)*4;im.data[i]=251;im.data[i+1]=247;im.data[i+2]=236;im.data[i+3]=v>.56?Math.min(105,(v-.57)*1100):0}g.putImageData(im,0,0);d=c.createPattern(t,'repeat')}
  const o=Math.max(1,S*.72);c.save();c.setTransform(o,0,0,o,0,0);c.globalAlpha=koyuSahne?.45:1;c.fillStyle=d;c.fillRect(0,0,cv.width,cv.height);c.restore()}})();
const yer=(x,y,s,fn,d=0)=>{c.save();c.translate(x,y);c.rotate(d);c.scale(s,s);fn();c.restore()};
const bulut=(x,y,s,f)=>x<-70*s&&c.getTransform().e<=0?0:yer(x,y,s,()=>{dai(-26,4,18,f);dai(0,-8,26,f);dai(28,2,20,f);kut(-44,2,92,20,10,f)});
const gok=(a,b)=>{c.fillStyle=KAGIT;c.fillRect(0,0,W,H);const gece=/^#[0-3]/.test(a),t=tohum(0,3,7);koyuSahne=gece;c.globalAlpha=gece?.9:.5;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle=g;c.lineWidth=7;c.lineCap=c.lineJoin='round';c.globalAlpha=gece?.22:.85;c.beginPath();for(let y=-10;y<H;y+=46)for(let x=-40+t()*60;x<W+60;x+=88){let X=x+t()*30,Y=y+t()*26;c.moveTo(X,Y);const n=7+(t()*5|0);for(let i=1;i<n;i++)c.lineTo(X+i*8+(i%2?26:-14)+t()*9,Y+(i%2?-15:17)+i*2.2+t()*7)}c.stroke();c.globalAlpha=1};
const tepe=(f,y,a,k,o=0)=>{let q=1e9;const p=()=>{c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+20;x+=20)c.lineTo(x,y+Math.sin((x+o)*k)*a+Math.sin((x+o)*k*2.3)*a*.4);c.lineTo(W+20,H);c.closePath()};boyaS(p,[0,y-a*1.5,W+20,H-y+a*1.5],f,tohum(0,y,a));c.globalAlpha=.6;c.strokeStyle=koyu(f);c.lineWidth=2.6;p();c.stroke();c.globalAlpha=1};
const agac=(x,y,s=1)=>yer(x,y,s,()=>{const t=tohum(0,x,s);cok('#8a5f3c',-5,0,-3,-30,4,-30,6,0);elp(0,-46,25+t()*8,22+t()*6,YE);c.strokeStyle=KO;c.lineWidth=2.4;c.lineCap='round';c.globalAlpha=.75;c.beginPath();for(let i=0;i<46;i++){const a=i*.62,r=4+i*.42;c.lineTo(Math.cos(a)*r+t()*5,-46+Math.sin(a)*r*.85+t()*5)}c.stroke();c.globalAlpha=1});

// meslek kıyafetli insan. yuz: 1 mutlu, -1 üzgün
function insan(x,y,s,renk,o={}){yer(x,y,s,()=>{
  const yur=o.yuru?Math.sin(T*11+(o.faz||0)):0, z=o.yuru?Math.abs(yur)*2:Math.sin(T*2+(o.faz||0))*.6, k=o.is;
  ciz(INK,5,-5,-8,-5+yur*6,0);ciz(INK,5,5,-8,5-yur*6,0);
  c.translate(0,-z-4);
  const g=k=='doktor'||k=='astronot'?'#fff':k=='hakim'?'#1b1b1f':k=='arkeolog'?'#c9a873':renk;
  const no=Math.abs(Math.round((o.faz||0)*3+renk.charCodeAt(3)+renk.charCodeAt(6)))%5,el=o.ten||(k?TEN:[TEN,'#d9a27c','#f3d0b0','#b97f56','#e8b58e'][no]);
  ciz(g=='#fff'?'#a9afc2':g,4,-8,-22,-16,-9+yur*2);dai(-16.5,-8+yur*2,2.6,el);if(!o.kol){ciz(g=='#fff'?'#a9afc2':g,4,8,-22,16,-9-yur*2);dai(16.5,-8-yur*2,2.6,el)}
  cok(g,-8,-29,8,-29,no%2&&!k?16:12,0,no%2&&!k?-16:-12,0);
  if(k=='kaymakam'||k=='buyukelci'){cok('#fff',-4,-29,4,-29,0,-20);cok(R,-1.8,-26,1.8,-26,2.4,-13,0,-10,-2.4,-13)}
  if(k=='pilot'){cok('#fff',-4,-29,4,-29,0,-20);ciz(SA,1.8,-10,-7,-5,-7);ciz(SA,1.8,5,-7,10,-7)}
  if(k=='hakim'){cok(R,-9,-27,-3,-29,3,-8,-3,-6);cok(KO,9,-27,3,-29,-1,-14,3,-6);cok('#fff',-3,-29,3,-29,0,-22)}
  if(k=='mimar'){cok('#fff',-4,-29,4,-29,0,-21);kut(-17,-20,6,22,2,'#fff');kut(-17,-20,6,3,1,'#bcd3f5')}
  if(k=='astronot'){kut(-7,-20,14,9,2,'#c9ccd8');dai(-3,-15.5,1.8,R);dai(3,-15.5,1.8,'#4f7fe0');kut(-15,-26,5,20,2,'#c9ccd8')}
  if(k=='doktor'){c.strokeStyle=N;c.lineWidth=1.6;c.beginPath();c.arc(0,-24,6,0,Math.PI);c.stroke();ciz(N,1.6,0,-18,0,-13);dai(0,-12,2.2,N)}
  const kol=o.kol;if(kol)ciz(g=='#fff'?'#dfe3ee':g,5,8,-20,8+Math.cos(kol)*15,-20-Math.sin(kol)*15);
  dai(0,-40,12,el);if(!o.sacsiz&&!/pilot|mimar|arkeolog|astronot/.test(k||'')){const sc=['#3a2618','#1f1a18','#8a4b22','#5b3a22','#2b2230'][no],m=o.sac??no%3,r=tohum(0,no,renk.charCodeAt(1));
   if(m==1){ciz(sc,5.5,-11,-27,-13,-40,-9,-49);ciz(sc,5.5,11,-27,13,-40,9,-49)}
   if(m==2)for(let i=0;i<8;i++){const a=Math.PI*(1+i/7);elp(Math.cos(a)*11,-42+Math.sin(a)*9,4.6,4.4,sc)}
   else{c.strokeStyle=sc;c.lineCap=c.lineJoin='round';c.lineWidth=3.4;c.beginPath();for(let i=0;i<=16;i++){const a=Math.PI*(1.02+i/16*.96),R=i%2?13.5+r()*3:7.5+r()*2;c.lineTo(Math.cos(a)*R,-42+Math.sin(a)*R)}c.stroke();c.lineWidth=4;c.beginPath();c.arc(0,-42,10.5,Math.PI*1.05,-.15);c.stroke()}}
  if(1){elp(-7,-36,2.4,1.7,'rgba(220,90,80,.45)');elp(7,-36,2.4,1.7,'rgba(220,90,80,.45)')}
  const gz=(T*.7+(o.faz||0))%3<.09?.3:1.6, b=o.bak||0, gc=INK;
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
let kalite=2; // zayıf telefonda 1'e iner
function boyut(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,kalite);cv.width=r.width*d;cv.height=r.height*d;S=cv.height/H;W=cv.width/S;sahne?.boyut?.()}

/* ---- meslekler ---- */
const MESLEK={ // ne: bu meslek ne yapar (kartın üstünde görünür)
 kaymakam:{ad:'Kaymakam',x:330,ne:'Kaymakam, ilçedeki insanlara yardım eder.',bas:'Çok kar yağdı.',
  hik:'Üç köyün yolu kapandı. Yolu açan bir tane kar aracı var. Araç önce hangi köye gitsin, sen söyle.',nas:'Seçtiğin köye dokun.',
  ger:'Kaymakam tek başına karar vermez. Önce doktorlara ve muhtarlara sorar.',sor:['Karar vermeyi','İnsanlara yardım etmeyi','İşleri sıraya koymayı'],kur:kaymakam},
 hakim:{ad:'Hâkim',x:700,ne:'Hâkim, kavga edenleri dinler ve kimin haklı olduğuna karar verir.',nas:'Soru işaretlerine dokun. En az üçüne bakınca karar verebilirsin.',
  ger:'Hâkim “canım böyle istedi” diye karar vermez. Kanuna bakar. Kanun, herkesin uyduğu kurallardır.',sor:['İki tarafı da dinlemeyi','İpuçlarını bulmayı','Adil olmayı'],kur:hakim},
 doktor:{ad:'Doktor',x:1070,ne:'Doktor, hasta insanları iyileştirir.',bas:'Üç hasta seni bekliyor.',
  hik:'Hasta sana neresinin ağrıdığını söyler. Oraya bak. Sonra onu iyileştirecek şeyi seç. Son hastada sana zor bir iş düşecek.',nas:'Hastanın üstündeki yuvarlaklara ya da aşağıdaki düğmelere dokun.',
  ger:'Doktor olmak için uzun süre okumak gerekir. Tıp okulu altı yıl sürer.',sor:['Hastalığı bulmayı','Zor işi yapmayı','Birini iyileştirmeyi'],kur:doktor},
 mimar:{ad:'Mimar',x:1440,ne:'Mimar, evlerin ve binaların nasıl olacağını çizer.',bas:'Bir bina yap.',
  hik:'Boş bir yer var. Buraya ne yapalım, sen seç. Sonra beş katı üst üste koy.',nas:'Kat ipin ucunda sallanıyor. Tam ortaya gelince ekrana dokun. Klavyede boşluk tuşu.',
  ger:'Mimar binayı önce kâğıda çizer. Sonra ustalar yapar. Bazen yıllar sürer.',sor:['Ne yapacağımı seçmeyi','Katları koymayı','Bitmiş binaya bakmayı'],kur:mimar},
 arkeolog:{ad:'Arkeolog',x:1790,ne:'Arkeolog, toprağın altında çok eski eşyaları arar.',bas:'Toprağın altında eski bir testi var.',
  hik:'Testi, su konan kaptır. Kırılmış, beş parça olmuş. Toprağı temizle, beş parçayı da bul.',nas:'Parmağını ekrana bas, kaldırmadan sürükle. Klavyede oklar.',
  ger:'Arkeolog bulduğu her parçanın resmini çizer ve ölçer. Acele etmez.',sor:['Aramayı','Parçaları bulmayı','Eski şeyleri merak etmeyi'],kur:arkeolog},
 buyukelci:{ad:'Büyükelçi',x:2160,ne:'Büyükelçi, ülkeler iyi anlaşsın diye konuşur.',nas:'Sana üç cevap çıkacak, birini seç. Altta iki çubuk var. İkisi de dolarsa barışırlar.',
  ger:'Büyükelçi başka bir ülkede yaşar ve orada kendi ülkesi adına konuşur.',sor:['Konuşup anlaşmayı','İkisini de mutlu etmeyi','Başka ülkeleri tanımayı'],kur:buyukelci},
 pilot:{ad:'Pilot',x:2560,ne:'Pilot, uçağı uçurur.',bas:'Yolda fırtına var.',
  hik:'Uçağında 120 kişi var. Kara bulutlara çarpma, sonra uçağı yere indir.',nas:'Parmağını yukarı götür, uçak yukarı gider. Aşağı götür, aşağı iner. Klavyede yukarı ve aşağı ok.',
  ger:'Pilot uçmadan önce uçağın her yerine tek tek bakar.',sor:['Uçağı uçurmayı','Yolu bulmayı','İnsanları yerine götürmeyi'],kur:pilot},
 astronot:{ad:'Astronot',x:2990,ne:'Astronot, uzaya gider ve orada çalışır.',bas:'Uzayda ışıklar söndü.',
  hik:'Uzayda insanların yaşadığı bir ev var. Işıkları söndü. Roketle git, kabloları bağla, ışıkları yak.',nas:'Kablolara dokun, dönerler. Hepsi şimşeğe bağlanınca ışık yanar. Klavyede oklar ve boşluk tuşu.',
  ger:'Astronotlar uzaya gitmeden önce yıllarca çalışır.',sor:['Uzaya gitmeyi','Kabloları bağlamayı','İnsanlara yardım etmeyi'],kur:astronot},
};

// kâğıt kitteki kartlar; ilk meslek oynanır. Sıra karekodlardaki ?k=1..8 ile aynı, değiştirme.
const KARTLAR=[['Çizmeyi','mimar','tasarımcı','ressam'],['Hesaplamayı','pilot','astronom','eczacı'],['Anlatmayı','buyukelci','öğretmen','avukat'],['Soru sormayı','hakim','gazeteci','psikolog'],['Grubu toplamayı','kaymakam','girişimci','yönetmen'],['İcat etmeyi','astronot','mühendis','yazılımcı'],['Yardım etmeyi','doktor','hemşire','veteriner'],['Tekrar denemeyi','arkeolog','bilim insanı','sporcu']];
function kartSec(){kartAc('Kâğıt kitten mi geliyorsun?','Hangi kartı seçtin?',[],[...KARTLAR.map((k,i)=>[k[0]+' sevdim',()=>kartim(i),'acik yarim']),['Kartım yok, gezeceğim',()=>cv.focus({preventScroll:true})]])}
const adi=k=>MESLEK[k]?.ad||k[0].toLocaleUpperCase('tr')+k.slice(1), gez=()=>cv.focus({preventScroll:true});
// çocuk kâğıtta hangisini daire içine aldıysa onu seçer, o binaya gider
let kartNo=null;
function kartim(i){const[s,...is]=KARTLAR[i];kartAc('Kartın: '+s.toLocaleLowerCase('tr')+' sevdim','Hangisini daire içine aldın?',[],[...is.map(k=>[adi(k),()=>{kartNo=i;sahne.git(k)}]),['Önce şehri gezeceğim',gez,'acik']])}
// kâğıttaki soruya dönüş: çocuk oyundan aklında bir soruyla çıksın
const sorCumle=()=>kartNo==null?'Bir kâğıda yaz.':'Kartına yaz.';
const oburleri=id=>kartNo==null?[]:[['Kartımdaki öbür işler',()=>{sehreDon(id);kartim(kartNo)},'acik']];
function kisaBitti(k){const m=ISLER[k];sahne.bekle=true;ilerle(null);secenek([]);soyle('');
  kartAc(m.ne,'Bitti!',[[m.son],['Bu işi yapan birine ne sorardın? '+sorCumle(),'soru']],[['Şehre dön',()=>sehreDon(k)],...oburleri(k),['Bir daha yap',()=>{sahne.bekle=false;sahne.basla();gez()},'acik']])}
// aynı mesleğe her girişte sıradaki gün gelir, ilk gün rastgele
const gunSira=id=>{if(!GUN[id])return 0;let o={};try{o=JSON.parse(localStorage.getItem('oyun-gun'))||{}}catch{}const n=GUN[id].length,v=o[id]==null?Math.random()*n|0:(o[id]+1)%n;o[id]=v;try{localStorage.setItem('oyun-gun',JSON.stringify(o))}catch{}return v};
function gir(id,v=gunSira(id)){const m={...MESLEK[id],...GUN[id]?.[v]};$('#ad').textContent=MESLEK[id].ad;simdi=id;$('#cik').hidden=false;ilerle(null);secenek([]);soyle('');el=null;document.body.classList.toggle('kisa',!!m.kisa);
  sahne=m.kur(son=>bitir(id,son),m);sahne.bekle=true;
  if(m.kisa){kart.hidden=true;sahne.bekle=false;gez();sahne.basla();return}
  const tus=matchMedia('(pointer:coarse)').matches?'':(m.nas||'').match(/Klavyede.*/)?.[0];
  kartAc(MESLEK[id].ad,m.bas,[[YAP[id][v],'yap'],...(tus?[[tus,'not']]:[])],[['Başla',()=>{sahne.bekle=false;gez();sahne.basla?.();el={arkeolog:'surt',pilot:/halka|firtina|kus/.test(m.tip)?'dikey':'dokun'}[id]||null}]])}
function bitir(id,son){const m=MESLEK[id];sahne.bekle=true;ilerle(null);secenek([]);soyle('');
  const soru=()=>kartAc(m.ne,'Bu işi yapan birine ne sorardın?',[[sorCumle(),'yap']],[['Şehre dön',()=>sehreDon(id)],...oburleri(id)]);
  kartAc('Bitti!','En çok neyi sevdin?',[[son]],[...m.sor.map(t=>[t,()=>{const e=t.toLocaleLowerCase('tr');if(!sevdi.includes(e))sevdi.push(e);soru()},'acik']),['Hiçbirini sevmedim',soru,'acik']])}
function sehreDon(id){kart.hidden=true;el=null;document.body.classList.remove('kisa');$('#ad').textContent='Bir günlüğüne';$('#cik').hidden=true;ilerle(null);sahne=sehir(id);cv.focus({preventScroll:true})}

/* ---- şehir ---- */
let sonYer=215;
function sehir(id){
  const EN=Math.max(...Object.values(MESLEK).map(m=>m.x))+250,Z=440;let x=id?MESLEK[id].x:sonYer,hedef=null,git=null,yon=1,tus=0,hiz=520;
  const kam=()=>kis(x-W/2,0,Math.max(0,EN-W));
  soyle(sevdi.length?'Sevdiklerin: '+sevdi.join(', ')+'. Şimdi başka bir yere dokun.':id?'Şimdi başka bir yere dokun.'+(MESLEK[id].kisa?'':' Aynı yere girersen yeni bir görev çıkar.'):'Hangi işi merak ediyorsun? O binaya dokun.');
  const yuru=k=>{git=k;hedef=MESLEK[k].x;hiz=Math.max(520,Math.abs(hedef-x)/2.6)};
  secenek([...Object.keys(MESLEK).map(k=>[MESLEK[k].ad,()=>yuru(k)])],false);
  const insanlar=[[420,R,34,0],[820,'#5a6bb0',-28,2],[1130,YE,30,4],[1480,R,-36,1],[1780,'#8a5a83',26,3],[2250,N,-24,5],...Array.from({length:10},(_,i)=>[3300+i*560,[R,YE,'#5a6bb0','#8a5a83',N][i%5],(i%2?-1:1)*(24+i%4*4),i])].map(([a,f,v,z])=>({a,f,v,z}));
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
   update(dt){const v=git?hiz:300;if(tus)x=kis(x+tus*300*dt,60,EN-60),yon=tus;else if(hedef!=null){const f=hedef-x;yon=Math.sign(f)||yon;x+=kis(f,-v*dt,v*dt);if(Math.abs(hedef-x)<1){hedef=null;if(git){const g=git;sonYer=x;git=null;gir(g);return}}}
    for(const p of insanlar){p.a+=p.v*dt;if(p.a>EN+40)p.a=-40;if(p.a<-40)p.a=EN+40}},
   draw(){const k=kam(),gor=(x,p)=>x>k-p&&x<k+W+p;gok('#b4d2f7','#f7f0e2');{const gx=W*.8-k*.03;for(let i=0;i<11;i++){const a=i/11*TAU+.2,u=i%2?64:56;ciz('#f0b23e',4,gx+Math.cos(a)*44,92+Math.sin(a)*44,gx+Math.cos(a)*u,92+Math.sin(a)*u)}dai(gx,92,34,'#ffc94d')}
    for(let i=0;i<9;i++)bulut(((i*330+T*9-k*.2)%2900+2900)%2900-120,70+i*53%90,.8+i%3*.2,'#fff');
    tepe('#c5d6bd',360,24,.006,k*.3);tepe('#a9c4a2',398,16,.009,k*.55);
    c.save();c.translate(-k,0);{const n=Math.max(1,EN/(W*1.45)|0),w=EN/n;for(let i=0;i<n;i++)if(i*w<k+W&&(i+1)*w>k)kut(i*w,Z-6,w,H-Z+10,0,'#b9cda9');for(let i=0;i<n;i++)if(i*w<k+W&&(i+1)*w>k)kut(i*w,Z+22,w,52,0,'#6d748c')}for(let i=0;i<EN;i+=70)if(gor(i,40))kut(i,Z+46,34,4,2,'#fff');
    const u=(T*90)%(EN+900)-400;yer(u,150+Math.sin(T)*8,.5,()=>ucak(0));
    for(const a of[60,190,510,560,880,1255,1610,1950,2320,2740,3170,...Object.values(MESLEK).filter(m=>m.kisa).map(m=>m.x+186)])if(gor(a,60))agac(a,Z,1+a%3*.12);
    for(const k in MESLEK)if(gor(MESLEK[k].x,190))yer(MESLEK[k].x,Z,1,bina[k]||MESLEK[k].bina);
    for(const q in MESLEK){const m=MESLEK[q];if(!gor(m.x,110))continue;const y=Z-({hakim:245,doktor:256,mimar:314,arkeolog:155,buyukelci:282,pilot:170,astronot:240}[q]||m.boy||290)-Math.sin(T*2.2+m.x)*4;c.font='700 19px Mali,"Plus Jakarta Sans",sans-serif';const w=c.measureText(m.ad).width+30;kut(m.x-w/2,y-24,w,36,18,N);cok(N,m.x-7,y+10,m.x+7,y+10,m.x,y+20);yaz(m.ad,m.x,y+1,19,'#fff')}
    for(const p of insanlar)if(gor(p.a,40))insan(p.a,Z+12,.95,p.f,{yuru:1,faz:p.z,bak:Math.sign(p.v)});
    for(let i=0;i<8;i++){const s=i%2?-1:1,a=((T*(70+i*14)*s+i*EN/8)%(EN+200)+EN+200)%(EN+200)-100;if(gor(a,50))yer(a,Z+(s>0?66:42),1,()=>{kut(-34,-22,68,18,6,[R,'#fff',N,SA][i%4]);kut(-18,-36,38,18,6,'#cfdcf2');dai(-18,-4,7,INK);dai(18,-4,7,INK)})}
    insan(x,Z+18,1.35,R,{yuru:tus||hedef!=null,bak:yon,kol:hedef==null&&!tus?1.1+Math.sin(T*5)*.3:0});
    c.restore()}}
}

/* ---- pilot ---- */
function ucak(d){yer(0,0,1,()=>{cok('#d4d9e8',-22,-4,-58,-34,-40,-34,8,-6);kut(-70,-16,140,30,15,'#fff');cok(N,-70,-6,-88,-40,-66,-40,-46,-14);cok(N,-60,6,-84,14,-74,14,-46,8);for(let i=0;i<6;i++)kut(-38+i*14,-8,7,8,3,'#8fb0e6');c.fillStyle='#8fb0e6';c.beginPath();c.moveTo(52,-10);c.quadraticCurveTo(66,-6,66,2);c.lineTo(50,0);c.fill();ciz(R,3,-60,7,62,7);cok('#b9c1d8',2,4,-40,40,-20,40,34,6)},d)}
function pilot(bit,m){
  if(m.tip=='halka')return pilotHalka(bit);if(m.tip!='firtina'&&m.tip!='kus')return pilotDamla(bit,m);const kus=m.tip=='kus';
  let y=230,ty=230,yol=0,carp=0,sars=0,once=0,inis=0,b=[],tus=0,yag=Array.from({length:60},()=>[Math.random(),Math.random()]);const SURE=22,PX=()=>Math.min(170,W*.27);
  return{basla(){soyle(kus?'Leyleklere çarpma. Parmağını yukarı aşağı götür.':'Kara bulutlara çarpma. Parmağını yukarı aşağı götür.');ilerle(0)},hedef:()=>({y,b,PX:PX()}),
   move(a,q){ty=kis(q,50,H-120)},down(a,q){ty=kis(q,50,H-120)},key(k,on){tus=k=='ArrowUp'?(on?-1:0):k=='ArrowDown'?(on?1:0):tus},
   update(dt){sars=Math.max(0,sars-dt);if(tus)ty=kis(ty+tus*330*dt,50,H-120);
    if(yol<SURE){yol+=dt;ilerle(yol/SURE);y+=(ty-y)*Math.min(1,dt*5);once-=dt;if(once<0&&yol<SURE-3){once=rnd(1.45,1.95);b.push({x:W+70,y:Math.random()<.4?kis(y+rnd(-40,40),70,H-140):rnd(70,H-140),s:rnd(.75,1.1),g:0})}
     for(const o of b){o.x-=(W<500?140:200)*dt;if(kus)o.y=kis(o.y+Math.sin(T*2.4+o.s*30)*46*dt,60,H-130);if(!o.g&&Math.hypot((o.x-PX())/(62+38*o.s),(o.y-y)/(12+24*o.s))<.72){o.g=1;carp++;sars=.5;soyle(kus?'Leylekler korktu! Biraz uzaktan geç.':'Buluta çarptın, uçak sallandı! Devam et.')}}b=b.filter(o=>o.x>-90)}
    else{if(!inis)soyle(kus?'Leylekler geride kaldı. Uçak iniyor.':'Fırtına bitti. Uçak iniyor.');inis+=dt;y+=(H-78-y)*Math.min(1,dt*1.3);if(inis>4.2)bit(kus?(carp?`Uçağı indirdin. Leylekler ${carp} kere korktu ama hepsi iyi.`:'Uçağı indirdin. Hiçbir leylek korkmadı!'):carp?`Uçağı indirdin. Uçak ${carp} kere sallandı ama herkes iyi.`:'Uçağı indirdin. Hiç sallanmadı! Herkes seni alkışladı.')}},
   draw(){const f=kis((yol-SURE+4)/4,0,1);gok(kus?'#f2c79a':f>.5?'#a9c6ee':'#4b5788',kus?'#fbeedd':f>.5?'#f7e6cf':'#8d99c4');c.globalAlpha=kus?1:f;dai(W*.78,110,34,'#ffd37a');c.globalAlpha=1;
    for(let i=0;i<7;i++)bulut(((i*260-yol*60)%1900+1900)%1900-120,60+i*71%240,1,kus?'#fff6ea':f>.5?'#d9e4f4':'#6a76a8');
    tepe('#56738a',430,26,.007,yol*70);tepe('#4b6a55',476,16,.011,yol*150);
    if(inis){const a=Math.max(0,W-inis*W*.55);kut(a,H-52,W,52,0,'#5d6478');for(let i=0;i<14;i++)kut(a+i*80-(inis*200)%80,H-28,40,5,2,'#fff')}
    if(f<1&&!kus){c.globalAlpha=1-f;for(const[a,q]of yag){const px=((a*W-T*160)%W+W)%W,py=(q*H+T*620)%H;ciz('rgba(255,255,255,.35)',1.5,px,py,px-5,py+16)}c.globalAlpha=1}
    for(const o of b){if(kus){for(const[a,q]of[[-34,6],[8,-12],[40,14]])yer(o.x+a,o.y+q,o.s*.95,()=>{const k=Math.sin(T*8+a)*15;cok('#fff',-6,-2,2,-k-16,12,0);cok(INK,-2,-k*.6-10,2,-k-16,7,-k*.5-8);elp(0,0,17,5.5,'#fff');ciz('#fff',4,-14,-1,-26,-6);dai(-27,-6,4.4,'#fff');cok('#e2542c',-30,-8,-44,-5,-30,-4);dai(-28,-7,1.2,INK);ciz('#e2542c',2,14,1,30,4)});continue}if((T*1.7+o.s*9)%2<.18)yer(o.x,o.y+20,o.s,()=>cok('#ffd84d',6,0,-10,28,2,28,-6,54,16,20,4,20));bulut(o.x,o.y,o.s*1.25,'#2b3150')}
    const sy=sars&&!SAKIN?Math.sin(T*60)*sars*14:0;yer(PX()+(inis>2?Math.min(80,(inis-2)*40):0),y+sy,.8,()=>ucak(kis((ty-y)*.004,-.35,.35)*(inis?0:1)))}}
}

/* ---- hâkim ---- */
const NESNE={
 bisiklet(){for(const a of[-26,26]){c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.arc(a,-18,17,0,TAU);c.stroke();for(let i=0;i<4;i++){const q=i*Math.PI/4;ciz('#9aa3c4',1,a-Math.cos(q)*15,-18-Math.sin(q)*15,a+Math.cos(q)*15,-18+Math.sin(q)*15)}}ciz(R,4,-26,-18,-12,-44,16,-44,0,-18,-26,-18);ciz(R,4,0,-18,-14,-48);ciz(R,4,26,-18,14,-52,22,-56);ciz(INK,5,-22,-50,-8,-50)},
 kopek(){const f='#e9dcc6',k='#b98552',q=Math.sin(T*9)*6;ciz(f,6,-24,-28,-36,-42+q);for(const a of[-18,-8,12,20])ciz(a%4?f:k,7,a,-18,a,-3);elp(0,-26,27,14,f);dai(26,-42,15,f);elp(16,-44,6,12,k,.3);elp(38,-37,9,6,'#fff');dai(44,-39,3,INK);dai(29,-45,2.2,INK);ciz(R,4,16,-30,28,-28)},
 cam(){kut(-30,-62,60,62,2,'#7a4a2b');kut(-25,-57,50,52,1,'#cfe6f3');cok('#5d7f95',-6,-34,8,-52,4,-36,20,-30,6,-26,10,-10,-4,-22,-20,-16,-10,-30,-22,-44);ciz('#7a5a3e',6,-14,-4,10,-32);ciz('#7a5a3e',3,-2,-18,8,-14);dai(12,-34,6,YE)},
 agac(){kut(-6,-40,12,40,2,'#7a5a3e');dai(0,-66,26,YE);dai(-18,-52,18,YE);dai(20,-54,18,KO);ciz('#7a5a3e',4,4,-38,34,-46);dai(38,-48,11,KO);for(const[a,b]of[[-10,-64],[8,-74],[14,-52],[-20,-48]])dai(a,b,3,'#c9a873')},
 resim(){kut(-32,-62,64,56,2,'#a98242');kut(-27,-57,54,46,1,'#bcd8ee');c.save();c.beginPath();c.rect(-27,-57,54,46);c.clip();dai(12,-46,6,SA);dai(-14,-6,22,YE);dai(16,-4,24,KO);c.restore();ciz('#a98242',4,-20,-6,-26,0);ciz('#a98242',4,20,-6,26,0)}};
function hakim(bit,g){
  const X=[.17,.83,.36,.5,.66],Y=[400,400,360,388,400],D=g.D;let bak=new Set(),karar=null,k=0,t=0;
  const sor=()=>{const l=D.map((d,i)=>[d[0],()=>dinle(i)]).filter((_,i)=>!bak.has(i));if(bak.size>=3)l.unshift(['Karar vereceğim',()=>ver()]);secenek(l,innerWidth>600)};
  const dinle=i=>{if(k||bak.has(i))return;bak.add(i);ilerle(bak.size/6);soyle(D[i][1]);if(bak.size==5)setTimeout(()=>{if(sahne===ben&&!k)ver()},4200);sor()};
  const ver=()=>{if(k)return;k=1;soyle(g.bas+' Kararın ne?');secenek(g.K.map(o=>[o[0],()=>{if(karar)return;karar=o;k=2;t=0;secenek([]);ilerle(1);soyle('Kararını söyledin.')}]))};
  const ben={basla(){ilerle(0);soyle(g.giris);sor()},
   coz(){const l=[...sec.querySelectorAll('button')],b=k?l[Math.random()*l.length|0]:l[0];b&&b.click()},
   down(a,b){const i=X.findIndex((x,i)=>Math.abs(x*W-a)<Math.max(30,W*.075)&&b>Y[i]-120&&b<Y[i]+30);if(i>=0)dinle(i)},
   update(dt){if(karar){t+=dt;if(t>2.6)bit(karar[1])}},
   draw(){gok('#e9dcc6','#f6eee0');for(let i=0;i<W/120+1;i++){kut(i*120+30,60,14,330,2,'#dbc9ab');kut(i*120+24,52,26,10,2,'#dbc9ab')}
    kut(0,410,W,H,0,'#b98a5e');kut(0,404,W,8,0,'#8f6440');yer(W/2,96,W<500?.9:1.1,()=>{ciz(SA,6,0,-30,0,44);ciz(SA,5,-54,-20,54,-20);const s=Math.sin(T*1.2)*5;for(const[a,q]of[[-54,s],[54,-s]]){ciz(SA,2,a,-20,a-18,16+q);ciz(SA,2,a,-20,a+18,16+q);c.fillStyle=SA;c.beginPath();c.arc(a,16+q,22,0,Math.PI);c.fill()}kut(-20,42,40,7,3,SA)});
    insan(W/2,262,2.1,INK,{is:'hakim',kol:karar?(t<.9?1.2-Math.abs(Math.sin(t*7))*1.4:-.2):0});kut(W/2-120,222,240,96,6,'#7a4a2b');kut(W/2-132,212,264,14,4,'#935b36');
    yer(W/2+84,212,1,()=>{kut(-16,-6,32,6,2,'#5b3218');c.rotate(karar&&t<.9?-.9+Math.abs(Math.cos(t*7))*.9:-.1);kut(-34,-15,40,5,2,'#5b3218');kut(-4,-23,16,20,3,'#5b3218')});
    const s=W<500?1.5:1.9,sac=i=>/Ayşe|Ece|Defne|Zeynep|Elif|Hanım|Teyze|Nine/i.test(D[i][0])?1:0;insan(X[0]*W,Y[0]+34,s,R,{sac:sac(0),ten:TEN,yuz:karar?karar[2]:-1,bak:1,faz:1});insan(X[1]*W,Y[1]+34,s,N,{sac:sac(1),ten:TEN,yuz:karar?karar[3]:-1,bak:-1,faz:2});insan(X[4]*W,Y[4]+34,s*.92,YE,{ten:TEN,bak:-1,faz:3});
    yer(X[2]*W,Y[2]+20,W<500?.8:1.1,()=>{kut(-18,-46,36,48,2,'#fff');for(let i=0;i<4;i++)kut(-12,-38+i*9,i==3?14:24,3,1,'#9aa3c4');dai(8,-6,5,R)});
    yer(X[3]*W,Y[3]+34,W<500?.72:1.1,NESNE[g.nesne]);
    if(!k&&!sahne.bekle)D.forEach((d,i)=>{const x=X[i]*W,y=Y[i]-(i==2?52:i==3?(W<500?46:62):72)-(W<500?0:22)-Math.sin(T*3+i)*3;if(bak.has(i)){dai(x,y,11,KO);ciz('#fff',3,x-5,y,x-1,y+4,x+5,y-4)}else{dai(x,y,13,'#fff');yaz('?',x,y+6,17,R)}})}};
  return ben}

/* ---- mimar ---- */
function mimar(bit,m){
  if(m.tip=='ev')return mimarEv(bit);if(m.tip=='kopru')return mimarKopru(bit,m);
  const KAT=m.kat,KH=280/KAT,Z=478,ruzgar=m.tip=='ruzgar',kule=m.tip=='kule';let tur=null,k=[],dus=null,t=0,dev=0,duser=[],son=0,tam=0,es=0;
  const RK=[R,N,KO],BW=()=>Math.min(230,W*.5),gw=i=>BW()*(kule?1-.075*i:1),f=()=>RK[Math.max(0,m.ad.indexOf(tur))];
  const sallan=()=>W/2+Math.sin(t*(.8+k.length*.05))*Math.min(260,W/2-BW()*.35),ust=()=>Z-k.length*KH,sure=()=>Math.sqrt(2*Math.max(1,ust()-KH-128)/1300);
  const yeniRuzgar=()=>{es=ruzgar?(Math.random()<.5?-1:1)*rnd(40,85):0};yeniRuzgar();
  const birak=()=>{if(!tur||dus||son||k.length>=KAT)return;dus={x:sallan(),y:128,v:0}};
  return{basla(){ilerle(0);soyle(kule?'Ne kulesi yapalım?':'Ne yapalım?');secenek(m.ad.map(a=>[a,()=>{tur=a;t=0;soyle(ruzgar?'Rüzgâr katı bayrağın uçtuğu yana iter. Sen biraz öbür yanda bırak.':'Kat tam ortaya gelince dokun.');secenek([['Katı bırak',birak]])}]))},
   coz(){if(!tur)sec.querySelector('button').click();else if(Math.abs(sallan()+es*sure()-(k.at(-1)??W/2))<13)birak()},
   down(){birak()},key(q,on){if(on&&(q==' '||q=='Enter'))birak()},ist:()=>k.length,
   update(dt){t+=dt;duser.forEach(d=>{d.v+=900*dt;d.y+=d.v*dt;d.r+=d.d*dt});duser=duser.filter(d=>d.y<H+80);
    if(dus){dus.v+=1300*dt;dus.y+=dus.v*dt;dus.x+=es*dt;if(dus.y>=ust()-KH){const o=k.at(-1)??W/2,q=dus.x-o,w=gw(k.length);if(Math.abs(q)>w*.5){dev++;duser.push({x:dus.x,y:dus.y,w,v:-120,r:0,d:Math.sign(q)*2});soyle(ruzgar?'Rüzgâr katı düşürdü. Bir daha dene.':'Kat düştü. Bir daha dene.')}else{const iyi=Math.abs(q)<18;if(iyi)tam++;k.push(iyi?o:dus.x);ilerle(k.length/KAT);soyle(k.length==KAT?'Bina bitti!':iyi?`Tam ortaya koydun! ${KAT-k.length} kat kaldı.`:`Oldu! ${KAT-k.length} kat kaldı.`);if(k.length==KAT){son=.01;secenek([])}}dus=null;yeniRuzgar()}}
    if(son){son+=dt;if(son>3.4)bit(`${tur} açıldı! ${tam>=KAT*.55?'Katları çok düzgün koydun.':dev?'Bazı katlar düştü ama sen bırakmadın.':'Biraz eğri oldu ama çok güzel.'} ${kule?'Kuleni bütün şehir görüyor.':'Artık her gün insanlar buraya gelecek.'}`)}},
   draw(){gok(ruzgar?'#a9b7cf':'#cfe0f7',ruzgar?'#e3e3dc':'#f9ead2');if(!ruzgar)dai(W*.14,96,28,'#ffd37a');for(let i=0;i<5;i++)bulut(((i*260+T*(ruzgar?es:8))%(W+240)+W+240)%(W+240)-120,90+i*47%120,.8,'#fff');c.globalAlpha=.55;for(let i=0;i<W/70+1;i++){const h=70+i*53%130;kut(i*70-10,Z-h,58,h,2,'#a9b9d8')}c.globalAlpha=1;
    kut(0,Z,W,H,0,'#b9cda9');kut(W/2-BW()/2-26,Z-5,BW()+52,12,3,'#8d94ab');const F=f();
    const kat=(x,y,i)=>{const bw=gw(i);kut(x-bw/2,y,bw,KH,2,i%2?'#fbf3e4':'#efe3cc');kut(x-bw/2,y+KH-5,bw,5,0,F);const n=Math.max(kule?1:3,bw/42|0),ph=Math.min(20,KH-14);for(let j=0;j<n;j++)if(!(i==0&&j==(n>>1)))kut(x-bw/2+bw/n*(j+.5)-9,y+6,18,ph,2,son&&son*9>i+j*.4?'#ffe08a':'#bcd3f5');else kut(x-12,y+4,24,KH-4,2,F)};
    k.forEach((x,i)=>kat(x,Z-(i+1)*KH,i));
    if(son){const X=k.at(-1),y=Z-KAT*KH,p=yum(kis(son/.7,0,1)),bw=gw(KAT-1);c.save();c.translate(0,-(1-p)*140);if(tur=='Gözlemevi'){c.fillStyle=F;c.beginPath();c.arc(X,y,bw/2+4,Math.PI,0);c.fill();ciz('#6d748c',8,X,y-bw*.3,X+bw*.5,y-bw*.62)}else cok(F,X-bw/2-12,y,X,y-46,X+bw/2+12,y);if(tur=='Deniz feneri'){c.globalAlpha=.35;cok('#ffe08a',X,y-14,X+Math.cos(T*2)*300,y-70,X+Math.cos(T*2)*300,y+40);c.globalAlpha=1;dai(X,y-14,9,'#ffe08a')}if(tur=='Saat kulesi'){dai(X,y+KH*.9,17,'#fff');ciz(INK,3,X,y+KH*.9,X+Math.cos(T)*11,y+KH*.9+Math.sin(T)*11);ciz(INK,3,X,y+KH*.9,X,y+KH*.9-8)}c.restore();if(son>1){const q=tur.toLocaleUpperCase('tr');c.font='700 17px Mali,"Plus Jakarta Sans",sans-serif';const w=c.measureText(q).width+22;kut(k[0]-w/2,Z-KH-14,w,26,5,INK);yaz(q,k[0],Z-KH+5,17,'#fff')}for(let i=0;i<5;i++)insan(k[0]+(i%2?1:-1)*Math.max(8,190-son*60+i*26),Z+16,1,[R,N,YE,'#8a5a83',SA][i],{ten:TEN,yuru:1,faz:i});konfeti(son)}
    else{const vx=tur?sallan():W/2,bw=gw(k.length);ciz(SA,9,0,46,W,46);for(let i=0;i<W/30;i++)ciz(SA,2,i*30,46,i*30+15,34,i*30+30,46);kut(vx-20,38,40,18,4,INK);if(tur&&!dus){ciz(INK,2,vx,56,vx-bw*.3,128);ciz(INK,2,vx,56,vx+bw*.3,128);kat(vx,128,k.length);const o=k.at(-1)??W/2;c.globalAlpha=.28;kut(vx-bw/2,ust()-4,bw,4,0,!ruzgar&&Math.abs(vx-o)<14?KO:INK);c.globalAlpha=1}if(dus)kat(dus.x,dus.y,k.length)}
    if(ruzgar){const x=W-44,g=es/85;ciz('#6d748c',5,x,Z,x,Z-190);const d=Math.sin(T*12)*4;cok(R,x,Z-190,x+g*62,Z-182+d,x+g*56,Z-164+d,x,Z-160);if(!son)for(let i=0;i<7;i++){const a=((i*173+T*es*4)%(W+80)+W+80)%(W+80)-40;ciz('rgba(255,255,255,.7)',2,a,150+i*41,a+es*.35,150+i*41)}}
    duser.forEach(d=>yer(d.x,d.y,1,()=>kut(-d.w/2,0,d.w,KH,2,'#efe3cc'),d.r));if(!son)insan(W<500?34:W/2-BW()/2-90,Z+22,W<500?1.4:2,N,{is:'mimar',bak:1,kol:.8+Math.sin(T*2)*.2})}}
}
const konfeti=s=>{if(!SAKIN)for(let i=0;i<26;i++)kut((i*97)%W,(s*190+i*61)%H,7,11,1,[R,N,SA,YE][i%4])};
function mimarEv(bit){
  const S=[['Evin duvarı ne renk olsun?',['Sarı','Beyaz','Mavi']],['Evin çatısı nasıl olsun?',['Kırmızı','Düz','Çimenli']],['Pencereler nasıl olsun?',['Küçük küçük','Kocaman','Yuvarlak']],['Kapı ne renk olsun?',['Kırmızı','Yeşil','Mavi']],['Bahçeye ne koyalım?',['Salıncak','Meyve ağacı','Sebze']]];
  let s=[],an=1,son=0;const sor=()=>{const i=s.length;soyle(S[i][0]);secenek(S[i][1].map((a,k)=>[a,()=>{if(son)return;s.push(k);an=0;ilerle(s.length/5);if(s.length<5)sor();else{son=.01;secenek([]);soyle('Aile geliyor!')}}]))};
  return{basla(){ilerle(0);sor()},coz(){const l=sec.querySelectorAll('button');l[Math.random()*l.length|0]?.click()},
   update(dt){an=Math.min(1,an+dt*2.4);if(son){son+=dt;if(son>4)bit(`Ev bitti! Bahçesinde ${S[4][1][s[4]].toLocaleLowerCase('tr')} var. Aile evini çok sevdi.`)}},
   draw(){gok('#cfe0f7','#f9ead2');dai(W*.84,90,30,'#ffd37a');for(let i=0;i<4;i++)bulut((i*300+T*8)%(W+240)-120,80+i*47%100,.8,'#fff');tepe('#c5d6bd',380,20,.007);const Z=452;kut(0,Z,W,H,0,'#b9cda9');const w=Math.min(300,W*.56),h=170,x=W/2-(W<500?30:60),z=i=>s.length==i+1?yum(an):s.length>i?1:0;
    kut(x-w/2-14,Z-4,w+28,12,3,'#8d94ab');
    if(!s.length){c.setLineDash([10,10]);c.strokeStyle='#6d748c';c.lineWidth=3;c.strokeRect(x-w/2,Z-h,w,h);c.beginPath();c.moveTo(x-w/2-16,Z-h);c.lineTo(x,Z-h-80);c.lineTo(x+w/2+16,Z-h);c.stroke();c.setLineDash([])}
    if(z(0)){const q=h*z(0);kut(x-w/2,Z-q,w,q,3,['#f4d58a','#fbf7ee','#a9c6e6'][s[0]])}
    if(z(1)){const y=Z-h-(1-z(1))*160;if(s[1]==0){cok(R,x-w/2-18,y,x,y-84,x+w/2+18,y);kut(x+w*.22,y-72,22,44,2,'#7a3a22')}else if(s[1]==1){kut(x-w/2-10,y-14,w+20,16,3,'#8d94ab');for(let i=0;i<9;i++)ciz('#6d748c',3,x-w/2+i*w/8,y-14,x-w/2+i*w/8,y-40);ciz('#6d748c',3,x-w/2,y-40,x+w/2,y-40);cok(SA,x+20,y-66,x+60,y-88,x+100,y-66);ciz('#7a5a3e',3,x+60,y-86,x+60,y-14)}else{c.fillStyle=YE;c.beginPath();c.moveTo(x-w/2-14,y);c.quadraticCurveTo(x,y-100,x+w/2+14,y);c.fill();for(let i=0;i<8;i++)dai(x-w*.36+i*w*.1,y-24-Math.sin((i+1)/9*3.14)*22,4,['#fff',SA,R][i%3])}}
    if(z(2)){c.globalAlpha=z(2);const cc=son?'#ffe08a':'#bcd3f5';for(const d of[-.32,.32]){const a=x+w*d;if(s[2]==0)for(const[i,j]of[[-1,0],[1,0],[-1,1],[1,1]])kut(a+i*15-11,Z-h+24+j*44,22,30,2,cc);else if(s[2]==1){kut(a-32,Z-h+26,64,92,3,cc);ciz('#fff',3,a,Z-h+26,a,Z-h+118)}else{dai(a,Z-h+72,34,'#fff');dai(a,Z-h+72,29,cc);ciz('#fff',3,a-29,Z-h+72,a+29,Z-h+72);ciz('#fff',3,a,Z-h+43,a,Z-h+101)}}c.globalAlpha=1}
    if(z(3)){const q=96*z(3);kut(x-24,Z-q,48,q,4,[R,KO,N][s[3]]);if(z(3)==1)dai(x+15,Z-46,3.5,SA)}
    if(z(4)){c.globalAlpha=z(4);const a=x+w/2+(W<500?52:110);if(s[4]==0){ciz('#7a5a3e',5,a-36,Z,a-20,Z-90,a+30,Z-90,a+46,Z);const q=Math.sin(T*2)*14;ciz(INK,2,a-6,Z-90,a-6+q,Z-22);ciz(INK,2,a+16,Z-90,a+16+q,Z-22);kut(a-12+q,Z-24,34,6,2,R)}else if(s[4]==1)for(const d of[-34,28]){agac(a+d,Z,1);for(let i=0;i<4;i++)dai(a+d-14+i*9,Z-36-i%2*14,4,R)}else for(let j=0;j<3;j++){kut(a-46,Z+4+j*18,96,10,4,'#7a5a3e');for(let i=0;i<5;i++)dai(a-36+i*19,Z+4+j*18,6,[YE,R,SA][j])}c.globalAlpha=1}
    if(son){[[2,R],[1.9,N],[1.35,YE],[1.2,SA]].forEach(([b,f],i)=>insan(Math.min(x+i*34-10,-40-i*40+son*(W*.36)),Z+26,b,f,{ten:TEN,yuru:son<3,faz:i}));konfeti(son)}else insan(W<500?34:x-w/2-110,Z+24,W<500?1.4:2.2,N,{is:'mimar',bak:1,kol:.8+Math.sin(T*2)*.2})}}
}
function mimarKopru(bit,m){
  const n=m.kat;let tur=-1,dol=Array(n).fill(0),dus=null,t=0,su=[],dev=0,son=0;const x0=()=>W*.13,pw=()=>W*.74/n,Y=330,sx=()=>W/2+Math.sin(t*.85)*W*.36,kac=()=>dol.filter(a=>a).length,F=()=>['#a39a8c',R,'#3d6fb0'][tur]||'#a39a8c';
  const yv=x=>dol.map((d,i)=>[i,Math.abs(x0()+pw()*(i+.5)-x)]).filter(([i])=>!dol[i]).sort((a,b)=>a[1]-b[1])[0];
  const birak=()=>{if(tur<0||dus||son)return;dus={x:sx(),y:120,v:0}};
  const pr=(x,y)=>{const w=pw();c.fillStyle=F();c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x+w/2,y);c.lineTo(x+w/2,y+26);c.quadraticCurveTo(x,y+4,x-w/2,y+26);c.fill();kut(x-w/2,y-6,w,8,1,'#5d6478');for(let i=0;i<3;i++)ciz(F(),3,x-w/2+w*(i+.5)/3,y-6,x-w/2+w*(i+.5)/3,y-26);ciz(F(),4,x-w/2,y-26,x+w/2,y-26)};
  return{basla(){ilerle(0);soyle('Nasıl bir köprü olsun?');secenek(m.ad.map((a,i)=>[a,()=>{tur=i;t=0;soyle('Parça boşluğun üstüne gelince dokun.');secenek([['Parçayı bırak',birak]])}]))},
   coz(){if(tur<0)sec.querySelector('button').click();else{const a=yv(sx());if(a&&a[1]<pw()*.2)birak()}},down(){birak()},key(q,on){if(on&&(q==' '||q=='Enter'))birak()},
   update(dt){t+=dt;su.forEach(q=>q.t+=dt);su=su.filter(q=>q.t<1);if(dus){dus.v+=1300*dt;dus.y+=dus.v*dt;if(!dus.k&&dus.y>=Y){const a=yv(dus.x);if(a&&a[1]<pw()*.5){dol[a[0]]=1;dus=null;const k=kac();ilerle(k/n);if(k==n){son=.01;secenek([]);soyle('Köprü bitti!')}else soyle(`Oldu! ${n-k} parça kaldı.`)}else{dus.k=1;dev++;soyle('Parça suya düştü. Bir daha dene.')}}else if(dus.y>450){su.push({x:dus.x,t:0});dus=null}}
    if(son){son+=dt;if(son>4.4)bit(`${m.ad[tur]} açıldı! ${dev?`${dev} parça suya düştü ama sen bırakmadın. `:'Hiçbir parça suya düşmedi. '}Çocuklar artık okula köprüden gidiyor.`)}},
   draw(){gok('#cfe0f7','#f9ead2');dai(W*.2,96,28,'#ffd37a');for(let i=0;i<4;i++)bulut((i*280+T*8)%(W+240)-120,90+i*47%100,.7,'#fff');tepe('#c5d6bd',330,22,.006);kut(0,420,W,H,0,'#6fa6d6');for(let i=0;i<4;i++)for(let j=0;j<W/90+1;j++)ciz('#a9cdec',3,(j*90+T*24+i*37)%(W+90)-40,440+i*26,(j*90+T*24+i*37)%(W+90)-10,440+i*26);
    for(const s of[0,1]){const a=s?W-x0():0;kut(a,Y-4,x0(),H,0,'#8fae7c');kut(s?W-x0():x0()-10,Y+4,10,H,0,'#7a6a52')}
    for(let i=1;i<n;i++)kut(x0()+pw()*i-7,Y+20,14,130,2,tur<0?'#c9c4ba':F());dol.forEach((d,i)=>{const x=x0()+pw()*(i+.5);if(d)pr(x,Y);else{c.globalAlpha=.4+.25*Math.sin(T*4);c.setLineDash([7,7]);c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(x-pw()/2+4,Y-6,pw()-8,24);c.setLineDash([]);c.globalAlpha=1}});
    agac(x0()*.35,Y-2,.9);yer(W-x0()*.45,Y-2,W<500?.36:.6,()=>{kut(-60,-70,110,70,3,'#f3c9a8');cok(R,-70,-70,-5,-112,60,-70);kut(-16,-40,22,40,2,N);ciz('#888',3,-5,-112,-5,-140);kut(-5,-140,24,15,1,R)});
    if(!son){const vx=tur<0?W/2:sx();ciz(SA,9,0,46,W,46);for(let i=0;i<W/30;i++)ciz(SA,2,i*30,46,i*30+15,34,i*30+30,46);kut(vx-20,38,40,18,4,INK);if(tur>=0&&!dus){ciz(INK,2,vx,56,vx-pw()*.3,96);ciz(INK,2,vx,56,vx+pw()*.3,96);pr(vx,120)}insan(x0()*.6,Y,W<500?1.1:1.7,N,{is:'mimar',bak:1,kol:.8})}else{for(let i=0;i<6;i++)insan(-30-i*34+son*W*.3,Y-6,1+i%2*.15,[R,SA,YE,'#8a5a83',N,R][i],{ten:TEN,yuru:1,faz:i});konfeti(son)}
    if(dus)yer(dus.x,dus.y,1,()=>pr(0,0),dus.k?(dus.y-Y)*.006:0);for(const q of su)for(let i=0;i<8;i++)dai(q.x+(i-3.5)*q.t*34,440-Math.sin(q.t*3.14)*(40+i%3*20),5*(1-q.t)+1,'#fff')}}
}

/* ---- büyükelçi ---- */
const ETKI=[[[25,-5],[-5,25],[15,15]],[[30,-35],[-35,25],[20,22]],[[8,-20],[-12,20],[16,26]]];
function buyukelci(bit,m){
  let g=[35,35],gg=[35,35],tur=0,bekle=0,son=0,kon=-1,imza=false;const[A,AF]=m.A,[B,BF]=m.B;
  const iyi=()=>gg[0]>=65&&gg[1]>=65;
  const sor=()=>{if(tur==3){kon=-1;soyle('Daha barışmadılar. Son bir şey daha dene.');secenek([['Yarın yine konuşalım',()=>uygula('Dinlendiler. Artık o kadar kızgın değiller.',24,24)],[m.T[3],()=>uygula('İkisi de güldü!',32,32)]]);return}
   kon=[-1,0,1][tur];soyle(m.T[tur][0]);secenek(kar([0,1,2]).map(i=>[m.T[tur][1][i][0],()=>uygula(m.T[tur][1][i][1],...ETKI[tur][i])]))};
  const uygula=(y,a,b)=>{if(bekle||son)return;gg=[kis(gg[0]+a,0,100),kis(gg[1]+b,0,100)];kon=-1;soyle(y);secenek([]);bekle=.01;tur++;ilerle(Math.min(1,tur/3))};
  return{basla(){ilerle(0);sor()},coz(){const l=sec.querySelectorAll('button');l[Math.random()*l.length|0]?.click()},
   update(dt){g=g.map((v,i)=>v+(gg[i]-v)*Math.min(1,dt*4));if(bekle){bekle+=dt;if(bekle>2.8){bekle=0;if(tur==3&&!iyi())sor();else if(tur>=3){imza=gg[0]>=50&&gg[1]>=50;son=.01;soyle(imza?'Barıştılar!':'Bugün barışmadılar.')}else sor()}}
    if(son){son+=dt;if(son>3)bit(imza?m.iyi:'Bugün barışmadılar. Ama haftaya yine konuşacaklar. İstersen bir daha dene.')}},
   draw(){gok('#e4e8f3','#f7f3ea');for(let i=0;i<3;i++){const x=W*(i+.5)/3,w=Math.min(130,W*.26);kut(x-w/2,54,w,150,4,'#fff');kut(x-w/2+7,61,w-14,136,2,'#bcd8ee');c.save();c.beginPath();c.rect(x-w/2+7,61,w-14,136);c.clip();dai(x-w*.3,206,46,'#8fb58b');dai(x+w*.3,210,56,'#a9c4a2');bulut(x+Math.sin(T*.3+i)*20,96,.5,'#fff');c.restore()}
    kut(0,430,W,H,0,'#a33f35');kut(0,424,W,8,0,'#7d2d26');const bay=(x,a,b)=>{ciz('#a98242',5,x,424,x,228);dai(x,224,6,SA);const d=Math.sin(T*2+x)*4;cok(a,x,232,x+50,238+d,x+46,284+d,x,278);cok(b,x+18,234+d*.4,x+34,236+d*.6,x+32,282+d*.7,x+17,280+d*.4)};bay(W<500?8:W*.12,AF,'#fff');bay(W<500?W-54:W*.88-50,BF,'#ffe08a');
    const s=W<500?1.8:2.5,sm=son&&imza?Math.min(1,son):0,ax=W*(W<500?.22:.27)+sm*W*.08,bx=W-ax;const ki=(x,f,i)=>{insan(x,410-(kon==i?Math.abs(Math.sin(T*6))*5:0),s,f,{ten:i?'#c98d62':TEN,yuz:g[i]>=50?1:-1,bak:i?-1:1,kol:0,faz:i*2})};ki(ax,AF,0);ki(bx,BF,1);insan(W/2,400,s,'#3a3f52',{is:'buyukelci',kol:bekle?.6+Math.sin(T*8)*.4:0});
    kut(W*.08,392,W*.84,22,8,'#7a4a2b');kut(W*.08+20,412,W*.84-40,70,4,'#5b3218');
    yer(W/2,388,1,()=>{kut(-44,-6,88,10,2,'#fff');ciz('#5a9bd0',3,-34,-2,-14,1,6,-3,34,0);if(son&&imza){ciz(N,2,-30,2,-22,-3,-16,2);ciz(R,2,14,2,20,-3,28,2)}});
    [[ax,A,AF],[bx,B,BF]].forEach(([x,a,f],i)=>{const w=W<500?112:150;x=kis(x,w/2+4,W-w/2-4);kut(x-w/2,440,w,46,10,'#fff');yaz(a,x,458,W<500?12.5:14,INK);kut(x-w/2+10,466,w-20,10,5,'#e6e3da');kut(x-w/2+10,466,(w-20)*g[i]/100,10,5,g[i]>=65?KO:f)});
    if(kon>=0){const x=kon?bx:ax,y=410-58*s;kut(x-24,y-32,48,28,12,'#fff');cok('#fff',x-6,y-6,x+8,y-6,x,y+6);for(let i=0;i<3;i++)dai(x-12+i*12,y-18+Math.sin(T*7+i)*2.5,3.4,INK)}
    if(son&&imza)konfeti(son)}}
}

/* ---- doktor ---- */
const HAS={
 deniz:{ad:'Deniz, 9 yaşında',b:3.5,f:'#8fc1d6',sac:'#5b3a22',der:'“Yemek yerken boğazım acıyor.”',sorun:'bogaz',bul:'Boğazı kıpkırmızı olmuş. Ne yapalım?',ilac:'İlaç ver',iyi:'İlacını aldı. Birkaç güne iyi olur.'},
 ayse:{ad:'Ayşe teyze',b:4.3,f:'#c9b6d9',topuz:1,ten:'#dba982',der:'“Merdivenden düştüm. Kolum çok acıyor.”',sorun:'kol',bul:'Kolu kırılmış. Ne yapalım?',ilac:'Kolunu alçıya al',iyi:'Alçı, kolu sert sert tutar. Kemik iyileşir.',sargi:1},
 can:{ad:'Can, 12 yaşında',b:3.8,f:'#f0c27a',sac:'#2c2019',der:'“Kalbim çok hızlı atıyor.”',sorun:'kalp',bul:'Kalbi bir hızlı, bir yavaş atıyor. Ne yapalım?',ilac:'Kalbinin filmini çek',iyi:'Filme baktın. Kalbi iyi, korkacak bir şey yok.'},
 ela:{ad:'Ela, 7 yaşında',b:3.3,f:'#f2a9b5',sac:'#7a4a22',der:'“Çok baklava yedim. Karnım ağrıyor.”',sorun:'karin',bul:'Karnı şişmiş. Ne yapalım?',ilac:'Çorba içsin, dinlensin',iyi:'Bugün çorba içecek. Yarın iyi olur.'},
 fatma:{ad:'Fatma nine',b:4.1,f:'#b9c9a0',topuz:1,der:'“Halıya takıldım, düştüm. Kolum acıyor.”',sorun:'kol',bul:'Kolu şişmiş ama kırık değil. Ne yapalım?',ilac:'Buz koy, sar',iyi:'Kolunu sardın. Birkaç güne iyi olur.',sargi:1},
 yusuf:{ad:'Yusuf öğretmen',b:4.5,f:'#9fb4d8',sac:'#3a2a20',der:'“Çok konuştum, sesim çıkmıyor.”',sorun:'bogaz',bul:'Boğazı yorulmuş. Ne yapalım?',ilac:'Üç gün konuşmasın',iyi:'Üç gün hiç konuşmayacak. Sonra sesi geri gelir.'},
 murat:{ad:'Murat Bey',b:4.5,f:'#a9d1b4',sac:'#3a2a20',der:'“Karnım çok ağrıyor, yürüyemiyorum.”',sorun:'karin',bul:'Karnının içi hastalanmış. İlaç yetmez. Ne yapalım?',ilac:'Ameliyat et',tip:'dikis',sn:'Murat Bey uyandı, sana teşekkür etti.'},
 ipek:{ad:'İpek, 13 yaşında',b:3.9,f:'#d9b6c9',sac:'#4a2a18',der:'“Düştüm, kolumu cam kesti.”',sorun:'kol',bul:'Kolundaki kesik büyük. Ne yapalım?',ilac:'Dikiş at',tip:'dikis',sn:'İpek’in kolu iyileşiyor.'},
 kaan:{ad:'Kaan, 14 yaşında',b:4,f:'#a5cf9a',sac:'#2c2019',der:'“Maçta düştüm. Kolumu oynatamıyorum.”',sorun:'kol',bul:'Kemiği kırılmış, parçaları kaymış. Ne yapalım?',ilac:'Kemiği düzelt',tip:'kemik',sn:'Kaan iki ay sonra yine top oynayacak.'},
 bora:{ad:'Bora, 16 yaşında',b:4.3,f:'#8fb0d9',sac:'#7a4a22',der:'“Karda kayarken düştüm. Kolum çok acıyor.”',sorun:'kol',bul:'Kemiği kırılmış, parçaları kaymış. Ne yapalım?',ilac:'Kemiği düzelt',tip:'kemik',sn:'Bora kışın yine kayacak.'},
 elvan:{ad:'Elvan, 10 yaşında',b:3.6,f:'#f3d08a',sac:'#1f1611',der:'“Ateşim var, karnım da ağrıyor.”',sorun:'karin',bul:'Karnında mikrop olabilir. Mikroplar çok küçüktür, gözle görünmez. Ne yapalım?',ilac:'Mikroskopla bak',tip:'mikrop',sn:'Elvan ilacını aldı, ateşi düştü.'}};
const HNOK={bogaz:[0,-31,'Boğazına bak','Boğazı iyi. Başka yerine bak.'],kalp:[4,-23,'Kalbini dinle','Kalbi iyi. Başka yerine bak.'],karin:[-3,-12,'Karnına bak','Karnı iyi. Başka yerine bak.'],kol:[19,-14,'Koluna bak','Kolu iyi. Başka yerine bak.']};
const monitor=v=>{const mw=Math.min(280,W*.6),mx=W<500?14:W/2-mw/2-150;kut(mx,84,mw,84,8,INK);c.strokeStyle='#2fe08a';c.lineWidth=2.5;c.beginPath();for(let q=0;q<=mw-20;q+=3){const p=((q/(mw-20))*3+T*1.2)%1,yy=p>.4&&p<.46?-28:p>=.46&&p<.52?16:p>.62&&p<.7?-7:0;c.lineTo(mx+10+q,132+yy)}c.stroke();if(v>0){c.globalAlpha=Math.min(1,v*2);yaz('✓',W/2+(W<500?90:110),146,54,'#2fe08a');c.globalAlpha=1}};
const AME={
 dikis(son_){const DK=4,TUR=1.9;let d=0,nz=0,iska=0,vur=0;const faz=()=>nz/TUR%1,at=()=>{if(d>=DK||sahne.bekle)return;const f=faz();if(f>.6){d++;vur=.5;nz=0;ilerle(2/3+d/DK/3);soyle(d<DK?`Oldu! ${DK-d} dikiş kaldı.`:'Bitti! Dikişler tamam.');if(d==DK)son_(iska>2?'Dikişler zordu ama sen bırakmadın.':'Dikişleri çok güzel attın.')}else{iska++;soyle('Daha erken. Halka yeşil olunca dokun.')}};
  soyle('Halka küçülüyor. Yeşil olunca dokun.');secenek([['Dikiş at',at]]);
  return{coz(){if(faz()>.74&&faz()<.92)at()},down:at,key(k,on){if(on&&(k==' '||k=='Enter'))at()},update(dt){vur-=dt;if(d<DK)nz+=dt},draw(){const bw=Math.min(460,W*.8),x0=W/2-bw/2,gx=bw/DK;kut(x0-14,262,bw+28,150,26,'#f0c6a4');ciz('#b5654c',4,x0+8,338,x0+bw-8,338);for(let k=0;k<d;k++){const x=x0+gx*(k+.5);ciz(INK,3,x-7,322,x+7,354);ciz(INK,3,x+7,322,x-7,354)}
   if(d<DK){const x=x0+gx*(d+.5),f=faz(),ok=f>.6;c.lineWidth=4;c.strokeStyle='#fff';c.beginPath();c.arc(x,338,24,0,TAU);c.stroke();c.lineWidth=6;c.strokeStyle=ok?'#2fbf71':SA;c.beginPath();c.arc(x,338,24+70*(1-Math.min(1,f/.84)),0,TAU);c.stroke();ciz('#dfe3ee',5,x+16,322,x+70,270);kut(x+58,250,20,28,8,'#e9f6f4')}monitor(vur)}}},
 kemik(son_){const L=Math.min(560,W*.88),n=5,w=L/n;let p=Array.from({length:n},(_,i)=>i==0||i==n-1?{ok:1,x:0,y:0,a:0}:{ok:0,x:rnd(-40,40),y:(i%2?-1:1)*rnd(66,92),a:rnd(-.5,.5)}),tut=-1,vur=0,sx=0,sy=0;const ev=i=>[W/2-L/2+w*(i+.5),338],kal=()=>p.filter(q=>!q.ok).length;
  const otur=(i,bir)=>{const q=p[i];if(q.ok)return;if(Math.hypot(q.x,q.y)<(bir?85:40)){q.ok=1;q.x=q.y=q.a=0;vur=.6;tut=-1;const k=kal();ilerle(1-k/9);soyle(k?`Oldu! ${k} parça kaldı.`:'Bitti! Kemik düzeldi.');if(!k)son_('Kemiğin bütün parçalarını yerine koydun.')}};
  soyle('Kemik parçasını parmağınla sürükle, boş yere koy.');secenek([]);
  return{coz(){const i=p.findIndex(q=>!q.ok);if(i>=0){const[a,b]=ev(i);this.down(a+p[i].x,b+p[i].y);p[i].x*=.7;p[i].y*=.7;otur(i)}},down(a,b){tut=p.map((q,i)=>[i,q.ok?1e9:Math.hypot(ev(i)[0]+q.x-a,ev(i)[1]+q.y-b)]).sort((x,y)=>x[1]-y[1])[0];tut=tut[1]<80?tut[0]:-1;sx=a;sy=b},move(a,b){if(tut<0||!fare.bas)return;const q=p[tut];q.x+=a-sx;q.y+=b-sy;sx=a;sy=b;otur(tut)},up(){if(tut>=0)otur(tut,1);tut=-1},key(k,on){if(!on)return;const i=p.findIndex(q=>!q.ok),d={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[k];if(i>=0&&d){p[i].x+=d[0];p[i].y+=d[1];otur(i)}},
   update(dt){vur-=dt;p.forEach((q,i)=>{if(!q.ok)q.a*=1-Math.min(1,dt*(i==tut?6:0))})},draw(){kut(W/2-L/2-22,200,L+44,276,18,'#101c33');const kem=f=>{kut(-L/2+18,-22,L-36,44,16,f);for(const s of[-1,1]){dai(s*(L/2-20),-17,22,f);dai(s*(L/2-20),17,22,f)}};
    c.globalAlpha=.22;yer(W/2,338,1,()=>kem('#cfe0f7'));c.globalAlpha=1;p.forEach((q,i)=>{const[a,b]=ev(i);yer(a+q.x,b+q.y,1,()=>{c.beginPath();const z=(k,s)=>k==0||k==n?0:(k*37%13-6)*s;c.moveTo(-w/2+z(i,1),-50);c.lineTo(w/2+z(i+1,1),-50);c.lineTo(w/2+z(i+1,-1),50);c.lineTo(-w/2+z(i,-1),50);c.closePath();c.clip();c.translate(W/2-a,0);kem(q.ok?'#f3f6ff':i==tut?'#ffe9b8':'#cfe0f7')},q.a)});monitor(vur)}}},
 mikrop(son_){const n=6;let m=[],k=0,vur=0,pat=[],yan=0;const R0=()=>Math.min(170,W*.44),CY=330;for(let i=0;i<n+5;i++)m.push({t:i<n,a:rnd(0,TAU),r:rnd(.1,.8),v:rnd(.15,.4)*(i%2?1:-1),f:rnd(0,9)});const yr=q=>[W/2+Math.cos(q.a)*q.r*R0(),CY+Math.sin(q.a)*q.r*R0()*.86];
  const tut=(a,b)=>{const q=m.map(q=>[q,Math.hypot(yr(q)[0]-a,yr(q)[1]-b)]).sort((x,y)=>x[1]-y[1])[0];if(!q||q[1]>52)return;if(!q[0].t){yan++;soyle('Bu mikrop değil. Yeşil olanlara dokun.');return}pat.push({x:yr(q[0])[0],y:yr(q[0])[1],t:0});m=m.filter(z=>z!=q[0]);k++;vur=.4;ilerle(2/3+k/n/3);soyle(k<n?`Yakaladın! ${n-k} mikrop kaldı.`:'Bitti! Hepsini buldun.');if(k==n)son_(yan?'Mikropların hepsini buldun.':'Mikropların hepsini buldun, hiç şaşırmadın.')};
  soyle('Mikroskop küçük şeyleri büyük gösterir. Yeşil mikroplara dokun.');secenek([]);
  return{coz(){const q=m.find(q=>q.t);if(q)tut(...yr(q))},down:tut,key(q,on){if(on&&(q==' '||q=='Enter')){const z=m.filter(z=>z.t).sort((a,b)=>a.r-b.r)[0];if(z)tut(...yr(z))}},update(dt){vur-=dt;m.forEach(q=>{q.a+=q.v*dt;q.r=kis(q.r+Math.sin(T+q.f)*dt*.16,.06,.84)});pat.forEach(q=>q.t+=dt*2.4);pat=pat.filter(q=>q.t<1)},
   draw(){const r=R0();dai(W/2,CY,r+16,'#0b1420');dai(W/2,CY,r,'#f7e6ec');c.save();c.beginPath();c.arc(W/2,CY,r,0,TAU);c.clip();for(let i=0;i<14;i++)elp(W/2+Math.cos(i*2.4)*r*(i%5)/5,CY+Math.sin(i*2.4)*r*(i%5)/5,34,26,'#f3d6df',i);for(const q of m){const[x,y]=yr(q);yer(x,y,1,()=>{if(q.t){for(let i=0;i<9;i++){const a=i*TAU/9;ciz('#3f9a57',4,Math.cos(a)*12,Math.sin(a)*12,Math.cos(a)*23,Math.sin(a)*23);dai(Math.cos(a)*23,Math.sin(a)*23,3,'#3f9a57')}dai(0,0,16,'#58bd72');dai(-5,-3,2.6,INK);dai(5,-3,2.6,INK);ciz(INK,2,-5,-8,-2,-7);ciz(INK,2,5,-8,2,-7);ciz(INK,2,-4,6,4,6)}else{dai(0,0,19,'#e58a94');dai(0,0,11,'#d8707c')}},T*q.v)}for(const q of pat){c.strokeStyle='#58bd72';c.lineWidth=5*(1-q.t);c.beginPath();c.arc(q.x,q.y,16+q.t*34,0,TAU);c.stroke()}c.restore();monitor(vur)}}}};
function doktor(bit,m){
  const L=m.h.map(k=>HAS[k]);let i=0,bak={},el=null,bul=0,iyi=0,gel=0,yan=0,ame=null,son=0,sonY='';
  const s=()=>L[i].b*(W<500?1:1.18),ox=()=>W*(W<500?.6:.52),OY=432,nk=k=>[ox()+HNOK[k][0]*s(),OY-4*s()+HNOK[k][1]*s()];
  const nok=()=>secenek(Object.keys(HNOK).filter(k=>!bak[k]).map(k=>[HNOK[k][2],()=>bakis(k)])),yeni=()=>{bak={};bul=iyi=gel=0;el=null;soyle(`${L[i].ad}: ${L[i].der}`);nok()};
  const bakis=k=>{if(bul||iyi||ame||bak[k])return;bak[k]=1;el={k,t:0};if(k==L[i].sorun){bul=1;soyle(L[i].bul);secenek(kar(L.map(h=>h.ilac)).map(a=>[a,()=>ver(a)]))}else{soyle(HNOK[k][3]);nok()}};
  const ver=a=>{if(iyi||ame)return;if(a!=L[i].ilac){yan++;soyle('Bu onu iyileştirmez. Bir daha seç. '+L[i].der);return}secenek([]);if(L[i].tip)ame=AME[L[i].tip](y=>{sonY=y;son=.01;secenek([])});else{iyi=.01;soyle(L[i].iyi)}};
  return{basla(){ilerle(0);yeni()},coz(){if(ame){if(!son)ame.coz()}else if(gel>=1&&!iyi){bakis(L[i].sorun);ver(L[i].ilac)}},
   down(a,b){if(ame)return son?0:ame.down(a,b);const k=Object.keys(HNOK).map(k=>[k,Math.hypot(nk(k)[0]-a,nk(k)[1]-b)]).sort((x,y)=>x[1]-y[1])[0];if(k[1]<30)bakis(k[0])},move(a,b){ame?.move?.(a,b)},up(){ame?.up?.()},key(k,on){if(ame&&!son)ame.key?.(k,on)},
   update(dt){gel=Math.min(1,gel+dt*1.5);if(el)el.t+=dt;ame?.update(dt);if(iyi){iyi+=dt;if(iyi>2.4){i++;ilerle(i/3);yeni()}}if(son){son+=dt;if(son>2.6)bit(`Üç hasta da iyileşiyor. ${sonY} ${L[i].sn}`)}},
   draw(){if(ame){gok('#0f3a44','#1b5661');dai(W/2,-30,130,'#e9f6f4');c.globalAlpha=.1;cok('#fff',W/2-120,60,W/2+120,60,W*.98,H,W*.02,H);c.globalAlpha=1;kut(0,190,W,H,0,'#3f8f86');for(let k=0;k<6;k++)ciz('#377f77',3,W*k/5-40,200,W*k/5+20,H);ame.draw();return}
    gok('#dcebf3','#f5f9fb');kut(0,OY-8,W,H,0,'#bcd0dc');kut(W*.05,64,Math.min(170,W*.36),110,6,'#fff');kut(W*.05+8,72,Math.min(170,W*.36)-16,94,3,'#bcd3f5');bulut(W*.05+60+Math.sin(T*.3)*16,124,.5,'#fff');yer(W-(W<500?58:130),116,1,()=>{kut(-44,-46,88,92,5,'#24365c');for(let q=0;q<4;q++){c.strokeStyle='#cfe0f7';c.lineWidth=3;c.beginPath();c.ellipse(0,-22+q*14,24-q*2,8,0,Math.PI*.1,Math.PI*.9);c.stroke()}ciz('#cfe0f7',4,0,-34,0,34)});
    const x=ox()+(1-yum(gel))*W;kut(ox()-(W<500?100:170),OY-62,W<500?215:340,18,6,'#fff');kut(ox()-(W<500?100:170),OY-46,W<500?215:340,34,3,'#9db7c8');
    const h=L[i],ten=h.ten||TEN,sc=h.topuz?'#b9b9c4':h.sac;yer(x,OY,s(),()=>{insan(0,0,1,h.f,{sacsiz:1,ten,yuz:iyi?1:-1,bak:-1});if(h.topuz)dai(0,-55,6,sc);c.fillStyle=sc;c.beginPath();c.arc(0,-46,11.4,Math.PI,0);c.fill();ciz(h.f,5.5,9,-21,19,-13);if(iyi&&h.sargi){ciz('#fff',8,10,-21,20,-12);ciz('#fff',1.6,-6,-32,18,-10)}else dai(20,-12,3,ten)});
    insan(W<500?W*.2:ox()-250,OY+34,W<500?2.4:3.1,N,{is:'doktor',bak:1,kol:.2+Math.sin(T*2)*.1});
    if(gel==1&&!iyi&&!sahne.bekle)for(const k in HNOK){const[a,b]=nk(k);if(bak[k]&&k!=h.sorun){dai(a,b,10,KO);ciz('#fff',3,a-4,b,a-1,b+3,a+5,b-4)}else{const p=(T*1.2)%1;c.globalAlpha=1-p;dai(a,b,10+p*14,'#fff');c.globalAlpha=1;dai(a,b,10,bak[k]?'#d8432f':'#fff');dai(a,b,6.5,bak[k]?'#fff':R)}}
    if(iyi)for(let q=0;q<6;q++){const p=iyi*.7-q*.1;if(p>0&&p<1){c.globalAlpha=1-p;yer(ox()+(q-2.5)*34,OY-190-p*80,1,()=>{dai(-6,-4,7,'#d8432f');dai(6,-4,7,'#d8432f');cok('#d8432f',-12.4,-1,12.4,-1,0,14)});c.globalAlpha=1}}}}
}

/* ---- astronot ---- */
function roket(ates){if(ates)for(let i=0;i<3;i++){const h=46+Math.sin(T*40+i)*14-i*12;cok([R,SA,"#fff3c4"][i],-15+i*4,0,15-i*4,0,0,h)}cok(R,-20,-8,-42,6,-20,-52);cok(R,20,-8,42,6,20,-52);c.fillStyle="#fff";c.beginPath();c.moveTo(-22,0);c.lineTo(-22,-110);c.quadraticCurveTo(-18,-160,0,-186);c.quadraticCurveTo(18,-160,22,-110);c.lineTo(22,0);c.fill();c.fillStyle=R;c.beginPath();c.moveTo(-17,-146);c.quadraticCurveTo(-10,-172,0,-186);c.quadraticCurveTo(10,-172,17,-146);c.fill();dai(0,-112,12,N);dai(0,-112,8,"#8fb0e6");kut(-22,-40,44,7,0,N)}
function astronot(bit,m){
  if(m.tip!='kablo')return{inis:ayInis,mars:marsArac,kalkan,foto:uzayFoto}[m.tip](bit);
  const G=4,D=[[0,-1],[1,0],[0,1],[-1,0]],p=Array.from({length:16},()=>({b:0,a:0,g:0,on:false})),gor=new Set([4]),yig=[4];
  while(yig.length){const q=yig.at(-1),x=q%G,y=q/G|0,s=kar([0,1,2,3]).find(d=>{const a=x+D[d][0],b=y+D[d][1];return a>=0&&b>=0&&a<G&&b<G&&!gor.has(b*G+a)});if(s==null){yig.pop();continue}const n=(y+D[s][1])*G+x+D[s][0];p[q].b|=1<<s;p[n].b|=1<<(s+2)%4;gor.add(n);yig.push(n)}
  p.forEach((t,i)=>{t.a=t.g=i!=4&&Math.random()<.5?0:1+(Math.random()*3|0)});
  let im=4,tus=false,bitti=0,ham=0,kalk=0,uc=0;const don=t=>{const r=t.a%4;return((t.b<<r)|(t.b>>(4-r)))&15};
  const ak=()=>{p.forEach(t=>t.on=false);const l=[4];p[4].on=true;while(l.length){const q=l.pop(),x=q%G,y=q/G|0,m=don(p[q]);D.forEach(([dx,dy],d)=>{const a=x+dx,b=y+dy,n=b*G+a;if(m>>d&1&&a>=0&&b>=0&&a<G&&b<G&&!p[n].on&&don(p[n])>>(d+2)%4&1){p[n].on=true;l.push(n)}})}};
  const say=()=>p.filter(t=>t.on).length,olc=()=>{const s=Math.min(76,(W-40)/4);return{s,x:W/2-s*2,y:H-s*4-26}};
  const cevir=k=>{if(bitti||uc<1||sahne.bekle)return;p[k].a++;ham++;ak();ilerle(say()/16);if(say()==16){bitti=.01;soyle('Işıklar yandı!')}else soyle(`Dokun, kabloları birleştir. ${16-say()} parça kaldı.`)};
  ak();return{hazir:()=>uc>=1,basla(){kalk=.01;soyle('3... 2... 1...')},coz(){const k=p.findIndex(t=>t.a%4&&don({b:t.b,a:t.a})!=t.b);if(k>=0)cevir(k)},
   down(a,b){tus=false;const o=olc(),x=Math.floor((a-o.x)/o.s),y=Math.floor((b-o.y)/o.s);if(x>=0&&y>=0&&x<4&&y<4)cevir(im=y*4+x)},
   key(k,on){if(!on)return;tus=true;const x=im%4,y=im/4|0;if(k=='ArrowLeft'&&x)im--;if(k=='ArrowRight'&&x<3)im++;if(k=='ArrowUp'&&y)im-=4;if(k=='ArrowDown'&&y<3)im+=4;if(k==' '||k=='Enter')cevir(im)},
   update(dt){if(uc<1){const o=kalk;kalk+=dt;if(o<1.6&&kalk>=1.6)soyle('Roket kalkıyor!');if(kalk>5.6){uc=1;ilerle(say()/16);soyle('Kablolara dokun, çevir. Şimşeğin yanından başla.')}return}uc+=dt;p.forEach(t=>t.g+=(t.a-t.g)*Math.min(1,dt*14));if(bitti){bitti+=dt;if(bitti>2.6)bit('Kabloları bağladın, ışıklar yandı. Uzaydaki arkadaşların sana sarıldı.')}},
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
function arkeolog(bit,m){
  const B=BULUNTU[m.b],TM=TEMA[m.tema||'col'],parca=i=>{c.save();c.translate(-PMER[i][0],-PMER[i][1]);c.beginPath();for(let k=0;k<PARCA[i].length;k+=2)c.lineTo(PARCA[i][k],PARCA[i][k+1]);c.closePath();c.clip();B();c.restore()};
  const UST=205,HU=14;let top_,kir,fx=W/2,fy=350,once=null,bitti=0,toz=[],ok={x:0,y:0},par=[],tas=[];
  function kurul(){top_=document.createElement('canvas');top_.width=W;top_.height=H-UST;const g=top_.getContext('2d');g.fillStyle=TM.t;g.fillRect(0,0,W,H);for(let i=0;i<W*1.6;i++){g.fillStyle=TM.n[i%3];g.beginPath();g.arc(Math.random()*W,Math.random()*(H-UST),rnd(1,4),0,TAU);g.fill()}kir=new Set();
   const hu=kar([0,1,2,3,4,5]),w=(W-20)/3;par=PARCA.map((_,i)=>({x:10+w*(hu[i]%3+.5)+rnd(-1,1)*Math.max(0,w/2-56),y:UST+70+(hu[i]/3|0)*150+rnd(-14,14),d:rnd(-.6,.6),t:0}));tas=Array.from({length:9},()=>[rnd(20,W-20),rnd(UST+20,H-20),rnd(6,13)])}
  kurul();
  const fir=(x,y)=>{if(bitti||sahne.bekle)return;const g=top_.getContext('2d');const a=once||{x,y};g.globalCompositeOperation='destination-out';g.lineWidth=84;g.lineCap='round';g.beginPath();g.moveTo(a.x,a.y-UST);g.lineTo(x+.01,y-UST);g.stroke();const n=Math.ceil(Math.hypot(x-a.x,y-a.y)/10)||1;
   for(let i=0;i<=n;i++){const px=a.x+(x-a.x)*i/n,py=a.y+(y-a.y)*i/n;for(let u=-42;u<=42;u+=HU)for(let v=-42;v<=42;v+=HU)if(u*u+v*v<1800)kir.add(((px+u)/HU|0)+','+((py+v)/HU|0))}
   if(y>UST)toz.push({x,y,vx:rnd(-60,60),vy:rnd(-90,-20),t:0});once={x,y};
   par.forEach((p,i)=>{if(p.t)return;let v=0,n=0;for(let a=-28;a<=28;a+=HU)for(let b=-28;b<=28;b+=HU){n++;if(kir.has(((p.x+a)/HU|0)+','+((p.y+b)/HU|0)))v++}if(v/n>.6){p.t=.01;const k=par.filter(q=>q.t).length;ilerle(k/5);soyle(k<5?`Bir parça buldun! ${5-k} parça kaldı.`:'Beş parçayı da buldun!')}})};
  let ew=W;return{boyut(){if(Math.abs(W-ew)>40&&!bitti){ew=W;kurul();ilerle(0)}},basla(){ilerle(0);soyle(m.tema=='kar'?'Parmağını karın üstünde sürükle.':m.tema=='deniz'?'Parmağını kumun üstünde sürükle.':'Parmağını toprağın üstünde sürükle.')},fir,par:()=>par,
   down(a,b){once=null;fx=a;fy=b;fir(a,b)},move(a,b){fx=a;fy=b;if(fare.bas)fir(a,b)},up(){once=null},
   key(k,on){const v=on?1:0;if(k=='ArrowLeft')ok.x=-v;if(k=='ArrowRight')ok.x=v;if(k=='ArrowUp')ok.y=-v;if(k=='ArrowDown')ok.y=v;if(!ok.x&&!ok.y)once=null},
   update(dt){if(ok.x||ok.y){fx=kis(fx+ok.x*300*dt,10,W-10);fy=kis(fy+ok.y*300*dt,UST,H-10);fir(fx,fy)}par.forEach(p=>{if(p.t)p.t=Math.min(1,p.t+dt*1.1)});toz.forEach(q=>{q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=160*dt});toz=toz.filter(q=>q.t<.6);if(par.every(p=>p.t==1)){bitti+=dt;if(bitti>2.6)bit(m.son)}},
   draw(){gok(...TM.g);if(TM.f)TM.f();else{dai(W*.84,54,26,'#ffb45c');tepe('#dcb98a',178,14,.008);yer(W*.1,UST,.75,()=>{ciz('#7a5a3e',4,0,-90,0,-104);cok('#f3e8cf',-62,0,-50,-54,0,-92,50,-54,62,0);cok('#d6c49c',0,-92,50,-54,62,0,34,0);cok('#5b4630',-16,0,-2,-66,14,0);ciz(R,3,-50,-54,0,-92,50,-54)})}insan(W<500?W*.2:W*.26,UST+2,1.6,R,{is:'arkeolog',bak:1,kol:-.4+Math.sin(T*3)*.2});
    kut(0,UST,W,H,0,TM.a);for(const[x,y,r]of tas)elp(x,y,r*1.3,r,TM.s);par.forEach((p,i)=>{if(!p.t)yer(p.x,p.y,.8,()=>parca(i),p.d)});c.drawImage(top_,0,UST,W,H-UST);
    const vx=W*.55,vy=106;if(bitti){c.save();c.translate(vx,vy);c.rotate(T*.3);for(let i=0;i<10;i++){c.rotate(TAU/10);cok('rgba(255,255,255,.55)',0,0,-14,-150,14,-150)}c.restore()}
    c.globalAlpha=.16;yer(vx,vy,1.15,B);c.globalAlpha=1;
    par.forEach((p,i)=>{if(p.t){const e=yum(p.t);yer(p.x+(vx+PMER[i][0]*1.15-p.x)*e,p.y+(vy+PMER[i][1]*1.15-p.y)*e-Math.sin(e*3.14)*50,.8+.35*e,()=>parca(i),p.d*(1-e))}});
    for(const q of toz){c.globalAlpha=1-q.t/.6;dai(q.x,q.y,5,TM.z);c.globalAlpha=1}
    if(!bitti&&fy>UST-20)yer(fx,fy,1,()=>{ciz('#7a3a22',9,12,-16,42,-54);kut(-14,-18,30,12,3,'#8d94ab');for(let i=0;i<6;i++)ciz('#f3dcc0',4,-11+i*5,-6,-14+i*5.6+Math.sin(T*20+i)*(fare.bas?3:0),14)},.1)}}
}

/* ---- pilot: diğer günler ---- */
function pilotDamla(bit,m){ // yangına su, köylere yardım kutusu
  const yg=m.tip=='yangin',N0=yg?6:5,HIZ=()=>W<500?105:150,DUS=yg?.85:1.5,GY=H-70,PX=()=>Math.min(190,W*.28),hx=()=>PX()+HIZ()*DUS;let y=170,he=[],d=[],ok=0,gec=0,son=0,yol=0,bk=0,ara=.8,cik=0;
  const at=()=>{if(son||bk>0)return;bk=.5;d.push({t:0})};
  return{basla(){ilerle(0);soyle(yg?'Beyaz halka ateşin üstüne gelince dokun.':'Beyaz halka köyün üstüne gelince dokun.');secenek([[yg?'Suyu dök':'Kutuyu bırak',at]])},coz(){if(he.some(o=>!o.s&&Math.abs(o.x-hx())<16))at()},down:at,key(k,on){if(on&&(k==' '||k=='Enter'))at()},
   update(dt){yol+=dt;bk-=dt;y=170+Math.sin(T*1.3)*8;ara-=dt;if(ara<0&&cik<N0){ara=rnd(2.7,3.4);cik++;he.push({x:W+60,s:0,g:0})}for(const o of he){o.x-=HIZ()*dt;if(o.s)o.s+=dt;if(!o.g&&!o.s&&o.x<PX()-40){o.g=1;gec++}}he=he.filter(o=>o.x>-90);
    for(const q of d){q.t+=dt/DUS;if(q.t>=1&&!q.b){q.b=.01;const o=he.find(o=>!o.s&&Math.abs(o.x-PX())<(yg?88:84));if(o){o.s=.01;ok++;soyle(yg?'Ateş söndü!':'Kutu köye indi!')}else soyle(yg?'Su ateşe gelmedi. Öbür ateşi bekle.':'Kutu tarlaya düştü. Öbür köyü bekle.')}if(q.b)q.b+=dt}d=d.filter(q=>!q.b||q.b<.7);
    ilerle((ok+gec)/N0);if(ok+gec>=N0&&!son){son=.01;secenek([]);soyle(yg?'Bitti! Eve dönüyorsun.':'Kutular bitti! Eve dönüyorsun.')}if(son){son+=dt;if(son>2.4)bit(yg?`${ok==N0?`${N0} ateşin hepsini söndürdün.`:`${N0} ateşten ${ok} tanesini söndürdün.`} ${ok==N0?'Orman kurtuldu!':'Kalanları itfaiyeciler söndürdü. Orman kurtuldu!'}`:`${ok==N0?`${N0} köyün hepsi kutusunu aldı.`:`${N0} kutudan ${ok} tanesi köye indi.`} ${ok==N0?'Kutularda ilaç ve ekmek vardı.':'Tarlaya düşenleri köylüler gidip aldı.'}`)}},
   draw(){gok(yg?'#e8b98a':'#b4c6d8',yg?'#f6dfc0':'#e6ebe6');if(yg)dai(W*.8,90,34,'#f08a4b');for(let i=0;i<6;i++)bulut(((i*260-yol*40)%1700+1700)%1700-120,60+i*53%90,.9,yg?'#d9a98a':'#f4f6f8');tepe(yg?'#8f8a5c':'#8fae9a',390,24,.007,yol*60);tepe(yg?'#6f7d4a':'#7a9c72',440,12,.011,yol*HIZ()*.7);kut(0,GY,W,H,0,yg?'#5f7040':'#86a86c');
    for(let i=0;i<W/60+2;i++){const x=((i*60-yol*HIZ())%(W+120)+W+120)%(W+120)-60;if(yg)yer(x,GY+4,.75,()=>{kut(-3,-8,6,12,1,'#5b4630');cok('#3f6b45',-17,-8,0,-52,17,-8)});else if(i%3==0)elp(x,GY+44,46,9,'#7fb0d6')}
    for(const o of he)yer(o.x,GY,1,()=>{if(yg){if(!o.s)for(let i=0;i<5;i++){const h=52+Math.sin(T*13+i*2)*14-Math.abs(i-2)*13;cok(i%2?SA:'#e2542c',-34+i*14,4,-22+i*14,-h,-8+i*14,4)}else for(let i=0;i<4;i++){c.globalAlpha=Math.max(0,.8-o.s*.5);dai(-20+i*13,-14-o.s*34-i*6,11+o.s*7,'#fff');c.globalAlpha=1}}else{elp(0,6,56,11,'#e9dcc0');for(const[a,f]of[[-74,R],[74,N]]){kut(a-20,-30,40,34,2,'#f3e4cc');cok(f,a-27,-30,a,-54,a+27,-30)}for(let i=0;i<3;i++)insan(-24+i*24,6-(o.s?Math.abs(Math.sin(T*9+i))*9:0),.75,[R,SA,YE][i],{ten:TEN,faz:i,yuz:o.s?1:-1,kol:1.2});if(o.s){kut(-12,-16,24,20,2,'#a8683f');ciz('#fff',3,0,-16,0,4)}}});
    if(!son){const x=hx(),y2=GY+4,yk=he.some(o=>!o.s&&Math.abs(o.x-x)<72);c.strokeStyle=yk?'#fff':'rgba(255,255,255,.65)';c.lineWidth=yk?6:3;c.setLineDash([9,7]);c.beginPath();c.ellipse(x,y2,64,17,0,0,TAU);c.stroke();c.setLineDash([])}
    for(const q of d){const t=Math.min(1,q.t),a=PX(),b=y+20+(GY-y-20)*(yg?t*t:t);if(yg){if(!q.b)for(let i=0;i<9;i++)elp(a+(i-4)*5*(1+t),b-i%3*14,5,10,'#5aa2dc');else for(let i=0;i<9;i++)dai(a+(i-4)*q.b*90,GY-Math.sin(q.b*4.5)*40,5,'#8cc4ee')}else if(!q.b)yer(a+Math.sin(q.t*7)*6,b,1,()=>{c.fillStyle=R;c.beginPath();c.arc(0,-40,30,Math.PI,0);c.fill();ciz('#fff',1.5,-28,-40,0,-10);ciz('#fff',1.5,28,-40,0,-10);kut(-11,-12,22,18,2,'#a8683f')},Math.sin(q.t*7)*.12)}
    yer(PX()+(son?son*son*90:0),y-(son?son*son*24:0),.85,()=>ucak(son?-.16:Math.sin(T*1.3)*.03))}}
}
function pilotHalka(bit){
  const N0=8,PX=()=>Math.min(170,W*.27);let y=250,ty=250,tus=0,h=[],ok=0,cik=0,ara=.6,son=0,yol=0,oy=250;
  return{basla(){ilerle(0);soyle('Işıklı halkaların içinden geç. Parmağını yukarı aşağı götür.')},coz(){const o=h.filter(o=>!o.g).sort((a,b)=>a.x-b.x)[0];if(o)ty=o.y},move(a,b){ty=kis(b,60,H-110)},down(a,b){ty=kis(b,60,H-110)},key(k,on){tus=k=='ArrowUp'?(on?-1:0):k=='ArrowDown'?(on?1:0):tus},
   update(dt){yol+=dt;if(tus)ty=kis(ty+tus*330*dt,60,H-110);if(son){son+=dt;y+=(H-78-y)*Math.min(1,dt*1.3);if(son>4)bit(`${ok==N0?`${N0} halkanın hepsinden geçtin`:`${N0} halkanın ${ok} tanesinden geçtin`}. Adaya indin, hasta çocuk ilacını aldı.`);return}y+=(ty-y)*Math.min(1,dt*5);ara-=dt;if(ara<0&&cik<N0){ara=2.3;cik++;oy=kis(oy+rnd(-110,110),95,H-150);h.push({x:W+60,y:oy,g:0})}
    for(const o of h){o.x-=(W<500?125:180)*dt;if(!o.g&&o.x<PX()){o.g=Math.abs(o.y-y)<86?1:2;if(o.g==1){ok++;soyle(`Geçtin! ${ok} halka oldu.`)}else soyle('Bunu kaçırdın. Öbür halkaya bak.');ilerle(h.filter(q=>q.g).length/N0)}}if(cik==N0&&h.every(o=>o.g)&&h.at(-1).x<PX()-60){son=.01;ilerle(1);soyle('Adaya geldin. Uçak iniyor.')}},
   draw(){gok('#0d1436','#33407e');for(let i=0;i<60;i++){c.globalAlpha=.4+.5*Math.abs(Math.sin(T+i));dai(((i*137-yol*12)%W+W)%W,i*53%330,1.4,'#fff')}c.globalAlpha=1;dai(W*.82,86,26,'#f6edd0');dai(W*.82-11,79,22,'#111943');kut(0,440,W,H,0,'#16214f');for(let i=0;i<9;i++)ciz('#33457f',2,((i*140-yol*120)%(W+140)+W+140)%(W+140)-60,456+i%4*20,((i*140-yol*120)%(W+140)+W+140)%(W+140)-20,456+i%4*20);
    if(son){const a=Math.max(0,W-son*W*.55);kut(a,H-52,W,52,0,'#4a5270');for(let i=0;i<16;i++)dai(a+i*60-(son*200)%60,H-46,4,i%2?SA:'#fff')}
    const hl=(o,on)=>{c.strokeStyle=o.g==1?'#8fe0a0':o.g==2?'rgba(255,255,255,.25)':SA;c.lineWidth=o.g==1?9:6;c.beginPath();c.ellipse(o.x,o.y,25,80,0,on?-Math.PI/2:Math.PI/2,on?Math.PI/2:Math.PI*1.5);c.stroke()};h.forEach(o=>hl(o,0));yer(PX()+(son>2?Math.min(80,(son-2)*40):0),y,.72,()=>ucak(son?0:kis((ty-y)*.004,-.35,.35)));h.forEach(o=>hl(o,1))}}
}

/* ---- astronot: diğer günler ---- */
const yildiz=(n=70)=>{gok('#05081c','#1c2757');for(let i=0;i<n;i++){c.globalAlpha=.35+.6*Math.abs(Math.sin(T+i));dai(i*137%W,i*53%H,1.4,'#fff')}c.globalAlpha=1};
const dunya=(x,y,r)=>{dai(x,y,r+r*.05,'rgba(120,170,255,.22)');c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.fillStyle='#3f7fc4';c.fill();for(let i=0;i<7;i++)elp(x-r+((i*r*.55+T*4)%(r*2.4)),y+((i*61%100)/50-1)*r*.7,r*.24+i*2,r*.14,'#5f9a63',i);for(let i=0;i<4;i++)elp(x-r+((i*r*.8+T*8)%(r*2.6)),y-r*.5+i*r*.33,r*.4,r*.05,'rgba(255,255,255,.6)');c.restore()};
function ayInis(bit){
  const US=[.22,.52,.82],GY=446;let x=W*.5,y=90,vx=0,vy=0,it=0,hx=null,k=0,sert=0,bekle=0,son=0,toz=0,oto=null;const tus={};
  return{basla(){ilerle(0);soyle('Birinci bayrağın yanına in. Basılı tut, yavaşla.')},coz(){oto=1},down(a){it=1;hx=a},move(a){if(it)hx=a},up(){it=0;hx=null},key(q,on){tus[q]=on},
   update(dt){toz=Math.max(0,toz-dt);const p=US[k]*W;if(son){son+=dt;if(son>2.4)bit(`Üç bayrağın da yanına indin. ${sert?`Araç ${sert} kere zıpladı ama kırılmadı.`:'Hem de yavaşça!'}`);return}
    if(bekle){bekle+=dt;if(bekle>1.4){bekle=0;if(++k==3){k=2;son=.01;soyle('Üçüne de indin!');return}soyle(['','İkinci','Üçüncü'][k]+' bayrağın yanına in.');vy=-150}return}
    let g=it||tus[' ']||tus.ArrowUp,yn=hx!=null?kis((hx-x)/90,-1,1):(tus.ArrowRight?1:0)-(tus.ArrowLeft?1:0);if(oto){yn=kis((p-x)/50-vx/60,-1,1);const hz=Math.abs(p-x)>34?(y>200?-40:20):kis((GY-y)*.5,40,100);g=vy>hz}
    vx+=(yn*150-vx)*Math.min(1,dt*2.4);vy+=(g?-125:46)*dt;x=kis(x+vx*dt,24,W-24);y=Math.max(60,y+vy*dt);if(y<=60)vy=Math.max(0,vy);this.g=g;
    if(y>=GY){y=GY;toz=.8;if(Math.abs(x-p)<62&&vy<150){bekle=.01;vx=vy=0;ilerle((k+1)/3);soyle('Çok güzel indin!')}else if(vy>=150){sert++;vy=-110;soyle('Çok hızlı indin, araç zıpladı! Ekrana basılı tut, yavaşla.')}else{vy=-120;soyle('Burası değil. Turuncu yuvarlağa in.')}}},
   draw(){yildiz();dunya(W*.8,110,W<500?44:66);c.fillStyle='#b9bcc9';c.beginPath();c.moveTo(0,H);for(let a=0;a<=W+20;a+=20)c.lineTo(a,GY+20+Math.sin(a*.02)*3);c.lineTo(W+20,H);c.fill();for(let i=0;i<8;i++)elp((i*157+30)%W,GY+46+i*19%46,24+i%3*8,7,'#9da1b2');
    US.forEach((u,i)=>{const a=u*W,b=i<k||bekle&&i==k||son;elp(a,GY+20,60,11,b?'#5fa878':i==k?SA:'#8d92a6');if(i==k&&!b){c.globalAlpha=.4+.3*Math.sin(T*5);c.strokeStyle=SA;c.lineWidth=3;c.beginPath();c.ellipse(a,GY+20,72,15,0,0,TAU);c.stroke();c.globalAlpha=1}ciz('#e6e8f0',3,a+62,GY+20,a+62,GY-30);cok(b?KO:R,a+62,GY-30,a+86,GY-22,a+62,GY-14);if(b)for(let q=0;q<2;q++)kut(a-34+q*18,GY+4,15,14,2,'#a8683f')});
    if(toz)for(let i=0;i<8;i++){c.globalAlpha=toz*.8;dai(x+(i-3.5)*(16+(.8-toz)*40),GY+16,9,'#d9dbe4');c.globalAlpha=1}
    yer(x,y,1,()=>{if(this.g&&!bekle&&!son)cok(SA,-9,12,9,12,0,34+Math.sin(T*40)*8);ciz('#c9ccd8',4,-16,4,-28,18);ciz('#c9ccd8',4,16,4,28,18);ciz('#c9ccd8',4,-34,18,-22,18);ciz('#c9ccd8',4,22,18,34,18);kut(-20,-10,40,22,4,SA);kut(-16,-36,32,28,9,'#eceef5');dai(0,-23,9,N);dai(0,-23,6,'#8fb0e6')},vx*.0016);if(!son&&!bekle){const v=Math.round(vy);kut(16,32,112,30,9,'rgba(255,255,255,.14)');yaz(v>=150?'Çok hızlı!':'Güzel',72,52,14,v>=150?'#ff9b84':'#9be8b0')}}}
}
function marsArac(bit){
  let x=W/2,y=H/2,a=0,hed=null,tas=[],cuk=[],k=0,tak=0,son=0,iz=[],dus=0;const tus={},uz=(p,q,r)=>Math.hypot(p.x-q.x,p.y-q.y)<r;
  while(cuk.length<5){const q={x:rnd(50,W-50),y:rnd(90,H-60),r:rnd(24,36)};if(!uz(q,{x:W/2,y:H/2},95)&&cuk.every(z=>!uz(z,q,z.r+q.r+44)))cuk.push(q);if(++dus>900)break}
  dus=0;while(tas.length<6){const q={x:rnd(30,W-30),y:rnd(80,H-40),f:tas.length};if(++dus>2000||(!uz(q,{x:W/2,y:H/2},70)&&cuk.every(z=>!uz(z,q,z.r+26))&&tas.every(z=>!uz(z,q,60))))tas.push(q)}
  const RT=['#5fb3c9','#e8c14d','#9a7bd0','#6fc07a','#f3ede0','#e58fb0'];
  return{basla(){ilerle(0);soyle('Renkli taşlara dokun, araç oraya gitsin.')},coz(){hed=tas[0]?{x:tas[0].x,y:tas[0].y}:null},down(p,q){hed={x:p,y:q}},move(p,q){if(fare.bas)hed={x:p,y:q}},key(q,on){tus[q]=on;if(on)hed=null},
   update(dt){if(son){son+=dt;if(son>2.2)bit('Altı taşı da topladın. Bilim insanları bu taşlara bakıp Mars’ı öğrenecek.');return}tak=Math.max(0,tak-dt);let dx=(tus.ArrowRight?1:0)-(tus.ArrowLeft?1:0),dy=(tus.ArrowDown?1:0)-(tus.ArrowUp?1:0);if(hed){dx=hed.x-x;dy=hed.y-y;if(Math.hypot(dx,dy)<6){hed=null;dx=dy=0}}const b=Math.hypot(dx,dy);if(b){const v=(tak?60:150)*dt,h=Math.atan2(dy,dx);let f=((h-a+Math.PI)%TAU+TAU)%TAU-Math.PI;a+=f*Math.min(1,dt*7);x=kis(x+dx/b*v,20,W-20);y=kis(y+dy/b*v,70,H-20);const s=iz.at(-1);if(!s||Math.hypot(s.x-x,s.y-y)>9){iz.push({x,y,a});if(iz.length>160)iz.shift()}}
    if(!tak&&cuk.some(q=>uz(q,{x,y},q.r-4))){tak=.8;soyle('Çukura girdin! Araç yavaşladı.')}tas=tas.filter(q=>{if(!uz(q,{x,y},36))return true;k++;ilerle(k/6);soyle(k<6?`Bir taş aldın! ${6-k} taş kaldı.`:'Hepsini topladın!');return false});if(k==6)son=.01},
   draw(){gok('#c96a42','#dd9560');for(let i=0;i<40;i++)elp(i*149%W,i*83%H,16+i%5*7,5+i%3*2,i%2?'#bd6039':'#e0a06c');for(const q of iz)yer(q.x,q.y,1,()=>{kut(-3,-15,5,7,1,'#a34f2e');kut(-3,8,5,7,1,'#a34f2e')},q.a);for(const q of cuk){elp(q.x,q.y,q.r+7,q.r*.8+6,'#e3a878');elp(q.x,q.y+3,q.r,q.r*.76,'#8a3f25')}
    tas.forEach(q=>{const p=(T*.9+q.f*.2)%1;c.globalAlpha=1-p;c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.arc(q.x,q.y,12+p*18,0,TAU);c.stroke();c.globalAlpha=1;cok(RT[q.f],q.x-12,q.y+6,q.x-8,q.y-9,q.x+5,q.y-12,q.x+13,q.y+1,q.x+7,q.y+10);cok('rgba(255,255,255,.45)',q.x-8,q.y-9,q.x+5,q.y-12,q.x-1,q.y-1)});
    if(hed){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.arc(hed.x,hed.y,9,0,TAU);c.stroke()}
    yer(x,y,1.1,()=>{for(const i of[-15,0,15])for(const j of[-15,15])kut(i-6,j-4,12,8,3,INK);kut(-20,-12,38,24,5,'#eceef5');kut(-16,-9,18,18,2,'#33559c');ciz('#a9c6ff',1,-7,-9,-7,9);ciz('#a9c6ff',1,-16,0,2,0);dai(11,0,6,SA);dai(13,0,3,INK)},a+(tak?Math.sin(T*30)*.08:0))}}
}
function kalkan(bit){
  const N0=10;let a=-Math.PI/2,ha=a,g=[],cik=0,ara=.8,ok=0,vur=0,son=0,par=[];const tus={},CX=()=>W/2,CY=286,R1=()=>Math.min(104,W*.27);
  return{basla(){ilerle(0);soyle('Taş nereden geliyorsa oraya dokun.')},coz(){const q=g.slice().sort((x,y)=>x.r-y.r)[0];if(q)ha=q.a},down(x,y){ha=Math.atan2(y-CY,x-CX())},move(x,y){ha=Math.atan2(y-CY,x-CX())},key(k,on){tus[k]=on},
   update(dt){if(son){son+=dt;if(son>2.2)bit(`${ok==N0?`${N0} taşın hepsini durdurdun.`:`${N0} taştan ${ok} tanesini durdurdun.`} ${vur?'Uzaydaki ev biraz çizildi ama sağlam.':'Uzaydaki eve hiçbir şey olmadı.'}`);par.forEach(q=>q.t+=dt*1.6);par=par.filter(q=>q.t<1);return}
    if(tus.ArrowLeft)ha-=3.4*dt;if(tus.ArrowRight)ha+=3.4*dt;const f=((ha-a+Math.PI)%TAU+TAU)%TAU-Math.PI;a+=f*Math.min(1,dt*13);ara-=dt;if(ara<0&&cik<N0){cik++;ara=Math.max(1.5,2.3-cik*.06);g.push({a:rnd(0,TAU),r:Math.max(W/2,300)+40,s:rnd(.8,1.25),d:rnd(-3,3)})}
    for(const q of g){q.r-=(76+cik*2)*dt;const x=CX()+Math.cos(q.a)*q.r,y=CY+Math.sin(q.a)*q.r;if(q.r<R1()+14&&q.r>R1()-18){const e=Math.abs(((q.a-a+Math.PI)%TAU+TAU)%TAU-Math.PI);if(e<.95){q.x=1;ok++;par.push({x,y,t:0,f:SA});soyle('Durdurdun!')}}if(!q.x&&q.r<44){q.x=1;vur++;par.push({x,y,t:0,f:R});soyle('Bir taş geçti. Öbür taşa bak.')}}g=g.filter(q=>!q.x);par.forEach(q=>q.t+=dt*1.6);par=par.filter(q=>q.t<1);ilerle((ok+vur)/N0);if(ok+vur==N0){son=.01;soyle('Taşlar bitti!')}},
   draw(){yildiz();dunya(W*.12,H-20,W<500?90:150);const x=CX();yer(x,CY,W<500?.6:.78,()=>{kut(-92,-5,184,10,4,'#c9ccd8');for(const d of[-92,-62,38,68]){kut(d,-44,24,38,2,'#4f7fe0');kut(d,6,24,38,2,'#4f7fe0')}kut(-34,-26,68,52,16,'#e9ecf5');for(let i=0;i<3;i++)dai(-18+i*18,0,6,vur&&T%1<.5&&!son?'#ff8a70':'#ffe08a')},Math.sin(T*.5)*.05);
    c.lineCap='round';c.strokeStyle='rgba(143,208,255,.16)';c.lineWidth=3;c.beginPath();c.arc(x,CY,R1(),0,TAU);c.stroke();c.strokeStyle='rgba(143,208,255,.4)';c.lineWidth=20;c.beginPath();c.arc(x,CY,R1(),a-.85,a+.85);c.stroke();c.strokeStyle='#bfe4ff';c.lineWidth=6;c.beginPath();c.arc(x,CY,R1(),a-.85,a+.85);c.stroke();
    for(const q of g)yer(x+Math.cos(q.a)*q.r,CY+Math.sin(q.a)*q.r,q.s,()=>{c.rotate(q.a);cok('rgba(255,170,90,.45)',10,-11,58,0,10,11);c.rotate(T*q.d);cok('#8a7a6c',-16,-6,-6,-16,10,-13,17,2,8,15,-10,13);dai(-4,-3,4,'#6b5d51');dai(6,5,3,'#6b5d51')});
    for(const q of par)for(let i=0;i<8;i++){c.globalAlpha=1-q.t;dai(q.x+Math.cos(i)*q.t*46,q.y+Math.sin(i*2)*q.t*46,4,q.f);c.globalAlpha=1}}}
}
function uzayFoto(bit){
  const Q=[['Gökteki yeşil ışıkları bul',.2,.2],['Dönen beyaz bulutu bul',.76,.33],['Karanlıkta parlayan şehri bul',.7,.8],['Sarı kumun içindeki yeşil yeri bul',.26,.7]],BW=1500,BH=980;let kx=BW/2,ky=BH/2,hx=0,hy=0,k=0,fl=0,son=0,ck=[],oto=null;const tus={},g=()=>[Q[k][1]*BW,Q[k][2]*BH],iyi=()=>Math.hypot(kx-g()[0],ky-g()[1])<115;
  const cek=()=>{if(son||fl>0||sahne.bekle)return;fl=.5;if(iyi()){ck.push(k);ilerle((k+1)/4);if(k==3){son=.01;soyle('Dört fotoğraf da tamam!')}else{k++;soyle('Güzel fotoğraf! Şimdi: '+Q[k][0]+'.')}}else soyle('Burası değil. Turuncu oka bak, o yana git.')};let bas=null;
  return{basla(){ilerle(0);soyle(Q[0][0]+'.');secenek([['Fotoğraf çek',cek]])},coz(){oto=1;if(iyi())cek()},down(a,b){bas={a,b,x:a,y:b}},move(a,b){if(!bas||!fare.bas)return;kx=kis(kx-(a-bas.a)*1.5,0,BW);ky=kis(ky-(b-bas.b)*1.5,0,BH);bas.a=a;bas.b=b},up(){if(bas&&Math.hypot(bas.a-bas.x,bas.b-bas.y)<7)cek();bas=null},key(q,on){tus[q]=on;if(on&&(q==' '||q=='Enter'))cek()},
   update(dt){fl=Math.max(0,fl-dt);if(son){son+=dt;if(son>2.2){secenek([]);bit('Dört fotoğrafı da çektin. Hepsi çok güzel çıktı!')}return}if(oto){kx+=kis(g()[0]-kx,-420*dt,420*dt);ky+=kis(g()[1]-ky,-420*dt,420*dt)}kx=kis(kx+((tus.ArrowRight?1:0)-(tus.ArrowLeft?1:0))*330*dt,0,BW);ky=kis(ky+((tus.ArrowDown?1:0)-(tus.ArrowUp?1:0))*330*dt,0,BH)},
   draw(){gok('#3f7fc4','#3f7fc4');c.save();c.translate(W/2-kx,H/2-ky);kut(-600,-500,BW+1200,BH+1000,0,'#3f7fc4');const gc=c.createLinearGradient(0,BH*.5,0,BH*.75);kut(BW*.52,BH*.6,900,900,60,'#0f1b44');elp(BW*.24,BH*.68,330,210,'#d9b271',.2);elp(BW*.5,BH*.5,210,120,'#5f9a63',-.3);elp(BW*.92,BH*.1,240,120,'#5f9a63',.3);elp(BW*.78,BH*.82,260,160,'#26335f',.1);elp(BW*.18,BH*.08,420,150,'#e9f1fa');for(let i=0;i<12;i++)elp(BW*.08+i*47,BH*.72+Math.sin(i)*70,22,5,'#c99d5c',.3);
    for(let i=0;i<16;i++){const x=BW*.08+i*24;c.globalAlpha=.55+.3*Math.sin(T*2+i);ciz(['#7ff0b0','#a58bff','#7ff0b0'][i%3],15,x,BH*.2+Math.sin(T+i*.6)*22-46,x,BH*.2+Math.sin(T+i*.6)*22+40);c.globalAlpha=1}
    yer(BW*.76,BH*.33,1,()=>{for(let i=0;i<46;i++){const q=i*.42,r=8+i*2.5;elp(Math.cos(q)*r,Math.sin(q)*r,19,12,'rgba(255,255,255,.78)',q)}dai(0,0,10,'#2d5f9a')},T*.35);
    for(let i=0;i<70;i++){const q=i*2.4,r=Math.sqrt(i)*9;dai(BW*.7+Math.cos(q)*r*1.3,BH*.8+Math.sin(q)*r,i%4?2.4:4,i%3?'#ffe08a':'#fff')}
    elp(BW*.26,BH*.7,52,30,'#4f9a4a');elp(BW*.26+6,BH*.7+3,24,12,'#5ab3d6');for(let i=0;i<7;i++)dai(BW*.26-40+i*13,BH*.7-20+i%2*42,8,'#3f7f45');for(let i=0;i<9;i++)bulut(((i*230+T*9)%(BW+300))-120,120+i*97%760,.9,'rgba(255,255,255,.55)');c.restore();
    c.strokeStyle='#1b2340';c.lineWidth=46;c.beginPath();c.roundRect(4,4,W-8,H-8,70);c.stroke();const w=Math.min(300,W*.7),h=w*.72,X=W/2-w/2,Y=H/2-h/2,f=iyi()?'#8fe0a0':'#fff';for(const[a,b,p,q]of[[X,Y,1,1],[X+w,Y,-1,1],[X,Y+h,1,-1],[X+w,Y+h,-1,-1]])ciz(f,6,a+p*34,b,a,b,a,b+q*34);ciz(f,2,W/2-9,H/2,W/2+9,H/2);ciz(f,2,W/2,H/2-9,W/2,H/2+9);
    if(!iyi()&&!son){const a=Math.atan2(g()[1]-ky,g()[0]-kx);yer(W/2+Math.cos(a)*(w/2+4),H/2+Math.sin(a)*(h/2+16),1,()=>{const z=Math.sin(T*5)*4;cok('#1b2340',31+z,0,-17+z,-27,-17+z,27);cok(SA,24+z,0,-12+z,-19,-12+z,19)},a)}
    for(let i=0;i<4;i++){const x=W/2-94+i*48;kut(x,H-62,42,34,4,ck.includes(i)?'#fff':'rgba(255,255,255,.18)');if(ck.includes(i)){kut(x+4,H-58,34,26,2,['#7ff0b0','#cfe2f7','#1c2757','#d9b271'][i]);ciz(KO,4,x+13,H-46,x+19,H-40,x+30,H-52)}}if(fl>.3){c.globalAlpha=(fl-.3)*4;kut(0,0,W,H,0,'#fff');c.globalAlpha=1}}}
}

/* ---- arkeolog: buluntular ---- */
const BULUNTU={testi:()=>testi(),
 maske(){elp(0,0,50,64,'#c9952f');elp(0,-2,44,57,'#e3b34a');for(const s of[-1,1]){elp(s*18,-14,11,8,'#4a3410',s*.15);ciz('#a87820',5,s*30,-32,s*8,-29)}cok('#c9952f',0,-14,-8,12,8,12);c.fillStyle='#4a3410';c.beginPath();c.arc(0,20,23,.1,Math.PI-.1);c.fill();for(let i=-3;i<4;i++)dai(i*12,-48+Math.abs(i)*4,3.4,'#a87820')},
 sikke(){dai(0,0,64,'#a87f2c');dai(0,0,58,'#d3a945');c.strokeStyle='#a87f2c';c.lineWidth=3;c.beginPath();c.arc(0,0,48,0,TAU);c.stroke();cok('#8a6620',-32,12,32,12,20,28,-22,28);ciz('#8a6620',4,0,12,0,-32);cok('#8a6620',4,-30,28,4,4,4);cok('#8a6620',-4,-24,-24,4,-4,4);ciz('#8a6620',3,-34,36,-20,33,-6,36,8,33,22,36,34,33)},
 mozaik(){kut(-54,-66,108,132,4,'#8d8678');for(let y=0;y<11;y++)for(let x=0;x<9;x++){const a=-52+x*11.7,b=-64+y*11.8,u=(a+4)/32,v=(b+8)/22,ba=u*u+v*v<1,ku=a>26&&a<48&&Math.abs(b+4)<(a-20)*.8;kut(a,b,10,10,1,a>-24&&a<-12&&b>-20&&b<-8?INK:ba?(x+y)%2?'#d8703c':'#e58f4f':ku?'#c65a2c':y==0||y==10||x==0||x==8?((x+y)%2?N:'#f3ead6'):(x*7+y*5)%4?'#7fb6cf':'#9accdf')}},
 yazit(){kut(-52,-66,104,132,10,'#8f8c85');kut(-47,-61,94,122,8,'#b9b6ae');for(let y=0;y<6;y++)for(let x=0;x<5;x++){const a=-38+x*17,b=-50+y*19,k=(x*3+y*5)%6;c.strokeStyle='#5f5c56';if(k==0)ciz('#5f5c56',3,a,b,a,b+12);if(k==1)ciz('#5f5c56',3,a,b,a+9,b+12);if(k==2){ciz('#5f5c56',3,a,b+12,a+5,b,a+10,b+12)}if(k==3){c.lineWidth=3;c.beginPath();c.arc(a+5,b+6,5,0,TAU);c.stroke()}if(k==4)ciz('#5f5c56',3,a,b,a+9,b,a+4,b+12);if(k==5){ciz('#5f5c56',3,a,b,a,b+12,a+9,b+12)}}}};
const TEMA={col:{t:'#b98a55',n:['#a87a47','#c99b66','#96683a'],a:'#7d5a35',s:'#6b4b2b',z:'#d9b27c',g:['#ffe3b8','#fbeedd']},
 magara:{t:'#6e6259',n:['#5f544c','#7d7066','#544a43'],a:'#40372f',s:'#332b25',z:'#a89a8c',g:['#2a2530','#4a4048'],f(){for(let i=0;i<W/46+1;i++)cok('#1d1922',i*46-24,0,i*46+24,0,i*46,34+i*37%56);const p=.85+Math.sin(T*11)*.06;c.globalAlpha=.3;dai(W*.1+4,150,110*p,'#ffc46b');c.globalAlpha=1;ciz('#7a5a3e',5,W*.1,UST_,W*.1,166);cok('#ffb03a',W*.1-9,168,W*.1,138-Math.sin(T*12)*5,W*.1+9,168)}},
 deniz:{t:'#d9c492',n:['#cbb47f','#e6d4a6','#bfa770'],a:'#a08a5c',s:'#8b7850',z:'#efe3be',g:['#1f6f9c','#4fa9c4'],f(){for(let i=0;i<5;i++)cok('rgba(255,255,255,.07)',W*i/4-30,0,W*i/4+30,0,W*i/4+110,UST_,W*i/4+20,UST_);for(let i=0;i<7;i++){const x=((i*170+T*(26+i*4))%(W+80))-40,y=50+i*37%110;elp(x,y,13,7,[SA,'#e2764c','#f3ede0'][i%3]);cok([SA,'#e2764c','#f3ede0'][i%3],x-10,y,x-21,y-7,x-21,y+7)}cok('#5b4630',W*.02,UST_,W*.05,150,W*.2,164,W*.2,UST_);ciz('#5b4630',6,W*.12,160,W*.14,84);for(let i=0;i<5;i++)dai((W<500?W*.2:W*.26)+12+Math.sin(T*3+i)*4,120-((T*34+i*26)%110),3+i%2*2,'rgba(255,255,255,.6)')}},
 bahce:{t:'#8a5f3c',n:['#7a5233','#9c7049','#6d482b'],a:'#5b3f28',s:'#4a3220',z:'#b98a5e',g:['#cfe0f7','#f3efd8'],f(){dai(W*.84,54,26,'#ffd37a');tepe('#b7cb9d',168,14,.009);for(let i=0;i<W/110+1;i++)yer(i*110+20,UST_,.8,()=>{ciz('#7a6a52',8,0,0,-4,-26,6,-44);elp(0,-58,32,21,'#8fa37a');elp(16,-48,18,12,'#7d9468')})}},
 kar:{t:'#eef3fa',n:['#dfe8f4','#ffffff','#d3deee'],a:'#8d94a6',s:'#747b8e',z:'#ffffff',g:['#b9cbe6','#eaf0f8'],f(){cok('#8f9db8',W*.42,UST_,W*.72,40,W*1.05,UST_);cok('#fff',W*.63,88,W*.72,40,W*.82,88,W*.75,78,W*.71,96);cok('#a3b0c8',-40,UST_,W*.16,70,W*.42,UST_);cok('#fff',W*.09,112,W*.16,70,W*.24,112,W*.17,100);for(let i=0;i<34;i++)dai((i*97+Math.sin(T+i)*14)%W,(i*61+T*34)%UST_,2.2,'#fff')}}};
const UST_=205;

/* ---- kaymakam ---- */
const OLAY={
 kar:{g:['#dfe7f5','#f3f6fc'],t:['#cfdaee','#e6edf9','#f6f9ff'],y:['#fff','#c3d0e8'],kar:1},
 sel:{g:['#8fa0b8','#c3ccd0'],t:['#8ba38f','#9cb48c','#a9bf94'],y:['#8a6a4a','#73563b']},
 yaz:{g:['#ffe0a3','#fdf3dc'],t:['#e6cf94','#dcc27f','#d6b973'],y:['#c9a669','#b8935a']},
 firtina:{g:['#59658c','#a3a9ba'],t:['#7f8f86','#8b9c86','#94a68c'],y:['#7b7f74','#676b62']},
 senlik:{g:['#cfe0f7','#fdf0d8'],t:['#c5d6bd','#b7cda9','#adc79d'],y:['#d8ccb2','#b9aa8a']}};
const SIM={ilac(){kut(-4,-12,8,24,2,'#d8432f');kut(-12,-4,24,8,2,'#d8432f')},okul(){kut(-12,-9,11,18,1,N);kut(1,-9,11,18,1,R)},yem(){cok(SA,-10,11,10,11,6,-6,-6,-6);ciz('#a8683f',2,-6,-6,6,-6);cok(SA,-7,-7,0,-13,7,-7)},kopru(){kut(-13,-4,26,5,1,'#7a5a3e');for(const x of[-9,0,9])kut(x-2,0,4,11,1,'#7a5a3e')},ev(){kut(-9,-4,18,14,1,'#8d94ab');cok(R,-13,-4,0,-14,13,-4)},su(){cok('#4f8fd0',-8,2,0,-14,8,2);dai(0,3,8.4,'#4f8fd0')},fidan(){ciz('#7a5a3e',3,0,12,0,-4);elp(-6,-6,7,4,YE,.6);elp(6,-9,7,4,YE,-.6)},koyun(){for(const x of[-6,5])ciz(INK,2.5,x,4,x,11);dai(-5,0,7,'#d9dbe0');dai(3,-1,8,'#d9dbe0');dai(11,-3,4.5,INK)},sut(){kut(-7,-6,14,18,3,'#9aa3c4');kut(-4,-12,8,7,1,'#9aa3c4');kut(-7,0,14,5,0,'#fff')},maske(){dai(0,0,12,SA);dai(-4,-3,1.8,INK);dai(4,-3,1.8,INK);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.arc(0,1,6,.2,Math.PI-.2);c.stroke()}};
function kaymakam(bit,m){
  const O=OLAY[m.tip],YR=[[.2,200],[.52,128],[.82,226]],K=m.K.map((k,i)=>({ad:k[0],is:k[1],sim:k[2],s:k[3],x:YR[i][0],y:YR[i][1]}));
  let sira=[],arac=null,olay=0,saat=7,kur=false,son=0;const tane=Array.from({length:70},()=>[Math.random(),Math.random(),rnd(1.5,3.5)]);
  const MX=()=>W*.5,MY=440,nk=(k,t)=>{const a=K[k],x=a.x*W,qx=(MX()+x)/2+(k-1)*30+(k==1?50:0),qy=(MY+a.y)/2+(k==1?0:60),u=1-t;return[u*u*MX()+2*u*t*qx+t*t*x,u*u*MY+2*u*t*qy+t*t*a.y]};
  const kalan=()=>[0,1,2].filter(k=>!sira.includes(k)),sor=()=>{soyle(sira.length?'Araç geri geldi. Şimdi hangi köye gitsin?':m.ilk);secenek(kalan().map(k=>[K[k].ad,()=>yolla(k)]))};
  function yolla(k){if(arac||olay||sira.includes(k)||son||sahne.bekle)return;arac={k,t:0};secenek([]);soyle(`Araç gidiyor: ${K[k].ad}.`)}
  function vardi(k){sira.push(k);saat+=3;ilerle(sira.length/3);const i=sira.length-1;soyle(`${K[k].ad}: ${K[k].s[kur&&i==2?1:i]}`)}
  const ben={basla(){ilerle(0);sor()},yolla,kalan,coz(){sec.querySelector('button')?.click()},
   down(a,b){const k=K.findIndex(q=>Math.hypot(q.x*W-a,q.y-20-b)<62);if(k>=0)yolla(k)},
   update(dt){if(arac){const o=arac.t;arac.t+=dt*.38;if(o<1&&arac.t>=1)vardi(arac.k);if(arac.t>=2.1){arac=null;if(sira.length==1){olay=1;soyle(m.olay[0]);const c2=e=>()=>{if(olay!=1)return;olay=2;kur=e;soyle(m.olay[e?2:4]);secenek([]);setTimeout(()=>{olay=0;if(sahne===ben)sor()},1800)};secenek([[m.olay[1],c2(true)],[m.olay[3],c2(false)]])}else if(sira.length==3)son=.01;else sor()}}
    if(son){son+=dt;if(son>.8){son=-1e9;bit(`${m.son[0]} ${m.son[kur?1:2]} Önce ${K[sira[0]].ad} dedin. Bu senin kararındı.`)}}},
   draw(){gok(...O.g);if(m.tip=='yaz'||m.tip=='senlik')dai(W*.12,84,30,'#ffcf6b');if(m.tip=='sel'||m.tip=='firtina')for(let i=0;i<5;i++)bulut(((i*250+T*(m.tip=='firtina'?50:10))%(W+240))-120,60+i*31%60,1,m.tip=='sel'?'#6f7f97':'#48527a');
    tepe(O.t[0],120,20,.008);tepe(O.t[1],210,14,.011,300);tepe(O.t[2],330,10,.009,90);if(m.tip=='sel')for(let i=0;i<6;i++)elp((i*197+60)%W,300+i*47%190,44,9,'#7fa6c4');
    for(let i=0;i<16;i++){const x=(i*173+40)%W,y=250+i*67%230;if(Math.abs(x-MX())>70)yer(x,y,.7,()=>{const e=m.tip=='firtina'?Math.sin(T*5+i)*7:0;kut(-3,-8,6,10,1,'#7a5a3e');cok(m.tip=='yaz'?'#a9a45c':'#6f9478',-20,-8,e,-52,20,-8);if(O.kar)cok('#fff',-9,-32,0,-52,9,-32)})}
    K.forEach((a,k)=>{const ac=sira.includes(k)?1:arac?.k==k?Math.min(1,arac.t):0,cz=(f,w,s,e,d)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.setLineDash(d||[]);c.beginPath();for(let t=s;t<=e+.001;t+=.04)c.lineTo(...nk(k,Math.min(t,e)));c.stroke();c.setLineDash([])};cz(O.y[0],26,0,1);cz(O.y[1],3,0,1,[2,12]);if(ac){cz('#5d6478',18,0,ac);cz('#fff',2,0,ac,[8,10])}});
    K.forEach((a,k)=>{const x=a.x*W,ok_=sira.includes(k);for(const[d,e,s]of[[-30,4,.8],[28,6,.75],[0,-6,1]])yer(x+d,a.y+e,s,()=>{kut(-18,-26,36,30,2,ok_?'#e9cfae':'#c9ccd8');cok(ok_?R:'#8d94ab',-24,-26,0,-46,24,-26);if(O.kar)cok('#fff',-15,-34,0,-47,15,-34);kut(-6,-14,12,18,1,ok_?'#ffe08a':'#5d6478')});
     {const b=W<500?13:16,f=n=>{c.font=`700 ${n}px Mali,"Plus Jakarta Sans",sans-serif`},ih=ok_?'':a.is;f(b);let w=c.measureText(a.ad).width;f(b-1.5);w=Math.max(w,c.measureText(ih).width)+18;const X=kis(x,w/2+4,W-w/2-4);kut(X-w/2,a.y+17,w,b+11+(ih?b+4:0),8,'#fff');yaz(a.ad,X,a.y+22+b,b,N);if(ih)yaz(ih,X,a.y+25+b*2,b-1.5,'#9a4423')}
     if(!ok_){const z=Math.sin(T*3+k)*3,g=W<500?20:26;dai(x+34,a.y-52+z,g,'#fff');yer(x+34,a.y-52+z,g/22,SIM[a.sim])}else{dai(x+34,a.y-52,15,KO);ciz('#fff',4,x+27,a.y-52,x+32,a.y-47,x+42,a.y-57)}});
    if(m.tip=='senlik')for(let i=0;i<W/34;i++){const x=i*34,y=374+Math.sin(i*.9)*12;cok([R,N,SA,YE][i%4],x-9,y,x+9,y,x,y+18)}
    yer(MX(),MY+6,.62,()=>{kut(-95,-90,190,90,4,'#efe7d8');cok('#d8cbb2',-108,-90,0,-136,108,-90);for(let i=0;i<4;i++)kut(-78+i*45,-82,14,82,2,'#fff');kut(-14,-52,28,52,2,N)});insan(MX()+(W<500?84:110),MY+20,1.7,N,{is:'kaymakam',bak:-1,kol:olay==1?2.2:0});
    if(olay==1){const x=MX()+(W<500?84:110);kut(x-14,MY-112+Math.sin(T*30)*2,20,34,4,INK);kut(x-11,MY-108+Math.sin(T*30)*2,14,22,1,'#8fe0a0')}
    if(arac){const t=arac.t<=1?arac.t:arac.t<1.35?1:Math.max(0,1-(arac.t-1.35)/.75),[x,y]=nk(arac.k,t),[x2]=nk(arac.k,Math.min(1,t+.03)),s=(x2>=x?1:-1)*(arac.t>1.35?-1:1);c.save();c.translate(x,y);c.scale(s*1.05,1.05);
     if(m.tip=='senlik'){kut(-34,-34,64,30,6,R);for(let i=0;i<4;i++)kut(-29+i*14,-29,11,11,2,'#cfdcf2');kut(-34,-14,64,3,0,'#fff')}else if(m.tip=='yaz'){kut(-32,-30,44,24,12,'#4f8fd0');kut(12,-30,18,24,4,'#eceef5');kut(16,-27,11,9,1,'#cfdcf2')}else if(m.tip=='firtina'){kut(-30,-30,56,24,4,SA);kut(12,-27,12,10,1,'#cfdcf2');ciz('#6d748c',4,-20,-30,4,-48);kut(2,-54,14,9,2,'#fff')}else{kut(-22,-22,36,18,3,SA);kut(-4,-36,18,18,3,SA);kut(0,-33,11,10,1,'#cfdcf2');cok(R,17,-26,28,-2,16,-2)}dai(-15,-3,7,INK);dai(12,-3,7,INK);c.restore();if(arac.t<1&&m.tip!='senlik')for(let i=0;i<7;i++)dai(x+s*rnd(16,44),y-rnd(0,26),rnd(2,5),O.kar?'#fff':O.y[0])}
    if(m.tip=='kar')for(const[a,b,r]of tane)dai(((a*W+Math.sin(T+b*9)*20+T*12)%W+W)%W,(b*H+T*(26+r*14))%H,r,'#fff');else if(m.tip=='sel')for(const[a,b]of tane){const x=((a*W-T*60)%W+W)%W,y=(b*H+T*480)%H;ciz('rgba(255,255,255,.4)',1.5,x,y,x-3,y+13)}else if(m.tip=='firtina')for(let i=0;i<18;i++){const x=(tane[i][0]*W+T*230)%(W+30)-15,y=(tane[i][1]*H+Math.sin(T*3+i)*22);elp(x,y,6,3,i%2?'#b98a4a':'#8fa06a',T*4+i)}
    kut(W-94,34,80,34,10,N);yaz(String(saat).padStart(2,'0')+':00',W-54,58,19,'#fff')}};
  return ben;
}

/* ---- kısa görevler: bina yerler.js'te, yazılar isler.js'te ---- */
const YER=YERLER({c,SAKIN,kut,dai,elp,cok,ciz,yaz,yer,agac,bulut,tepe,gok,insan,N,R,INK,YE,KO,SA,TEN,konfeti:s=>konfeti(s),kopek:()=>NESNE.kopek(),solgun:(q,f)=>{c.save();c.globalAlpha=kis(q,0,1);f();c.restore()},get W(){return W},get T(){return T}});
Object.keys(ISLER).forEach((k,i)=>MESLEK[k]={ad:adi(k),x:3370+i*350,ne:ISLER[k].ne,kisa:1,...YER[k],kur:()=>atolye(k)});
const elCiz=(x,y,bas_)=>yer(x,y,bas_?.92:1,()=>{const p=()=>{c.beginPath();c.roundRect(-8,0,16,40,8);c.roundRect(-10,26,42,34,12)};c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=7;p();c.stroke();c.fillStyle='#fff';p();c.fill();for(const a of[8,19])ciz('#c9ccd8',2,a,30,a,42)},-.35);
const halkaCiz=(x,y,q)=>{c.strokeStyle='#fff';c.lineWidth=9;c.beginPath();c.arc(x,y,q,0,TAU);c.stroke();c.strokeStyle=R;c.lineWidth=4.5;c.beginPath();c.arc(x,y,q,0,TAU);c.stroke()};
function atolye(id){
  const A=YER[id].adim,k=()=>Math.min(1.7,W/430),X=x=>W/2+x*k(),KX=9,KY=5;let i,g,say,bit,rel,sur,t,sus,hucre;
  const ara=(a,b,q)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q],yerel=(p,q)=>[(p-W/2)/k(),q],uz=(a,b)=>Math.hypot((a[0]-b[0])*k(),a[1]-b[1]);
  const orta=a=>a.kutu?[(a.kutu[0]+a.kutu[2])/2,(a.kutu[1]+a.kutu[3])/2]:a.p;
  const sifir=()=>{i=0;g=A.map(()=>0);say=A.map(()=>0);bit=A.map(()=>0);rel=[];hucre=A.map(()=>new Set());sur=null;t=0;sus=0};sifir();
  const tamam=()=>{bit[i]=1;sur=null;ilerle(bit.filter(q=>q).length/A.length)},acik=()=>i<A.length&&!bit[i]&&!ben.bekle;
  const vur=()=>{const a=A[i];say[i]++;if(say[i]>=(a.n||1))tamam()};
  // kutu 9x5 göze bölünür; parmağın değdiği gözler boyanır
  const surt=n=>{const[x0,y0,x1,y1]=A[i].kutu,w=(x1-x0)/KX,h=(y1-y0)/KY;for(let a=0;a<KX;a++)for(let b=0;b<KY;b++)if(uz([x0+w*(a+.5),y0+h*(b+.5)],n)<Math.max(34,w*k()*.8))hucre[i].add(a+b*KX);if(hucre[i].size>KX*KY*.72)tamam()};
  const s={get i(){return i},get t(){return t},p:n=>{const a=A[n];return bit[n]?ara(rel[n]||a.p,a.q,yum(g[n])):sur&&n==i?sur.y:a.p},
   boya(n,f){if(bit[n]&&g[n]>.98)return f();if(!hucre[n].size)return;const[x0,y0,x1,y1]=A[n].kutu,w=(x1-x0)/KX,h=(y1-y0)/KY,q=bit[n]?1+g[n]*1.2:1;c.save();c.beginPath();for(const e of hucre[n]){const a=X(x0+w*(e%KX+.5)),b=y0+h*((e/KX|0)+.5);c.moveTo(a+60,b);c.ellipse(a,b,w*k()*.78*q,h*.78*q,0,0,TAU)}c.clip();f();c.restore()}};
  const ben={basla(){sifir();ilerle(0);secenek([]);soyle(A[0].m)},coz(){if(!acik())return;A[i].n?vur():(rel[i]=A[i].p,tamam())},ist:()=>({i,g:[...g],bit:[...bit]}),adim:()=>A[i],
   down(p,q){sus=0;if(!acik())return;const a=A[i],n=yerel(p,q);if(a.kutu){sur={y:n};surt(n)}else if(a.hep||!a.q&&uz(n,a.p)<85)vur();else if(a.q&&uz(n,a.p)<85)sur={y:a.p,f:[a.p[0]-n[0],a.p[1]-n[1]],b:n,git:0}},
   move(p,q){if(!sur||!acik())return;const n=yerel(p,q),a=A[i];sus=0;if(a.kutu)return surt(n);sur.git=Math.max(sur.git,uz(n,sur.b));sur.y=[n[0]+sur.f[0],n[1]+sur.f[1]]},
   // yerine yakın bırakmak da, yalnız dokunmak da yeter: takılan çocuk kalmasın
   up(){if(!sur||!acik()){sur=null;return}const a=A[i];if(a.q&&(sur.git<14||uz(sur.y,a.q)<105)){rel[i]=sur.y;tamam()}else sur=null},
   key(q,b){if(b&&(q==' '||q=='Enter'))ben.coz()},
   update(dt){sus+=dt;g=g.map((v,n)=>{const h=bit[n]?1:A[n].kutu?hucre[n].size/(KX*KY)*.9:A[n].n?say[n]/A[n].n:0;return v<h?Math.min(h,v+dt*(A[n].n?1.2:1.7)):v});
    if(i<A.length&&bit[i]&&g[i]>=1){i++;sus=0;if(i<A.length)soyle(A[i].m);else soyle('Aferin!')}if(i==A.length&&!t)t=.001;else if(t){t+=dt;if(t>2.2&&!ben.son){ben.son=1;kisaBitti(id);ben.son=0;t=0}}},
   draw(){YER[id].her(g,s);if(!acik()||sur)return;const a=A[i],[px,py]=orta(a),q=(T*.55)%1,e=yum(kis(q*1.5-.15,0,1));
    if(a.q){const bx=X(px),by=py,cx=X(a.q[0]),cy=a.q[1];halkaCiz(bx,by,40+Math.sin(T*5)*3);c.strokeStyle='#fff';c.lineWidth=7;c.setLineDash([2,15]);c.lineCap='round';c.beginPath();c.moveTo(bx,by);c.lineTo(cx,cy);c.stroke();c.strokeStyle=R;c.lineWidth=4;c.stroke();c.setLineDash([7,8]);c.beginPath();c.arc(cx,cy,34,0,TAU);c.stroke();c.setLineDash([]);elCiz(bx+(cx-bx)*e,by+(cy-by)*e+8,1)}
    else if(a.kutu){const w=(a.kutu[2]-a.kutu[0])*k()*.36,h=(a.kutu[3]-a.kutu[1])*.22;if(!hucre[i].size||sus>2.5)elCiz(X(px)+Math.sin(T*3.2)*w,py+Math.sin(T*6.4)*h,1)}
    else{halkaCiz(X(px),py,42+Math.sin(T*5)*4);elCiz(X(px)+8,py+12+Math.abs(Math.sin(T*4))*14,Math.sin(T*8)<0)}}};
  return ben}
// eski oyunlarda başlarken aynı el, ilk dokunuşa kadar
const elGoster=()=>{const x=W/2,y=H*.52;if(el=='dikey')elCiz(Math.min(170,W*.27)+70,y+Math.sin(T*2.6)*110,1);else if(el=='surt')elCiz(x+Math.sin(T*3.2)*W*.22,H*.72+Math.sin(T*6.4)*26,1);else elCiz(x,y+Math.abs(Math.sin(T*4))*16,Math.sin(T*8)<0)};

/* ---- girdi ve döngü ---- */
const nerede=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
cv.addEventListener('pointerdown',e=>{el=null;cv.setPointerCapture(e.pointerId);fare.bas=true;const[x,y]=nerede(e);if(!sahne.bekle)sahne.down?.(x,y)});
cv.addEventListener('pointermove',e=>{const[x,y]=nerede(e);if(!sahne.bekle)sahne.move?.(x,y)});
for(const o of['pointerup','pointercancel'])cv.addEventListener(o,()=>{fare.bas=false;sahne.up?.()});
const tusla=on=>e=>{if(on&&/^(BUTTON|A)$/.test(e.target.tagName))return;if(e.key.startsWith('Arrow')||e.key==' ')e.preventDefault();if(!sahne.bekle&&!e.repeat)sahne.key?.(e.key,on)};
addEventListener('keydown',tusla(true));addEventListener('keyup',tusla(false));
$('#cik').onclick=()=>sehreDon(simdi);
new ResizeObserver(boyut).observe(cv);boyut();sahne=sehir();
{const k=+new URLSearchParams(location.search).get('k');KARTLAR[k-1]?kartim(k-1):kartSec()}
let son=performance.now();
let yavas=0;
(function don(t){const ham=t-son,dt=kis(ham/1000,0,.05);if(kalite>1&&ham<400){yavas=yavas*.96+(ham>38?.04:0);if(yavas>.7){kalite=1;const w=W;const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1);cv.width=r.width*d;cv.height=r.height*d;S=cv.height/H;W=w}}son=t;T+=dt;if(!sahne.bekle)sahne.update(dt);c.setTransform(S,0,0,S,0,0);sahne.draw();if(el&&!sahne.bekle)elGoster();putur();requestAnimationFrame(don)})(son);
window.oyun={get sahne(){return sahne},gir}; // denetim betiği için
})();
