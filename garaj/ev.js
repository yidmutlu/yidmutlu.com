// Üst kat: karanlık, çift katlı salon. F: zemin yüksekliği, M: asma kat.
// Işık önceden hesaplanmıştır (ev-isik.bin): kehribar ve şehir ışığı ayrı saklanır, sahnede gerçek ışık yoktur.
// Eşya yeri ya da köşe sayısı değişirse yeniden pişir: ev-pisir.js'in başında yazıyor.
import * as T from 'three';
import {sehir} from './sehir.js?v=2';
import {yansima} from './yansima.js?v=2';
export const F=3.9,M=F+2.85,X0=-8.25,X1=8.25,Z0=-8.25,Z1=6.25,TV=F+5.8,XA=-1.0;
const PI=Math.PI,V=(...a)=>new T.Vector3(...a),kis=(x,a,b)=>Math.min(b,Math.max(a,x));

/* ---------- Yürünebilen yüzeyler ---------- */
const m1=z=>(5.6-z)/6.6*F,m2=x=>F+Math.min(1,(x+6.2)/4.3)*2.85;
const engel=[[6.45,7.9,-4.9,1.5],[2.3,7.9,-4.9,-3.72],[.7,5.3,1.5,2.65],[2.35,4.45,-1.8,-.4],[1.15,4.65,-7.65,-5.75],[-5.85,-2.5,-6.9,-5.3],[-2.9,-2.1,-8.2,-7.3],[-8.2,-7.7,-3.6,-1.2],[-.95,-.15,-7.95,-7.1],[6.85,7.55,-5.7,-5],[1.5,4.6,5.7,6.2],[6.25,7.5,3.3,4.55],[5.8,6.2,4.65,5.05],[7.05,7.9,1.95,3.1],[-7.75,-7.05,-7.65,-6.95]];
const engelM=[[-5.45,-3.0,-8.1,-5.95],[-2.9,-2.1,-8.2,-7.3],[-8.2,-7.85,-8.2,-5.1],[-7.35,-6.3,-7.75,-6.7]];
export function zemin(x,z,ay){let g=-1;const k=y=>{if(y<=ay+.5&&y>g)g=y};
  if(x>X0+.3&&x<-6.72&&z>-1&&z<5.6){const y=m1(z);if(!(z>3&&ay>F-1)){if(ay<y-.5)return null;k(y)}}
  if(x>X0+.35&&x<X1-.35&&z>-5.8&&z<5.8)k(0);
  if(x>X0+.3&&x<X1-.35&&z>Z0+.4&&z<Z1-.35&&!(x<-6.72&&z>-1&&z<3))k(F);
  if(x>-6.2&&x<XA&&z>-4.9&&z<-3.9){const y=m2(x);if(ay<y-.5&&y-ay<2.1)return null;k(y)}
  if(x>X0+.3&&x<XA-.25&&z>Z0+.4&&z<=-4.9)k(M);
  if(g<0||ay-g>.6)return null;
  // korkuluklar: merdiven boşluğu, ikinci merdivenin iki yanı, asma katın kenarı
  if(ay>.7&&x>-6.93&&x<-6.45&&z>-.62&&z<3.3)return null;
  if(g>F-.3&&z>3&&z<3.3&&x<-6.45)return null;
  if(x>-5.95&&x<XA&&Math.abs(m2(x)-g)<1.1&&(Math.abs(z+3.87)<.2||x<-2.05&&Math.abs(z+4.92)<.2))return null;
  if(g>M-.05&&(x>XA-.28||x<-2.05&&z>-5.12&&z<=-4.9))return null;
  const L=Math.abs(g-F)<.05?engel:Math.abs(g-M)<.05?engelM:[];for(const[a,b,c,d]of L)if(x>a-.2&&x<b+.2&&z>c-.2&&z<d+.2)return null;
  return g}

/* ---------- Geometri ---------- */
// dil: kenar yayı r, aralığı en çok s olan ızgara; ybox: yuvarlatılmış kutu
const dil=(L,r=0,s=.3,n=r?1:0)=>{const h=L/2-r,o=[],k=Math.max(1,Math.ceil(2*h/s-.01));for(let i=n;i>0;i--)o.push(-h-r*Math.tan(i/n*PI/4));for(let i=0;i<=k;i++)o.push(-h+2*h*i/k);for(let i=1;i<=n;i++)o.push(h+r*Math.tan(i/n*PI/4));return o};
function geoYap(p,n,ix,uv){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));if(n)g.setAttribute('normal',new T.Float32BufferAttribute(n,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);return g}
function ybox(X,Y,Z,r=0,fn){const E=[X,Y,Z],e=E.map(a=>a[a.length-1]-r),p=[],n=[],ix=[],eks=[];
  for(let a=0;a<3;a++)for(const s of[-1,1]){const b=(a+1)%3,c=(a+2)%3,B=E[b],C=E[c],t=p.length/3,w=B.length;
    for(const v of C)for(const u of B){const q=[];q[a]=s*(e[a]+r);q[b]=u;q[c]=v;eks.push(a);if(!r){p.push(...q);n.push(...[0,1,2].map(k=>k==a?s:0));continue}const i=q.map((x,k)=>kis(x,-e[k],e[k])),d=q.map((x,k)=>x-i[k]),l=Math.hypot(...d);p.push(...i.map((x,k)=>x+d[k]/l*r));n.push(...d.map(x=>x/l))}
    for(let j=0;j<C.length-1;j++)for(let i=0;i<w-1;i++){const o=t+j*w+i;s>0?ix.push(o,o+1,o+w+1,o,o+w+1,o+w):ix.push(o,o+w+1,o+1,o,o+w,o+w+1)}}
  const g=geoYap(p,n,ix);if(fn)egil(g,fn);g.eks=eks;return g}
// köşeleri fn ile yerinden oynatıp dikişsiz normal hesaplar
function egil(g,fn){const P=g.attributes.position,N=g.attributes.normal,p=V(),n=V();if(fn)for(let i=0;i<P.count;i++){p.fromBufferAttribute(P,i);n.fromBufferAttribute(N,i);fn(p,n);P.setXYZ(i,p.x,p.y,p.z)}
  const m=new Map(),k=new Int32Array(P.count),A=[];for(let i=0;i<P.count;i++){const s=Math.round(P.getX(i)*2e3)+'_'+Math.round(P.getY(i)*2e3)+'_'+Math.round(P.getZ(i)*2e3);let j=m.get(s);if(j===undefined){j=A.length;m.set(s,j);A.push(V())}k[i]=j}
  const I=g.index.array,a=V(),b=V(),c=V();for(let i=0;i<I.length;i+=3){a.fromBufferAttribute(P,I[i]);b.fromBufferAttribute(P,I[i+1]).sub(a);c.fromBufferAttribute(P,I[i+2]).sub(a);b.cross(c);for(let j=0;j<3;j++)A[k[I[i+j]]].add(b)}
  const o=new Float32Array(P.count*3);for(let i=0;i<P.count;i++)a.copy(A[k[i]]).normalize().toArray(o,i*3);g.setAttribute('normal',new T.BufferAttribute(o,3));return g}
// ölçüsü metre olan doku koordinatı; uz: damarın uzandığı eksen, eks: kutuda yüzün ekseni
function uvKur(g,uz=-1,eks){const P=g.attributes.position.array,N=g.attributes.normal.array,o=new Float32Array(P.length/3*2);for(let i=0,j=0;i<P.length;i+=3,j+=2){const x=Math.abs(N[i]),y=Math.abs(N[i+1]),z=Math.abs(N[i+2]),e=eks?eks[j/2]:x>y&&x>z?0:y>=z?1:2;let a=e==0?2:0,b=e==1?2:1;if(a==uz)[a,b]=[b,a];o[j]=P[i+a];o[j+1]=P[i+b]}g.setAttribute('uv',new T.BufferAttribute(o,2))}

