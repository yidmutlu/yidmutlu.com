// Üç Seiko, milimetre ölçüsünde. Kadran +Z'ye bakar, 12 yukarıda.
import * as T from 'three';
const {sin,cos,PI}=Math,TAU=2*PI;
const M=(color,roughness=.3,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide,...o});
const celik=M(0xd3d6d8,.2,.88,{emissive:0x1d1f21}),mat=M(0xa9adb0,.38,1),altin=M(0xc9a24a,.34,1),gumus=M(0xe8eaec,.2,1),fosfor=M(0xd9d2b4,.7),koyu=M(0x17181a,.5,.6);
const cam=new T.MeshStandardMaterial({color:0x000000,roughness:.03,transparent:true,opacity:.10,envMapIntensity:.45,depthWrite:false});
const doku=(w,h,f,renk=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(renk)t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t};
const kutup=(a,r)=>[512+sin(a)*r,512-cos(a)*r]; // a: 12'den saat yönünde
const torna=(P,m,n=96)=>{const g=new T.Mesh(new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n),m);g.rotation.x=PI/2;return g};
const sekil=(P,d,m,b=.12)=>{const g=new T.ExtrudeGeometry(new T.Shape(P.map(p=>new T.Vector2(...p))),{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2});return new T.Mesh(g,m)};
function yazi(g,s,x,y,f,c,ara=0){g.fillStyle=c;g.font=f;g.textAlign='center';g.textBaseline='middle';g.letterSpacing=ara+'px';g.fillText(s,x+ara/2,y)}
function kadran(ciz,r){return new T.Mesh(new T.CircleGeometry(r,96),new T.MeshStandardMaterial({map:doku(1024,1024,g=>{g.save();ciz(g);g.restore()}),roughness:.5,metalness:.1,envMapIntensity:.55}))}
const zemin=(g,...k)=>{const r=g.createRadialGradient(512,512,30,512,512,520);k.forEach(([p,c])=>r.addColorStop(p,c));g.fillStyle=r;g.fillRect(0,0,1024,1024)};
const isin=(g,n,al,c)=>{for(let i=0;i<n;i++){const a=i/n*TAU;g.globalAlpha=al*(.3+.7*Math.abs(sin(a*2+.6)))*(i%2?.5:1);g.strokeStyle=c;g.lineWidth=3.4;g.beginPath();g.moveTo(512,512);g.lineTo(...kutup(a,515));g.stroke()}g.globalAlpha=1};
const cizgi=(g,n,r0,r1,w,c,atla=()=>false)=>{g.strokeStyle=c;g.lineWidth=w;for(let i=0;i<n;i++){if(atla(i))continue;const a=i/n*TAU;g.beginPath();g.moveTo(...kutup(a,r0));g.lineTo(...kutup(a,r1));g.stroke()}};
const poly=(g,a,P,c)=>{g.save();g.translate(512,512);g.rotate(a);g.fillStyle=c;g.beginPath();P.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,-y));g.closePath();g.fill();g.restore()};
const gun=()=>String(new Date().getDate());

