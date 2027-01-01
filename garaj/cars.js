import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {computeBoundsTree,acceleratedRaycast} from 'three-mesh-bvh';
import {ev,zemin,F,M as MY} from './ev.js?v=2';
import {yansima} from './yansima.js?v=2';
import {RW,RD,RH,YER,YZ,U,GLSL,bagla,pisir,sonda} from './isik.js?v=2';
import {jant} from './jant.js?v=2';
import {icKur} from './ic.js?v=2';
import {sesKur} from './ses.js?v=2';
import {vitrin} from './saatler.js?v=3';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const {sin,cos,PI,abs,min,max,hypot}=Math;
const clamp=(x,a,b)=>min(b,max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
// Monoton kübik ara değer: [[x,y],...]
function curve(k){const n=k.length,d=[],m=[];
  for(let i=0;i<n-1;i++)d[i]=(k[i+1][1]-k[i][1])/(k[i+1][0]-k[i][0]);
  m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
  return x=>{if(x<=k[0][0])return k[0][1];if(x>=k[n-1][0])return k[n-1][1];let i=0;while(x>k[i+1][0])i++;
    const h=k[i+1][0]-k[i][0],t=(x-k[i][0])/h,a=t*t,b=a*t;return (2*b-3*a+1)*k[i][1]+(b-2*a+t)*h*m[i]+(3*a-2*b)*k[i+1][1]+(b-a)*h*m[i+1]}}

/* ---------- Yüzeye oturan parçalar ---------- */
const V=(...a)=>new T.Vector3(...a);
function round(P,r=.02,n=5){const o=[];const N=P.length;for(let i=0;i<N;i++){const a=P[(i+N-1)%N],b=P[i],c=P[(i+1)%N];const da=hypot(a[0]-b[0],a[1]-b[1]),dc=hypot(c[0]-b[0],c[1]-b[1]);const q=min(b[2]??r,da*.48,dc*.48);
  const s=[b[0]+(a[0]-b[0])*q/da,b[1]+(a[1]-b[1])*q/da],e=[b[0]+(c[0]-b[0])*q/dc,b[1]+(c[1]-b[1])*q/dc];
  for(let k=0;k<=n;k++){const t=k/n,m=1-t;o.push([m*m*s[0]+2*m*t*b[0]+t*t*e[0],m*m*s[1]+2*m*t*b[1]+t*t*e[1]])}}return o}
function decal(P,map,mat,step=.045){ // P: 2B çokgen, map(a,b)->[x,y,z]
  const pts=P.map(p=>new T.Vector2(p[0],p[1])),tri=T.ShapeUtils.triangulateShape(pts,[]);const out=[],uv=[];
  const rec=(a,b,c,d)=>{const l=[a.distanceTo(b),b.distanceTo(c),c.distanceTo(a)],m=max(...l);
    if(m>step&&d<14){const i=l.indexOf(m);if(i==0){const q=a.clone().lerp(b,.5);rec(a,q,c,d+1);rec(q,b,c,d+1)}else if(i==1){const q=b.clone().lerp(c,.5);rec(a,b,q,d+1);rec(a,q,c,d+1)}else{const q=c.clone().lerp(a,.5);rec(a,b,q,d+1);rec(q,b,c,d+1)}return}
    for(const p of[a,b,c]){out.push(...map(p.x,p.y));uv.push(p.x,p.y)}};
  for(const t of tri)rec(pts[t[0]],pts[t[1]],pts[t[2]],0);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(out,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const nor=[];const e=.004;for(let i=0;i<uv.length;i+=2){const o=map(uv[i],uv[i+1]),p=map(uv[i]+e,uv[i+1]),q=map(uv[i],uv[i+1]+e);
    const n=V(p[0]-o[0],p[1]-o[1],p[2]-o[2]).cross(V(q[0]-o[0],q[1]-o[1],q[2]-o[2])).normalize();if(n.dot(map.n(out[i/2*3],out[i/2*3+1],out[i/2*3+2]))<0)n.negate();nor.push(n.x,n.y,n.z)}
  g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const m=new T.Mesh(g,mat);return m}
function ribbon(L,w,map,mat,closed){const c=[];const N=closed?L.length:L.length-1;for(let i=0;i<N;i++){const a=L[i],b=L[(i+1)%L.length],n=max(1,Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/.04));for(let k=0;k<n;k++)c.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)])}
  if(closed)c.push(c[0]);else c.push(L[L.length-1]);const pos=[],idx=[],nor=[];
  c.forEach((p,i)=>{const a=c[i?i-1:closed?c.length-2:0],b=c[i<c.length-1?i+1:closed?1:i];let dx=b[0]-a[0],dy=b[1]-a[1];const l=hypot(dx,dy)||1;dx/=l;dy/=l;
    for(const s of[1,-1]){const q=map(p[0]-dy*w/2*s,p[1]+dx*w/2*s);pos.push(...q);const n=map.n(...q);nor.push(n.x,n.y,n.z)}
    if(i<c.length-1){const k=2*i;idx.push(k,k+1,k+2,k+1,k+3,k+2)}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return new T.Mesh(g,mat)}
const spl=(P,n=8)=>new T.CatmullRomCurve3(P.map(p=>V(p[0],p[1],0)),false,'centripetal').getPoints(P.length*n).map(p=>[p.x,p.y]);

/* ---------- Malzemeler ---------- */
const std=(o)=>new T.MeshStandardMaterial({side:T.DoubleSide,...o});
const M={
  glass:new T.MeshPhysicalMaterial({color:0x07090b,roughness:.04,metalness:.1,clearcoat:1,side:T.DoubleSide,envMapIntensity:1.5}),
  black:std({color:0x050506,roughness:.34,metalness:.1,envMapIntensity:.45}), matte:std({color:0x08090a,roughness:.75,envMapIntensity:.4}), gap:std({color:0x010101,roughness:1,envMapIntensity:.1}),
  gloss:new T.MeshPhysicalMaterial({color:0x060607,roughness:.15,clearcoat:1,side:T.DoubleSide}), chrome:std({color:0xdfe3e6,roughness:.14,metalness:1}), dark:std({color:0x6b6f74,roughness:.25,metalness:1}),
  bar:std({color:0x8a8e93,roughness:.25,metalness:.85}), mesh:std({color:0x33363a,roughness:.28,metalness:.6}), tire:std({color:0x0c0c0d,roughness:.85}), disc:std({color:0x8d9093,roughness:.35,metalness:1}), red:std({color:0xa80d10,roughness:.35}),
  lampIn:std({color:0x1b1e22,roughness:.18,metalness:.75}), drl:std({color:0xffffff,emissive:0xf1f6ff,emissiveIntensity:5}), blue:std({color:0x2a5cff,emissive:0x1c4dff,emissiveIntensity:1.6}),
  tail:new T.MeshPhysicalMaterial({color:0x5a0206,emissive:0x9a0008,emissiveIntensity:.55,roughness:.1,clearcoat:1,side:T.DoubleSide}), tailOn:std({color:0xff1a1a,emissive:0xff0a10,emissiveIntensity:4}), refl:std({color:0x8a070b,emissive:0x5a0004,emissiveIntensity:.4,roughness:.3})
};
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const plateMat=t=>std({roughness:.35,map:tex(512,112,(g,w,h)=>{g.fillStyle='#0b0c0d';g.fillRect(0,0,w,h);g.strokeStyle='#8b8f93';g.lineWidth=4;g.strokeRect(5,5,w-10,h-10);g.fillStyle='#eceae4';g.font='700 66px "Segoe UI",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+4)})});
const bmwTex=tex(256,256,(g)=>{const c=128;g.fillStyle='#0b0c0e';g.beginPath();g.arc(c,c,127,0,7);g.fill();g.strokeStyle='#cfd3d6';g.lineWidth=6;g.beginPath();g.arc(c,c,123,0,7);g.stroke();
  for(let i=0;i<4;i++){g.fillStyle=i%2?'#f4f5f6':'#1c69d4';g.beginPath();g.moveTo(c,c);g.arc(c,c,76,PI+i*PI/2,PI*1.5+i*PI/2);g.fill()}g.beginPath();g.arc(c,c,77,0,7);g.stroke();
  g.fillStyle='#f4f5f6';g.font='700 44px "Segoe UI",Arial';g.textAlign='center';g.textBaseline='middle';[['B',-.62],['M',0],['W',.62]].forEach(([s,a])=>{g.save();g.translate(c,c);g.rotate(a);g.fillText(s,0,-98);g.restore()})});

/* ---------- Sahne ---------- */
const HAFIF=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(min(devicePixelRatio,HAFIF?1.5:2));ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.25;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
document.body.prepend(ren.domElement);
const sc=new T.Scene();sc.background=new T.Color(0x0c0d0f);const cam=new T.PerspectiveCamera(52,1,.05,3500);
const led=new T.MeshBasicMaterial({color:new T.Color(1.5,1.46,1.4)}),warm=new T.MeshBasicMaterial({color:new T.Color(2.5,.62,.26)});
cam.layers.enable(1);
// katmanlı leke: küçük gürültü tuvalleri büyütülür
const bulut=(g,w,h,L)=>{g.globalCompositeOperation='overlay';for(const[n,al]of L){const c=document.createElement('canvas');c.width=n;c.height=max(2,Math.round(n*h/w));const q=c.getContext('2d'),im=q.createImageData(c.width,c.height);for(let i=0;i<im.data.length;i+=4){im.data[i]=im.data[i+1]=im.data[i+2]=Math.random()*255;im.data[i+3]=255}q.putImageData(im,0,0);g.globalAlpha=al;g.drawImage(c,0,0,w,h)}g.globalAlpha=1;g.globalCompositeOperation='source-over'};
function room(){const g=new T.Group(),S=(color,roughness=.7,metalness=0,o={})=>bagla(new T.MeshStandardMaterial({color,roughness,metalness,envMapIntensity:.6,...o}),{oda:true});
  // kalıp izli beton: 4 m'lik parça
  const bt=tex(1024,896,(c,w,h)=>{c.fillStyle='#8a8d91';c.fillRect(0,0,w,h);bulut(c,w,h,[[6,.12],[18,.12],[60,.10],[240,.1]]);for(let i=0;i<220;i++){c.fillStyle='rgba(12,13,14,'+(.12+Math.random()*.3)+')';c.beginPath();c.arc(Math.random()*w,Math.random()*h,.5+Math.random()*1.4,0,7);c.fill()}
    c.fillStyle='rgba(8,9,10,.7)';for(const x of[0,w/2])c.fillRect(x,0,2.5,h);c.fillRect(0,h/2,w,2.5);for(let x=w/8;x<w;x+=w/4)for(const y of[.12,.38,.62,.88]){c.beginPath();c.arc(x,y*h,5,0,7);c.fill()}
    const a=c.createLinearGradient(0,0,0,h);a.addColorStop(0,'rgba(0,0,0,.4)');a.addColorStop(.12,'rgba(0,0,0,0)');a.addColorStop(.86,'rgba(0,0,0,0)');a.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=a;c.fillRect(0,0,w,h)});bt.wrapS=T.RepeatWrapping;
  const ct=tex(256,1024,(c,w,h)=>{c.fillStyle='#3d2c20';c.fillRect(0,0,w,h);for(let i=0;i<400;i++){const x=Math.random()*w;c.strokeStyle=`rgba(${Math.random()>.5?'16,9,5':'112,82,58'},${.05+Math.random()*.16})`;c.lineWidth=.6+Math.random()*2.2;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+Math.random()*14-7,h*.3,x+Math.random()*14-7,h*.6,x,h);c.stroke()}});
  const wall=S(0xffffff,.82,0,{map:bt,bumpMap:bt,bumpScale:.8}),ceil=S(0x1b1c1f,.95),slat=S(0xffffff,.5,0,{map:ct}),kece=S(0x0d0d0f,.98),kapi=S(0x33363b,.45,.4),siyah=S(0x111214,.5,.4),celik=S(0x8b8f94,.34,.9);
  const add=(w,h,d,x,y,z,m)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.receiveShadow=true;g.add(b);return b};
  const duz=(en,x,z,ry,m)=>{const p=new T.PlaneGeometry(en,RH),u=p.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*en/4+.13);const b=new T.Mesh(p,m);b.position.set(x,RH/2,z);b.rotation.y=ry;b.receiveShadow=true;g.add(b)};
  duz(RW,0,-RD/2+.04,0,kece);duz(RW,0,RD/2,PI,wall);duz(RD,-RW/2+.003,0,PI/2,wall);duz(RD,RW/2,0,-PI/2,wall);
  add(RW/2+6.7,.1,RD,(RW/2-6.7)/2,RH+.05,0,ceil);add(1.6,.1,RD/2-1.2,-7.5,RH+.05,-(RD/2+1.2)/2,ceil);add(1.6,.1,RD/2-3,-7.5,RH+.05,(RD/2+3)/2,ceil);
  // petek LED tavan: siyah profil içinde difüzör
  const R=.92,bar=new T.BoxGeometry(R*.955,.008,.028),gov=new T.BoxGeometry(R*.99,.036,.052),A=[],B=[],gor=new Set(),o=new T.Object3D();for(let c=-5;c<=5;c++)for(let r=-2;r<=2;r++){const cx=c*R*1.5,cz=r*R*1.732+(c&1?R*.866:0);if(abs(cx)>6.95||abs(cz)>4.75)continue;
    for(let i=0;i<6;i++){const a=i*PI/3+PI/6,x=cx+cos(a)*R*.866,z=cz+sin(a)*R*.866,k=x.toFixed(1)+'_'+z.toFixed(1);if(x<-6.6||gor.has(k))continue;gor.add(k);o.rotation.y=-a+PI/2;o.position.set(x,RH-.10,z);o.updateMatrix();B.push(o.matrix.clone());o.position.y-=.021;o.updateMatrix();A.push(o.matrix.clone())}}
  for(const[q,m,L]of[[bar,led,A],[gov,siyah,B]]){const b=new T.InstancedMesh(q,m,L.length);L.forEach((x,i)=>b.setMatrixAt(i,x));b.frustumCulled=false;g.add(b)}
  {const n=92,ara=(RW-.3)/n,q=new T.BoxGeometry(ara*.62,RH-.5,.055),b=new T.InstancedMesh(q,slat,n);for(let i=0;i<n;i++){o.rotation.y=0;o.position.set(-RW/2+.15+(i+.5)*ara,RH/2-.1,-RD/2+.09);o.updateMatrix();b.setMatrixAt(i,o.matrix);const v=.75+Math.random()*.4;b.setColorAt(i,new T.Color(v,v,v))}b.frustumCulled=false;b.receiveShadow=true;g.add(b)}
  add(RW,.10,.12,0,RH-.20,-RD/2+.08,siyah);add(RW,.075,.12,0,.05,-RD/2+.08,siyah);add(RW-.3,.016,.02,0,RH-.262,-RD/2+.135,warm);add(RW-.3,.016,.02,0,.098,-RD/2+.135,warm);
  // hava kanalı ve borular
  for(const[r,y,z,m]of[[.17,RH-.24,-5.25,S(0x2b2d30,.5,.55)],[.022,RH-.1,5.35,S(0x7a1712,.45,.3)],[.016,RH-.09,5.5,celik]]){const b=new T.Mesh(new T.CylinderGeometry(r,r,RW-.6,24),m);b.rotation.z=PI/2;b.position.set(.2,y,z);g.add(b)}
  // yan duvar ışıkları
  for(const s of[1,-1])for(const z of[-3.6,-1.2,1.2,3.6]){if(s<0&&z>-2)continue;add(.05,2.34,.075,s*(RW/2-.03),1.62,z,siyah);add(.022,2.2,.026,s*(RW/2-.062),1.62,z,led)}
  // garaj kapısı: paneller, kasa, kauçuk fitil
  for(let i=0;i<5;i++){const y=.03+.55*(i+.5);add(6.6,.538,.05,0,y,RD/2-.055,kapi);for(const e of[-.11,.11])add(6.58,.008,.012,0,y+e,RD/2-.084,siyah)}
  for(const e of[-1,1])add(.16,2.95,.09,e*3.39,1.475,RD/2-.05,siyah);add(6.95,.18,.09,0,2.9,RD/2-.05,siyah);add(6.6,.04,.07,0,.02,RD/2-.055,siyah);
  // takım dolabı: çekmeceler, tabla, teker
  const kir=S(0x7d120c,.28,.35,{envMapIntensity:1}),cx=-RW/2+.36;add(.58,.74,2.36,cx,.53,-3.9,S(0x4c0b07,.35,.35));add(.64,.045,2.44,cx,.925,-3.9,S(0x7a5a3c,.55,0,{map:ct}));
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){const y=.80-i*.172,z=-4.685+j*.785;add(.02,.164,.772,cx+.295,y,z,kir);add(.022,.016,.68,cx+.313,y+.055,z,celik)}for(const z of[-4.9,-2.9])for(const x of[-.2,.2])add(.05,.16,.08,cx+x,.08,z,siyah);
  return g}
sc.add(room());
// ic.js sonradan iki ışık ekler; yer tutucular ışık sayısını sabit tutar (yoksa bütün gölgeleyiciler yeniden derlenir)
let yedek=[0,1].map(()=>new T.PointLight(0,0,2.2,2));sc.add(...yedek);
const hemi=new T.HemisphereLight(0xdfe8f2,0x2a2c30,.5);sc.add(hemi);
for(const x of[-3.3,3.4]){const l=new T.SpotLight(0xfff3e4,13,10,1.15,1,1.5);l.position.set(x,RH-.15,.6);l.target.position.set(x,0,-.6);l.castShadow=true;l.shadow.mapSize.set(HAFIF?1024:2048,HAFIF?1024:2048);l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=7;sc.add(l,l.target)}
// zemin: epoksi, yumuşak yansıma ve tavandan pişmiş gölge tek malzemede; park çizgileri dokuda (karanlıkta parlamaz)
const pis=pisir(ren,sc,HAFIF),gy=(()=>{const px=HAFIF?62:120,W=Math.round(RW*px),H=Math.round(RD*px),X=x=>(x/RW+.5)*W,Z=z=>(z/RD+.5)*H,rn=Math.random;
  const renk=tex(W,H,(g,w,h)=>{g.fillStyle='#484b4f';g.fillRect(0,0,w,h);bulut(g,w,h,[[5,.16],[14,.13],[40,.1],[150,.08],[600,.08]]);
    for(let i=0;i<24;i++){const x=rn()*w,y=rn()*h,r=(.06+rn()*.3)*px,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(20,20,22,.15)');q.addColorStop(.7,'rgba(20,20,22,.09)');q.addColorStop(1,'rgba(20,20,22,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
    for(const[x]of Object.values(YER))for(const e of[-.79,.79])for(let i=0;i<8;i++){g.fillStyle='rgba(12,12,13,'+(.008+rn()*.012)+')';g.fillRect(X(x+e-.11+rn()*.03),Z(.9+rn()*.6),.2*px,(2.4+rn()*2)*px)}
    g.fillStyle='rgba(12,12,13,.75)';for(const x of[-4.12,0,4.12])g.fillRect(X(x),0,1.6,h);for(const z of[-3.95,2.55])g.fillRect(0,Z(z),w,1.6);
    g.fillStyle='rgba(205,207,208,.8)';const b=Object.values(YER).map(v=>v[0]),a=(b[1]-b[0])/2;for(const x of[b[0]-a+.05,...b.map(v=>v+a)])g.fillRect(X(x-.035),Z(-3.5),.07*px,5.3*px)});
  const mt=tex(512,388,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);bulut(g,w,h,[[7,.35],[22,.35],[70,.22],[260,.12]])});mt.colorSpace=T.NoColorSpace;
  return yansima(new T.PlaneGeometry(RW,RD),{guc:.8,bulanik:.05,renk:0xe4e7ea,hafif:HAFIF,ek:{uniforms:{...U,tR:{value:renk},tM:{value:mt},tP:pis.doku},pars:GLSL+' uniform sampler2D tR,tM,tP;',
    renk:`vec3 al=texture2D(tR,vU).rgb,N=vec3(0.,1.,0.);float m=texture2D(tM,vU).r;vec2 pz=texture2D(tP,vU).rg;float acik=clamp(pz.g,0.,1.),cam_=mix(acik,1.,.12);
      taban=al*(LED*pz.r*lam+(farlar(w,N)+stoplar(w,N)*cam_)*far+(garaj(w,N)-LED*tavan(w,N)*lam)*cam_);pur=.55+m*1.1;ayna=(1.12-m*.5)*mix(.35,1.,acik)*mix(.55,1.,smoothstep(.03,.10,al.r));`}})})();gy.rotation.x=-PI/2;sc.add(gy);
const cars=[];
T.BufferGeometry.prototype.computeBoundsTree=computeBoundsTree;T.Mesh.prototype.raycast=acceleratedRaycast;
const ray=new T.Raycaster();ray.firstHitOnly=true;
// Boya: cila katmanlı metalik
const lak=(color,metalness,roughness,pul=.5)=>bagla(new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.1}),{pul});
const std2=(color,roughness=.4,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
const koyuCam=new T.MeshStandardMaterial({color:0x050608,roughness:.03,metalness:.2,transparent:true,opacity:.8,envMapIntensity:1.4});
const farCam=new T.MeshStandardMaterial({color:0x101214,roughness:.03,transparent:true,opacity:.18,depthWrite:false,envMapIntensity:1.2}),stopCam=new T.MeshStandardMaterial({color:0x3a0305,roughness:.05,transparent:true,opacity:.45,depthWrite:false}),eklenen=[];
const load=document.getElementById('load');
const CARS=window.CARS={
  a6:{f:'model/a6.glb',L:4.939,x:YER.a6[0],ry:YER.a6[1],turn:PI,by:['2021 Audi A6 40 TFSI Quattro (Updated Edition)','DisneyCars / Mona x Supercars','CC BY','https://sketchfab.com/3d-models/audi-a6-55-tfsi-quattro-c8-04925f2cea0c4090a58d13d88e3f16d9'],
    mat(m,n){if(n=='Metallic')return this.p??=lak(0x747a82,.72,.36,.7);if(n=='Translucent')return koyuCam;if(n=='material_6'){m.roughness=.3}return m},
    ek({at,w,plaka}){
      // yatay çıtaların önüne petek ızgara
      const X=9,Y=5,H=[];for(let i=0;i<=X;i++)for(let j=0;j<=Y;j++){let z=-9;for(let k=0;k<5;k++)z=max(z,at(-.5+i/X,clamp(.32+.36*j/Y+(k-2)*.012,.3,.7),1,0).z);H.push(z)}
      const D=d=>{const f=(x,y)=>{const u=clamp((x+.5)*X,0,X-.001),v=clamp((y-.32)/.36*Y,0,Y-.001),i=u|0,j=v|0,a=u-i,b=v-j,g=(p,q)=>H[p*(Y+1)+q];return [x,y,lerp(lerp(g(i,j),g(i+1,j),a),lerp(g(i,j+1),g(i+1,j+1),a),b)+d]};f.n=()=>V(0,0,1);return f};
      const P=round([[-.415,.708],[.415,.708],[.532,.595],[.438,.295],[-.438,.295],[-.532,.595]],.03);w.add(decal(P,D(.004),M.gap,.1));
      w.add(ribbon(P,.02,D(.008),M.chrome,1));const ic=(x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!=(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
      const hx=.052,hy=.030;for(let q=0;q<20;q++)for(let c=-10;c<=10;c++){const x=c*hx*1.5,y=.27+q*hy*1.55+(c&1?hy*.775:0);if(!ic(x*1.06,y+.016)||!ic(x*1.06,y-.016))continue;const K=[];for(let i=0;i<6;i++)K.push([x+cos(i*PI/3)*hx*.93,y+sin(i*PI/3)*hy*.84]);w.add(ribbon(K,.009,D(.011),M.mesh,1))}
      const z=D(.03)(0,.64)[2];for(let i=0;i<4;i++){const m=new T.Mesh(new T.TorusGeometry(.056,.0068,12,44),M.chrome);m.position.set((i-1.5)*.0855,.64,z+(i%2)*.004);w.add(m)}
      plaka('AUDI A6',.47,1);plaka('AUDI A6',.80,-1)},
    drl:[[[.56,.668],[.79,.662],[.875,.692],[.875,.704],[.79,.676],[.56,.680]],[[.76,.682],[.775,.684],[.80,.722],[.785,.720]],[[.81,.692],[.825,.695],[.85,.728],[.835,.726]]],
    // panoramik siyah cam tavan: (yan, boy) üstten
    tavan:[[-.50,.52],[.50,.52],[.54,-.75],[-.54,-.75]]},
  a5:{f:'model/a5.glb',L:4.757,x:YER.a5[0],ry:YER.a5[1],turn:0,
    mat(m,n){const c=this.c??={};if(n=='Tires'){m.roughness=.85;m.envMapIntensity=.5;return m}
      return c[n]??=n=='Ibis_White'?lak(0x383e44,.72,.34,.8):n=='Windows'?koyuCam:n=='HeadLightsGlass'?farCam:n=='BrakeLightsGlass'?stopCam:n=='DRLs'?M.drl:n=='RedMain'?M.tailOn:/^(DarkRed|Red1)$/.test(n)?M.tail:n=='Reflectors'?M.refl:/^BrakeRotors/.test(n)?M.disc:n=='Calipers'?std2(0x2a2c2f,.4,.6):n=='Mirrors'?M.chrome:n=='BlueAmbientLED'?M.lampIn:n=='RedBadges'?M.red:n=='Interior'?std2(0x141416,.65):/UnderCarrier|lambert1/.test(n)?M.matte:/Grille1|Black|Chrome|Trims/.test(n)?M.gloss:m},
    ek({yazi,flat,plaka,g}){ // arka sis/geri lambası DRL ile aynı parçada: arkadakiler beyaz yanmasın
      g.traverse(m=>{if(m.isMesh&&m.material==M.drl){const I=m.geometry.index,p=m.geometry.attributes.position,on=[],ar=[],e=m.matrixWorld.elements;for(let i=0;i<I.count;i+=3){const q=I.getX(i);(e[2]*p.getX(q)+e[6]*p.getY(q)+e[10]*p.getZ(q)+e[14]>1.2&&(y=>y>.5&&y<.85)(e[1]*p.getX(q)+e[5]*p.getY(q)+e[9]*p.getZ(q)+e[13])?on:ar).push(q,I.getX(i+1),I.getX(i+2))}if(ar.length){const t=m.geometry.clone();t.setIndex(ar);m.geometry=m.geometry.clone();m.geometry.setIndex(on);const k=new T.Mesh(t,M.lampIn);k.position.copy(m.position);k.quaternion.copy(m.quaternion);k.scale.copy(m.scale);eklenen.push([m.parent,k])}}});eklenen.splice(0).forEach(([p,k])=>p.add(k));
      flat(.24,.075,yazi('45 TFSI',1),-.53,.775,-1,.005);flat(.13,.041,yazi('quattro'),-.56,.722,-1,.005);plaka('AUDI A5',.50,1);plaka('AUDI A5',.80,-1)}},
  bmw5:{f:'model/bmw5.glb',L:5.060,x:YER.bmw5[0],ry:YER.bmw5[1],by:['2023 BMW I5 M60','Nazh Design','CC BY','https://sketchfab.com/3d-models/2023-bmw-i5-m60-207fd872d28b4cafa7fefe061ae98e26'],
    mat(m,n,o){const k=+(o.name.match(/mesh_(\d+)/)||[0,-1])[1],c=this.c??={};if(k==24||k==25)o.visible=false;
      return c[k]??=(k==9?lak(0x07102c,.6,.28,.8):k<=3?M.drl:k==4?std2(0x0b0b0d,.25,.7):k==5?M.tire:k==6?M.black:k==7?M.matte:k==8?M.lampIn:k==10||k==15||k==26?M.gloss:k==11?M.lampIn:k==12?M.dark:k==14||k==16?M.chrome:k==13||k==20?M.tail:k==27?M.tailOn:k==19||k==29?M.disc:[21,23].includes(k)?koyuCam:k==22?M.glass:k==28?M.black:k==30||k==31?M.dark:k==32?std2(0x3a2a22,.6):M.black)},
    ek({g,flat,yazi,plaka,w,at}){ // i5 / M60 yazılarını kaldır
      g.traverse(m=>{if(!m.isMesh)return;const k=+(m.name.match(/mesh_(\d+)/)||[0,-1])[1];if([9,20,21,22,23,27,7,8,32].includes(k))return;ayikla(m,(x,y,z)=>z<-2.15&&abs(x)>.36&&abs(x)<.80&&y>.925&&y<1.02)});
      const lg=std2(0xffffff,.3,0,{map:bmwTex});flat(new T.CircleGeometry(.041,40),0,lg,0,.96,-1,.006);flat(.2,.063,yazi('520i'),-.54,.965,-1,.005);
      // benzinli böbrek: M rozeti atılır, kapalı i5 yüzünün önüne parlak siyah zemin, dikey çubuklar
      g.traverse(m=>{if(m.isMesh&&!/^mesh_9(_|$)/.test(m.name))ayikla(m,(x,y,z)=>z>2.1&&x>.27&&x<.40&&y>.59&&y<.68)});
      {const K=[.05,.15,.25,.35,.44],ZA=K.map(x=>max(...[.57,.60,.63].map(y=>at(-x,y,1,0).z))),ZU=K.map(x=>max(...[.67,.70,.73].map(y=>at(-x,y,1,0).z))),ar=(Z,x)=>{const u=clamp((x-.05)/.0975,0,3.999),i=u|0;return lerp(Z[i],Z[i+1],u-i)};
       const f=d=>{const q=(x,y)=>[x,y,lerp(ar(ZA,abs(x)),ar(ZU,abs(x)),clamp((y-.6)/.1,-.5,1.5))+d];q.n=()=>V(0,0,1);return q},B=[[.07,.748],[.41,.748],[.445,.685],[.335,.55],[.055,.545],[.042,.70]];for(const e of[1,-1]){w.add(decal(round(B.map(p=>[p[0]*e,p[1]]),.02),f(.006),M.gap,.06));
        for(let i=0;i<13;i++){const x=.068+i*.0272,ust=x>.40?.748-(x-.40)*1.6:.742,alt=x<.33?.552:.552+(x-.33)*1.2;if(ust-alt<.03)continue;w.add(ribbon([[x*e,alt],[x*e,ust]],.0105,f(.016),M.bar))}}}
      plaka('BMW 520i',.79,-1);plaka('BMW 520i',.50,1)},
    drl:[[[.835,.755],[.853,.757],[.835,.690],[.817,.688]],[[.70,.735],[.718,.737],[.700,.668],[.682,.666]]]},
  bmw4:{f:'model/bmw4.glb',L:4.768,x:YER.bmw4[0],ry:YER.bmw4[1],by:['2021 BMW 430i xDrive Coupé','Ddiaz Design','CC BY-NC-SA','https://sketchfab.com/3d-models/2021-bmw-430i-xdrive-coupe-4-series-3d507e8432494480b31bdc0dcdcf51d5'],
    mat(m,n){const P=this.p??=lak(0x5d6469,.3,.36,.3);
      if(/CarPaint|lambert13SG/.test(n))return P;
      if(/caliper/.test(n))return M.red; if(/^Rim_Color|rim_Mat/.test(n)){m.color.set(0x0a0a0b);m.roughness=.22;m.metalness=.6;m.envMapIntensity=1.4}
      if(/Windows|Dark_glass/.test(n)){m.color.set(0x050607);m.opacity=.72;m.roughness=.03;m.transmission=0;m.envMapIntensity=1.4}
      if(/Black_Plastic|front_GL/.test(n)){m.roughness=.3}
      return m},
    ek({flat,yazi,plaka,at,w,g}){const lg=std2(0xffffff,.3,0,{map:bmwTex});flat(new T.CircleGeometry(.049,40),0,lg,0,.930,-1,.008);flat(.17,.053,yazi('420i',1),-.52,.945,-1,.005);
      // makyajlı stop: koyu mercek içinde eğik ince ışık telleri
      g.traverse(m=>{if(m.isMesh&&m.userData.mn=='Light_Emiss'&&new T.Box3().setFromObject(m).max.z<0)m.material=M.tail});
      const f=(x,y)=>at(x,y,-1,.007).toArray();f.n=()=>V(0,0,-1);for(const e of[1,-1]){const tel=(P,q=.007)=>w.add(ribbon(P.map(p=>[p[0]*e,p[1]]),q,f,M.tailOn));
        for(let i=0;i<6;i++){const x=.50+i*.050;tel([[x,.898+i*.002],[x-.012,.868],[x-.045,.826]])}tel([[.33,.872],[.47,.872]],.005);tel([[.35,.858],[.45,.856]],.005)}plaka('BMW 420i',.76,-1);plaka('BMW 420i',.43,1)},
    // makyajlı farın iki eğik ışığı: [dış üst, dış alt ...] (yan, yükseklik)
    drl:[[[.800,.722],[.838,.728],[.785,.632],[.750,.628]],[[.668,.700],[.703,.706],[.655,.618],[.622,.616]]]}};
// eski jantları kaldırıp fotoğraflardakileri takar
const JANT={a6:{sec:(n,m)=>m=='material_2',las:.72},a5:{sec:n=>/^Rims/.test(n)},bmw4:{sec:(n,m)=>/^(Rim_Color|rim_Mat)/.test(m)},bmw5:{sec:n=>/^mesh_4(_|$)/.test(n)}};
// gölgeleyiciler çizimdeki hedefe göre (ton eşlemesiz) arka planda derlenir
const hedefRT=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType}),derle=(a,b,c)=>{ren.setRenderTarget(hedefRT);const p=ren.compileAsync(a,b,c);ren.setRenderTarget(null);return p};
// uzun işler arasında kareye yer aç
const nefes=()=>new Promise(r=>setTimeout(r));
// üçgen ayıkla: at(x,y,z) doğruysa üçgen atılır (ağırlık merkezi araç ekseninde)
function ayikla(m,at){const I=m.geometry.index,p=m.geometry.attributes.position,e=m.matrixWorld.elements,n=p.count,X=new Float32Array(n),Y=new Float32Array(n),Z=new Float32Array(n),out=[];for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);X[i]=e[0]*x+e[4]*y+e[8]*z+e[12];Y[i]=e[1]*x+e[5]*y+e[9]*z+e[13];Z[i]=e[2]*x+e[6]*y+e[10]*z+e[14]}
  const q=I.array;for(let i=0;i<q.length;i+=3){const a=q[i],b=q[i+1],c=q[i+2];if(!at((X[a]+X[b]+X[c])/3,(Y[a]+Y[b]+Y[c])/3,(Z[a]+Z[b]+Z[c])/3))out.push(a,b,c)}if(out.length<q.length){const g=m.geometry.clone();g.boundsTree=null;g.setIndex(out);m.geometry=g}}
