// Bütün sesler WebAudio ile üretilir; dosya yok. Hepsi çok hafif.
// Kurgu: döngüler önceden (dikişsiz) üretilir, tik() yalnız kazanç/süzgeç/hız ayarlar. Tek vuruşlar her seferinde yeniden, biraz farklı üretilir.
// sesKur(ctx): ölçüm için dışarıdan (Offline) bağlam verilebilir.
const {PI,sin,exp,min,max,abs,random,round}=Math,TAU=2*PI,db=d=>10**(d/20),lerp=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},ara=(a,b)=>a+random()*(b-a),KAT=3.9;
const tohum=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---------- Örnek üretimi ---------- */
// ikinci derece süzgeç; dongu ise önce tampon bir tur ısıtılır, böylece son örnek ilk örneğe kusursuz bağlanır
function suz(x,tur,f,q,sr,dongu){const w=TAU*f/sr,c=Math.cos(w),a=sin(w)/2/q,n=x.length,b1=tur=='lp'?1-c:tur=='hp'?-1-c:0,b0=tur=='bp'?a:abs(b1)/2,b2=tur=='bp'?-a:b0,k=1/(1+a);
  let x1=0,x2=0,y1=0,y2=0;for(let i=dongu?-min(n,sr*2|0):0;i<n;i++){const v=x[i<0?i+n:i],y=(b0*v+b1*x1+b2*x2+2*c*y1-(1-a)*y2)*k;x2=x1;x1=v;y2=y1;y1=y;if(i>=0)x[i]=y}return x}
const gurultu=(n,r=random)=>Float32Array.from({length:n},()=>r()*2-1);
const rmsle=(x,h=.1)=>{let s=0,o=0;for(const v of x)o+=v;o/=x.length;for(const v of x)s+=(v-o)**2;s=h/Math.sqrt(s/x.length||1);for(let i=0;i<x.length;i++)x[i]=(x[i]-o)*s;return x};
const tepele=x=>{let m=1e-9;for(const v of x)m=max(m,abs(v));for(let i=0;i<x.length;i++)x[i]/=m;return x};

// uzun, dikişsiz hava sesi (stereo, düşük örnekleme): z=[[tür,frekans,Q]...], dalga=yavaş kabarma miktarı
const HAVA={garaj:[13,.12,[['hp',55,.7],['lp',190,.5],['lp',620,.6]]],kabin:[11,.08,[['hp',60,.7],['lp',150,.5],['lp',330,.6]]],sehir:[19,.28,[['hp',70,.7],['lp',210,.5],['lp',480,.6]]]};
const bellek={};
const havaKanal=(ad,kn)=>bellek[ad+kn]??=(()=>{const sr=8000,[s,dalga,z]=HAVA[ad],n=s*sr,r=tohum(ad.length*97+ad.charCodeAt(0)+kn),x=gurultu(n,r),f=[1,2,3,5].map(k=>[k*TAU/n,r()*TAU]);
  for(const[t,h,q]of z)suz(x,t,h,q,sr,true);for(let i=0;i<n;i++){let e=0;for(const[w,p]of f)e+=sin(w*i+p);x[i]*=1+dalga*e/2.2}return rmsle(x)})();