/* kasa + kayış */
function govde(o){const w=new T.Group(),R=o.cap/2,H=o.kal;
  w.add(torna([[0,-H/2],[R-3.2,-H/2],[R-.9,-H/2+1.3],[R,-H/2+2.6],[R,H/2-3.6],[R-.5,H/2-2.9]],celik));
  // kulaklar
  const ic=o.kulak/2;for(const y of[1,-1])for(const x of[1,-1]){const L=o.boy/2,k=sekil([[ic,R*.62],[R*.78,R*.40],[R*.84,R*.60],[ic+3.3,L-1],[ic+2.2,L],[ic+.1,L]],2.9,celik,.35),a=k.geometry.attributes.position;
    for(let i=0;i<a.count;i++){const q=Math.max(0,(a.getY(i)-R*.55)/(L-R*.55));a.setZ(i,a.getZ(i)-1.2-q*q*4.2)}k.geometry.computeVertexNormals();k.scale.set(x,y,1);w.add(k)}
  // kurma kolu
  for(const [aci,r,b] of o.kol){const c=new T.Group();const v=new T.Mesh(new T.CylinderGeometry(r,r,b,40),mat);for(let i=0;i<28;i++){const d=new T.Mesh(new T.BoxGeometry(.34,b*.86,.5),celik);d.position.set(cos(i/28*TAU)*r,0,sin(i/28*TAU)*r);d.rotation.y=-i/28*TAU;v.add(d)}
    const n=new T.Mesh(new T.CylinderGeometry(r*.6,r*.6,2.4,24),celik);n.position.y=-b/2-.8;c.add(v,n);c.position.set(cos(aci)*(R+b/2+1),sin(aci)*(R+b/2+1),-.4);c.rotation.z=aci-PI/2;w.add(c)}
  // kayış: arkada kapanan halka
  const yol=[],a0=.62,ry=o.boy/2-1.2;const E=new T.CatmullRomCurve3([[ry,-3.4],[ry+8.5,-6.5],[ry+13,-16],[ry+7,-31],[ry-10,-43],[0,-45],[-ry+10,-43],[-ry-7,-31],[-ry-13,-16],[-ry-8.5,-6.5],[-ry,-3.4]].map(p=>new T.Vector3(0,...p)));
  const N=120,pos=[],uv=[],idx=[],t=o.kalinlik;for(let i=0;i<=N;i++){const s=i/N,p=E.getPointAt(s),d=E.getTangentAt(s),n=new T.Vector3(0,-d.z,d.y).normalize();if(n.z*0+n.y*p.y+n.z*(p.z+22)<0)n.negate();
    const g=(o.kulak/2-.25)*(1-.1*sin(s*PI)),K=[[-g,0],[-g,t*.55],[-g*.82,t],[0,t*1.12],[g*.82,t],[g,t*.55],[g,0],[-g,0]];K.forEach(([x,h],j)=>{pos.push(x,p.y+n.y*(h-t/2),p.z+n.z*(h-t/2));uv.push((x/g+1)/2,s*8)});
    if(i<N)for(let j=0;j<7;j++){const q=i*8+j;idx.push(q,q+8,q+1,q+1,q+8,q+9)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();
  const dz=doku(256,512,o.deri),bp=doku(256,512,o.kabart,false);for(const x of[dz,bp])x.wrapS=x.wrapT=T.RepeatWrapping;w.add(new T.Mesh(G,M(0xffffff,o.parlak,0,{map:dz,bumpMap:bp,bumpScale:o.kb})));
  // yastık
  const y=new T.Mesh(new T.CapsuleGeometry(17,o.kulak*.75,10,32),M(0x1b1c1f,.95));y.rotation.z=PI/2;y.scale.set(1.35,1,1.1);y.position.z=-22;w.add(y);
  return w}
const dikis=(g,c)=>{g.strokeStyle=c;g.lineWidth=5;g.setLineDash([20,13]);for(const x of[24,232]){g.beginPath();g.moveTo(x,0);g.lineTo(x,512);g.stroke()}g.setLineDash([])};
const tane=(g,n,al)=>{for(let i=0;i<n;i++){const v=Math.random()>.5?255:0;g.fillStyle=`rgba(${v},${v},${v},${al*Math.random()})`;g.fillRect(Math.random()*256,Math.random()*512,1+Math.random()*3,1+Math.random()*4)}};
const timsah=(g,z)=>{g.fillStyle=z;for(let y=0;y<512;y+=64)for(let i=0;i<3;i++){const x=44+i*57,k=(i%2)*20;g.beginPath();g.roundRect(x,y+4+k-10,52,56,14);g.fill()}for(let y=0;y<512;y+=32)for(const x of[4,216]){g.beginPath();g.roundRect(x,y+3,34,26,9);g.fill()}};

/* akrep, yelkovan, saniye */
const ibre=(P,m,z,d=.28)=>{const g=new T.Group(),s=sekil(P,d,m,.06);s.position.z=z;g.add(s);return g};
const kilic=(L,w,m,z)=>ibre([[-w*.35,-L*.16],[-w,L*.06],[0,L],[w,L*.06],[w*.35,-L*.16]],m,z);

function alpinist(){const w=govde({cap:39.5,kal:12.7,boy:46,kulak:20,kalinlik:3.4,kb:1.6,parlak:.42,kol:[[0,3.5,4.6],[-.56,3,4]],
    deri:g=>{g.fillStyle='#2a110c';g.fillRect(0,0,256,512);timsah(g,'#47201680');tane(g,900,.05);dikis(g,'#1c0b07')},kabart:g=>{g.fillStyle='#333';g.fillRect(0,0,256,512);timsah(g,'#ddd');dikis(g,'#111')}});
  w.add(torna([[19.2,3.2],[18.6,5.0],[16.9,6.0],[16.4,6.0],[16.2,4.3]],celik));
  const A='#d8b45c',r=16.3;const k=kadran(g=>{zemin(g,[0,'#2f5a33'],[.45,'#1c3d22'],[.8,'#0c1c10'],[1,'#050b07']);isin(g,240,.10,'#8fc08a');
    g.strokeStyle=A;g.lineWidth=2.5;for(const q of[418,372]){g.beginPath();g.arc(512,512,q,0,TAU);g.stroke()}
    cizgi(g,60,378,410,4,A);cizgi(g,12,374,416,10,A);
    cizgi(g,72,452,478,3,A,i=>i%18==0);for(let i=0;i<12;i++)if(i%3){const [x,y]=kutup(i/12*TAU,496);g.save();g.translate(x,y);g.rotate(i/12*TAU);yazi(g,String(i*30),0,0,'600 17px Arial',A);g.restore()}
    [['N','#e0402c'],['E',A],['S',A],['W',A]].forEach(([h,c],i)=>{const a=i/4*TAU;poly(g,a,[[-24,440],[24,440],[0,486]],c);const[x,y]=kutup(a,500);yazi(g,h,x,y,'700 24px Arial',c)});
    [[12,0],[2,2],[4,4],[6,6],[8,8],[10,10]].forEach(([n,i])=>{const[x,y]=kutup(i/12*TAU,300);yazi(g,String(n),x+2,y+3,'600 104px "Gill Sans","Gill Sans MT","Trebuchet MS",sans-serif','#4b3a14');yazi(g,String(n),x,y,'600 104px "Gill Sans","Gill Sans MT","Trebuchet MS",sans-serif','#e6c46d')});
    for(const i of[1,5,7,9,11])poly(g,i/12*TAU,[[-19,356],[19,356],[0,250]],'#e6c46d');
    yazi(g,'SEIKO',512,352,'700 50px Rockwell,"Rockwell Nova",Georgia,serif','#e6c46d',3);yazi(g,'Alpinist',512,404,'italic 600 36px "Segoe Script","Brush Script MT",cursive','#e6c46d');
    yazi(g,'X',512,622,'700 36px Arial','#e6c46d');yazi(g,'AUTOMATIC  3 DAYS',512,662,'600 23px Arial','#e6c46d',1);yazi(g,'20 BAR',512,690,'600 23px Arial','#e6c46d',1);
    g.fillStyle='#0a0a0a';g.fillRect(764,470,104,84);g.strokeStyle='#cfd2d4';g.lineWidth=5;g.strokeRect(764,470,104,84);yazi(g,gun(),816,514,'700 62px Arial','#f4f4f2')},r);k.position.z=4.1;w.add(k);
  const l=new T.Mesh(new T.SphereGeometry(3.1,24,12,0,TAU,0,.75),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.14,roughness:0,clearcoat:1,depthWrite:false}));l.rotation.x=PI/2;l.position.set(r*.595,0,3.9);w.add(l);
  const kat=(L,b,z)=>{const g=ibre([[-.35,-2],[-.35,L*.42],[-b,L*.5],[-b*.8,L*.62],[-.45,L*.68],[-.3,L*.9],[0,L],[.3,L*.9],[.45,L*.68],[b*.8,L*.62],[b,L*.5],[.35,L*.42],[.35,-2]],altin,z);const f=sekil([[-b*.7,L*.5],[-b*.5,L*.6],[0,L*.65],[b*.5,L*.6],[b*.7,L*.5],[0,L*.44]],.05,fosfor,0);f.position.z=z+.36;g.add(f);return g};
  const h=kat(9,1.7,4.5),m=kat(13.6,1.25,5.0),s=ibre([[-.12,-4.5],[-.12,14],[.12,14],[.12,-4.5]],altin,5.4,.1);const y=new T.Mesh(new T.CircleGeometry(.75,24),fosfor);y.position.set(0,-4.6,5.6);s.add(y);
  w.add(h,m,s);const c=new T.Mesh(new T.CircleGeometry(16.5,64),cam);c.position.z=5.95;w.add(c);return {w,h,m,s}}

