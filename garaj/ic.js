// Araba içi: sürücü gözü (araç ekseni: +x sol, +y yukarı, +z ön), sol direksiyon, ekranlar, malzemeler, ambiyans.
import * as T from 'three';
import {kadran,ORTA} from './kadran.js?v=2';
const {sin,cos,PI,abs,min,max,hypot,exp,floor,round}=Math;
const V=(...a)=>new T.Vector3(...a),lerp=(a,b,t)=>a+(b-a)*t;
export const GOZ={a6:[.39,1.18,-.03],bmw4:[.375,1.115,-.13],bmw5:[.42,1.19,-.05],a5:[.40,1.135,-.09]};
// kontak açılınca yanan ambiyans rengi
const AMB={a6:0xb04cff,bmw4:0xff8a3c,bmw5:0xff2e58,a5:0x6fa8ff};

/* ---------- Dokular: döşenebilir yükseklik -> normal haritası ---------- */
let tohum=7;const R=()=>(tohum=(tohum*16807)%2147483647)/2147483647;
function karo(f,guc,n=256){const h=f(n),d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,dx=(h[y*n+(x+1)%n]-h[y*n+(x+n-1)%n])*guc,dy=(h[((y+1)%n)*n+x]-h[((y+n-1)%n)*n+x])*guc,l=1/hypot(dx,dy,1);d[i*4]=127.5-dx*l*127;d[i*4+1]=127.5-dy*l*127;d[i*4+2]=127.5+l*127;d[i*4+3]=255}
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
// hücreli tane: deri ve yumuşak plastik
const hucre=(k,keskin)=>n=>{const c=new Float32Array(k*k*2).map(()=>R()),h=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*k,v=y/n*k,i=floor(u),j=floor(v);let a=9,b=9;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const s=((j+q+k)%k*k+(i+p+k)%k)*2,d=hypot(i+p+c[s]-u,j+q+c[s+1]-v);if(d<a){b=a;a=d}else if(d<b)b=d}h[y*n+x]=1-exp(-(b-a)*keskin)}return h};
const orgu=n=>{const h=new Float32Array(n*n),k=16;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*k,v=y/n*k;h[y*n+x]=((floor(u)+floor(v))&3)<2?.5+.5*sin((v%1)*PI):.5*sin((u%1)*PI)}return h};
const tuval=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};

/* ---------- Malzemeler (uv metre cinsinden; karo boyu sabit) ---------- */
let MZ;function malzeme(){if(MZ)return MZ;const s=(color,roughness,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide,envMapIntensity:.55,...o});
  const dk=(t,boy,g)=>{t.repeat.set(1/boy,1/boy);return {normalMap:t,normalScale:new T.Vector2(g,g)}},tane=dk(karo(hucre(22,7),2.4),.035,.55),ince=dk(karo(hucre(40,9),1.3),.05,.5),hali=dk(karo(n=>new Float32Array(n*n).map(()=>R()),2.2),.12,1),ag=dk(karo(orgu,2.2),.05,.6);
  const parlak=new T.MeshPhysicalMaterial({color:0x050506,roughness:.14,clearcoat:1,clearcoatRoughness:.04,side:T.DoubleSide,envMapIntensity:.8});
  return MZ={siyah:s(0x131417,.72,0,ince),deri:s(0x17181a,.52,0,tane),kahve:s(0x6a3520,.5,0,tane),gri:s(0x2a2c30,.55,0,tane),tavan:s(0x202225,.95,0,hali),hali:s(0x0e0f11,1,0,hali),parlak,gumus:s(0xb9bdc2,.3,1,{envMapIntensity:.9}),trim:s(0x8f9499,.38,.85,{...ag,envMapIntensity:.9}),iplik:s(0x8b8378,.8),ayna:s(0xc9ced3,.04,1,{envMapIntensity:.7}),
    // kristal şerit: düzensiz üçgen yüzler
    faset:tuval(1024,64,(g,w,h)=>{g.fillStyle='#777';g.fillRect(0,0,w,h);for(let x=-40;x<w;x+=28)for(let i=0;i<4;i++){const v=70+R()*185|0,a=x+R()*40,y=i%2?h:0;g.fillStyle=`rgba(${v},${v},${v},.8)`;g.beginPath();g.moveTo(a,y);g.lineTo(a+30+R()*40,y);g.lineTo(a+R()*60,h-y);g.fill()}}),
    bmw:tuval(256,256,g=>{const c=128;g.fillStyle='#0b0c0e';g.beginPath();g.arc(c,c,127,0,7);g.fill();g.strokeStyle='#cfd3d6';g.lineWidth=6;g.beginPath();g.arc(c,c,123,0,7);g.stroke();for(let i=0;i<4;i++){g.fillStyle=i%2?'#f4f5f6':'#1c69d4';g.beginPath();g.moveTo(c,c);g.arc(c,c,76,PI+i*PI/2,PI*1.5+i*PI/2);g.fill()}g.beginPath();g.arc(c,c,77,0,7);g.stroke();g.fillStyle='#f4f5f6';g.font='700 44px "Segoe UI",Arial';g.textAlign='center';g.textBaseline='middle';[['B',-.62],['M',0],['W',.62]].forEach(([s,a])=>{g.save();g.translate(c,c);g.rotate(a);g.fillText(s,0,-98);g.restore()})})}}

