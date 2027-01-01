// Gösterge ve orta ekran; hepsi canvas ile çizilir. D: {kontak:0 kapalı|1 kontak|2 motor, t, rpm, gaz, far}
// tik(dt,D,aktif): aktif false ise yalnız zaman ilerler, çizim yapılmaz (kapanış animasyonu hariç). Verilmezse kontak açıkken çizer.
import * as T from 'three';
const {sin,cos,PI,min,max,abs,round,floor,hypot}=Math,TAU=2*PI,RAD=PI/180;
const kis=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,x)=>{x=kis((x-a)/(b-a));return x*x*(3-2*x)};
const W=1920,H=720,hafif=globalThis.matchMedia?.('(pointer:coarse)').matches;
// İbre süpürmesi: Audi sanal kokpitte fabrikada kapalı gelir, kodlamayla açılan gerçek bir işlevdir. BMW'de yok.
export const SUPURME={a6:true,a5:true,bmw4:false,bmw5:false};
// Doku içindeki ekran bölgeleri (UV, v=0 alt kenar) ve gerçek ekranın en/boy oranı. A6 klima dokusu bu orana yayılınca düzgün görünür.
export const ORTA={a6:{ust:{v0:1/3,v1:1,oran:2.13},alt:{v0:0,v1:1/3,oran:1.94}},a5:{ust:{v0:0,v1:1,oran:2.13}},bmw4:{ust:{v0:0,v1:1,oran:2.667}},bmw5:{ust:{v0:0,v1:1,oran:2.667}}};
export const GOSTERGE_ORAN=W/H;

/* ---- araç bilgileri, saat, hava ---- */
const BILGI={a6:{km:68412,menzil:540,yakit:.68},a5:{km:54207,menzil:430,yakit:.58},bmw4:{km:18736,menzil:470,yakit:.74},bmw5:{km:24318,menzil:610,yakit:.82}};
const binlik=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.'),iki=n=>String(n).padStart(2,'0'),vir=(n,b=1)=>n.toFixed(b).replace('.',',');
const saat=()=>{const d=new Date();return iki(d.getHours())+':'+iki(d.getMinutes())};
const gunAdi=()=>new Date().toLocaleDateString('tr-TR',{weekday:'long'}),tarih=()=>new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
const hava=()=>{const d=new Date();return round(([6,6,8,13,18,23,25,25,21,16,12,8][d.getMonth()]+3*cos((d.getHours()-15)/24*TAU))*2)/2}; // mevsim ortalaması
const dere=()=>(hava()<0?'−':'+')+vir(abs(hava()));

/* ---- çizim araçları ---- */
const AF='"Audi Type",Bahnschrift,"DIN Alternate",Roboto,system-ui,sans-serif',BF='"BMW Type Next","Segoe UI","Helvetica Neue",Roboto,Arial,sans-serif';
const tuval=(w,h,s=1)=>{const c=document.createElement('canvas');c.width=round(w*s);c.height=round(h*s);const g=c.getContext('2d');g.scale(s,s);g.lineCap=g.lineJoin='round';return {c,g,w,h}};
// f: [yazı tipi, ağırlık, yatay esneme, harf aralığı]
const FA=[AF,400,1.1,.4],FAk=[AF,600,1.14,.2],FB=[BF,400,1,0],FBi=[BF,300,1,-.5],FBk=[BF,600,1,.2],FM=[AF,600,1.2,.2];
function yaz(g,s,x,y,boy,renk,f=FA,hiza='center',enCok=0){g.save();g.font=`${f[1]} ${boy}px ${f[0]}`;g.letterSpacing=f[3]+'px';g.textBaseline='alphabetic';g.textAlign=hiza;g.fillStyle=renk;let sx=f[2];if(enCok){const w=g.measureText(s).width*sx;if(w>enCok)sx*=enCok/w}g.translate(x,y+boy*.355);g.scale(sx,1);g.fillText(s,0,0);g.restore()}
const gen=(g,s,boy,f)=>{g.save();g.font=`${f[1]} ${boy}px ${f[0]}`;g.letterSpacing=f[3]+'px';const w=g.measureText(s).width*f[2];g.restore();return w};
function yayYaz(g,s,cx,cy,r,a,boy,renk,f){g.save();g.font=`${f[1]} ${boy}px ${f[0]}`;const w=[...s].map(c=>g.measureText(c).width*f[2]+1.2),top=w.reduce((x,y)=>x+y,0);let u=-top/2;g.fillStyle=renk;g.textAlign='center';g.textBaseline='middle';[...s].forEach((c,i)=>{const b=a-(u+w[i]/2)/r;u+=w[i];g.save();g.translate(cx+sin(b)*r,cy-cos(b)*r);g.rotate(b+PI);g.scale(f[2],1);g.fillText(c,0,0);g.restore()});g.restore()}
const cizgi=(g,P,renk,w=2)=>{g.strokeStyle=renk;g.lineWidth=w;g.beginPath();P.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.stroke()};
const cok=(g,P,renk)=>{g.fillStyle=renk;g.beginPath();P.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.closePath();g.fill()};
const kutu=(g,x,y,w,h,r,renk,kenar,kw=1.5)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(renk){g.fillStyle=renk;g.fill()}if(kenar){g.strokeStyle=kenar;g.lineWidth=kw;g.stroke()}};
const yuvar=(g,x,y,r,renk,w=0)=>{g.beginPath();g.arc(x,y,r,0,TAU);if(w){g.lineWidth=w;g.strokeStyle=renk;g.stroke()}else{g.fillStyle=renk;g.fill()}};
const dg=(g,x0,y0,x1,y1,...k)=>{const r=g.createLinearGradient(x0,y0,x1,y1);k.forEach(([p,c])=>r.addColorStop(p,c));return r};
const rg=(g,x,y,r0,r1,...k)=>{const r=g.createRadialGradient(x,y,r0,x,y,r1);k.forEach(([p,c])=>r.addColorStop(p,c));return r};
const isi=(g,x,y,rx,ry,renk,al=1)=>{g.save();g.globalAlpha*=al;g.translate(x,y);g.scale(1,ry/rx);g.fillStyle=rg(g,0,0,0,rx,[0,renk],[.35,renk+'88'],[1,renk+'00']);g.fillRect(-rx,-rx,2*rx,2*rx);g.restore()};
const rast=n=>()=>(n=n*16807%2147483647)/2147483647;