function presage(){const w=govde({cap:38.5,kal:11.8,boy:45,kulak:20,kalinlik:2.8,kb:.35,parlak:.28,kol:[[0,3.1,3.8]],
    deri:g=>{g.fillStyle='#2b0f14';g.fillRect(0,0,256,512);tane(g,700,.04);dikis(g,'#5a2a30')},kabart:g=>{g.fillStyle='#999';g.fillRect(0,0,256,512);tane(g,2200,.25);dikis(g,'#222')}});
  w.add(torna([[18.8,2.5],[18.5,4.4],[17.3,5.4],[16.7,5.4],[16.5,3.9]],celik));
  const A='#e9ebec',r=16.6;const k=kadran(g=>{zemin(g,[0,'#b3161c'],[.4,'#8d0f16'],[.75,'#4d080e'],[1,'#210407']);
    g.lineWidth=1.6;for(let j=0;j<2;j++)for(let i=0;i<72;i++){g.strokeStyle='rgba(255,120,110,.13)';g.beginPath();for(let q=0;q<=460;q+=12){const a=i/72*TAU+(j?1:-1)*q/330,p=kutup(a,q);g[q?'lineTo':'moveTo'](...p)}g.stroke()}
    cizgi(g,60,462,486,5,A);cizgi(g,12,458,488,11,A);
    [[12,0],[2,2],[4,4],[6,6],[8,8],[10,10]].forEach(([n,i])=>{const[x,y]=kutup(i/12*TAU,368);const f='500 104px "Bodoni MT","Century Schoolbook",Georgia,serif';yazi(g,String(n),x+3,y+3,f,'#30060a');yazi(g,String(n),x,y,f,A)});
    for(const i of[1,5,7,9,11])poly(g,i/12*TAU,[[-14,420],[14,420],[3,326],[-3,326]],A);
    yazi(g,'SEIKO',512,318,'700 58px Rockwell,"Rockwell Nova",Georgia,serif',A,3);yazi(g,'PRESAGE',512,700,'600 32px Rockwell,Georgia,serif',A,2);yazi(g,'AUTOMATIC',512,736,'600 24px Georgia,serif',A,1);
    g.fillStyle='#0a0a0a';g.fillRect(782,472,104,80);g.strokeStyle='#dfe2e4';g.lineWidth=8;g.strokeRect(782,472,104,80);yazi(g,gun(),834,514,'700 58px Arial','#fff');g.fillStyle=A;g.fillRect(902,505,40,14)},r);k.position.z=3.6;w.add(k);
  const h=kilic(9.6,.95,gumus,4.0),m=kilic(14.6,.8,gumus,4.4),s=ibre([[-.1,-5],[-.1,15.4],[.1,15.4],[.1,-5]],gumus,4.8,.08);const y=sekil([[0,-4.4],[.6,-5.6],[0,-7],[-.6,-5.6]],.08,gumus,0);y.position.z=4.8;s.add(y);w.add(h,m,s);
  const c=new T.Mesh(new T.SphereGeometry(46,64,12,0,TAU,0,.37),cam);c.rotation.x=PI/2;c.position.z=5.4-46*cos(.37);w.add(c);return {w,h,m,s}}