/* ---------- Geometri: araç ekseninde indekssiz üçgen ---------- */
const anah=(x,y,z)=>((round(x*4000)+16384)*65536+round(y*4000)+16384)*65536+round(z*4000)+16384;
// Kırık açısına göre yumuşak normal (modelin yamalı normallerinin yerine)
function normalle(P,aci=42){const n=P.length/9,F=new Float32Array(n*3),N=new Float32Array(P.length),id=new Int32Array(n*3),K=new Map();
  for(let t=0;t<n;t++){const i=t*9,ax=P[i+3]-P[i],ay=P[i+4]-P[i+1],az=P[i+5]-P[i+2],bx=P[i+6]-P[i],by=P[i+7]-P[i+1],bz=P[i+8]-P[i+2];F[t*3]=ay*bz-az*by;F[t*3+1]=az*bx-ax*bz;F[t*3+2]=ax*by-ay*bx;for(let k=0;k<3;k++){const a=anah(P[i+k*3],P[i+k*3+1],P[i+k*3+2]);let v=K.get(a);if(v===undefined){v=K.size;K.set(a,v)}id[t*3+k]=v}}
  const bas=new Int32Array(K.size+1);for(const v of id)bas[v+1]++;for(let i=0;i<K.size;i++)bas[i+1]+=bas[i];const dol=bas.slice(),L=new Int32Array(id.length);id.forEach((v,i)=>{L[dol[v]++]=i/3|0});const c=cos(aci*PI/180);
  for(let t=0;t<n;t++){const fx=F[t*3],fy=F[t*3+1],fz=F[t*3+2],fl=hypot(fx,fy,fz);for(let k=0;k<3;k++){let x=0,y=0,z=0;const v=id[t*3+k];for(let q=bas[v];q<bas[v+1];q++){const s=L[q]*3,l=hypot(F[s],F[s+1],F[s+2]);if(F[s]*fx+F[s+1]*fy+F[s+2]*fz>=c*l*fl){x+=F[s];y+=F[s+1];z+=F[s+2]}}const l=hypot(x,y,z)||1,o=(t*3+k)*3;N[o]=x/l;N[o+1]=y/l;N[o+2]=z/l}}return N}
// Parçaları malzemeye göre biriktirir, tek seferde ağ kurar. uv verilmezse baskın eksenden metre cinsinden üretilir
class Yapi{constructor(){this.b=new Map()}
  ekle(g,mat,mx,uv=false){const e=g.index?g.toNonIndexed():g,P=new Float32Array(e.attributes.position.array),v=V();if(mx)for(let i=0;i<P.length;i+=3){v.set(P[i],P[i+1],P[i+2]).applyMatrix4(mx);P[i]=v.x;P[i+1]=v.y;P[i+2]=v.z}return this.uc(P,mat,uv?e.attributes.uv.array:null)}
  uc(P,mat,U){let o=this.b.get(mat);if(!o)this.b.set(mat,o=[]);o.push([P,U]);return this}
  kur(g){for(const[m,L]of this.b){const n=L.reduce((a,o)=>a+o[0].length,0),P=new Float32Array(n),N=new Float32Array(n),U=new Float32Array(n/3*2);let i=0;for(const[p,u]of L){const q=normalle(p);P.set(p,i);N.set(q,i);if(u)U.set(u,i/3*2);else for(let t=0;t<p.length;t+=9){const a=abs(q[t]),b=abs(q[t+1]),c=abs(q[t+2]),[k,l]=a>b&&a>c?[2,1]:b>c?[0,2]:[0,1];for(let j=0;j<3;j++){U[(i+t)/3*2+j*2]=p[t+j*3+k];U[(i+t)/3*2+j*2+1]=p[t+j*3+l]}}i+=p.length}
      const e=new T.BufferGeometry();e.setAttribute('position',new T.BufferAttribute(P,3));e.setAttribute('normal',new T.BufferAttribute(N,3));e.setAttribute('uv',new T.BufferAttribute(U,2));const h=new T.Mesh(e,m);h.receiveShadow=true;g.add(h)}return g}}