/* ---- simgeler: 24'lük ızgara ---- */
const o=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const IK={aku:'M3 7.5h18v11H3zM5.5 7.5V5h3.6v2.5M14.9 7.5V5h3.6v2.5M6 13h4M14 13h4M16 11v4',
yag:'M2 9.6l4 1.6V18h10l5-6.6-1.4-1-4 3h-1.8V11H6M10 11V8.4M7.6 8.4h4.8M22 14.8c1 1.5 1 2.6 0 2.6s-1-1.1 0-2.6z',
motor:'M6.8 9h2.4l1.6-2h5.8v2.4h2.2V12h1.6v-2h1.5v7.2h-1.5v-2h-1.6V18h-8.4l-2-2.3H6.8zM6.8 12.4H4M4 9.4v6M10.8 4.6h5.6M13.6 4.6V7',
halka:o(12,12,7)+'M3.6 6.2a10.2 10.2 0 0 0 0 11.6M20.4 6.2a10.2 10.2 0 0 1 0 11.6',
esp:'M7.4 8.6L9 4.4h6l1.6 4.2M5.8 8.6h12.4v5H5.8zM7.4 13.6v1.6M16.6 13.6v1.6M8.2 11.2h1.2M14.6 11.2h1.2M7.4 17c3.4 1.3-2.4 2.6 1 4.4M15 17c3.4 1.3-2.4 2.6 1 4.4',
airbag:o(8,4.8,2)+o(15.4,10.6,3.5)+'M7.4 8.6l1.3 6.4h5.2l2.8 5.6M4.6 9v9h7',
kemer:o(12,4.8,2.4)+'M6.4 20.4v-6.8c0-3.2 2.1-4.8 5.6-4.8s5.6 1.6 5.6 4.8v6.8zM7.6 10.2l9.6 9.6',
lastik:'M6.6 4.4C3.4 9 3.9 14 7 17.6h10c3.1-3.6 3.6-8.6.4-13.2M12 7.4v5.4M12 15v.3M7.2 17.6v2M10.4 17.6v2M13.6 17.6v2M16.8 17.6v2',
direksiyon:o(10,12,7.4)+o(10,12,2)+'M2.8 12H8M12 12h5.2M10 14v5.2M21.4 6.6v7.6M21.4 17v.3',
far:'M12.6 5.4c5.4 0 8.6 2.8 8.6 6.6s-3.2 6.6-8.6 6.6c-1.4-4.2-1.4-9 0-13.2zM9.6 7L3 8.8M9.2 10.3L2.6 12.1M9.2 13.6l-6.6 1.8M9.6 16.9L3 18.7',
yakit:'M5 20V5.6C5 4.6 5.6 4 6.6 4h5.8c1 0 1.6.6 1.6 1.6V20M3.6 20h11.8M7.2 6.6h4.6v4H7.2zM14 12.4h1.4c1 0 1.5.6 1.5 1.5v2.6c0 2 3 2 3 0V9l-3-3',
su:'M12 3v10.6M12 4.6h3.6M12 7.8h3.6M12 11h3.6'+o(12,15,1.5)+'M3.6 20.4c2-1.6 3.6-1.6 5.6 0s3.6 1.6 5.6 0 3.6-1.6 5.6 0',
ev:'M3.6 11.8L12 4.2l8.4 7.6M6 10v9.8h4.4v-5.4h3.2v5.4H18V10',
nota:'M9 17.4V5.6l10-2.2v12'+o(6.7,17.4,2.3)+o(16.7,15.4,2.3),
tel:'M6.4 3.4l3 4.6-2.2 2.2c1.2 3 3.6 5.4 6.6 6.6l2.2-2.2 4.6 3c-.5 2.1-2 3.2-4.1 2.9C9.6 19.6 4.4 14.4 3.5 7.5c-.3-2.1.8-3.6 2.9-4.1z',
ok:'M12 3l6.6 17.4L12 16.6l-6.6 3.8z',anten:'M12 11.4V21M8.7 14.3a4.8 4.8 0 0 1 0-6.6M15.3 7.7a4.8 4.8 0 0 1 0 6.6M6.2 17a8.6 8.6 0 0 1 0-12M17.8 5a8.6 8.6 0 0 1 0 12'+o(12,11,1.1),
bt:'M7 7.4l10 9.2-5 4.6V2.8l5 4.6-10 9.2',izgara:'M4.4 4.4h6v6h-6zM13.6 4.4h6v6h-6zM4.4 13.6h6v6h-6zM13.6 13.6h6v6h-6z',
pusula:o(12,12,8.4)+'M15.8 8.2l-2.4 5.2-5.2 2.4 2.4-5.2z',ara:o(10.5,10.5,6)+'M15 15l5.4 5.4',
koltuk:'M7.6 3.2c1.5-.1 2.2.8 2.4 2.3l1.3 7.7 6.4.6c1.7.2 2.2 1.6 1.7 3.2H9.6c-1.6 0-2.4-1-2.7-2.6L5.4 5.8c-.2-1.6.6-2.5 2.2-2.6z',isitma:'M12 18.6c-1 .9 1 1.6 0 2.6M15 18.6c-1 .9 1 1.6 0 2.6M18 18.6c-1 .9 1 1.6 0 2.6',
insan:o(7,5,1.9)+'M6.4 8.8l1.4 6.4h5.4l3.2 5.4M8 11.6h4.6',disli:o(12,12,3.2)+'M12 3.4v3M12 17.6v3M3.4 12h3M17.6 12h3M5.9 5.9L8 8M16 16l2.1 2.1M18.1 5.9L16 8M8 16l-2.1 2.1',
araba:'M6 10.2l1.7-4.4c.2-.6.7-.9 1.3-.9h6c.6 0 1.1.3 1.3.9l1.7 4.4M4.4 11.8c0-1 .6-1.6 1.6-1.6h12c1 0 1.6.6 1.6 1.6v4.8H4.4zM6 16.6v1.8M18 16.6v1.8M7.2 13.4h1.6M15.2 13.4h1.6',
telefon:'M7.6 3.4h8.8v17.2H7.6zM11 18.2h2',bilgi:'M4.4 4.4h15.2v15.2H4.4zM12 11v5.4M12 7.7v.2',kisi:o(12,8,3.4)+'M5 20c0-4.4 2.8-6.6 7-6.6s7 2.2 7 6.6',mik:'M9.4 5.6a2.6 2.6 0 0 1 5.2 0v5.6a2.6 2.6 0 0 1-5.2 0zM6.4 11.4c0 3.6 2.4 5.4 5.6 5.4s5.6-1.8 5.6-5.4M12 16.8v3.8',ses:'M4 9.6h3.6L12 5.8v12.4l-4.4-3.8H4zM15 9.4c1.4 1.5 1.4 3.7 0 5.2M17.6 7c2.7 2.9 2.7 7.1 0 10',
stop:o(12,12,7.6)+'M9 15.6l3-7.6 3 7.6M10.1 13h3.8',guc:'M3.4 5h17.2v11H3.4zM12 7.6v3M9.6 8.8a3.2 3.2 0 1 0 4.8 0',cam:'M3.6 7.4c5.6-2.6 11.2-2.6 16.8 0l-2.6 8.8c-4-1.2-7.6-1.2-11.6 0zM12 9v4.6M9.6 11.4L12 9l2.4 2.4',serit:'M4.6 20L8 5M19.4 20L16 5M9.4 13.6h5.2v3.6H9.4zM10 13.6l.9-2.4h2.2l.9 2.4',
geri:'M19 5.4v13.2L9.4 12zM6 5.4v13.2',ileri:'M5 5.4v13.2l9.6-6.6zM18 5.4v13.2',oynat:'M7 4.6v14.8L19 12z'};
const YOL={};
function simge(g,ad,x,y,boy,renk,w=1.7){const s=boy/24;g.save();g.translate(x-boy/2,y-boy/2);g.scale(s,s);g.lineWidth=w;g.strokeStyle=g.fillStyle=renk;
  const ic=(t,b)=>{g.font=`700 ${b}px ${BF}`;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(t,12,12+b*.36)};
  if(ad=='pervane'){for(let i=0;i<4;i++){g.save();g.translate(12,12);g.rotate(i*PI/2+.3);g.beginPath();g.moveTo(0,-1.6);g.bezierCurveTo(-5.6,-3.6,-3.6,-9.6,.4,-9.4);g.bezierCurveTo(4.4,-9,3.4,-4.6,0,-1.6);g.stroke();g.restore()}yuvar(g,12,12,1.3,renk)}
  else if(ad=='epc')ic('EPC',10.5);
  else{const h={epb:['P',9.6],fren:['!',11],abs:['ABS',5.8]}[ad],y=h?'halka':ad;YOL[y]??=new Path2D(IK[y]);g.stroke(YOL[y]);if(h)ic(...h)}g.restore()}
const KIRMIZI='#ff2a24',SARI='#ffb000',YESIL='#25d14a';
// uyarı lambaları: [simge, renk, topluca yandıktan sonra sönme sırası (sn), kalıcı: 1 motor çalışana dek, 2 hep]
const LAMBA=[['motor',SARI,9,1],['epc',SARI,.95],['abs',SARI,.5],['esp',SARI,.65],['airbag',KIRMIZI,1.55],['direksiyon',KIRMIZI,.8],['lastik',SARI,1.1],['fren',KIRMIZI,.35],['yag',KIRMIZI,9,1],['aku',KIRMIZI,9,1],['epb',KIRMIZI,9,2],['kemer',KIRMIZI,9,2]];

/* ---- markalar ---- */
function halkalar(g,x,y,r,al,sup=1){if(al<=0)return;g.save();g.globalAlpha*=al;const a=r*1.54,x0=x-1.5*a;isi(g,x,y,r*5,r*2,'#9fb4c8',.16);
  for(let i=0;i<4;i++){const cx=x0+i*a,p=kis(sup*1.6-i*.2);if(p<=0)continue;g.lineCap='butt';g.lineWidth=r*.19;g.strokeStyle=dg(g,cx,y-r,cx,y+r,[0,'#ffffff'],[.45,'#c9d0d6'],[.55,'#8f989f'],[1,'#eef2f5']);g.beginPath();g.arc(cx,y,r,-PI/2,-PI/2+TAU*p);g.stroke()}g.restore()}
function bmwLogo(g,x,y,r,al){if(al<=0)return;g.save();g.globalAlpha*=al;isi(g,x,y,r*2.6,r*2.2,'#3f86d8',.32);yuvar(g,x,y,r,'#07090c');yuvar(g,x,y,r,'#e9eef2',r*.035);const q=r*.6;
  for(let i=0;i<4;i++){g.beginPath();g.moveTo(x,y);g.arc(x,y,q,-PI/2+i*PI/2,i*PI/2);g.closePath();g.fillStyle=i%2?dg(g,x-q,y-q,x+q,y+q,[0,'#2a93dc'],[1,'#0a6db8']):dg(g,x-q,y-q,x+q,y+q,[0,'#ffffff'],[1,'#dfe6ec']);g.fill()}
  yuvar(g,x,y,q,'#e9eef2',r*.035);[['B',-43],['M',0],['W',43]].forEach(([c,a])=>{g.save();g.translate(x+sin(a*RAD)*r*.795,y-cos(a*RAD)*r*.795);g.rotate(a*RAD);yaz(g,c,0,0,r*.31,'#fff',[BF,700,1.08,0]);g.restore()});g.restore()}
function mLogo(g,x,y,h){const p=(u,v)=>[x+(u-1.42+v*.42)*h,y+(.5-v)*h],c=(P,renk)=>cok(g,P.map(a=>p(...a)),renk);[['#4aa3e0',0],['#1d3f94',.4],['#e22a33',.8]].forEach(([r,u])=>c([[u,0],[u,1],[u+.35,1],[u+.35,0]],r));
  c([[1.24,0],[1.24,1],[1.62,1],[1.94,.46],[2.26,1],[2.64,1],[2.64,0],[2.3,0],[2.3,.56],[2,.06],[1.88,.06],[1.58,.56],[1.58,0]],'#f4f7fa')}