// Motor: 4 silindir, 4 zaman: devirde 2 ateşleme (rpm/30 Hz). Kanal 0 = gaz darbesi (gövde), kanal 1 = doku (yanma hışırtısı, supap, enjektör).
// Rezonanslar burada değil, çizgede sabit frekansta: devir değişince ses "hızlanmış kayıt" gibi incelmez.
const AILE={b48:{to:11,cyl:[1,.93,1.05,.96],in:.04,son:.2,enj:3100,tik:.5},ea888:{to:29,cyl:[1,.97,.92,1.04],in:.06,son:.25,enj:2600,tik:.38}};
function motorDongu(aile,devir,tur,sr){const A=AILE[aile],r=tohum(A.to+devir),n=round(tur*120/devir*sr),ad=n/tur/4,oy=devir>2000?2:1,g=new Float32Array(n),d=new Float32Array(n),w=gurultu(n,r);let kayma=0;
  for(let i=0;i<tur*4;i++){kayma=.6*kayma+(r()-.5)*.02*oy;const a=A.cyl[i%4]*(1+(r()-.5)*.13*oy),t0=(i+kayma)*ad,son=A.son*(1+(r()-.5)*.12),i0=Math.ceil(t0);
    for(let j=0;j<ad*1.9;j++){const q=(i0+j-t0)/ad,k=(i0+j+n)%n;g[k]+=a*((1-exp(-q/A.in))*exp(-q/son)-.22*exp(-(((q-.72)/.13)**2)));d[k]+=w[k]*a*(1-exp(-q/.03))*exp(-q/.2)}
    const te=round(t0+ad*(.38+(r()-.5)*.02)),ta=A.tik*(.6+r()*.6);for(let j=0;j<sr*.006;j++)d[(te+j+n)%n]+=ta*exp(-j/sr/.0012)*sin(TAU*A.enj*(1+(i%4)*.05)*j/sr)}
  for(let i=0;i<n;i++)d[i]+=w[(i*7+13)%n]*.1;
  suz(g,'hp',20,.7,sr,true);suz(d,'hp',90,.7,sr,true);suz(d,'lp',3800,.6,sr,true);return{kanal:[rmsle(g),rmsle(d)],ref:tur*120*sr/n}}

const KATMAN=[[800,48,24000],[2600,96,32000]],motorVeri=(aile,i)=>bellek[aile+i]??=motorDongu(aile,...KATMAN[i]); // rölanti ve yüksek devir katmanı

// sönen kipler: [frekans, sönüm sn, genlik, gecikme]
function kipler(sr,s,z,f){const n=round(s*sr),x=new Float32Array(n);for(const[h,t,a,g=0]of z){let fz=0;for(let i=round(g*sr);i<n;i++){const u=i/sr-g;fz+=TAU*h*(1+.14*exp(-u/.018))/sr;x[i]+=a*(1-exp(-u/.0025))*exp(-u/t)*sin(fz)}}f?.(x,n);return x}
// süzülmüş gürültü patlaması
function patla(x,sr,a,g,yuk,son,tur,f,q=.7){const n=x.length,w=gurultu(n);suz(w,tur,f,q,sr);rmsle(w,1);for(let i=round(g*sr);i<n;i++){const u=i/sr-g;x[i]+=a*w[i]*(1-exp(-u/yuk))*exp(-u/son)}}
// son 15 ms yumuşak bitiş
const bitir=(x,sr)=>{const m=round(.015*sr),n=x.length;for(let i=0;i<m;i++)x[n-1-i]*=i/m;return tepele(x)};

const KAPI={audi:{z:[[57,.085,1],[88,.07,.8],[134,.045,.6],[205,.032,.42],[298,.02,.16]],kilit:.05,kf:1500,ara:.02},bmw:{z:[[66,.075,1],[104,.06,.8],[158,.045,.62],[246,.03,.42],[345,.018,.16]],kilit:.075,kf:1850,ara:.026}};
function kapanis(m,ic,sr){const K=KAPI[m],v=ara(.97,1.03),x=kipler(sr,.6,K.z.map(([f,t,a])=>[f*v,t,a]));patla(x,sr,.34,0,.003,.03,'lp',420);patla(x,sr,.07,.01,.02,.07,'bp',240);
  for(const g of[0,K.ara])patla(x,sr,K.kilit,g+.004,.0006,.005,'bp',K.kf*ara(.94,1.06),1.6);
  if(ic){const b=kipler(sr,.6,[[44,.1,.5]]);for(let i=0;i<x.length;i++)x[i]+=b[i];suz(x,'lp',420,.6,sr)}return bitir(x,sr)}