// Modeldeki ağı bağlı parçalarına ayırır; sec(parça{n,a,b}) malzeme döndürür, null üçgeni siler
function parcala(m,w,Y,sec){const g=m.geometry,p=g.attributes.position,I=g.index,M=w.matrixWorld.clone().invert().multiply(m.matrixWorld),n=p.count,q=new Float32Array(n*3),K=new Map(),par=new Int32Array(n),v=V(),ters=M.determinant()<0;
  for(let i=0;i<n;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);q[i*3]=v.x;q[i*3+1]=v.y;q[i*3+2]=v.z;const a=anah(v.x,v.y,v.z),k=K.get(a);if(k===undefined){K.set(a,i);par[i]=i}else par[i]=k}
  const kok=i=>{while(par[i]!=i){par[i]=par[par[i]];i=par[i]}return i};for(let i=0;i<I.count;i+=3){const a=kok(I.getX(i));par[kok(I.getX(i+1))]=a;par[kok(I.getX(i+2))]=a}
  const C=new Map(),B=new Map();for(let i=0;i<I.count;i++){const j=I.getX(i),r=kok(j);let o=C.get(r);if(!o)C.set(r,o={n:0,a:[9,9,9],b:[-9,-9,-9]});o.n+=1/3;for(let k=0;k<3;k++){const x=q[j*3+k];if(x<o.a[k])o.a[k]=x;if(x>o.b[k])o.b[k]=x}}
  for(let i=0;i<I.count;i+=3){const t=[I.getX(i),I.getX(i+1),I.getX(i+2)];if(ters)t.reverse();const s=sec(C.get(kok(t[0])));if(!s)continue;let o=B.get(s);if(!o)B.set(s,o=[]);for(const j of t)o.push(q[j*3],q[j*3+1],q[j*3+2])}
  for(const[s,o]of B)(s.Y??Y).uc(new Float32Array(o),s.m??s);m.visible=false}
const mx=(x,y,z,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(1,1,1));
function yuvar(P,r,n=6){const o=[],N=P.length;for(let i=0;i<N;i++){const a=P[(i+N-1)%N],b=P[i],c=P[(i+1)%N],da=hypot(a[0]-b[0],a[1]-b[1]),dc=hypot(c[0]-b[0],c[1]-b[1]),q=min(r,da*.49,dc*.49),s=[lerp(b[0],a[0],q/da),lerp(b[1],a[1],q/da)],e=[lerp(b[0],c[0],q/dc),lerp(b[1],c[1],q/dc)];for(let k=0;k<=n;k++){const t=k/n,m=1-t;o.push([m*m*s[0]+2*m*t*b[0]+t*t*e[0],m*m*s[1]+2*m*t*b[1]+t*t*e[1]])}}return o}
const dort=(w,h,r)=>yuvar([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],r);
const levha=(P,d,b=.0015)=>{const g=new T.ExtrudeGeometry(new T.Shape(P.map(p=>new T.Vector2(p[0],p[1]))),{depth:d-b*2,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3});g.translate(0,0,b);return g};
// yumuşak kutu: w x, h y, d z; ortalanmış
const kutu=(w,h,d,r=.008)=>{const g=levha(dort(w,h,r),d,min(r,d/3,h/3));g.translate(0,0,-d/2);return g};
// sınırdan merkeze kabaran kubbe
function kubbe(P,h,K=10){const o=[],q=(i,k)=>{const t=sin(k/K*PI/2),p=P[i%P.length];return [p[0]*t,p[1]*t,h*max(0,1-t**2.6)**.5]};for(let i=0;i<P.length;i++)for(let k=0;k<K;k++){const a=q(i,k),b=q(i+1,k),d=q(i+1,k+1),e=q(i,k+1);if(k)o.push(...a,...d,...b);o.push(...a,...e,...d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o,3));return g}
// kesitler arası yüzey: S[i] aynı uzunlukta [x,y,z] listeleri
function ort(S,kapak=false){const o=[],u=[],m=S[0].length,n=S.length-1;for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=S[i][j],b=S[i][j+1],c=S[i+1][j+1],d=S[i+1][j],p=[i/n,j/(m-1)],q=[i/n,(j+1)/(m-1)],r=[(i+1)/n,(j+1)/(m-1)],s=[(i+1)/n,j/(m-1)];o.push(...a,...b,...c,...a,...c,...d);u.push(...p,...q,...r,...p,...r,...s)}
  if(kapak)for(const s of[S[0],S[n]])for(let j=1;j<m-1;j++){o.push(...s[0],...s[j],...s[j+1]);u.push(0,0,0,0,0,0)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g}