// üstten araç: sürücü kemeri kırmızı
function ustArac(g,x,y,s,renk,kemer){g.save();g.translate(x,y);g.scale(s,s);isi(g,0,6,120,170,'#000000',.7);
  cok(g,[[62,-52],[80,-46],[79,-37],[62,-40]],renk[1]);cok(g,[[-62,-52],[-80,-46],[-79,-37],[-62,-40]],renk[1]);
  g.beginPath();g.moveTo(0,-150);g.bezierCurveTo(40,-150,58,-138,62,-108);g.bezierCurveTo(66,-70,62,-40,63,0);g.bezierCurveTo(64,50,66,90,60,122);g.bezierCurveTo(56,144,36,150,0,150);g.bezierCurveTo(-36,150,-56,144,-60,122);g.bezierCurveTo(-66,90,-64,50,-63,0);g.bezierCurveTo(-62,-40,-66,-70,-62,-108);g.bezierCurveTo(-58,-138,-40,-150,0,-150);g.closePath();
  g.fillStyle=dg(g,-66,0,66,0,[0,renk[2]],[.13,renk[0]],[.32,renk[1]],[.68,renk[1]],[.87,renk[0]],[1,renk[2]]);g.fill();g.strokeStyle='#ffffff55';g.lineWidth=1.2;g.stroke();
  cizgi(g,[[-30,-140],[-38,-74]],'#00000040',1.5);cizgi(g,[[30,-140],[38,-74]],'#00000040',1.5);
  cok(g,[[-52,-62],[-40,-76],[40,-76],[52,-62],[44,-30],[-44,-30]],'#0b0f14');cok(g,[[-44,96],[44,96],[50,116],[38,126],[-38,126],[-50,116]],'#0b0f14');
  cok(g,[[-56,-52],[-49,-26],[-50,88],[-57,110]],'#0b0f14');cok(g,[[56,-52],[49,-26],[50,88],[57,110]],'#0b0f14');
  kutu(g,-45,-28,90,122,10,'#14181d','#ffffff22',1);
  const kol=(a,b,c)=>{kutu(g,a-16,b,32,30,8,c);kutu(g,a-14,b+26,28,12,5,c);kutu(g,a-8,b+37,16,8,4,c)};kol(-22,-14,kemer?KIRMIZI:'#4b545e');kol(22,-14,'#4b545e');kutu(g,-39,48,78,28,8,'#3a424b');kutu(g,-38,72,76,10,5,'#3a424b');
  if(kemer)isi(g,-22,8,44,44,KIRMIZI,.5);
  cok(g,[[-57,-122],[-38,-140],[-34,-134],[-52,-112]],'#e9f3ff');cok(g,[[57,-122],[38,-140],[34,-134],[52,-112]],'#e9f3ff');cok(g,[[-58,126],[-36,143],[-34,138],[-57,116]],'#c3202a');cok(g,[[58,126],[36,143],[34,138],[57,116]],'#c3202a');g.restore()}
// yandan sedan, sola bakar
function yandan(g,x,y,s,r){g.save();g.translate(x,y);g.scale(s,s);isi(g,0,24,120,10,'#000000',.9);const P=new Path2D('M-101 17c-3-6-3-14 1-18 6-4 18-6 36-7l27-15c10-5 22-6 38-6 22 0 36 5 50 14l28 3c12 1 20 3 22 8 2 6 1 14-1 20l-6 3H-94z');g.fillStyle=dg(g,0,-28,0,20,[0,r[0]],[.45,r[1]],[1,r[2]]);g.fill(P);g.strokeStyle='#ffffff66';g.lineWidth=.8;g.stroke(P);g.fillStyle='#0a1018';g.fill(new Path2D('M-54-7l22-12c8-4 18-5 31-5v16zM3-24c16 0 28 4 40 12l-8 4H3z'));cizgi(g,[[-96,4],[98,1]],'#ffffff40',1);cok(g,[[-99,1],[-84,-2],[-82,3],[-98,6]],'#eaf4ff');cok(g,[[84,-2],[99,-1],[100,5],[86,4]],'#d8262c');
  for(const a of[-65,62]){yuvar(g,a,17,14,'#06080a');yuvar(g,a,17,10,'#8d98a3',1.6);for(let i=0;i<10;i++)cizgi(g,[[a+cos(i*TAU/10)*2,17+sin(i*TAU/10)*2],[a+cos(i*TAU/10)*9.5,17+sin(i*TAU/10)*9.5]],'#aeb8c2',1.3)}g.restore()}
const BOYA={a6:['#e8ebee','#aab0b6','#646a70'],a5:['#8b9197','#53585e','#2a2d31'],bmw4:['#c8cdd1','#8a9095','#4c5155'],bmw5:['#4a6796','#243a63','#101c36']};

/* ---- kendi çizdiğimiz hayali harita ---- */
function harita(w,h,s,R,tohum){const t=tuval(w,h,s),g=t.g,r=rast(tohum);g.fillStyle=R.zemin;g.fillRect(0,0,w,h);
  const S=[...Array(9)].map((_,i)=>[(i%3+.5+(r()-.5)*.7)*w/3,(floor(i/3)+.5+(r()-.5)*.7)*h/3,(r()-.5)*1.5]);
  S.forEach((a,i)=>{let P=[[-60,-60],[w+60,-60],[w+60,h+60],[-60,h+60]];S.forEach((b,j)=>{if(i==j)return;const nx=b[0]-a[0],ny=b[1]-a[1],d=(b[0]**2+b[1]**2-a[0]**2-a[1]**2)/2,f=p=>p[0]*nx+p[1]*ny-d,Q=[];P.forEach((p,k)=>{const q=P[(k+1)%P.length],u=f(p),v=f(q);if(u<=0)Q.push(p);if(u*v<0){const m=u/(u-v);Q.push([lerp(p[0],q[0],m),lerp(p[1],q[1],m)])}});P=Q});
    g.save();g.beginPath();P.forEach((p,k)=>g[k?'lineTo':'moveTo'](...p));g.closePath();g.clip();cok(g,P,i==5||i==0?R.park:i%2?R.blok:R.zemin);
    g.translate(a[0],a[1]);g.rotate(a[2]);const D=max(w,h);let y=-D;const kat=[];while(y<D){kat.push(y);cizgi(g,[[-D,y],[D,y]],R.sokak,r()<.2?4.5:2.6);y+=34+r()*34}
    for(let k=0;k<kat.length-1;k++){let x=-D+r()*50;while(x<D){cizgi(g,[[x,kat[k]],[x,kat[k+1]]],R.sokak,2.6);x+=46+r()*80}}g.restore();cizgi(g,[...P,P[0]],R.cadde,7)});
  // sahil
  g.beginPath();g.moveTo(w*.62,h+10);g.bezierCurveTo(w*.7,h*.82,w*.8,h*.88,w*.86,h*.7);g.bezierCurveTo(w*.9,h*.56,w*.97,h*.6,w+10,h*.46);g.lineTo(w+10,h+10);g.closePath();g.fillStyle=R.su;g.fill();g.strokeStyle=R.cadde;g.lineWidth=5;g.stroke();
  const yol=(P,k)=>{for(const[c,l]of[[R.anaK,k+4],[R.ana,k]]){g.beginPath();g.moveTo(...P[0]);g.bezierCurveTo(...P[1],...P[2],...P[3]);g.strokeStyle=c;g.lineWidth=l;g.stroke()}};
  const X=(a,b)=>[a*w,b*h];yol([X(-.02,.24),X(.3,.1),X(.42,.62),X(1.02,.3)],10);yol([X(.2,1.03),X(.3,.6),X(.5,.5),X(.56,-.03)],10);yol([X(-.02,.82),X(.2,.7),X(.55,.9),X(.76,-.03)],7);
  const ad=(s,x,y,a)=>{g.save();g.translate(x*w,y*h);g.rotate(a);g.strokeStyle=R.zemin;g.lineWidth=5;g.font=`600 19px ${R.f}`;g.textAlign='center';g.strokeText(s,0,0);g.fillStyle=R.yazi;g.fillText(s,0,0);g.restore()};
  ad('Sahil Yolu',.86,.4,-.27);ad('Ihlamur Sokak',.42,.68,0);ad('Mimoza Bulvarı',.68,.24,-1.05);ad('Fener Mahallesi',.42,.2,0);ad('Koru Park',.83,.18,0);return t}
const RKB={zemin:'#0b1f44',blok:'#0d2550',park:'#0b2f4a',sokak:'#2a4c86',cadde:'#3b64a6',ana:'#6fb4e6',anaK:'#0a1a3a',su:'#071531',yazi:'#dbe9fb',f:BF},RKA={zemin:'#14181c',blok:'#191e23',park:'#17271f',sokak:'#333b43',cadde:'#47525c',ana:'#c9a86a',anaK:'#0c0e10',su:'#0c1b28',yazi:'#dfe4e8',f:AF};

/* ================= AUDI ================= */
const CX=[425,1495],CY=350,R=285;
const aDev=v=>v<500?lerp(-150,-114.3,v/500):-130+31.4*v/1000; // 0'da OFF çizgisinde durur
const HK=[[0,-142],[20,-117],[40,-92],[60,-62],[80,-32],[100,-4],[140,24],[180,51],[220,79],[260,108],[300,137]],aHiz=v=>{for(let i=1;i<HK.length;i++)if(v<=HK[i][0]){const a=HK[i-1],b=HK[i];return lerp(a[1],b[1],(v-a[0])/(b[0]-a[0]))}return 137};
const pol=(cx,a,r)=>[cx+sin(a*RAD)*r,CY-cos(a*RAD)*r];
// sıcaklık/yakıt cetveli üzerinde nokta: u 0-1, d>0 A6'da içe, A5'te dışa
function cetvel(a5,sol,u,d=0){let x,y,nx,ny;if(a5){const A=[214,652],B=[62,622],C=[40,418],k=1-u;x=k*k*A[0]+2*k*u*B[0]+u*u*C[0];y=k*k*A[1]+2*k*u*B[1]+u*u*C[1];nx=2*k*(B[0]-A[0])+2*u*(C[0]-B[0]);ny=2*k*(B[1]-A[1])+2*u*(C[1]-B[1])}else{x=lerp(30,54,u);y=lerp(520,206,u);nx=24;ny=-314}
  const l=hypot(nx,ny)*(a5?-1:1);x-=ny/l*d;y+=nx/l*d;return[sol?x:W-x,y]}