/* ---------- Dokular: ekran kartında bir kez çizilir. r renk karışımı, g pürüz, ba normal ---------- */
const DOKU=`varying vec2 u;uniform int tip;uniform float px,guc;
  float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float n(vec2 p,vec2 e){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(mod(i,e)),h1(mod(i+vec2(1,0),e)),f.x),mix(h1(mod(i+vec2(0,1),e)),h1(mod(i+1.,e)),f.x),f.y);}
  float fb(vec2 p,vec2 e){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p,e);p*=2.;e*=2.;a*=.5;}return s/.97;}
  float vo(vec2 p,float e){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),c=mod(i+g,e);vec2 d=g+vec2(h1(c),h1(c+71.))-f;float l=dot(d,d);if(l<a){b=a;a=l;}else b=min(b,l);}return sqrt(b)-sqrt(a);}
  vec3 k(vec2 p){ // renk, yükseklik, pürüz
    if(tip==0){float v=smoothstep(0.,.35,vo(p*90.,90.)),b=fb(p*6.,vec2(6.));return vec3(b*.75+.25*v,v*.6+b*1.6+.25*n(p*200.,vec2(200.)),.42+.22*b-.06*v);} // deri
    if(tip==1){vec2 q=p*64.;float c=mod(floor(q.x)+floor(q.y),2.);vec2 f=fract(q)-.5;float a=c>.5?cos(f.x*3.14)*(.75+.25*cos(f.y*6.28)):cos(f.y*3.14)*(.75+.25*cos(f.x*6.28));float b=fb(p*5.,vec2(5.));return vec3(b*.6+.4*a*h1(floor(q)),a,.92);} // dokuma
    if(tip==2){float d=fb(p*vec2(5.,1.),vec2(5.,1.)),g=n(vec2(p.x*150.+d*22.,p.y*4.),vec2(150.,4.)),l=n(vec2(p.x*24.+d*9.,p.y),vec2(24.,1.));float t=smoothstep(.15,.85,l*.65+g*.35);return vec3(t,g*.35+l*.3,.40+.22*g);} // ceviz
    if(tip==3){float b=fb(p*4.,vec2(4.)),c=fb(p*17.,vec2(17.));return vec3(b*.6+c*.4,b*1.2+c*.5,.86);} // sıva
    if(tip==4){vec2 q=p*2.,i=mod(floor(q),2.),f=abs(fract(q)-.5);float d=smoothstep(.4992,.4972,max(f.x,f.y)),b=fb(p*5.,vec2(5.)),c=fb(p*23.,vec2(23.));return vec3((b*.65+c*.25+.14*h1(i))*mix(.15,1.,d),d*.5+c*.05,.3);} // büyük taş döşeme
    if(tip==5){float a=fb(p*5.,vec2(5.)),w=fb(p*vec2(9.,34.),vec2(9.,34.)),y=n(p*430.,vec2(430.)),y2=fb(p*70.,vec2(70.)); // eskitilmiş halı
      vec2 q=abs(p-.5);float ke=max(q.x,q.y),bo=step(.445,ke)*step(ke,.452)+step(.395,ke)*step(ke,.401);vec2 m=abs(fract(p*7.)-.5);float mo=smoothstep(.035,0.,abs(m.x+m.y-.42))+smoothstep(.03,0.,abs(length(m)-.2));mo*=step(ke,.39);
      float s=smoothstep(.30,.72,w*.6+a*.4),c=clamp(s*.85-(mo*.30+bo*.5)*smoothstep(.75,.25,a)+.05,0.,1.);return vec3(clamp(c*(.55+.5*y2)+(y-.5)*.30,0.,1.),y*1.3+y2*2.+c*.8,.97);}
    if(tip==6){float a=fb(p*3.,vec2(3.)),d=abs(fb(p*2.,vec2(2.))-.5);return vec3(smoothstep(.035,0.,d)*.55*a+fb(p*30.,vec2(30.))*.12,0.,.12+.08*a);} // damarlı siyah taş
    float a=fb(p*vec2(3.,2.),vec2(3.,2.)),b=fb(p*vec2(2.,46.)+a*3.,vec2(2.,46.)),c=smoothstep(.40,.46,p.y+a*.35-.12)*.45+smoothstep(.62,.66,p.y-a*.25+.16)*.4;return vec3(clamp(c+b*.3-.05,0.,1.),b*2.5,.6);} // tablo
  void main(){vec3 a=k(u);float b=k(u+vec2(px,0.)).y,c=k(u+vec2(0.,px)).y;vec2 d=vec2(a.y-b,a.y-c)*guc;gl_FragColor=vec4(a.x,a.z,d/sqrt(1.+dot(d,d))*.5+.5);}`;
function dokular(ren,hafif){const sc=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),m=new T.ShaderMaterial({uniforms:{tip:{value:0},px:{value:0},guc:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:DOKU,blending:T.NoBlending,depthTest:false}),q=new T.Mesh(new T.PlaneGeometry(2,2),m);
  q.frustumCulled=false;sc.add(q);const eski=ren.getRenderTarget(),R=[[512,1.1],[512,.8],[1024,1.2],[512,1.2],[1024,2],[hafif?1024:2048,.8],[512,1],[512,.8]].map(([n,g],i)=>{const t=new T.WebGLRenderTarget(n,n,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,anisotropy:8,depthBuffer:false});m.uniforms.tip.value=i;m.uniforms.px.value=1/n;m.uniforms.guc.value=g;ren.setRenderTarget(t);ren.render(sc,cam);return t.texture});ren.setRenderTarget(eski);m.dispose();return R}

/* ---------- Malzemeler: doku, metre/karo, koyu, açık, normal gücü, parlaklık, kadife, metal ---------- */
const MAL={deri:[0,.42,0x211f1e,0x3d3936,.9,1,.55,0],kumas:[1,.30,0x4a4038,0x74675b,.9,.3,.9,0],perde:[1,.36,0x3a2a1f,0x5c4432,.6,.2,.5,0],ahsap:[2,1.3,0x1a0f09,0x452a18,.7,.9,0,0],duvar:[3,2.4,0x1c1815,0x2c2620,.8,.35,0,0],tavan:[3,3,0x131110,0x1c1917,.4,.15,0,0],
  zemin:[4,2.4,0x160f0b,0x3a2c21,.6,0,0,0],hali:[5,1,0x1b140f,0x5e4d40,1,0,.35,0],tas:[6,1.5,0x0a0a0b,0x6c645c,0,1.2,0,0],siyah:[3,.6,0x0a0a0b,0x111112,.25,1.1,0,.35],tablo:[7,1,0x15110e,0x9a8467,1,.4,0,0],yaprak:[0,.3,0x16210f,0x2f3f1f,.4,1,.2,0],seramik:[6,2,0x2a2624,0x3a3532,0,1.4,0,0]};