const boru=(P,r,n=24,k=10,kap=false)=>new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>V(...p)),kap,'centripetal'),n,r,k,kap);
const sira=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
// yüzeye dizilen dikiş iplikleri
function dikis(Y,P,mat,ara=.006){const c=new T.CatmullRomCurve3(P.map(p=>V(...p)),false,'centripetal'),n=round(c.getLength()/ara),g=new T.CylinderGeometry(.0006,.0006,.0042,5,1),y=V(0,1,0);for(let i=0;i<n;i++){const u=(i+.5)/n;Y.ekle(g,mat,new T.Matrix4().compose(c.getPointAt(u),new T.Quaternion().setFromUnitVectors(y,c.getTangentAt(u)),V(1,1,1)))}}

/* ---------- Ekranlar ---------- */
// canlı doku + üstünde ince cam yansıması. b: dokunun dikey dilimi {v0,v1}
let CAM;function ekranAg(S,tex,b={v0:0,v1:1}){const g=ort(S),u=g.attributes.uv;g.computeVertexNormals();for(let i=0;i<u.count;i++)u.setY(i,lerp(b.v0,b.v1,u.getY(i)));
  CAM??=new T.MeshStandardMaterial({color:0x000000,roughness:.1,transparent:true,opacity:.1,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,envMapIntensity:.8});
  const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,toneMapped:false,side:T.DoubleSide}));m.add(new T.Mesh(g,CAM));return m}
// köşeler sürücünün gördüğü gibi: sol üst, sağ üst, sağ alt, sol alt; d: yüzeyden sürücüye pay, kav: orta kavis
function ekran(kose,tex,d=.004,kav=.002,b){const[a,c,e,f]=kose.map(p=>V(...p)),n=V().subVectors(f,a).cross(V().subVectors(c,a)).normalize();if(n.z>0)n.negate();return ekranAg(sira(0,1,16).map(s=>{const k=d-kav*(1-(2*s-1)**2);return [V().lerpVectors(f,e,s),V().lerpVectors(a,c,s)].map(p=>p.addScaledVector(n,k).toArray())}),tex,b)}

