// Fotoğraflardaki jantlar. Dış yüz +Z, dış düzlem z=0. R: jant yarıçapı (m). las: {r,en} verilirse lastiği de yapar
import * as T from 'three';
const {PI,hypot,cos,sin}=Math,M=(c,r,m,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:T.DoubleSide,...o});
const gri=M(0x7d8287,.3,.85),griKoyu=M(0x34373b,.42,.8),siyah=M(0x08080a,.2,.5,{envMapIntensity:1.4}),mat=M(0x060607,.75,.1),gumus=M(0xb4b8bc,.24,.95),disk=M(0x75787b,.38,.95),kirmizi=M(0xa30d10,.35,0),civata=M(0x4a4d51,.35,.9),kaucuk=M(0x0d0d0e,.82,0);
const MAL={a6:[gri,griKoyu],bmw4:[siyah,siyah],bmw5:[gumus,siyah],a5:[gumus,griKoyu]},N={a6:5,bmw4:5,bmw5:7,a5:10},onbellek=new Map();
// Kol: kenarlar sık bölünür, yüz içbükey; [yüz, yan] iki ayrı malzeme
const kol=(P,d,z,m,ic)=>{const Q=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],n=Math.max(1,Math.round(hypot(b[0]-a[0],b[1]-a[1])/.018));for(let k=0;k<n;k++)Q.push(new T.Vector2(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n))});
  const g=new T.ExtrudeGeometry(new T.Shape(Q),{depth:d,bevelEnabled:true,bevelSize:.0022,bevelThickness:.003,bevelSegments:2}),a=g.attributes.position;
  for(let i=0;i<a.count;i++){const q=hypot(a.getX(i),a.getY(i));a.setZ(i,a.getZ(i)+z+ic*q*q)}g.computeVertexNormals();return new T.Mesh(g,m)};
// dişli lastik: yanak yazısı ve taban olukları
function lastik(r,R,en){const g=new T.Group(),P=[[R*.985,-.012],[R*1.02,-.001],[R+(r-R)*.35,.006],[R+(r-R)*.68,.003],[r-.012,-.010],[r-.003,-.020],[r,-.034],[r,-en+.034],[r-.003,-en+.02],[r-.012,-en+.01],[R,-en]];
  const l=new T.Mesh(new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),96),kaucuk);l.rotation.x=PI/2;g.add(l);
  for(const k of[.28,.43,.57,.72]){const o=new T.Mesh(new T.TorusGeometry(r+.0004,.0028,5,96),mat);o.position.z=-en*k;g.add(o)}
  for(const k of[.30,.80]){const o=new T.Mesh(new T.TorusGeometry(R+(r-R)*k,.0011,5,96),kaucuk);o.position.z=.0045-k*.002;g.add(o)}return g}
