import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {computeBoundsTree,acceleratedRaycast} from 'three-mesh-bvh';
import {vitrin} from './saatler.js?v=2';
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
  mesh:std({color:0x33363a,roughness:.28,metalness:.6}), tire:std({color:0x0c0c0d,roughness:.85}), disc:std({color:0x8d9093,roughness:.35,metalness:1}), red:std({color:0xa80d10,roughness:.35}),
  lampIn:std({color:0x1b1e22,roughness:.18,metalness:.75}), drl:std({color:0xffffff,emissive:0xf1f6ff,emissiveIntensity:5}), blue:std({color:0x2a5cff,emissive:0x1c4dff,emissiveIntensity:1.6}),
  tail:new T.MeshPhysicalMaterial({color:0x5a0206,emissive:0x9a0008,emissiveIntensity:.55,roughness:.1,clearcoat:1,side:T.DoubleSide}), tailOn:std({color:0xff1a1a,emissive:0xff0a10,emissiveIntensity:4}), refl:std({color:0x8a070b,emissive:0x5a0004,emissiveIntensity:.4,roughness:.3})
};
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const plateMat=t=>std({roughness:.35,map:tex(512,112,(g,w,h)=>{g.fillStyle='#0b0c0d';g.fillRect(0,0,w,h);g.strokeStyle='#8b8f93';g.lineWidth=4;g.strokeRect(5,5,w-10,h-10);g.fillStyle='#eceae4';g.font='700 66px "Segoe UI",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+4)})});
const bmwTex=tex(256,256,(g)=>{const c=128;g.fillStyle='#0b0c0e';g.beginPath();g.arc(c,c,127,0,7);g.fill();g.strokeStyle='#cfd3d6';g.lineWidth=6;g.beginPath();g.arc(c,c,123,0,7);g.stroke();
  for(let i=0;i<4;i++){g.fillStyle=i%2?'#f4f5f6':'#1c69d4';g.beginPath();g.moveTo(c,c);g.arc(c,c,76,PI+i*PI/2,PI*1.5+i*PI/2);g.fill()}g.beginPath();g.arc(c,c,77,0,7);g.stroke();
  g.fillStyle='#f4f5f6';g.font='700 44px "Segoe UI",Arial';g.textAlign='center';g.textBaseline='middle';[['B',-.62],['M',0],['W',.62]].forEach(([s,a])=>{g.save();g.translate(c,c);g.rotate(a);g.fillText(s,0,-98);g.restore()})});

/* ---------- Sahne ---------- */
const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(min(devicePixelRatio,2));ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.3;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
document.body.prepend(ren.domElement);
const sc=new T.Scene();sc.background=new T.Color(0x0c0d0f);const cam=new T.PerspectiveCamera(52,1,.05,60);
const RW=16.5,RD=12.5,RH=3.5;
const led=new T.MeshBasicMaterial({color:new T.Color(3.2,3.3,3.5)}),warm=new T.MeshBasicMaterial({color:new T.Color(2.6,.55,.28)});
function room(env){const g=new T.Group();const warm=new T.MeshBasicMaterial({color:env?new T.Color(.7,.16,.08):new T.Color(2.6,.55,.28)});
  const wall=new T.MeshStandardMaterial({color:0x4a4e55,roughness:.7}),ceil=new T.MeshStandardMaterial({color:0x141518,roughness:.9}),slat=new T.MeshStandardMaterial({color:0x1a1c1f,roughness:.5,metalness:.3});
  const add=(w,h,d,x,y,z,m)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.receiveShadow=true;g.add(b);return b};
  add(RW,RH,.1,0,RH/2,-RD/2,wall);add(RW,RH,.1,0,RH/2,RD/2,wall);add(.1,RH,RD,-RW/2,RH/2,0,wall);add(.1,RH,RD,RW/2,RH/2,0,wall);add(RW,.1,RD,0,RH,0,ceil);
  // petek LED tavan
  const R=.92,bar=new T.BoxGeometry(R*.93,.03,env?.09:.045);for(let c=-5;c<=5;c++)for(let r=-2;r<=2;r++){const cx=c*R*1.5,cz=r*R*1.732+(c&1?R*.866:0);if(abs(cx)>6.7||abs(cz)>4.6)continue;
    for(let i=0;i<(3);i++){const a=i*PI/3+PI/6,m=new T.Mesh(bar,led);m.position.set(cx+cos(a)*R*.866,RH-.09,cz+sin(a)*R*.866);m.rotation.y=-a+PI/2;g.add(m)}}
  for(let i=0;i<59;i++){const x=-RW/2+.2+i*.274;add(.09,RH-.5,.06,x,RH/2-.1,-RD/2+.09,slat)}
  add(RW-.3,.03,.03,0,RH-.28,-RD/2+.14,warm);add(RW-.3,.03,.03,0,.12,-RD/2+.14,warm);
  // yan duvar ışıkları
  for(const s of[1,-1])for(const z of[-3.6,-1.2,1.2,3.6]){add(.05,2.2,.05,s*(RW/2-.08),1.6,z,led)}
  // garaj kapısı (ön duvar)
  for(let i=0;i<7;i++)add(6.4,.40,.06,0,.24+i*.42,RD/2-.08,slat);
  // dolap ve lastik rafı
  const cab=new T.MeshStandardMaterial({color:0x8f1a12,roughness:.35,metalness:.3}),st=new T.MeshStandardMaterial({color:0xb9bdc2,roughness:.3,metalness:.9});
  add(.6,.95,2.4,-RW/2+.38,.5,3.9,cab);add(.66,.05,2.46,-RW/2+.38,1,3.9,st);for(let i=0;i<4;i++)for(let j=0;j<3;j++)add(.02,.02,.5,-RW/2+.69,.25+i*.2,3.1+j*.8,st);
  return g}
sc.add(room());
{const p=new T.PMREMGenerator(ren),e=new T.Scene();e.add(room(1));const l=new T.PointLight(0xffffff,12);l.position.set(0,2.8,0);e.add(l);const f=new T.Mesh(new T.PlaneGeometry(RW,RD),new T.MeshStandardMaterial({color:0x1d1f22,roughness:.8}));f.rotation.x=-PI/2;e.add(f);
 // yumuşak kutu ışıklar: boyada uzun parlamalar
 for(const s of[1,-1]){const m=new T.Mesh(new T.PlaneGeometry(9,.55),new T.MeshBasicMaterial({color:new T.Color(3,3.1,3.3),side:T.DoubleSide}));m.position.set(s*5.6,2.5,0);m.rotation.y=-s*PI/2;e.add(m)}
 {const m=new T.Mesh(new T.PlaneGeometry(9,.7),new T.MeshBasicMaterial({color:new T.Color(1.6,1.65,1.75),side:T.DoubleSide}));m.position.set(0,2.2,5.6);m.rotation.y=PI;e.add(m)}e.position.y=-1;sc.environment=p.fromScene(e,.012).texture}
// zemin: altta ayna kopyası
const fl=new T.Mesh(new T.PlaneGeometry(RW,RD),new T.MeshStandardMaterial({color:0x33363a,roughness:.62,metalness:.1,transparent:true,opacity:.86,envMapIntensity:.45}));fl.rotation.x=-PI/2;fl.receiveShadow=true;fl.renderOrder=2;sc.add(fl);
const ln=new T.MeshBasicMaterial({color:0x9aa0a6});for(const x of[-5.7,-1.9,1.9,5.7]){const m=new T.Mesh(new T.PlaneGeometry(.07,5.6),ln);m.rotation.x=-PI/2;m.position.set(x,.002,-.6);m.renderOrder=3;sc.add(m)}
sc.add(new T.HemisphereLight(0xdfe8f2,0x2a2c30,1.0));
for(const[x,z]of[[-3.9,1.2],[0,1.2],[3.9,1.2]]){const l=new T.SpotLight(0xf4f7ff,30,9,1.0,.8,1.6);l.position.set(x,RH-.15,z);l.target.position.set(x,0,z-1.2);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=6;sc.add(l,l.target)}
// temas gölgesi
const shT=tex(256,512,(g,w,h)=>{const r=g.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,'rgba(0,0,0,.95)');r.addColorStop(.62,'rgba(0,0,0,.8)');r.addColorStop(1,'rgba(0,0,0,0)');g.translate(w/2,h/2);g.scale(w/2,h/2);g.fillStyle=r;g.fillRect(-1,-1,2,2)});
const cars=[],beams=[];
T.BufferGeometry.prototype.computeBoundsTree=computeBoundsTree;T.Mesh.prototype.raycast=acceleratedRaycast;
const ray=new T.Raycaster();ray.firstHitOnly=true;
// Boya: cila katmanlı metalik
const lak=(color,metalness,roughness)=>new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25});
const std2=(color,roughness=.4,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
const koyuCam=new T.MeshStandardMaterial({color:0x050608,roughness:.03,metalness:.2,transparent:true,opacity:.8,envMapIntensity:1.4});
const load=document.getElementById('load');
const CARS=window.CARS={
  a6:{f:'model/a6.glb',L:4.939,x:-3.9,ry:.12,turn:PI,by:['2021 Audi A6 40 TFSI Quattro (Updated Edition)','DisneyCars / Mona x Supercars','CC BY','https://sketchfab.com/3d-models/audi-a6-55-tfsi-quattro-c8-04925f2cea0c4090a58d13d88e3f16d9'],
    mat(m,n){if(n=='Metallic')return this.p??=lak(0x90969e,.7,.34);if(n=='Translucent')return koyuCam;if(n=='material_6'){m.roughness=.3}return m},
    ek({at,w,plaka}){
      // yatay çıtaların önüne petek ızgara
      const X=9,Y=5,H=[];for(let i=0;i<=X;i++)for(let j=0;j<=Y;j++){let z=-9;for(let k=0;k<5;k++)z=max(z,at(-.5+i/X,clamp(.32+.36*j/Y+(k-2)*.012,.3,.7),1,0).z);H.push(z)}
      const D=d=>{const f=(x,y)=>{const u=clamp((x+.5)*X,0,X-.001),v=clamp((y-.32)/.36*Y,0,Y-.001),i=u|0,j=v|0,a=u-i,b=v-j,g=(p,q)=>H[p*(Y+1)+q];return [x,y,lerp(lerp(g(i,j),g(i+1,j),a),lerp(g(i,j+1),g(i+1,j+1),a),b)+d]};f.n=()=>V(0,0,1);return f};
      const P=round([[-.415,.708],[.415,.708],[.532,.595],[.438,.295],[-.438,.295],[-.532,.595]],.03);w.add(decal(P,D(.004),M.gap,.1));
      const ic=(x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!=(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
      const hx=.052,hy=.030;for(let q=0;q<20;q++)for(let c=-10;c<=10;c++){const x=c*hx*1.5,y=.27+q*hy*1.55+(c&1?hy*.775:0);if(!ic(x*1.06,y+.016)||!ic(x*1.06,y-.016))continue;const K=[];for(let i=0;i<6;i++)K.push([x+cos(i*PI/3)*hx*.93,y+sin(i*PI/3)*hy*.84]);w.add(ribbon(K,.009,D(.011),M.mesh,1))}
      const z=D(.03)(0,.64)[2];for(let i=0;i<4;i++){const m=new T.Mesh(new T.TorusGeometry(.056,.0068,12,44),M.chrome);m.position.set((i-1.5)*.0855,.64,z+(i%2)*.004);w.add(m)}
      plaka('AUDI A6',.47,1);plaka('AUDI A6',.80,-1)},
    drl:[[[.56,.668],[.79,.662],[.875,.692],[.875,.704],[.79,.676],[.56,.680]],[[.76,.682],[.775,.684],[.80,.722],[.785,.720]],[[.81,.692],[.825,.695],[.85,.728],[.835,.726]]],
    // panoramik siyah cam tavan: (yan, boy) üstten
    tavan:[[-.50,.52],[.50,.52],[.54,-.75],[-.54,-.75]]},
  bmw5:{f:'model/bmw5.glb',L:5.060,x:3.9,ry:-.12,by:['2023 BMW I5 M60','Nazh Design','CC BY','https://sketchfab.com/3d-models/2023-bmw-i5-m60-207fd872d28b4cafa7fefe061ae98e26'],
    mat(m,n,o){const k=+(o.name.match(/mesh_(\d+)/)||[0,-1])[1],c=this.c??={};if(k==24||k==25)o.visible=false;
      return c[k]??=(k==9?lak(0x050b24,.55,.24):k<=3?M.drl:k==4?std2(0x0b0b0d,.25,.7):k==5?M.tire:k==6?M.black:k==7?M.matte:k==8?M.lampIn:k==10||k==15||k==26?M.gloss:k==11?M.lampIn:k==12?M.dark:k==14||k==16?M.chrome:k==13||k==20?M.tail:k==27?M.tailOn:k==19||k==29?M.disc:[21,23].includes(k)?koyuCam:k==22?M.glass:k==28?M.black:k==30||k==31?M.dark:k==32?std2(0x3a2a22,.6):M.black)},
    ek({g,flat,yazi,plaka,w}){ // i5 / M60 yazılarını kaldır
      const v=V(),iw=w.matrixWorld.clone().invert();w.updateMatrixWorld(true);g.traverse(m=>{if(!m.isMesh)return;const k=+(m.name.match(/mesh_(\d+)/)||[0,-1])[1];if([9,20,21,22,23,27,7,8,32].includes(k))return;const I=m.geometry.index,p=m.geometry.attributes.position,out=[];for(let i=0;i<I.count;i+=3){v.set(0,0,0);for(let j=0;j<3;j++)v.add(V().fromBufferAttribute(p,I.getX(i+j)));v.divideScalar(3).applyMatrix4(m.matrixWorld);const x=abs(v.x);if(v.z<-2.15&&x>.36&&x<.80&&v.y>.925&&v.y<1.02)continue;out.push(I.getX(i),I.getX(i+1),I.getX(i+2))}if(out.length<I.count){m.geometry.setIndex(out);m.geometry.computeBoundsTree()}});
      const lg=std2(0xffffff,.3,0,{map:bmwTex});flat(new T.CircleGeometry(.041,40),0,lg,0,.96,-1,.006);flat(.2,.063,yazi('520i'),-.54,.965,-1,.005);plaka('BMW 520i',.79,-1);plaka('BMW 520i',.50,1)},
    drl:[[[.835,.755],[.853,.757],[.835,.690],[.817,.688]],[[.70,.735],[.718,.737],[.700,.668],[.682,.666]]]},
  bmw4:{f:'model/bmw4.glb',L:4.768,x:0,ry:0,by:['2021 BMW 430i xDrive Coupé','Ddiaz Design','CC BY-NC-SA','https://sketchfab.com/3d-models/2021-bmw-430i-xdrive-coupe-4-series-3d507e8432494480b31bdc0dcdcf51d5'],
    mat(m,n){const P=this.p??=lak(0x767e85,.45,.33);
      if(/CarPaint|lambert13SG/.test(n))return P;
      if(/caliper/.test(n))return M.red; if(/^Rim_Color|rim_Mat/.test(n)){m.color.set(0x0a0a0b);m.roughness=.22;m.metalness=.6;m.envMapIntensity=1.4}
      if(/Windows|Dark_glass/.test(n)){m.color.set(0x050607);m.opacity=.72;m.roughness=.03;m.transmission=0;m.envMapIntensity=1.4}
      if(/Black_Plastic|front_GL/.test(n)){m.roughness=.3}
      return m},
    ek({flat,yazi,plaka}){const lg=std2(0xffffff,.3,0,{map:bmwTex});flat(new T.CircleGeometry(.041,40),0,lg,0,.925,-1,.006);flat(.19,.06,yazi('420i'),-.52,.925,-1,.005);plaka('BMW 420i',.76,-1);plaka('BMW 420i',.43,1)},
    // makyajlı farın iki eğik ışığı: [dış üst, dış alt ...] (yan, yükseklik)
    drl:[[[.800,.722],[.838,.728],[.785,.632],[.750,.628]],[[.668,.700],[.703,.706],[.655,.618],[.622,.616]]]}};
async function park(k){const c=CARS[k],g=(await new GLTFLoader().loadAsync(c.f,e=>{inen[k]=e.loaded/1e6;yaz()})).scene,b=new T.Box3().setFromObject(g),q=b.getSize(V()),mid=b.getCenter(V());
  g.traverse(m=>{if(m.isMesh&&!m.geometry.attributes.normal)m.geometry.computeVertexNormals()});
  const o=new T.Group(),h=new T.Group();h.add(g);g.position.set(-mid.x,-b.min.y,-mid.z);if(q.x>q.z)h.rotation.y=c.turn??PI/2;else h.rotation.y=c.turn??0;o.add(h);o.scale.setScalar(c.L/max(q.x,q.z));
  g.traverse(m=>{if(!m.isMesh)return;const one=a=>{const z=c.mat(a,a.name,m);z.side=T.DoubleSide;return z};m.material=Array.isArray(m.material)?m.material.map(one):one(m.material);const t=[m.material].flat()[0];m.castShadow=!t.transparent;m.receiveShadow=!t.transparent});
  const w=new T.Group();w.add(o);w.updateMatrixWorld(true);g.traverse(m=>{if(m.isMesh&&m.visible)m.geometry.computeBoundsTree({maxLeafTris:20})});
  // yüzeye oturan ışıklar: önden ışın atıp derinliği bul
  for(const P of c.drl||[])for(const e of[1,-1]){const f=(x,y)=>{ray.set(V(x,y,6),V(0,0,-1));const i=ray.intersectObject(o,true).find(i=>i.object.visible);return [x,y,(i?i.point.z:2)+.006]};f.n=()=>V(0,0,1);w.add(decal(P.map(p=>[p[0]*e,p[1]]),f,M.drl,.08))}
  if(c.tavan){const N=10,H=[];for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){ray.set(V(-.6+1.2*i/N,4,-.85+1.5*j/N),V(0,-1,0));const h=ray.intersectObject(o,true)[0];H.push(h?h.point.y:1.4)}
    const f=(x,z)=>{const u=clamp((x+.6)/1.2*N,0,N-.001),v=clamp((z+.85)/1.5*N,0,N-.001),i=u|0,j=v|0,a=u-i,b=v-j,g=(p,q)=>H[p*(N+1)+q];return [x,lerp(lerp(g(i,j),g(i+1,j),a),lerp(g(i,j+1),g(i+1,j+1),a),b)+.006,z]};f.n=()=>V(0,1,0);w.add(decal(round(c.tavan,.05),f,M.glass,.12))}
  // yön: e=1 ön, e=-1 arka; yüzeyde (yan, yükseklik) noktasının derinliği
  const at=(x,y,e=1,d=.004)=>{ray.set(V(x,y,e*6),V(0,0,-e));const i=ray.intersectObject(o,true).find(i=>i.object.visible);return V(x,y,(i?i.point.z:e*2.3)+e*d)};
  const flat=(gw,gh,mat,x,y,e,d=.004)=>{const p=at(x,y,e,d),l=at(x-.05,y,e,d),q=at(x+.05,y,e,d),u=at(x,y+.02,e,d),v=at(x,y-.02,e,d);const X=q.sub(l).normalize().multiplyScalar(e),Y0=u.sub(v).normalize(),Z=X.clone().cross(Y0).normalize(),Y=Z.clone().cross(X);const m=new T.Mesh(typeof gw=='number'?new T.PlaneGeometry(gw,gh):gw,mat);m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));m.position.copy(p);w.add(m);return m};
  const yazi=(t)=>new T.MeshStandardMaterial({transparent:true,metalness:.1,roughness:.4,color:0xffffff,emissive:0x555a5e,map:tex(256,80,g=>{g.fillStyle='#e4e8eb';g.font='600 68px "Segoe UI",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,42)})});
  const plaka=(t,y,e)=>{const p=at(0,y,e,.012),m=new T.Mesh(new T.BoxGeometry(.52,.112,.01),[M.black,M.black,M.black,M.black,plateMat(t),M.black]);if(e<0)m.rotation.y=PI;m.position.copy(p);w.add(m)};
  c.ek?.({at,flat,yazi,plaka,w,o,g});
  const box=new T.Box3().setFromObject(w),hw=(box.max.x-box.min.x)/2-.1;
  const pos=V(c.x,0,-.8);w.position.copy(pos);w.rotation.y=c.ry;sc.add(w);
  const m=new T.Group();m.scale.y=-1;m.position.y=-.002;const cl=w.clone();m.add(cl);cl.traverse(z=>{z.castShadow=false;if(/mesh_(6|7|21|23|30|31|32)(_|$)/.test(z.name)&&k=='bmw5')z.visible=false});sc.add(m);
  const s=new T.Mesh(new T.PlaneGeometry(hw*2+.35,c.L+.35),new T.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false}));s.rotation.order='YXZ';s.rotation.y=c.ry;s.rotation.x=-PI/2;s.position.set(c.x,.004,-.8);s.renderOrder=4;sc.add(s);
  for(const e of[.7,-.7]){const p=V(e,.66,c.L/2-.1).applyEuler(w.rotation).add(pos),t=V(e*1.2,.1,c.L/2+4).applyEuler(w.rotation).add(pos),l=new T.SpotLight(0xe9f1ff,10,8,.5,.7,1.4);l.position.copy(p);l.target.position.copy(t);sc.add(l,l.target);beams.push(l)}
  cars.push({x:c.x,z:-.8,ry:c.ry,L:c.L,hw,k})}
const VX=RW/2-.27,VZ=2.4,vit=vitrin();vit.g.position.set(VX,0,VZ);vit.g.rotation.y=-PI/2;vit.tik();sc.add(vit.g);
// garaj hemen açılır, arabalar indikçe girer
const inen={},yaz=()=>{const n=cars.length;load.textContent=n<3?'Arabalar geliyor… '+n+'/3 ('+Object.values(inen).reduce((a,b)=>a+b,0).toFixed(0)+' / 32 MB)':''};
const geldi=Promise.all(Object.keys(CARS).map(k=>park(k).then(()=>{ren.shadowMap.needsUpdate=true;yaz()}).catch(e=>{console.error('araba',k,e.stack||e);load.textContent='Bir araba yüklenemedi, sayfayı yenile.'})));

/* ---------- Görüntü ---------- */
const comp=new EffectComposer(ren,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}));comp.addPass(new RenderPass(sc,cam));const bloom=new UnrealBloomPass(new T.Vector2(4,4),.13,.4,1.4);comp.addPass(bloom);comp.addPass(new OutputPass());
function size(){const w=innerWidth,h=innerHeight;ren.setSize(w,h);comp.setPixelRatio(min(devicePixelRatio,2));comp.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?68:52;cam.updateProjectionMatrix()}addEventListener('resize',size);size();

