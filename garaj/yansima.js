// Zemindeki yansıma: sahne aynadan yarım çözünürlükte çizilir, mip zinciriyle gürültüsüz bulanıklaşır.
// Bulanıklık, yansıyan şeyin zemine uzaklığıyla büyür: dipte net, yukarıda yumuşak ve dikine uzun.
import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
// ek: {uniforms, pars, renk} verilirse opak zemin çizer (renk: 'vec3 taban; float pur; float ayna' dolduran GLSL)
export function yansima(geo,{guc=.5,bulanik=.012,renk=0xffffff,hafif=false,ek=null}={}){
  const o=hafif?.4:.6,n=hafif?3:5,dt=new T.DepthTexture(4,4,T.FloatType);
  const r=new Reflector(geo,{textureWidth:Math.round(innerWidth*o),textureHeight:Math.round(innerHeight*o),multisample:hafif?0:4,clipBias:.001,color:renk,shader:{name:'Yansima',
    uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},guc:{value:guc},bl:{value:bulanik},tDepth:{value:null},iP:{value:new T.Matrix4()},boy:{value:new T.Vector2(1,1)}},
    vertexShader:'uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;varying vec2 vU;void main(){vU=uv;u=textureMatrix*vec4(position,1.);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:`uniform vec3 color;uniform sampler2D tDiffuse,tDepth;uniform float guc,bl;uniform mat4 iP;uniform vec2 boy;varying vec4 u;varying vec3 w;varying vec2 vU;${ek?ek.pars:''}
      float uz(vec2 q){vec4 p=iP*vec4(vec3(q,texture2D(tDepth,q).r)*2.-1.,1.);return min(length(p.xyz/p.w),40.);}
      void main(){vec2 q=u.xy/u.w;vec3 v=cameraPosition-w;float d=length(v),c=clamp(v.y/d,0.,1.);
        vec3 taban=vec3(0.);float pur=1.,ayna=1.;vec2 egim=vec2(0.);${ek?ek.renk:''}
        float yk=0.;for(int i=0;i<5;i++){float a=float(i-2);yk+=min(uz(q+vec2(0.,a*bl*.5)),d+6.);}yk=max(yk*.2-d,0.);
        float R=bl*pur*(yk/(yk+d*.55)*1.7+.05)*min(1.,.4+c*2.2);R=max(R,1.2/boy.y);q+=egim*R*.6;
        float lod=max(log2(R/float(${n})*boy.y*1.15),0.);vec3 s=vec3(0.);float t=0.;
        for(int i=-${n};i<=${n};i++)for(int j=-1;j<=1;j++){float y=float(i)/float(${n});float k=exp(-2.4*y*y-.8*float(j*j));s+=min(textureLod(tDiffuse,q+vec2(float(j)*R*.22*boy.y/boy.x,y*R),lod).rgb,vec3(4.))*k;t+=k;}
        float f=.12+.88*pow(1.-c,3.6);gl_FragColor=vec4(taban+s/t*color*f*guc*ayna,1.);}`}});
  // 1. katman yalnız ana kamerada: araba içleri yansımaya çizilmez
  const rt=r.getRenderTarget(),mu=r.material.uniforms;rt.depthTexture=dt;rt.texture.generateMipmaps=true;rt.texture.minFilter=T.LinearMipmapLinearFilter;mu.tDepth.value=dt;if(ek)Object.assign(mu,ek.uniforms);
  const b=r.onBeforeRender;r.sus=false;r.onBeforeRender=function(a,s,c){if(r.sus||r.ayri||c.isOrthographicCamera||!c.layers.isEnabled(1))return;b.call(r,a,s,c);mu.iP.value.copy(r.camera.projectionMatrix).invert()};
  // ana çizimden önce ayrı çağrılırsa üç kat hızlı: iç içe çizim her karede bütün malzemeleri yeniden kurduruyor
  r.ciz=(a,s,c)=>{r.ayri=true;if(!r.visible||r.sus)return;r.updateWorldMatrix(true,false);b.call(r,a,s,c);mu.iP.value.copy(r.camera.projectionMatrix).invert()};
  if(ek)r.material.depthWrite=true;else Object.assign(r.material,{transparent:true,blending:T.AdditiveBlending,depthWrite:false});r.renderOrder=ek?0:5;
  r.boyut=()=>{const w=Math.round(innerWidth*o),h=Math.round(innerHeight*o);rt.setSize(w,h);mu.boy.value.set(w,h)};r.boyut();return r}