/* ---------- BMW G60 kokpiti (modelin içi boş) ---------- */
function g60(Y,K,ek,kristal){const m=malzeme(),bow=x=>-.05*(x/.71)**2,X=sira(-.715,.715,28),yay=P=>ort(X.map(a=>P.map(([z,y])=>[a,y,z+bow(a)])));
  // torpido: üst yastık, dokulu gümüş trim, alt panel
  Y.ekle(yay([[1.03,1.0],[.90,.99],[.78,.982],[.66,.966],[.59,.952],[.562,.942],[.553,.932],[.560,.926]]),m.siyah);
  Y.ekle(yay([[.572,.928],[.572,.890]]),m.parlak);
  Y.ekle(yay([[.566,.890],[.556,.884],[.558,.860],[.570,.815],[.586,.796]]),m.trim);
  Y.ekle(yay([[.586,.796],[.598,.786],[.66,.75],[.80,.67],[1.0,.60]]),m.siyah);
  dikis(Y,sira(.70,-.70,40).map(x=>[x,.9555,.60+bow(x)]),m.iplik);
  // ön cam önü menfezi
  for(let i=0;i<9;i++)Y.ekle(kutu(.62,.003,.006,.001),m.parlak,mx(0,.988+i*.0011,.80+i*.014));
  // ambiyans şeridi: yolcu, sürücü yanı, orta
  const bar=(a,b,y0,y1,z)=>Y.ekle(ort(sira(a,b,20).map(x=>[[x,y0,z+bow(x)],[x,(y0+y1)/2,z-.006+bow(x)],[x,y1,z+bow(x)]])),kristal,null,true);
  bar(-.125,-.712,.893,.925,.566);bar(.712,.60,.893,.925,.566);bar(.27,-.122,.842,.868,.553);
  for(const[y,h]of[[.884,.004],[.836,.003],[.872,.003]])Y.ekle(kutu(.395,h,.006,.001),m.gumus,mx(.074,y,.551));
  // kavisli tek cam
  const ze=x=>.525-max(0,.42-x)**2/8,eg=.13,kes=x=>{const z=ze(x);return [[x,.944,z],[x,1.088,z+.144*eg],[x,1.086,z+.022+.144*eg],[x,.946,z+.030],[x,.944,z]]};
  Y.ekle(ort(sira(.604,-.122,30).map(kes),true),m.parlak);Y.ekle(kutu(.5,.05,.05),m.siyah,mx(.24,.945,.56));
  const pano=(a,b,y0,y1,t)=>ek.add(ekranAg(sira(a,b,20).map(x=>[y0,y1].map(y=>[x,y,ze(x)+(y-.944)*eg-.0014])),t));
  pano(.568,.276,.961,1.071,K.gosterge);pano(.242,-.106,.951,1.081,K.orta);
  // orta konsol
  const kon=[[.60,.80],[.50,.775],[.42,.735],[.34,.69],[.14,.662],[-.45,.655]];
  Y.ekle(ort(kon.map(([z,y])=>[[-.14,.28,z],[-.14,y-.03,z],[-.132,y-.008,z],[-.11,y,z],[.11,y,z],[.132,y-.008,z],[.14,y-.03,z],[.14,.28,z]]),true),m.siyah);
  for(const e of[1,-1]){Y.ekle(boru(kon.slice(0,5).map(([z,y])=>[e*.128,y+.001,z]),.004),m.gumus);Y.ekle(kutu(.122,.05,.50,.014),m.kahve,mx(e*.063,.668,-.17));dikis(Y,sira(.06,-.40,8).map(z=>[e*.112,.6935,z]),m.iplik)}
  Y.ekle(kutu(.20,.004,.13,.0012),m.parlak,mx(0,.757,.455,-.45));
  // kumanda paneli: yerel +x sürücünün sağı, +y ileri, +z yukarı
  const B=new T.Matrix4().makeBasis(V(-1,0,0),V(0,.139,.990),V(0,.990,-.139)).setPosition(0,.683,.245),P=(x,y,z)=>B.clone().multiply(mx(x,y,z));
  Y.ekle(levha(dort(.212,.215,.03),.01),m.parlak,P(0,0,0));const halka=(r,d,x,y,mat,z=.01)=>{const g=new T.CylinderGeometry(r*.96,r,d,48);g.rotateX(PI/2);Y.ekle(g,mat,P(x,y,z+d/2))};
  halka(.031,.006,.035,.02,m.gumus);halka(.0275,.018,.035,.02,m.parlak);halka(.024,.003,.035,.02,kristal,.028);Y.ekle(kutu(.022,.05,.022,.006),m.gumus,P(-.045,.025,.02));halka(.017,.004,-.045,-.05,m.gumus);halka(.0145,.005,-.045,-.05,m.parlak);
  const yz=new T.Mesh(new T.PlaneGeometry(.212,.212),new T.MeshBasicMaterial({transparent:true,depthWrite:false,color:0x9aa0a5,map:tuval(512,512,g=>{g.fillStyle='#dfe3e6';g.textAlign='center';g.font='600 20px "Segoe UI",Arial';g.fillText('START',148,372);g.fillText('STOP',148,394);['R','N','D'].forEach((s,i)=>g.fillText(s,75,170+i*35));g.fillText('P',148,300);g.font='500 20px "Segoe UI",Arial';g.fillText('MENU',340,310);g.fillText('SPORT',290,395);g.fillText('AUTO H',410,395)})}));
  yz.applyMatrix4(P(0,0,.0155));ek.add(yz);
  // kapılar
  for(const e of[1,-1])for(const[a,b]of[[.80,-.20],[-.30,-.86]]){const k=(L,mat,uv)=>Y.ekle(ort(sira(a,b,12).map(z=>L.map(([x,y])=>[e*x,y,z]))),mat,null,uv);
    k([[.745,1.02],[.715,1.018],[.692,1.0],[.688,.97],[.697,.93],[.702,.902]],m.siyah);k([[.702,.902],[.694,.895],[.694,.882],[.702,.875]],kristal,true);k([[.702,.875],[.698,.84],[.692,.77],[.680,.735]],m.kahve);k([[.680,.735],[.650,.722],[.612,.720],[.600,.708],[.606,.690],[.66,.668],[.692,.63],[.700,.50],[.690,.36],[.66,.29]],m.siyah);
    const o=(a+b)/2;dikis(Y,sira(a-.03,b+.03,6).map(z=>[e*.690,.985,z]),m.iplik);Y.ekle(kutu(.010,.026,.13,.003),m.gumus,mx(e*.686,.835,o+.12));Y.ekle(kutu(.05,.010,.16,.003),m.parlak,mx(e*.632,.724,o+.15));for(let i=0;i<(e>0&&a>0?4:1);i++)Y.ekle(kutu(.018,.012,.026,.003),m.gumus,mx(e*(.622+(i%2)*.022),.731,o+.12+(i>>1)*.034));
    const h=new T.CylinderGeometry(.062,.062,.006,48);h.rotateZ(PI/2);Y.ekle(h,m.trim,mx(e*.696,.52,a-.17));const r=new T.TorusGeometry(.064,.003,8,48);r.rotateY(PI/2);Y.ekle(r,m.gumus,mx(e*.693,.52,a-.17))}
  // taban, pedallar, kolon ve kollar, güneşlikler
  Y.ekle(ort([-.72,.72].map(x=>[[x,.66,1.06],[x,.42,1.04],[x,.31,.86],[x,.30,0],[x,.30,-1.0]])),m.hali);
  Y.ekle(kutu(.085,.055,.012,.004),m.gumus,mx(.41,.44,.86,.5));Y.ekle(kutu(.048,.14,.012,.004),m.gumus,mx(.29,.40,.87,.5));Y.ekle(kutu(.02,.22,.014,.004),m.siyah,mx(.41,.55,.90,.2));
  Y.ekle(kutu(.11,.10,.20,.02),m.siyah,mx(.42,.895,.52));for(const e of[1,-1]){Y.ekle(boru([[.42+e*.05,.935,.475],[.42+e*.11,.945,.470],[.42+e*.165,.955,.455]],.0075),m.siyah);Y.ekle(boru([[.42+e*.165,.955,.455],[.42+e*.19,.96,.447]],.0095),m.parlak);Y.ekle(kutu(.34,.016,.15,.005),m.tavan,mx(e*.37,1.372,.235,.12))}}