async function jantTak(k,w,o,g){const J=JANT[k],b=new T.Box3(),t=new T.Box3(),eski=[],L=[];g.traverse(m=>{if(m.isMesh)L.push(m);if(!m.isMesh||!J.sec(m.name,m.userData.mn||''))return;t.setFromObject(m,true);if(J.las&&t.max.y>.9)return;b.union(t);eski.push(m)});if(!eski.length)return;
  const R0=(b.max.y-b.min.y)/2,cy=(b.max.y+b.min.y)/2,R=J.las?R0*J.las:R0,zs=[b.max.z-R0,b.min.z+R0],xo=min(b.max.x,-b.min.x);
  if(J.las||k=='a5')for(const m of eski)m.visible=false;
  else for(const m of L){const n=m.name,q=m.userData.mn||'';if(!m.geometry.index||!m.visible||k=='bmw5'&&/^mesh_(5|9|7)(_|$)/.test(n)||k=='bmw4'&&/CarPaint|lambert4SG|Chassis|Black_Plastic/.test(q))continue;
    t.setFromObject(m);if(t.min.y>.7)continue;ayikla(m,(x,y,z)=>abs(x)>.55&&zs.some(c=>hypot(z-c,y-cy)<R*1.012));await nefes()}
  for(const z of zs)for(const e of[1,-1]){const j=jant(k,R,k[0]=='a'?null:bmwTex,.1,J.las?{r:R0,en:.235}:null);j.position.set(e*(xo+(J.las?-.004:.010)),cy,z);j.rotation.y=e*PI/2;w.add(j)}}