function audiYuz(s,ki){const t=tuval(W,H,s),g=t.g,a5=ki=='a5';
  for(const sol of[1,0]){const cx=CX[sol?0:1];isi(g,cx,CY,R*1.16,R*1.16,a5?'#56616c':'#6a7683',.2);
    yuvar(g,cx,CY,R,rg(g,cx,CY,R*.5,R,[0,'#050607'],[.55,'#0d0f12'],[.86,a5?'#191c20':'#22262c'],[1,a5?'#0d0f11':'#30363d']));
    g.save();g.globalAlpha=.055;for(let i=0;i<360;i++)cizgi(g,[pol(cx,i,R*.56),pol(cx,i,R*.98)],'#fff',1);g.restore(); // ince ışınlı doku
    g.lineCap='butt';const tik=(a,r0,w,c)=>cizgi(g,[pol(cx,a,R*r0),pol(cx,a,R*.975)],c,w);
    if(sol){for(let v=0;v<=8000;v+=250){const k=v%1000==0,yar=v%500==0;tik(-130+31.4*v/1000,k?.875:yar?.905:.93,k?6:yar?3.4:2,v>=6750?KIRMIZI:'#f3f5f7')}
      g.strokeStyle=KIRMIZI;g.lineWidth=7;g.beginPath();g.arc(cx,CY,R*.985,(-130+31.4*6.75-90)*RAD,(-130+31.4*8-90)*RAD+.01);g.stroke();
      for(let i=1;i<=8;i++){const[x,y]=pol(cx,-130+31.4*i,R*.745);yaz(g,String(i),x,y,49,i>6?KIRMIZI:'#f6f8fa',FAk)}
      const of=pol(cx,-150,R*.8);yaz(g,'OFF',of[0]+16,of[1],19,'#e4e8eb',FAk);tik(-150,.9,4,'#f3f5f7');yayYaz(g,'1/min x 1000',cx,CY,R*.845,PI,18,'#c3c9ce',FA)}
    else{for(let v=0;v<=300;v+=v<100?10:20){const k=v%20==0&&(v<=100||(v-100)%40==0);tik(aHiz(v),k?.875:.915,k?6:2.6,'#f3f5f7')}for(const v of[30,50])tik(aHiz(v),.9,4,KIRMIZI);
      for(const[v,a]of HK){if(!v)continue;const[x,y]=pol(cx,a,R*(v>=100?.725:.745));yaz(g,String(v),x,y,v>=100?33:37,'#f6f8fa',FAk)}}
    // dış çember ve iç göbek
    yuvar(g,cx,CY,R,dg(g,cx,CY-R,cx,CY+R,[0,'#ffffff'],[.5,'#aeb6bd'],[1,'#e2e6ea']),3.2);
    yuvar(g,cx,CY,R*.535,rg(g,cx,CY-40,10,R*.54,[0,'#15181b'],[.7,'#08090b'],[1,'#030404']));yuvar(g,cx,CY,R*.535,dg(g,cx-150,CY-150,cx+150,CY+150,[0,'#f4f6f8'],[.5,'#7b838a'],[1,'#dfe3e7']),2.6)}
  for(const sol of[1,0])for(const[u,y,c]of sol?[[0,'50','#eef1f3'],[.5,'90','#eef1f3'],[1,'130',KIRMIZI]]:[[0,'R',KIRMIZI],[.5,'1/2','#eef1f3'],[1,'1/1','#eef1f3']]){const l=cetvel(a5,sol,u,a5?-46:44);cizgi(g,[cetvel(a5,sol,u,a5?-8:8),cetvel(a5,sol,u,a5?-15:16)],c,4);yaz(g,y,l[0],l[1],22,c,FAk)}
  const i0=cetvel(a5,1,a5?.8:.25,a5?-52:46),i1=cetvel(a5,0,a5?.8:.25,a5?-52:46);simge(g,'su',i0[0],i0[1],28,'#e9edf0',2);simge(g,'yakit',i1[0],i1[1],28,'#e9edf0',2);
  // orta üst sekme çubuğu
  g.fillStyle=dg(g,650,0,1270,0,[0,'#1b1f2300'],[.12,'#20252af0'],[.88,'#20252af0'],[1,'#1b1f2300']);g.fillRect(650,46,620,52);cizgi(g,[[672,99],[1248,99]],dg(g,672,0,1248,0,[0,'#8d969d00'],[.2,'#8d969d'],[.8,'#8d969d'],[1,'#8d969d00']),1.5);
  for(const x of[856,1066])cizgi(g,[[x,58],[x,87]],'#59626a',1.5);return t}
function audiCiz(g,S,Y){const{ki,al,sup,D,B}=S,a5=ki=='a5';
  if(al>0){g.save();const b=1-(1-al)**2,bo=lerp(.93,1,b);for(const i of[0,1]){g.save();g.globalAlpha=al;const c=CX[i];g.beginPath();g.rect(i*960,0,960,H);g.clip();g.translate(c,CY);g.scale(bo,bo);g.translate(-c,-CY);g.drawImage(Y.c,0,0,W,H);g.restore()}
    g.globalAlpha=al;g.lineCap='butt';
    // cetvel dilimleri: sıcaklık 50-130, yakıt
    const N=16;for(const sol of[1,0]){const v=(sol?kis((S.su-50)/80):B.yakit)*al;for(let i=0;i<N;i++){const u=(i+.5)/N,on=u<=v+.5/N&&(!sol||S.su>44);cizgi(g,[cetvel(a5,sol,u-.022),cetvel(a5,sol,u+.022)],on?'#f4f7f9':'#2a2f34',on?9:6)}}
    // göbek yazıları
    yaz(g,'P',CX[0],CY-8,92,'#fbfcfd',FAk);yaz(g,S.yol?'COMFORT':'KONTAK AÇIK',CX[0],CY+66,19,S.yol?'#b9c1c8':'#8e979e',FAk,'center',190);yaz(g,'0',CX[1],CY-8,98,'#fbfcfd',FAk);yaz(g,'km/h',CX[1],CY+66,23,'#b9c1c8',FA);
    // ibreler
    for(const[cx,a]of[[CX[0],lerp(aDev(S.rpm),aDev(8000),sup)],[CX[1],lerp(aHiz(0),137,sup)]]){g.save();g.translate(cx,CY);g.rotate(a*RAD);g.globalAlpha=al*.35;g.fillStyle=dg(g,-13,0,13,0,[0,'#ff3a2c00'],[.5,'#ff3a2c'],[1,'#ff3a2c00']);g.fillRect(-13,-R*.95,26,R*.41);g.globalAlpha=al;cok(g,[[-4,-R*.545],[4,-R*.545],[2.4,-R*.955],[-2.4,-R*.955]],dg(g,-4,0,4,0,[0,'#b3130f'],[.45,'#ff5a48'],[1,'#d81d17']));
      g.strokeStyle='#ff4335';g.lineWidth=4;g.beginPath();g.arc(0,0,R*.535,-97*RAD,-83*RAD);g.stroke();g.restore()}
    // sekmeler
    simge(g,'yakit',694,72,27,'#e6eaed',1.9);yaz(g,B.menzil+' km',716,72,25,'#f2f5f7',FA,'left',130);yaz(g,S.baslik,961,72,25,'#f2f5f7',FA,'center',192);simge(g,'telefon',1104,72,26,'#8f989f',1.9);simge(g,'nota',1152,72,26,'#8f989f',1.9);simge(g,'araba',1204,72,28,a5?'#ff5b4c':'#5fd0de',2);cizgi(g,[[1180,98],[1228,98]],a5?'#ff5b4c':'#5fd0de',3.5);
    // alt satır
    const y=682;simge(g,'far',636,y,34,D.far?YESIL:'#7d868d',2);if(!D.far)yaz(g,'AUTO',684,y,16,'#7d868d',FAk);yaz(g,S.saat,840,y,29,'#f4f6f8',FA);yaz(g,S.dere+' °C',1016,y,29,'#f4f6f8',FA);yaz(g,binlik(B.km)+' km',1262,y,25,'#c2c9ce',FA);g.restore();
    audiSayfa(g,S,al)}
  lambalar(g,S,622,606,61.5,40)}
function audiSayfa(g,S,al){const x=960,say=(p,a)=>{if(a<=0)return;g.save();g.globalAlpha=al*a;
    if(p=='arac'){ustArac(g,x,268,.83,BOYA[S.ki],true);yaz(g,'Emniyet kemerini takın',x,436,29,'#ff5147',FA,'center',440);yaz(g,'Kapılar kapalı · Park freni çekili',x,482,22,'#c4cbd0',FA,'center',440)}
    else if(p=='saat'){yaz(g,S.saat,x,218,104,'#fbfcfd',FA);yaz(g,gunAdi(),x,302,30,'#e3e8eb',FA);yaz(g,tarih(),x,344,27,'#aab3b9',FA);cizgi(g,[[790,390],[1130,390]],dg(g,790,0,1130,0,[0,'#7b858c00'],[.5,'#7b858c'],[1,'#7b858c00']),1.5);yaz(g,'Motoru çalıştırmak için',x,436,25,'#d5dbdf',FA,'center',430);yaz(g,'frene ve START/STOP’a basın',x,476,25,'#d5dbdf',FA,'center',430)}
    else{yaz(g,'Kısa süreli bellek',x,150,24,'#aab3b9',FA);[['Anlık tüketim',S.tuk,'l/sa'],['Sürüş süresi',S.sure,'sa'],['Mesafe','0,0','km']].forEach(([a,b,c],i)=>{const y=222+i*94;yaz(g,a,x,y-26,21,'#98a2a9',FA);const w=gen(g,b,52,FA);yaz(g,b,x-14,y+18,52,'#fbfcfd',FA);yaz(g,c,x+w/2-4,y+26,23,'#aab3b9',FA,'left');if(i<2)cizgi(g,[[800,y+55],[1120,y+55]],dg(g,800,0,1120,0,[0,'#5d676e00'],[.5,'#5d676e'],[1,'#5d676e00']),1.4)});
      kutu(g,812,506,296,7,3.5,'#2a3036');kutu(g,812,506,max(7,296*kis(S.tukN/4)),7,3.5,dg(g,812,0,1108,0,[0,'#39d06a'],[.6,'#e8edf0'],[1,'#ff4a3e']))}
    g.restore()};
  say(S.sayfa0,1-S.gecis);say(S.sayfa,S.gecis)}