function acilis(m,ic,sr){const K=KAPI[m],x=kipler(sr,.4,[[150,.022,.45,.07],[92,.04,.5,.075],[260,.014,.2,.07]]);patla(x,sr,.16,.0,.001,.008,'bp',900,1.2);patla(x,sr,.2,.068,.0008,.007,'bp',K.kf*.8,1.3);patla(x,sr,.1,.09,.03,.07,'lp',420);if(ic)suz(x,'lp',700,.6,sr);return bitir(x,sr)}
// yumuşak karşılama: kısık, yuvarlak iki ton (markanın melodisi değil, yalnız havası)
function gong(m,sr){const N=m=='audi'?[[392,0,.9],[523.3,.17,1.1]]:[[349.2,0,.8],[440,.13,.9],[587.3,.27,1.2]],n=round(2.4*sr),x=new Float32Array(n);
  for(const[f,g,s]of N)for(let i=round(g*sr);i<n;i++){const u=i/sr-g,e=1-exp(-u/.016);x[i]+=e*(exp(-u/(s*.42))*sin(TAU*f*u)+.22*exp(-u/(s*.2))*sin(TAU*f*2.003*u)+.06*exp(-u/.07)*sin(TAU*f*3.01*u)+.3*exp(-u/(s*.3))*sin(TAU*f*.5*u))}return bitir(x,sr)}
// marş: dişli iniltisi sıkıştırmayla birlikte dalgalanır (cars.js'teki 230±40 devir eğrisiyle aynı)
function mars(m,ic,sr){const n=round(.84*sr),x=kipler(sr,.84,[[120,.03,.7],[210,.02,.4]]),w=suz(gurultu(n),'bp',520,.6,sr),k=m=='audi'?1.62:1.8;rmsle(w,1);let f=0;
  for(let i=0;i<n;i++){const t=i/sr,s=sin(t*38),h=(230+40*s)*(1-exp(-t/.05));f+=TAU*h*k/sr;const e=(1-exp(-t/.035))*(1-smooth(.7,.83,t))*(.72-.28*s);x[i]+=e*(.34*sin(f)+.2*sin(2*f+.6)+.1*sin(3*f+1.1)+.04*sin(5*f)+.2*w[i])}
  suz(x,'lp',ic?460:1700,.6,sr);return bitir(x,sr)}
function pompa(sr){const n=round(2.3*sr),x=new Float32Array(n),w=suz(gurultu(n),'bp',300,.7,sr);rmsle(w,1);let f=0;for(let i=0;i<n;i++){const t=i/sr;f+=TAU*(118+14*(1-exp(-t/.18))-9*smooth(1.7,2.3,t))/sr;x[i]=(1-exp(-t/.09))*(1-smooth(1.5,2.25,t))*(sin(f)+.4*sin(2*f+1)+.16*sin(3*f)+.3*w[i])}return bitir(x,sr)}
const role=sr=>{const x=kipler(sr,.09,[[ara(640,760),.006,.5],[ara(260,310),.012,.6]]);patla(x,sr,.14,0,.0004,.003,'bp',1900,1);return bitir(x,sr)};
const salter=sr=>{const x=kipler(sr,.14,[[ara(410,450),.009,.6],[180,.016,.6],[ara(400,440),.008,.3,.028]]);patla(x,sr,.2,0,.0004,.004,'bp',1500,.9);patla(x,sr,.09,.028,.0004,.004,'bp',1700,.9);return bitir(x,sr)};
const oturma=sr=>{const x=new Float32Array(round(.8*sr));patla(x,sr,.5,0,.09,.14,'bp',ara(300,380),.5);patla(x,sr,.3,.22,.06,.12,'bp',ara(480,600),.6);for(const[f,t]of[[95,.05]])for(let i=0;i<x.length;i++)x[i]+=.5*exp(-i/sr/t)*(1-exp(-i/sr/.01))*sin(TAU*f*i/sr);return bitir(x,sr)};
const soguma=(ic,sr)=>{const f=ara(1300,2300),x=kipler(sr,.12,[[f,ara(.005,.012),.5],[f*1.47,.005,.2],[f*.41,.012,.5]]);if(ic)suz(x,'lp',700,.6,sr);return bitir(x,sr)};
const titreme=sr=>bitir(kipler(sr,.5,[[31,.09,.6],[47,.08,1],[84,.05,.5],[52,.07,.45,.13]]),sr);
function ayak(yer,sr){const v=ara(.9,1.12),g=ara(.075,.11),x=yer=='ev'?kipler(sr,.32,[[72*v,.035,1],[118*v,.022,.5],[70*v,.03,.35,g]]):yer=='merdiven'?kipler(sr,.4,[[104*v,.05,1],[187*v,.035,.6],[318*v,.02,.25],[176*v,.03,.3,g]]):kipler(sr,.32,[[96*v,.022,1],[165*v,.014,.5],[110*v,.018,.35,g]]);
  if(yer=='ev'){patla(x,sr,.13,0,.008,.03,'lp',420);patla(x,sr,.05,g,.02,.05,'bp',600)}
  else{patla(x,sr,.12*ara(.7,1.2),.001,.0015,.012,'bp',ara(700,1000),.8);patla(x,sr,.055*ara(.6,1.3),g,.012,.035,'bp',ara(1000,1500),.6)}return bitir(x,sr)}