// M direksiyon: yerel eksende +z sürücüye, +x sürücünün sağına bakar
function mDireksiyon(){const m=malzeme(),Y=new Yapi(),g=new T.Group(),hal=sira(0,2*PI,96).slice(0,-1).map(a=>{const y=.182*cos(a);return [.184*sin(a),y<-.148?-.148-(-.148-y)*.18:y,0]});
  Y.ekle(boru(hal,.0158,160,16,true),m.deri);for(const a of[.95,-.95]){const t=new T.TorusGeometry(.0160,.0009,6,24);Y.ekle(t,m.siyah,new T.Matrix4().compose(V(.184*sin(a),.182*cos(a),0),new T.Quaternion().setFromUnitVectors(V(0,0,1),V(cos(a),-sin(a),0)),V(1,1,1)))}
  dikis(Y,hal.map(p=>{const l=hypot(p[0],p[1]);return [p[0]*(l-.0155)/l,p[1]*(l-.0155)/l,.003]}).concat([[0,.1665,.003]]),m.iplik,.0065);
  Y.ekle(kubbe(yuvar([[-.066,.046],[-.060,-.030],[-.030,-.062],[.030,-.062],[.060,-.030],[.066,.046]],.03),.034),m.deri,mx(0,0,-.018));
  for(const e of[1,-1]){const d=P=>P.map(p=>[p[0]*e,p[1]]);
    Y.ekle(levha(yuvar(d([[.050,.034],[.120,.032],[.176,.016],[.174,-.020],[.120,-.034],[.050,-.030]]),.012),.014),m.gumus,mx(0,0,-.016));Y.ekle(levha(yuvar(d([[.062,.025],[.118,.024],[.156,.012],[.155,-.012],[.118,-.025],[.062,-.022]]),.010),.006),m.parlak,mx(0,0,-.003));
    Y.ekle(levha(yuvar(d([[.012,-.050],[.027,-.052],[.036,-.152],[.022,-.152]]),.005),.011),m.gumus,mx(0,0,-.014));Y.ekle(levha(yuvar(d([[.095,.060],[.150,.075],[.158,.020],[.105,.014]]),.010),.005),m.parlak,mx(0,0,-.040))}
  Y.ekle(levha(dort(.05,.016,.004),.008),m.parlak,mx(0,-.143,-.008));Y.kur(g);
  const yapis=(t,w,h,x,y,z)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.35,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.25,envMapIntensity:.5}));p.position.set(x,y,z);g.add(p)};
  const l=new T.Mesh(new T.CircleGeometry(.0215,48),new T.MeshPhysicalMaterial({map:m.bmw,roughness:.25,clearcoat:1,envMapIntensity:.7}));l.position.z=.0172;g.add(l);
  const dug=L=>tuval(512,256,g=>{g.fillStyle='#e8ebee';g.strokeStyle='#3b4046';g.lineWidth=3;g.textAlign='center';g.textBaseline='middle';g.font='600 40px "Segoe UI",Arial';L.forEach((s,i)=>g.fillText(s,95+(i%3)*160,70+(i/3|0)*116));g.beginPath();g.moveTo(40,128);g.lineTo(472,128);g.stroke()});
  yapis(dug(['ASSIST','−','+','SET','‹','›']),.078,.039,-.106,0,.0038);yapis(dug(['◄','OK','►','VOL−','MIC','VOL+']),.078,.039,.106,0,.0038);
  yapis(tuval(256,80,g=>{[['#6cb4e4',0],['#1c4e9d',18],['#e22718',36]].forEach(([c,x])=>{g.fillStyle=c;g.beginPath();g.moveTo(52+x,64);g.lineTo(70+x,64);g.lineTo(92+x,16);g.lineTo(74+x,16);g.fill()});g.fillStyle='#f2f4f5';g.font='italic 800 62px "Segoe UI",Arial';g.textBaseline='middle';g.fillText('M',132,42)}),.040,.0125,0,-.143,.0008);return g}