function lambalar(g,S,x,y,ara,boy){LAMBA.forEach(([ad,renk],i)=>{const a=S.lam[i];if(a<=.01)return;g.save();g.globalAlpha=a;isi(g,x+i*ara,y,boy*1.05,boy*1.05,renk,.24);simge(g,ad,x+i*ara,y,boy,renk,2);g.restore()})}

/* ================= BMW ================= */
const BM={bmw5:{ust:[336,74],uc:[172,296],alt:[398,590],c1:'#ff8a3c',c2:'#ffb27a',cz:'#e9eef4',f:FB,band:62,sayi:106,serit:[160,236]},bmw4:{ust:[338,86],uc:[176,306],alt:[388,590],c1:'#3bb7f0',c2:'#c8f1ff',cz:'#7fd8ee',f:FM,band:58,sayi:104,serit:[168,232]}};
// çerçeve üzerinde nokta: u 0 alt, 1 üst; dx içe kayma; sağ taraf aynalı
const bk=b=>{const a=hypot(b.uc[0]-b.alt[0],b.uc[1]-b.alt[1]);return a/(a+hypot(b.ust[0]-b.uc[0],b.ust[1]-b.uc[1]))};
const bn=(b,sol,u,dx=0)=>{const k=bk(b),[p,q,t]=u<k?[b.alt,b.uc,u/k]:[b.uc,b.ust,(u-k)/(1-k)],x=lerp(p[0],q[0],t)+dx;return[sol?x:W-x,lerp(p[1],q[1],t)]};
const serit=(b,sol,u0,u1,d0,d1)=>{const k=bk(b),U=[u0,...(u0<k&&u1>k?[k]:[]),u1];return[...U.map(u=>bn(b,sol,u,d0)),...U.reverse().map(u=>bn(b,sol,u,d1))]};
const HM=260,DM=7000,hu=v=>.02+.96*v/HM,du=v=>.02+.96*v/DM;
function ucgen(g,x0,y0,x1,y1,a,renk){const h=a*.866;g.strokeStyle=renk;g.lineWidth=1;g.beginPath();for(let y=y0;y<=y1;y+=h){g.moveTo(x0,y);g.lineTo(x1,y)}for(let x=x0-(y1-y0);x<x1;x+=a){g.moveTo(x,y0);g.lineTo(x+(y1-y0)/1.732,y1);g.moveTo(x+(y1-y0)/1.732,y0);g.lineTo(x,y1)}g.stroke()}
function bmwYuz(s,ki){const t=tuval(W,H,s),g=t.g,b=BM[ki],m=ki=='bmw4';
  if(m){g.save();ucgen(g,690,120,1230,520,44,'#5fa9cf');g.globalCompositeOperation='destination-in';g.fillStyle=rg(g,960,330,30,300,[0,'#0004'],[.6,'#0007'],[1,'#0000']);g.fillRect(0,0,W,H);g.restore()}
  isi(g,960,596,820,m?120:124,m?'#0a4f8c':'#0d3f86',.62);isi(g,960,592,560,46,m?'#2ea1e0':'#2f77cf',.34); // ufuk ışığı
  for(const sol of[1,0]){const X=x=>sol?x:W-x;
    // bant ve üçgen dokusu
    const P=serit(b,sol,0,1,4,b.band);g.save();g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.clip();g.fillStyle=dg(g,0,b.ust[1],0,b.alt[1],[0,'#1b3448'],[.45,'#122433'],[1,'#0a1420']);g.fillRect(0,0,W,H);ucgen(g,sol?100:W-480,60,sol?480:W-100,600,30,'#ffffff14');g.restore();
    cizgi(g,[0,bk(b),1].map(u=>bn(b,sol,u,b.band)),'#ffffff2e',2);
    // iç yüzey
    const d=b.serit[0];cok(g,[bn(b,sol,0,d),bn(b,sol,bk(b),d),bn(b,sol,.97,d),[X(b.ust[0]+d+150),bn(b,1,.97)[1]],[X(b.alt[0]+d+210),470],[X(b.alt[0]+d+176),b.alt[1]]],dg(g,X(b.uc[0]+d),200,X(760),560,[0,'#16202c66'],[.5,'#0f1722aa'],[1,'#0a101800']));
    // çerçeve
    const C=[b.ust,b.uc,b.alt].map(p=>[X(p[0]),p[1]]),us=[X(b.ust[0]+(m?170:140)),b.ust[1]],al=[X(b.alt[0]+430),b.alt[1]];g.save();g.shadowColor=b.cz;g.shadowBlur=16*s;cizgi(g,C,b.cz,m?6:7);cizgi(g,[C[0],us],dg(g,C[0][0],0,us[0],0,[0,b.cz],[1,b.cz+'00']),3);cizgi(g,[C[2],al],dg(g,C[2][0],0,al[0],0,[0,b.cz],[.55,m?b.cz:'#b9c6d6'],[1,(m?b.cz:'#7fa8d8')+'00']),3.5);g.restore();cizgi(g,C,'#ffffff',m?2:3);
    // ölçek
    const V=sol?[0,30,60,90,120,150,200,260]:[0,1,2,3,4,5,6,7],U=v=>sol?hu(v):du(v*1000);g.save();g.lineCap='butt';if(!sol)cok(g,serit(b,sol,du(6500),1,4,14),'#e5352c');
    for(let v=0;v<=(sol?HM:7);v+=sol?10:.5){const bas=V.includes(v);cizgi(g,[bn(b,sol,U(v),8),bn(b,sol,U(v),bas?36:22)],!sol&&v>=6.5?'#ff4a3c':bas?'#f4f8fb':'#9fb1c0',bas?4:2)}g.restore();
    for(const v of V){const p=bn(b,sol,U(v),b.sayi-(v==0?6:0));yaz(g,String(v),p[0],p[1]+(v==0?-6:v==(sol?260:7)?10:0),m?27:29,!sol&&v>=7?'#ff6a5c':'#e6edf3',b.f)}
    yaz(g,sol?'km/h':'1/min x1000',X(b.ust[0]+(sol?186:204)),b.ust[1]+(m?24:26),21,'#a9b8c5',b.f)}
  // yakıt cetveli
  g.lineCap='butt';simge(g,'yakit',112,658,30,'#dfe7ee',1.9);for(let i=0;i<=4;i++)cizgi(g,[[146+i*52,680],[146+i*52,i%2?686:690]],'#8fa0ae',2);kutu(g,146,674,208,5,2,'#26313b');return t}
function bmwCiz(g,S,Y){const{ki,al,D,B}=S,b=BM[ki],m=ki=='bmw4';
  // açılış: çerçeveyi alttan yukarı çizen ışık
  if(S.isik>0&&S.isik<1)for(const sol of[1,0]){const u=yum(0,1,S.isik),n=18;g.save();g.globalAlpha=sin(S.isik*PI);for(let i=0;i<n;i++){const u0=max(0,u-(i+1)*.028),u1=max(0,u-i*.028);if(u1>u0)cizgi(g,[bn(b,sol,u0),bn(b,sol,u1)],b.c2,9*(1-i/n))}const p=bn(b,sol,u);isi(g,p[0],p[1],110,110,b.c1,.9);g.restore()}
  if(al>0){g.save();g.globalAlpha=al;g.drawImage(Y.c,0,0,W,H);
    // dolgu: hız 0, devir gerçek
    for(const sol of[1,0]){const u=sol?hu(0):du(min(DM,S.rpm)),uy=bn(b,1,u)[1];g.globalAlpha=al*(sol?.62:.4+.6*kis(S.rpm/2600));cok(g,serit(b,sol,0,bk(b)*.98,...b.serit),dg(g,0,b.alt[1],0,b.uc[1],[0,m?'#1d7fd0':'#ff7d3a'],[.35,m?'#2b9fe0aa':'#e8683fb0'],[1,m?'#58c8ff00':'#ff9a6a00']));g.globalAlpha=al;
      if(u>.021){cok(g,serit(b,sol,0,u,4,b.band),dg(g,0,b.alt[1],0,min(uy,b.alt[1]-60),[0,m?'#0d5fae':'#a8361d'],[.7,m?'#2fb0f0':'#ff8f45'],[1,m?'#d5f6ff':'#ffe2bd']));const k=bn(b,sol,u,b.band/2);isi(g,k[0],k[1],150,90,b.c1,.42)}
      const P=[bn(b,sol,u,2),bn(b,sol,u,b.band+10)];g.save();g.lineCap='butt';cizgi(g,P,b.c1+'77',14);cizgi(g,P,'#ffffff',5);g.restore()}
    if(m){const a=S.sayfa=='arac'?1-S.gecis:S.sayfa0=='arac'?S.gecis:1;g.save();g.globalAlpha=al*a;mLogo(g,960,172,30);yaz(g,'0',960,300,150,'#fff',FM);yaz(g,'km/h',960,402,27,'#b6c4d0',FM);g.restore();yaz(g,'P',1398,655,38,'#fff',FM)}
    else{yaz(g,'0',560,296,122,'#fff',FBi);yaz(g,'km/h',604,322,25,'#aebcc9',FB,'left');yaz(g,'P',1362,296,104,'#fff',FBi)}
    if(!S.yol){const p=bn(b,0,.1,b.serit[1]+68);yaz(g,'OFF',p[0],p[1]-12,25,'#c3ced8',b.f)}
    bmwSayfa(g,S,al,m);
    // alt satır
    const y=655;yaz(g,B.menzil+' km',146,y-4,28,'#f1f5f8',b.f,'left');kutu(g,146,674,208*B.yakit,5,2,'#eef4f8');yaz(g,S.saat,470,y,28,'#f1f5f8',b.f);yaz(g,S.dere+' °C',1500,y,28,'#f1f5f8',b.f);
    // su sıcaklığı: mavi, beyaz, kırmızı
    const x0=1610,en=170,x=x0+en*kis((S.su-30)/110);g.lineCap='butt';cizgi(g,[[x0,664],[x0+en,664]],dg(g,x0,0,x0+en,0,[0,'#2f8fe8'],[.24,'#2f8fe8'],[.3,'#dfe7ee'],[.76,'#dfe7ee'],[.82,'#e5352c'],[1,'#e5352c']),5);cok(g,[[x-8,642],[x+8,642],[x,657]],'#fff');simge(g,'su',1816,656,31,'#dfe7ee',1.9);
    simge(g,'far',104,462,42,D.far?YESIL:'#56636e',2);if(!D.far)yaz(g,'AUTO',104,496,16,'#56636e',FBk);g.restore()}
  lambalar(g,S,620,654,62,40)}