// ışın sonuçları hesap.json'da hazır; yoksa ağaç kurulup o an hesaplanır
const HESAP=await fetch('hesap.json').then(r=>r.ok?r.json():{}).catch(()=>({})),YENI={};
function isin(k,o,x,y,z,dx,dy,dz){const a=[x,y,z].map(v=>Math.round(v*1e4)).join();let v=HESAP[k]?.[a];if(v!==undefined)return v;
  o.traverse(m=>{if(m.isMesh&&!m.geometry.boundsTree)m.geometry.computeBoundsTree({maxLeafTris:20})});ray.set(V(x,y,z),V(dx,dy,dz));const i=ray.intersectObject(o,true).find(i=>i.object.visible);v=i?Math.round((dy?i.point.y:i.point.z)*1e4)/1e4:null;(HESAP[k]??={})[a]=v;(YENI[k]??={})[a]=v;return v}
async function park(k){const c=CARS[k],g=(await indir(k)).scene,b=new T.Box3().setFromObject(g),q=b.getSize(V()),mid=b.getCenter(V());
  {const L=[];g.traverse(m=>{if(m.isMesh&&!m.geometry.attributes.normal)L.push(m)});for(const m of L){m.geometry.computeVertexNormals();await nefes()}}
  const o=new T.Group(),h=new T.Group();h.add(g);g.position.set(-mid.x,-b.min.y,-mid.z);if(q.x>q.z)h.rotation.y=c.turn??PI/2;else h.rotation.y=c.turn??0;o.add(h);o.scale.setScalar(c.L/max(q.x,q.z));
  g.traverse(m=>{if(!m.isMesh)return;const one=a=>{m.userData.mn=a.name;const z=c.mat(a,a.name,m);z.side=T.DoubleSide;return z};m.material=Array.isArray(m.material)?m.material.map(one):one(m.material);const t=[m.material].flat()[0];m.castShadow=!t.transparent;m.receiveShadow=!t.transparent});
  const w=new T.Group();w.add(o);w.updateMatrixWorld(true);await nefes();
  // yüzeye oturan ışıklar: önden ışın atıp derinliği bul
  for(const P of c.drl||[])for(const e of[1,-1]){const f=(x,y)=>{return [x,y,(isin(k,o,x,y,6,0,0,-1)??2)+.006]};f.n=()=>V(0,0,1);w.add(decal(P.map(p=>[p[0]*e,p[1]]),f,M.drl,.08))}
  if(c.tavan){const N=10,H=[];for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){H.push(isin(k,o,-.6+1.2*i/N,4,-.85+1.5*j/N,0,-1,0)??1.4)}
    const f=(x,z)=>{const u=clamp((x+.6)/1.2*N,0,N-.001),v=clamp((z+.85)/1.5*N,0,N-.001),i=u|0,j=v|0,a=u-i,b=v-j,g=(p,q)=>H[p*(N+1)+q];return [x,lerp(lerp(g(i,j),g(i+1,j),a),lerp(g(i,j+1),g(i+1,j+1),a),b)+.006,z]};f.n=()=>V(0,1,0);w.add(decal(round(c.tavan,.05),f,M.glass,.12))}
  // yön: e=1 ön, e=-1 arka; yüzeyde (yan, yükseklik) noktasının derinliği
  const at=(x,y,e=1,d=.004)=>{return V(x,y,(isin(k,o,x,y,e*6,0,0,-e)??e*2.3)+e*d)};
  const flat=(gw,gh,mat,x,y,e,d=.004)=>{const p=at(x,y,e,d),l=at(x-.05,y,e,d),q=at(x+.05,y,e,d),u=at(x,y+.02,e,d),v=at(x,y-.02,e,d);const X=q.sub(l).normalize().multiplyScalar(e),Y0=u.sub(v).normalize(),Z=X.clone().cross(Y0).normalize(),Y=Z.clone().cross(X);const m=new T.Mesh(typeof gw=='number'?new T.PlaneGeometry(gw,gh):gw,mat);m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));m.position.copy(p);w.add(m);return m};
  const yazi=(t,koyu)=>new T.MeshStandardMaterial({transparent:true,metalness:.1,roughness:.4,color:koyu?0x3c4044:0xffffff,emissive:koyu?0:0x555a5e,map:tex(256,80,g=>{g.fillStyle='#e4e8eb';g.font='600 68px "Segoe UI",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,42)})});
  const plaka=(t,y,e)=>{const p=at(0,y,e,.012);for(const a of[-.24,0,.24])for(const b of[-.05,.05])p.z=e*max(e*p.z,e*at(a,y+b,e,.012).z);const m=new T.Mesh(new T.BoxGeometry(.52,.112,.01),[M.black,M.black,M.black,M.black,plateMat(t),M.black]);if(e<0)m.rotation.y=PI;m.position.copy(p);w.add(m)};
  c.ek?.({at,flat,yazi,plaka,w,o,g});await nefes();
  await jantTak(k,w,o,g);
  const ic=icKur(k,{w,g,o,M,ren});
  const box=new T.Box3().setFromObject(w),hw=(box.max.x-box.min.x)/2-.1;
  w.position.set(c.x,0,YZ);w.rotation.y=c.ry;
  // 1: yalnız ana kamera (içler), 3: zemine gölge düşürenler; 520i içi mesh_32
  w.traverse(m=>{if(!m.isMesh)return;if(m.name=='Interior'||/^mesh_32/.test(m.name))m.layers.set(1);else if(![m.material].flat()[0].transparent)m.layers.enable(3)});
  await derle(w,cam,sc);sc.add(w);
  cars.push({x:c.x,z:YZ,ry:c.ry,L:c.L,hw,k,w,ic,D:{kontak:0,t:99,rpm:0,gaz:0,far:true}})}
const VX=RW/2-.27,VZ=2.4,vit=vitrin();vit.g.position.set(VX,0,VZ);vit.g.rotation.y=-PI/2;vit.tik();sc.add(vit.g);
const EV=ev({ren,hafif:HAFIF});sc.add(EV.g);
// garaj hemen açılır, arabalar indikçe girer
const inen={},TOP=Object.keys(CARS).length,yaz=()=>{const n=cars.length;load.textContent=n<TOP?'Arabalar geliyor… '+n+'/'+TOP+' ('+Object.values(inen).reduce((a,b)=>a+b,0).toFixed(0)+' / 50 MB)':''};
const inis_={},indir=k=>inis_[k]??=new GLTFLoader().loadAsync(CARS[k].f,e=>{inen[k]=e.loaded/1e6;yaz()});let sira=null;
// indirme birlikte, kurma sırayla: ana iş parçacığı uzun süre kilitlenmez
const basla=()=>{for(const k in CARS)indir(k).catch(()=>{});let q=Promise.resolve(),hata=false;for(const k of['bmw4','a5','a6','bmw5'])q=q.then(()=>park(k)).then(()=>{ren.shadowMap.needsUpdate=true;yaz()}).catch(e=>{hata=true;console.error('araba',k,e.stack||e)});sira=q.then(()=>{pis.basla();if(hata)load.textContent='Bir araba yüklenemedi, sayfayı yenile.'})};
let geldiOk;const geldi=new Promise(r=>geldiOk=r);

/* ---------- Görüntü ---------- */
const comp=new EffectComposer(ren,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}));comp.addPass(new RenderPass(sc,cam));const bloom=new UnrealBloomPass(new T.Vector2(4,4),.16,.75,1.0);comp.addPass(bloom);{const op=new OutputPass();op.material.fragmentShader=op.material.fragmentShader.replace(/}\s*$/,'  float gr=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));gl_FragColor.rgb+=(gr-.5)/200.;\n}');comp.addPass(op)} // titreşim: karanlıkta bant olmasın