/* ---------- Modellerin iç parçaları ---------- */
const ad=m=>m.userData.mn||'';
// A6 modeli İngiliz: iç ağlar aracın x ekseninde aynalanır; üçgen yönü ve normaller düzeltilir
function aynala(m,w){const M=w.matrixWorld.clone().invert().multiply(m.matrixWorld),A=M.clone().invert().multiply(new T.Matrix4().makeScale(-1,1,1)).multiply(M),g=m.geometry.clone();g.applyMatrix4(A);const I=g.index;for(let i=0;i<I.count;i+=3){const a=I.getX(i);I.setX(i,I.getX(i+2));I.setX(i+2,a)}m.geometry=g}
// A5 iç ağı tek renk: bağlı parçanın yerine göre malzeme. don: direksiyon parçaları
function a5Sec(don){const m=malzeme(),D=x=>({Y:don,m:x}),H=new Map();
  const sec=({n,a,b})=>{const w=b[0]-a[0],ix=x=>max(abs(a[0]),abs(b[0]))<=x,yan=min(abs(a[0]),abs(b[0])),orta=abs(a[0]+b[0])/2;
    if(a[0]>.2&&b[0]<.6&&a[1]>.72&&a[2]>.29&&b[2]<.505)return D(w<.1||w<.17&&a[1]<.78?m.gumus:m.deri); // direksiyon: halkalar ve alt kollar gümüş
    if(n<12&&a[2]>.68&&a[2]<.76)return null;                       // gösterge camının yerine canlı ekran gelir
    if(ix(.14)&&a[1]>.9&&a[2]>.6&&b[2]<.72)return m.parlak;         // tablet
    if(a[1]>1.1)return ix(.14)?m.parlak:m.tavan;
    if(w>1.2&&b[1]>1.2)return m.tavan;
    if(w>1.3&&a[1]<.3)return m.hali;
    if(w>.8&&a[2]>.5&&a[1]>.83&&b[1]<.92)return n<100?m.gumus:m.parlak; // süs çıtası, menfez bandı
    if(ix(.2)&&b[1]<.7&&a[2]>-.45)return b[1]-a[1]<.06&&w<.11?(w<.075?m.gumus:m.parlak):w<.18&&a[2]<-.2&&b[2]<0?m.deri:m.siyah; // orta konsol
    if(ix(.15)&&a[1]>.78&&a[2]>.5)return m.parlak;                  // klima
    if(b[2]<.3&&ix(.72)&&b[1]<1.27&&a[2]>-1.35)return orta>.6&&b[1]-a[1]>.7&&w<.08||b[1]<.53&&w<.12?m.siyah:m.gri; // kemer, koltuk etekleri, koltuklar
    if(yan>.68&&w<.06)return m.gumus;                               // kapı kolu, çıta
    if(yan>.68&&b[1]<.82&&a[1]>.56)return m.deri;                   // kapı kolçağı
    return m.siyah};
  return o=>{let s=H.get(o);if(s===undefined)H.set(o,s=sec(o));return s}}