/* ---------- Yürüme ---------- */
let P=V(0,1.62,5.2),yaw=0,pit=-.16,fly=null,orb=false,orbA=0,target='bmw4',lights=true;const keys={},joy=[0,0];
const views=[()=>[V(-5.9,1.4,4.7),V(-3.8,.6,.2)],()=>[V(-1.9,1.4,4.7),V(0,.6,.2)],()=>[V(5.9,1.4,4.7),V(3.8,.6,.2)],()=>[V(0,1.62,5.75),V(0,.55,-1)],
  ()=>[V(VX-.56,1.22,VZ),V(VX,1.12,VZ)],...[-1,0,1].map(i=>()=>[V(VX-.235,1.165,VZ+i*.165),V(VX-.05,1.122,VZ+i*.165)])];let goz=1.62,saatSira=0;
const aim=(p,t)=>{const d=t.clone().sub(p);return [Math.atan2(-d.x,-d.z),Math.atan2(d.y,hypot(d.x,d.z))]};
function go(i){const[p,t]=views[i]();goz=p.y<1.3&&i>3?p.y:1.62;const[a,b]=aim(p,t);let da=(a-yaw)%(2*PI);if(da>PI)da-=2*PI;if(da<-PI)da+=2*PI;fly={t:0,p0:P.clone(),p1:p,y0:yaw,y1:yaw+da,b0:pit,b1:b};if(i<3)target=['a6','bmw4','bmw5'][i];setOrb(false)}
const hedef=()=>cars.find(c=>c.k==target);
function setOrb(v){v=v&&!!hedef();orb=v;tur.setAttribute('aria-pressed',v);if(v){const c=hedef();orbA=Math.atan2(P.x-c.x,P.z-c.z);fly=null}}
const tur=document.getElementById('tur'),far=document.getElementById('far');[b1,b2,b3,b4].forEach((b,i)=>b.onclick=()=>go(i));tur.onclick=()=>{goz=1.62;setOrb(!orb)};b5.onclick=()=>{go(4+saatSira);saatSira=(saatSira+1)%4};[b1,b2,b3,b4].forEach(b=>b.addEventListener('click',()=>saatSira=0));
function setL(v){lights=v;far.setAttribute('aria-pressed',v);beams.forEach(l=>l.visible=v);M.drl.emissiveIntensity=v?5:.05;M.drl.color.set(v?0xffffff:0x9aa0a6);M.tailOn.emissiveIntensity=v?4:.25;M.blue.emissiveIntensity=v?1.6:.1}far.onclick=()=>setL(!lights);
addEventListener('keydown',e=>{keys[e.code]=1;if(/Arrow|Space/.test(e.code)&&e.target.tagName!='BUTTON')e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
let drag=null;const cv=ren.domElement;cv.onpointerdown=e=>{drag=[e.pointerId,e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);fly=null};cv.onpointermove=e=>{if(!drag||drag[0]!=e.pointerId)return;const s=.0036;yaw+=(e.clientX-drag[1])*s;pit=clamp(pit+(e.clientY-drag[2])*s,-1.3,1.2);drag=[e.pointerId,e.clientX,e.clientY];if(orb)setOrb(false)};cv.onpointerup=cv.onpointercancel=()=>drag=null;
const J=document.getElementById('joy'),K=J.firstElementChild;J.onpointerdown=J.onpointermove=e=>{if(e.type=='pointerdown')J.setPointerCapture(e.pointerId);if(!J.hasPointerCapture(e.pointerId))return;const r=J.getBoundingClientRect();let x=(e.clientX-r.left-58)/42,y=(e.clientY-r.top-58)/42;const l=max(1,hypot(x,y));joy[0]=x/l;joy[1]=y/l;K.style.transform=`translate(${joy[0]*36}px,${joy[1]*36}px)`};J.onpointerup=J.onpointercancel=()=>{joy[0]=joy[1]=0;K.style.transform=''};
function collide(){P.x=clamp(P.x,-RW/2+.5,abs(P.z-VZ)<.55?VX-.28:RW/2-.5);P.z=clamp(P.z,-RD/2+.5,RD/2-.45);
  for(const c of cars){const a=c.ry,dx=P.x-c.x,dz=P.z-c.z;let x=dx*cos(a)-dz*sin(a),z=dx*sin(a)+dz*cos(a);const hx=c.hw+.38,hz=c.L/2+.35;if(abs(x)<hx&&abs(z)<hz){hx-abs(x)<hz-abs(z)?x=Math.sign(x||1)*hx:z=Math.sign(z||1)*hz;P.x=c.x+x*cos(a)+z*sin(a);P.z=c.z-x*sin(a)+z*cos(a)}}}
let last=performance.now();const vel=V();
function tick(now){const dt=min(.05,(now-last)/1000);last=now;
  const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy[1],s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy[0];
  if(f||s){fly=null;goz=1.62;if(orb)setOrb(false)}
  if(orb){const c=hedef();orbA+=dt*.28;const p=V(c.x+sin(orbA)*3.6,1.45,c.z+cos(orbA)*4.3);p.x=clamp(p.x,-RW/2+.5,RW/2-.5);P.lerp(p,1-Math.exp(-dt*3));const[a,b]=aim(P,V(c.x,.6,c.z));yaw=a;pit=b}
  else if(fly){fly.t=min(1,fly.t+dt/1.1);const t=smooth(0,1,fly.t);P.lerpVectors(fly.p0,fly.p1,t);yaw=lerp(fly.y0,fly.y1,t);pit=lerp(fly.b0,fly.b1,t);if(fly.t>=1)fly=null}
  else{const sp=(keys.ShiftLeft||keys.ShiftRight?3.4:1.7),l=max(1,hypot(f,s));const t=V((s*cos(yaw)-f*sin(yaw))/l*sp,0,(-s*sin(yaw)-f*cos(yaw))/l*sp);vel.lerp(t,1-Math.exp(-dt*12));P.addScaledVector(vel,dt);collide()}
  P.y=orb||fly?P.y:lerp(P.y,goz,.05);vit.tik();cam.position.copy(P);cam.rotation.set(pit,yaw,0,'YXZ');comp.render()}
// #kam=x,y,z,tx,ty,tz : sabit bakış (deneme için)
const h=location.hash.match(/^#kam=(.+)$/);if(h){await geldi;const L=h[1].split(';'),n=L.length>1?2:1,w=Math.floor(innerWidth/n),q=Math.floor(innerHeight/Math.ceil(L.length/n)),c=document.createElement('canvas');c.width=innerWidth;c.height=innerHeight;c.style='position:fixed;inset:0;z-index:9';document.body.append(c);const x=c.getContext('2d');ren.setPixelRatio(1);ren.setSize(w,q);comp.setPixelRatio(1);comp.setSize(w,q);cam.aspect=w/q;cam.fov=42;cam.updateProjectionMatrix();
  ren.shadowMap.needsUpdate=true;L.forEach((v,k)=>{const a=v.split(',').map(Number);cam.position.set(a[0],a[1],a[2]);cam.lookAt(a[3],a[4],a[5]);comp.render();x.drawImage(ren.domElement,(k%n)*w,Math.floor(k/n)*q)})}
else ren.setAnimationLoop(tick);
load.className='kose';yaz();ren.shadowMap.needsUpdate=true;
