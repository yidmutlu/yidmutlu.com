// Garajın ışığı: petek tavan alan ışığı, kırmızı şeritler, merdiven sızıntısı, far ve stop; hepsi analitik (gürültüsüz).
// Yansıma haritası oda kutusuna göre düzeltilir; zemin gölgesi tavanın 48 noktasından bir kez pişirilir.
import * as T from 'three';
export const RW=16.5,RD=12.5,RH=3.5;
export const YER={a6:[-4.95,.05],a5:[-1.6,.017],bmw4:[1.75,-.017],bmw5:[5.1,-.05]},YZ=-.8; // araba: [x, dönüş]
export const U={lam:{value:1},far:{value:1}};
const xs=Object.values(YER).map(v=>v[0].toFixed(3)).join(',');
export const GLSL=`uniform float lam,far;
const vec3 LED=vec3(1.7,1.64,1.55),SERIT=vec3(1.,.20,.085),KEHR=vec3(1.,.46,.15);
vec3 kenar(vec3 a,vec3 b){float x=clamp(dot(a,b),-.9999,.9999);return cross(a,b)*(acos(x)/sqrt(1.-x*x));}
float tavan(vec3 p,vec3 n){vec3 a=normalize(vec3(-6.7,3.4,-4.6)-p),b=normalize(vec3(6.7,3.4,-4.6)-p),c=normalize(vec3(6.7,3.4,4.6)-p),d=normalize(vec3(-6.7,3.4,4.6)-p);
  vec3 F=(kenar(a,b)+kenar(b,c)+kenar(c,d)+kenar(d,a))/6.28318;float l=length(F),z=dot(F,n)/max(l,1e-4);return l*max((l*l+z)/(l+1.),0.);}
float cizgi(vec3 p,vec3 n,vec2 q){vec3 d=vec3(0.,q-p.yz);float r=max(length(d),.05);float u=(8.1-p.x)/r,v=(8.1+p.x)/r;return max(dot(n,d/r)+.12,0.)/(r+.06)*.5*(u/sqrt(1.+u*u)+v/sqrt(1.+v*v));}
float nokta(vec3 p,vec3 n,vec3 q){vec3 d=q-p;float r=dot(d,d);return max(dot(n,d)/sqrt(r)+.1,0.)/(r+.25);}
// kısa far: sağa kalkan kesimli, yere ve kapıya düşer; stop: arkaya kırmızı
vec3 farlar(vec3 p,vec3 n){vec3 s=vec3(0.);float X[4]=float[4](${xs});for(int i=0;i<4;i++){float cx=X[i];
  if(p.z>1.2)for(int j=0;j<2;j++){vec3 L=vec3(cx+(j==0?.7:-.7),.67,1.55),d=p-L;float r=length(d);d/=r;float a=d.x/max(d.z,.05),e=d.y/max(d.z,.05);
    float kes=-.012+max(0.,-a-.02)*.20;float k=step(.05,d.z)*smoothstep(kes+.012,kes-.03,e)*exp(-a*a*1.5)*smoothstep(.05,1.9,p.z-L.z)*(.22+.7*exp(-pow((e-kes+.05)*9.,2.)));
    s+=vec3(.90,.95,1.)*k*max(dot(n,-d),0.)/(r*r+.6);}
  }
  return s*2.6;}
vec3 stoplar(vec3 p,vec3 n){float s=0.;if(p.z<-1.5){float X[4]=float[4](${xs});for(int i=0;i<4;i++)s+=nokta(p,n,vec3(X[i],.82,-3.45));}return vec3(1.,.035,.03)*s*.4;}
vec3 garaj(vec3 p,vec3 n){if(p.y>3.55)return vec3(0.);return LED*tavan(p,n)*lam
  +SERIT*(cizgi(p,n,vec2(3.2,-6.08))*.42+cizgi(p,n,vec2(.13,-6.08))*.30)
  +KEHR*(nokta(p,n,vec3(-6.55,.9,4.3))+nokta(p,n,vec3(-6.55,1.9,2.2))+nokta(p,n,vec3(-6.6,2.9,.2)))*.22+vec3(.050,.058,.074)*(.65+.35*n.y);}
`;
// Çift yüzlü yüzeyde normal hep bakana döner (A5 modelinde üçgen yönleri karışık)
{const C=T.ShaderChunk;C.normal_fragment_begin=C.normal_fragment_begin.replace(/normal = normal \* faceDirection;|normal \*= faceDirection;/,'if(dot(normal,vViewPosition)<0.)normal=-normal;')}
// Yansıma haritası oda kutusunda; noktasal ışıkların parlaması yayvan (lamba difüzörlü), cilada nokta parlama yok
export const SONDA=[0,1.45,1.1];
{const C=T.ShaderChunk;C.envmap_physical_pars_fragment=C.envmap_physical_pars_fragment.replace('vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );',`
  vec3 wp_=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  if(wp_.y<3.55&&abs(wp_.x)<8.25){const vec3 bh=vec3(8.2,1.73,6.2),bm=vec3(0.,1.73,0.);vec3 r_=reflectVec+vec3(1e-5),q_=(sign(r_)*bh+bm-wp_)/r_;reflectVec=normalize(wp_+r_*max(min(min(q_.x,q_.y),q_.z),.01)-vec3(${SONDA.map(v=>v.toFixed(2))}));}
  vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );`);
 C.lights_physical_pars_fragment=C.lights_physical_pars_fragment.replace('clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );','')
  .replace('reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );','PhysicalMaterial m2_=material;m2_.roughness=max(m2_.roughness,.42);reflectedLight.directSpecular += min(irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, m2_ ),vec3(.12))*smoothstep(.13,.4,material.roughness);')}