/* ---------- Kurulum ---------- */
// Arabaların paylaştığı iki zayıf iç ışık; hep sahnede durur, yalnız yeri ve şiddeti değişir
let ISIK=null;
const lambaAcik=()=>document.getElementById('lam')?.getAttribute('aria-pressed')!='false';
export function icKur(k,{w,g}){const K=kadran(k),G=V(...GOZ[k]),goz=G.clone(),ic=new T.Group(),don=new T.Group(),cam=[];
  const kristal=new T.MeshStandardMaterial({color:0x15161a,roughness:.15,metalness:.3,emissive:AMB[k],emissiveIntensity:0,side:T.DoubleSide,envMapIntensity:.8});
  // iç mekân kurulamazsa araba yine de garajda dursun
  try{w.updateMatrixWorld(true);const m=malzeme(),Y=new Yapi(),A=[],O=ORTA[k];kristal.emissiveMap=m.faset;g.traverse(o=>{if(o.isMesh)A.push(o)});
    if(k=='bmw4'){ic.add(ekran([[.117,.962,.566],[-.146,.962,.529],[-.146,.866,.492],[.117,.866,.529]],K.orta,.003,.001,O.ust),ekran([[.521,.977,.625],[.231,.977,.625],[.231,.873,.590],[.521,.873,.590]],K.gosterge,.004,.002));
      for(const o of A)if(/lambert2[3468]SG$|phong1SG$/.test(ad(o)))Object.assign(o.material,{roughness:.6,metalness:0,envMapIntensity:.7})}
    if(k=='a6'){for(const o of A)if(/^material_[03]$/.test(ad(o))){aynala(o,w);o.material.roughness=max(.45,o.material.roughness);o.material.envMapIntensity=.6}
      ic.add(ekran([[.121,.896,.630],[-.166,.896,.611],[-.160,.793,.547],[.130,.790,.567]],K.orta,.008,.002,O.ust),ekran([[.124,.754,.604],[-.152,.754,.591],[-.134,.668,.500],[.128,.667,.511]],K.orta,.004,.001,O.alt),ekran([[.545,.995,.703],[.265,.995,.703],[.265,.890,.682],[.545,.890,.682]],K.gosterge,.007,.003))}
    if(k=='a5'){const D=new Yapi(),s=a5Sec(D);for(const o of A)if(ad(o)=='Interior')parcala(o,w,Y,s);D.kur(don);
      ic.add(ekran([[.112,1.042,.674],[-.112,1.042,.674],[-.112,.937,.667],[.112,.937,.667]],K.orta,.008,.001,O.ust),ekran([[.540,.992,.738],[.260,.992,.738],[.260,.884,.714],[.540,.884,.714]],K.gosterge,.006,.002))}
    if(k=='bmw5'){const v=V(),inv=w.matrixWorld.clone().invert();
      for(const o of A){if(/^mesh_32(_|$)/.test(o.name)){parcala(o,w,Y,p=>{const x=abs(p.a[0]+p.b[0])/2,z=(p.a[2]+p.b[2])/2;return p.a[1]>1.2&&z>.3?m.parlak:z<-.3||x>.13&&z<.33?m.kahve:null});continue}
        // kabin boşluğundan geçen başıboş üçgenler
        if(!/^mesh_(6|7|10|15|26)(_|$)/.test(o.name))continue;const e=o.geometry,p=e.attributes.position,I=e.index,c=[],Q=inv.clone().multiply(o.matrixWorld);for(let i=0;i<I.count;i+=3){let x=0,y=0,z=0;for(let j=0;j<3;j++){v.fromBufferAttribute(p,I.getX(i+j)).applyMatrix4(Q);x+=v.x/3;y+=v.y/3;z+=v.z/3}if(abs(x)<.62&&y>.45&&y<1.2&&z>-.85&&z<.75)continue;c.push(I.getX(i),I.getX(i+1),I.getX(i+2))}if(c.length<I.count){e.setIndex(c);e.boundsTree=null}}
      g60(Y,K,ic,kristal);Y.ekle(kutu(.225,.062,.003,.0009),m.ayna,mx(0,1.302,.372,-.12));don.add(mDireksiyon());don.position.set(.42,.925,.40);don.rotation.order='YXZ';don.rotation.set(-.38,PI,0)}
    Y.kur(ic);ic.add(don);w.add(ic);
    const acik=new T.MeshStandardMaterial({color:0x0a0c0e,roughness:.03,transparent:true,opacity:.07,depthWrite:false,side:T.DoubleSide,envMapIntensity:.6});
    for(const o of A)if(/Windows$|Dark_glass|Translucent/.test(ad(o))||k=='bmw5'&&/^mesh_(21|22|23)(_|$)/.test(o.name))cam.push([o,o.material,acik])}
  catch(e){console.error('iç mekân',k,e.stack||e)}
  const dy=don.position.y,p=V();let r=0,la=1,t=0,bozuk=false;
  return {goz,K,icerde(v){for(const[o,dis,icM]of cam)o.material=v?icM:dis},
    tik(dt,D,oturuyor){if(!bozuk)try{K.tik(dt,D,oturuyor)}catch(e){bozuk=true;console.error('kadran',k,e.stack||e)}
      t+=dt;r+=((D.kontak>0?1:0)-r)*(1-exp(-dt*1.6));kristal.emissiveIntensity=r*1.5;
      if(!ISIK){let s=w;while(s.parent)s=s.parent;if(!s.isScene)return;ISIK=[new T.PointLight(0xfff1e0,0,2.4,2),new T.PointLight(0xffffff,0,2.2,2)];ISIK.forEach(l=>s.add(l))}
      // rölanti titreşimi: direksiyonda 0,3 mm, gözde bunun üçte biri
      const a=D.kontak==2?min(1,D.rpm/700)*(D.t<1.3?3:1):0,s=sin(t*83)*a;don.position.y=dy+s*.0003;goz.y=G.y+s*.0001;
      if(oturuyor){la+=((lambaAcik()?1:0)-la)*(1-exp(-dt*5));ISIK.kim=k;w.updateMatrixWorld();ISIK[0].position.copy(p.set(0,1.16,.12)).applyMatrix4(w.matrixWorld);ISIK[0].intensity=lerp(.05+.05*r,1.1,la);ISIK[1].position.copy(p.set(.02,.86,.30)).applyMatrix4(w.matrixWorld);ISIK[1].color.set(AMB[k]);ISIK[1].intensity=r*lerp(.32,.18,la)}
      else if(ISIK.kim==k){ISIK.kim=null;ISIK[0].intensity=ISIK[1].intensity=0}}}}