const ARAC={a6:{aile:'ea888',m:'audi',f1:84,f2:168,ic:-1},a5:{aile:'ea888',m:'audi',f1:92,f2:186,ic:0},bmw4:{aile:'b48',m:'bmw',f1:98,f2:204,ic:-1},bmw5:{aile:'b48',m:'bmw',f1:86,f2:176,ic:-2}};

/* ---------- Çizge ---------- */
export function sesKur(dis){
  let c=null,acik=true,ana,A,mot={},ref={},once={},oturan=null,kap=0,kapOlay=null,kapT=-9,kat=0,marsG=null,sonra=[];const tamp={};
  // düğüm yardımcıları
  const kaz=(v,h)=>{const g=c.createGain();g.gain.value=v;h&&g.connect(h);return g},fil=(t,f,q,h,g=0)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.gain.value=g;h&&b.connect(h);return b};
  const tampon=(kn,sr)=>{const b=c.createBuffer(kn.length,kn[0].length,sr);kn.forEach((x,i)=>b.copyToChannel(x,i));return b};
  const dongu=(b,h)=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;s.connect(h);s.start();return s};
  // yalnız değişince otomasyon yazan ayar
  const ayar=p=>{let h=NaN;return(v,tc=.05)=>{if(abs(v-h)<=abs(v)*.002+1e-7)return;h=v;p.setTargetAtTime(v,c.currentTime,tc)}};
  // tek vuruş: d = tepe dBFS
  function cal(x,d,yer,g=0,pan=0,yanki=0){const s=c.createBufferSource(),k=kaz(db(d));s.buffer=tampon([x],c.sampleRate);s.connect(k);let u=k;if(pan&&c.createStereoPanner){u=c.createStereoPanner();u.pan.value=pan;k.connect(u)}u.connect(yer);if(yanki)k.connect(kaz(yanki,A.yanki));s.start(c.currentTime+g);s.onended=()=>{u.disconnect();k.disconnect()};return k}
  const motorT=aile=>tamp[aile]??=KATMAN.map((k,i)=>{const m=motorVeri(aile,i);return{b:tampon(m.kanal,k[2]),ref:m.ref}});

  function kur(){if(c)return;c=dis||new(window.AudioContext||window.webkitAudioContext)({latencyHint:'balanced'});
    ana=kaz(acik?1:0,c.destination);A={};
    A.dg=kaz(1,ana);A.dunya=fil('lowpass',16000,.6,A.dg);A.dunyaG=ayar(A.dg.gain);A.dunyaF=ayar(A.dunya.frequency); // dış dünya: kapı/kat kapatınca boğulur
    A.kabin=kaz(1,ana);A.ev=kaz(1,ana);
    const sr=c.sampleRate,yn=round(sr*.95),ir=[0,1].map(()=>{const x=gurultu(yn);for(let i=0;i<yn;i++)x[i]*=exp(-i/sr/.17)*(1-exp(-i/sr/.006));return suz(suz(x,'lp',1500,.6,sr),'hp',90,.7,sr)});
    A.yanki=c.createConvolver();A.yanki.buffer=tampon(ir,sr);A.yanki.connect(A.dunya);
    for(const[ad,h]of[['garaj',A.dunya],['kabin',A.kabin],['sehir',A.ev]]){const g=kaz(0,h);A[ad+'T']=ayar(g.gain);A[ad+'B']=tampon([1,2].map(n=>havaKanal(ad,n)),8000);dongu(A[ad+'B'],g)}
    const vg=kaz(0,A.kabin);A.vantilG=ayar(vg.gain);dongu(A.garajB,fil('bandpass',360,.5,vg)); // kontak açıkken klima nefesi
    const tr=new Float32Array(12000);for(let i=0;i<12000;i++){const w=TAU*i/12000;tr[i]=.7*sin(100*w)+.5*sin(200*w+.7)+.16*sin(300*w)+.1*sin(400*w+2)}const tg=kaz(0,A.dunya);A.trafo=ayar(tg.gain);dongu(tampon([rmsle(tr)],12000),tg);
    if(!dis){document.addEventListener('visibilitychange',()=>seviye(.8))}}
  function seviye(s){if(!c)return;const g=ana.gain,t=c.currentTime,v=acik?(!dis&&document.hidden?.3:1):0;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(v,t+s)}
  function uyan(){kur();if(acik&&!dis&&c.state!='running')c.resume().catch(()=>{})}
  if(dis)kur();else{ // döngüler ilk dokunuştan önce, küçük parçalar halinde hazırlanır: dokunuşta takılma olmaz
    const is=[...['garaj','kabin','sehir'].flatMap(a=>[1,2].map(n=>()=>havaKanal(a,n))),...['ea888','b48'].flatMap(a=>[0,1].map(i=>()=>motorVeri(a,i)))],sira=()=>{is.shift()?.();if(is.length)setTimeout(sira,90)};setTimeout(sira,1200);
    for(const t of['pointerup','touchend','click'])addEventListener(t,uyan,{passive:true})} // telefonda ses izni parmak kalkınca gelir

  function motorKur(k){const V=ARAC[k]||ARAC.a6,T=motorT(V.aile),bol=c.createChannelSplitter(2),top=kaz(1,bol);top.channelCount=2;top.channelCountMode='explicit';
    const kat=T.map(({b,ref})=>{const g=kaz(0,top),s=dongu(b,g);return{s,ref,g:ayar(g.gain),r:ayar(s.playbackRate)}});
    const cik=kaz(1),ic=kaz(0,A.kabin),ds=kaz(0,A.dunya),yk=kaz(.25,A.yanki);cik.connect(ic);cik.connect(ds);ds.connect(yk);
    // gövde: egzoz/kabin rezonansları; doku ayrı süzgeçten
    const gg=kaz(0,cik),lp=fil('lowpass',300,.6,gg),p2=fil('peaking',V.f2,1.3,lp,5),p1=fil('peaking',V.f1,1.1,p2,7),hp=fil('highpass',50,.8,p1);bol.connect(hp,0);
    const dg=kaz(0,cik),dl=fil('lowpass',400,.5,dg),dh=fil('highpass',130,.7,dl);bol.connect(dh,1);
    return{V,kat,sure:0,ort:0,gov:ayar(gg.gain),dok:ayar(dg.gain),lp:ayar(lp.frequency),dl:ayar(dl.frequency),ic:ayar(ic.gain),ds:ayar(ds.gain),bitir(){for(const x of kat)x.s.stop(c.currentTime+.4);kat[0].s.onended=()=>{for(const n of[ic,ds,yk])n.disconnect()}}}}
  function motorTik(k,D,dt){let m=mot[k];const don=D.kontak==2||D.rpm>25;if(!m){if(!don)return;m=mot[k]=motorKur(k)}
    let s=D.rpm-m.ort;m.ort+=s*(1-exp(-dt*(abs(s)>110?12:1.4)));s=D.rpm-m.ort;const r=max(m.ort+s*lerp(.2,1,smooth(45,110,abs(s))),40),iceri=oturan==k?kap:0,G=D.gaz||0,yan=D.kontak==2&&D.t>.74,dv=max(0,(r-760)/3300),x=smooth(1100,2300,r);
    if(yan)m.sure+=dt;
    m.kat.forEach((q,i)=>{q.r(r/q.ref,.018);q.g(Math.sqrt(i?x:1-x),.05)});
    // ilk ateşlemede kısa kabarma, soğukken biraz dolgun, sonra oturur; ateşleme kesilince yalnız sıkıştırma nefesi kalır
    const can=yan?1+.3*exp(-(D.t-.74)/.35)+.25*exp(-D.t/6)+G*.3-dv*.42:.6*min(1,r/600);
    m.gov(can*db(lerp(-13,-15.5+m.V.ic,iceri)),yan&&D.t<1?.03:yan?.07:.12);
    m.dok((yan?1+G*.8+dv*lerp(1.6,5,iceri):.55*min(1,r/600))*db(lerp(-32,-35+m.V.ic,iceri)),.07);
    m.lp(lerp(620+G*500+dv*900,205+G*160+dv*380,iceri),.08);m.dl(lerp(1900+dv*900,420+dv*500,iceri),.08);
    m.ic(iceri,.04);m.ds(1-iceri,.04);
    if(!don){cal(titreme(c.sampleRate),iceri>.5?-38:-41,iceri>.5?A.kabin:A.dunya);if(m.sure>4)sonra.push({k,t:0,isi:min(1,m.sure/30)});m.bitir();delete mot[k]}}

  return{uyan,
    ac(v){acik=!!v;if(!c)return;if(acik)uyan();seviye(acik?.35:.18);if(!acik&&!dis)setTimeout(()=>{if(!acik)c.suspend()},320)},
    adim(yer){if(!c||!acik)return;cal(ayak(yer,c.sampleRate),(yer=='ev'?-36:yer=='merdiven'?-32:-31)+ara(-2,1.5),yer=='garaj'?A.dunya:A.ev,0,ara(-.12,.12),yer=='garaj'?.5:yer=='merdiven'?.35:0)},
    kapi(k){if(!c||!acik)return;const t=c.currentTime,sr=c.sampleRate,m=(ARAC[k]||ARAC.a6).m,gir=!oturan;if(t-kapT<.35)return;kapT=t;kapOlay=[t+(gir?.84:.1),gir?1:0];
      if(gir){cal(acilis(m,0,sr),-33,A.dunya,.02,-.2,.35);cal(oturma(sr),-43,A.kabin,.45);cal(kapanis(m,1,sr),-22,A.kabin,.85,-.25)}
      else{cal(acilis(m,1,sr),-34,A.kabin,.02,-.25);cal(kapanis(m,0,sr),-22,A.dunya,1,-.15,.5)}},
    dugme(){if(c&&acik)cal(salter(c.sampleRate),-29,A.dunya,0,.1,.4)},
    kontak(k,n){const e=once[k]||0;once[k]=n;if(!c||!acik)return;const sr=c.sampleRate,m=(ARAC[k]||ARAC.a6).m,K=A.kabin;
      cal(role(sr),-43,K,0,-.2);if(n)cal(role(sr),-47,K,.09,.15);
      if(n&&!e)cal(pompa(sr),-46,K,.12);
      if(n==1&&!e)cal(gong(m,sr),-35,K,.22);
      if(n==2){marsG=cal(mars(m,1,sr),-28,K,.02)}else if(marsG){marsG.gain.setTargetAtTime(0,c.currentTime,.03);marsG=null}},
    tik(dt,o){const D=o.D;if(D&&o.oturan)ref[o.oturan]=D;oturan=o.oturan||null;kat=o.kat||0;if(!c)return;
      if(kapOlay&&c.currentTime>kapOlay[0]+.6)kapOlay=null;const hedef=kapOlay?(c.currentTime>=kapOlay[0]?kapOlay[1]:1-kapOlay[1]):oturan?1:0;kap+=(hedef-kap)*(1-exp(-dt*16));if(abs(hedef-kap)<.001)kap=hedef;
      if(!acik)return;
      const u=smooth(1.6,KAT,kat),L=o.lamba??1;
      A.dunyaG(lerp(1,.3,kap)*lerp(1,.1,u));A.dunyaF(16000*(420/16000)**max(kap,u*1.15));
      A.garajT(db(-30),.6);A.kabinT(db(-33)*kap,.25);A.sehirT(db(-30)*u,.5);A.trafo(db(-41)*L*L,.05);A.vantilG(D&&D.kontak?db(-31)*kap:0,.7);
      for(const k in ref)motorTik(k,ref[k],dt);
      // soğuyan metal: seyrek, gittikçe azalan tıklar
      for(const s of sonra){s.t+=dt;if(mot[s.k])s.t=999;if(s.t>1.5&&random()<dt*.75*s.isi*exp(-s.t/32)){const i=oturan==s.k&&kap>.5;cal(soguma(i,c.sampleRate),(i?-50:-46)+ara(-6,1),i?A.kabin:A.dunya,0,ara(-.2,.2),i?0:.4)}}
      sonra=sonra.filter(s=>s.t<110)}}}