// Malzemeyi garaj ışığına bağlar. oda: far ve stop da vurur. pul: metalik boya pulu gücü
export function bagla(m,{oda=false,pul=0}={}){if(m.userData.bagli||!m.isMeshStandardMaterial)return m;m.userData.bagli=1;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+GLSL+(pul?`float h1(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
   vec3 h3(vec3 p){return vec3(h1(p),h1(p+17.3),h1(p+41.7))*2.-1.;}`:'')).replace('#include <lights_fragment_maps>',`
   vec3 gp_=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz,gn_=inverseTransformDirection(geometryNormal,viewMatrix);
   irradiance+=3.14159*(garaj(gp_,gn_)${oda?'+(farlar(gp_,gn_)+stoplar(gp_,gn_))*far':''});
   #include <lights_fragment_maps>
   ${pul?`{vec3 c_=gp_*1100.;float w_=length(fwidth(c_)),g_=1.-smoothstep(.5,2.2,w_);if(g_>0.){vec3 i_=floor(c_),t_=normalize(gn_+h3(i_)*.55);vec3 v_=normalize(cameraPosition-gp_),r_=reflect(-v_,t_);
     radiance*=1.+g_*${pul.toFixed(2)}*(pow(max(r_.y,0.),6.)*3.*step(.55,h1(i_+3.))-.35);}}`:''}`)};
  m.customProgramCacheKey=()=>'garaj'+oda+pul;return m}

/* Zemin gölgesi: tavandaki noktalardan arabaların düzlem izdüşümü. R: tavan ışığı biçim çarpanı, G: açıklık */
export function pisir(ren,sc,hafif){const N=hafif?18:56,W=hafif?640:1280,H=Math.round(W*RD/RW),o={type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false};
  const siluet=new T.WebGLRenderTarget(W,H,{depthBuffer:false,generateMipmaps:false,samples:4}),A=new T.WebGLRenderTarget(W,H,o),B=new T.WebGLRenderTarget(W,H,o);
  const L=new T.Vector3(),duz=new T.ShaderMaterial({uniforms:{L:{value:L}},side:T.DoubleSide,depthTest:false,depthWrite:false,vertexShader:`uniform vec3 L;void main(){vec4 w=modelMatrix*vec4(position,1.);float t=L.y/max(L.y-w.y,.2);vec2 q=L.xz+(w.xz-L.xz)*t;gl_Position=vec4(q.x/${RW/2},-q.y/${RD/2},0.,1.);}`,fragmentShader:'void main(){gl_FragColor=vec4(0.,0.,0.,1.);}'});
  const kam=new T.OrthographicCamera(-RW,RW,RW,-RW,.1,20);kam.position.set(0,9,0);kam.lookAt(0,0,0);kam.layers.set(3);
  const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{t:{value:siluet.texture},L:{value:L},n:{value:1/N},tek:{value:0}},depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D t;uniform vec3 L;uniform float n,tek;varying vec2 v;void main(){vec3 p=vec3((v.x-.5)*${RW},0.,(.5-v.y)*${RD}),d=L-p;float r=dot(d,d),s=mix(texture2D(t,v).r,1.,tek);gl_FragColor=vec4(n*s*L.y*L.y/(3.14159*r*r)*123.,n*s,0.,1.);}`})),qs=new T.Scene();q.frustumCulled=false;q.layers.set(3);qs.add(q);
  let i=N;const bos=new T.Color(1,1,1),eski=new T.Color();
  const nokta=k=>{const a=(k+.5)/N,b=(k*.61803)%1;L.set((a-.5)*13.4,3.4,(b-.5)*9.2)};
  const topla=(hedef,tek,k,sil)=>{q.material.uniforms.tek.value=tek;const ac=ren.autoClear;ren.autoClear=false;ren.setRenderTarget(hedef);if(sil){ren.setClearColor(0,0);ren.clear()}ren.render(qs,kam);ren.autoClear=ac};
  // arabasız ilk hal
  const once=ren.getRenderTarget();for(let k=0;k<N;k++){nokta(k);topla(A,1,k,!k)}ren.setRenderTarget(once);kam.updateMatrixWorld();
  const doku={value:A.texture};let on=A,arka=B;
  return {doku,basla(){i=0},bitti:()=>i>=N,tik(n=1){if(i>=N)return;ren.getClearColor(eski);const ea=ren.getClearAlpha(),bg=sc.background,en=sc.environment,sm=ren.shadowMap.enabled;
    for(;n-->0&&i<N;i++){nokta(i);sc.background=null;sc.overrideMaterial=duz;ren.setRenderTarget(siluet);ren.setClearColor(bos,1);ren.render(sc,kam);sc.overrideMaterial=null;topla(arka,0,i,!i)}
    sc.background=bg;ren.setRenderTarget(null);ren.setClearColor(eski,ea);if(i>=N){[on,arka]=[arka,on];doku.value=on.texture}}}}

/* Yansıma haritaları: lamba açık, kapalı+far, kapalı */
export function sonda(ren,sc,hafif){const p=new T.PMREMGenerator(ren),s=256,cek=()=>{const rt=new T.WebGLCubeRenderTarget(s,{type:T.HalfFloatType,generateMipmaps:false}),c=new T.CubeCamera(.1,60,rt);c.position.set(...SONDA);c.children.forEach(k=>k.layers.set(0));sc.add(c);c.update(ren,sc);sc.remove(c);const t=p.fromCubemap(rt.texture).texture;rt.dispose();return t};
  return {hazirla:()=>p.compileCubemapShader(),cek}}