function size(){const w=innerWidth,h=innerHeight;ren.setSize(w,h);comp.setPixelRatio(min(devicePixelRatio,HAFIF?1.5:2));comp.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?68:52;cam.updateProjectionMatrix();gy.boyut();EV.ay.boyut()}addEventListener('resize',size);size();

/* ---------- Yürüme ---------- */
let ay=0,P=V(0,1.62,5.2),yaw=0,pit=-.16,fly=null,orb=false,orbA=0,target='bmw4',lights=true;const keys={},joy=[0,0];
const on3=k=>[V(YER[k][0]+(k=='bmw5'?1.7:k=='a6'?.5:-1.5),1.4,4.5),V(YER[k][0],.6,.2)];
const views=[...['a6','bmw4','bmw5'].map(k=>()=>on3(k)),()=>[V(0,1.62,5.75),V(0,.55,-1)],
  ()=>[V(VX-.56,1.22,VZ),V(VX,1.12,VZ)],...[-1,0,1].map(i=>()=>[V(VX-.235,1.165,VZ+i*.165),V(VX-.05,1.122,VZ+i*.165)])];views.push(()=>[V(-1.6,F+1.62,5.5),V(2.4,F+1.75,-8)],()=>on3('a5'));const ARAC=['a6','bmw4','bmw5'];ARAC[9]='a5';let goz=1.62,saatSira=0;const perde=document.getElementById('perde');