// sicak, soguk: pişmiş iki ışığın rengi ve gücü (yeniden pişirmeden değişir)
const ISIK={sicak:{value:new T.Color(5.5,2.75,1.0)},soguk:{value:new T.Color(3.7,4.7,6.0)},lm:{value:null},env:{value:null},parla:{value:0}},f2=x=>x.toFixed(2);
const KEHRIBAR=new T.Color(2.7,1.22,.40),MERDIVEN=/^m(ahsap|duvar|siyah)$/;
const VS='attribute vec2 isik,lu;attribute vec3 rk;varying vec3 w,nn,vr;varying vec2 u,vi,vl;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;nn=normal;u=uv;vi=isik;vl=lu;vr=rk;gl_Position=projectionMatrix*viewMatrix*p;}';
const ENV=`#define ENVMAP_TYPE_CUBE_UV
  #define CUBEUV_MAX_MIP 8.0
  #define CUBEUV_TEXEL_WIDTH .00130208333
  #define CUBEUV_TEXEL_HEIGHT .0009765625
  #include <common>
  #include <cube_uv_reflection_fragment>
  uniform sampler2D env;uniform float parla;const vec3 ORTA=vec3(1.,${f2(F+1.8)},-1.5);
`;
const FS=ENV+`uniform sampler2D doku,lm;uniform vec3 k0,k1,sicak,soguk;uniform float nk,spk,kad,met;varying vec3 w,nn,vr;varying vec2 u,vi,vl;
  void main(){vec3 N=normalize(nn),E=normalize(cameraPosition-w);
    #ifdef CIFT
    if(dot(N,E)<0.)N=-N;
    #endif
    vec4 d=texture2D(doku,u);vec3 dx=dFdx(w),dy=dFdy(w);vec2 ux=dFdx(u),uy=dFdy(u);vec3 a=cross(dy,N)*ux.x+cross(N,dx)*uy.x,b=cross(dy,N)*ux.y+cross(N,dx)*uy.y;float mm=1./sqrt(max(max(dot(a,a),dot(b,b)),1e-20));vec2 t=(d.ba*2.-1.)*nk;vec3 n=normalize(N+(a*t.x+b*t.y)*mm);
    vec2 I=max(vl.x<0.?vi:texture2D(lm,vl).rg,0.);
    // baskın ışık yönleri: tavan şeridi ve pencereler; kabartma bunlara göre açılır, koyulur
    float ds=max(${f2(X1)}-w.x,.4),da=max(w.z+${f2(-Z0)},.4);vec3 Ls=normalize(vec3(1./ds,.55*(1./ds+1./da),-1./da)),Lc=normalize(vec3(1./ds,.12,-1./da)),dn=n-N;
    I*=clamp(1.+vec2(dot(dn,Ls),dot(dn,Lc))*1.9,.15,2.4);
    vec3 renk=mix(k0,k1,d.r)*vr,E0=I.x*sicak+I.y*soguk;float nv=clamp(dot(n,E),0.,1.),pr=clamp(d.g,.05,1.);
    vec3 c=renk*(1.-met)*E0+kad*E0*mix(renk,vec3(.10),.45)*pow(1.-nv,2.6);
    if(spk>0.){vec3 r=reflect(-E,n),q=(mix(vec3(${f2(X0)},${f2(F)},${f2(Z0)}),vec3(${f2(X1)},${f2(TV)},${f2(Z1)}),step(0.,r))-w)/(r+(step(0.,r)*2.-1.)*1e-4),y=w+r*max(0.,min(q.x,min(q.y,q.z)))-ORTA; // oda kutusuna oturan yansıma
      vec3 s=textureCubeUV(env,normalize(mix(normalize(y),r,pr*pr)),pr).rgb;vec4 z=pr*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float g=min(z.x*z.x,exp2(-9.28*nv))*z.x+z.y;vec2 ab=vec2(-1.04,1.04)*g+z.zw;
      c+=parla*spk*s*(mix(vec3(.04),renk*4.,met)*ab.x+ab.y)*smoothstep(0.,.25,dot(E0,vec3(.333)));}
    c+=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)*.0009;gl_FragColor=vec4(max(c,0.),1.);}`;