function iskelet(){const w=govde({cap:40.8,kal:12.8,boy:46.5,kulak:20,kalinlik:3.2,kb:1.1,parlak:.55,kol:[[0,3.4,4.4]],
    deri:g=>{g.fillStyle='#1b1718';g.fillRect(0,0,256,512);tane(g,2600,.09);dikis(g,'#0c0a0b')},kabart:g=>{g.fillStyle='#888';g.fillRect(0,0,256,512);for(let i=0;i<1500;i++){g.strokeStyle=Math.random()>.5?'#444':'#ccc';g.lineWidth=2;const x=Math.random()*256,y=Math.random()*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.random()*16-8,y+Math.random()*16-8);g.stroke()}dikis(g,'#111')}});
  // tırtıklı çelik bezel
  const bz=new T.Mesh(new T.RingGeometry(16.6,20.2,128,1),M(0xffffff,.3,.95,{map:doku(1024,1024,g=>{g.fillStyle='#b9bdc0';g.fillRect(0,0,1024,1024);for(let i=0;i<360;i++){const a=i/360*TAU;g.strokeStyle=i%2?'#8b8f92':'#e6e9ea';g.lineWidth=3;g.beginPath();g.moveTo(...kutup(a,428));g.lineTo(...kutup(a,496));g.stroke()}
    g.strokeStyle='#e9ecee';g.lineWidth=9;for(const q of[424,506]){g.beginPath();g.arc(512,512,q,0,TAU);g.stroke()}
    for(let i=0;i<12;i++){const a=i/12*TAU;if(i%2)poly(g,a,[[-15,494],[15,494],[0,440]],'#17181a');else{const[x,y]=kutup(a,464);g.save();g.translate(x,y);g.rotate(i>3&&i<9?a+PI:a);g.fillStyle='#c4c8ca';g.fillRect(-40,-28,80,56);yazi(g,String(i?i*5:60),0,2,'700 50px Arial','#17181a');g.restore()}}})}));bz.position.z=5.0;w.add(bz);
  w.add(torna([[20.3,2.4],[20.35,4.4],[20.1,5.0]],celik),torna([[16.7,5.0],[16.3,5.5],[15.9,5.3],[15.7,3.9]],celik));
  const A='#eceded',r=15.8;
  // alttaki altın makine
  const mk=kadran(g=>{zemin(g,[0,'#7d5418'],[.6,'#9c6c24'],[1,'#3a260c']);for(let i=0;i<70;i++){g.strokeStyle=i%2?'rgba(255,214,130,.16)':'rgba(70,40,8,.14)';g.lineWidth=9;g.beginPath();g.moveTo(i*22-260,1024);g.lineTo(i*22+120,0);g.stroke()}
    const dis=(x,y,q,n,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const a=i/n*PI,R=i%2?q:q*.9;g.lineTo(x+cos(a)*R,y+sin(a)*R)}g.fill();g.strokeStyle='#3c2407';g.lineWidth=5;g.beginPath();g.arc(x,y,q*.72,0,TAU);g.stroke();g.fillStyle='#b5123c';g.beginPath();g.arc(x,y,13,0,TAU);g.fill();g.strokeStyle='#f1cf7d';g.lineWidth=4;g.stroke()};
    dis(300,520,96,40,'#d29a3c');dis(420,330,74,34,'#c98f33');dis(610,300,92,44,'#e0ab4c');dis(420,690,86,40,'#d9a244');dis(640,690,104,50,'#c48a2e');dis(720,420,70,30,'#d7a043');dis(512,512,90,46,'#b57d28')},r);mk.position.z=3.0;w.add(mk);
  // siyah iskelet kadran: delikli
  const ust=new T.Mesh(new T.CircleGeometry(r,96),new T.MeshStandardMaterial({transparent:true,alphaTest:.4,roughness:.55,map:doku(1024,1024,g=>{g.fillStyle='#141516';g.beginPath();g.arc(512,512,512,0,TAU);g.fill();g.globalCompositeOperation='destination-out';
    const yay=(a0,a1,r0,r1)=>{g.beginPath();g.arc(512,512,r1,a0,a1);g.arc(512,512,r0,a1,a0,true);g.closePath();g.fill()};
    for(let i=0;i<12;i++){if(i==0||i==11)continue;const a=i*PI/6+.07;yay(a,a+PI/6-.14,300,352)}
    yay(2.0,3.0,95,270);yay(3.25,4.3,110,275);yay(4.45,5.4,120,270);yay(.75,1.75,100,272);
    g.lineCap='round';g.lineWidth=26;for(let i=0;i<4;i++){g.beginPath();g.moveTo(600+i*14,590+i*42);g.lineTo(770-i*26,590+i*42);g.stroke()}
    g.globalCompositeOperation='source-over';g.fillStyle='#141516';g.beginPath();g.arc(512,512,58,0,TAU);g.fill();g.fillRect(604,440,270,136);
    cizgi(g,60,448,472,4,A);cizgi(g,240,460,472,1.6,A);
    yazi(g,'SEIKO',738,474,'700 56px Rockwell,"Rockwell Nova",Georgia,serif',A,1);yazi(g,'PRESAGE',738,522,'600 34px Rockwell,Georgia,serif',A,1);yazi(g,'AUTOMATIC',738,556,'600 23px Georgia,serif',A)})}));ust.position.z=3.6;w.add(ust);
  for(let i=0;i<12;i++){const b=new T.Group();b.rotation.z=-i/12*TAU;for(const x of i?[0]:[-.75,.75]){const s=new T.Mesh(new T.BoxGeometry(1.15,i==3?1.4:3,.8),gumus);s.position.set(x,i==3?13.1:12.3,4);b.add(s);const d=new T.Mesh(new T.BoxGeometry(.4,i==3?.9:2.5,.05),koyu);d.position.set(x,i==3?13.1:12.3,4.42);b.add(d)}w.add(b)}
  const h=kilic(9.2,1.05,gumus,4.5),m=kilic(13.4,.9,gumus,4.85),s=ibre([[-.1,-4.5],[-.1,14],[.1,14],[.1,-4.5]],gumus,5.2,.08);w.add(h,m,s);
  const c=new T.Mesh(new T.CircleGeometry(16,64),cam);c.position.z=5.6;w.add(c);return {w,h,m,s}}

