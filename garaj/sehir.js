// Gece şehri: katmanlı kuleler, binlerce ince pencere, ufka sıkışan ışıklar, köprü, akan trafik
import * as T from 'three';
const Y=-150,ADA=62;
// nehir: göze göre teğet geçen karanlık şerit; nr: göze uzaklık yönü
const NR=[.80,-.60],nehir=(x,z)=>{const d=x*NR[0]+z*NR[1]+Math.sin((x*NR[1]-z*NR[0])*.0016)*70;return d>930&&d<1270};
const ORTAK=`float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  vec3 pus(vec3 c,float z,float y){float k=1.-exp(-pow(z/1750.,1.35)*mix(1.,.45,smoothstep(0.,260.,y)));return mix(c,mix(vec3(.030,.027,.027),vec3(.017,.022,.032),smoothstep(0.,190.,y)),k);}`;
export function sehir(hafif){const g=new T.Group(),zaman={value:0};let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,V=(...a)=>new T.Vector3(...a);
  // gök: lacivert gri, ufukta şehrin ılık soluğu, alttan aydınlanan ince bulut
  const gok=new T.Mesh(new T.SphereGeometry(2900,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 p;${ORTAK}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(vec3(i,1.)),h(vec3(i+vec2(1,0),1.)),f.x),mix(h(vec3(i+vec2(0,1),1.)),h(vec3(i+1.,1.)),f.x),f.y);}
    void main(){vec3 d=normalize(p);float y=max(d.y,0.);vec3 c=mix(vec3(.0185,.0245,.0355),vec3(.0062,.0092,.0155),smoothstep(0.,.55,y));
      vec2 q=d.xz/(y+.16)*1.3;float b=n(q)*.5+n(q*2.1+3.)*.28+n(q*4.3+7.)*.14+n(q*9.)*.08;c+=vec3(.0075,.0072,.0078)*smoothstep(.42,.85,b)*smoothstep(.02,.2,y);
      c+=vec3(.026,.017,.010)*exp(-y*17.);c+=(h(vec3(gl_FragCoord.xy,3.))-.5)*.0011;gl_FragColor=vec4(c,1.);}`}));gok.renderOrder=-3;gok.onBeforeRender=()=>{zaman.value=performance.now()/1000%3600};g.add(gok);
  // yer: sokak ağının ışıması
  const yer=new T.Mesh(new T.CircleGeometry(2850,64),new T.ShaderMaterial({vertexShader:'varying vec3 w;void main(){w=vec3(position.x,0.,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 w;${ORTAK}
    void main(){vec2 p=w.xz/${ADA}.,f=fwidth(p),u=abs(fract(p+.5)-.5);vec2 e=exp(-u*u*900.);e=mix(e,vec2(.06),smoothstep(.05,.5,f));float nd=dot(w.xz,vec2(${NR[0]},${NR[1]}))+sin(dot(w.xz,vec2(${NR[1]},${-NR[0]}))*.0016)*70.,su=smoothstep(925.,935.,nd)*(1.-smoothstep(1265.,1275.,nd));
      vec3 c=vec3(.0022,.0026,.0035)+vec3(.115,.060,.024)*max(e.x,e.y)*(.45+.55*h(vec3(floor(p*3.),2.)));c=mix(c,vec3(.0050,.0062,.0088),su);
      gl_FragColor=vec4(pus(c,gl_FragCoord.z/gl_FragCoord.w,0.),1.);}`}));yer.rotation.x=-Math.PI/2;yer.position.y=Y;g.add(yer);

  // binalar: kutu katları. [x,taban,z, en,boy,derin, dön, biçim(0 ofis,1 konut,2 cam), taç, incelme, eğik]
  const B=[],ikaz=[];const kat=(x,y,z,a,h,b,o={})=>B.push([x,y,z,a,h,b,o.don||0,o.bicim||0,o.tac||0,o.ince??1,o.egik||0,o.th??r()]);
  const kule=(x,z,a,b,h,tur,o={})=>{const th=r(),don=o.don||0,q={don,th,bicim:o.bicim??(tur==2?2:r()<.55?0:1)};let ust=h;
    if(tur==1){ // kademeli, sivri tepeli
      const K=[[1,.52],[.80,.24],[.62,.14],[.40,.10]];let y=0;K.forEach(([k,p],i)=>{kat(x,y,z,a*k,h*p,b*k,{...q,tac:i>1?(o.tac??.8)*(i-1)*.6:0});y+=h*p});kat(x,h,z,a*.16,h*.09,b*.16,{...q,tac:o.tac??.8,ince:.4});kat(x,h*1.09,z,1.6,h*.13,1.6,{don,ince:.15,tac:.25});ust=h*1.22}
    else if(tur==2){kat(x,0,z,a,h,b,{...q,ince:o.ince??.86,egik:o.egik??0,tac:o.tac||0});if(!o.egik){kat(x,h,z,a*.5,7,b*.5,{don});ust=h+7;if(o.anten){kat(x,h+7,z,2.4,o.anten,2.4,{don,ince:.12,tac:.35});ust+=o.anten}}}
    else if(tur==3){kat(x,0,z,a,h*.86,b,q);kat(x+a*.12,h*.86,z,a*.6,h*.14,b*.8,{...q,tac:o.tac||0});}
    else{kat(x,0,z,a,h,b,{...q,tac:o.tac||0});if(h>40)kat(x+a*.1*(r()-.5),h,z,a*.45,4+r()*4,b*.5,{don})}
    if(ust>150)ikaz.push([x,ust+1,z]);return ust};
  const N=Math.floor(2500/ADA);for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){const x=(i+.5)*ADA,z=(j+.5)*ADA,d=Math.hypot(x,z);if(d<135||d>2500||nehir(x,z)||nehir(x+25,z-25))continue;
    if(d>1300&&r()<.35)continue;
    const m=Math.exp(-(((x-250)/330)**2)-(((z+760)/270)**2)),m2=Math.exp(-(((x-760)/230)**2)-(((z+10)/300)**2)),m3=Math.exp(-(((x+620)/260)**2)-(((z+520)/260)**2)),m4=Math.exp(-(((x-1250)/420)**2)-(((z+1250)/350)**2));
    for(const[ox,oz]of r()<.5?[[-13,-13],[13,14]]:r()<.5?[[-13,13],[14,-13],[13,14]]:[[0,0]]){let q=r();let h=13+r()*r()*48+(m*165+m2*135+m3*95+m4*120)*q*q;if(d<340)h=Math.min(h,52+d*.12);const tek=ox==0,a=(tek?32:17)+r()*(tek?14:8),b=(tek?30:16)+r()*(tek?14:9);
      kule(x+ox,z+oz,a,b,h,h>120?(r()<.3?1:r()<.6?2:3):r()<.3?3:0,{tac:h>150&&r()<.35?.35:0})}}
  // silueti kuran belli başlı kuleler
  kule(178,-640,58,58,262,2,{ince:.60,anten:62,tac:.30,bicim:2});kule(92,-700,50,44,196,1,{tac:1.0,bicim:0});kule(262,-600,38,46,205,3,{bicim:0,tac:.3});kule(330,-790,44,44,240,2,{egik:.35,ince:1,bicim:2});kule(30,-840,40,40,205,2,{ince:.75,anten:30});
  kule(-150,-760,46,40,190,1,{tac:.6});kule(-260,-620,40,40,172,2,{egik:-.3,ince:1});kule(640,-150,54,48,250,1,{tac:.95,bicim:0});kule(700,-20,46,46,268,2,{ince:.7,anten:44,tac:.3});kule(590,60,40,52,196,3,{bicim:1});kule(760,150,48,44,228,2,{egik:.3,ince:1});
  const G=new T.BoxGeometry(1,1,1);G.translate(0,.5,0);const n=B.length,A1=new Float32Array(n*4),A2=new Float32Array(n);
  const I=new T.InstancedMesh(G,new T.ShaderMaterial({vertexShader:`attribute vec4 oz;attribute float eg;varying vec3 w,nn,bo;varying vec4 o;varying float yy;
    void main(){mat4 m=instanceMatrix;bo=vec3(length(m[0].xyz),length(m[1].xyz),length(m[2].xyz));o=oz;nn=normal;vec3 q=position;q.xz*=mix(1.,oz.w,q.y);if(q.y>.5)q.y+=eg*q.x*bo.x/bo.y*1.;w=q*bo;vec4 p=m*vec4(q,1.);yy=p.y-(${Y}.);gl_Position=projectionMatrix*modelViewMatrix*p;}`,
    fragmentShader:`varying vec3 w,nn,bo;varying vec4 o;varying float yy;${ORTAK}
    void main(){float th=o.x*97.,bc=o.y;float x=abs(nn.x)>.5?w.z:w.x;vec3 c=mix(vec3(.0040,.0048,.0066),vec3(.0062,.0088,.0135),step(1.5,bc));
      if(abs(nn.y)<.5){c*=.75+.5*abs(nn.x);
        vec2 b=bc<.5?vec2(1.7,3.8):bc<1.5?vec2(2.9,3.2):vec2(1.5,4.0);vec2 q=vec2(x,w.y+o.x*3.)/b+vec2(200.,0.),f=fwidth(q),i=floor(q),u=fract(q);float yuz=nn.x*3.+nn.z*7.;
        float blok=h(vec3(floor(i.x/(4.+floor(o.x*5.))),i.y,th+yuz)),tek=h(vec3(i,th+yuz)),kt=h(vec3(i.y,th,9.)),yog=.10+.32*fract(o.x*7.31);
        float yan=bc<.5?step(blok,yog)*step(tek,.86)+step(.93,kt)*step(tek,.9)+.5*step(tek,.035):bc<1.5?step(tek,yog*.62):step(blok,yog*.9)*(.55+.45*tek)+.6*step(.955,kt);
        vec4 k=bc<.5?vec4(.14,.80,.24,.74):bc<1.5?vec4(.28,.72,.28,.70):vec4(.05,.95,.14,.84);
        vec2 e=smoothstep(k.xz-f*.6,k.xz+f*.6,u)*(1.-smoothstep(k.yw-f*.6,k.yw+f*.6,u));float ort=(k.y-k.x)*(k.w-k.z);
        float uz=smoothstep(.55,1.5,max(f.x,f.y));float g1=yan*mix(e.x*e.y,ort,smoothstep(.35,.9,max(f.x,f.y)));g1=mix(g1,yog*ort*(.35+1.3*h(vec3(floor(q/4.),th))),uz);
        float par=.22+1.1*pow(h(vec3(i.yx,th+3.)),2.2);par=mix(par,.62,uz);
        float t=h(vec3(floor(i.x/3.),i.y,th+5.));vec3 r1=mix(vec3(1.,.62,.30),vec3(1.,.82,.58),t),r2=mix(vec3(.86,.93,1.),vec3(1.,.86,.66),step(.6,t));
        c+=g1*par*(bc>.5&&bc<1.5?r1:r2)*(bc>1.5?.42:.80);
        // aydınlatılmış tepe: yukarı doğru sönen dikey ışık çizgileri
        if(o.z>0.){float yk=w.y/bo.y,cz=.35+.65*smoothstep(.35,.6,abs(fract(x/2.6)-.5)*2.);c+=o.z*vec3(.95,.93,.88)*cz*pow(smoothstep(bo.y>120.?1.-22./bo.y:0.,1.,yk),bo.y>120.?1.6:.7)*.55;}
        c+=vec3(.060,.032,.013)*exp(-yy/13.);}
      gl_FragColor=vec4(pus(c,gl_FragCoord.z/gl_FragCoord.w,yy),1.);}`}),n);
  const m=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();B.forEach(([x,y,z,a,h,b,d,bc,tc,inc,eg,th],i)=>{I.setMatrixAt(i,m.compose(V(x,Y+y,z),Q.setFromEuler(E.set(0,d,0)),V(a,h,b)));A1.set([th,bc,tc,inc],i*4);A2[i]=eg});
  G.setAttribute('oz',new T.InstancedBufferAttribute(A1,4));G.setAttribute('eg',new T.InstancedBufferAttribute(A2,1));I.frustumCulled=false;g.add(I);

  // ışık noktaları. b: boy, evre, tür (0 sabit, 1 araç, 2 ikaz); yol: araçların gidiş vektörü
  const P=[],C=[],K=[],W=[];const nokta=(p,c,b,e=0,t=0,yol=[0,0,0])=>{P.push(...p);C.push(...c);K.push(b,e,t);W.push(...yol)};
  const sari=[1,.56,.22],beyaz=[.92,.94,1],ilik=[1,.80,.55],kir=[1,.10,.05];
  // uzak halı: açıya göre dağıtılır ki ufka doğru sıkışsın; 2700 m'den ötesi aynı doğrultuda yakına çekilir
  for(let i=0,n=hafif?14000:42000;i<n;i++){const a=r()*Math.PI*2,q=(.42+6.2*Math.pow(r(),1.75))*Math.PI/180,d=-Y/Math.tan(q);const x=Math.cos(a)*d,z=Math.sin(a)*d;if(nehir(x,z))continue;const k=Math.min(1,2650/Math.hypot(d,Y)),u=r(),l=(.18+1.15*Math.pow(r(),3.2))*(.55+.45*Math.min(1,q*30));const c=u<.55?sari:u<.80?ilik:u<.97?beyaz:kir;nokta([x*k,(Y+4+r()*14*Math.min(1,900/d))*k,z*k],c.map(v=>v*l),.85+r()*r()*1.0,r()*6.3)}
  // yakın sokak lambaları: adaların kenarına dizili
  for(let i=-24;i<=24;i++)for(let k=-1500;k<1500;k+=31){for(const e of[0,1]){const x=e?i*ADA+5:k,z=e?k:i*ADA+5,d=Math.hypot(x,z);if(d<60||d>1500||nehir(x,z)||hafif&&d>800)continue;nokta([x,Y+8,z],(i%5?sari:beyaz).map(v=>v*.62),1.5)}}
  for(let i=0,n=hafif?500:1700;i<n;i++){const e=r()<.5,sr=(Math.floor(r()*30)-15)*ADA,yn=r()<.5?1:-1,uz=1700;nokta([e?sr+yn*3:-yn*uz/2,Y+1.5,e?-yn*uz/2:sr+yn*3],((yn>0)==(sr%4==0)?kir:beyaz).map(v=>v*.75),1.25,r(),1,[e?0:yn*uz,e?yn*uz:0,.006+r()*.006])}
  for(const p of ikaz)nokta([p[0],Y+p[1],p[2]],[1.7,.10,.05],4.2,r()*6.3,2);
  // asma köprü
  {const a=V(560,Y,-640),b=V(1080,Y,-1000).sub(a),L=b.length(),dn=-Math.atan2(b.z,b.x),at=(t,y)=>{const p=a.clone().addScaledVector(b,t);return [p.x,Y+y,p.z]},ka=[.26,.74],kablo=t=>t<ka[0]?42+72*(t/ka[0])**1.6:t>ka[1]?42+72*((1-t)/(1-ka[1]))**1.6:48+66*((t-.5)/.24)**2;
    const st=(t,y,en,h,dr,o)=>{const p=at(t,0);B2.push([p[0],y,p[2],en,h,dr,dn,o])},B2=[];st(.5,34,L,4,16,0);for(const t of ka)st(t,0,9,118,20,.5);
    const mt=new T.InstancedMesh(new T.BoxGeometry(1,1,1).translate(0,.5,0),new T.ShaderMaterial({vertexShader:'varying vec3 w;varying float y;void main(){w=position;vec4 p=instanceMatrix*vec4(position,1.);y=p.y+150.;gl_Position=projectionMatrix*modelViewMatrix*p;}',fragmentShader:`varying vec3 w;varying float y;${ORTAK}void main(){vec3 c=vec3(.007,.008,.010)+vec3(.20,.15,.10)*exp(-abs(y-44.)/26.)*step(38.5,y);gl_FragColor=vec4(pus(c,gl_FragCoord.z/gl_FragCoord.w,y),1.);}`}),B2.length);B2.forEach(([x,y,z,p,h,q,d],i)=>mt.setMatrixAt(i,m.compose(V(x,Y+y,z),Q.setFromEuler(E.set(0,d,0)),V(p,h,q))));mt.frustumCulled=false;g.add(mt);
    for(let i=0;i<=90;i++){const t=i/90;nokta(at(t,kablo(t)),[.80,.86,1].map(v=>v*.62),1.35);if(i%2)nokta(at(t,43),sari.map(v=>v*1.05),1.7)}for(const t of ka)nokta(at(t,121),[1.7,.1,.05],4,t*5,2)}
  // yüksekten geçen uçak
  nokta([-2300,420,-1500],[1.2,1.2,1.3],2.6,0,3,[4600,60,.0045]);
  const q=new T.BufferGeometry(),f=(a,n)=>new T.Float32BufferAttribute(a,n);q.setAttribute('position',f(P,3));q.setAttribute('color',f(C,3));q.setAttribute('b',f(K,3));q.setAttribute('yol',f(W,3));
  const pt=new T.Points(q,new T.ShaderMaterial({uniforms:{t:zaman},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform float t;attribute vec3 color,b,yol;varying vec3 c;varying float hl;
    void main(){vec3 p=position;c=color;float u=0.;hl=0.;if(b.z>.5&&b.z<1.5){u=fract(b.y+t*yol.z);p.xz+=yol.xy*u;c*=smoothstep(0.,.03,u)*(1.-smoothstep(.97,1.,u));}
      else if(b.z>2.5){u=fract(t*yol.z);p.x+=yol.x*u;p.y+=yol.y*u;c*=.35+1.6*pow(max(0.,sin(t*4.2)),24.);}
      else if(b.z>1.5){float n=.5+.5*sin(t*1.55+b.y);c*=n*n*(3.-2.*n);hl=1.;}
      else c*=1.-.22*step(.01,b.y)*(.5+.5*sin(t*(1.1+b.y*.5)+b.y*40.));
      vec4 v=modelViewMatrix*vec4(p,1.);float d=length(v.xyz);c*=mix(1.,exp(-d/2600.),.55);gl_PointSize=b.x*${(Math.min(devicePixelRatio,hafif?1.5:2)*1.25).toFixed(2)}*(b.z<.5?1.+90./max(d,90.):1.);gl_Position=projectionMatrix*v;}`,
    fragmentShader:'varying vec3 c;varying float hl;void main(){float d=length(gl_PointCoord-.5)*2.;float a=hl>.5?exp(-d*d*5.):1.-smoothstep(.55,1.,d);gl_FragColor=vec4(c*a,1.);}'}));pt.frustumCulled=false;g.add(pt);
  return g}