const aim=(p,t)=>{const d=t.clone().sub(p);return [Math.atan2(-d.x,-d.z),Math.atan2(d.y,hypot(d.x,d.z))]};
function go(i){if(oturan){inis();setTimeout(()=>go(i),800);return}const[p,t]=views[i]();
  if(abs(p.y-P.y)>1.9){perde.className='kapali';setTimeout(()=>{setOrb(false);fly=null;P.copy(p);ay=i==8?F:0;goz=i>3&&i<8?p.y:1.62;[yaw,pit]=aim(p,t);if(ARAC[i])target=ARAC[i];perde.className=''},380);return}goz=p.y<1.3&&i>3?p.y:1.62;ay=i==8?F:0;const[a,b]=aim(p,t);let da=(a-yaw)%(2*PI);if(da>PI)da-=2*PI;if(da<-PI)da+=2*PI;fly={t:0,p0:P.clone(),p1:p,y0:yaw,y1:yaw+da,b0:pit,b1:b};if(ARAC[i])target=ARAC[i];setOrb(false)}
const hedef=()=>cars.find(c=>c.k==target);
function setOrb(v){v=v&&!!hedef()&&ay<.1;orb=v;tur.setAttribute('aria-pressed',v);if(v){const c=hedef();orbA=Math.atan2(P.x-c.x,P.z-c.z);fly=null}}
const tur=document.getElementById('tur'),far=document.getElementById('far');[b1,b2,b3,b4].forEach((b,i)=>b.onclick=()=>go(i));b0.onclick=()=>{saatSira=0;go(9)};tur.onclick=()=>{goz=1.62;setOrb(!orb)};b5.onclick=()=>{go(4+saatSira);saatSira=(saatSira+1)%4};[b1,b2,b3,b4].forEach(b=>b.addEventListener('click',()=>saatSira=0));b6.onclick=()=>{saatSira=0;go(8)};
function setL(v){lights=v;far.setAttribute('aria-pressed',v);U.far.value=v?1:0;M.drl.emissiveIntensity=v?4:.03;M.drl.color.set(v?0xffffff:0x6a6f75);M.tailOn.emissiveIntensity=v?3.2:.1;M.tail.emissiveIntensity=v?.5:.03;M.refl.emissiveIntensity=v?.3:.02;M.blue.emissiveIntensity=v?1.6:.05;ortam()}far.onclick=()=>setL(!lights);
addEventListener('keydown',e=>{keys[e.code]=1;if(/Arrow|Space/.test(e.code)&&e.target.tagName!='BUTTON')e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
let drag=null;const cv=ren.domElement;cv.onpointerdown=e=>{drag=[e.pointerId,e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);fly=null};cv.onpointermove=e=>{if(!drag||drag[0]!=e.pointerId)return;const s=.0036;yaw+=(e.clientX-drag[1])*s;pit=clamp(pit+(e.clientY-drag[2])*s,-1.3,1.2);drag=[e.pointerId,e.clientX,e.clientY];if(orb)setOrb(false)};cv.onpointerup=cv.onpointercancel=()=>drag=null;
const J=document.getElementById('joy'),K=J.firstElementChild;J.onpointerdown=J.onpointermove=e=>{if(e.type=='pointerdown')J.setPointerCapture(e.pointerId);if(!J.hasPointerCapture(e.pointerId))return;const r=J.getBoundingClientRect();let x=(e.clientX-r.left-58)/42,y=(e.clientY-r.top-58)/42;const l=max(1,hypot(x,y));joy[0]=x/l;joy[1]=y/l;K.style.transform=`translate(${joy[0]*36}px,${joy[1]*36}px)`};J.onpointerup=J.onpointercancel=()=>{joy[0]=joy[1]=0;K.style.transform=''};
function carp(x,z){if(ay>1)return false;if(x>VX-.28&&abs(z-VZ)<.55)return true;for(const c of cars){const a=c.ry,dx=x-c.x,dz=z-c.z;if(abs(dx*cos(a)-dz*sin(a))<c.hw+.32&&abs(dx*sin(a)+dz*cos(a))<c.L/2+.3)return true}return x<-7.2&&z<-2.4&&z>-5.4}
function yuru(dx,dz){const dene=(x,z)=>{const y=zemin(x,z,ay);if(y===null||carp(x,z)&&!carp(P.x,P.z))return false;P.x=x;P.z=z;ay=y;return true};dene(P.x+dx,P.z+dz)||(dx&&dene(P.x+dx,P.z))||(dz&&dene(P.x,P.z+dz))}
const SES=sesKur();let ses=true,yol=0;try{ses=localStorage.getItem('garaj-ses')!='0'}catch{}
const $=i=>document.getElementById(i),sesYaz=()=>{$('b7').setAttribute('aria-pressed',ses);SES.ac(ses)};sesYaz();$('b7').onclick=()=>{ses=!ses;sesYaz();try{localStorage.setItem('garaj-ses',ses?1:0)}catch{}};
for(const t of['pointerdown','keydown'])addEventListener(t,()=>SES.uyan(),{passive:true});
const adim=()=>SES.adim(ay>F-.3?'ev':ay>.05?'merdiven':'garaj');
/* ---------- Arabaya binme, kontak, motor, lambalar ---------- */
let oturan=null,donus=null,lamba=1,lambaH=1;const ARA=k=>cars.find(c=>c.k==k);
const yakin=()=>{if(ay>.1)return null;let e=null,m=1.75;for(const c of cars){const a=c.ry,dx=P.x-c.x,dz=P.z-c.z,x=dx*cos(a)-dz*sin(a),z=dx*sin(a)+dz*cos(a),d=hypot(max(0,abs(x)-c.hw),max(0,abs(z)-c.L*.32));if(d<m){m=d;e=c}}return e};
function karart(f){perde.className='kapali';setTimeout(()=>{f();perde.className=''},380)}
function bin(k){const c=typeof k=='string'?ARA(k):yakin();if(!c||oturan)return;SES.kapi(c.k);karart(()=>{setOrb(false);fly=null;donus=[P.clone(),yaw,pit];oturan=c;c.ic.icerde(true);yaw=c.ry+PI;pit=-.13;cam.fov=innerWidth<innerHeight?74:62;cam.updateProjectionMatrix();panel()})}
function inis(){if(!oturan)return;const c=oturan;SES.kapi(c.k);karart(()=>{oturan=null;c.ic.icerde(false);[P,yaw,pit]=[donus[0],donus[1],donus[2]];size();panel()})}
function kontak(n){const c=oturan;if(!c)return;c.D.kontak=n;c.D.t=0;SES.kontak(c.k,n);panel()}
function lambalar(v){lambaH=v?1:0;SES.dugme();panel()}
function panel(){const o=oturan,y=o?null:yakin();document.body.classList.toggle('icerde',!!o);$('bin').hidden=!o&&!y;$('bin').firstChild.textContent=o?'İn':'Arabaya bin';$('kon').hidden=$('mot').hidden=!o;if(o){$('kon').setAttribute('aria-pressed',o.D.kontak>0);$('mot').setAttribute('aria-pressed',o.D.kontak==2);$('mot').firstChild.textContent=o.D.kontak==2?'Motoru durdur':'Motoru çalıştır'}$('lam').setAttribute('aria-pressed',lambaH>0)}
$('bin').onclick=()=>oturan?inis():bin();$('kon').onclick=()=>kontak(oturan.D.kontak?0:1);$('mot').onclick=()=>kontak(oturan.D.kontak==2?0:2);$('lam').onclick=()=>lambalar(!lambaH);
addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey)return;if(e.code=='KeyE')oturan?inis():bin();if(e.code=='KeyL')lambalar(!lambaH);if(e.code=='KeyF')setL(!lights);if(e.code=='KeyN')b7.click();if(!oturan){const t={Digit1:b1,Digit2:b0,Digit3:b2,Digit4:b3,Digit5:b4,Digit6:b5,Digit7:b6,KeyO:tur}[e.code];t?.click()}if(oturan&&e.code=='KeyK')kontak(oturan.D.kontak?0:1);if(oturan&&e.code=='KeyM')kontak(oturan.D.kontak==2?0:2)});
// motor devri: marş 0,75 sn, ilk ateşleme, soğuk rölantiden normale iniş
function motor(D,dt){D.t+=dt;let h=0;if(D.kontak==2)h=D.t<.75?230+40*sin(D.t*38):D.t<1.15?1350:lerp(1080,760,smooth(1.2,9,D.t))+D.gaz*3300;const hz=D.kontak!=2?2.6:h>D.rpm?(D.t<1.2?9:5):2.3;D.rpm+=(h-D.rpm)*(1-Math.exp(-dt*hz));if(D.kontak==2&&D.t>2)D.rpm+=(sin(D.t*7.3)*12+sin(D.t*3.1)*15)*dt;if(D.kontak!=2&&D.rpm<8)D.rpm=0}
// lamba şalteri: ışıklar kısılır, yansıma haritası lamba/far durumuna göre değişir, göz karanlığa yavaş alışır
const lambaIs=[],lambaMat=[];let uyum=0,haritalar=null;sc.traverse(o=>{if(o.isSpotLight)lambaIs.push([o,o.intensity])});lambaMat.push([led,led.color.clone()]);
function ortam(){const m=haritalar?.[lamba>.5?0:lights?1:2];if(m)sc.environment=m}
function lambaTik(dt){uyum+=((lambaH?0:1)-uyum)*(1-Math.exp(-dt*(lambaH?4:.7)));if(lamba==lambaH&&lambaTik.n)return;lambaTik.n=1;lamba+=(lambaH-lamba)*(1-Math.exp(-dt*12));if(abs(lamba-lambaH)<.004)lamba=lambaH;U.lam.value=lamba;for(const[l,i]of lambaIs)l.intensity=i*lamba;for(const[m,c]of lambaMat)m.color.copy(c).multiplyScalar(max(.004,lamba));ortam()}
// üç ortam haritası: lamba açık (açılışta), karanlık+far ve karanlık (sonraki karelerde)
const S0=sonda(ren,sc,HAFIF),HAL=[[1,1],[0,1],[0,0]];haritalar=[];
function haritaCek(n){const[l,f]=HAL[n],g=gy.material.uniforms.guc,eski=[U.lam.value,U.far.value,g.value,hemi.intensity,led.color.clone()],W=cars.map(c=>c.w.visible);g.value=0;cars.forEach(c=>c.w.visible=false);U.lam.value=l;U.far.value=f;for(const[x,i]of lambaIs)x.intensity=i*l;hemi.intensity=l?.9:.11;led.color.copy(lambaMat[0][1]).multiplyScalar(max(.004,l));
  haritalar[n]=S0.cek();[U.lam.value,U.far.value,g.value,hemi.intensity]=eski;led.color.copy(eski[4]);for(const[x,i]of lambaIs)x.intensity=i*lamba;cars.forEach((c,i)=>c.w.visible=W[i]);ortam()}