/* Işıklı vitrin. Ön yüzü +Z */
export function vitrin(){const g=new T.Group(),S=[alpinist(),presage(),iskelet()],ad=['Prospex Alpinist SPB507','Presage SRPE41','Presage SSA461'];
  const kutu=(w,h,d,y,m,z=0)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(0,y,z);b.castShadow=b.receiveShadow=true;g.add(b);return b};
  const ah=M(0x1d1f22,.45,.3);kutu(.62,1.0,.36,.5,ah);kutu(.66,.03,.40,1.015,M(0x2a2c30,.35,.5));kutu(.62,.012,.36,1.036,M(0x24262a,.9));
  const ck=new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.045,roughness:.02,depthWrite:false,envMapIntensity:.5});for(const[x,ry]of[[-.31,PI/2],[.31,PI/2]]){const p=new T.Mesh(new T.PlaneGeometry(.36,.26),ck);p.rotation.y=ry;p.position.set(x,1.17,0);g.add(p)}
  kutu(.62,.26,.012,1.17,M(0x2c2f35,.8),-.174);kutu(.62,.02,.36,1.31,ah);const led=kutu(.56,.006,.02,1.297,new T.MeshBasicMaterial({color:new T.Color(2.4,2.35,2.2)}),.12);led.castShadow=false;
  const is=new T.PointLight(0xfff4e2,.075,1.2,1.4);is.position.set(0,1.26,.20);const alt=new T.PointLight(0xe8eefc,.045,.8,1.4);alt.position.set(0,1.05,.34);g.add(alt,is);
  S.forEach((s,i)=>{const o=new T.Group();s.w.scale.setScalar(.0016);s.w.rotation.x=-.24;s.w.position.set((i-1)*.165,1.125,.055);g.add(s.w);
    const e=new T.Mesh(new T.PlaneGeometry(.15,.0165),new T.MeshStandardMaterial({roughness:.5,map:doku(768,84,q=>{q.fillStyle='#17181a';q.fillRect(0,0,768,84);yazi(q,ad[i],384,44,'600 46px "Segoe UI",Arial','#e9e6de')})}));e.position.set((i-1)*.165,1.052,.165);e.rotation.x=-.5;g.add(e)});
  return {g,tik(){const d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;for(const x of S){x.h.rotation.z=-h/12*TAU;x.m.rotation.z=-m/60*TAU;x.s.rotation.z=-Math.floor(s*8)/8/60*TAU}}}}