function bmwSayfa(g,S,al,m){const x=960,say=(p,a)=>{if(a<=0)return;g.save();g.globalAlpha=al*a;
    if(p=='arac'){isi(g,x,300,260,240,'#1b5fae',.32);ustArac(g,x,268,.94,BOYA[S.ki],true);yaz(g,'Emniyet kemerini takın',x,462,30,'#ff5a50',FB);yaz(g,'Kapılar kapalı · Park freni çekili',x,505,24,'#c2ceda',FB)}
    else if(p=='saat'){if(m)yaz(g,'Sürüşe hazır değil',x,466,28,'#e3ebf2',FB);else{yaz(g,'Sürüşe hazır değil',x,216,36,'#f3f7fa',FB);yaz(g,gunAdi()+', '+tarih(),x,294,27,'#b8c6d3',FB);yaz(g,binlik(S.B.km)+' km',x,340,27,'#b8c6d3',FB)}yaz(g,'Frene ve START/STOP düğmesine basın',x,m?508:440,24,'#a9bac9',FB)}
    else if(m)yaz(g,`Süre ${S.sure} sa   ·   ${S.tuk} l/sa   ·   ${binlik(S.B.km)} km`,x,488,25,'#c2ceda',FB);
    else{yaz(g,'Yolculuk verileri',x,152,28,'#f3f7fa',FB);cizgi(g,[[810,184],[1110,184]],dg(g,810,0,1110,0,[0,'#9fb4c800'],[.5,'#9fb4c8'],[1,'#9fb4c800']),1.6);
      [['Anlık',S.tuk,'l/sa'],['Süre',S.sure,'sa']].forEach(([a,b,c],i)=>{const u=x-110+i*220;yaz(g,a,u,222,23,'#9fb0be',FB);yaz(g,b,u,276,50,'#fff',FBi);yaz(g,c,u,322,22,'#9fb0be',FB)});
      kutu(g,820,362,280,6,3,'#22303e');kutu(g,820,362,max(6,280*kis(S.tukN/4)),6,3,dg(g,820,0,1100,0,[0,'#5fb8ff'],[1,'#ff8a3c']));yandan(g,x,452,1.5,BOYA.bmw5);yaz(g,'Toplam '+binlik(S.B.km)+' km',x,526,24,'#c2ceda',FB)}
    g.restore()};say(S.sayfa0,1-S.gecis);say(S.sayfa,S.gecis)}

/* ================= ORTA EKRANLAR ================= */
// Audi ana menü kutucukları için ışıklı tel çizimler; c(a): kalem parlaklığı
const TEL=[(g,c)=>{for(let i=0;i<4;i++){g.beginPath();for(let x=-70;x<=70;x+=4)g[x>-70?'lineTo':'moveTo'](x,-sin((x+70)/140*TAU*1.05)*(34-i*4)*(1-i*.08)+i*5);c(.95-i*.25);g.stroke()}},
 (g,c)=>{for(let i=0;i<7;i++){g.beginPath();g.ellipse(0,i*4-6,68-i*2,15-i,0,0,TAU);c(i==0?1:.42-i*.04);g.stroke()}g.beginPath();g.ellipse(0,-6,22,5,0,0,TAU);c(.9);g.stroke()},
 (g,c)=>{for(const[p,a]of[['M-58 8L-8-26 62-14 16 24z',1],['M-58 8v6L16 31 62-8v-6M16 24v7',.6],['M-43 11.4L6-23.6M-28 14.8L20-21.2M-13 18.2L34-18.8M2 21.6L48-16.4',.16]]){c(a);g.stroke(new Path2D(p))}},
 (g,c)=>{for(let i=0;i<9;i++){const u=i/8;g.beginPath();g.moveTo(-62+u*16,-36);g.bezierCurveTo(-46+u*26,-6,-14+u*34,8,30+u*46,34-u*18);c(i%8==0?1:i==4?.85:.2);g.stroke()}},
 (g,c)=>{for(const[p,a]of[['M-60-22h34v56h-34z',1],['M-14-34l72 10-6 52-70 2z',.85],['M2-8h30M24-15l9 7-9 7M32 12H2M10 5l-9 7 9 7',1]]){c(a);g.stroke(new Path2D(p))}},
 (g,c)=>{for(const[p,a]of[['M-44-6c4-16 10-26 16-28 16-4 40-4 56 0 6 2 12 12 16 28',1],['M-60 22c-3-16 2-26 14-28h92c12 2 17 12 14 28l-8 8h-104z',1],['M-34 2h68l-8 22h-52z',.75],['M-31 8h62M-29 13h58M-28 18h56',.35],['M-54 4l14 3M54 4l-14 3M-58 24v10h16M58 24v10h-16',.85]]){c(a);g.stroke(new Path2D(p))}},
 (g,c)=>{for(let i=0;i<5;i++){g.beginPath();g.ellipse(0,i*4,66-i*3,28-i*1.6,0,0,TAU);c(i?.24:1);g.stroke()}g.beginPath();g.ellipse(0,-3,24,10,0,0,TAU);c(.95);g.stroke();for(let i=0;i<40;i++){const a=i/40*TAU;g.beginPath();g.moveTo(cos(a)*54,sin(a)*23);g.lineTo(cos(a)*62,sin(a)*26);c(.42);g.stroke()}c(.7);g.stroke(new Path2D('M-60 0l36-2M24-2l36 2M0 7v19'))},
 (g,c)=>{for(const[p,a]of[['M-30-30l44-6v70l-44-8z',1],['M14-36l22 10v50l-22 10',.6]]){c(a);g.stroke(new Path2D(p))}c(1);g.lineWidth=5;g.stroke(new Path2D('M-8-4v20M-8-16v2'))}];
function audiUst(g,w,h,s,ki,sa){ // 1536x720 koordinat
  g.fillStyle=dg(g,0,0,w,h,[0,'#0c0e10'],[.5,'#060708'],[1,'#0d0b0b']);g.fillRect(0,0,w,h);const sec=ki=='a6'?4:0;
  const cerceve=()=>{['ev','anten','nota','tel','ok'].forEach((a,i)=>{const y=132+i*114;simge(g,a,88,y,42,i==sec?'#ffffff':'#b9c0c6',1.45);if(i)cizgi(g,[[44,y-57],[132,y-57]],'#3b4248',1.5)});cizgi(g,[[140,82],[140,648]],'#8b949b',2);const y=132+sec*114;cizgi(g,[[140,y-50],[140,y+50]],'#ff3b30',4);
    simge(g,'bt',w-318,40,27,'#cfd5d9',1.7);simge(g,'kisi',w-266,40,28,'#cfd5d9',1.7);for(let i=0;i<4;i++)kutu(g,w-226+i*8,47-i*6,5,6+i*6,1,'#cfd5d9');yaz(g,sa,w-50,41,33,'#f4f6f7',FA,'right')};
  if(ki=='a6'){const m=harita(w-160,h-76,s,RKA,77);g.drawImage(m.c,160,76,w-160,h-76);g.fillStyle=dg(g,0,76,0,h,[0,'#0008'],[.12,'#0000'],[.84,'#0000'],[1,'#000a']);g.fillRect(160,76,w-160,h-76);
    const cx=836,cy=430,K='#0c0f12e6',L='#59636b';isi(g,cx,cy,90,60,'#5fd0de',.3);g.save();g.translate(cx,cy);g.scale(1,.62);yuvar(g,0,0,46,'#0b0d0fcc');yuvar(g,0,0,46,'#ffffff',4);g.restore();cok(g,[[cx,cy-34],[cx+21,cy+18],[cx,cy+7],[cx-21,cy+18]],'#ff3b30');
    kutu(g,196,108,430,66,5,K,L);simge(g,'ara',232,141,30,'#e9edf0',1.8);yaz(g,'Hedef girin',262,141,29,'#e9edf0',FA,'left');
    kutu(g,w-112,206,72,72,5,K,L);yaz(g,'+',w-76,240,44,'#fff',FA);kutu(g,w-112,284,72,72,5,K,L);yaz(g,'−',w-76,318,44,'#fff',FA);
    kutu(g,196,h-116,470,84,5,K,L);yaz(g,'Ihlamur Sokak',222,h-90,29,'#fff',FA,'left');yaz(g,'Fener Mahallesi',222,h-56,23,'#a9b2b9',FA,'left');cizgi(g,[[w-250,h-62],[w-250,h-54],[w-110,h-54],[w-110,h-62]],'#eceff1',2.5);yaz(g,'100 m',w-180,h-78,24,'#eceff1',FA);
    cizgi(g,[[160,76],[w,76]],'#2c3237',1.5);yaz(g,'Navigasyon',196,41,31,'#f4f6f7',FA,'left');return cerceve()}
  cerceve();cizgi(g,[[w/2+20,16],[w/2+110,16]],'#848d94',4);simge(g,'araba',206,40,34,'#cfd5d9',1.6);
  [['RADYO','anten','#ffa000'],['MEDYA','nota','#ff7a1a'],['TELEFON','tel','#7ed321'],['NAVİGASYON','ok','#17b8c4'],['UYGULAMALAR','telefon','#7ed321'],['ARAÇ','araba','#e3222d'],['AYARLAR','disli','#dfe3e6'],['YARDIM','bilgi','#dfe3e6']].forEach(([ad,ik,c],i)=>{const x=196+(i%4)*324,y=92+floor(i/4)*296,en=292,yk=266;g.fillStyle=dg(g,0,y,0,y+yk,[0,'#15181b00'],[.6,'#15181b88'],[1,'#20252ab0']);g.fillRect(x,y,en,yk);for(const q of[x,x+en])cizgi(g,[[q,y+40],[q,y+yk]],dg(g,0,y+40,0,y+yk,[0,'#59626900'],[1,'#7b858c']),1.6);
    g.save();g.translate(x+en/2,y+106);g.scale(1.42,1.42);g.lineWidth=1.7;g.strokeStyle=dg(g,-60,-36,50,36,[0,'#ffffff'],[.5,'#aeb7be'],[1,'#f3f6f8']);TEL[i](g,a=>{g.globalAlpha=a});g.restore();
    const bas=x+en/2-(gen(g,ad,27,FA)+42)/2;simge(g,ik,bas+15,y+224,31,'#eef1f3',1.6);yaz(g,ad,bas+42,y+224,27,'#f4f6f7',FA,'left');isi(g,x+en/2,y+yk,en*.5,26,c,.4);g.fillStyle=c;g.fillRect(x,y+yk-2,en,4)});
  kutu(g,w/2+46,690,36,6,3,'#f0f3f5');kutu(g,w/2+90,690,22,6,3,'#5c656c')}