function yap(tur,R,logo,derin,las){const g=new T.Group(),z0=-.034,d=.02,e=R*.965,m=MAL[tur],[yuz,yan]=m,n=N[tur],ad=(x,z)=>{x.position.z=z;g.add(x);return x};
  const lathe=(P,q)=>{const l=new T.Mesh(new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),80),q);l.rotation.x=PI/2;g.add(l)};
  lathe([[R*.90,-derin],[R*.92,-.05],[R*.93,-.02],[R*.955,-.005]],yan);lathe([[R*.955,-.006],[R*.965,0],[R*.992,0],[R*1.002,-.007]],yuz);ad(new T.Mesh(new T.CircleGeometry(R*.93,64),mat),-derin);
  // disk, göbeği ve kaliper
  const D=ad(new T.Mesh(new T.CylinderGeometry(R*.70,R*.70,.012,64),disk),-derin+.014);D.rotation.x=PI/2;const G=ad(new T.Mesh(new T.CylinderGeometry(R*.34,R*.36,.02,40),griKoyu),-derin+.02);G.rotation.x=PI/2;
  {const s=new T.Shape();s.absarc(0,0,R*.80,-.42,.42,false);s.absarc(0,0,R*.47,.42,-.42,true);const c=ad(new T.Mesh(new T.ExtrudeGeometry(s,{depth:.016,bevelSize:.004,bevelThickness:.004,bevelSegments:2}),tur=='bmw4'?kirmizi:griKoyu),-derin+.022);c.rotation.z=.2}
  for(let i=0;i<n;i++){const s=new T.Group();s.rotation.z=PI/2+i*2*PI/n;g.add(s);const k=(P,q,z=z0,h=d,ic=.30)=>s.add(kol(P,h,z,q,ic));
    if(tur=='a5'){ // on ana kol, her birinde ince çatal
      k([[R*.10,-R*.030],[R*.10,R*.030],[R*.45,R*.040],[e,R*.062],[e,-R*.020],[R*.45,-R*.022]],m);k([[R*.24,R*.030],[R*.27,R*.070],[R*.60,R*.155],[e,R*.235],[e,R*.170],[R*.60,R*.110]],m,z0-.003,d*.8);continue}
    for(const q of[1,-1]){
      if(tur=='a6'){k([[R*.10,q*R*.02],[R*.14,q*R*.105],[R*.50,q*R*.185],[e,q*R*.315],[e,q*R*.145],[R*.52,q*R*.070],[R*.30,q*R*.030]],m)}
      else if(tur=='bmw4'){k([[R*.08,0],[R*.14,q*R*.12],[R*.48,q*R*.10],[R*.60,q*R*.165],[e,q*R*.36],[e,q*R*.25],[R*.72,q*R*.075],[R*.62,0]],m);k([[R*.52,q*R*.13],[R*.60,q*R*.19],[R*.80,q*R*.33],[R*.78,q*R*.25]],m,z0-.004,d*.6)}
      else{k([[R*.33,q*R*.02],[R*.33,q*R*.075],[R*.37,q*R*.10],[e,q*R*.185],[e,q*R*.125],[R*.42,q*R*.055],[R*.385,q*R*.02]],m);k([[R*.2,q*R*.03],[R*.22,q*R*.12],[e,q*R*.215],[e,q*R*.06],[R*.5,q*R*.035]],siyah,z0-.008,d*.7)}}}
  const gb=tur=='bmw5'?.29:tur=='a5'?.155:.17,h=ad(new T.Mesh(new T.CylinderGeometry(R*gb,R*(gb+.05),d+.006,44),tur=='a6'?gri:tur=='a5'?griKoyu:siyah),z0+d/2+.004);h.rotation.x=PI/2;const on=z0+d+.0075;
  for(let i=0;i<5;i++){const a=(i+.5)*.4*PI+PI/2,r=R*(tur=='bmw5'?.20:.135);const y=new T.Mesh(new T.CylinderGeometry(R*.030,R*.030,.004,20),mat);y.rotation.x=PI/2;y.position.set(cos(a)*r,sin(a)*r,on);g.add(y);const c=new T.Mesh(new T.CylinderGeometry(R*.020,R*.022,.010,6),civata);c.rotation.x=PI/2;c.position.set(cos(a)*r,sin(a)*r,on+.001);g.add(c)}
  const kp=ad(new T.Mesh(new T.CylinderGeometry(R*.092,R*.096,.008,36),siyah),on+.003);kp.rotation.x=PI/2;ad(new T.Mesh(new T.CircleGeometry(R*.086,36),logo?M(0xffffff,.3,0,{map:logo}):mat),on+.0074);
  if(!logo)for(let i=0;i<4;i++){const t=ad(new T.Mesh(new T.TorusGeometry(R*.022,R*.0035,8,28),gumus),on+.0078);t.position.x=(i-1.5)*R*.034}
  const sb=new T.Mesh(new T.CylinderGeometry(.0035,.004,.03,10),mat);sb.position.set(R*.88*sin(.3),-R*.88*cos(.3),-.022);sb.rotation.x=1.1;g.add(sb);
  if(las)g.add(lastik(las.r,R,las.en));return g}
// dört teker aynı geometriyi paylaşır
export function jant(tur,R,logo,derin=.09,las=null){if(!onbellek.has(tur))onbellek.set(tur,yap(tur,R,logo,derin,las));return onbellek.get(tur).clone()}