let hk=0;function haritaTik(){if(haritalar.length<3&&++hk%8==0)haritaCek(haritalar.length)}
let panelT=0;
let last=performance.now();const vel=V();
function tick(now){const dt=min(.05,(now-last)/1000);last=now;
  const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy[1],s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy[0];
  if(f||s){fly=null;goz=1.62;if(orb)setOrb(false)}
  for(const c of cars){motor(c.D,dt);c.D.gaz+=((oturan==c&&c.D.kontak==2&&f>0?1:0)-c.D.gaz)*(1-Math.exp(-dt*6));c.D.far=lights;c.ic.tik(dt,c.D,oturan==c)}if(yedek&&sc.children.filter(o=>o.isPointLight).length>3){sc.remove(...yedek);yedek=null}lambaTik(dt);SES.tik(dt,{oturan:oturan?.k,D:oturan?.D,kat:ay,lamba});if((panelT+=dt)>.25){panelT=0;panel()}
  if(oturan){const c=oturan;c.w.updateMatrixWorld();P.copy(c.ic.goz).applyMatrix4(c.w.matrixWorld)}
  else if(orb){const c=hedef();orbA+=dt*.28;const p=V(c.x+sin(orbA)*3.6,1.45,c.z+cos(orbA)*4.3);p.x=clamp(p.x,-RW/2+.5,RW/2-.5);P.lerp(p,1-Math.exp(-dt*3));const[a,b]=aim(P,V(c.x,.6,c.z));yaw=a;pit=b}
  else if(fly){fly.t=min(1,fly.t+dt/1.1);const t=smooth(0,1,fly.t);P.lerpVectors(fly.p0,fly.p1,t);yaw=lerp(fly.y0,fly.y1,t);pit=lerp(fly.b0,fly.b1,t);if(fly.t>=1)fly=null}
  else{const sp=(keys.ShiftLeft||keys.ShiftRight?3.4:1.7),l=max(1,hypot(f,s));const t=V((s*cos(yaw)-f*sin(yaw))/l*sp,0,(-s*sin(yaw)-f*cos(yaw))/l*sp);vel.lerp(t,1-Math.exp(-dt*12));const ox=P.x,oz=P.z;yuru(vel.x*dt,vel.z*dt);const d=hypot(P.x-ox,P.z-oz);yol+=d;if(!(f||s))yol=min(yol,.45);if(yol>(sp>2?.95:.70)){yol=0;adim()}}
  P.y=orb||fly||oturan?P.y:lerp(P.y,ay+goz,1-Math.exp(-dt*(ay>.02?11:3.2)));vit.tik();pis.tik(2);haritaTik();cam.position.copy(P);cam.rotation.set(pit,yaw,0,'YXZ');kat();cam.updateMatrixWorld();for(const r of[gy,EV.ay])r.ciz?.(ren,sc,cam);comp.render()}