function audiAlt(g,w,h){ // 1280x660 koordinat: klima
  g.fillStyle='#040505';g.fillRect(0,0,w,h);isi(g,w/2,h*.45,640,290,'#39424a',.16);const K='#e5352c',B='#f2f5f7',I='#d9dfe3',cubuk=(x,y)=>{isi(g,x,y,90,13,K,.5);kutu(g,x-68,y-3,136,6,2,K)};
  cizgi(g,[[70,112],[w-70,112]],'#828b92',2);[['stop','OFF'],['serit','OFF'],['guc'],['cam'],['ev'],['araba'],['disli']].forEach(([a,t],i)=>{const x=150+i*163;if(i)cizgi(g,[[x-82,44],[x-82,108]],'#3e464c',1.5);simge(g,a,x,t?58:72,46,I,1.5);if(t)yaz(g,t,x,97,17,I,FAk)});
  for(const sol of[1,0]){const X=x=>sol?x:w-x,x0=sol?76:w-204;yaz(g,'21',x0,172,76,B,FA,'left');const e=gen(g,'21',76,FA);yaz(g,',5',x0+e,188,42,B,FA,'left');yaz(g,'°C',x0+e+6,150,24,'#aab3b9',FA,'left');
    kutu(g,min(X(76),X(180)),232,104,212,4,'#101316','#333b41');g.fillStyle=dg(g,0,232,0,444,[0,'#ff2a24'],[.5,'#8a5a78'],[1,'#2aa8f0']);g.fillRect(min(X(76),X(88)),232,12,212);yaz(g,'+',X(134),282,58,B,FA);yaz(g,'−',X(134),392,58,B,FA);cizgi(g,[[X(100),338],[X(168),338]],'#333b41',1.5);
    // tel koltuk
    g.save();g.translate(X(300),338);g.scale(sol?1:-1,1);g.lineWidth=3;g.shadowColor='#9fc4dc';g.shadowBlur=10;g.strokeStyle='#dfe7ec';for(const[p,a]of[['M-34-112c-12 0-17 8-15 20l5 22c2 7 24 7 25 0l-1-24c0-12-5-18-14-18z',1],['M-52-58c-10 2-12 14-9 28l24 98c4 16 14 22 30 22h86c18 0 26-10 20-24-4-10-14-14-28-15l-50-4c-10-1-14-6-16-14l-18-76c-3-12-20-18-39-15z',1],['M-38-50l26 108c2 8 8 12 18 12h84',.5]]){g.globalAlpha=a;g.stroke(new Path2D(p))}g.restore();
    simge(g,'insan',X(462),300,62,I,1.3);simge(g,'pervane',X(560),300,62,I,1.3);for(let i=0;i<5;i++)kutu(g,X(560)-39+i*16,350,12,6,2,i<2?B:'#3a4248');
    yaz(g,'AUTO',X(516),440,46,B,FA);cubuk(X(516),403)}
  cizgi(g,[[70,494],[w-70,494]],'#828b92',2);['koltuk','A/C','A/C MAX','•••','OFF','AUTO','koltuk'].forEach((t,i)=>{const x=150+i*163;if(i)cizgi(g,[[x-82,506],[x-82,612]],'#3e464c',1.5);if(t=='koltuk'){g.save();g.translate(x,556);if(i)g.scale(-1,1);simge(g,'koltuk',0,-6,54,I,1.4);simge(g,'isitma',0,0,54,I,1.4);g.restore()}else if(t=='A/C MAX'){yaz(g,'A/C',x,544,33,B,FA);yaz(g,'MAX',x,580,20,B,FAk)}else if(t=='AUTO'){yaz(g,'AUTO',x,534,20,B,FAk);simge(g,'araba',x,576,46,I,1.5)}else yaz(g,t,x,558,t=='•••'?26:37,B,FA)});
  cubuk(313,494);cubuk(965,494);cizgi(g,[[70,622],[w-70,622]],'#828b92',2)}
// BMW ana sayfa
function bmwOrta(g,ki,s,sa){const w=W,h=H,m=ki=='bmw4',B=BILGI[ki],K='#0a2658e6',L='#6fa3e055';g.fillStyle=dg(g,0,0,w,h,[0,'#0b2a63'],[.5,'#071c46'],[1,'#040e26']);g.fillRect(0,0,w,h);isi(g,300,120,900,520,'#1c5fc0',.34);
  const kart=(x,y,en,bo)=>kutu(g,x,y,en,bo,6,dg(g,x,y,x+en,y+bo,[0,'#123a80e0'],[1,'#081c44e6']),L,1.6);
  if(m){ // hava durumu sahnesi: gece göğü ve ay
    const x=600,y=66,ww=1292,hh=528;g.save();g.beginPath();g.roundRect(x,y,ww,hh,6);g.clip();g.fillStyle=dg(g,0,y,0,y+hh,[0,'#0a1f4d'],[.55,'#1d4a8c'],[1,'#5f8fc0']);g.fillRect(x,y,ww,hh);const r=rast(9);for(let i=0;i<130;i++)yuvar(g,x+r()*ww,y+r()*hh*.6,.6+r()*1.3,`rgba(255,255,255,${.2+r()*.6})`);
    isi(g,1530,196,280,280,'#a9ccf5',.36);yuvar(g,1530,196,58,rg(g,1512,178,6,74,[0,'#ffffff'],[.7,'#dfe9f4'],[1,'#b4c6da']));for(const[a,b,c]of[[-16,-14,11],[14,12,15],[20,-22,7],[-22,20,8]])yuvar(g,1530+a,196+b,c,'#9fb3c955');
    const bulut=(cx,cy,k,al)=>{for(let i=0;i<34;i++){const u=r()*2-1,q=1-u*u;isi(g,cx+u*250*k,cy-r()*70*k*q+r()*18,(50+60*q*r())*k,(34+40*q*r())*k,i%3?'#dbe8f6':'#8fb0d4',al)}};bulut(1180,470,1.25,.13);bulut(1700,420,1.05,.13);bulut(800,540,1.3,.12);bulut(1480,560,1.7,.13);
    g.fillStyle=dg(g,x,0,x+620,0,[0,'#04102acc'],[1,'#04102a00']);g.fillRect(x,y,ww,hh);g.restore();kutu(g,x,y,ww,hh,6,null,L,1.6);
    yaz(g,'Hava durumu',640,112,29,'#dbe8f7',FB,'left');yaz(g,round(hava())+'°',634,218,130,'#fff',[BF,200,1,-2],'left');yaz(g,'Parçalı bulutlu',640,324,36,'#fff',FB,'left');yaz(g,`En yüksek ${round(hava())+2}°   En düşük ${round(hava())-4}°`,640,372,27,'#c5d7ea',FB,'left');yaz(g,gunAdi()+', '+tarih(),640,548,29,'#e6eff8',FB,'left');
    kart(28,66,544,250);yaz(g,'MEDYA',56,102,23,'#bcd1ea',FBk,'left');kutu(g,56,134,150,150,5,dg(g,56,130,206,280,[0,'#ff7a59'],[.5,'#a83b8c'],[1,'#2b2f8f']));for(let i=0;i<5;i++)yuvar(g,131,209,16+i*13,'#ffffff44',1.6);yaz(g,'Gece Yolu',232,164,33,'#fff',FB,'left');yaz(g,'Bluetooth ses',232,206,25,'#b5c8e0',FB,'left');['geri','oynat','ileri'].forEach((a,i)=>simge(g,a,262+i*96,258,42,'#fff',1.5));
    kart(28,342,544,252);yaz(g,'ARAÇ DURUMU',56,378,23,'#bcd1ea',FBk,'left');yandan(g,192,470,1.2,BOYA.bmw4);yaz(g,'Kapılar kapalı',346,436,25,'#fff',FB,'left');yaz(g,'Lastikler uygun',346,476,25,'#fff',FB,'left');yaz(g,B.menzil+' km menzil',346,516,25,'#fff',FB,'left');simge(g,'yakit',74,558,28,'#cfe0f2',1.8);kutu(g,102,555,430,6,3,'#1c3a6b');kutu(g,102,555,430*B.yakit,6,3,'#7cc4ff')}
  else{const mp=harita(w-24,h-116,s,RKB,31);g.drawImage(mp.c,12,0,w-24,h-116);g.fillStyle=dg(g,0,0,0,h-116,[0,'#04102a99'],[.14,'#04102a00'],[.85,'#04102a00'],[1,'#04102aaa']);g.fillRect(0,0,w,h-116);
    const cx=1230,cy=350;isi(g,cx,cy,120,80,'#6fc0ff',.4);g.save();g.translate(cx,cy);g.scale(1,.55);yuvar(g,0,0,52,'#06122ccc');yuvar(g,0,0,52,'#fff',5);g.restore();cok(g,[[cx,cy-34],[cx+22,cy+17],[cx,cy+6],[cx-22,cy+17]],'#ff5a3c');
    kart(28,24,536,556);yaz(g,'KİŞİSEL ASİSTAN',60,66,25,'#dbe8f7',FBk,'left');const r=rast(14);isi(g,296,262,200,190,'#5a8de0',.34);for(let i=0;i<15;i++){const a=i*2.4,q=24+r()*96,rr=6+r()*r()*28,X=296+cos(a)*q,Y=262+sin(a)*q*.85;isi(g,X,Y,rr*2,rr*2,'#cfe2ff',.35);yuvar(g,X,Y,rr,rg(g,X,Y,0,rr,[0,'#ffffff'],[.6,'#cbdcf6'],[1,'#8fb0e6aa']))}
    kutu(g,60,468,472,62,4,dg(g,60,0,532,0,[0,'#3a57b0'],[.5,'#8d7cc4'],[1,'#c98aa6']));yaz(g,'“Hey BMW” deyin',296,499,28,'#fff',FB);kutu(g,262,552,40,5,2,'#fff');kutu(g,308,552,24,5,2,'#6f8fbf');
    kutu(g,592,24,300,66,4,K,L);simge(g,'ara',628,57,32,'#fff',1.8);yaz(g,'Ara',662,57,30,'#fff',FB,'left');cizgi(g,[[1700,560],[1700,570],[1840,570],[1840,560]],'#fff',2.5);yaz(g,'100 m',1770,544,23,'#fff',FB);kutu(g,592,508,66,66,4,K,L);simge(g,'ses',625,541,34,'#fff',1.7);cok(g,[[1380,0],[w,0],[w,56],[1416,56]],'#061532e0')}
  // durum çubuğu
  const sx=w-40;yaz(g,sa,sx,30,31,'#fff',FB,'right');[['kisi',130],['mik',186],['ses',242],['bt',298]].forEach(([a,d])=>simge(g,a,sx-d,28,28,'#dbe8f7',1.7));for(let i=0;i<4;i++)kutu(g,sx-372+i*8,36-i*5.5,5,6+i*5.5,1,'#dbe8f7');if(m)yaz(g,'Ana sayfa',44,32,30,'#fff',FB,'left');
  // klima ve menü çubuğu
  g.fillStyle='#030a1c';g.fillRect(0,604,w,116);cizgi(g,[[0,604],[w,604]],'#2b4f8a',1.5);
  for(const x of[270,w-270]){yaz(g,'−',x-150,652,42,'#fff',FB);yaz(g,'21,5°',x-24,652,37,'#fff',FB);simge(g,'koltuk',x+62,650,38,'#dbe8f7',1.6);yaz(g,'+',x+150,652,42,'#fff',FB);kutu(g,x-180,688,130,5,2,'#2f8fe8');kutu(g,x+50,688,130,5,2,'#e5352c');yaz(g,'AUTO',x,690,20,'#dbe8f7',FBk)}
  ['nota','pusula','pervane','ev','izgara','tel'].forEach((a,i)=>simge(g,a,725+i*94,652,a=='ev'?50:42,a=='ev'?'#fff':'#c2d3e8',a=='ev'?2:1.6));isi(g,1007,690,120,16,'#5fb0ff',.6);kutu(g,695,689,530,3,1.5,'#3d5f94');kutu(g,961,687,92,6,3,'#fff')}