export function ev({ren,hafif}){const g=new T.Group(),ust=new T.Group(),alt=new T.Group();g.add(ust,alt);
  let s_=11;const rs=()=>(s_=(s_*16807)%2147483647)/2147483647;
  const L={},pano=[],seritler=[],nok=[],D=dokular(ren,hafif);// L: malzeme -> parçalar
  const koy=(geo,mat,m4,rk=0xffffff,uz)=>{const q=geo.clone();if(!q.attributes.uv)uvKur(q,uz,geo.eks);if(m4)q.applyMatrix4(m4);q.rk=new T.Color(rk);(L[mat]??=[]).push(q);return q};
  const yer=(x,y,z,ry=0,rx=0,rz=0,s=1)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(s,s,s));
  const uzun=(a,b,c)=>a>=b&&a>=c?0:b>=c?1:2;
  const kutu=(w,h,d,x,y,z,m,r=.004,rk)=>{r=Math.min(r,w/2.01,h/2.01,d/2.01);return koy(ybox(dil(w,r),dil(h,r),dil(d,r),r),m,yer(x,y,z),rk,uzun(w,h,d))};
  const ara=(x0,x1,y0,y1,z0,z1,m,r,rk)=>kutu(x1-x0,y1-y0,z1-z0,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,m,r,rk);
  const cubuk=(a,b,k,kk,m)=>{const A=V(...a),B=V(...b),d=A.distanceTo(B),q=new T.Matrix4().lookAt(B,A,V(0,1,0)).setPosition(A.add(B).multiplyScalar(.5));koy(ybox(dil(k,.003),dil(kk,.003),dil(d,.003),.003),m,q,undefined,2)};
  const sil=(r0,r1,h,x,y,z,m,n=20,rk)=>koy(new T.CylinderGeometry(r0,r1,h,n,1),m,yer(x,y,z),rk);
  const torna=(P,x,y,z,m,rk,n=28)=>koy(new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n),m,yer(x,y,z),rk);
  // ışıklı şerit: görünen çubuk + pişirmede kullanılan çizgi kaynak (kay kadar açıkta)
  const serit=(a,b,k=.018,guc=1,kay=[0,0,0])=>{cubuk(a,b,k,k,'led');seritler.push([a.map((v,i)=>v+kay[i]),b.map((v,i)=>v+kay[i]),guc])};
  // ışık haritalı düz yüzey: e sabit eksen, [a0,a1] ve [b0,b1] öteki iki eksendeki aralık, s nokta aralığı
  const duzlem=(mat,e,yon,k,a0,a1,b0,b1,s,geo,kare)=>{const[ua,va]=[[2,1],[0,2],[0,1]][e],w=Math.round((a1-a0)/s)+1,h=Math.round((b1-b0)/s)+1;
    if(!geo){const p=[],n=[];for(const[a,b]of[[a0,b0],[a1,b0],[a1,b1],[a0,b1]]){const q=[];q[e]=k;q[ua]=a;q[va]=b;p.push(...q);n.push(...[0,1,2].map(i=>i==e?yon:0))}geo=geoYap(p,n,(e==2)==(yon>0)?[0,1,2,0,2,3]:[0,2,1,0,3,2])}
    if(kare){const P=geo.attributes.position,o=[];for(let i=0;i<P.count;i++)o.push((P.getComponent(i,ua)-a0)/(a1-a0),(P.getComponent(i,va)-b0)/(b1-b0));geo.setAttribute('uv',new T.Float32BufferAttribute(o,2))}
    const q=koy(geo,mat);q.pano=pano.length;pano.push({e,yon,k,ua,va,a0,a1,b0,b1,w,h})};

  /* kabuk */
  const V2=p=>new T.Vector2(...p),dos=new T.Shape([[X0,-Z1],[X1,-Z1],[X1,-Z0],[X0,-Z0]].map(V2));dos.holes.push(new T.Path([[X0+.05,-3],[-6.7,-3],[-6.7,1],[X0+.05,1]].map(V2)));
  const dg=new T.ShapeGeometry(dos),zg=dg.clone().rotateX(-PI/2).translate(0,F,0);zg.deleteAttribute('uv');duzlem('zemin',1,1,F,X0,X1,Z0,Z1,.05,zg);
  ara(-6.7,-6.6,F-.4,F-.002,-1,3,'mduvar');ara(X0,-6.6,F-.4,F-.002,3,3.1,'mduvar');ara(X0,-6.6,F-.4,F-.002,-1.1,-1,'mduvar');ara(X0,X1,F-.38,F-.02,Z0,-6.2,'duvar');ara(X0-.1,X0,0,F,Z0,Z1,'mduvar');
  duzlem('tavan',1,-1,TV,X0,X1,Z0,Z1,.07);duzlem('duvar',0,1,X0,Z0,Z1,F,TV,.07);duzlem('duvar',2,-1,Z1,X0,X1,F,TV,.08);
  // pencere kasaları: ince dikmeler, tek ara kuşak
  for(let i=1;i<11;i++)ara(X0+i*1.5-.022,X0+i*1.5+.022,F,TV,Z0-.07,Z0+.06,'siyah');for(let i=1;i<10;i++)ara(X1-.06,X1+.07,F,TV,Z0+i*1.45-.022,Z0+i*1.45+.022,'siyah');
  ara(X1-.09,X1+.07,F,TV,Z0-.07,Z0+.09,'siyah');ara(X0,X1,M-.22,M+.04,Z0-.06,Z0+.12,'siyah');ara(X1-.12,X1+.06,M-.22,M+.04,Z0,Z1,'siyah');
  ara(X0,X1,F,F+.06,Z0-.06,Z0+.08,'siyah');ara(X1-.08,X1+.06,F,F+.06,Z0,Z1,'siyah');ara(X0,X1,TV-.07,TV+.04,Z0-.06,Z0+.07,'siyah');ara(X1-.07,X1+.06,TV-.07,TV+.04,Z0,Z1,'siyah');
  serit([X0+.1,TV-.035,Z0+.13],[X1-.13,TV-.035,Z0+.13],.022,1,[0,-.03,.03]);serit([X1-.13,TV-.035,Z0+.13],[X1-.13,TV-.035,Z1-.05],.022,1,[-.03,-.03,0]);
  ara(-2.9,-2.1,F,TV,-8.1,-7.3,'ahsap',.01);

  /* garajdan gelen merdiven */
  const B1=22;for(let i=0;i<B1;i++){const y=(i+1)*F/B1,z=5.6-i*.3;ara(X0+.03,-6.75,y-.06,y,z-.33,z,'mahsap',.006);ara(X0+.03,-6.75,Math.max(0,y-.45),y-.06,z-.33,z-.30,'mduvar');serit([X0+.08,y-.068,z-.02],[-6.8,y-.068,z-.02],.013,.17,[0,-.012,.03])}
  {const yan=(P,d,x,m)=>{const w=new T.ExtrudeGeometry(new T.Shape(P.map(V2)),{depth:d,bevelEnabled:false});w.deleteAttribute('uv');koy(w,m,new T.Matrix4().makeRotationY(PI/2).setPosition(x,0,0))};
   yan([[-5.6,0],[1,F-.05],[1,F-.45],[-4.9,0]],.05,-6.76,'msiyah');yan([[-5.6,0],[1,F-.45],[1,0]],.03,-6.77,'mduvar');ara(X0,-6.75,0,F-.4,-1.05,-1,'mduvar')}

  /* cam korkuluk */
  const kc=[],kork=(a,b,y0,y1)=>{kc.push([a[0],y0+.03,a[1],b[0],y1+.03,b[1],b[0],y1+1,b[1],a[0],y0+1,a[1]]);cubuk([a[0],y0+1.01,a[1]],[b[0],y1+1.01,b[1]],.045,.022,'siyah');cubuk([a[0],y0+.02,a[1]],[b[0],y1+.02,b[1]],.03,.05,'siyah')};
  kork([-6.65,-.62],[-6.65,3.05],F,F);kork([X0,3.07],[-6.65,3.07],F,F);

  /* asma kat ve merdiveni */
  ara(X0,XA,M-.25,M-.004,Z0+.13,-4.9,'ahsap');ara(-1.9,XA,M-.25,M-.004,-4.9,-3.85,'ahsap');
  duzlem('ahsap',1,1,M,X0,XA,Z0+.13,-4.9,.06);duzlem('ahsap',1,1,M,-1.9,XA,-4.9,-3.85,.06);duzlem('duvar',1,-1,M-.254,X0,XA,Z0+.13,-4.9,.06);
  serit([X0+.05,M-.262,-4.94],[XA-.04,M-.262,-4.94],.016,.55,[0,-.02,-.03]);
  for(let i=0;i<15;i++){const y=F+(i+1)*2.85/15,x=-6.2+i*.287;ara(x,x+.31,y-.055,y,-4.86,-3.9,'ahsap',.006);serit([x+.02,y-.063,-4.82],[x+.02,y-.063,-3.94],.013,.17,[-.03,-.012,0])}
  for(const z of[-4.89,-3.87])cubuk([-6.25,F,z],[-1.7,M-.14,z],.04,.22,'siyah');
  kork([-6.2,-3.87],[-1.9,-3.87],F+.1,M);kork([-1.9,-3.87],[XA,-3.87],M,M);kork([XA-.02,-3.87],[XA-.02,Z0+.16],M,M);kork([X0,-4.92],[-2.05,-4.92],M,M);

  /* perdeler: üstte sık, aşağı doğru açılan pileler */
  const perde=(x,z,en,ry,to)=>{const nx=130,ny=16,H=TV-F-.09,p=[],ix=[],uv=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,a=u*en,q=a*31+1.3*Math.sin(a*5+to)+.35*Math.sin(v*4+a*7),k=.045+.05*v+.018*Math.sin(a*9+to*3);p.push((u-.5)*en*(1+.05*v*v),H*(1-v),k*Math.sin(q)+.022*Math.sin(q*2.1+v*2)*v+.02*v*Math.sin(a*3+to));uv.push(a*1.6,v*H);if(i<nx&&j<ny){const o=j*(nx+1)+i;ix.push(o,o+nx+1,o+1,o+1,o+nx+1,o+nx+2)}}
    const q=geoYap(p,null,ix,uv);q.computeVertexNormals();koy(q,'perde',yer(x,F+.012,z,ry))};
  perde(7.05,-7.86,1.75,0,1);perde(7.86,5.1,1.7,-PI/2,2.4);perde(-7.45,-7.86,1.2,0,4);

  /* koltuk takımı */
  // kapitone minder: düğüm hatlarında sıklaşan ızgara, karelerde kabarıklık
  const kapi=(w,h,d,c=.25)=>{const iz=l=>{const n=Math.max(2,Math.round(l/c)),k=l/n,o=[];for(let i=0;i<n;i++)for(const t of[0,.012,.035,.08,k/2,k-.08,k-.035,k-.012])if((i||t>.03)&&(i<n-1||t<k-.03))o.push(-l/2+i*k+t);return [[-l/2,-l/2+.012,...o,l/2-.012,l/2],k]},r=.045,[X,kx]=iz(w),[Z,kz]=iz(d);
    return ybox(X,dil(h,r,.08,2),Z,r,(p,n)=>{const ux=(p.x+w/2)/kx,uz=(p.z+d/2)/kz,fx=Math.abs(ux-Math.round(ux))*kx,fz=Math.abs(uz-Math.round(uz))*kz,ic=(a,l)=>l/2-Math.abs(a)>.06?1:0,gx=Math.exp(-((fx/.017)**2))*ic(p.x,w),gz=Math.exp(-((fz/.017)**2))*ic(p.z,d);
      const kb=(1-Math.pow(1-2*fx/kx,4))*(1-Math.pow(1-2*fz/kz,4)),y=kis((p.y+h/2)/h,0,1),yn=Math.sin(y*PI)*.012;p.y+=y*y*(.030*kb-.017*Math.max(gx,gz)-.014*gx*gz+.018*(1-(2*p.x/w)**2)*(1-(2*p.z/d)**2));p.x+=n.x*yn;p.z+=n.z*yn})};
  // dolgun sırt minderi: hafif kırışık
  const dolgun=(w,h,d,to)=>ybox(dil(w,.07,.06,3),dil(h,.07,.05,3),dil(d,.07,.09,3),.07,(p,n)=>{const u=2*p.x/w,v=2*p.y/h,b=(1-u*u)*(1-v*v);p.z+=n.z*(.05*b+.006*Math.sin(p.x*21+to+4*v)*Math.sin(p.y*13+to*2)+.005*Math.sin(p.x*9-p.y*24+to));p.y-=.02*(1-u*u)*Math.max(0,v)+.004*Math.sin(p.x*14+to);p.x*=1+.02*(1-v*v)});
  const yastik=(w,h,to)=>{const n=18,p=[],ix=[],uv=[];for(const s of[1,-1])for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=Math.sin((i/n-.5)*PI),v=Math.sin((j/n-.5)*PI),b=Math.pow(Math.max(0,(1-u*u)*(1-v*v)),.42),t=i%n==0||j%n==0?0:b*(.085+.008*Math.sin(u*5+to)+.007*Math.sin(v*7+u*3+to))-.012*Math.exp(-((u*.7+v*.3)**2)*9)*b;p.push(w/2*u*(1-.09*(1-v*v)),h/2*v*(1-.09*(1-u*u)),s*t);uv.push(u*w/2,v*h/2)}
    const k=(n+1)**2;for(let q=0;q<2;q++)for(let j=0;j<n;j++)for(let i=0;i<n;i++){const o=q*k+j*(n+1)+i;q?ix.push(o,o+n+2,o+1,o,o+n+1,o+n+2):ix.push(o,o+1,o+n+2,o,o+n+2,o+n+1)}return egil(geoYap(p,p.map(()=>0),ix,uv))};
  const YS=[yastik(.52,.50,1),yastik(.50,.48,2.6),yastik(.62,.38,4.1)],depo={},bir=(k,f)=>depo[k]??=f();
  // yerelde boy x, sırt -z; yon: sırtın baktığı yer; kol: [sol,sağ]; n0: minder sayısı; y0: kat
  const koltuk=(x0,x1,z0,z1,yon,kol=[1,1],n0=0,y0=F)=>{const yn=yon=='+x',B=yn?z1-z0:x1-x0,E=yn?x1-x0:z1-z0,m=yer((x0+x1)/2,y0,(z0+z1)/2,{'-z':0,'+z':PI,'+x':-PI/2}[yon]),k=(geo,x,y,z,rx=0,mt='deri')=>koy(geo,mt,m.clone().multiply(yer(x,y,z,0,rx)));
    const a=.2,sol=kol[0]*a,sag=kol[1]*a,ic=B-sol-sag,n=n0||Math.round(ic/1.05),w=ic/n,ad=(w*1000|0)+'_'+(E*1000|0);
    k(ybox(dil(B-.16,.004),dil(.10,.004),dil(E-.16,.004),.004),0,.05,0,0,'siyah');k(ybox(dil(B,.03,.15,2),dil(.18,.03,.1,2),dil(E,.03,.15,2),.03),0,.185,0);
    for(let i=0;i<n;i++){const x=-B/2+sol+w*(i+.5);k(bir('k'+ad,()=>kapi(w-.012,.17,E-.17)),x,.355,.075);k(bir('d'+ad+i%2,()=>dolgun(w-.03,.44,.20,i*2.2+1)),x,.655,-E/2+.255,-.17)}
    k(ybox(dil(ic+.02,.05,.15,3),dil(.60,.05,.12,3),dil(.15,.05,.2,3),.05),(sol-sag)/2,.40,-E/2+.078);
    for(const s of[-1,1])if(kol[s>0?1:0])k(ybox(dil(a,.055,.2,3),dil(.50,.055,.1,3),dil(E,.055,.12,3),.055),s*(B/2-a/2),.35,0)};
  koltuk(6.45,7.7,-3.70,1.5,'+x',[0,1]);koltuk(2.3,7.7,-4.9,-3.72,'-z',[1,0]);koltuk(.7,5.3,1.5,2.65,'+z');koltuk(6.25,7.45,3.35,4.5,'+x',[1,1],1);
  const yt=(i,x,y,z,ry,rx,rz,rk)=>koy(YS[i],'kumas',yer(x,F+y,z,ry,rx,rz),rk);
  yt(0,2.86,.70,-4.40,.25,-.32,.10,0xfff0d8);yt(1,3.30,.69,-4.36,-.12,-.36,-.06,0x4a4440);yt(1,5.35,.70,-4.40,.15,-.34,.08,0x8a7a6c);yt(2,5.9,.64,-4.32,-.1,-.42,0,0xd8b48c);yt(0,7.18,.70,-2.6,-1.35,-.34,.12,0x6a5f58);yt(1,7.15,.69,-.35,-1.75,-.33,-.1,0xe8d5bc);yt(0,7.18,.70,.75,-1.5,-.36,.05,0x40393a);
  yt(0,1.35,.70,2.12,PI-.3,-.32,.1,0xd8c4aa);yt(1,1.85,.69,2.08,PI+.15,-.36,-.08,0x5a4a40);yt(0,4.55,.70,2.12,PI+.22,-.32,.1,0x4c4644);yt(2,6.92,.66,3.95,-PI/2,-.36,0,0xc79a6a);
  // sırttan sarkan örtü
  {const nx=36,yol=[[-.50,.48],[-.38,.485],[-.27,.52],[-.235,.62],[-.215,.74],[-.18,.87],[-.11,.905],[-.03,.88],[.02,.76],[.08,.73],[.135,.715],[.15,.64],[.155,.50],[.16,.36],[.165,.24]],p=[],ix=[],uv=[];yol.forEach(([z,y],j)=>{for(let i=0;i<=nx;i++){const u=i/nx-.5,d=Math.abs(.012*Math.sin(u*38+j*.35)+.008*Math.sin(u*17+j)),on=j>2&&j<6,ar=j>10;p.push(u*.78+.02*Math.sin(j*.9),y+(on||ar?0:d+.018),z+(on?-d-.012:ar?d+.012:0));uv.push(u*.78,j*.11);if(i<nx&&j<yol.length-1){const o=j*(nx+1)+i;ix.push(o,o+nx+1,o+1,o+1,o+nx+1,o+nx+2)}}});const q=geoYap(p,null,ix,uv);q.computeVertexNormals();koy(q,'perde',yer(3.55,F,2.52),0xffe2c0)}

  /* halı ve sehpa */
  ara(.5,6.6,F+.001,F+.02,-3.95,1.75,'hali',.008);duzlem('hali',1,1,F+.0215,.505,6.595,-3.945,1.745,.045,null,true);
  const yk=(w,h,d,x,y,z,m,r=.006,rk,ry=0)=>koy(ybox(dil(w,r,.12,2),dil(h,r,.12,2),dil(d,r,.12,2),r),m,yer(x,F+y,z,ry),rk,uzun(w,h,d));
  yk(1.15,.05,1.3,2.95,.40,-1.1,'tas');yk(.84,.05,1.3,3.99,.31,-1.1,'ahsap');yk(1.9,.025,1.2,3.4,.10,-1.1,'siyah');for(const[x,h]of[[2.44,.355],[3.48,.355],[3.62,.265],[4.35,.265]])for(const z of[-1.68,-.52])kutu(.03,h,.03,x,F+.02+h/2,z,'siyah');
  yk(.32,.028,.24,2.72,.439,-.85,'kumas',.003,0xb03a24,.2);yk(.29,.024,.22,2.73,.465,-.86,'kumas',.003,0xffffff,.05);yk(.24,.02,.17,2.70,.487,-.85,'kumas',.003,0x3a4450,-.25);yk(.34,.03,.25,4.05,.35,-1.35,'kumas',.003,0xe0d6c8,.35);yk(.44,.018,.30,3.12,.434,-1.38,'ahsap',.006,0xffffff,.1);
  torna([[0,0],[.045,0],[.075,.06],[.08,.12],[.055,.2],[.03,.25],[.034,.28],[.028,.28]],3.02,F+.443,-1.42,'seramik');
  for(let i=0;i<9;i++){const a=i*2.4,e=.12+rs()*.16,h=.30+rs()*.30,P=[V(0,0,0),V(Math.cos(a)*e*.3,h*.5,Math.sin(a)*e*.3),V(Math.cos(a)*e,h,Math.sin(a)*e)];koy(new T.TubeGeometry(new T.CatmullRomCurve3(P),6,.0022,4),'ahsap',yer(3.02,F+.70,-1.42));for(let j=0;j<5;j++){const t=P[1].clone().lerp(P[2],j/4);koy(new T.IcosahedronGeometry(.011,0),'kumas',yer(3.02+t.x+rs()*.02,F+.70+t.y+rs()*.02,-1.42+t.z+rs()*.02),0xd9c2a0)}}
  const mum=(x,y,z,h=.07)=>{sil(.036,.034,h+.02,x,F+y+h/2+.01,z,'seramik',20,0x8a7a6a);koy(new T.SphereGeometry(.008,8,6).scale(1,2,1),'alev',yer(x,F+y+h+.045,z));nok.push([[x,F+y+h+.06,z],.05,0])};mum(3.25,.443,-1.30);mum(3.33,.443,-1.42,.045);
  torna([[0,0],[.036,0],[.04,.01],[.042,.085],[.038,.085],[.035,.012],[0,.01]],2.62,F+.427,-1.45,'seramik');

  /* yemek masası, iskemleler, sarkıtlar */
  yk(3.1,.055,1.02,2.9,.735,-6.7,'ahsap',.012);for(const x of[1.75,4.05]){yk(.07,.68,.62,x,.37,-6.7,'siyah');yk(.10,.03,.86,x,.016,-6.7,'siyah')}yk(2.3,.05,.05,2.9,.30,-6.7,'siyah',.01);
  const ot=ybox(dil(.46,.03,.06,3),dil(.07,.03,.05,3),dil(.45,.03,.06,3),.03,(p,n)=>{if(n.y>0)p.y+=.014*Math.max(0,1-(p.x/.23)**2)*Math.max(0,1-(p.z/.23)**2)}),sr=ybox(dil(.50,.02,.045,3),dil(.42,.02,.05,3),dil(.045,.02,.05,2),.02,p=>{const v=p.y/.42+.5;p.z+=1.5*p.x*p.x*(1.25-.4*v)-.10*v;p.y-=.35*p.x*p.x;p.x*=.97});
  const isk=(x,z,ry)=>{const m=yer(x,F,z,ry),k=(q,t,...a)=>koy(q,t,m.clone().multiply(yer(...a)));k(ot,'deri',0,.455,0);k(sr,'deri',0,.70,-.225);for(const a of[-1,1])for(const c of[-1,1])k(new T.CylinderGeometry(.013,.008,.44,8,1),'siyah',a*.20,.215,c*.19,0,-c*.07,a*.07)};
  for(let i=0;i<4;i++){const x=1.72+i*.79;isk(x,-6.0+(i==2?.10:0),PI+(i==2?.35:.03*(i-1)));isk(x,-7.4,.04*(i-1.5))}
  for(let i=0;i<3;i++){const x=2.0+i*.9,y=F+1.98;kutu(.006,TV-y-.17,.006,x,(TV+y+.17)/2,-6.7,'siyah',0);torna([[.09,.02],[.108,0],[.115,0],[.10,.02],[.045,.10],[.03,.16],[0,.17]],x,y,-6.7,'siyah');koy(new T.CircleGeometry(.07,20),'led',yer(x,y+.028,-6.7,0,PI/2));nok.push([[x,y-.005,-6.7],.30,3])}
  torna([[0,0],[.07,0],[.17,.055],[.185,.075],[.175,.075],[.07,.015],[0,.012]],2.9,F+.763,-6.7,'seramik');for(let i=0;i<5;i++)koy(new T.SphereGeometry(.038,14,10),'kumas',yer(2.9+Math.cos(i*1.3)*.07,F+.825+(i==4?.03:0),-6.7+Math.sin(i*1.3)*.07),[0xb8a040,0xa86a20,0x90a040,0xc05020,0xb8a040][i]);
  const kadeh=(x,y,z)=>torna([[0,0],[.034,0],[.034,.003],[.004,.008],[.0035,.09],[.02,.105],[.038,.14],[.036,.19],[.034,.19],[.034,.14],[0,.11]],x,F+y,z,'seramik',0x9098a0,18);kadeh(1.95,.763,-6.45);kadeh(2.2,.763,-6.98);

  /* bar */
  ara(-5.65,-2.62,F+.10,F+1.0,-6.72,-6.18,'ahsap');for(let i=0;i<39;i++)ara(-5.62+i*.075,-5.575+i*.075,F+.11,F+.99,-6.185,-6.155,'ahsap',.003);ara(-5.55,-2.72,F,F+.10,-6.65,-6.30,'siyah');yk(3.3,.05,.92,-4.135,1.025,-6.42,'tas');for(const x of[-5.76,-2.51])yk(.05,1,.92,x,.5,-6.42,'tas');
  serit([-5.68,F+.085,-6.2],[-2.58,F+.085,-6.2],.014,.42,[0,-.02,.05]);
  for(let i=0;i<4;i++){const m=yer(-5.25+i*.76,F,-5.55,PI+[.1,-.25,.05,.5][i]),k=(q,t,...a)=>koy(q,t,m.clone().multiply(yer(...a)));k(ot,'deri',0,.70,0,0,0,0,.86);k(sr,'deri',0,.86,-.185,0,0,0,.80);k(new T.CylinderGeometry(.018,.018,.66,12,1),'siyah',0,.35,0);k(new T.CylinderGeometry(.19,.20,.016,28,1),'siyah',0,.009,0);k(new T.TorusGeometry(.13,.008,8,24),'siyah',0,.27,.05,0,PI/2)}
  const sise=(x,z,rk,s=1)=>torna([[0,0],[.036,0],[.038,.01],[.038,.17],[.03,.205],[.013,.235],[.012,.30],[.015,.302],[.015,.315],[0,.315]].map(p=>p.map(v=>v*s)),x,F+1.05,z,'seramik',rk,18);[[-3.05,-6.6,0x3a4a2a],[-2.94,-6.55,0x8a4a1a],[-3.16,-6.53,0x20242a],[-2.85,-6.62,0x5a1a14,.9],[-3.27,-6.63,0x9a8a60,.85]].forEach(a=>sise(...a));kadeh(-3.7,1.05,-6.3);kadeh(-3.85,1.05,-6.4);mum(-4.6,1.05,-6.35);torna([[0,0],[.06,0],[.13,.05],[.14,.09],[.13,.09],[.06,.012],[0,.01]],-5.2,F+1.05,-6.45,'seramik');

  /* sol duvar: çıtalı pano, konsol, ekran */
  for(let i=0;i<60;i++)ara(X0+.005,X0+.045,F+.02,F+2.55,-4.35+i*.062,-4.314+i*.062,'ahsap',.003);
  ara(X0+.045,-7.78,F+.26,F+.58,-3.5,-1.3,'ahsap',.006);for(const z of[-2.77,-2.03])ara(-7.782,-7.776,F+.28,F+.56,z-.002,z+.002,'siyah',0);serit([-7.95,F+.25,-3.45],[-7.95,F+.25,-1.35],.014,.32,[0,-.03,0]);
  ara(X0+.05,X0+.085,F+.95,F+2.1,-3.45,-1.35,'siyah',.006);yk(.12,.07,.9,-7.98,.62,-2.4,'siyah',.02);yk(.2,.26,.2,-8.02,.71,-1.55,'seramik',.03);
  // büyük tablolar
  ara(X0,X0+.06,F+1.47,F+3.93,.87,3.13,'siyah');duzlem('tablo',0,1,X0+.063,.9,3.1,F+1.5,F+3.9,.08,null,true);ara(1.87,4.23,F+1.12,F+2.78,Z1-.06,Z1,'siyah');duzlem('tablo',2,-1,Z1-.063,1.9,4.2,F+1.15,F+2.75,.08,null,true);
  // giriş dolabı, pikap, lambalar
  ara(1.55,4.55,F+.14,F+.72,5.76,6.2,'ahsap',.008);for(const x of[2.3,3.05,3.8])ara(x-.002,x+.002,F+.16,F+.70,5.757,5.761,'siyah',0);for(const x of[1.7,4.4])for(const z of[5.82,6.14])kutu(.03,.14,.03,x,F+.07,z,'siyah');
  yk(.46,.11,.36,2.3,.78,5.97,'siyah',.01);sil(.15,.15,.012,2.25,F+.842,5.97,'siyah',36);sil(.045,.045,.002,2.25,F+.85,5.97,'kumas',20,0xc05030);cubuk([2.47,F+.87,5.86],[2.33,F+.86,6.02],.008,.008,'seramik');
  const abajur=(r0,r1,h,x,y,z,guc)=>{koy(new T.CylinderGeometry(r0,r1,h,32,1,true),'abajur',yer(x,y,z));nok.push([[x,y,z],guc,0])},lamba=(x,y,z,guc)=>{torna([[0,0],[.07,0],[.075,.012],[.02,.03],[.03,.09],[.055,.15],[.03,.22],[.008,.25],[.008,.33]],x,y,z,'seramik');abajur(.115,.155,.21,x,y+.38,z,guc)};
  ara(6.95,7.45,F+.02,F+.52,-5.62,-5.12,'ahsap',.01);lamba(7.2,F+.52,-5.36,.55);lamba(4.15,F+.72,5.98,.42);
  sil(.13,.14,.02,7.65,F+.012,2.95,'siyah',28);kutu(.018,1.5,.018,7.65,F+.77,2.95,'siyah');abajur(.10,.17,.2,7.65,F+1.56,2.95,.4);sil(.2,.2,.02,6,F+.46,4.85,'tas',32);sil(.012,.012,.45,6,F+.23,4.85,'siyah',10);sil(.13,.13,.012,6,F+.008,4.85,'siyah',28);

  /* asma kat: yatak, kitaplık, okuma koltuğu */
  const a_=M-F;yk(2.15,.20,2.05,-4.2,a_+.17,-7.0,'ahsap',.02);yk(2.0,.22,1.95,-4.2,a_+.37,-7.0,'kumas',.07,0xc8beb2);koy(ybox(dil(2.1,.05,.09,3),dil(.12,.05,.05,3),dil(1.45,.05,.09,3),.05,p=>{p.y+=.012*Math.sin(p.x*11+p.z*5)*Math.sin(p.z*9)+.008*Math.sin(p.x*23)}),'kumas',yer(-4.2,M+.50,-6.72),0x7a6e66);yk(2.15,.85,.10,-4.2,a_+.5,-8.02,'deri',.04);yt(2,-4.68,a_+.60,-7.72,0,-.7,0);yt(2,-3.72,a_+.60,-7.72,.05,-.7,0);
  serit([-5.2,M+.06,-5.95],[-3.2,M+.06,-5.95],.013,.22,[0,-.02,.02]);koltuk(-7.35,-6.3,-7.75,-6.7,'-z',[1,1],1,M);
  ara(X0+.01,X0+.04,M+.05,M+2.35,-8.0,-5.15,'ahsap');for(const z of[-8.0,-6.58,-5.15])ara(X0+.01,X0+.32,M+.02,M+2.38,z-.015,z+.015,'ahsap',.002);
  for(let i=0;i<6;i++){const y=M+.05+i*.46;ara(X0+.01,X0+.32,y-.015,y+.015,-8,-5.15,'ahsap',.002);if(i<5)for(const[a,b]of[[-7.97,-6.61],[-6.55,-5.18]]){let z=a;while(z<b-.06){const w=.018+rs()*.034,h=.20+rs()*.15;if(rs()<.86)koy(ybox(dil(.16+rs()*.05,0,9),dil(h,0,9),dil(w,0,9)),'kumas',yer(X0+.15,y+.016+h/2,z+w/2),[0x6a3a28,0x2a3038,0x8a6a48,0x4a2020,0xc8b89a,0x30382c,0x1c1c1e][rs()*7|0]);else z+=rs()*.16;z+=w+.002}}}

  /* bitkiler */
  const yaprak=(b,e)=>{const p=[],ix=[],n=5;for(let j=0;j<=n;j++){const v=j/n,w=e*Math.pow(Math.sin(PI*Math.min(1,v*.93+.05)),.75);for(const u of[-1,0,1])p.push(u*w,b*v-.18*b*v*v,(u?.10*e:0)-.22*b*v*v);if(j<n)for(const o of[j*3,j*3+1])ix.push(o,o+1,o+4,o,o+4,o+3)}const g=geoYap(p,null,ix);g.computeVertexNormals();return g};
  const bitki=(x,z,H,n,b,e,sk)=>{torna([[0,0],[.15,0],[.20,.05],[.23,.36],[.215,.38],[.20,.33],[0,.32]].map(p=>p.map(v=>v*sk)),x,F,z,'seramik');const yG=yaprak(b,e);for(let d=0;d<3;d++){const a=d*2.1+rs(),c=new T.CatmullRomCurve3([[0,.3*sk],[.05,H*.4],[.16,H*.72],[.24,H*(.9+.08*d)]].map(([r,y])=>V(Math.cos(a)*r,y,Math.sin(a)*r)));koy(new T.TubeGeometry(c,10,.012,6),'ahsap',yer(x,F,z));for(let i=0;i<n;i++){const q=c.getPoint(.34+.66*i/n);koy(yG,'yaprak',yer(x+q.x,F+q.y,z+q.z,i*2.4+d,.35+rs()*.75,rs()*.5-.25,.65+rs()*.5),[0xffffff,0xc8d0b0,0xa0b890][rs()*3|0])}}};
  bitki(-.55,-7.52,2.05,17,.27,.085,1);bitki(-7.4,-7.3,1.5,13,.24,.07,.85);bitki(7.4,2.3,1.0,12,.2,.05,.7);

  /* ---------- Parçaları malzeme başına tek ağa topla ---------- */
  const AW=1024;let ax=0,av=0,sat=0;for(const p of pano){if(ax+p.w>AW){ax=0;av+=sat+1;sat=0}p.X=ax;p.Y=av;ax+=p.w+1;sat=Math.max(sat,p.h)}const AH=av+sat;
  const ag={},agac=[];let KN=0;
  for(const k in L){const P=L[k],nv=P.reduce((a,q)=>a+q.attributes.position.count,0),ni=P.reduce((a,q)=>a+(q.index||q.attributes.position).count,0),A={position:new Float32Array(nv*3),normal:new Float32Array(nv*3),uv:new Float32Array(nv*2)},I=new Uint32Array(ni),rk=new Float32Array(nv*3),lu=new Float32Array(nv*2).fill(-1),mk=MERDIVEN.test(k),ml=MAL[mk?k.slice(1):k],kr=ml?ml[1]:1;let v=0,j=0;
    for(const q of P){const c=q.attributes.position,n=c.count;for(const a in A)A[a].set(q.attributes[a].array,v*A[a].length/nv);for(let i=0;i<n;i++)q.rk.toArray(rk,(v+i)*3);
      if(q.pano!==undefined){const p=pano[q.pano];for(let i=0;i<n;i++){lu[(v+i)*2]=(p.X+.5+(c.getComponent(i,p.ua)-p.a0)/(p.a1-p.a0)*(p.w-1))/AW;lu[(v+i)*2+1]=(p.Y+.5+(c.getComponent(i,p.va)-p.b0)/(p.b1-p.b0)*(p.h-1))/AH}}
      for(let i=0,m=(q.index||c).count;i<m;i++)I[j++]=v+(q.index?q.index.array[i]:i);v+=n}
    if(kr!=1)for(let i=0;i<nv*2;i++)A.uv[i]/=kr;
    const q=new T.BufferGeometry();for(const a in A)q.setAttribute(a,new T.BufferAttribute(A[a],a=='uv'?2:3));q.setIndex(new T.BufferAttribute(I,1));let mat;
    if(k=='led')mat=new T.MeshBasicMaterial({color:KEHRIBAR});else if(k=='alev')mat=new T.MeshBasicMaterial({color:new T.Color(3.4,1.7,.55)});
    else if(k=='abajur')mat=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){gl_FragColor=vec4(vec3(1.,.50,.19)*(.45+.70*exp(-pow((u.y-.42)*2.6,2.)))*(.96+.04*sin(u.x*400.)),1.);}'});
    else{const[d,,c0,c1,nk,sp,kd,mt]=ml,K0=new T.Color(c0),K1=new T.Color(c1),cift=k=='perde'||k=='yaprak';q.setAttribute('isik',new T.BufferAttribute(new Float32Array(nv*2).fill(.06),2));
      // merdiven garajdan da görünür: orada garajın lambalarıyla aydınlanır, pişmiş ışık üstüne eklenir
      if(mk){mat=new T.MeshStandardMaterial({color:K0.clone().lerp(K1,.5),roughness:k=='msiyah'?.35:.6});mat.onBeforeCompile=s=>{s.uniforms.sicak=ISIK.sicak;s.uniforms.soguk=ISIK.soguk;s.vertexShader='attribute vec2 isik;varying vec2 vi;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvi=isik;');s.fragmentShader='uniform vec3 sicak,soguk;varying vec2 vi;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(vi.x*sicak+vi.y*soguk);')}}
      else{q.setAttribute('rk',new T.BufferAttribute(rk,3));q.setAttribute('lu',new T.BufferAttribute(lu,2));mat=new T.ShaderMaterial({vertexShader:VS,fragmentShader:(cift?'#define CIFT\n':'')+FS,side:cift?T.DoubleSide:T.FrontSide,uniforms:{...ISIK,doku:{value:D[d]},k0:{value:K0},k1:{value:K1},nk:{value:nk},spk:{value:sp},kad:{value:kd},met:{value:mt}}})}
      agac.push({k,geo:q,bas:KN,lu,yansit:(K0.r+K0.g+K0.b+K1.r+K1.g+K1.b)/6});KN+=nv}
    ag[k]=new T.Mesh(q,mat);ag[k].name=k;(mk||k=='led'||k=='tavan'?alt:ust).add(ag[k])}

  /* camlar: iç yansıma + şeritlerin camdaki ikizi */
  const camM=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{env:ISIK.env,parla:ISIK.parla},vertexShader:'varying vec3 w,nn;void main(){w=position;nn=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:ENV+'varying vec3 w,nn;void main(){vec3 E=normalize(cameraPosition-w),n=normalize(nn);float f=.03+.97*pow(1.-abs(dot(n,E)),5.);vec3 y=normalize(w+reflect(-E,n)*4.-ORTA);gl_FragColor=vec4(textureCubeUV(env,y,.12).rgb*parla*f*.8,.05+.4*f);}'});
  const camEkle=(Q,sira)=>{const p=[],ix=[];Q.forEach((q,i)=>{p.push(...q);ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const q=geoYap(p,null,ix);q.computeVertexNormals();const m=new T.Mesh(q,camM);m.renderOrder=sira;ust.add(m)};
  camEkle([[X0,F,Z0,X1,F,Z0,X1,TV,Z0,X0,TV,Z0],[X1,F,Z1,X1,F,Z0,X1,TV,Z0,X1,TV,Z1]],2);camEkle(kc,3);
  const ikiz=new T.MeshBasicMaterial({color:KEHRIBAR.clone().multiplyScalar(.055),side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false});for(const[e,k]of[[0,X1],[2,Z0]]){const m=new T.Mesh(ag.led.geometry,ikiz);m.scale.setComponent(e,-1);m.position.setComponent(e,2*k);m.renderOrder=1;ust.add(m)}

  /* zemin yansıması ve şehir */
  const ay=yansima(dg.clone(),{guc:.62,bulanik:.03,renk:0xe6d8cb,hafif});ay.rotation.x=-PI/2;ay.position.y=F+.003;g.add(ay);
  const sh=sehir(hafif);sh.position.y=F;g.add(sh);

  /* pişmiş ışığı yükle, sonra odanın yansıma haritasını bir kez çek */
  const cek=()=>{const e=new T.Scene(),ata=g.parent,p=new T.PMREMGenerator(ren),u=ust.visible,a=ay.visible,s=sh.visible;ust.visible=sh.visible=true;ay.visible=false;e.add(g);g.position.set(-1,-(F+1.8),1.5);ISIK.parla.value=0;const t=p.fromScene(e,0,.1,4000).texture;ISIK.env.value=t;ISIK.parla.value=1;e.remove(g);g.position.set(0,0,0);ata?.add(g);g.updateMatrixWorld(true);ust.visible=u;ay.visible=a;sh.visible=s;p.dispose()};
  const isle=(W,C)=>{const n=AW*AH,h=new Uint16Array(n*2),y=T.DataUtils.toHalfFloat;for(let i=0;i<n;i++){h[i*2]=y(W[i]);h[i*2+1]=y(C[i])}const t=new T.DataTexture(h,AW,AH,T.RGFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;ISIK.lm.value=t;for(const{geo,bas}of agac){const a=geo.attributes.isik;for(let i=0;i<a.count;i++)a.setXY(i,W[n+bas+i],C[n+bas+i]);a.needsUpdate=true}cek()};
  const n_=AW*AH+KN,hazir=fetch('./ev-isik.bin?v=1').then(r=>{if(!r.ok)throw Error(r.status);return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}).then(b=>{if(b.byteLength!=n_*4)throw Error('dosya eski, yeniden pişir');const B=new Uint8Array(b),oku=k=>{const o=new Float32Array(n_);for(let i=0,v=0;i<n_;i++){v=v+(B[k*n_+i]<<8|B[(k+1)*n_+i])&65535;o[i]=(v/65535)**2*16}return o};isle(oku(0),oku(2))}).catch(e=>{console.warn('ev ışığı:',e.message);isle(new Float32Array(n_).fill(.4),new Float32Array(n_).fill(.3))});
  ust.visible=false;
  return {g,ay,sh,hazir,veri:{agac,pano,seritler,nok,AW,AH,KN,isle},isik(u){ust.visible=u>0}}}