// hangi kattaysak onun ışığı ve yansıması
function kat(){const y=cam.position.y,u=smooth(2.6,F+1.2,y),ust=y>F+.4;hemi.intensity=lerp(lerp(.11,.9,lamba),.10,u);EV.isik(u);EV.sh.visible=EV.ay.visible=y>2.2;gy.visible=y<F;ren.toneMappingExposure=lerp(1.25+uyum*.8,1.5,u);for(const c of cars)c.w.visible=!ust||cam.position.x<-5.5}
// #kam=x,y,z,tx,ty,tz : sabit bakış (deneme için)
const h=location.hash.match(/^#kam=(.+)$/);{const p=new T.PMREMGenerator(ren);sc.environment=p.fromScene(new T.Scene()).texture}
await derle(sc,cam);haritaCek(0);load.className='kose';yaz();basla();sira.then(geldiOk);
if(h){await geldi;while(!pis.bitti())pis.tik(4);const L=h[1].split(';'),n=L.length>1?2:1,w=Math.floor(innerWidth/n),q=Math.floor(innerHeight/Math.ceil(L.length/n)),c=document.createElement('canvas');c.width=innerWidth;c.height=innerHeight;c.style='position:fixed;inset:0;z-index:9';document.body.append(c);const x=c.getContext('2d');ren.setPixelRatio(1);ren.setSize(w,q);comp.setPixelRatio(1);comp.setSize(w,q);cam.aspect=w/q;cam.fov=42;cam.updateProjectionMatrix();
  ren.shadowMap.needsUpdate=true;L.forEach((v,k)=>{const a=v.split(',').map(Number);cam.position.set(a[0],a[1],a[2]);cam.lookAt(a[3],a[4],a[5]);cam.updateMatrixWorld();kat();comp.render();x.drawImage(ren.domElement,(k%n)*w,Math.floor(k/n)*q)})}
else ren.setAnimationLoop(tick);
// deneme kolu: __g.bin('a6'), __g.kontak(2), __g.lambalar(0), __g.bak(yaw,pit), __g.git(x,y,z,tx,ty,tz)
window.__g={sc,ren,gy,yeniHesap:YENI,HESAP,bin,inis,kontak,lambalar,go,cars,geldi,bak(y,p){yaw=(oturan?oturan.ry+PI:0)+y;pit=p},git(x,y,z,tx,ty,tz){const p=V(x,y,z);[yaw,pit]=aim(p,V(tx,ty,tz));P.copy(p);ay=y>F?(y>MY?MY:F):0;goz=y-ay;fly=null}};
ren.shadowMap.needsUpdate=true;