/* ================= DIŞ ARAYÜZ ================= */
export function kadran(ki){const s=hafif?.5:1,audi=ki[0]=='a',B=BILGI[ki],a6=ki=='a6';
  // A6 dokusu 1536x1080: üst 2/3 ana ekran, alt 1/3 klima. A5 1536x720, BMW 1920x720.
  const ow=audi?1536:W,oh=a6?1080:H,os=a6&&!hafif?4/3:s,A=tuval(W,H,s),O=tuval(ow,oh,os);
  const doku=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t},ta=doku(A.c),to=doku(O.c);
  // kapalı ekran: siyah cam, belli belirsiz yansıma
  const cam=t=>{const g=t.g;g.globalAlpha=1;g.fillStyle='#010102';g.fillRect(0,0,t.w,t.h);g.fillStyle=dg(g,0,0,t.w*.6,H,[0,'#ffffff07'],[.5,'#ffffff02'],[.52,'#ffffff00'],[1,'#ffffff00']);g.fillRect(0,0,t.w,H)};
  cam(A);cam(O);let yuz,ev,evSaat='';
  let kon=0,acT=0,motT=0,kapT=99,al0=0,su=hava()+7,bek=0,imzaA='',imzaO='',sayfa='arac',sayfa0='arac',sayT=9,yolda=0;
  const lam=LAMBA.map(()=>0);
  const evCiz=()=>{const t=saat();if(evSaat==t)return;evSaat=t;ev??=tuval(ow,oh,os);const g=ev.g;if(!audi)return bmwOrta(g,ki,os,t);audiUst(g,1536,H,os,ki,t);if(a6){g.save();g.translate(0,H);g.scale(1536/1280,360/660);audiAlt(g,1280,660);g.restore()}};
  function ciz(D){const t=acT,k=kapT,acik=kon>0,calis=D.kontak==2&&motT>1.15&&D.rpm>520,T0=audi?1.55:1.75;
    const al=acik?yum(T0,T0+.75,t):al0*(1-yum(0,.9,k)),logo=acik?yum(.2,.65,t)*(1-yum(T0-.25,T0+.25,t)):al0*yum(.55,1.1,k)*(1-yum(1.9,3,k));
    const sup=SUPURME[ki]&&acik?yum(2.1,2.95,t)*(1-yum(3.05,3.95,t)):0;
    // lambalar topluca yanar, sırayla söner; kalıcılar koşula bağlı
    LAMBA.forEach(([,,son,kal],i)=>{lam[i]=!acik?(k<.4?lam[i]:0):t<1.7?0:kal==2?1:kal==1?(calis?0:1):t<2.6+son?1:0});
    const h=calis?'yol':yolda||t>8.5?'saat':'arac';if(calis)yolda=1;if(acik&&h!=sayfa){sayfa0=sayfa;sayfa=h;sayT=0}
    const dk=floor(acT/60),tukN=calis?.75*D.rpm/760+D.gaz*.6:0,sa=saat();
    const S={ki,B,D,al,sup,rpm:max(0,D.rpm),su,lam,isik:audi||!acik?0:(t-1.1)/1.3,saat:sa,dere:dere(),sure:floor(dk/60)+':'+iki(dk%60),tukN,tuk:vir(tukN),sayfa,sayfa0,gecis:yum(0,.45,sayT),yol:sayfa=='yol',baslik:sayfa=='yol'?'Sürüş bilgileri':sayfa=='saat'?'Saat ve tarih':'Araç durumu'};
    const hareket=(acik&&t<4.6)||(!acik&&k<3.1)||sayT<.5,im=hareket?'h'+t+k+sayT:[round(D.rpm/4),lam.join(''),sa,round(su),D.far,S.tuk,S.sure,sayfa,acik].join();
    if(im!=imzaA){imzaA=im;const g=A.g;if(!yuz){yuz=(audi?audiYuz:bmwYuz)(s,ki);evCiz()}cam(A);g.save();
      const arka=max(al,logo*.7),ac=yum(.2,1.4,acik?t:3-k);if(audi){if(arka>0)isi(g,960,330,900,360,'#2a323a',.2*arka)}else if(logo>0)isi(g,960,360,lerp(300,900,ac),lerp(120,300,ac),'#0f55a8',.42*logo);
      (audi?audiCiz:bmwCiz)(g,S,yuz);audi?halkalar(g,960,350,86,logo,acik?yum(.2,1.1,t):1):bmwLogo(g,960,346,132*(acik?lerp(.9,1,yum(.2,1.2,t)):1),logo);g.restore();ta.needsUpdate=true}
    // orta ekran: logo, sonra ana sayfa; A6 klima ekranı daha erken uyanır
    const oa=acik?yum(2.35,2.95,t):al0*(1-yum(.5,1.5,k)),ol=acik?yum(.5,1,t)*(1-yum(1.95,2.35,t)):0,ok=!a6?0:acik?yum(1.1,1.6,t):oa,io=[oa,ol,ok,oa||ok?sa:''].join();
    if(io!=imzaO){imzaO=io;const g=O.g;cam(O);if(oa>0||ok>0)evCiz();
      const bolge=(y,b,a)=>{if(a<=0)return;g.save();g.beginPath();g.rect(0,y,ow,b);g.clip();g.globalAlpha=a;g.drawImage(ev.c,0,0,ow,oh);g.restore()};bolge(0,H,oa);if(a6)bolge(H,360,ok);
      audi?halkalar(g,ow/2,H/2,78,ol):bmwLogo(g,ow/2,H/2,120,ol);to.needsUpdate=true}}
  return {gosterge:ta,orta:to,tik(dt,D,aktif=true){
    if(D.kontak!=kon){if(!kon){acT=0;yolda=0;sayfa=sayfa0='arac';sayT=9}if(D.kontak==2)motT=0;if(!D.kontak){kapT=0;al0=yum(1.55,2.4,acT)}kon=D.kontak}
    if(kon)acT+=dt;else kapT+=dt;if(kon==2)motT+=dt;sayT+=dt;su+=kon==2?(90-su)*dt/170:(hava()+7-su)*dt/1500;
    if(kon?!aktif:kapT>3.6)return;                       // boş ya da kapalı araba: hiç çizme
    if((bek+=dt)<.0155)return;bek=0;ciz(D)}}}
