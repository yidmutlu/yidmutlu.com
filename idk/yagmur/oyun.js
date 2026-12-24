var op=0,au=1,lp=2;var oo=1,cp=2,Zr=3,Ci=0,An=1,qt=2,Zs=0,Qr=1,Qs=2,ou=3,lu=4,lo=5;var er=100,hp=101,up=102,dp=103,jl=104,fp=200,ea=201,pp=202,mp=203,cu=204,co=205,gp=206,xp=207,bp=208,yp=209,_p=210,vp=211,Mp=212,Sp=213,wp=214,yl=0,Pr=1,_l=2,Ir=3,vl=4,Ml=5,Sl=6,wl=7,hu=0,Tp=1,Ep=2,$n=0,uu=1,du=2,fu=3,pu=4,mu=5,gu=6,xu=7,qh="attached",Ap="detached",bu=300,ss=301,ws=302,ho=303,uo=304,ms=1e3,Kn=1001,Lr=1002,Et=1003,ta=1004;var fo=1005;var Wt=1006,Yl=1007;var Pi=1008;var Nn=1009,yu=1010,_u=1011,na=1012,Jl=1013,fi=1014,Rn=1015,Hn=1016,$l=1017,Zl=1018,tr=1020,vu=35902,Mu=35899,Su=1021,wu=1022,Zn=1023,wi=1026,Ii=1027,Ql=1028,ec=1029,Ts=1030,tc=1031;var nc=1033,po=33776,mo=33777,go=33778,xo=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,uc=37489,bo=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,bc=37813,yc=37814,_c=37815,vc=37816,Mc=37817,Sc=37818,wc=37819,Tc=37820,Ec=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,yo=36285,Lc=36286;var Hs=2300,Gs=2301,xl=2302,Xh=2303,Kh=2400,jh=2401,Yh=2402,Rp=2500;var Tu=0,_o=1,ia=2,Cp=3200;var Dc=0,Pp=1,Qn="",Qt="srgb",Tn="srgb-linear",La="linear",Tt="srgb";var bl=7680;var Ip=519,Lp=512,Dp=513,Np=514,Eu=515,kp=516,Fp=517,Au=518,Ru=519,Cu=35044,sa=35048;var nr="300 es",jn=2e3,Dr=2001;function gg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xg.Float16Array=Float16Array);function bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=Nr("canvas");return i.style.display="block",i}var df={},kr=null;function Da(...i){let e="THREE."+i.shift();kr?kr("log",e,...i):console.log(e,...i)}function Op(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Op(i);let e="THREE."+i.shift();if(kr)kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Op(i);let e="THREE."+i.shift();if(kr)kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in df||(df[e]=!0,We(...i))}function Bp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zp={[yl]:yl,[_l]:Sl,[vl]:vl,[Ir]:Ml,[Pr]:Pr,[Sl]:_l,[wl]:wl,[Ml]:Ir},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ff=1234567,Ra=Math.PI/180,Vs=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Pu(i,e){return(i%e+e)%e}function yg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _g(i,e,t){return i!==e?(t-i)/(e-i):0}function Ca(i,e,t){return(1-t)*i+t*e}function vg(i,e,t,n){return Ca(i,e,1-Math.exp(-t*n))}function Mg(i,e=1){return e-Math.abs(Pu(i,e*2)-e)}function Sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Eg(i,e){return i+Math.random()*(e-i)}function Ag(i){return i*(.5-Math.random())}function Rg(i){i!==void 0&&(ff=i);let e=ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cg(i){return i*Ra}function Pg(i){return i*Vs}function Ig(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kc={DEG2RAD:Ra,RAD2DEG:Vs,generateUUID:pi,clamp:ot,euclideanModulo:Pu,mapLinear:yg,inverseLerp:_g,lerp:Ca,damp:vg,pingpong:Mg,smoothstep:Sg,smootherstep:wg,randInt:Tg,randFloat:Eg,randFloatSpread:Ag,seededRandom:Rg,degToRad:Cg,radToDeg:Pg,isPowerOfTwo:Ig,ceilPowerOfTwo:Lg,floorPowerOfTwo:vo,setQuaternionFromProperEuler:Dg,normalize:Lu,denormalize:Iu},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*b;g<0&&(d=-d,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gh.copy(this).projectOnVector(e),this.sub(gh)}reflect(e){return this.sub(gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new F,pf=new On,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=s[0],g=s[3],m=s[6],_=s[1],S=s[4],y=s[7],w=s[2],v=s[5],x=s[8];return r[0]=a*b+o*_+l*w,r[3]=a*g+o*S+l*v,r[6]=a*m+o*y+l*x,r[1]=c*b+h*_+u*w,r[4]=c*g+h*S+u*v,r[7]=c*m+h*y+u*x,r[2]=d*b+f*_+p*w,r[5]=d*g+f*S+p*v,r[8]=d*m+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xh=new tt,mf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:La,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var ht=Ng();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Nr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kg=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bh(s[a].image)):r.push(bh(s[a]))}else r=bh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Fg=0,yh=new F,Jt=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Wt,a=Pi,o=Zn,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=pi(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=bu;Jt.DEFAULT_ANISOTROPY=1;var st=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(f+1)/2,w=(m+1)/2,v=(h+d)/4,x=(u+b)/4,M=(p+g)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=x/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=v/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-b)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends El{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Na=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var it=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ug,e,Og)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),hs.crossVectors(n,Fn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),hs.crossVectors(n,Fn)),hs.normalize(),Bo.crossVectors(Fn,hs),s[0]=hs.x,s[4]=Bo.x,s[8]=Fn.x,s[1]=hs.y,s[5]=Bo.y,s[9]=Fn.y,s[2]=hs.z,s[6]=Bo.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],_=n[3],S=n[7],y=n[11],w=n[15],v=s[0],x=s[4],M=s[8],C=s[12],R=s[1],D=s[5],N=s[9],k=s[13],G=s[2],H=s[6],Q=s[10],q=s[14],he=s[3],Y=s[7],ee=s[11],ye=s[15];return r[0]=a*v+o*R+l*G+c*he,r[4]=a*x+o*D+l*H+c*Y,r[8]=a*M+o*N+l*Q+c*ee,r[12]=a*C+o*k+l*q+c*ye,r[1]=h*v+u*R+d*G+f*he,r[5]=h*x+u*D+d*H+f*Y,r[9]=h*M+u*N+d*Q+f*ee,r[13]=h*C+u*k+d*q+f*ye,r[2]=p*v+b*R+g*G+m*he,r[6]=p*x+b*D+g*H+m*Y,r[10]=p*M+b*N+g*Q+m*ee,r[14]=p*C+b*k+g*q+m*ye,r[3]=_*v+S*R+y*G+w*he,r[7]=_*x+S*D+y*H+w*Y,r[11]=_*M+S*N+y*Q+w*ee,r[15]=_*C+S*k+y*q+w*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],_=l*f-c*d,S=o*f-c*u,y=o*d-l*u,w=a*f-c*h,v=a*d-l*h,x=a*u-o*h;return t*(b*_-g*S+m*y)-n*(p*_-g*w+m*v)+s*(p*S-b*w+m*x)-r*(p*y-b*v+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],_=t*o-n*a,S=t*l-s*a,y=t*c-r*a,w=n*l-s*o,v=n*c-r*o,x=s*c-r*l,M=h*b-u*p,C=h*g-d*p,R=h*m-f*p,D=u*g-d*b,N=u*m-f*b,k=d*m-f*g,G=_*k-S*N+y*D+w*R-v*C+x*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return e[0]=(o*k-l*N+c*D)*H,e[1]=(s*N-n*k-r*D)*H,e[2]=(b*x-g*v+m*w)*H,e[3]=(d*v-u*x-f*w)*H,e[4]=(l*R-a*k-c*C)*H,e[5]=(t*k-s*R+r*C)*H,e[6]=(g*y-p*x-m*S)*H,e[7]=(h*x-d*y+f*S)*H,e[8]=(a*N-o*R+c*M)*H,e[9]=(n*R-t*N-r*M)*H,e[10]=(p*v-b*y+m*_)*H,e[11]=(u*y-h*v-f*_)*H,e[12]=(o*C-a*D-l*M)*H,e[13]=(t*D-n*C+s*M)*H,e[14]=(b*S-p*w-g*_)*H,e[15]=(h*w-u*S+d*_)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,b=a*h,g=a*u,m=o*u,_=l*c,S=l*h,y=l*u,w=n.x,v=n.y,x=n.z;return s[0]=(1-(b+m))*w,s[1]=(f+y)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(f-y)*v,s[5]=(1-(d+m))*v,s[6]=(g+_)*v,s[7]=0,s[8]=(p+S)*x,s[9]=(g-_)*x,s[10]=(1-(d+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,h=1/o,u=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===jn)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===Dr)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new F,ai=new it,Ug=new F(0,0,0),Og=new F(1,1,1),hs=new F,Bo=new F,Fn=new F,xf=new it,bf=new On,Ki=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bg=0,yf=new F,xr=new On,zi=new it,zo=new F,xa=new F,zg=new F,Hg=new On,_f=new F(1,0,0),vf=new F(0,1,0),Mf=new F(0,0,1),Sf={type:"added"},Gg={type:"removed"},br={type:"childadded",child:null},_h={type:"childremoved",child:null},vh=!0,Mh=!0,At=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ki,n=new On,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new tt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=vh,this.matrixWorldAutoUpdate=Mh,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(Mf,e)}translateOnAxis(e,t){return yf.copy(e).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(Mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zo.copy(e):zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(xa,zo,this.up):zi.lookAt(zo,xa,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(zi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),br.child=e,this.dispatchEvent(br),br.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh=e}};At.DEFAULT_UP=new F(0,1,0);var ui=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Pu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sh(a,r,e+1/3),this.g=Sh(a,r,e),this.b=Sh(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return ht.workingToColorSpace(mn.copy(this),e),Math.round(ot(mn.r*255,0,255))*65536+Math.round(ot(mn.g*255,0,255))*256+Math.round(ot(mn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Qt){ht.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(ks),oi.s===0&&(oi.h=ks.h),ks.s===0&&(ks.h=oi.h);let n=Ca(oi.h,ks.h,t),s=Ca(oi.s,ks.s,t),r=Ca(oi.l,ks.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new qe;qe.NAMES=Hp;var Ws=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new F,Hi=new F,wh=new F,Gi=new F,yr=new F,_r=new F,wf=new F,Th=new F,Eh=new F,Ah=new F,Rh=new st,Ch=new st,Ph=new st,Fa=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Hi.subVectors(n,t),wh.subVectors(e,t);let a=li.dot(li),o=li.dot(Hi),l=li.dot(wh),c=Hi.dot(Hi),h=Hi.dot(wh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(e,t),Ch.fromBufferAttribute(e,n),Ph.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ph,r.z),a}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Hi.subVectors(e,t),li.cross(Hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),li.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,n),_r.subVectors(r,n),Th.subVectors(e,n);let l=yr.dot(Th),c=_r.dot(Th);if(l<=0&&c<=0)return t.copy(n);Eh.subVectors(e,s);let h=yr.dot(Eh),u=_r.dot(Eh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(yr,a);Ah.subVectors(e,r);let f=yr.dot(Ah),p=_r.dot(Ah);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_r,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return wf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(wf,o);let m=1/(g+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(yr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),Go.subVectors(this.max,ba),vr.subVectors(e.a,ba),Mr.subVectors(e.b,ba),Sr.subVectors(e.c,ba),!Ih(Wg,vr,Mr,Sr,Go)))return!1;us.subVectors(Mr,vr),ds.subVectors(Sr,Mr),Fs.subVectors(vr,Sr);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Fs.z,Fs.y,us.z,0,-us.x,ds.z,0,-ds.x,Fs.z,0,-Fs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Fs.y,Fs.x,0];return Ih(t,vr,Mr,Sr,Go)?(Vo.crossVectors(us,ds),t=[Vo.x,Vo.y,Vo.z],Ih(t,vr,Mr,Sr,Go)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new F,new F,new F,new F,new F,new F,new F,new F],ci=new F,Ho=new Bn,vr=new F,Mr=new F,Sr=new F,us=new F,ds=new F,Fs=new F,ba=new F,Go=new F,Vo=new F,Us=new F,Wg=[1,0,0,0,1,0,0,0,1];function Ih(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yt=new F,Wo=new be,qg=0,Ut=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cu,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lu(e,this.array)}};var Or=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Br=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xg=new Bn,ya=new F,Lh=new F,Pn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(Lh)),this.expandByPoint(ya.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kg=0,Xn=new it,Dh=new At,wr=new F,Un=new Bn,_a=new Bn,vi=new F,qo=new F,Xo=new F,Lt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gg(e)?Br:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,Un.min),Xo.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(qo),this.boundingBox.expandByPoint(Xo)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(qo.addVectors(Un.min,_a.min),Xo.addVectors(Un.max,_a.max),Un.expandByPoint(qo),Un.expandByPoint(Xo)):(Un.expandByPoint(_a.min),Un.expandByPoint(_a.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(e,c),vi.add(wr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;let h=new F,u=new F,d=new F,f=new be,p=new be,b=new be,g=new F,m=new F;function _(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),b.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let N=1/(p.x*b.y-b.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(N),o[C].add(g),o[R].add(g),o[D].add(g),l[C].add(m),l[R].add(m),l[D].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,R=S.length;C<R;++C){let D=S[C],N=D.start,k=D.count;for(let G=N,H=Math.min(e.count,N+k);G<H;G+=3)_(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new F,w=new F,v=new F,x=new F;function M(C){v.fromBufferAttribute(s,C),x.copy(v);let R=o[C];y.copy(R),y.sub(v.multiplyScalar(v.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,R);let N=w.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,R=n.count;C<R;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ut(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cu,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new F,Hr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lu(e,this.data.array)}},Nh=new F,jg=new F,Yg=new tt,hi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nh.subVectors(n,t).cross(jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yg.getNormalMatrix(e),s=this.coplanarPoint(Nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jg=0,In=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Qr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=co,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new F,kh=new F,Ko=new F,jo=new F,qs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kh.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(kh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ko),o=jo.dot(this.direction),l=-jo.dot(Ko),c=jo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kh).addScaledVector(Ko,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,S=n.z-a.z,y=Math.abs(l),w=Math.abs(c),v=Math.abs(h),x,M,C,R,D,N,k,G,H,Q,q,he;if(y>=w&&y>=v?(C=l,N=u,H=p,he=m,l>=0?(x=c,M=h,R=d,D=f,k=b,G=g,Q=_,q=S):(x=h,M=c,R=f,D=d,k=g,G=b,Q=S,q=_)):w>=v?(C=c,N=d,H=b,he=_,c>=0?(x=h,M=l,R=f,D=u,k=g,G=p,Q=S,q=m):(x=l,M=h,R=u,D=f,k=p,G=g,Q=m,q=S)):(C=h,N=f,H=g,he=S,h>=0?(x=l,M=c,R=u,D=d,k=p,G=b,Q=m,q=_):(x=c,M=l,R=d,D=u,k=b,G=p,Q=_,q=m)),C===0)return null;let Y=x/C,ee=M/C,ye=1/C,Le=R-Y*N,Ye=D-ee*N,P=k-Y*H,z=G-ee*H,Z=Q-Y*he,ue=q-ee*he,O=Z*z-ue*P,$=Le*ue-Ye*Z,ge=P*Ye-z*Le;if(s){if(O<0||$<0||ge<0)return null}else if((O<0||$<0||ge<0)&&(O>0||$>0||ge>0))return null;let te=O+$+ge;if(te===0)return null;let oe=ye*(O*N+$*H+ge*he);return(te>0?oe<0:oe>0)?null:this.at(oe/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ef=new it,Os=new qs,Yo=new Pn,Af=new F,Jo=new F,$o=new F,Zo=new F,Rf=new F,Cf=new F,Pf=new F,Qo=new be,el=new be,tl=new be,Fh=new st,nl=new st,If=new F,il=new F,Qe=class extends At{constructor(e=new Lt,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){nl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Fh.fromBufferAttribute(a[c],t),o?nl.addScaledVector(Fh,u):nl.addScaledVector(Fh.sub(n),u))}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Yo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Yo,Af)===null||Os.origin.distanceToSquared(Af)>(e.far-e.near)**2))&&(Ef.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=S;y<w;y+=3){let v=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);s=sl(this,m,e,n,c,h,u,v,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let _=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=sl(this,a,e,n,c,h,u,_,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=S;y<w;y+=3){let v=y,x=y+1,M=y+2;s=sl(this,m,e,n,c,h,u,v,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let _=g,S=g+1,y=g+2;s=sl(this,a,e,n,c,h,u,_,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $g(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ci,o),l===null)return null;il.copy(o),il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Jo),i.getVertexAttribute("position",l,$o),i.getVertexAttribute("position",c,Zo);let h=$g(i,e,t,n,Jo,$o,Zo,If);if(h){let u=new F;Fa.getBarycoord(If,Jo,$o,Zo,u),s&&(i.getVertexAttribute("uv",o,Qo),i.getVertexAttribute("uv",l,el),i.getVertexAttribute("uv",c,tl),h.uv=new be().addScaledVector(Qo,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),r&&(i.getVertexAttribute("uv1",o,Qo),i.getVertexAttribute("uv1",l,el),i.getVertexAttribute("uv1",c,tl),h.uv1=new be().addScaledVector(Qo,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),a&&(i.getVertexAttribute("normal",o,Rf),i.getVertexAttribute("normal",l,Cf),i.getVertexAttribute("normal",c,Pf),h.normal=new F().addScaledVector(Rf,u.x).addScaledVector(Cf,u.y).addScaledVector(Pf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Fa.getNormal(Jo,$o,Zo,d.normal),h.face=d,h.barycoord=u}return h}var va=new st,Lf=new st,Df=new st,Nf=new st,Ma=new st,rl=new F,Uh=new Pn,kf=new it,Oh=new qs,Ua=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uh.copy(this.boundingSphere),Uh.applyMatrix4(s),e.ray.intersectsSphere(Uh)!==!1&&(kf.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(kf),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ma.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ma),n.x=Ma.x,n.y=Ma.y,n.z=Ma.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Lf.fromBufferAttribute(s.attributes.skinIndex,e),Df.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(va.copy(t),t.set(0,0,0,0)):(va.set(t.x,t.y,t.z,1),t.set(0,0,0)),va.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Df.getComponent(r);if(a!==0){let o=Lf.getComponent(r);Nf.copy(va).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Nf,a)}}return t.isVector4&&(t.w=va.w),t.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},gs=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Et,h=Et,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new it,Zg=new it,Oa=class i{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Zg;Ff.multiplyMatrices(o,t[r]),Ff.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gs(t,e,e,Zn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new Gr),this.bones.push(a),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Jn=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new it,Uf=new it,al=[],Of=new Bn,Qg=new it,Sa=new Qe,wa=new Pn,Ba=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Of.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),wa.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Uf.multiplyMatrices(n,Tr),Sa.matrixWorld=Uf,Sa.raycast(e,al);for(let a=0,o=al.length;a<o;a++){let l=al[a];l.instanceId=r,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(s*this.count),s,this.count,Ql,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new Pn,e0=new be(.5,.5),ol=new F,xs=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],g=r[10],m=r[11],_=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-p,w-_).normalize(),s[1].setComponents(c+a,f+h,m+p,w+_).normalize(),s[2].setComponents(c+o,f+u,m+b,w+S).normalize(),s[3].setComponents(c-o,f-u,m-b,w-S).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,w-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,w-y).normalize(),t===jn)s[5].setComponents(c+l,f+d,m+g,w+y).normalize();else if(t===Dr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=e0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bf=new it,Rl=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(Bf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var bs=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cl=new F,Pl=new F,zf=new it,Ta=new qs,ll=new Pn,Bh=new F,Hf=new F,ji=class extends At{constructor(e=new Lt,t=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cl.fromBufferAttribute(t,s-1),Pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cl.distanceTo(Pl);e.setAttribute("lineDistance",new gt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;zf.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(zf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=h.getX(b),_=h.getX(b+1),S=cl(this,e,Ta,l,m,_,b);S&&t.push(S)}if(this.isLineLoop){let b=h.getX(p-1),g=h.getX(f),m=cl(this,e,Ta,l,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=cl(this,e,Ta,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=cl(this,e,Ta,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Cl.fromBufferAttribute(o,s),Pl.fromBufferAttribute(o,r),t.distanceSqToSegment(Cl,Pl,Bh,Hf)>n)return;Bh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bh);if(!(c<e.near||c>e.far))return{distance:c,point:Hf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Gf=new F,Vf=new F,za=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gf.fromBufferAttribute(t,s),Vf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gf.distanceTo(Vf);e.setAttribute("lineDistance",new gt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ha=class extends ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wf=new it,Jh=new qs,hl=new Pn,ul=new F,Ga=class extends At{constructor(e=new Lt,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Wf.copy(s).invert(),Jh.copy(e.ray).applyMatrix4(Wf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let g=c.getX(p);ul.fromBufferAttribute(u,g),qf(ul,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)ul.fromBufferAttribute(u,p),qf(ul,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qf(i,e,t,n,s,r,a){let o=Jh.distanceSqToPoint(i);if(o<t){let l=new F;Jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Va=class extends Jt{constructor(e=[],t=ss,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Yi=class extends Jt{constructor(e,t,n=fi,s,r,a,o=Et,l=Et,c,h=wi,u=1){if(h!==wi&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wa=class extends Yi{constructor(e,t=fi,n=ss,s,r,a=Et,o=Et,l,c=wi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qa=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function p(b,g,m,_,S,y,w,v,x,M,C){let R=y/x,D=w/M,N=y/2,k=w/2,G=v/2,H=x+1,Q=M+1,q=0,he=0,Y=new F;for(let ee=0;ee<Q;ee++){let ye=ee*D-k;for(let Le=0;Le<H;Le++){let Ye=Le*R-N;Y[b]=Ye*_,Y[g]=ye*S,Y[m]=G,c.push(Y.x,Y.y,Y.z),Y[b]=0,Y[g]=0,Y[m]=v>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Le/x),u.push(1-ee/M),q+=1}}for(let ee=0;ee<M;ee++)for(let ye=0;ye<x;ye++){let Le=d+ye+H*ee,Ye=d+ye+H*(ee+1),P=d+(ye+1)+H*(ee+1),z=d+(ye+1)+H*ee;l.push(Le,Ye,z),l.push(Ye,P,z),he+=6}o.addGroup(f,he,C),f+=he,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ln=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],g=n/2,m=0;_(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function _(){let y=new F,w=new F,v=0,x=(t-e)/n;for(let M=0;M<=r;M++){let C=[],R=M/r,D=R*(t-e)+e;for(let N=0;N<=s;N++){let k=N/s,G=k*l+o,H=Math.sin(G),Q=Math.cos(G);w.x=D*H,w.y=-R*n+g,w.z=D*Q,u.push(w.x,w.y,w.z),y.set(H,x,Q).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-R),C.push(p++)}b.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let R=b[C][M],D=b[C+1][M],N=b[C+1][M+1],k=b[C][M+1];(e>0||C!==0)&&(h.push(R,D,k),v+=3),(t>0||C!==r-1)&&(h.push(D,N,k),v+=3)}c.addGroup(m,v,0),m+=v}function S(y){let w=p,v=new be,x=new F,M=0,C=y===!0?e:t,R=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let N=0;N<=s;N++){let G=N/s*l+o,H=Math.cos(G),Q=Math.sin(G);x.x=C*Q,x.y=g*R,x.z=C*H,u.push(x.x,x.y,x.z),d.push(0,R,0),v.x=H*.5+.5,v.y=Q*.5*R+.5,f.push(v.x,v.y),p++}for(let N=0;N<s;N++){let k=w+N,G=D+N;y===!0?h.push(G,G+1,k):h.push(G+1,G,k),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class i extends Ln{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Il=class i extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new F,y=new F,w=new F;for(let v=0;v<t.length;v+=3)f(t[v+0],S),f(t[v+1],y),f(t[v+2],w),l(S,y,w,_)}function l(_,S,y,w){let v=w+1,x=[];for(let M=0;M<=v;M++){x[M]=[];let C=_.clone().lerp(y,M/v),R=S.clone().lerp(y,M/v),D=v-M;for(let N=0;N<=D;N++)N===0&&M===v?x[M][N]=C:x[M][N]=C.clone().lerp(R,N/D)}for(let M=0;M<v;M++)for(let C=0;C<2*(v-M)-1;C++){let R=Math.floor(C/2);C%2===0?(d(x[M][R+1]),d(x[M+1][R]),d(x[M][R])):(d(x[M][R+1]),d(x[M+1][R+1]),d(x[M+1][R]))}}function c(_){let S=new F;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(_),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let _=new F;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let y=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(y,1-w)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let S=a[_+0],y=a[_+2],w=a[_+4],v=Math.max(S,y,w),x=Math.min(S,y,w);v>.9&&x<.1&&(S<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,S){let y=_*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let _=new F,S=new F,y=new F,w=new F,v=new be,x=new be,M=new be;for(let C=0,R=0;C<r.length;C+=9,R+=6){_.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),v.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),w.copy(_).add(S).add(y).divideScalar(3);let D=g(w);b(v,R+0,_,D),b(x,R+2,S,D),b(M,R+4,y,D)}}function b(_,S,y,w){w<0&&_.x===1&&(a[S]=_.x-1),y.x===0&&y.z===0&&(a[S]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new it;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ll=class extends Wr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Xf=new F,Kf=new F,zh=new Du,Hh=new Du,Gh=new Du,qr=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kf.subVectors(s[0],s[1]).add(s[0]),c=Kf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),zh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,g),Hh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,g),Gh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Hh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(zh.calc(l),Hh.calc(l),Gh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function t0(i,e){let t=1-i;return t*t*e}function n0(i,e){return 2*(1-i)*i*e}function i0(i,e){return i*i*e}function Pa(i,e,t,n){return t0(i,e)+n0(i,t)+i0(i,n)}function s0(i,e){let t=1-i;return t*t*t*e}function r0(i,e){let t=1-i;return 3*t*t*i*e}function a0(i,e){return 3*(1-i)*i*i*e}function o0(i,e){return i*i*i*e}function Ia(i,e,t,n,s){return s0(i,e)+r0(i,t)+a0(i,n)+o0(i,s)}var Xa=class extends zn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(e,s.x,r.x,a.x,o.x),Ia(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends zn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(e,s.x,r.x,a.x,o.x),Ia(e,s.y,r.y,a.y,o.y),Ia(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends zn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends zn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends zn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(e,s.x,r.x,a.x),Pa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends zn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(e,s.x,r.x,a.x),Pa(e,s.y,r.y,a.y),Pa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jf(o,l.x,c.x,h.x,u.x),jf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},kl=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:qr,CubicBezierCurve:Xa,CubicBezierCurve3:Dl,EllipseCurve:Wr,LineCurve:Ka,LineCurve3:Nl,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Xs,SplineCurve:Ya}),Fl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new kl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends Fl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ka(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ja(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Xa(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Wr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_s=class extends Ja{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ja().fromJSON(s))}return this}};function l0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Gp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=f0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $a(r,a,t,o,l,c,0),a}function Gp(i,e,t,n,s){let r;if(s===w0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Yf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Yf(a/n|0,i[a],i[a+1],r);return r&&Xr(r,r.next)&&(Qa(r),r=r.next),r}function Ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $a(i,e,t,n,s,r,a){if(!i)return;!a&&r&&b0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?h0(i,n,s,r):c0(i)){e.push(l.i,i.i,c.i),Qa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=u0(Ks(i),e),$a(i,e,t,n,s,r,2)):a===2&&d0(i,e,t,n,s,r):$a(Ks(i),e,t,n,s,r,1);break}}}function c0(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ea(s,o,r,l,a,c,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function h0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),b=Math.max(o,l,c),g=Math.max(h,u,d),m=$h(f,p,e,t,n),_=$h(b,g,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=m&&y&&y.z<=_;){if(S.x>=f&&S.x<=b&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Ea(o,h,l,u,c,d,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=b&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ea(o,h,l,u,c,d,y.x,y.y)&&Bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=b&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Ea(o,h,l,u,c,d,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ea(o,h,l,u,c,d,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function u0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xr(n,s)&&Wp(n,t,t.next,s)&&Za(n,s)&&Za(s,n)&&(e.push(n.i,t.i,s.i),Qa(t),Qa(t.next),t=i=s),t=t.next}while(t!==i);return Ks(t)}function d0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&v0(a,o)){let l=qp(a,o);a=Ks(a,a.next),l=Ks(l,l.next),$a(a,e,t,n,s,r,0),$a(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function f0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Gp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_0(c))}s.sort(p0);for(let r=0;r<s.length;r++)t=m0(s[r],t);return t}function p0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function m0(i,e){let t=g0(i,e);if(!t)return e;let n=qp(t,i);return Ks(n,n.next),Ks(t,t.next)}function g0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Xr(i,t))return t;do{if(Xr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Vp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Za(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&x0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function x0(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function b0(i,e,t,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y0(s)}function y0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function $h(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ea(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Vp(i,e,t,n,s,r,a,o)}function v0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!M0(i,e)&&(Za(i,e)&&Za(e,i)&&S0(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Xr(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xr(i,e){return i.x===e.x&&i.y===e.y}function Wp(i,e,t,n){let s=fl(Bt(i,e,t)),r=fl(Bt(i,e,n)),a=fl(Bt(t,n,i)),o=fl(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&dl(i,t,e)||r===0&&dl(i,n,e)||a===0&&dl(t,i,n)||o===0&&dl(t,e,n))}function dl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fl(i){return i>0?1:i<0?-1:0}function M0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Za(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function S0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qp(i,e){let t=Zh(i.i,i.x,i.y),n=Zh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yf(i,e,t,n){let s=Zh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qh=class{static triangulate(e,t,n=2){return l0(e,t,n)}},zs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Jf(e),$f(n,e);let a=e.length;t.forEach(Jf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$f(n,t[l]);let o=Qh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $f(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var js=class i extends Lt{constructor(e=new _s([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:T0,S,y=!1,w,v,x,M;if(m){S=m.getSpacedPoints(h),y=!0,d=!1;let K=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,K),v=new F,x=new F,M=new F}d||(g=0,f=0,p=0,b=0);let C=o.extractPoints(c),R=C.shape,D=C.holes;!zs.isClockWise(R)&&(R=R.reverse());for(let K=0,de=D.length;K<de;K++){let le=D[K];zs.isClockWise(le)&&(D[K]=le.reverse())}function k(K){let le=10000000000000001e-36,xe=K[0];for(let J=1;J<=K.length;J++){let Oe=J%K.length,Ue=K[Oe],nt=Ue.x-xe.x,se=Ue.y-xe.y,Ce=nt*nt+se*se,I=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(xe.x),Math.abs(xe.y)),bt=le*I*I;if(Ce<=bt){K.splice(Oe,1),J--;continue}xe=Ue}}k(R),D.forEach(k);let G=D.length,H=R;for(let K=0;K<G;K++){let de=D[K];R=R.concat(de)}function Q(K,de,le){return de||$e("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(de,le)}let q=R.length;function he(K,de,le){let xe,J,Oe,Ue=K.x-de.x,nt=K.y-de.y,se=le.x-K.x,Ce=le.y-K.y,I=Ue*Ue+nt*nt,bt=Ue*Ce-nt*se;if(Math.abs(bt)>Number.EPSILON){let Je=Math.sqrt(I),ct=Math.sqrt(se*se+Ce*Ce),_e=de.x-nt/Je,Nt=de.y+Ue/Je,Ke=le.x-Ce/ct,je=le.y+se/ct,A=((Ke-_e)*Ce-(je-Nt)*se)/(Ue*Ce-nt*se);xe=_e+Ue*A-K.x,J=Nt+nt*A-K.y;let T=xe*xe+J*J;if(T<=2)return new be(xe,J);Oe=Math.sqrt(T/2)}else{let Je=!1;Ue>Number.EPSILON?se>Number.EPSILON&&(Je=!0):Ue<-Number.EPSILON?se<-Number.EPSILON&&(Je=!0):Math.sign(nt)===Math.sign(Ce)&&(Je=!0),Je?(xe=-nt,J=Ue,Oe=Math.sqrt(I)):(xe=Ue,J=nt,Oe=Math.sqrt(I/2))}return new be(xe/Oe,J/Oe)}let Y=[];for(let K=0,de=H.length,le=de-1,xe=K+1;K<de;K++,le++,xe++)le===de&&(le=0),xe===de&&(xe=0),Y[K]=he(H[K],H[le],H[xe]);let ee=[],ye,Le=Y.concat();for(let K=0,de=G;K<de;K++){let le=D[K];ye=[];for(let xe=0,J=le.length,Oe=J-1,Ue=xe+1;xe<J;xe++,Oe++,Ue++)Oe===J&&(Oe=0),Ue===J&&(Ue=0),ye[xe]=he(le[xe],le[Oe],le[Ue]);ee.push(ye),Le=Le.concat(ye)}let Ye;if(g===0)Ye=zs.triangulateShape(H,D);else{let K=[],de=[];for(let le=0;le<g;le++){let xe=le/g,J=f*Math.cos(xe*Math.PI/2),Oe=p*Math.sin(xe*Math.PI/2)+b;for(let Ue=0,nt=H.length;Ue<nt;Ue++){let se=Q(H[Ue],Y[Ue],Oe);$(se.x,se.y,-J),xe===0&&K.push(se)}for(let Ue=0,nt=G;Ue<nt;Ue++){let se=D[Ue];ye=ee[Ue];let Ce=[];for(let I=0,bt=se.length;I<bt;I++){let Je=Q(se[I],ye[I],Oe);$(Je.x,Je.y,-J),xe===0&&Ce.push(Je)}xe===0&&de.push(Ce)}}Ye=zs.triangulateShape(K,de)}let P=Ye.length,z=p+b;for(let K=0;K<q;K++){let de=d?Q(R[K],Le[K],z):R[K];y?(x.copy(w.normals[0]).multiplyScalar(de.x),v.copy(w.binormals[0]).multiplyScalar(de.y),M.copy(S[0]).add(x).add(v),$(M.x,M.y,M.z)):$(de.x,de.y,0)}for(let K=1;K<=h;K++)for(let de=0;de<q;de++){let le=d?Q(R[de],Le[de],z):R[de];y?(x.copy(w.normals[K]).multiplyScalar(le.x),v.copy(w.binormals[K]).multiplyScalar(le.y),M.copy(S[K]).add(x).add(v),$(M.x,M.y,M.z)):$(le.x,le.y,u/h*K)}for(let K=g-1;K>=0;K--){let de=K/g,le=f*Math.cos(de*Math.PI/2),xe=p*Math.sin(de*Math.PI/2)+b;for(let J=0,Oe=H.length;J<Oe;J++){let Ue=Q(H[J],Y[J],xe);$(Ue.x,Ue.y,u+le)}for(let J=0,Oe=D.length;J<Oe;J++){let Ue=D[J];ye=ee[J];for(let nt=0,se=Ue.length;nt<se;nt++){let Ce=Q(Ue[nt],ye[nt],xe);y?$(Ce.x,Ce.y+S[h-1].y,S[h-1].x+le):$(Ce.x,Ce.y,u+le)}}}Z(),ue();function Z(){let K=s.length/3;if(d){let de=0,le=q*de;for(let xe=0;xe<P;xe++){let J=Ye[xe];ge(J[2]+le,J[1]+le,J[0]+le)}de=h+g*2,le=q*de;for(let xe=0;xe<P;xe++){let J=Ye[xe];ge(J[0]+le,J[1]+le,J[2]+le)}}else{for(let de=0;de<P;de++){let le=Ye[de];ge(le[2],le[1],le[0])}for(let de=0;de<P;de++){let le=Ye[de];ge(le[0]+q*h,le[1]+q*h,le[2]+q*h)}}n.addGroup(K,s.length/3-K,0)}function ue(){let K=s.length/3,de=0;O(H,de),de+=H.length;for(let le=0,xe=D.length;le<xe;le++){let J=D[le];O(J,de),de+=J.length}n.addGroup(K,s.length/3-K,1)}function O(K,de){let le=K.length;for(;--le>=0;){let xe=le,J=le-1;J<0&&(J=K.length-1);for(let Oe=0,Ue=h+g*2;Oe<Ue;Oe++){let nt=q*Oe,se=q*(Oe+1),Ce=de+xe+nt,I=de+J+nt,bt=de+J+se,Je=de+xe+se;te(Ce,I,bt,Je)}}}function $(K,de,le){l.push(K),l.push(de),l.push(le)}function ge(K,de,le){oe(K),oe(de),oe(le);let xe=s.length/3,J=_.generateTopUV(n,s,xe-3,xe-2,xe-1);Ie(J[0]),Ie(J[1]),Ie(J[2])}function te(K,de,le,xe){oe(K),oe(de),oe(xe),oe(de),oe(le),oe(xe);let J=s.length/3,Oe=_.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);Ie(Oe[0]),Ie(Oe[1]),Ie(Oe[3]),Ie(Oe[1]),Ie(Oe[2]),Ie(Oe[3])}function oe(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ie(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return E0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kl[s.type]().fromJSON(s)),new i(n,e.options)}},T0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-u),new be(d,1-p),new be(b,1-m)]:[new be(o,1-l),new be(h,1-u),new be(f,1-p),new be(g,1-m)]}};function E0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var eo=class i extends Il{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},di=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let S=0;S<c;S++){let y=S*u-r;p.push(y,-_,0),b.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,y=_+c*(m+1),w=_+1+c*(m+1),v=_+1+c*m;f.push(S,y,v),f.push(y,w,v)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ys=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let _=[],S=m/n,y=a+S*o,w=e*Math.cos(y),v=Math.sqrt(e*e-w*w),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,R=s+C*r;u.x=-v*Math.cos(R),u.y=w,u.z=v*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(C+x,1-S),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let S=h[m][_+1],y=h[m][_],w=h[m+1][_],v=h[m+1][_+1];(m!==0||a>0)&&f.push(S,y,v),(m!==n-1||l<Math.PI)&&f.push(y,w,v)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var to=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,p=new F;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let m=(s+1)*b+g-1,_=(s+1)*(b-1)+g-1,S=(s+1)*(b-1)+g,y=(s+1)*b+g;l.push(m,_,y),l.push(_,S,y)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Kr=class i extends Lt{constructor(e=new Xs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new be,h=new F,u=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function b(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),_(),m()}function g(S){h=e.getPointAt(S/t,h);let y=a.normals[S],w=a.binormals[S];for(let v=0;v<=s;v++){let x=v/s*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);l.x=C*y.x+M*w.x,l.y=C*y.y+M*w.y,l.z=C*y.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let w=(s+1)*(S-1)+(y-1),v=(s+1)*S+(y-1),x=(s+1)*S+y,M=(s+1)*(S-1)+y;p.push(w,v,M),p.push(v,x,M)}}function _(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zf(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Xp={clone:ir,merge:gn},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=A0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new st().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ul=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ol=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function P0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function I0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jh:r=e,o=2*t-n;break;case Yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jh:a=e,l=2*n-t;break;case Yh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,_=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*b+.5*p,y=f*g-f*b;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+_*a[c+w]+S*a[l+w]+y*a[u+w];return r}},Hl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Gl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vl=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),b=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],m=f*d+p*2,_=u[m],S=u[m+1],y=e*d+p*2,w=h[y],v=h[y+1],x=D0(n,t,_,w,s);r[p]=Kp(x,b,S,v,g)}return r}};function Kp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function L0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function D0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Kp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=L0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Aa(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break;case Xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Aa(this.settings)&&(ep(this.settings.inTangents,e),ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Aa(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&bg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ep(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Gs;var $i=class extends Dn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Hs;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="color";var Zi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Zi.prototype.ValueTypeName="number";var Wl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Dn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Hs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};vs.prototype.ValueTypeName="vector";var io=class{constructor(e="",t=-1,n=[],s=Rp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(k0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=P0(l);l=Qf(l,1,h),c=Qf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Zi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function N0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return vs;case"color":return no;case"quaternion":return Qi;case"bool":case"boolean":return $i;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function k0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=N0(i.type);if(i.times===void 0){let n=[],s=[];I0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Aa(i.settings)&&(t.settings={inTangents:ps(i.settings.inTangents,Float32Array),outTangents:ps(i.settings.outTangents,Float32Array)}),t}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(np(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!np(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function np(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ql=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jp=new ql,Ri=class{constructor(e){this.manager=e!==void 0?e:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},eu=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends Ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(qi[e]!==void 0){qi[e].push({onLoad:t,onProgress:n,onError:s});return}qi[e]=[],qi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=qi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:S,value:y})=>{if(S)m.close();else{b+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let v=0,x=h.length;v<x;v++){let M=h[v];M.onProgress&&M.onProgress(w)}m.enqueue(y),_()}},S=>{m.error(S)})}}});return new Response(g)}else throw new eu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Si.add(`file:${e}`,c);let h=qi[e];delete qi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=qi[e];if(h===void 0)throw this.manager.itemError(e),c;delete qi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=new WeakMap,Xl=class extends Ri{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Er.get(a);u===void 0&&(u=[],Er.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Nr("img");function l(){h(),t&&t(this);let u=Er.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Si.remove(`image:${e}`);let d=Er.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ts=class extends Ri{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,a=new Xl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Js=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},so=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vh=new it,ip=new F,sp=new F,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(ip),sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new F,ml=new On,Mi=new F,$s=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pl,ml,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new F,rp=new be,ap=new be,on=class extends $s{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,rp,ap),t.subVectors(ap,rp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tu=class extends Yr{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ro=class extends Js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},nu=class extends Yr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Ms=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ns=class extends $s{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},iu=class extends Yr{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var is=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Jr=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wh=new WeakMap,ao=class extends Ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Wh.has(a)===!0?(s&&s(Wh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wh.set(l,c),Si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=-90,Rr=1,$r=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Ar,Rr,e,t);s.layers=this.layers,this.add(s);let r=new on(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let a=new on(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let o=new on(Ar,Rr,e,t);o.layers=this.layers,this.add(o);let l=new on(Ar,Rr,e,t);l.layers=this.layers,this.add(l);let c=new on(Ar,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Kl=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",F0=new RegExp("["+ku+"]","g"),Fu="[^"+ku+"]",U0="[^"+ku.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",Fu),B0=/(WCOD+)?/.source.replace("WCOD",U0),z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),G0=new RegExp("^"+O0+B0+z0+H0+"$"),V0=["material","materials","bones","map"],gl=["__proto__","constructor","prototype"],su=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=G0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(gl.includes(n)||gl.includes(t.objectIndex)||gl.includes(s)||gl.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=su;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);var ru=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Uu(i,e,t,n){let s=W0(n);switch(t){case Su:return i*e;case Ql:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case Ts:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case wu:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:case ac:return Math.max(i,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(e,8)/2;case oc:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:case bo:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W0(i){switch(i){case Nn:case yu:return{byteLength:1,components:1};case na:case _u:case Hn:return{byteLength:2,components:1};case $l:case Zl:return{byteLength:2,components:4};case fi:case Jl:case Rn:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function X0(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let b=d[f],g=d[p];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ax=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ox=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ox=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,qx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ib=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ab=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ub=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_b=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Mb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ab=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ib=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Db=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Nb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ub=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Qb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ey=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ty=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ry=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ly=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,uy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,py=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,my=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_y=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,My=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:K0,alphahash_pars_fragment:j0,alphamap_fragment:Y0,alphamap_pars_fragment:J0,alphatest_fragment:$0,alphatest_pars_fragment:Z0,aomap_fragment:Q0,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ax,bumpmap_pars_fragment:ox,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:bx,displacementmap_vertex:yx,emissivemap_fragment:_x,emissivemap_pars_fragment:vx,colorspace_fragment:Mx,colorspace_pars_fragment:Sx,envmap_fragment:wx,envmap_common_pars_fragment:Tx,envmap_pars_fragment:Ex,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Ox,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ux,lights_toon_fragment:Bx,lights_toon_pars_fragment:zx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:qx,lights_fragment_maps:Xx,lights_fragment_end:Kx,lightprobes_pars_fragment:jx,logdepthbuf_fragment:Yx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:Zx,map_fragment:Qx,map_pars_fragment:eb,map_particle_fragment:tb,map_particle_pars_fragment:nb,metalnessmap_fragment:ib,metalnessmap_pars_fragment:sb,morphinstance_vertex:rb,morphcolor_vertex:ab,morphnormal_vertex:ob,morphtarget_pars_vertex:lb,morphtarget_vertex:cb,normal_fragment_begin:hb,normal_fragment_maps:ub,normal_pars_fragment:db,normal_pars_vertex:fb,normal_vertex:pb,normalmap_pars_fragment:mb,clearcoat_normal_fragment_begin:gb,clearcoat_normal_fragment_maps:xb,clearcoat_pars_fragment:bb,iridescence_pars_fragment:yb,opaque_fragment:_b,packing:vb,premultiplied_alpha_fragment:Mb,project_vertex:Sb,dithering_fragment:wb,dithering_pars_fragment:Tb,roughnessmap_fragment:Eb,roughnessmap_pars_fragment:Ab,shadowmap_pars_fragment:Rb,shadowmap_pars_vertex:Cb,shadowmap_vertex:Pb,shadowmask_pars_fragment:Ib,skinbase_vertex:Lb,skinning_pars_vertex:Db,skinning_vertex:Nb,skinnormal_vertex:kb,specularmap_fragment:Fb,specularmap_pars_fragment:Ub,tonemapping_fragment:Ob,tonemapping_pars_fragment:Bb,transmission_fragment:zb,transmission_pars_fragment:Hb,uv_pars_fragment:Gb,uv_pars_vertex:Vb,uv_vertex:Wb,worldpos_vertex:qb,background_vert:Xb,background_frag:Kb,backgroundCube_vert:jb,backgroundCube_frag:Yb,cube_vert:Jb,cube_frag:$b,depth_vert:Zb,depth_frag:Qb,distance_vert:ey,distance_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:ay,meshbasic_frag:oy,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:by,meshtoon_frag:yy,points_vert:_y,points_frag:vy,shadow_vert:My,shadow_frag:Sy,sprite_vert:wy,sprite_frag:Ty},wo=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ji(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Zs});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Wt),new $r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Qe(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ss||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bc(i,e,t){return new wo(i,{minFilter:Pi,generateMipmaps:e,type:Hn,colorSpace:Tn,depthBuffer:t})}function aa(i,e,t){return new $t({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:An,blending:Zs,depthTest:!1,depthWrite:!1})}function Yp(i){return aa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jp(i){return aa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ey=256,$p=256,Ay=512,zu=class{constructor(e){this._cubeMapGenerator=new Oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vo(6/r),16),Ey),o=Math.min(2*a,$p),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bc(a,!1,!1),n.texture.minFilter=Wt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ry());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ss||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vo(s),$p),Ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ry(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Di={basic:{uniforms:gn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:gn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:gn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:gn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:gn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:gn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:gn([ke.points,ke.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:gn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:gn([ke.common,ke.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:gn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:gn([ke.sprite,ke.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:gn([ke.common,ke.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:gn([ke.lights,ke.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Di.physical={uniforms:gn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Fc={r:0,b:0,g:0},Cy=new it,xm=new tt;xm.set(-1,0,0,0,1,0,0,0,1);function Py(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function b(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let x=v.mapping;(x===ss||x===ws||x===ho||x===uo)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(w):v=e.get(v)}return v}function g(w){let v=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==M){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new zu(i)),x.renderTarget=p.fromTexture(v,M,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(w){let v=!1,x=b(w);x===null?S(a,o):x&&x.isColor&&(S(x,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,v){let x=b(v);x&&x.isCubeTexture?(c===void 0&&(c=new Qe(new Ji(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ir(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xm),c.material.toneMapped=ht.getTransfer(x.colorSpace)!==Tt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qe(new di(2,2),new $t({name:"BackgroundMaterial",uniforms:ir(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ht.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,v){w.getRGB(Fc,Nu(i)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,v,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),o=v,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:m,addToRenderList:_,dispose:y}}function Iy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,N,k,G,H){let Q=!1,q=u(D,G,k,N);r!==q&&(r=q,c(r.object)),Q=f(D,G,k,H),Q&&p(D,G,k,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(D,N,k,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,N,k,G){let H=G.wireframe===!0,Q=n[N.id];Q===void 0&&(Q={},n[N.id]=Q);let q=D.isInstancedMesh===!0?D.id:0,he=Q[q];he===void 0&&(he={},Q[q]=he);let Y=he[k.id];Y===void 0&&(Y={},he[k.id]=Y);let ee=Y[H];return ee===void 0&&(ee=d(l()),Y[H]=ee),ee}function d(D){let N=[],k=[],G=[];for(let H=0;H<t;H++)N[H]=0,k[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:G,object:D,attributes:{},index:null}}function f(D,N,k,G){let H=r.attributes,Q=N.attributes,q=0,he=k.getAttributes();for(let Y in he)if(he[Y].location>=0){let ye=H[Y],Le=Q[Y];if(Le===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Le=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Le=D.instanceColor)),ye===void 0||ye.attribute!==Le||Le&&ye.data!==Le.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function p(D,N,k,G){let H={},Q=N.attributes,q=0,he=k.getAttributes();for(let Y in he)if(he[Y].location>=0){let ye=Q[Y];ye===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(ye=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(ye=D.instanceColor));let Le={};Le.attribute=ye,ye&&ye.data&&(Le.data=ye.data),H[Y]=Le,q++}r.attributes=H,r.attributesNum=q,r.index=G}function b(){let D=r.newAttributes;for(let N=0,k=D.length;N<k;N++)D[N]=0}function g(D){m(D,0)}function m(D,N){let k=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;k[D]=1,G[D]===0&&(i.enableVertexAttribArray(D),G[D]=1),H[D]!==N&&(i.vertexAttribDivisor(D,N),H[D]=N)}function _(){let D=r.newAttributes,N=r.enabledAttributes;for(let k=0,G=N.length;k<G;k++)N[k]!==D[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function S(D,N,k,G,H,Q,q){q===!0?i.vertexAttribIPointer(D,N,k,H,Q):i.vertexAttribPointer(D,N,k,G,H,Q)}function y(D,N,k,G){b();let H=G.attributes,Q=k.getAttributes(),q=N.defaultAttributeValues;for(let he in Q){let Y=Q[he];if(Y.location>=0){let ee=H[he];if(ee===void 0&&(he==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),he==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor)),ee!==void 0){let ye=ee.normalized,Le=ee.itemSize,Ye=e.get(ee);if(Ye===void 0)continue;let P=Ye.buffer,z=Ye.type,Z=Ye.bytesPerElement,ue=z===i.INT||z===i.UNSIGNED_INT||ee.gpuType===Jl;if(ee.isInterleavedBufferAttribute){let O=ee.data,$=O.isInterleavedBuffer===!0?O.stride:O.itemSize,ge=ee.offset;if(O.isInstancedInterleavedBuffer||O.isInstancedBufferAttribute){for(let te=0;te<Y.locationSize;te++)m(Y.location+te,O.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let te=0;te<Y.locationSize;te++)g(Y.location+te);i.bindBuffer(i.ARRAY_BUFFER,P);for(let te=0;te<Y.locationSize;te++)S(Y.location+te,Le/Y.locationSize,z,ye,$*Z,(ge+Le/Y.locationSize*te)*Z,ue)}else{if(ee.isInstancedBufferAttribute){for(let O=0;O<Y.locationSize;O++)m(Y.location+O,ee.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let O=0;O<Y.locationSize;O++)g(Y.location+O);i.bindBuffer(i.ARRAY_BUFFER,P);for(let O=0;O<Y.locationSize;O++)S(Y.location+O,Le/Y.locationSize,z,ye,Le*Z,Le/Y.locationSize*O*Z,ue)}}else if(q!==void 0){let ye=q[he];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(Y.location,ye);break;case 3:i.vertexAttrib3fv(Y.location,ye);break;case 4:i.vertexAttrib4fv(Y.location,ye);break;default:i.vertexAttrib1fv(Y.location,ye)}}}}_()}function w(){C();for(let D in n){let N=n[D];for(let k in N){let G=N[k];for(let H in G){let Q=G[H];for(let q in Q)h(Q[q].object),delete Q[q];delete G[H]}}delete n[D]}}function v(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let k in N){let G=N[k];for(let H in G){let Q=G[H];for(let q in Q)h(Q[q].object),delete Q[q];delete G[H]}}delete n[D.id]}function x(D){for(let N in n){let k=n[N];for(let G in k){let H=k[G];if(H[D.id]===void 0)continue;let Q=H[D.id];for(let q in Q)h(Q[q].object),delete Q[q];delete H[D.id]}}}function M(D){for(let N in n){let k=n[N],G=D.isInstancedMesh===!0?D.id:0,H=k[G];if(H!==void 0){for(let Q in H){let q=H[Q];for(let he in q)h(q[he].object),delete q[he];delete H[Q]}delete k[G],Object.keys(k).length===0&&delete n[N]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function Ly(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Nn&&x!==Rn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:v}}function Ny(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,S=_*4,y=m.clippingState||null;l.value=y,y=h(p,d,S,f);for(let w=0;w!==S;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=f+b*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=f;S!==b;++S,y+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Zp=256,ky=3,Fy=20,bm=256,ym=16,Uy=3,Oy=new F,By=new qe,zc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Oy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(By));let g=new $r(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zp,vo(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===ws?this._setSize(e.image.length===0?Zp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bc(e,!1,!1),n=Math.log2(e)-ky;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zy(),this._integrationMaterial=Hy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ym);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Uy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function zy(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hy(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gy(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Vy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ho||f===uo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new wo(p.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ho||f===uo,b=f===ss||f===ws;if(p||b){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new zc(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new zc(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ho?d.mapping=ss:f===uo&&(d.mapping=ws),d}function l(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Wy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function qy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function u(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=b!==null?b.count:g.count-1,S=g.count>=65535?Br:Or,y=new S(Math.ceil(_/3)*6,1),w=y.array;if(b!==null){let x=b.array;m=b.version;for(let M=0,C=0;M<_;M+=3){let R=x[M+0],D=x[M+1],N=x[M+2];w[C++]=R,w[C++]=D,w[C++]=D,w[C++]=N,w[C++]=N,w[C++]=R}}else{m=g.version;for(let x=0,M=0;x<_;x+=3){let C=x+0,R=x+1,D=x+2;w[M++]=C,w[M++]=R,w[M++]=R,w[M++]=D,w[M++]=D,w[M++]=C}}y.version=m;let v=r.get(p);v&&e.remove(v),r.set(p,y)}function d(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Xy(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ky(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jy(i,e,t){let n=new WeakMap,s=new st;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),b===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let v=new Float32Array(y*w*4*u),x=new Na(v,y,w,u);x.type=Rn,x.needsUpdate=!0;let M=S*4;for(let R=0;R<u;R++){let D=g[R],N=m[R],k=_[R],G=y*w*4*R;for(let H=0;H<D.count;H++){let Q=H*M;f===!0&&(s.fromBufferAttribute(D,H),v[G+Q+0]=s.x,v[G+Q+1]=s.y,v[G+Q+2]=s.z,v[G+Q+3]=0),p===!0&&(s.fromBufferAttribute(N,H),v[G+Q+4]=s.x,v[G+Q+5]=s.y,v[G+Q+6]=s.z,v[G+Q+7]=0),b===!0&&(s.fromBufferAttribute(k,H),v[G+Q+8]=s.x,v[G+Q+9]=s.y,v[G+Q+10]=s.z,v[G+Q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new be(y,w)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yy(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Jy={[uu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function $y(i,e,t,n,s,r){let a=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Lt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new Ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Qe(h,u),f=new ns(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,_=null,S=[],y=!1,w=performance.now();this.setSize=function(v,x){a.setSize(v,x),o!==null&&o.setSize(v,x),l!==null&&l.setSize(v,x);for(let M=0;M<S.length;M++){let C=S[M];C.setSize&&C.setSize(v,x)}},this.setEffects=function(v){S=v,y=S.length>0&&S[0].isRenderPass===!0;let x=a.width,M=a.height;S.length>0&&o===null&&(o=new ln(x,M,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(x,M,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Yi(x,M),r===!0&&(c.format=Ii,c.type=tr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let D=S[R];D.setSize&&D.setSize(x,M),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(v,x){if(g||v.toneMapping===$n&&S.length===0)return!1;if(_=x,x!==null){let M=x.width,C=x.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return y===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=$n,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=m,g=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let C=a,R=o;for(let D=0;D<S.length;D++){let N=S[D];N.enabled!==!1&&(N.render(v,R,C,M),N.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(p!==v.outputColorSpace||b!==v.toneMapping){p=v.outputColorSpace,b=v.toneMapping,u.defines={},ht.getTransfer(p)===Tt&&(u.defines.SRGB_TRANSFER="");let D=Jy[b];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(_),v.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var _m=new Jt,vm=new Yi(1,1),Mm=new Wa(1),Sm=new Na,wm=new Al,Tm=new Va,Qp=[],em=[],tm=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function oa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qp[s];if(r===void 0&&(r=new Float32Array(s),Qp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=em[e];t===void 0&&(t=new Int32Array(e),em[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;im.set(n),i.uniformMatrix2fv(this.addr,!1,im),tn(t,n)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;nm.set(n),i.uniformMatrix3fv(this.addr,!1,nm),tn(t,n)}}function s_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),tn(t,n)}}function r_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function c_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Vc(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(vm):r=_m,t.setTexture2D(e||r,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wm,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc(Mm):r=Tm,t.setTextureCube(e||r,s)}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sm,s)}function x_(i){switch(i){case 5126:return Zy;case 35664:return Qy;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function b_(i,e){i.uniform1fv(this.addr,e)}function y_(i,e){let t=oa(e,this.size,2);i.uniform2fv(this.addr,t)}function __(i,e){let t=oa(e,this.size,3);i.uniform3fv(this.addr,t)}function v_(i,e){let t=oa(e,this.size,4);i.uniform4fv(this.addr,t)}function M_(i,e){let t=oa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S_(i,e){let t=oa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w_(i,e){let t=oa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T_(i,e){i.uniform1iv(this.addr,e)}function E_(i,e){i.uniform2iv(this.addr,e)}function A_(i,e){i.uniform3iv(this.addr,e)}function R_(i,e){i.uniform4iv(this.addr,e)}function C_(i,e){i.uniform1uiv(this.addr,e)}function P_(i,e){i.uniform2uiv(this.addr,e)}function I_(i,e){i.uniform3uiv(this.addr,e)}function L_(i,e){i.uniform4uiv(this.addr,e)}function D_(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vc(vm):a=_m;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function N_(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wm,r[a])}function k_(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vc(Mm):a=Tm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function F_(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sm,r[a])}function U_(i){switch(i){case 5126:return b_;case 35664:return y_;case 35665:return __;case 35666:return v_;case 35674:return M_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return F_}}var Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}},Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U_(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function sm(i,e){i.seq.push(e),i.map[e.id]=e}function O_(i,e,t){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),a=Ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sm(t,c===void 0?new Hu(o,i,e):new Gu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Vu(o),sm(t,u)),t=u}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);O_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var B_=37297,z_=0;function H_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var am=new tt;function G_(i){ht._getMatrix(am,ht.workingColorSpace,i);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function om(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+H_(i.getShaderSource(e),o)}else return r}function V_(i,e){let t=G_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[uu]:"Linear",[du]:"Reinhard",[fu]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[xu]:"Neutral",[mu]:"Custom"};function q_(i,e){let t=W_[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new F;function X_(){ht.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function j_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function So(i){return i!==""}function lm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(J_,$_)}function $_(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wu(t)}var Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(i){return i.replace(Z_,Q_)}function Q_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function um(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ev={[oo]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function tv(i){return ev[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nv={[ws]:"ENVMAP_MODE_REFRACTION"};function iv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sv={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function rv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sv[i.combine]||"ENVMAP_BLENDING_NONE"}function av(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=tv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iv(t),u=rv(t),d=K_(t),f=j_(r),p=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(So).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(So).join(`
`),g.length>0&&(g+=`
`)):(b=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),g=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?lt.tonemapping_pars_fragment:"",t.toneMapping!==$n?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),X_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),a=Wu(a),a=lm(a,t),a=cm(a,t),o=Wu(o),o=lm(o,t),o=cm(o,t),a=hm(a),o=hm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===nr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+b+a,S=m+g+o,y=rm(s,s.VERTEX_SHADER,_),w=rm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(w)||"",G=D.trim(),H=N.trim(),Q=k.trim(),q=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let Y=om(s,y,"vertex"),ee=om(s,w,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Y+`
`+ee)}else G!==""?We("WebGLProgram: Program Info Log:",G):(H===""||Q==="")&&(he=!1);he&&(R.diagnostics={runnable:q,programLog:G,vertexShader:{log:H,prefix:b},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(y),s.deleteShader(w),x=new ra(s,p),M=Y_(s,p)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,B_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var ov=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xu(e),t.set(e,n)),n}},Xu=class{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}};function lv(i){return i===Ts||i===bo||i===yo}function cv(i,e,t,n,s,r){let a=new ka,o=new qu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,C,R,D,N){let k=R.fog,G=D.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=e.get(x.envMap||H,Q),he=d[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=ee!==void 0?ee.length:0,Le=0;G.morphAttributes.position!==void 0&&(Le=1),G.morphAttributes.normal!==void 0&&(Le=2),G.morphAttributes.color!==void 0&&(Le=3);let Ye,P,z,Z;if(he){let Ne=Di[he];Ye=Ne.vertexShader,P=Ne.fragmentShader}else{Ye=x.vertexShader,P=x.fragmentShader;let Ne=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,Ne,at),z=Ne.id,Z=at.id}let ue=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),$=D.isInstancedMesh===!0,ge=D.isBatchedMesh===!0,te=!!x.map,oe=!!x.matcap,Ie=!!q,K=Ie&&q.isPMREMTexture===!0,de=!!x.aoMap,le=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,J=!!x.normalMap,Oe=!!x.displacementMap,Ue=!!x.emissiveMap,nt=!!x.metalnessMap,se=!!x.roughnessMap,Ce=x.anisotropy>0,I=x.clearcoat>0,bt=x.diffuseRoughness>0,Je=x.dispersion>0,ct=x.retroreflectivity>0,_e=x.iridescence>0,Nt=x.sheen>0,Ke=x.transmission>0,je=Ce&&!!x.anisotropyMap,A=I&&!!x.clearcoatMap,T=I&&!!x.clearcoatNormalMap,V=I&&!!x.clearcoatRoughnessMap,fe=bt&&!!x.diffuseRoughnessMap,ce=_e&&!!x.iridescenceMap,we=_e&&!!x.iridescenceThicknessMap,Ee=Nt&&!!x.sheenColorMap,re=Nt&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Te=!!x.specularColorMap,Be=!!x.specularIntensityMap,L=Ke&&!!x.transmissionMap,ne=Ke&&!!x.thicknessMap,pe=!!x.gradientMap,Me=!!x.alphaMap,Pe=x.alphaTest>0,De=!!x.alphaHash,Ze=!!x.extensions,me=$n;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(me=i.toneMapping);let rt=K?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ve={shaderID:he,shaderType:x.type,shaderName:x.name,vertexShader:Ye,fragmentShader:P,defines:x.defines,customVertexShaderID:z,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:ge,batchingColor:ge&&D._colorsTexture!==null,instancing:$,instancingColor:$&&D.instanceColor!==null,instancingMorph:$&&D.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:oe,envMap:Ie,envMapMode:Ie&&q.mapping,envMapPMREM:K,envMapMaxLod:K?rt.length-1:null,envMapSize:K?rt[0].width:null,aoMap:de,lightMap:le,bumpMap:xe,normalMap:J,displacementMap:Oe,emissiveMap:Ue,normalMapObjectSpace:J&&x.normalMapType===Pp,normalMapTangentSpace:J&&x.normalMapType===Dc,packedNormalMap:J&&x.normalMapType===Dc&&lv(x.normalMap.format),metalnessMap:nt,roughnessMap:se,anisotropy:Ce,anisotropyMap:je,clearcoat:I,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:bt,diffuseRoughnessMap:fe,dispersion:Je,retroreflection:ct,iridescence:_e,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:Nt,sheenColorMap:Ee,sheenRoughnessMap:re,specularMap:ae,specularColorMap:Te,specularIntensityMap:Be,transmission:Ke,transmissionMap:L,thicknessMap:ne,gradientMap:pe,opaque:x.transparent===!1&&x.blending===Qr&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:Pe,alphaHash:De,combine:x.combine,mapUv:te&&f(x.map.channel),aoMapUv:de&&f(x.aoMap.channel),lightMapUv:le&&f(x.lightMap.channel),bumpMapUv:xe&&f(x.bumpMap.channel),normalMapUv:J&&f(x.normalMap.channel),displacementMapUv:Oe&&f(x.displacementMap.channel),emissiveMapUv:Ue&&f(x.emissiveMap.channel),metalnessMapUv:nt&&f(x.metalnessMap.channel),roughnessMapUv:se&&f(x.roughnessMap.channel),anisotropyMapUv:je&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(x.sheenRoughnessMap.channel),specularMapUv:ae&&f(x.specularMap.channel),specularColorMapUv:Te&&f(x.specularColorMap.channel),specularIntensityMapUv:Be&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:ne&&f(x.thicknessMap.channel),alphaMapUv:Me&&f(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(J||Ce),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(te||Me),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&J===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:O,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qt,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function b(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=d[x.type],C;if(M){let R=Di[M];C=Xp.clone(R.uniforms)}else C=x.uniforms;return C}function S(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new av(i,M,x,s),c.push(C),h.set(M,C)),C}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:v}}function hv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function uv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,g,m){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=b,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function l(d,f,p,b,g,m,_){_.reversedDepth===!0&&(g=-g);let S=o(d,f,p,b,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,f,p,b,g,m){let _=o(d,f,p,b,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||uv),n.length>1&&n.sort(f||dm),s.length>1&&s.sort(f||dm)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function dv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new fm,i.set(n,[a])):s>=r.length?(a=new fm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new qe};break;case"SpotLight":t={position:new F,direction:new F,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mv=0;function gv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xv(i){let e=new fv,t=pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new it,a=new it;function o(c){let h=0,u=0,d=0,f=0,p=0,b=0,g=0,m=0,_=0,S=0,y=0,w=0,v=0,x=0,M=0,C=0;c.sort(gv);for(let D=0,N=c.length;D<N;D++){let k=c[D],G=k.color,H=k.intensity,Q=k.distance,q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ts?q=k.shadow.map.texture:q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=G.r*H,u+=G.g*H,d+=G.b*H;else if(k.isSunLight){let he=e.get(k);if(he.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Y=k.shadow,ee=t.get(k);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=q;let ye=Y.getViewportCount();for(let Le=0;Le<ye;Le++)n.sunShadowMatrix[b+Le]=Y.getMatrix(Le),n.sunShadowCascade[b+Le]=Y._cascadeData[Le];b+=ye,p++}n.sun[f]=he,f++}else if(k.isDirectionalLight){let he=e.get(k);if(he.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Y=k.shadow,ee=t.get(k);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=k.shadow.matrix,w++}n.directional[g]=he,g++}else if(k.isSpotLight){let he=e.get(k);he.position.setFromMatrixPosition(k.matrixWorld),he.color.copy(G).multiplyScalar(H),he.distance=Q,he.coneCos=Math.cos(k.angle),he.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),he.decay=k.decay,n.spot[_]=he;let Y=k.shadow;if(k.map&&(n.spotLightMap[M]=k.map,M++,Y.updateMatrices(k),k.castShadow&&C++),n.spotLightMatrix[_]=Y.matrix,k.castShadow){let ee=t.get(k);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=q,x++}_++}else if(k.isRectAreaLight){let he=e.get(k);he.color.copy(G).multiplyScalar(H),he.halfWidth.set(k.width*.5,0,0),he.halfHeight.set(0,k.height*.5,0),n.rectArea[S]=he,S++}else if(k.isPointLight){let he=e.get(k);if(he.color.copy(k.color).multiplyScalar(k.intensity),he.distance=k.distance,he.decay=k.decay,k.castShadow){let Y=k.shadow,ee=t.get(k);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=k.shadow.matrix,v++}n.point[m]=he,m++}else if(k.isHemisphereLight){let he=e.get(k);he.skyColor.copy(k.color).multiplyScalar(H),he.groundColor.copy(k.groundColor).multiplyScalar(H),n.hemi[y]=he,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=_,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=M,n.version=mv++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function pm(i){let e=new xv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pm(i),e.set(s,[o])):r>=a.length?(o=new pm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Mv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],mm=new it,Mo=new F,Bu=new F;function Sv(i,e,t){let n=new xs,s=new be,r=new be,a=new st,o=new Ol,l=new Bl,c={},h=t.maxTextureSize,u={[Ci]:An,[An]:Ci,[qt]:qt},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:yv,fragmentShader:_v}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Qe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;this.render=function(v,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===cp&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Zs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=v.length;G<H;G++){let Q=v[G],q=Q.shadow;if(q===void 0){We("WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let he=q.getFrameExtents();s.multiply(he),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,q.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Zr){if(Q.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ln(s.x,s.y,{format:Ts,type:Hn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),q.map.texture.name=Q.name+".shadowMap",q.map.depthTexture=new Yi(s.x,s.y,Rn),q.map.depthTexture.name=Q.name+".shadowMapDepth",q.map.depthTexture.format=wi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Et,q.map.depthTexture.magFilter=Et}else Q.isPointLight?(q.map=new wo(s.x),q.map.depthTexture=new Wa(s.x,fi)):(q.map=new ln(s.x,s.y),q.map.depthTexture=new Yi(s.x,s.y,fi)),q.map.depthTexture.name=Q.name+".shadowMap",q.map.depthTexture.format=wi,this.type===oo?(q.map.depthTexture.compareFunction=Y?Au:Eu,q.map.depthTexture.minFilter=Wt,q.map.depthTexture.magFilter=Wt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Et,q.map.depthTexture.magFilter=Et);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ee=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Q.isPointLight!==!0&&q.updateMatrices(Q,M);let ye=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let Le=0;Le<ee;Le++){let Ye=q.getCamera(Le);if(Q.isPointLight){let P=q.camera,z=q.matrix,Z=Q.distance||P.far;Z!==P.far&&(P.far=Z,P.updateProjectionMatrix()),Mo.setFromMatrixPosition(Q.matrixWorld),P.position.copy(Mo),Bu.copy(P.position),Bu.add(vv[Le]),P.up.copy(Mv[Le]),P.lookAt(Bu),P.updateMatrixWorld(),z.makeTranslation(-Mo.x,-Mo.y,-Mo.z),mm.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),q._frustum.setFromProjectionMatrix(mm,P.coordinateSystem,P.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Le),i.clear();else{Le===0&&(i.setRenderTarget(q.map),i.clear());let P=q.getViewport(Le);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),N.viewport(a)}n=q.getFrustum(Le),y(x,M,Ye,Q,ye,this.type)}q.isPointLightShadow!==!0&&this.type===Zr&&_(q,M),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,D)};function _(v,x){let M=e.update(b);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new ln(s.x,s.y,{format:Ts,type:Hn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,b,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(x,null,M,f,b,null)}function S(v,x,M,C){let R=null,D=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,k=x.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let H=G[k];H===void 0&&(H=R.clone(),G[k]=H,x.addEventListener("dispose",w)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Zr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=M}return R}function y(v,x,M,C,R,D){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===Zr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let G=e.update(v),H=v.material;if(Array.isArray(H)){let Q=G.groups;for(let q=0,he=Q.length;q<he;q++){let Y=Q[q],ee=H[Y.materialIndex];if(ee&&ee.visible){let ye=S(v,ee,C,D);v.onBeforeShadow(i,v,x,M,G,ye,Y),i.renderBufferDirect(M,null,G,ye,v,Y),v.onAfterShadow(i,v,x,M,G,ye,Y)}}}else if(H.visible){let Q=S(v,H,C,D);v.onBeforeShadow(i,v,x,M,G,Q,null),i.renderBufferDirect(M,null,G,Q,v,null),v.onAfterShadow(i,v,x,M,G,Q,null)}}let k=v.children;for(let G=0,H=k.length;G<H;G++)y(k[G],x,M,C,R,D)}function w(v){v.target.removeEventListener("dispose",w);for(let M in c){let C=c[M],R=v.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function wv(i,e){function t(){let L=!1,ne=new st,pe=null,Me=new st(0,0,0,0);return{setMask:function(Pe){pe!==Pe&&!L&&(i.colorMask(Pe,Pe,Pe,Pe),pe=Pe)},setLocked:function(Pe){L=Pe},setClear:function(Pe,De,Ze,me,rt){rt===!0&&(Pe*=me,De*=me,Ze*=me),ne.set(Pe,De,Ze,me),Me.equals(ne)===!1&&(i.clearColor(Pe,De,Ze,me),Me.copy(ne))},reset:function(){L=!1,pe=null,Me.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,pe=null,Me=null,Pe=null;return{setReversed:function(De){if(ne!==De){let Ze=e.get("EXT_clip_control");De?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ne=De;let me=Pe;Pe=null,this.setClear(me)}},getReversed:function(){return ne},setTest:function(De){De?O(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(De){pe!==De&&!L&&(i.depthMask(De),pe=De)},setFunc:function(De){if(ne&&(De=zp[De]),Me!==De){switch(De){case yl:i.depthFunc(i.NEVER);break;case Pr:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=De}},setLocked:function(De){L=De},setClear:function(De){Pe!==De&&(Pe=De,ne&&(De=1-De),i.clearDepth(De))},reset:function(){L=!1,pe=null,Me=null,Pe=null,ne=!1}}}function s(){let L=!1,ne=null,pe=null,Me=null,Pe=null,De=null,Ze=null,me=null,rt=null;return{setTest:function(Ve){L||(Ve?O(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Ve){ne!==Ve&&!L&&(i.stencilMask(Ve),ne=Ve)},setFunc:function(Ve,Ne,at){(pe!==Ve||Me!==Ne||Pe!==at)&&(i.stencilFunc(Ve,Ne,at),pe=Ve,Me=Ne,Pe=at)},setOp:function(Ve,Ne,at){(De!==Ve||Ze!==Ne||me!==at)&&(i.stencilOp(Ve,Ne,at),De=Ve,Ze=Ne,me=at)},setLocked:function(Ve){L=Ve},setClear:function(Ve){rt!==Ve&&(i.clearStencil(Ve),rt=Ve)},reset:function(){L=!1,ne=null,pe=null,Me=null,Pe=null,De=null,Ze=null,me=null,rt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,g=!1,m=null,_=null,S=null,y=null,w=null,v=null,x=null,M=new qe(0,0,0),C=0,R=!1,D=null,N=null,k=null,G=null,H=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,he=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=he>=1):Y.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=he>=2);let ee=null,ye={},Le=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),P=new st().fromArray(Le),z=new st().fromArray(Ye);function Z(L,ne,pe,Me){let Pe=new Uint8Array(4),De=i.createTexture();i.bindTexture(L,De),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<pe;Ze++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ne+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return De}let ue={};ue[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(Ir),J(!1),Oe(au),O(i.CULL_FACE),le(Zs);function O(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function $(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function ge(L,ne){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[L]===ne?!1:(i.bindFramebuffer(L,ne),d[L]=ne,!0)}function te(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function oe(L,ne){let pe=p,Me=!1;if(L){pe=f.get(ne),pe===void 0&&(pe=[],f.set(ne,pe));let Pe=L.textures;if(pe.length!==Pe.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let De=0,Ze=Pe.length;De<Ze;De++)pe[De]=i.COLOR_ATTACHMENT0+De;pe.length=Pe.length,Me=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,Me=!0);Me&&i.drawBuffers(pe)}function Ie(L){return b!==L?(i.useProgram(L),b=L,!0):!1}let K={[er]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};K[dp]=i.MIN,K[jl]=i.MAX;let de={[fp]:i.ZERO,[ea]:i.ONE,[pp]:i.SRC_COLOR,[cu]:i.SRC_ALPHA,[_p]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[gp]:i.DST_ALPHA,[mp]:i.ONE_MINUS_SRC_COLOR,[co]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[xp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[Sp]:i.CONSTANT_ALPHA,[wp]:i.ONE_MINUS_CONSTANT_ALPHA};function le(L,ne,pe,Me,Pe,De,Ze,me,rt,Ve){if(L===Zs){g===!0&&($(i.BLEND),g=!1);return}if(g===!1&&(O(i.BLEND),g=!0),L!==lo){if(L!==m||Ve!==R){if((_!==er||w!==er)&&(i.blendEquation(i.FUNC_ADD),_=er,w=er),Ve)switch(L){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",L);break}else switch(L){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",L);break}S=null,y=null,v=null,x=null,M.set(0,0,0),C=0,m=L,R=Ve}return}Pe=Pe||ne,De=De||pe,Ze=Ze||Me,(ne!==_||Pe!==w)&&(i.blendEquationSeparate(K[ne],K[Pe]),_=ne,w=Pe),(pe!==S||Me!==y||De!==v||Ze!==x)&&(i.blendFuncSeparate(de[pe],de[Me],de[De],de[Ze]),S=pe,y=Me,v=De,x=Ze),(me.equals(M)===!1||rt!==C)&&(i.blendColor(me.r,me.g,me.b,rt),M.copy(me),C=rt),m=L,R=!1}function xe(L,ne){L.side===qt?$(i.CULL_FACE):O(i.CULL_FACE);let pe=L.side===An;ne&&(pe=!pe),J(pe),L.blending===Qr&&L.transparent===!1?le(Zs):le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Me=L.stencilWrite;o.setTest(Me),Me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function Oe(L){L!==op?(O(i.CULL_FACE),L!==N&&(L===au?i.cullFace(i.BACK):L===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),N=L}function Ue(L){L!==k&&(q&&i.lineWidth(L),k=L)}function nt(L,ne,pe){L?(O(i.POLYGON_OFFSET_FILL),(G!==ne||H!==pe)&&(G=ne,H=pe,a.getReversed()&&(ne=-ne,pe=-pe),i.polygonOffset(ne,pe))):$(i.POLYGON_OFFSET_FILL)}function se(L){L?O(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Ce(L){L===void 0&&(L=i.TEXTURE0+Q-1),ee!==L&&(i.activeTexture(L),ee=L)}function I(L,ne,pe){pe===void 0&&(ee===null?pe=i.TEXTURE0+Q-1:pe=ee);let Me=ye[pe];Me===void 0&&(Me={type:void 0,texture:void 0},ye[pe]=Me),(Me.type!==L||Me.texture!==ne)&&(ee!==pe&&(i.activeTexture(pe),ee=pe),i.bindTexture(L,ne||ue[L]),Me.type=L,Me.texture=ne)}function bt(){let L=ye[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function _e(){try{i.texSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function fe(){try{i.texImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function ce(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function we(L,ne){u[L]!==ne&&(i.pixelStorei(L,ne),u[L]=ne)}function Ee(L){P.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),P.copy(L))}function re(L){z.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),z.copy(L))}function ae(L,ne){let pe=c.get(ne);pe===void 0&&(pe=new WeakMap,c.set(ne,pe));let Me=pe.get(L);Me===void 0&&(Me=i.getUniformBlockIndex(ne,L.name),i.uniformBlockBinding(ne,Me,Me),pe.set(L,Me))}function Te(L,ne,pe){let Pe=c.get(ne).get(L);l[Pe]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,pe),l[Pe]=pe)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ye={},d={},l={},f=new WeakMap,p=[],b=null,g=!1,m=null,_=null,S=null,y=null,w=null,v=null,x=null,M=new qe(0,0,0),C=0,R=!1,D=null,N=null,k=null,G=null,H=null,P.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:$,bindFramebuffer:ge,getBoundFramebuffer:te,drawBuffers:oe,useProgram:Ie,setBlending:le,setMaterial:xe,setFlipSided:J,setCullFace:Oe,setLineWidth:Ue,setPolygonOffset:nt,setScissorTest:se,activeTexture:Ce,bindTexture:I,unbindTexture:bt,compressedTexImage2D:Je,compressedTexImage3D:ct,texImage2D:V,texImage3D:fe,pixelStorei:we,getParameter:ce,updateUBOMapping:ae,uniformBlockBinding:Te,texStorage2D:A,texStorage3D:T,texSubImage2D:_e,texSubImage3D:Nt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:je,scissor:Ee,viewport:re,reset:Be}}function Tv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,T){return g?new OffscreenCanvas(A,T):Nr("canvas")}function _(A,T,V){let fe=1,ce=je(A);if((ce.width>V||ce.height>V)&&(fe=V/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let we=Math.floor(fe*ce.width),Ee=Math.floor(fe*ce.height);d===void 0&&(d=m(we,Ee));let re=T?m(we,Ee):d;return re.width=we,re.height=Ee,re.getContext("2d").drawImage(A,0,0,we,Ee),We("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+we+"x"+Ee+")."),re}else return"data"in A&&We("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),A;return A}function S(A){return A.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,T,V,fe,ce,we=!1){if(A!==null){if(i[A]!==void 0)return i[A];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Ee;fe&&(Ee=e.get("EXT_texture_norm16"),Ee||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===i.RED&&(V===i.FLOAT&&(re=i.R32F),V===i.HALF_FLOAT&&(re=i.R16F),V===i.UNSIGNED_BYTE&&(re=i.R8),V===i.UNSIGNED_SHORT&&Ee&&(re=Ee.R16_EXT),V===i.SHORT&&Ee&&(re=Ee.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(re=i.R8UI),V===i.UNSIGNED_SHORT&&(re=i.R16UI),V===i.UNSIGNED_INT&&(re=i.R32UI),V===i.BYTE&&(re=i.R8I),V===i.SHORT&&(re=i.R16I),V===i.INT&&(re=i.R32I)),T===i.RG&&(V===i.FLOAT&&(re=i.RG32F),V===i.HALF_FLOAT&&(re=i.RG16F),V===i.UNSIGNED_BYTE&&(re=i.RG8),V===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RG16_EXT),V===i.SHORT&&Ee&&(re=Ee.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(re=i.RG8UI),V===i.UNSIGNED_SHORT&&(re=i.RG16UI),V===i.UNSIGNED_INT&&(re=i.RG32UI),V===i.BYTE&&(re=i.RG8I),V===i.SHORT&&(re=i.RG16I),V===i.INT&&(re=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(re=i.RGB8UI),V===i.UNSIGNED_SHORT&&(re=i.RGB16UI),V===i.UNSIGNED_INT&&(re=i.RGB32UI),V===i.BYTE&&(re=i.RGB8I),V===i.SHORT&&(re=i.RGB16I),V===i.INT&&(re=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),V===i.UNSIGNED_INT&&(re=i.RGBA32UI),V===i.BYTE&&(re=i.RGBA8I),V===i.SHORT&&(re=i.RGBA16I),V===i.INT&&(re=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RGB16_EXT),V===i.SHORT&&Ee&&(re=Ee.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),T===i.RGBA){let ae=we?La:ht.getTransfer(ce);V===i.FLOAT&&(re=i.RGBA32F),V===i.HALF_FLOAT&&(re=i.RGBA16F),V===i.UNSIGNED_BYTE&&(re=ae===Tt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Ee&&(re=Ee.RGBA16_EXT),V===i.SHORT&&Ee&&(re=Ee.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(A,T){let V;return A?T===null||T===fi||T===tr?V=i.DEPTH24_STENCIL8:T===Rn?V=i.DEPTH32F_STENCIL8:T===na&&(V=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===tr?V=i.DEPTH_COMPONENT24:T===Rn?V=i.DEPTH_COMPONENT32F:T===na&&(V=i.DEPTH_COMPONENT16),V}function M(A,T){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==Et&&A.minFilter!==Wt?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function C(A){let T=new WeakRef(A);n.get(A).__ref=T,p.add(T),b.register(A,T,T)}function R(A){let T=n.get(A).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function D(A){k(A.target)}function N(A){G(A.target)}function k(A){A.removeEventListener("dispose",D),R(A),Q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function G(A){A.removeEventListener("dispose",N),R(A),he(A)}function H(){for(let A of p){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):k(T))}p.clear(),u.clear()}function Q(A){let T=n.get(A);if(T.__webglInit===void 0)return;let V=A.source,fe=f.get(V);if(fe){let ce=fe[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&q(A),Object.keys(fe).length===0&&f.delete(V)}n.remove(A)}function q(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let V=A.source,fe=f.get(V);delete fe[T.__cacheKey],a.memory.textures--}function he(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&k(V),A.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let we=0;we<T.__webglFramebuffer[ce].length;we++)i.deleteFramebuffer(T.__webglFramebuffer[ce][we]);else i.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ce]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let fe=A.textures;for(let ce=0,we=fe.length;ce<we;ce++){let Ee=n.get(fe[ce]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(fe[ce])}n.remove(A)}let Y=0;function ee(){Y=0}function ye(){return Y}function Le(A){Y=A}function Ye(){let A=Y;return A>=s.maxTextures&&We("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function P(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function z(A,T){let V=n.get(A);if(A.isVideoTexture&&Nt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let fe=A.image;if(fe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{le(V,A,T);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function Z(A,T){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){le(V,A,T);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function ue(A,T){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){le(V,A,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function O(A,T){let V=n.get(A);if(A.version>0&&V.__version!==A.version){xe(V,A,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let $={[ms]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Lr]:i.MIRRORED_REPEAT},ge={[Et]:i.NEAREST,[ta]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},te={[Lp]:i.NEVER,[Ru]:i.ALWAYS,[Dp]:i.LESS,[Eu]:i.LEQUAL,[Np]:i.EQUAL,[Au]:i.GEQUAL,[kp]:i.GREATER,[Fp]:i.NOTEQUAL};function oe(A,T){let V=T.magFilter,fe=T.minFilter;if(T.type===Rn&&T.format!==wi&&T.format!==Ii&&e.has("OES_texture_float_linear")===!1&&((V!==Et||fe!==Et&&fe!==ta)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Et,fe=fe!==Et&&fe!==Wt&&T.mipmaps.length>0?ta:Et),i.texParameteri(A,i.TEXTURE_WRAP_S,$[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,$[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,$[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ge[V]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ge[fe]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Et||T.minFilter!==fo&&T.minFilter!==Pi||T.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ie(A,T){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",D),C(T));let fe=T.source,ce=f.get(fe);ce===void 0&&(ce={},f.set(fe,ce));let we=P(T);if(we!==A.__cacheKey){ce[we]===void 0&&(ce[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[we].usedTimes++;let Ee=ce[A.__cacheKey];Ee!==void 0&&(ce[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&q(T)),A.__cacheKey=we,A.__webglTexture=ce[we].texture}return V}function K(A,T,V){return Math.floor(Math.floor(A/V)/T)}function de(A,T,V,fe){let we=A.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,fe,T.data);else{we.sort((Be,L)=>Be.start-L.start);let Ee=0;for(let Be=1;Be<we.length;Be++){let L=we[Ee],ne=we[Be],pe=L.start+L.count,Me=K(ne.start,T.width,4),Pe=K(L.start,T.width,4);ne.start<=pe+1&&Me===Pe&&K(ne.start+ne.count-1,T.width,4)===Me?L.count=Math.max(L.count,ne.start+ne.count-L.start):(++Ee,we[Ee]=ne)}we.length=Ee+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Be=0,L=we.length;Be<L;Be++){let ne=we[Be],pe=Math.floor(ne.start/4),Me=Math.ceil(ne.count/4),Pe=pe%T.width,De=Math.floor(pe/T.width),Ze=Me,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Pe,De,Ze,me,V,fe,T.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function le(A,T,V){let fe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=i.TEXTURE_3D);let ce=Ie(A,T),we=T.source;t.bindTexture(fe,A.__webglTexture,i.TEXTURE0+V);let Ee=n.get(we);if(we.version!==Ee.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let me=ht.getPrimaries(ht.workingColorSpace),rt=T.colorSpace===Qn?null:ht.getPrimaries(T.colorSpace),Ve=T.colorSpace===Qn||me===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ae=_(T.image,!1,s.maxTextureSize);ae=Ke(T,ae);let Te=r.convert(T.format,T.colorSpace),Be=r.convert(T.type),L=v(T.internalFormat,Te,Be,T.normalized,T.colorSpace,T.isVideoTexture);oe(fe,T);let ne,pe=T.mipmaps,Me=T.isVideoTexture!==!0,Pe=Ee.__version===void 0||ce===!0,De=we.dataReady,Ze=M(T,ae);if(T.isDepthTexture)L=x(T.format===Ii,T.type),Pe&&(Me?t.texStorage2D(i.TEXTURE_2D,1,L,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,L,ae.width,ae.height,0,Te,Be,null));else if(T.isDataTexture)if(pe.length>0){Me&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ze,L,pe[0].width,pe[0].height);for(let me=0,rt=pe.length;me<rt;me++)ne=pe[me],Me?De&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,Te,Be,ne.data):t.texImage2D(i.TEXTURE_2D,me,L,ne.width,ne.height,0,Te,Be,ne.data);T.generateMipmaps=!1}else Me?(Pe&&t.texStorage2D(i.TEXTURE_2D,Ze,L,ae.width,ae.height),De&&de(T,ae,Te,Be)):t.texImage2D(i.TEXTURE_2D,0,L,ae.width,ae.height,0,Te,Be,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,L,pe[0].width,pe[0].height,ae.depth);for(let me=0,rt=pe.length;me<rt;me++)if(ne=pe[me],T.format!==Zn)if(Te!==null)if(Me){if(De)if(T.layerUpdates.size>0){let Ve=Uu(ne.width,ne.height,T.format,T.type);for(let Ne of T.layerUpdates){let at=ne.data.subarray(Ne*Ve/ne.data.BYTES_PER_ELEMENT,(Ne+1)*Ve/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ne,ne.width,ne.height,1,Te,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,ae.depth,Te,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,L,ne.width,ne.height,ae.depth,0,ne.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,ae.depth,Te,Be,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,L,ne.width,ne.height,ae.depth,0,Te,Be,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ze,L,pe[0].width,pe[0].height);for(let me=0,rt=pe.length;me<rt;me++)ne=pe[me],T.format!==Zn?Te!==null?Me?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,Te,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,me,L,ne.width,ne.height,0,ne.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?De&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,Te,Be,ne.data):t.texImage2D(i.TEXTURE_2D,me,L,ne.width,ne.height,0,Te,Be,ne.data)}else if(T.isDataArrayTexture)if(Me){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,L,ae.width,ae.height,ae.depth),De)if(T.layerUpdates.size>0){let me=Uu(ae.width,ae.height,T.format,T.type);for(let rt of T.layerUpdates){let Ve=ae.data.subarray(rt*me/ae.data.BYTES_PER_ELEMENT,(rt+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ae.width,ae.height,1,Te,Be,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,Be,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,ae.width,ae.height,ae.depth,0,Te,Be,ae.data);else if(T.isData3DTexture)Me?(Pe&&t.texStorage3D(i.TEXTURE_3D,Ze,L,ae.width,ae.height,ae.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,Be,ae.data)):t.texImage3D(i.TEXTURE_3D,0,L,ae.width,ae.height,ae.depth,0,Te,Be,ae.data);else if(T.isFramebufferTexture){if(Pe)if(Me)t.texStorage2D(i.TEXTURE_2D,Ze,L,ae.width,ae.height);else{let me=ae.width,rt=ae.height;for(let Ve=0;Ve<Ze;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,L,me,rt,0,Te,Be,null),me>>=1,rt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==me){me.appendChild(ae),u.add(T),me.onpaint=at=>{let jt=at.changedElements;for(let si of u)jt.includes(si.image)&&(si.needsUpdate=!0)},me.requestPaint();return}let rt;try{rt=me.getElementImageDefaultSize(ae)}catch(at){if(at.name!=="InvalidStateError")throw at;me.requestPaint();return}let Ve=Math.ceil(rt.width),Ne=Math.ceil(rt.height);if(Ve===0||Ne===0)return;(Pe||A.__width!==Ve||A.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ve,A.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:Ve,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(Me&&Pe){let me=je(pe[0]);t.texStorage2D(i.TEXTURE_2D,Ze,L,me.width,me.height)}for(let me=0,rt=pe.length;me<rt;me++)ne=pe[me],Me?De&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Te,Be,ne):t.texImage2D(i.TEXTURE_2D,me,L,Te,Be,ne);T.generateMipmaps=!1}else if(Me){if(Pe){let me=je(ae);t.texStorage2D(i.TEXTURE_2D,Ze,L,me.width,me.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Be,ae)}else t.texImage2D(i.TEXTURE_2D,0,L,Te,Be,ae);S(T)&&T.mipmapsAutoUpdate===!0&&y(fe),Ee.__version=we.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function xe(A,T,V){if(T.image.length!==6)return;let fe=Ie(A,T),ce=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let we=n.get(ce);if(ce.version!==we.__version||fe===!0){t.activeTexture(i.TEXTURE0+V);let Ee=ht.getPrimaries(ht.workingColorSpace),re=T.colorSpace===Qn?null:ht.getPrimaries(T.colorSpace),ae=T.colorSpace===Qn||Ee===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Te=T.isCompressedTexture||T.image[0].isCompressedTexture,Be=T.image[0]&&T.image[0].isDataTexture,L=[];for(let Ne=0;Ne<6;Ne++)!Te&&!Be?L[Ne]=_(T.image[Ne],!0,s.maxCubemapSize):L[Ne]=Be?T.image[Ne].image:T.image[Ne],L[Ne]=Ke(T,L[Ne]);let ne=L[0],pe=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),Pe=v(T.internalFormat,pe,Me,T.normalized,T.colorSpace),De=T.isVideoTexture!==!0,Ze=we.__version===void 0||fe===!0,me=ce.dataReady,rt=M(T,ne);oe(i.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(Pe=x(T.format===Ii,T.type),Ze)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ne.width,ne.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,ne.width,ne.height,0,pe,Me,null)}else if(Te){De&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Pe,ne.width,ne.height);for(let Ne=0;Ne<6;Ne++){Ve=L[Ne].mipmaps;for(let at=0;at<Ve.length;at++){let jt=Ve[at];T.format!==Zn?pe!==null?De?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,0,0,jt.width,jt.height,pe,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,Pe,jt.width,jt.height,0,jt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,0,0,jt.width,jt.height,pe,Me,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,Pe,jt.width,jt.height,0,pe,Me,jt.data)}}}else{if(Ve=T.mipmaps,De&&Ze){Ve.length>0&&rt++;let Ne=je(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Pe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Be){De?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,L[Ne].width,L[Ne].height,pe,Me,L[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,L[Ne].width,L[Ne].height,0,pe,Me,L[Ne].data);for(let at=0;at<Ve.length;at++){let si=Ve[at].image[Ne].image;De?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,0,0,si.width,si.height,pe,Me,si.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,Pe,si.width,si.height,0,pe,Me,si.data)}}else{De?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,pe,Me,L[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,pe,Me,L[Ne]);for(let at=0;at<Ve.length;at++){let jt=Ve[at];De?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,0,0,pe,Me,jt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,Pe,pe,Me,jt.image[Ne])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),we.__version=ce.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function J(A,T,V,fe,ce,we){let Ee=r.convert(V.format,V.colorSpace),re=r.convert(V.type),ae=v(V.internalFormat,Ee,re,V.normalized,V.colorSpace),Te=n.get(T),Be=n.get(V);if(Be.__renderTarget=T,!Te.__hasExternalTextures){let L=Math.max(1,T.width>>we),ne=Math.max(1,T.height>>we);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,we,ae,L,ne,T.depth,0,Ee,re,null):t.texImage2D(ce,we,ae,L,ne,0,Ee,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ce,Be.__webglTexture,0,ct(T)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ce,Be.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let fe=T.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,we=x(T.stencilBuffer,ce),Ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(T),we,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(T),we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,A)}else{let fe=T.textures;for(let ce=0;ce<fe.length;ce++){let we=fe[ce],Ee=r.convert(we.format,we.colorSpace),re=r.convert(we.type),ae=v(we.internalFormat,Ee,re,we.normalized,we.colorSpace);_e(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(T),ae,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(T),ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(A,T,V){let fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(T.depthTexture);ce.__renderTarget=T;let we=fe?T.depthTexture.image[0]:T.depthTexture.image;(!ce.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),fe?O(T.depthTexture,0):z(T.depthTexture,0);let Ee=ce.__webglTexture,re=ct(T),ae=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Te=T.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===wi)_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,ae,Ee,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Te,ae,Ee,0);else if(T.depthTexture.format===Ii)_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,ae,Ee,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Te,ae,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(A){let T=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let fe=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){let ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=fe}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let fe=0;fe<6;fe++)Ue(T.__webglFramebuffer[fe],A,fe);else A.texture.mipmaps.length>0?Ue(T.__webglFramebuffer[0],A,0):Ue(T.__webglFramebuffer,A,0);else if(V){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=i.createRenderbuffer(),Oe(T.__webglDepthbuffer[fe],A,!1);else{let ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,we)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Oe(T.__webglDepthbuffer,A,!1);else{let ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,T,V){let fe=n.get(A);T!==void 0&&J(fe.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&nt(A)}function Ce(A){let T=A.texture,V=n.get(A),fe=n.get(T);A.addEventListener("dispose",N),C(A);let ce=A.textures,we=A.isWebGLCubeRenderTarget===!0,Ee=ce.length>1;if(Ee||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=T.version,a.memory.textures++),we){V.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){V.__webglFramebuffer[re]=[];for(let ae=0;ae<T.mipmaps.length;ae++)V.__webglFramebuffer[re][ae]=i.createFramebuffer()}else V.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)V.__webglFramebuffer[re]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let re=0,ae=ce.length;re<ae;re++){let Te=n.get(ce[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&_e(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let re=0;re<ce.length;re++){let ae=ce[re];V.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[re]);let Te=r.convert(ae.format,ae.colorSpace),Be=r.convert(ae.type),L=v(ae.internalFormat,Te,Be,ae.normalized,ae.colorSpace,A.isXRRenderTarget===!0),ne=ct(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,V.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),oe(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)J(V.__webglFramebuffer[re][ae],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else J(V.__webglFramebuffer[re],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let re=0,ae=ce.length;re<ae;re++){let Te=ce[re],Be=n.get(Te),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Be.__webglTexture),oe(L,Te),J(V.__webglFramebuffer,A,Te,i.COLOR_ATTACHMENT0+re,L,0),S(Te)&&y(L)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,fe.__webglTexture),oe(re,T),T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)J(V.__webglFramebuffer[ae],A,T,i.COLOR_ATTACHMENT0,re,ae);else J(V.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,re,0);S(T)?y(re):T.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&nt(A)}function I(A){let T=A.textures;for(let V=0,fe=T.length;V<fe;V++){let ce=T[V];if(S(ce)&&ce.mipmapsAutoUpdate===!0){let we=w(A),Ee=n.get(ce).__webglTexture;t.bindTexture(we,Ee),y(we),t.unbindTexture()}}}let bt=[];function Je(A){if(A.samples>0){if(_e(A)===!1){let T=A.textures,V=A.width,fe=A.height,ce=i.COLOR_BUFFER_BIT,we=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(A),re=T.length>1;if(re)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let Be=n.get(T[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,V,fe,0,0,V,fe,ce,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&bt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let Be=n.get(T[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ct(A){return Math.min(s.maxSamples,A.samples)}function _e(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Nt(A){let T=a.render.frame;h.get(A)!==T&&(h.set(A,T),A.update())}function Ke(A,T){let V=A.colorSpace,fe=A.format,ce=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Tn&&V!==Qn&&(ht.getTransfer(V)===Tt?(fe!==Zn||ce!==Nn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",V)),T}function je(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=ee,this.getTextureUnits=ye,this.setTextureUnits=Le,this.setTexture2D=z,this.setTexture2DArray=Z,this.setTexture3D=ue,this.setTextureCube=O,this.rebindTextures=se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=_e,this.dispose=H}function Ev(i,e){function t(n,s=Qn){let r,a=ht.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===_u)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===wu)return i.RGB;if(n===Zn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===bo||n===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===lc)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===bc||n===yc||n===_c||n===vc||n===Mc||n===Sc||n===wc||n===Tc||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===yo||n===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:Av,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new Ku,m={},_=t.getContextAttributes(),S=null,y=null,w=[],v=[],x=new be,M=null,C=null,R=new on;R.viewport=new st;let D=new on;D.viewport=new st;let N=[R,D],k=new Kl,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let z=w[P];return z===void 0&&(z=new Ur,w[P]=z),z.getTargetRaySpace()},this.getControllerGrip=function(P){let z=w[P];return z===void 0&&(z=new Ur,w[P]=z),z.getGripSpace()},this.getHand=function(P){let z=w[P];return z===void 0&&(z=new Ur,w[P]=z),z.getHandSpace()};function Q(P){let z=v.indexOf(P.inputSource);if(z===-1)return;let Z=w[z];Z!==void 0&&(Z.update(P.inputSource,P.frame,c||a),Z.dispatchEvent({type:P.type,data:P.inputSource}))}function q(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",he);for(let P=0;P<w.length;P++){let z=v[P];z!==null&&(v[P]=null,w[P].disconnect(z))}G=null,H=null,g.reset();for(let P in m)delete m[P];if(e.setRenderTarget(S),f=null,d=null,u=null,s=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let P=C.camera;P.fov=C.fov,P.zoom=C.zoom,P.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",q),s.addEventListener("inputsourceschange",he),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ue=null,O=null;_.depth&&(O=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=_.stencil?Ii:wi,ue=_.stencil?tr:fi);let $={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ln(d.textureWidth,d.textureHeight,{format:Zn,type:Nn,depthTexture:new Yi(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ln(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function he(P){for(let z=0;z<P.removed.length;z++){let Z=P.removed[z],ue=v.indexOf(Z);ue>=0&&(v[ue]=null,w[ue].disconnect(Z))}for(let z=0;z<P.added.length;z++){let Z=P.added[z],ue=v.indexOf(Z);if(ue===-1){for(let $=0;$<w.length;$++)if($>=v.length){v.push(Z),ue=$;break}else if(v[$]===null){v[$]=Z,ue=$;break}if(ue===-1)break}let O=w[ue];O&&O.connect(Z)}}function Y(P,z){z===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(z.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let z=P.near,Z=P.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),k.near=D.near=R.near=z,k.far=D.far=R.far=Z,(G!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,H=k.far),k.layers.mask=P.layers.mask|6,R.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let ue=P.parent,O=k.cameras;Y(k,ue);for(let $=0;$<O.length;$++)Y(O[$],ue);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&P.isPerspectiveCamera&&(C={camera:P,fov:P.fov,zoom:P.zoom}),ee(P,k,ue)};function ee(P,z,Z){Z===null?P.matrix.copy(z.matrixWorld):(P.matrix.copy(Z.matrixWorld),P.matrix.invert(),P.matrix.multiply(z.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(z.projectionMatrix),P.projectionMatrixInverse.copy(z.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Vs*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(P){l=P,d!==null&&(d.fixedFoveation=P),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=P)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(P){return m[P]};let ye=null;function Le(P,z){if(h=z.getViewerPose(c||a),p=z,h!==null){let Z=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;Z.length!==k.cameras.length&&(k.cameras.length=0,ue=!0);for(let te=0;te<Z.length;te++){let oe=Z[te],Ie=null;if(f!==null)Ie=f.getViewport(oe);else{let de=u.getViewSubImage(d,oe);Ie=de.viewport,te===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let K=N[te];K===void 0&&(K=new on,K.layers.enable(te),K.viewport=new st,N[te]=K),K.matrix.fromArray(oe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(oe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),te===0&&(k.matrix.copy(K.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ue===!0&&k.cameras.push(K)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let te=u.getDepthInformation(Z[0]);te&&te.isValid&&te.texture&&g.init(te,s.renderState)}if(O&&O.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let te=0;te<Z.length;te++){let oe=Z[te].camera;if(oe){let Ie=m[oe];Ie||(Ie=new qa,m[oe]=Ie);let K=u.getCameraImage(oe);Ie.sourceTexture=K}}}}for(let Z=0;Z<w.length;Z++){let ue=v[Z],O=w[Z];ue!==null&&O!==void 0&&O.update(ue,z,c||a)}ye&&ye(P,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),p=null}let Ye=new gm;Ye.setAnimationLoop(Le),this.setAnimationLoop=function(P){ye=P},this.dispose=function(){}}},Cv=new it,Em=new tt;Em.set(-1,0,0,0,1,0,0,0,1);function Pv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),S=_.envMap,y=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Em),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,e,t,n){let s={},r={};function a(_,S){let y=S.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,S){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(_,w);let v=e.render.frame;r[_.id]!==v&&(c(_),r[_.id]=v)}function l(_){let S=i.createBuffer(),y=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,x=y.length;v<x;v++){let M=y[v];if(Array.isArray(M))for(let C=0,R=M.length;C<R;C++)h(M[C],v,C,w);else h(M,v,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,y,w){if(d(_,S,y,w)===!0){let v=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let R=x[C],D=b(R,!0);u(R,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function u(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function d(_,S,y,w){let v=_.value,x=S+"_"+y;if(Array.isArray(v)){w[x]===void 0&&(w[x]=[]);let M=w[x],C=!1;for(let R=0;R<v.length;R++)f(v[R],M,R)===!0&&(C=!0);return C}return f(v,w,x)}function f(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let w=S[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let S=_.uniforms,y=0,w=16;for(let x=0,M=S.length;x<M;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,D=C.length;R<D;R++){let N=C[R],k=Array.isArray(N.value)?N.value:[N.value],G=Array.isArray(S[x])||Array.isArray(N.value),H=y;for(let q=0,he=k.length;q<he;q++){let Y=k[q],ee=b(Y,G),ye=y%w,Le=ye%ee.boundary,Ye=ye+Le;y+=Le,Ye!==0&&w-Ye<ee.storage&&(y+=w-Ye),q===0&&(H=y),y+=ee.storage}let Q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Q((y-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let v=y%w;return v>0&&(y+=w-v),_.__size=y,_.__cache={},this}function b(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let S=_.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var Lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Dv(){return Li===null&&(Li=new gs(Lv,16,16,Ts,Hn),Li.name="DFG_LUT",Li.minFilter=Wt,Li.magFilter=Wt,Li.wrapS=Kn,Li.wrapT=Kn,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Hc=class{constructor(e={}){let{canvas:t=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Nn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,g=new Set([nc,tc,ec]),m=new Set([Nn,fi,na,tr,$l,Zl]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,k=null,G=null,H=null;this._outputColorSpace=Qt;let Q=0,q=0,he=null,Y=-1,ee=null,ye=new st,Le=new st,Ye=null,P=new qe(0),z=0,Z=t.width,ue=t.height,O=1,$=null,ge=null,te=new st(0,0,Z,ue),oe=new st(0,0,Z,ue),Ie=!1,K=new xs,de=new Rl,le=!1,xe=!1,J=new it,Oe=new F,Ue=new st,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Ce(){return he===null?O:1}let I=n;function bt(E,U){return t.getContext(E,U)}let Je,ct,_e,Nt,Ke,je,A,T,V,fe,ce,we,Ee,re,ae,Te,Be,L,ne,pe,Me,Pe,De;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),I===null){let U="webgl2";if(I=bt(U,E),I===null)throw bt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(E){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),$e("WebGLRenderer: "+E.message),E}function Ze(){Je=new Wy(I),Je.init(),Me=new Ev(I,Je),ct=new Dy(I,Je,e,Me),_e=new wv(I,Je),ct.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),k=I.createFramebuffer(),G=I.createFramebuffer(),H=I.createFramebuffer(),Nt=new Ky(I),Ke=new hv,je=new Tv(I,Je,_e,Ke,ct,Me,Nt),A=new Vy(R),T=new X0(I),Pe=new Iy(I,T),V=new qy(I,T,Nt,Pe),fe=new Yy(I,V,T,Pe,Nt),L=new jy(I,ct,je),ae=new Ny(Ke),ce=new cv(R,A,Je,ct,Pe,ae),we=new Pv(R,Ke),Ee=new dv,re=new bv(Je),Be=new Py(R,A,_e,fe,p,l),Te=new Sv(R,fe,ct),De=new Iv(I,Nt,ct,_e),ne=new Ly(I,Je,Nt),pe=new Xy(I,Je,Nt),Nt.programs=ce.programs,R.capabilities=ct,R.extensions=Je,R.properties=Ke,R.renderLists=Ee,R.shadowMap=Te,R.state=_e,R.info=Nt}b!==Nn&&(C=new $y(b,t.width,t.height,o,s,r));let me=new ju(R,I);this.xr=me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E===void 0||E===O||(O=E,this.setSize(Z,ue,!1))},this.getSize=function(E){return E.set(Z,ue)},this.setSize=function(E,U,j=!0){if(me.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,ue=U,t.width=Math.floor(E*O),t.height=Math.floor(U*O),j===!0&&(t.style.width=E+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Z*O,ue*O).floor()},this.setDrawingBufferSize=function(E,U,j){Z=E,ue=U,O=j,t.width=Math.floor(E*j),t.height=Math.floor(U*j),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(b===Nn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ye)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,U,j,W){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,U,j,W),_e.viewport(ye.copy(te).multiplyScalar(Ce()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,U,j,W){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,U,j,W),_e.scissor(Le.copy(oe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(E){_e.setScissorTest(Ie=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,j=!0){let W=0;if(E){let X=!1;if(he!==null){let Ae=he.texture.format;X=g.has(Ae)}if(X){let Ae=he.texture.type,ze=m.has(Ae),Re=Be.getClearColor(),Fe=Be.getClearAlpha(),Xe=Re.r,et=Re.g,mt=Re.b;ze?(_[0]=Xe,_[1]=et,_[2]=mt,_[3]=Fe,I.clearBufferuiv(I.COLOR,0,_)):(S[0]=Xe,S[1]=et,S[2]=mt,S[3]=Fe,I.clearBufferiv(I.COLOR,0,S))}else W|=I.COLOR_BUFFER_BIT}U&&(W|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),C!==null&&C.dispose(),Be.dispose(),Ee.dispose(),re.dispose(),je.dispose(),Ke.dispose(),A.dispose(),fe.dispose(),V.dispose(),Pe.dispose(),De.dispose(),ce.dispose(),me.dispose(),me.removeEventListener("sessionstart",tf),me.removeEventListener("sessionend",nf),Ls.stop()};function rt(E){E.preventDefault(),Da("WebGLRenderer: Context Lost."),D=!0}function Ve(){Da("WebGLRenderer: Context Restored."),D=!1;let E=Nt.autoReset,U=Te.enabled,j=Te.autoUpdate,W=Te.needsUpdate,X=Te.type;Ze(),Nt.autoReset=E,Te.enabled=U,Te.autoUpdate=j,Te.needsUpdate=W,Te.type=X}function Ne(E){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function at(E){let U=E.target;U.removeEventListener("dispose",at),jt(U)}function jt(E){si(E),Ke.remove(E)}function si(E){let U=Ke.get(E).programs;U!==void 0&&(U.forEach(function(j){ce.releaseProgram(j)}),(E.isShaderMaterial||E.isNodeMaterial)&&ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,j,W,X,Ae){U===null&&(U=nt);let ze=X.isMesh&&X.matrixWorld.determinantAffine()<0,Re=fg(E,U,j,W,X);_e.setMaterial(W,ze);let Fe=j.index,Xe=1;if(W.wireframe===!0){if(Fe=V.getWireframeAttribute(j),Fe===void 0)return;Xe=2}let et=j.drawRange,mt=j.attributes.position,Ge=et.start*Xe,dt=(et.start+et.count)*Xe;Ae!==null&&(Ge=Math.max(Ge,Ae.start*Xe),dt=Math.min(dt,(Ae.start+Ae.count)*Xe)),Fe!==null?(Ge=Math.max(Ge,0),dt=Math.min(dt,Fe.count)):mt!=null&&(Ge=Math.max(Ge,0),dt=Math.min(dt,mt.count));let Vt=dt-Ge;if(Vt<0||Vt===1/0)return;Pe.setup(X,W,Re,j,Fe);let Dt,Pt=ne;if(Fe!==null&&(Dt=T.get(Fe),Pt=pe,Pt.setIndex(Dt)),X.isMesh)W.wireframe===!0?(_e.setLineWidth(W.wireframeLinewidth*Ce()),Pt.setMode(I.LINES)):Pt.setMode(I.TRIANGLES);else if(X.isLine){let dn=W.linewidth;dn===void 0&&(dn=1),_e.setLineWidth(dn*Ce()),X.isLineSegments?Pt.setMode(I.LINES):X.isLineLoop?Pt.setMode(I.LINE_LOOP):Pt.setMode(I.LINE_STRIP)}else X.isPoints?Pt.setMode(I.POINTS):X.isSprite&&Pt.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let dn=X._multiDrawStarts,He=X._multiDrawCounts,Sn=X._multiDrawCount,St=Fe?T.get(Fe).bytesPerElement:1,Ds=Ke.get(W).currentProgram.getUniforms();for(let fn=0;fn<Sn;fn++)Ds.setValue(I,"_gl_DrawID",fn),Pt.render(dn[fn]/St,He[fn])}else if(X.isInstancedMesh)Pt.renderInstances(Ge,Vt,X.count);else if(j.isInstancedBufferGeometry){let dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,He=Math.min(j.instanceCount,dn);Pt.renderInstances(Ge,Vt,He)}else Pt.render(Ge,Vt)};function ef(E,U,j,W){N!==null&&E.isNodeMaterial&&N.setObject(W,E),le===!0&&ae.setState(E,j,!1),E.transparent===!0&&E.side===qt&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,ga(E,U,W),E.side=Ci,E.needsUpdate=!0,ga(E,U,W),E.side=qt):ga(E,U,W)}this.compile=function(E,U,j=null){j===null&&(j=E),N!==null&&N.renderStart(E,U,j),v=re.get(j),v.init(U),M.push(v),j.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),E!==j&&E.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),xe=this.localClippingEnabled,le=ae.init(this.clippingPlanes,xe),le===!0&&ae.setGlobalState(this.clippingPlanes,U),N!==null&&Te.render(v.state.shadowsArray,j,U);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let ze=0;ze<Ae.length;ze++){let Re=Ae[ze];ef(Re,j,U,X),W.add(Re)}else ef(Ae,j,U,X),W.add(Ae)}),v=M.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(E,U,j=null){let W=this.compile(E,U,j);return new Promise(X=>{function Ae(){if(W.forEach(function(ze){let Fe=Ke.get(ze).currentProgram;(Fe===void 0||Fe.isReady())&&W.delete(ze)}),W.size===0){X(E);return}setTimeout(Ae,10)}Je.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ph=null;function ug(E){ph&&ph(E)}function tf(){Ls.stop()}function nf(){Ls.start()}let Ls=new gm;Ls.setAnimationLoop(ug),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(E){ph=E,me.setAnimationLoop(E),E===null?Ls.stop():Ls.start()},me.addEventListener("sessionstart",tf),me.addEventListener("sessionend",nf),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,U);let j=me.enabled===!0&&me.isPresenting===!0,W=C!==null&&(he===null||j)&&C.begin(R,he);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(U),U=me.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,U,he),v=re.get(E,M.length),v.init(U),v.state.textureUnits=je.getTextureUnits(),M.push(v),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?de.setFromArrayCamera(U):K.setFromProjectionMatrix(J,jn,U.reversedDepth),xe=this.localClippingEnabled,le=ae.init(this.clippingPlanes,xe),w=Ee.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let ze=R.xr.getDepthSensingMesh();ze!==null&&mh(ze,U,-1/0,R.sortObjects)}mh(E,U,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(v.state.lightsArray),R.sortObjects===!0&&w.sort($,ge),se=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,se&&Be.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),le===!0&&ae.beginShadows();let X=v.state.shadowsArray;if(Te.render(X,E,U),le===!0&&ae.endShadows(),(W&&C.hasRenderPass())===!1){let ze=w.opaque,Re=w.transmissive;if(v.setupLights(),U.isArrayCamera){let Fe=U.cameras;if(Re.length>0)for(let Xe=0,et=Fe.length;Xe<et;Xe++){let mt=Fe[Xe];rf(ze,Re,E,mt)}se&&Be.render(E);for(let Xe=0,et=Fe.length;Xe<et;Xe++){let mt=Fe[Xe];sf(w,E,mt,mt.viewport)}}else Re.length>0&&rf(ze,Re,E,U),se&&Be.render(E),sf(w,E,U)}he!==null&&q===0&&(je.updateMultisampleRenderTarget(he),je.updateRenderTargetMipmap(he)),W&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,U),Pe.resetDefaultState(),Y=-1,ee=null,M.pop(),M.length>0?(v=M[M.length-1],je.setTextureUnits(v.state.textureUnits),le===!0&&ae.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function mh(E,U,j,W){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let ze=U.isArrayCamera?de:K;if(!E.frustumCulled||E.intersectsFrustum(ze)){W&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);let Re=fe.update(E),Fe=E.material;Fe.visible&&w.push(E,Re,Fe,j,Ue.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let ze=U.isArrayCamera?de:K;if(!E.frustumCulled||E.intersectsFrustum(ze)){let Re=fe.update(E),Fe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ue.copy(Re.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(Fe)){let Xe=Re.groups;for(let et=0,mt=Xe.length;et<mt;et++){let Ge=Xe[et],dt=Fe[Ge.materialIndex];dt&&dt.visible&&w.push(E,Re,dt,j,Ue.z,Ge,U)}}else Fe.visible&&w.push(E,Re,Fe,j,Ue.z,null,U)}}}let Ae=E.children;for(let ze=0,Re=Ae.length;ze<Re;ze++)mh(Ae[ze],U,j,W)}function sf(E,U,j,W){let{opaque:X,transmissive:Ae,transparent:ze}=E;v.setupLightsView(j),le===!0&&ae.setGlobalState(R.clippingPlanes,j),W&&_e.viewport(ye.copy(W)),X.length>0&&Uo(X,U,j),Ae.length>0&&Uo(Ae,U,j),ze.length>0&&Uo(ze,U,j),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function rf(E,U,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let Ge=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new ln(1,1,{generateMipmaps:!0,type:Ge?Hn:Nn,minFilter:Pi,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ae=v.state.transmissionRenderTarget[W.id],ze=W.viewport||ye;Ae.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),Fe=R.getActiveCubeFace(),Xe=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(P),z=R.getClearAlpha(),z<1&&R.setClearColor(16777215,.5),R.clear(),se&&Be.render(j);let et=R.toneMapping;R.toneMapping=$n;let mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),le===!0&&ae.setGlobalState(R.clippingPlanes,W),Uo(E,j,W),je.updateMultisampleRenderTarget(Ae),je.updateRenderTargetMipmap(Ae),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let dt=0,Vt=U.length;dt<Vt;dt++){let Dt=U[dt],{object:Pt,geometry:dn,material:He,group:Sn}=Dt;if(He.side===qt&&Pt.layers.test(W.layers)){let St=He.side;He.side=An,He.needsUpdate=!0,af(Pt,j,W,dn,He,Sn),He.side=St,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(je.updateMultisampleRenderTarget(Ae),je.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Re,Fe,Xe),R.setClearColor(P,z),mt!==void 0&&(W.viewport=mt),R.toneMapping=et}function Uo(E,U,j){let W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Ae=E.length;X<Ae;X++){let ze=E[X],{object:Re,geometry:Fe,group:Xe}=ze,et=ze.material;et.allowOverride===!0&&W!==null&&(et=W),Re.layers.test(j.layers)&&af(Re,U,j,Fe,et,Xe)}}function af(E,U,j,W,X,Ae){N!==null&&X.isNodeMaterial&&N.setObject(E,X),E.onBeforeRender(R,U,j,W,X,Ae),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,U,j,W,E,Ae),X.transparent===!0&&X.side===qt&&X.forceSinglePass===!1?(X.side=An,X.needsUpdate=!0,R.renderBufferDirect(j,U,W,X,E,Ae),X.side=Ci,X.needsUpdate=!0,R.renderBufferDirect(j,U,W,X,E,Ae),X.side=qt):R.renderBufferDirect(j,U,W,X,E,Ae),E.onAfterRender(R,U,j,W,X,Ae)}function of(E){let U=0;for(let j of E)j.texture!==null&&U++;return U}function ga(E,U,j){U.isScene!==!0&&(U=nt);let W=Ke.get(E),X=v.state.lights,Ae=v.state.shadowsArray,ze=X.state.version,Re=ce.getParameters(E,X.state,Ae,U,j,v.state.lightProbeGridArray),Fe=ce.getProgramCacheKey(Re),Xe=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let et=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=A.get(E.envMap||W.environment,et),W.envMapRotation=W.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",at),Xe=new Map,W.programs=Xe,W.programVariants=new Map);let mt=Xe.get(Fe);if(mt!==void 0){if(W.currentProgram===mt&&W.lightsStateVersion===ze)return cf(E,Re),mt}else Re.uniforms=ce.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,j,Re),E.onBeforeCompile(Re,R),mt=ce.acquireProgram(Re,Fe),Xe.set(Fe,mt),W.uniforms=Re.uniforms;let Ge=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=ae.uniform),cf(E,Re),W.needsLights=mg(E),W.lightsStateVersion=ze,W.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.sunLights.value=X.state.sun,Ge.sunLightShadows.value=X.state.sunShadow,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.sunShadowMatrix.value=X.state.sunShadowMatrix,Ge.sunShadowCascade.value=X.state.sunShadowCascade,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=of(v.state.lightProbeGridArray),W.currentProgram=mt,W.uniformsList=null,mt}function dg(E,U,j,W,X){let Ae=Ke.get(E),ze=Ae.currentProgram.id+","+W+","+X,Re=Ae.programVariants.get(ze);return Re===void 0?(Re=ga(E,U,j),Ae.programVariants.set(ze,Re)):(Ae.currentProgram=Re,Ae.uniformsList=null,Ae.outputColorSpace=W,Ae.toneMapping=X),Re}function lf(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=ra.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function cf(E,U){let j=Ke.get(E);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function fg(E,U,j,W,X){U.isScene!==!0&&(U=nt),je.resetTextureUnits();let Ae=U.fog,ze=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,Re=he===null?R.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ht.workingColorSpace,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xe=A.get(W.envMap||ze,Fe),et=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,mt=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ge=!!j.morphAttributes.position,dt=!!j.morphAttributes.normal,Vt=!!j.morphAttributes.color,Dt=$n;W.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let Pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=Pt!==void 0?Pt.length:0,He=Ke.get(W),Sn=v.state.lights;if(le===!0&&(xe===!0||E!==ee)){let kt=E===ee&&W.id===Y;ae.setState(W,E,kt)}let St=!1,Ds=!1;W.version===He.__version?He.needsLights&&He.lightsStateVersion!==Sn.state.version||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Xe||W.fog===!0&&He.fog!==Ae||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ae.numPlanes||He.numIntersection!==ae.numIntersection)||He.vertexAlphas!==et||He.vertexTangents!==mt||He.morphTargets!==Ge||He.morphNormals!==dt||He.morphColors!==Vt||He.morphTargetsCount!==dn||He.numLightProbeGrids!==of(v.state.lightProbeGridArray)?St=!0:(He.outputColorSpace!==Re||He.toneMapping!==Dt)&&(Ds=!0):(St=!0,He.__version=W.version);let fn=He.currentProgram;(St===!0||Ds===!0)&&(fn=Ds===!0?dg(W,U,X,Re,Dt):ga(W,U,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,fn,He));let Oo=!1,cs=!1,Ns=!1,vt=fn.getUniforms(),nn=He.uniforms;if(_e.useProgram(fn.program)&&(Oo=!0,cs=!0,Ns=!0),W.id!==Y&&(Y=W.id,cs=!0),Oo||ee!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(I,"projectionMatrix",E.projectionMatrix),vt.setValue(I,"viewMatrix",E.matrixWorldInverse);let Zt=vt.map.cameraPosition;Zt!==void 0&&Zt.setValue(I,Oe.setFromMatrixPosition(E.matrixWorld)),ct.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&vt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),ee!==E&&(ee=E,cs=!0,Ns=!0)}if(He.needsLights&&(Sn.state.sunShadowMap.length>0&&vt.setValue(I,"sunShadowMap",Sn.state.sunShadowMap,je),Sn.state.directionalShadowMap.length>0&&vt.setValue(I,"directionalShadowMap",Sn.state.directionalShadowMap,je),Sn.state.spotShadowMap.length>0&&vt.setValue(I,"spotShadowMap",Sn.state.spotShadowMap,je),Sn.state.pointShadowMap.length>0&&vt.setValue(I,"pointShadowMap",Sn.state.pointShadowMap,je)),X.isSkinnedMesh){vt.setOptional(I,X,"bindMatrix"),vt.setOptional(I,X,"bindMatrixInverse");let kt=X.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),vt.setValue(I,"boneTexture",kt.boneTexture,je))}X.isBatchedMesh&&(vt.setOptional(I,X,"batchingTexture"),vt.setValue(I,"batchingTexture",X._matricesTexture,je),vt.setOptional(I,X,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",X._indirectTexture,je),vt.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",X._colorsTexture,je));let ri=j.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&L.update(X,j,fn),(cs||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,vt.setValue(I,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(nn.envMapIntensity.value=U.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Dv()),cs){if(vt.setValue(I,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&pg(nn,Ns),Ae&&W.fog===!0&&we.refreshFogUniforms(nn,Ae),we.refreshMaterialUniforms(nn,W,O,ue,v.state.transmissionRenderTarget[E.id]),He.needsLights&&He.numLightProbeGrids>0){let kt=y,Zt=0;for(let _i of v.state.lightProbeGridArray)_i.texture!==null&&(kt.textures[Zt]=_i.texture,kt.min[Zt]=_i.boundingBox.min,kt.max[Zt]=_i.boundingBox.max,kt.resolution[Zt]=_i.resolution,kt.intensity[Zt]=_i.intensity,Zt++);for(let _i in kt)kt[_i].length=Zt;nn.probesSH.value=kt.textures,nn.probesMin.value=kt.min,nn.probesMax.value=kt.max,nn.probesResolution.value=kt.resolution,nn.probesIntensity.value=kt.intensity}ra.upload(I,lf(He),nn,je)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ra.upload(I,lf(He),nn,je),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&vt.setValue(I,"center",X.center),vt.setValue(I,"modelViewMatrix",X.modelViewMatrix),vt.setValue(I,"normalMatrix",X.normalMatrix),vt.setValue(I,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let kt=W.uniformsGroups;for(let Zt=0,_i=kt.length;Zt<_i;Zt++){let uf=kt[Zt];De.update(uf,fn),De.bind(uf,fn)}}return fn}function pg(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function mg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(E,U,j){let W=Ke.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ke.get(E.texture).__webglTexture=U,Ke.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let j=Ke.get(E);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,j=0){he=E,Q=U,q=j;let W=null,X=!1,Ae=!1;if(E){let Re=Ke.get(E);if(Re.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(I.FRAMEBUFFER,Re.__webglFramebuffer),ye.copy(E.viewport),Le.copy(E.scissor),Ye=E.scissorTest,_e.viewport(ye),_e.scissor(Le),_e.setScissorTest(Ye),Y=-1;return}else if(Re.__webglFramebuffer===void 0)je.setupRenderTarget(E);else if(Re.__hasExternalTextures)je.rebindTextures(E,Ke.get(E.texture).__webglTexture,Ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let et=E.depthTexture;if(Re.__boundDepthTexture!==et){if(et!==null&&Ke.has(et)&&(E.width!==et.image.width||E.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(E)}}let Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ae=!0);let Xe=Ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[U])?W=Xe[U][j]:W=Xe[U],X=!0):E.samples>0&&je.useMultisampledRTT(E)===!1?W=Ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?W=Xe[j]:W=Xe,ye.copy(E.viewport),Le.copy(E.scissor),Ye=E.scissorTest}else ye.copy(te).multiplyScalar(O).round(),Le.copy(oe).multiplyScalar(O).round(),Ye=Ie;if(j!==0&&(W=k),_e.bindFramebuffer(I.FRAMEBUFFER,W)&&_e.drawBuffers(E,W),_e.viewport(ye),_e.scissor(Le),_e.setScissorTest(Ye),X){let Re=Ke.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Re.__webglTexture,j)}else if(Ae){let Re=U;for(let Fe=0;Fe<E.textures.length;Fe++){let Xe=Ke.get(E.textures[Fe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Fe,Xe.__webglTexture,j,Re)}}else if(E!==null&&j!==0){let Re=Ke.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,j)}Y=-1};function hf(E){let U=Ke.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=ct.textureFormatReadable(E.format),U.__typeReadable=ct.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,j,W,X,Ae,ze,Re=0){if(!(E&&E.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Fe=Fe[ze]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Xe=_e.getBoundFramebuffer(I.READ_FRAMEBUFFER);_e.bindFramebuffer(I.READ_FRAMEBUFFER,Fe);try{let et=E.textures[Re],mt=et.format,Ge=et.type;E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re);let dt=hf(et);if(dt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-W&&j>=0&&j<=E.height-X&&I.readPixels(U,j,W,X,Me.convert(mt),Me.convert(Ge),Ae)}finally{_e.bindFramebuffer(I.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,U,j,W,X,Ae,ze,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Fe=Fe[ze]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(U>=0&&U<=E.width-W&&j>=0&&j<=E.height-X){let Xe=_e.getBoundFramebuffer(I.READ_FRAMEBUFFER);_e.bindFramebuffer(I.READ_FRAMEBUFFER,Fe);let et=E.textures[Re],mt=et.format,Ge=et.type;E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re);let dt=hf(et);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Vt),I.bufferData(I.PIXEL_PACK_BUFFER,Ae.byteLength,I.STREAM_READ),I.readPixels(U,j,W,X,Me.convert(mt),Me.convert(Ge),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(I.READ_FRAMEBUFFER,Xe);let Dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Bp(I,Dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Vt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ae),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Vt),I.deleteSync(Dt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,j=0){let W=Math.pow(2,-j),X=Math.floor(E.image.width*W),Ae=Math.floor(E.image.height*W),ze=U!==null?U.x:0,Re=U!==null?U.y:0;je.setTexture2D(E,0),_e.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,ze,Re,X,Ae),_e.unbindTexture()},this.copyTextureToTexture=function(E,U,j=null,W=null,X=0,Ae=0){let ze,Re,Fe,Xe,et,mt,Ge,dt,Vt,Dt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(j!==null)ze=j.max.x-j.min.x,Re=j.max.y-j.min.y,Fe=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,et=j.min.y,mt=j.isBox3?j.min.z:0;else{let vt=Math.pow(2,-X);ze=Math.floor(E.width*vt),Re=Math.floor(E.height*vt),E.isDataArrayTexture?Fe=Dt.depth:E.isData3DTexture?Fe=Math.floor(Dt.depth*vt):Fe=1,Xe=0,et=0,mt=0}W!==null?(Ge=W.x,dt=W.y,Vt=W.z):(Ge=0,dt=0,Vt=0);let Pt=Me.convert(U.format),dn=Me.convert(U.type),He;U.isData3DTexture?(je.setTexture3D(U,0),He=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(je.setTexture2DArray(U,0),He=I.TEXTURE_2D_ARRAY):(je.setTexture2D(U,0),He=I.TEXTURE_2D),_e.activeTexture(I.TEXTURE0),_e.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let Sn=_e.getParameter(I.UNPACK_ROW_LENGTH),St=_e.getParameter(I.UNPACK_IMAGE_HEIGHT),Ds=_e.getParameter(I.UNPACK_SKIP_PIXELS),fn=_e.getParameter(I.UNPACK_SKIP_ROWS),Oo=_e.getParameter(I.UNPACK_SKIP_IMAGES);_e.pixelStorei(I.UNPACK_ROW_LENGTH,Dt.width),_e.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt.height),_e.pixelStorei(I.UNPACK_SKIP_PIXELS,Xe),_e.pixelStorei(I.UNPACK_SKIP_ROWS,et),_e.pixelStorei(I.UNPACK_SKIP_IMAGES,mt);let cs=E.isDataArrayTexture||E.isData3DTexture,Ns=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let vt=Ke.get(E),nn=Ke.get(U),ri=Ke.get(vt.__renderTarget),kt=Ke.get(nn.__renderTarget);_e.bindFramebuffer(I.READ_FRAMEBUFFER,ri.__webglFramebuffer),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Zt=0;Zt<Fe;Zt++)cs&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.get(E).__webglTexture,X,mt+Zt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.get(U).__webglTexture,Ae,Vt+Zt)),I.blitFramebuffer(Xe,et,Xe+ze,et+Re,Ge,dt,Ge+ze,dt+Re,I.DEPTH_BUFFER_BIT,I.NEAREST);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ke.has(E)){let vt=Ke.get(E),nn=Ke.get(U);_e.bindFramebuffer(I.READ_FRAMEBUFFER,G),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,H);for(let ri=0;ri<Fe;ri++)cs?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.__webglTexture,X,mt+ri):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vt.__webglTexture,X),Ns?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,Ae,Vt+ri):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,Ae),X!==0?I.blitFramebuffer(Xe,et,Xe+ze,et+Re,Ge,dt,Ge+ze,dt+Re,I.COLOR_BUFFER_BIT,I.NEAREST):Ns?I.copyTexSubImage3D(He,Ae,Ge,dt,Vt+ri,Xe,et,ze,Re):I.copyTexSubImage2D(He,Ae,Ge,dt,Xe,et,ze,Re);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ns?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(He,Ae,Ge,dt,Vt,ze,Re,Fe,Pt,dn,Dt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(He,Ae,Ge,dt,Vt,Dt.width,Dt.height,Fe,Pt,Dt.data):I.texSubImage3D(He,Ae,Ge,dt,Vt,ze,Re,Fe,Pt,dn,Dt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ae,Ge,dt,ze,Re,Pt,dn,Dt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ae,Ge,dt,Dt.width,Dt.height,Pt,Dt.data):I.texSubImage2D(I.TEXTURE_2D,Ae,Ge,dt,ze,Re,Pt,dn,Dt);_e.pixelStorei(I.UNPACK_ROW_LENGTH,Sn),_e.pixelStorei(I.UNPACK_IMAGE_HEIGHT,St),_e.pixelStorei(I.UNPACK_SKIP_PIXELS,Ds),_e.pixelStorei(I.UNPACK_SKIP_ROWS,fn),_e.pixelStorei(I.UNPACK_SKIP_IMAGES,Oo),Ae===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&I.generateMipmap(He),_e.unbindTexture()},this.initRenderTarget=function(E){Ke.get(E).__webglFramebuffer===void 0&&je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?je.setTextureCube(E,0):E.isData3DTexture?je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?je.setTexture2DArray(E,0):je.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){Q=0,q=0,he=null,_e.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Nv=new Float64Array(1),uw=new Int32Array(Nv.buffer);function Yu(i,e){if(e===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ia||e===_o){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ia)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Am(i){let e=new Map,t=new Map,n=i.clone();return Rm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Rm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Rm(i.children[n],e.children[n],t)}var qc=class extends Ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Xc(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xc(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new gd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=is.extractUrlBase(e);a=is.resolveURL(c,this.path)}else a=is.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dm){try{a[ut.KHR_BINARY_GLTF]=new xd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:a[u]=new ed;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[u]=new bd(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[u]=new yd;break;case ut.KHR_MESH_QUANTIZATION:a[u]=new _d;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function kv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qu=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new qe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Tn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ms(h),c.distance=u;break;case"spot":c=new ro(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},ed=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Ei}extendParams(e,t,n){let s=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(r,r)}return Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},rd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Qt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ld=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},cd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Qt)),Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},dd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return zt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},pd=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},md=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Xc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},gd=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let b=new it,g=new F,m=new On,_=new F(1,1,1),S=new Ba(p.geometry,p.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&_.fromBufferAttribute(l.SCALE,w),S.setMatrixAt(w,b.compose(g,m,_));let y=null;for(let w in l)if(w==="_COLOR_0"){let v=l[w];S.instanceColor=new Jn(v.array,v.itemSize,v.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let x=S.geometry;y=new Lt,y.name=x.name;for(let M in x.attributes)y.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)y.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)y.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),S.geometry=y}let v=l[w];y.setAttribute(w,new Jn(v.array,v.itemSize,v.normalized))}At.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Dm="glTF",To=12,Cm={JSON:1313821514,BIN:5130562},xd=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,To),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-To,r=new DataView(e,To),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Cm.JSON){let c=new Uint8Array(e,To+a,o);this.content=n.decode(c)}else if(l===Cm.BIN){let c=To+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Md[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Md[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=la[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(f)},o,c,Tn,d)})})}},yd=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},_d=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Kc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,b=p-c,g=-2*f+3*d,m=f-d,_=1-g,S=m-d+u;for(let y=0;y!==o;y++){let w=a[b+y+o],v=a[b+y+l]*h,x=a[p+y+o],M=a[p+y]*h;r[y]=_*w+S*v+g*x+m*M}return r}},Fv=new On,vd=class extends Kc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Fv.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pm={9728:Et,9729:Wt,9984:ta,9985:Yl,9986:fo,9987:Pi},Im={33071:Kn,33648:Lr,10497:ms},Ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uv={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Hs},$u={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ov(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),i.DefaultMaterial}function sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Bv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function zv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hv(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zu(t.attributes):e=i.indices+":"+Zu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Zu(i.targets[n]);return e}function Zu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Sd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vv=new it,wd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new kv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ts(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return sr(r,o,s),Ni(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(is.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ju[s.type],o=la[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ut(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ju[s.type],c=la[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(_);S||(b=new c(o,m*f,s.count*f/h),S=new zr(b,f/h),t.cache.add(_,S)),g=new Hr(S,l,d%f/h,p)}else o===null?b=new c(s.count*l):b=new c(o,d,s.count*l),g=new Ut(b,l,p);if(s.sparse!==void 0){let m=Ju.SCALAR,_=la[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new _(a[1],S,s.sparse.count*m),v=new c(a[2],y,s.sparse.count*l);o!==null&&(g=new Ut(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,M=w.length;x<M;x++){let C=w[x];if(g.setX(C,v[x*l]),l>=2&&g.setY(C,v[x*l+1]),l>=3&&g.setZ(C,v[x*l+2]),l>=4&&g.setW(C,v[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Pm[d.magFilter]||Wt,h.minFilter=Pm[d.minFilter]||Pi,h.wrapS=Im[d.wrapS]||ms,h.wrapT=Im[d.wrapT]||ms,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Et&&h.minFilter!==Wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Jt(g);m.needsUpdate=!0,f(m)}),t.load(is.resolveURL(d,r.path),b,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Ni(d,a),d.userData.mimeType=a.mimeType||Gv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vr,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new bs,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let u=s[ut.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Tn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Qt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=qt);let h=r.alphaMode||$u.OPAQUE;if(h===$u.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===$u.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ei&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ei&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ei){let u=r.emissiveFactor;o.emissive=new qe().setRGB(u[0],u[1],u[2],Tn)}return r.emissiveTexture!==void 0&&a!==Ei&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ni(u,r),t.associations.set(u,{materials:e}),r.extensions&&sr(s,u,r),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Lm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Hv(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Lm(new Lt,c,t),c.mode===ei.TRIANGLE_STRIP?d=d.then(f=>Yu(f,_o)):c.mode===ei.TRIANGLE_FAN&&(d=d.then(f=>Yu(f,ia))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ov(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],g=a[f],m,_=c[f];if(g.mode===ei.TRIANGLES||g.mode===ei.TRIANGLE_STRIP||g.mode===ei.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&y?new Ua(b,_):new Qe(b,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ei.LINES)m=new za(b,_);else if(g.mode===ei.LINE_STRIP)m=new ji(b,_);else if(g.mode===ei.LINE_LOOP)m=new Ha(b,_);else if(g.mode===ei.POINTS)m=new Ga(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&zv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ni(m,r),g.extensions&&sr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&sr(s,u[0],r),u[0];let d=new ui;r.extensions&&sr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(kc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new it;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Oa(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],b=f.target,g=b.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let S=0,y=d.length;S<y;S++){let w=d[S],v=f[S],x=p[S],M=b[S],C=g[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,v,x,M,C);if(R)for(let D=0;D<R.length;D++)m.push(R[D])}let _=new io(r,void 0,m);return Ni(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Vv)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Gr:c.length>1?h=new ui:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ni(h,r),r.extensions&&sr(n,h,r),r.matrix!==void 0){let u=new it;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ui;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&sr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Am(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof In||d instanceof Jt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Es[r.path]===Es.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Es[r.path]){case Es.weights:h=Zi;break;case Es.rotation:h=Qi;break;case Es.translation:case Es.scale:h=vs;break;default:n.itemSize===1?h=Zi:h=vs;break}let u=s.interpolation!==void 0?Uv[s.interpolation]:Gs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let b=new h(l[f]+"."+Es[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Sd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Qi?vd:Kc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Wv(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let h=Sd(la[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=Sd(la[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Pn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Lm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Md[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ht.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Ni(i,e),Wv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Bv(i,e.targets,t):i})}var Nm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),S=0;S<m.length;++S){var y=m.charCodeAt(S);_[S]=y>96?y-97:y>64?y-39:y+4}for(var w=0,S=0;S<m.length;++S)_[w++]=_[S]<60?n[_[S]]:(_[S]-60)*64+_[++S];return _.buffer.slice(0,w)}function l(m,_,S,y,w,v,x){var M=m.exports.sbrk,C=y+3&-4,R=M(C*w),D=M(v.length),N=new Uint8Array(m.exports.memory.buffer);N.set(v,D);var k=_(R,y,w,D,v.length);if(k==0&&x&&x(R,C,w),S.set(N.subarray(R,R+y*w)),M(R-M(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(S){var y=S.data;_.pending-=y.count,_.requests[y.id][y.action](y.value),delete _.requests[y.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),S=new Blob([_],{type:"text/javascript"}),y=URL.createObjectURL(S),w=u.length;w<m;++w)u[w]=f(y);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function b(m,_,S,y,w){for(var v=u[0],x=1;x<u.length;++x)u[x].pending<v.pending&&(v=u[x]);return new Promise(function(M,C){var R=new Uint8Array(S),D=++d;v.pending+=m,v.requests[D]={resolve:M,reject:C},v.object.postMessage({id:D,count:m,size:_,source:R,mode:y,filter:w},[R.buffer])})}function g(m){var _=m.data;self.ready.then(function(S){if(!_.id)return self.close();try{var y=new Uint8Array(_.count*_.size);l(S,S.exports[_.mode],y,_.count,_.size,_.source,S.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,S,y,w){l(r,r.exports.meshopt_decodeVertexBuffer,m,_,S,y,r.exports[c[w]])},decodeIndexBuffer:function(m,_,S,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,_,S,y)},decodeIndexSequence:function(m,_,S,y){l(r,r.exports.meshopt_decodeIndexSequence,m,_,S,y)},decodeGltfBuffer:function(m,_,S,y,w,v){l(r,r.exports[h[w]],m,_,S,y,r.exports[c[v]])},decodeGltfBufferAsync:function(m,_,S,y,w){return u.length>0?b(m,_,S,h[y],c[w]):a.then(function(){var v=new Uint8Array(m*_);return l(r,r.exports[h[y]],v,m,_,S,r.exports[c[w]]),v})}}})();var Mt=matchMedia("(pointer:coarse)").matches||/[?&]mobil/.test(location.search),qv="8",gi=i=>`${Mt?"data-m":"data"}/${i}?v=${qv}`,mi={bahar:{ad:"Bahar",dir:"dis_sakura_j",hava:3,renk:[1,.55,.68],n:.22},sonbahar:{ad:"Sonbahar",dir:"dis_sonbahar_j",hava:1,renk:[.62,.72,.8],n:1,yaprak:[.95,.42,.08]},kar:{ad:"Kar",dir:"dis_kar_j",hava:2,renk:[.85,.92,1],n:1,isik:[.8,.58]},akdeniz:{ad:"Akdeniz",dir:"dis_akdeniz_j",hava:0,renk:[1,1,1],n:0,isik:[.86,.8]}},Td={hava:1,renk:[.6,.68,.95],n:.8,isik:[1,1]},ca=i=>i==="dis"?(mi[Ht.mevsim]||mi.bahar).dir:i,Ed={ana:35,muzik:35,efekt:85,ortam:45,yagmurSes:45,sessiz:!1,yagmur:1,sis:!0,gece:!0,mevsim:"bahar",sarsinti:!0,kan:!0,sayilar:!1,isaret:!0,parlaklik:1,kalite:Mt?"oto":"yuksek",piksel:!1,hud:1},Ht={...Ed,...JSON.parse(localStorage.getItem("yk-ayar3")||"{}")},Ad=()=>localStorage.setItem("yk-ayar3",JSON.stringify(Ht)),Rd={hp:1e3,mul:9,crit:.2,red:.5},km=()=>({v:3,hp:Rd.hp,kills:0,zone:"dis",pos:null,shrine:null,boss:!1}),Fm=()=>{try{let i=JSON.parse(localStorage.getItem("yk-kayit"));return i?.v===3?i:null}catch{return null}},Um=i=>localStorage.setItem("yk-kayit",JSON.stringify(i)),Om=()=>localStorage.removeItem("yk-kayit");var Rt=(i=0,e=0,t=0)=>new F(i,e,t),wt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),yt=(i,e,t)=>i+(e-i)*t,jc=i=>i*i*(3-2*i),Gt=(i,e,t,n)=>yt(i,e,1-Math.exp(-t*n)),Vn=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function Gn(i,e=.7,t=0,n={}){return Bm(new sn({color:i,roughness:e,metalness:t,...n}))}function Bm(i){return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;
float bh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float bn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+1.),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float b1=bn(vB*vec3(26.,26.,13.)),b2=bn(vB*vec3(70.,70.,30.)+4.);
diffuseColor.rgb*=.80+.36*step(.5,b1*.6+b2*.4);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(b1-.5)*.2,.3,1.);`)},i.customProgramCacheKey=()=>"brush",i}var Eo={},Id=["hero","haydut","kalkan","okcu","irikiyim","reis","koylu","kadin","tuccar","esya","kurt","deniz","demir","emre","doruk","gul"];async function zm(i){let e=new qc;e.setMeshoptDecoder(Nm),await Promise.all(Id.map(async t=>{let n=await e.loadAsync(gi(`${t}.glb`)),s=Eo[t]={};for(let r of[...n.scene.children]){let a=new At;a.add(r),s[r.name.split("_").at(-1)]=a}i?.()}))}var Xv={skin:[.9,0],cloth:[1,0],leather:[.92,0],metal:[.62,.18],trim:[.6,.25],hair:[.9,0]},Ld=i=>Gn(16777215,...Xv[i],{vertexColors:!0}),xn=(i,e,t)=>({model:i,weapon:e,scale:1,walk:1.3,run:2.7,leather:3810840,metal:7765900,trim:9071157,...t}),Ao=xn("hero","katana",{walk:2.4,run:6.6,wrap:!0,stance:!0}),Jc={deniz:xn("deniz","axe",{ad:"Deniz",dmg:46,slow:1.05,walk:1.9,run:6}),demir:xn("demir","katana",{ad:"Demir",dmg:52,slow:1.1,walk:1.9,run:6.1}),emre:xn("emre","katana",{ad:"Emre",dmg:42,slow:.9,walk:1.9,run:6.3}),doruk:xn("doruk","mace",{ad:"Doruk",dmg:58,slow:1.25,walk:1.9,run:5.9,shield:!0})},Fi={gul:xn("gul","asa",{ad:"G\xFCl Karen A\xE7a",unvan:"Diken Krali\xE7esi",cagri:"kurt",cagriYazi:"Krali\xE7e tilki ruhlar\u0131n\u0131 \xE7a\u011F\u0131rd\u0131",geri:150,renk:[1.7,.12,.32],hp:16e3,dmg:46,slow:1.2,xp:0,gold:[0,0],scale:1.2,run:4,poise:8,boss:!0,cape:!0,red:3802642}),kurt:xn("kurt","none",{ad:"Tilki Ruhu",wolf:!0,hp:520,dmg:16,slow:1.3,scale:.74,run:4.6,poise:1}),haydut:xn("haydut","club",{run:3.7,ad:"K\u0131z\u0131l Oni",scale:.84,hunch:.42,hp:620,dmg:17,slow:1.45,xp:22,gold:[3,9],poise:1}),kalkan:xn("kalkan","mace",{ad:"Mavi Oni",scale:.86,hunch:.36,hp:980,dmg:20,slow:1.55,xp:36,gold:[5,14],shield:!0,run:3.3,poise:2}),okcu:xn("okcu","bow",{ad:"Ye\u015Fil Oni",scale:.82,hunch:.38,hp:400,dmg:20,slow:1.35,xp:30,gold:[4,12],ranged:!0,poise:0}),irikiyim:xn("irikiyim","club",{ad:"Dev Oni",hp:4200,dmg:44,slow:2,xp:95,gold:[18,35],scale:1.24,run:3,poise:5,elite:!0}),reis:xn("reis","great",{ad:"Demirboynuz",hp:14e3,dmg:48,slow:1.45,xp:600,gold:[180,260],scale:1.32,run:3.8,poise:8,boss:!0,cape:!0,red:1907228})},Dd={koylu:xn("koylu","none",{}),tuccar:xn("tuccar","none",{}),demirci:xn("koylu","mace",{}),kadin:xn("kadin","none",{scale:.95})};function As(i,e,t=1,n=1,s=1,r=14){let a=new Qe(new Ys(i,r,r-4),e);return a.scale.set(t,n,s),a}function Ft(i,e=0,t=0,n=0){let s=new At;return s.position.set(e,t,n),i.add(s),s}function kn(i,e,t=0,n=0,s=0,r=0,a=0,o=0){return e.position.set(t,n,s),e.rotation.set(r,a,o),i.add(e),e}var Cd=class{constructor(e,t,n,s,r,a=1.35){Object.assign(this,{w:e,h:t}),this.p=[],this.q=[];for(let f=0;f<e*t;f++)this.p.push(Rt()),this.q.push(Rt());this.rest=[],this.dy=s/(t-1);for(let f=0;f<t;f++)this.rest.push(n*yt(1,a,f/(t-1))/(e-1));let o=this.geo=new Lt;o.setAttribute("position",new Ut(new Float32Array(e*t*3),3).setUsage(sa));let l=[],c=[];for(let f=0;f<t;f++)for(let p=0;p<e;p++)if(c.push(p/(e-1),f/(t-1)),p<e-1&&f<t-1){let b=f*e+p;l.push(b,b+e,b+1,b+1,b+e,b+e+1)}o.setIndex(l),o.setAttribute("uv",new gt(c,2));let h=[],u=new qe(r),d=new qe(r).multiplyScalar(.5);for(let f=0;f<t;f++)for(let p=0;p<e;p++){let b=u.clone().lerp(d,wt((f/(t-1)-.55)*2+p%2*.12));h.push(b.r,b.g,b.b)}o.setAttribute("color",new gt(h,3)),this.mesh=new Qe(o,new sn({vertexColors:!0,roughness:.7,side:qt})),this.mesh.frustumCulled=!1,this.ready=!1}step(e,t,n,s,r){let{w:a,h:o,p:l,q:c}=this;if(!this.ready||l[0].distanceTo(t[0])>2){for(let p=0;p<o;p++)for(let b=0;b<a;b++)l[p*a+b].copy(t[b]),l[p*a+b].z-=p*this.dy,c[p*a+b].copy(l[p*a+b]);this.ready=!0}let h=2,u=Math.min(e,.033)/h,d=Rt();for(let p=0;p<h;p++){for(let b=1;b<o;b++)for(let g=0;g<a;g++){let m=l[b*a+g],_=c[b*a+g];d.copy(m).sub(_).multiplyScalar(.965),_.copy(m),m.add(d);let S=.6+.4*Math.sin(s.t*2.3+g*.9+b*.5);m.x+=s.x*S*u*u*b/o,m.y+=s.y*S*u*u*b/o,m.z-=9.8*u*u}for(let b=0;b<a;b++)l[b].copy(t[b]);for(let b=0;b<5;b++){for(let g=0;g<o;g++)for(let m=0;m<a;m++)m<a-1&&this.link(g*a+m,g*a+m+1,this.rest[g],g===0?0:1,g===0?0:1),g<o-1&&this.link(g*a+m,(g+1)*a+m,this.dy,g===0?0:1,1);for(let g=a;g<a*o;g++){let m=l[g];for(let _ of n){let S=wt((m.z-_.z0)/(_.z1-_.z0)),y=yt(_.a.x,_.b.x,S),w=yt(_.a.y,_.b.y,S);if(m.z<_.z0-.1||m.z>_.z1+.1)continue;let v=m.x-y,x=m.y-w,M=Math.hypot(v,x)||1e-4;M<_.r&&(m.x=y+v/M*_.r,m.y=w+x/M*_.r)}m.z<r+.03&&(m.z=r+.03)}}}let f=this.geo.attributes.position;for(let p=0;p<l.length;p++)f.setXYZ(p,l[p].x,l[p].y,l[p].z);f.needsUpdate=!0,this.geo.computeVertexNormals()}link(e,t,n,s,r){let a=this.p[e],o=this.p[t],l=o.x-a.x,c=o.y-a.y,h=o.z-a.z,u=Math.hypot(l,c,h)||1e-5,d=s+r;if(!d)return;let f=(u-n)/u/d;a.x+=l*f*s,a.y+=c*f*s,a.z+=h*f*s,o.x-=l*f*r,o.y-=c*f*r,o.z-=h*f*r}},Kv=9048624,Pd=class{constructor(){let e=this.w=25,t=this.h=8,n=e*t;this.p=Array.from({length:n},()=>Rt()),this.q=Array.from({length:n},()=>Rt()),this.ready=!1,this.len=[],this.gap=[],this.ang=[];for(let l=0;l<e;l++){let c=l/(e-1)*2-1,h=1-Math.abs(c);this.ang.push(-Math.PI/2+c*Math.PI*.4),this.len.push(.36+.4*jc(wt(h*1.35))+.05*Math.sin(l*2.1))}let s=this.geo=new Lt,r=[],a=[];s.setAttribute("position",new Ut(new Float32Array(n*3),3).setUsage(sa));for(let l=0;l<t;l++)for(let c=0;c<e;c++)if(a.push(c/(e-1),l/(t-1)),c<e-1&&l<t-1){let h=l*e+c;r.push(h,h+e,h+1,h+1,h+e,h+e+1)}s.setIndex(r),s.setAttribute("uv",new gt(a,2));let o=new sn({color:Kv,roughness:.62,side:qt});o.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=uv;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW;float wh(float x){return fract(sin(x*91.7)*437.6);}
float wn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=wh(i.x+i.y*57.),b=wh(i.x+1.+i.y*57.),c=wh(i.x+(i.y+1.)*57.),d=wh(i.x+1.+(i.y+1.)*57.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
float sx=vW.x*6.+.35*sin(vW.y*5.+vW.x*21.),sid=floor(sx),sf=abs(fract(sx)-.5)*2.,cut=.46+.30*wh(sid+3.),tip=.80+.20*wh(sid+9.),tt=clamp((vW.y-cut)/(tip-cut),0.,1.);
if(vW.y>tip||sf>1.02-.80*tt*tt-.10*step(.001,tt)+.10*(wn(vec2(vW.y*40.,sid*7.))-.5))discard;
float wf=wn(vec2(vW.x*95.,vW.y*5.));diffuseColor.rgb*=.62+.75*wf;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.23,.34),smoothstep(.45,1.,vW.y)*.50*wn(vec2(vW.x*60.,vW.y*4.+3.)));`)},o.customProgramCacheKey=()=>"wrap",this.mesh=new Qe(s,o),this.mesh.frustumCulled=!1}step(e,t,n,s,r,a){let{w:o,h:l,p:c,q:h}=this,u=[],d=Rt(),f=Rt(),p=Rt(),b=l-1;for(let w=0;w<o;w++){let v=this.ang[w];u.push(t.localToWorld(Rt(Math.cos(v)*.186,Math.sin(v)*.152,.075)))}if(!this.ready||c[0].distanceTo(u[0])>1.5){for(let w=0;w<l;w++)for(let v=0;v<o;v++){let x=w*o+v;c[x].copy(u[v]),c[x].z-=w*this.len[v]/b,h[x].copy(c[x])}this.ready=!0}let g=2,m=Math.min(e,.033)/g,_=t.getWorldPosition(Rt()),S=(w,v,x,M,C)=>{d.copy(c[v]).sub(c[w]);let R=d.length()||1e-5,D=(R-x)/R/(M+C);c[w].addScaledVector(d,D*M),c[v].addScaledVector(d,-D*C)};for(let w=0;w<g;w++){for(let v=1;v<l;v++)for(let x=0;x<o;x++){let M=v*o+x,C=c[M],R=h[M];d.copy(C).sub(R),d.x-=s.x*m*.8,d.y-=s.y*m*.8,d.multiplyScalar(.955),d.x+=s.x*m*.8,d.y+=s.y*m*.8,R.copy(C),C.add(d);let D=.5+.5*Math.sin(r.t*3.1+x*.7+v*.6);C.x+=(r.x*D-s.x*.42)*m*m*v/l*1.5,C.y+=(r.y*D-s.y*.42)*m*m*v/l*1.5,C.z-=8.5*m*m}for(let v=0;v<o;v++)c[v].copy(u[v]);for(let v=0;v<4;v++){for(let x=1;x<l;x++)for(let M=0;M<o;M++){let C=x*o+M;S(C-o,C,this.len[M]/b,x===1?0:1,1),M<o-1&&x<5&&S(C,C+1,.02*(1+x*.16),1,1)}for(let x=o;x<o*l;x++){let M=c[x];for(let C of n){f.copy(C.b).sub(C.a);let R=wt(p.copy(M).sub(C.a).dot(f)/f.lengthSq());p.copy(C.a).addScaledVector(f,R),d.copy(M).sub(p);let D=d.length();D<C.r&&D>1e-4&&M.addScaledVector(d,(C.r-D)/D)}M.z<a+.03&&(M.z=a+.03)}}}let y=this.geo.attributes.position;for(let w=0;w<c.length;w++)y.setXYZ(w,c[w].x,c[w].y,c[w].z);y.needsUpdate=!0,this.geo.computeVertexNormals()}},Xt={rest:[.16,-.12,0,.32,.75,0,0],guard:[.3,.55,.35,1.35,1.25,.25,.06],a0:[1.5,.25,-.1,.9,1.2,-.85,-.05],a1:[-.4,1.25,.1,.12,.35,.8,.16],b0:[-.75,1.15,.2,1.1,.9,.85,.02],b1:[1.25,1,0,.1,.3,-.75,.12],c0:[.3,2.7,0,.9,1.6,-.2,-.22],c1:[.08,.8,0,.08,.45,.15,.5]};Xt.d0=[1.5,.1,-.2,.5,.8,-1.5,.05];Xt.d1=[1.35,.9,0,.1,.35,1.1,.12];Xt.cast=[.35,-.1,0,.5,.8,.55,-.02];Xt.bow0=[1.2,1.35,1.1,2.1,.4,-1.05,0];Xt.bow1=[1.35,1.1,.4,1.5,.4,-1.05,0];Object.assign(Xt,{hidle:[.22,.42,.1,1.72,1.02,-.18,.04],hrun:[.42,-.45,.1,.35,5.13,-.1,0],ha0:[.75,2.35,.1,1.25,1.15,-.95,-.12],ha1:[-.35,.85,.1,.1,.55,.95,.3],hb0:[-.85,1.35,.3,1.55,1.05,1.05,.04],hb1:[1.2,1.2,0,.1,.45,-.85,.18],hc0:[.25,2.95,0,1.15,1.35,-.35,-.28],hc1:[.02,.72,0,.06,.62,.3,.58]});Object.assign(Xt,{otur:[.24,.92,.25,.62,-.25,0,.1],olta:[.16,.8,.1,.72,.62,-.12,.04]});var ki=[{from:"a0",to:"a1",wind:.22,cut:.11,rec:.34,reach:1.75,arc:1.25,dmg:14,push:1.1},{from:"b0",to:"b1",wind:.19,cut:.11,rec:.34,reach:1.75,arc:1.35,dmg:14,push:1.1},{from:"c0",to:"c1",wind:.34,cut:.11,rec:.5,reach:1.95,arc:.8,dmg:30,push:2.4},{from:"d0",to:"d1",wind:.3,cut:.3,rec:.34,reach:2.4,arc:3.2,dmg:34,push:3,spin:!0}],rs=class{constructor(e,t){this.spec=t,this.pos=Rt(),this.vel=Rt(),this.dir=0,this.speed=0,this.phase=Math.random(),this.lean=Rt(),this.t=Math.random()*9,this.state="idle",this.st=0,this.hp=100,this.pose=Xt.rest.slice(),this.pv=new Array(7).fill(0),this.lunge=0,this.sink=0,this.bank=0,this.ld=0,this.flash=0,this.fall=0,this.trail=[],this.root=new At,e.add(this.root),this.scene=e,this.build()}build(){let e=this.spec,t=Gn(e.leather,.85),n=Gn(e.metal,.5,.35),s=Gn(e.trim,.5,.35),r=Gn(e.skirt||2236962,.9);this.mats=[t,n,s,r];let a=this.body=Ft(this.root);a.scale.setScalar(e.scale);let o={},l=Eo[e.model],c=(y,w,v=1)=>{let x=l[y].clone();x.scale.x=v,w.add(x),x.traverse(M=>{if(!M.isMesh)return;let C=M.material.name;o[C]||(o[C]=Ld(C),this.mats.push(o[C])),M.material=o[C]})},h=this.hips=Ft(a,0,0,.95);c("hips",h),this.skirt=[];for(let[y,w,v,x,M]of e.skirt?[[0,.125,.2,0,r],[0,-.125,.26,Math.PI,r]]:[]){let C=Ft(h,y,w,.03);C.rotation.z=x;let R=.6,D=new di(v,R,10,7);D.translate(0,-R/2,0),D.rotateX(Math.PI/2);let N=D.attributes.position;for(let H=0;H<N.count;H++){let Q=-N.getZ(H)/R;N.setX(H,N.getX(H)*(1+Q*.3)),N.setY(H,Q*.05-N.getX(H)**2*1.6+Math.sin(H*7)*.006+Q*.025*Math.sin(N.getX(H)*70)),Q>.55&&N.setZ(H,N.getZ(H)+(Q-.55)*R*(.35+.65*Math.abs(Math.sin(H%11*2.3+x))))}D.computeVertexNormals();let k=Bm(M.clone());k.side=qt,this.mats.push(k);let G=Ft(C);G.add(new Qe(D,k)),this.skirt.push(G)}let u=this.spine=Ft(h,0,0,.09);c("spine",u);let d=this.chest=Ft(u,0,0,.24);c("chest",d);let f=this.neck=Ft(d,0,.01,.25);c("neck",f);let p=this.head=Ft(f,0,.015,.1);c("head",p),this.arm={};for(let y of[1,-1]){let w=Ft(d,y*.205,0,.17),v=Ft(w),x=Ft(v,0,0,-.29),M=Ft(x,0,0,-.27);c("up",v,y),c("el",x,y),c("wr",M,y),this.arm[y]={sh:w,up:v,el:x,wr:M}}l.sol&&c("sol",this.arm[-1].el),l.solu&&c("solu",this.arm[-1].up);let b=this.weapon=Ft(this.arm[1].wr,0,.01,-.045);this.tip=.7,this.base=.3;let g=e.weapon,m=e.wrap?Gn(15331830,.3,.25):Gn(12174287,.4,.4);this.mats.push(m);let _=(y,w,v,x,M)=>{let C=new Ln(w,y,v,7);C.translate(0,x+v/2,0),b.add(new Qe(C,M))},S=(y,w,v)=>{let x=new _s;x.moveTo(-y,0),x.lineTo(-y*.82,w*.86),x.lineTo(0,w),x.lineTo(y*.82,w*.86),x.lineTo(y,0);let M=new js(x,{depth:.004,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:1});M.translate(0,v,-.002),b.add(new Qe(M,m))};if(g==="katana"){let w=N=>.075*N*N,x=new _s;x.moveTo(w(0)-.017,0);for(let N=1;N<=14;N++)x.lineTo(w(N/14)-.017*(1-.25*N/14),1.04*N/14);x.lineTo(w(1.03)+.012,1.04*1.035);for(let N=14;N>=0;N--)x.lineTo(w(N/14)+.017*(1-.15*N/14),1.04*N/14);let M=new js(x,{depth:.003,bevelEnabled:!0,bevelSize:.005,bevelThickness:.006,bevelSegments:1});M.translate(0,.08,-.0015),b.add(new Qe(M,m));let C=new Ln(.05,.05,.014,18);C.translate(0,.066,0),b.add(new Qe(C,s)),_(.019,.018,.27,-.2,Gn(1776939,.8));for(let N=0;N<6;N++)for(let k of[1,-1])kn(b,new Qe(new eo(.009),s),0,-.17+N*.04,k*.017);kn(b,As(.022,s),0,-.205,0);let R=Ft(a,-.21,.1,1),D=new Kr(new Xs(Rt(0,.16,.05),Rt(-.02,-.35,-.1),Rt(-.05,-.86,-.06)),14,.024,8);R.add(new Qe(D,Gn(1315868,.3,.2))),kn(R,As(.03,s),0,.16,.05),this.tip=1.14}if(g==="sword"||g==="great"){let y=g==="great";S(y?.052:.03,y?1.3:e.wrap?1.02:.92,.08),kn(b,new Qe(new Ji(y?.32:.23,.036,.04),s),0,.07,0),_(.019,.017,y?.3:.19,y?-.23:-.12,t),kn(b,As(y?.036:.029,s),0,y?-.25:-.135,0),this.tip=y?1.38:e.wrap?1.1:1}else if(g==="axe"){_(.021,.018,.66,-.12,t);let y=new _s;y.moveTo(0,-.05),y.quadraticCurveTo(.09,-.06,.17,-.13),y.quadraticCurveTo(.215,0,.17,.13),y.quadraticCurveTo(.09,.06,0,.05);let w=new js(y,{depth:.012,bevelEnabled:!0,bevelSize:.008,bevelThickness:.01,bevelSegments:1});w.rotateY(-Math.PI/2),w.translate(.006,.46,.01),b.add(new Qe(w,m)),this.tip=.6}else if(g==="mace"){_(.02,.018,.52,-.1,t),kn(b,As(.062,n,1,1.15,1,8),0,.46,0);for(let y=0;y<6;y++)kn(b,new Qe(new Ji(.022,.13,.07),n),Math.cos(y*1.047)*.06,.46,Math.sin(y*1.047)*.06,0,-y*1.047+Math.PI/2,0);this.tip=.54}else if(g==="club"){_(.024,.075,.92,-.14,t);for(let y=0;y<10;y++){let w=new Qe(new ys(.018,.09,5),n),v=y*2.4;w.position.set(Math.cos(v)*.08,.5+y*.026,Math.sin(v)*.08),w.quaternion.setFromUnitVectors(Rt(0,1,0),Rt(Math.cos(v),0,Math.sin(v))),b.add(w)}this.tip=.85}if(g==="asa"){_(.018,.015,1.75,-.55,t);let y=Gn(11537704,.55,0,{emissive:3801608}),w=1.27;kn(b,As(.075,y,1,1.1,1,10),0,w,0);for(let v=0;v<9;v++){let x=v*2.4,M=.05+v*.006;kn(b,As(.062,y,1,.55,1,8),Math.cos(x)*M,w-.01*v*.5,Math.sin(x)*M).rotation.set(Math.sin(x)*.8,0,-Math.cos(x)*.8)}for(let v=0;v<16;v++){let x=new Qe(new ys(.01,.085,5),t),M=v*2.4;x.position.set(Math.cos(M)*.03,.1+v*.068,Math.sin(M)*.03),x.quaternion.setFromUnitVectors(Rt(0,1,0),Rt(Math.cos(M),.5,Math.sin(M)).normalize()),b.add(x)}this.tip=1.35}if(g==="bow"){let y=Ft(this.arm[-1].wr,0,.03,-.05),w=[];for(let x=0;x<=12;x++){let M=x/6-1;w.push(Rt(0,.19*(1-M*M)-.06*Math.abs(M)**6,M*.62))}y.add(new Qe(new Kr(new qr(w),18,.017,6),t));let v=new Ln(.003,.003,1.2,4);v.rotateX(Math.PI/2),kn(y,new Qe(v,Gn(12102540,.9)),0,-.05,0),y.rotation.x=-Math.PI/2+.1,this.bow=y}if(e.shield){let y=Ft(this.arm[-1].wr,-.05,.05,.02),w=new Ln(.31,.31,.035,20);w.rotateZ(Math.PI/2),kn(y,new Qe(w,Gn(5913122,.9)),0,0,0);let v=new to(.31,.024,6,22);v.rotateY(Math.PI/2),kn(y,new Qe(v,n)),kn(y,As(.075,n,.7,1,1),-.03,0,0);for(let x=0;x<8;x++)kn(y,As(.014,n),-.022,Math.cos(x*.785)*.23,Math.sin(x*.785)*.23);this.shield=y}this.leg={};for(let y of[1,-1]){let w=Ft(a,y*.095,0,.93),v=Ft(w,0,0,-.44),x=Ft(v,0,0,-.42);c("h",w,y),c("k",v,y),c("f",x,y),this.leg[y]={h:w,k:v,f:x}}e.wrap&&(this.wrap=new Pd,this.scene.add(this.wrap.mesh),this.mats.push(this.wrap.mesh.material)),e.cape&&(this.cape=new Cd(9,9,.42,e.boss?1.1:.92,e.red,1.7),this.scene.add(this.cape.mesh),this.mats.push(this.cape.mesh.material));for(let y of this.mats)y.userData.e=y.emissive,y.userData.base=y.color.clone()}go(e,t={}){this.state=e,this.st=0,Object.assign(this,t)}busy(){return["swing","dodge","hurt","dead","stun","cast","shoot","frozen"].includes(this.state)}swing(e){this.state!=="dead"&&this.go("swing",{sw:e,hit:new Set,queued:!1})}update(e,t){this.t+=e,this.st+=e;let n=this.spec,s=n.scale,r=Math.hypot(this.vel.x,this.vel.y);this.speed=Gt(this.speed,r,14,e);let a=Math.sin(this.dir)*-1,o=Math.cos(this.dir),l=this.vel.x*a+this.vel.y*o,c=this.vel.x*o-this.vel.y*a,h=wt((this.speed-n.walk*1.05)/(n.run-n.walk*1.05)),u=n.stance?1:0,d=yt(1.32,u?3.3:2.35,h)*s,f=yt(.62,u?.28:.4,h),p=wt(this.speed/.5);this.phase=(this.phase+r*e/d)%1;let b=this.footDown;this.footDown=this.phase%1<.5?1:-1,b&&b!==this.footDown&&p>.5&&this.state!=="dodge"&&this.onStep?.(h);let g=Math.PI*2,m=Math.cos(this.phase*g*2+.6)*yt(.018,.042,h)*p,_=Vn(this.ld,this.dir)/Math.max(e,.001);this.ld=this.dir,this.bank=Gt(this.bank,wt(_*-.028*h,-.24,.24),7,e);let S=this.state==="swing"?ki[this.sw]:null,y=this.slow||1,w=S&&this.st>S.wind*y*.8;this.lunge=Gt(this.lunge,S?w?.34:-.1:0,w?18:8,e),this.sink=Gt(this.sink,S?w?.15:.03:0,w?18:7,e);let v=this.sitK=Gt(this.sitK||0,this.state==="sit"?1:0,6,e),x=Math.sin(this.t*1.7)*.006,M=this.state==="dodge"?.3*Math.sin(wt(this.st/.46)*Math.PI):this.state==="guard"?.07:u?this.sink+h*.06+(1-p)*.035:this.state==="swing"?.06:h*.035,C=yt(.93-M-(n.hunch||0)*.14-.012*p+m,.235,v),R=Math.sin(this.phase*g)*yt(.03,.02,h)*p;this.hips.position.set(R,0,C+.02+x*.4),this.hips.rotation.set(0,Math.cos(this.phase*g)*-.05*p,Math.sin(this.phase*g+.5)*-.12*p);let D=O=>u&&Xt["h"+O]?"h"+O:O,N=u?Xt.hidle.map((O,$)=>yt(O,Xt.hrun[$],wt(h*1.6))):Xt.rest,k=u?11:9,G=N;if(this.state==="guard"&&(N=Xt.guard,k=22),this.state==="swing"){let O=ki[this.sw],$=this.slow||1,ge=O.wind*$,te=O.cut*$;if(this.st<ge)N=Xt[D(O.from)],k=(u?17:20)/$;else if(this.st<ge+te+.05){let oe=wt((this.st-ge)/te),Ie=u?1-(1-oe)**2.4:oe*oe*(3-2*oe);N=Xt[D(O.from)].map((K,de)=>yt(K,Xt[D(O.to)][de],Ie)),k=90}else N=Xt[D(O.to)],k=10,this.st>ge+te+O.rec*(u?.7:.55)*$&&(N=G)}this.state==="sit"&&(N=this.fishing?Xt.olta:Xt.otur,k=7),this.state==="cast"&&(N=Xt.cast,k=20),this.state==="shoot"&&(N=this.st<this.spec.slow*.55?Xt.bow0:Xt.bow1,k=12);for(let O=0;O<7;O++){if(!u||k>40){let te=this.pose[O];this.pose[O]=Gt(te,N[O],k,e),this.pv[O]=wt((this.pose[O]-te)/Math.max(e,.004),-9,9)*.35;continue}let $=Math.max(1,Math.ceil(e/.008)),ge=e/$;for(let te=0;te<$;te++)this.pv[O]+=((N[O]-this.pose[O])*k*k-this.pv[O]*1.55*k)*ge,this.pose[O]+=this.pv[O]*ge}let H=this.pose,Q=Math.sin(this.phase*g)*yt(.32,.75,h)*p*(this.state==="swing"||this.state==="guard"?.15:1);this.lean.x=Gt(this.lean.x,u?wt(l*.04+h*.24,-.2,.46):wt(l*.045+h*.1,-.2,.34),6,e),this.lean.y=Gt(this.lean.y,wt(c*.03,-.2,.2),6,e);let q=this.state==="hurt"?Math.sin(wt(this.st/.35)*Math.PI):0,he=this.state==="stun"?1:0;this.spine.rotation.set(-this.lean.x*.55-H[6]-(n.hunch||0)*.6+q*.4-he*(.25+Math.sin(this.t*3)*.06),this.lean.y+this.bank,0),this.chest.rotation.set(-this.lean.x*.45-(n.hunch||0)*.5+x,0,H[5]+Math.sin(this.phase*g+.5)*.2*p),this.neck.rotation.set(this.lean.x*.7+H[6]*.7+(n.hunch||0)*1+he*-.3,0,-H[5]*.75-Math.sin(this.phase*g+.5)*.12*p+(p<.2?Math.sin(this.t*.37)*.22:0));let Y=this.arm[1],ee=this.arm[-1];if(Y.sh.rotation.set(H[1]-Q*.55,-H[0],H[2],"ZXY"),Y.up.rotation.set(0,0,0),u){let O=wt(h*1.6)*(this.state==="idle"?1:0);Y.sh.rotation.x+=Q*.2,H[3]=H[3],this.bob_=O*Math.sin(this.phase*g+.9)}Y.el.rotation.set(H[3]+(this.bob_||0)*.22,0,0),Y.wr.rotation.set(0,0,0),this.weapon.rotation.set(-Math.PI/2+H[4]+(this.bob_||0)*.12,0,0);let ye=this.state==="guard"?1:0,Le=this.state==="cast"?1:0,Ye=this.state==="shoot"?1:0,P=this.shield&&this.angry&&!this.busy()?1:0;if(ee.sh.rotation.set(Gt(ee.sh.rotation.x,Le?this.st<.16?.3:1.75:Ye?1.5:P?.85:Q+(ye?.9:this.state==="swing"?.35:-.02),Le?26:14,e),.17+h*.1+(this.state==="swing"?.4:0),ye?-.5:0,"ZXY"),ee.el.rotation.set(Gt(ee.el.rotation.x,Le?.15:Ye?.05:P?1.35:yt(.28,1.2,h)*(p||.7)+ye*.7+.1,14,e),0,0),u&&!Le){let O=S?1:0,$=wt(h*1.6);ee.sh.rotation.x=Gt(this.lsx??0,ye?1.25:O?w?-.55:.75:yt(.38,.3,$)-Q*.85,11,e),this.lsx=ee.sh.rotation.x,ee.el.rotation.x=Gt(this.lex??0,ye?1.75:O?w?.75:1.5:yt(1.18,1.45,$),11,e),this.lex=ee.el.rotation.x,ee.sh.rotation.y=Gt(this.lsy??0,O?.75:yt(.36,.3,$),10,e),this.lsy=ee.sh.rotation.y}v>.01&&(ee.sh.rotation.x=yt(ee.sh.rotation.x,.95,v),ee.sh.rotation.y=yt(ee.sh.rotation.y,.26,v),ee.el.rotation.x=yt(ee.el.rotation.x,.62,v));let z=Math.max(r,.001),Z=c/z,ue=l/z;for(let O of[1,-1]){let $=(this.phase+(O>0?0:.5))%1,ge=f*d/s/2,te,oe=0,Ie=0;if($<f){let A=$/f;te=yt(ge,-ge,A),Ie=A<.15?(.15-A)*2.2:A>.7?-(A-.7)*1.9:0,oe=A>.7?(A-.7)*.16:0}else{let A=($-f)/(1-f),T=jc(A);te=yt(-ge,ge,T),oe=Math.sin(A*Math.PI)*yt(.1,u?.3:.26,h)+(1-A)*.045,Ie=yt(-.6,.33,T)}let K=u?.17+Math.abs(this.lunge)*.35:this.state==="guard"||this.state==="swing"?.2:.045,de=O*yt(.11,.16,K*4>.5?1:0),le=u?O>0?-K+this.lunge*.1:K+this.lunge*.45:O>0?-K:K,xe=yt(yt(de,O*.085+Z*te,p),O*.17,v),J=yt(yt(le,ue*te+h*(u?-.06:.03),p),.45+(O>0?.05:0),v),Oe=.085+oe*p*(1-v),Ue=this.leg[O],nt=O*.095+R,se=C-.01;Ue.h.position.set(nt,0,se);let Ce=xe-nt,I=J,bt=Oe-se,Je=.44,ct=.42,_e=wt(Math.hypot(Ce,I,bt),.2,Je+ct-.002),Nt=Math.PI-Math.acos(wt((Je*Je+ct*ct-_e*_e)/(2*Je*ct),-1,1)),Ke=Math.acos(wt((Je*Je+_e*_e-ct*ct)/(2*Je*_e),-1,1)),je=Math.atan2(I,-bt)+Ke;Ue.h.rotation.set(je,0,0),Ue.h.rotation.y=-Math.asin(wt(Ce/_e,-1,1)),Ue.k.rotation.x=-Nt,Ue.f.rotation.x=Nt-je+Ie*p,this["th"+O]=je}if(this.skirt.length){let O=Math.max(this.th1,this["th-1"],0),$=Math.min(this.th1,this["th-1"],0),ge=Math.sin(this.t*5)*.03*(1+h*2);this.skirt[0].rotation.x=Gt(this.skirt[0].rotation.x,O*.85+ge,14,e),this.skirt[1].rotation.x=Gt(this.skirt[1].rotation.x,-$*.9+this.lean.x*1.6+ge,10,e)}if(this.state==="dead"?this.fall=Gt(this.fall,1,6,e):this.fall=0,this.root.position.copy(this.pos),this.bt=Gt(this.bt||0,this.batik||0,4,e),this.batik=0,this.root.position.z-=this.bt,this.root.rotation.set(0,0,this.dir+(this.state==="swing"&&ki[this.sw].spin?jc(wt((this.st-.26)/.36))*Math.PI*2:0)),this.fall)this.body.rotation.x=this.fall*1.5,this.body.position.set(0,-this.fall*.1,this.fall*.14);else if(this.state==="dodge"){let O=wt(this.st/.46);this.body.rotation.x=-Math.sin(O*Math.PI)*.55,this.body.position.set(0,0,0)}else this.body.rotation.x=Gt(this.body.rotation.x,0,18,e),this.body.position.set(0,0,0);this.flash=Math.max(0,this.flash-e*6);for(let O of this.mats)O.emissive?.setRGB(this.flash*.045+(this.burn>0?.1:0),this.flash*.012+(this.ice>0?.1:0)+(this.burn>0?.03:0),this.flash*.01+(this.ice>0?.2:0));if(this.root.updateMatrixWorld(!0),this.wrap){let O=te=>te.getWorldPosition(Rt()),$=this.leg,ge=n.scale;this.wrap.step(e,this.hips,[1,-1].flatMap(te=>{let oe=O($[te].h),Ie=O($[te].k),K=O($[te].f);return[{a:oe,b:Ie,r:.112*ge},{a:Ie,b:K,r:.088*ge}]}).concat({a:O(this.hips).add(Rt(0,0,.02)),b:O(this.hips).add(Rt(0,0,-.06)),r:.15*ge}),this.vel,{x:t.wind.x,y:t.wind.y,t:this.t},this.pos.z)}if(this.cape){let O=[];for(let oe=0;oe<9;oe++){let Ie=oe/8*2-1;O.push(this.chest.localToWorld(Rt(-Ie*.2,-.085-(1-Ie*Ie)*.075,.235-Math.abs(Ie)*.035)))}let $=this.chest.getWorldPosition(Rt()),ge=this.hips.getWorldPosition(Rt()),te=this.pos;this.cape.step(e,O,[{a:ge,b:$,z0:ge.z,z1:Math.max($.z+.2,ge.z+.1),r:.185},{a:te,b:ge,z0:te.z,z1:Math.max(ge.z,te.z+.1),r:.19}],{x:t.wind.x,y:t.wind.y,t:this.t},te.z)}}dispose(){this.scene.remove(this.root),this.wrap&&(this.scene.remove(this.wrap.mesh),this.wrap.geo.dispose()),this.cape&&(this.scene.remove(this.cape.mesh),this.cape.geo.dispose())}blade(){return[this.weapon.localToWorld(Rt(0,this.base,0)),this.weapon.localToWorld(Rt(0,this.tip,0))]}},Yc=class extends rs{build(){this.mats=[];let e=this.body=Ft(this.root),t=Eo.kurt,n={};e.scale.setScalar(this.spec.size||1.1);let s=(r,a,o=1)=>{let l=t[r].clone();l.scale.x=o,a.add(l),l.traverse(c=>{if(!c.isMesh)return;let h=c.material.name;n[h]||(n[h]=Gn(16777215,.85,0,{vertexColors:!0}),this.mats.push(n[h])),c.material=n[h]})};this.g=Ft(e,0,0,.62),s("gov",this.g),this.hd=Ft(this.g,0,.47,.16),s("bas",this.hd),this.kt=Ft(this.g,0,-.5,.06),s("kuy",this.kt),this.legs=[];for(let r of[1,0])for(let a of[1,-1]){let o=Ft(e,a*(r?.105:.11),r?.3:-.36,r?.56:.58),l=Ft(o,0,0,r?-.27:-.29);s(r?"ou":"au",o,a),s(r?"oa":"aa",l,a),this.legs.push({u:o,l,f:r,s:a,y0:r?.3:-.36,z0:r?.56:.58,A:r?.27:.29,B:.26})}this.hips=this.g,this.chest=this.g,this.skirt=[];for(let r of this.mats)r.userData.base=r.color.clone()}update(e){this.t+=e,this.st+=e;let t=Math.hypot(this.vel.x,this.vel.y),n=Math.PI*2;this.speed=Gt(this.speed,t,10,e);let s=wt((this.speed-1.6)/2.2),r=wt(this.speed/.4),a=yt(.95,1.9,s);this.phase=(this.phase+t*e/a)%1;let o=this.state==="swing"?ki[this.sw]:null,l=this.slow||1,c=0,h=0,u=0,d=0;if(o){let b=o.wind*l,g=wt(this.st/b),m=wt((this.st-b)/(o.cut*l+.16));c=g*.13*(1-m),h=Math.sin(m*Math.PI)*.22,u=(1-m)*-.12*g+Math.sin(m*Math.PI)*.34,d=-.35*g*(1-m)+Math.sin(m*Math.PI)*.5}this.state==="hurt"&&(u=-.2*Math.sin(wt(this.st/.3)*Math.PI),d=-.4),this.state==="stun"&&(c=.12,d=-.5+Math.sin(this.t*4)*.08),this.angryK=Gt(this.angryK||0,this.angry?1:0,4,e);let f=Math.sin(this.phase*n*(s>.5?1:2))*yt(.012,.05,s)*r,p=.62-c-.05*this.angryK+f+h+Math.sin(this.t*2)*.004;this.pk=Gt(this.pk||0,u+Math.cos(this.phase*n)*.11*s*r,16,e),this.g.position.z=p,this.g.rotation.set(this.pk,0,Math.sin(this.phase*n)*.05*r),this.nk=Gt(this.nk||0,d-.24*this.angryK-.12*r+(r<.2&&!this.angry?Math.sin(this.t*.5)*.16-.1:0),14,e),this.hd.rotation.set(this.nk-this.pk*.6,0,r<.2?Math.sin(this.t*.33)*.35*(1-this.angryK):0),this.kt.rotation.set(-.35*this.angryK-.5*s+Math.sin(this.t*2.2)*.05,0,Math.sin(this.t*1.7)*.16);for(let b of this.legs){let g=s>.5?(b.f?0:.5)+(b.s>0?0:.12):(b.f?0:.5)+(b.s>0?0:.5),m=(this.phase+g)%1,_=yt(.6,.38,s),S=_*a/2.2,y=0,w=0;if(m<_)y=yt(S,-S,m/_);else{let H=jc((m-_)/(1-_));y=yt(-S,S,H),w=Math.sin(H*Math.PI)*yt(.08,.17,s)}let v=b.z0+(p-.62)+Math.sin(this.pk)*b.y0,x=y*r+(h?(b.f?.22:-.22)*h*4:0),M=.05+w*r+h*.9,C=v-M,R=wt(Math.hypot(x,C),.12,b.A+b.B-.004),D=Math.PI-Math.acos(wt((b.A**2+b.B**2-R*R)/(2*b.A*b.B),-1,1)),N=Math.acos(wt((b.A**2+R*R-b.B**2)/(2*b.A*R),-1,1)),k=b.f?-1:1,G=Math.atan2(x,C)+N*k;b.u.position.z=v,b.u.rotation.x=G,b.l.rotation.x=-D*k}this.fall=this.state==="dead"?Gt(this.fall,1,7,e):0,this.root.position.copy(this.pos),this.root.rotation.set(0,0,this.dir),this.body.rotation.y=this.fall*1.5,this.body.position.z=this.fall*.14,this.fall&&(this.body.position.x=-this.fall*.45,this.hd.rotation.x=-.3*this.fall),this.flash=Math.max(0,this.flash-e*6);for(let b of this.mats)b.emissive.setRGB(this.flash*.05,this.flash*.015,this.flash*.012);this.root.updateMatrixWorld(!0)}blade(){return[this.pos.clone(),this.pos.clone()]}};var xi=(i=0,e=0,t=0)=>new F(i,e,t),ti=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Se=(i,e)=>i+Math.random()*(e-i),cn=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),rr=nr,Qc=48*Math.PI/180,$c=90,Hm=146,rn=xi(0,Math.sin(Qc),Math.cos(Qc)),ha=xi(0,Math.cos(Qc),-Math.sin(Qc)),Wn=Mt?8:12,Zc=Mt?8:12,ar=Mt?4:6,Gm=10.4,as=i=>Number(i).toFixed(5),eh=class{constructor(e,t){this.opt=t;let n=this.r=new Hc({canvas:e,antialias:!1,powerPreference:"high-performance"});n.autoClear=!1,n.toneMapping=$n,this.scene=new Ws,this.bg=new Ws,this.cam=new ns(-1,1,1,-1,1,200),this.cam.quaternion.setFromRotationMatrix(new it().makeBasis(xi(1,0,0),rn,ha.clone().negate())),this.focus=new be,this.auto=Mt?ti((+localStorage.getItem("yk-oto")||.9)+.04,.4,.9):1,this.t=0,this.shake=0,this.tiles=[],this.zones={},this.flash=0,this.hurt=0;let s={type:Hn},r=Mt;this.touch=r,this.rtB=new ln(4,4,{...s,depthBuffer:!1,minFilter:Et,magFilter:Et}),this.rt=new ln(4,4,{...s,samples:r?0:4}),this.bl=[0,1,2,3,4,5].map(()=>new ln(4,4,{...s,depthBuffer:!1}));let a=o=>Array.from({length:o},()=>new st(0,0,-99,0));this.U={t:{value:0},focus:{value:this.focus},view:{value:new be},actor:{value:a(Zc)},dl:{value:a(ar)},dc:{value:Array.from({length:ar},()=>xi())},flash:{value:0},fog:{value:1},cave:{value:0},night:{value:0},tur:{value:1},gk:{value:1},hren:{value:new F(.62,.72,.8)},hl:{value:new st(0,0,-99,0)},rain:{value:1},lamps:{value:a(Wn)},lampc:{value:a(Wn)}},this.lights=[],this.setupLights(),this.setupBg(),this.setupRain(),this.setupParts(),this.setupPost(),addEventListener("resize",()=>this.resize()),this.resize()}resize(){let e=this.opt,t=innerWidth,n=innerHeight;this.viewH=this.touch?t<n?Math.min(15,Math.max(Gm,6.6*n/t)):8.2:Math.min(Gm,24*n/t),this.viewW=this.viewH*t/n,this.baseH=this.viewH;let s=this.touch?Math.min(n*devicePixelRatio,this.viewH*Hm*.54,Math.sqrt(85e4*n/t)):Math.min(n*devicePixelRatio,this.viewH*Hm*1.02),r={dusuk:.62,orta:.8,yuksek:1,oto:this.auto}[e.kalite]??1,a=e.piksel?.55:1,o=Math.max(200,Math.round(s*r*a)),l=Math.round(o*t/n);this.r.setPixelRatio(1),this.r.setSize(l,o,!1),this.r.domElement.style.imageRendering=e.piksel?"pixelated":"auto",this.rtB.setSize(l,o),this.rt.setSize(l,o),this.bl.forEach((c,h)=>c.setSize(Math.max(2,l>>(h>>1)+1),Math.max(2,o>>(h>>1)+1))),Object.assign(this.cam,{left:-this.viewW/2,right:this.viewW/2,top:this.viewH/2,bottom:-this.viewH/2}),this.cam.updateProjectionMatrix(),this.U.view.value.set(this.viewW,this.viewH),this.W=l,this.H=o,this.setZoom(this.z||1)}async loadZone(e,t){for(let c of this.tiles)this.drop(c);this.tiles=[];let n=this.dir=ca(e),s=this.map=this.zones[n]||=await fetch(gi(`${n}/map.json`)).then(c=>c.json());this.zone=e;let r=e==="magara";this.U.cave.value=r?1:0,this.backdrop(n,s);let a=s.sw/s.tx,o=s.sh/s.ty,l=new Set(s.warm);for(let c=0;c<s.tx*s.ty;c++){let h=c%s.tx,u=c/s.tx|0;this.tiles.push({k:c,x:-s.sw/2+h*a,y:s.sh/2-(u+1)*o,w:a,h:o,warm:l.has(c),st:0})}this.gun(),this.preload=()=>{let c=this.tiles.filter(h=>h.st===1).length;return t?.(c),c===0}}gun(){let e=this.zone==="magara",t=this.zone==="tokyo",n=t||!e&&this.opt.gece,s=(r,a,o)=>{r.intensity=a,r.color.set(o)};this.U.night.value=n?1:0,this.U.gk.value=e?1:((t?Td:mi[this.opt.mevsim]||{}).isik||[1,1])[n?1:0],s(this.hemi,e?1:t?2.5:n?1.35:1.75,e?6260397:t?13225456:n?7312856:10469334),s(this.sun,e?.35:t?2.8:n?1.6:4.2,e?9419007:t?16769750:n?10337535:16774886),s(this.rim,e?.5:t?1.6:n?.8:.9,t?16743104:n?8365311:11125982),this.bd&&this.map&&(this.bd.material.uniforms.k.value=this.map.coolS*.55*(n?.3:1))}setZoom(e){this.z=e,this.viewH=this.baseH*e,this.viewW=this.viewH*innerWidth/innerHeight,Object.assign(this.cam,{left:-this.viewW/2,right:this.viewW/2,top:this.viewH/2,bottom:-this.viewH/2}),this.cam.updateProjectionMatrix(),this.U.view.value.set(this.viewW,this.viewH)}async ready(){this.stream(),await Promise.all(this.tiles.filter(e=>e.p).map(e=>e.p))}stream(){let{x:e,y:t}=this.focus,n=this.viewW/2,s=this.viewH/2;for(let r of this.tiles){let a=Math.max(r.x-(e+n),e-n-(r.x+r.w),0),o=Math.max(r.y-(t+s),t-s-(r.y+r.h),0),l=Math.max(a,o);l<(this.touch?4.5:9)&&!r.st?this.load(r):l>(this.touch?7:20)&&r.st===2&&this.drop(r),r.mesh&&(r.mesh.visible=l<=.2)}}load(e){e.st=1;let t=this.dir,n=this.map,s=this.ld||=new ts,r=(a,o)=>(this.touch?this.bit(gi(`${t}/${a}`)):s.loadAsync(gi(`${t}/${a}`))).then(l=>(l.colorSpace=Qn,l.generateMipmaps=!1,l.minFilter=l.magFilter=o?Et:Wt,l));e.p=Promise.all([r(`c${e.k}.webp`),r(`n${e.k}.webp`),r(`a${e.k}.webp`),r(`d${e.k}.png`,!0),e.warm?r(`w${e.k}.webp`):null]).then(async a=>{if(this.touch)for(let p of a)p&&this.dir===t&&(this.r.initTexture(p),p.image.close?.(),await new Promise(b=>setTimeout(b,12)));if(e.p=null,this.dir!==t||e.st!==1){a.forEach(p=>p?.dispose());return}e.tex=a;let o=e.y+e.h/2,l=n.lamps.map(p=>[Math.max(e.x-p.x,p.x-e.x-e.w,0)+Math.max(e.y-(p.y*rn.y+p.z*rn.z),p.y*rn.y+p.z*rn.z-e.y-e.h,0),p]).sort((p,b)=>p[0]-b[0]).slice(0,Wn).map(p=>p[1]),c=Array.from({length:Wn},(p,b)=>l[b]?new st(l[b].x,l[b].y,l[b].z,l[b].power):new st(0,0,-99,0)),h=Array.from({length:Wn},(p,b)=>l[b]?new st(...l[b].col,{fire:1,torch:.8,window:.15,kristal:.1}[l[b].kind]??.4):new st),u=this.tileMat.clone();u.uniforms={...this.U,cool:{value:a[0]},nor:{value:a[1]},alb:{value:a[2]},dep:{value:a[3]},warm:{value:a[4]||this.black},lamp:{value:c},lampc2:{value:h},org:{value:new st(e.x,e.y,e.w,e.h)},apr:{value:new be(n.ap/(n.tw+2*n.ap),n.ap/(n.th+2*n.ap))},sc:{value:new st(n.coolS,n.warmS,n.d0,n.d1)},waterz:{value:n.water}};let d=new di(e.w,e.h),f=e.mesh=new Qe(d,u);f.position.set(e.x+e.w/2,0,0).addScaledVector(rn,o),f.quaternion.copy(this.cam.quaternion),f.frustumCulled=!1,f.visible=!1,this.bg.add(f),e.st=2,this.touch||a.forEach(p=>p&&this.r.initTexture(p))}).catch(a=>{e.p=null,!(this.dir!==t||e.st!==1)&&(console.warn("parca",e.k,a),e.st=3,setTimeout(()=>{e.st===3&&(e.st=0)},1500))})}backdrop(e,t){this.bd||=(()=>{let n=new Qe(new di(1,1),new $t({glslVersion:rr,depthTest:!1,depthWrite:!1,uniforms:{s:{value:null},k:{value:1}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D s;uniform float k;void main(){o=vec4(pow(texture(s,u).rgb,vec3(2.2))*k,30.);}"}));return n.frustumCulled=!1,n.renderOrder=-1,this.bg.add(n),n})(),this.bd.scale.set(t.sw,t.sh,1),this.bd.quaternion.copy(this.cam.quaternion),this.bd.visible=!1,new ts().load(gi(`${e}/mini.webp`),n=>{if(this.dir!==e)return n.dispose();n.colorSpace=Qn,n.generateMipmaps=!1,n.minFilter=Wt;let s=this.bd.material.uniforms;s.s.value?.dispose(),s.s.value=n,this.bd.visible=!0,this.gun()})}async bit(e){let t=()=>fetch(e),n=await t().catch(()=>new Promise(r=>setTimeout(r,400)).then(t));if(!n.ok)throw Error(e);let s=await n.blob();try{let r=new Jt(await createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}));return r.flipY=!1,r.needsUpdate=!0,r}catch{return(this.ld||=new ts).loadAsync(e)}}drop(e){e.mesh&&(this.bg.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose()),e.tex?.forEach(t=>t?.dispose()),e.mesh=e.tex=null,e.st=0}setupBg(){this.black=new gs(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0;let e=this.C=`precision highp float;uniform float t,rain;const vec3 UP=vec3(0.,${as(rn.y)},${as(rn.z)}),FW=vec3(0.,${as(ha.y)},${as(ha.z)});
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,v=0.;for(int i=0;i<${Mt?3:4};i++){v+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v/${Mt?".875":".94"};}
float flick(vec3 l,float a){return 1.+a*(sin(t*7.3+l.x*5.)*.1+sin(t*13.1+l.y*9.)*.08+sin(t*2.9+l.x)*.1);}`;this.tileMat=new $t({glslVersion:rr,depthTest:!1,depthWrite:!1,uniforms:{},vertexShader:e+`out vec2 s;flat out vec4 fk[${Wn/4}];uniform vec4 lamp[${Wn}],lampc2[${Wn}];void main(){for(int i=0;i<${Wn};i++)fk[i/4][i%4]=flick(lamp[i].xyz,lampc2[i].w);vec4 w=modelMatrix*vec4(position,1.);s=vec2(w.x,dot(w.xyz,UP));gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:e+`in vec2 s;flat in vec4 fk[${Wn/4}];out vec4 o;uniform sampler2D cool,nor,alb,dep,warm;uniform vec4 lamp[${Wn}],lampc2[${Wn}],actor[${Zc}],dl[${ar}];uniform vec3 dc[${ar}];uniform vec4 org,sc;uniform vec2 apr;uniform float waterz,flash,fog,cave,night,gk;uniform vec4 hl;
vec2 uv(vec2 q){return apr+clamp((q-org.xy)/org.zw,-apr*.9,1.+apr*.9)*(1.-2.*apr);}
vec3 dec(vec3 c,float k){return pow(c,vec3(2.2))*k;}
float dist(vec2 q){vec2 r=floor(texture(dep,uv(q)).rg*255.+.5);return sc.z+(r.x*16.+r.y/17.)/4095.*(sc.w-sc.z);}
float rings(vec2 p,float k0){float a=0.;for(int k=0;k<2;k++){vec2 q=p*k0+float(k)*17.3,c=floor(q);float r=h21(c+float(k)*3.1),tt=t*1.05+r*7.,n=floor(tt),f=fract(tt);if(h21(c+n*.7)>.55)continue;vec2 m=.5+.3*(vec2(h21(c+n),h21(c+n+9.))-.5);a+=smoothstep(.05,0.,abs(length(fract(q)-m)-f*.42))*(1.-f)*(1.-f);}return a*rain;}
void main(){float d=dist(s);vec3 p=vec3(s.x,0.,0.)+UP*s.y+FW*(d-${as($c)});float wt=smoothstep(.05,.02,abs(p.z-waterz));
 vec2 sw=vec2(0.),q=vec2(0.);if(wt>.5){vec2 w=mat2(.79,.61,-.61,.79)*p.xy;q=vec2(fbm(w*vec2(1.2,3.)+vec2(t*.25,t*.12)),fbm(w*vec2(1.4,3.4)-vec2(t*.2,-3.)))-.5;sw=q*.09;}
 else if(cave<.5){float g=clamp((p.z-1.1)*.4,0.,1.);if(g>0.){vec3 a0=texture(alb,uv(s)).rgb;float leaf=step(a0.b*1.08,max(a0.g,a0.r))*step(.0,1.);sw=vec2(sin(t*1.1+p.x*.5+p.y*.35)+.5*sin(t*2.7+p.x*1.7),.4*sin(t*1.7+p.x))*.0127*g*g*leaf;}}
 vec2 u=uv(s+sw);vec3 al=pow(texture(alb,u).rgb,vec3(2.2)),n=normalize(texture(nor,u).xyz*2.-1.),c=dec(texture(cool,u).rgb,sc.x),w=dec(texture(warm,u).rgb,sc.y);
 vec3 L=normalize(vec3(-.62,.42,.95));float sh=1.,ao=1.;for(int i=0;i<${Zc};i++){vec4 a=actor[i];if(a.w<=0.)continue;vec3 r=p-a.xyz;if(dot(r.xy,r.xy)>9.*a.w*a.w+3.)continue;float H=1.62*a.w,ta=clamp((-r.x*L.x-r.y*L.y)/(L.x*L.x+L.y*L.y),0.,3.);vec3 m=r+L*ta;float z=clamp(m.z,.15,H),dd=length(vec3(m.xy,(m.z-z)*.8));if(r.z<H*.75)sh*=1.-.66*smoothstep(.36*a.w,.14*a.w,dd)*smoothstep(-.1,.06,ta);ao*=1.-.55*smoothstep(.6*a.w,.05,length(vec3(r.xy,r.z*1.4)));}
 c*=mix(1.,sh,cave>.5?.3:.95)*ao;c*=gk*mix(vec3(1.),vec3(.21,.31,.53),night);w*=1.+night*1.8;w=w/(1.+max(w.r,max(w.g,w.b))*.35)*ao;float fw=0.,fs=0.;vec3 gl=vec3(0.);
 for(int i=0;i<${Wn};i++){if(lamp[i].w<=0.)break;vec3 r=lamp[i].xyz-p;float a=lamp[i].w/(.4+dot(r,r));a*=a;float f=fk[i/4][i%4];fs+=a*f;fw+=a;vec2 g=vec2(s.x-lamp[i].x,s.y-dot(lamp[i].xyz,UP));float gd=dot(g,g);gl+=lampc2[i].rgb*min(lamp[i].w,85.)*f*(.00016/(gd+.03)+.0006*${Mt?"1./(1.+gd*.6+gd*gd*.25)":"exp(-gd*.6)"});}
 c+=w*(fs/max(fw,1e-6));{vec3 r=hl.xyz-p;c+=al*vec3(1.,.70,.40)*hl.w*max(dot(n,normalize(r)),.12)/(dot(r,r)*.32+1.);}
 c+=al*vec3(.75,.85,1.)*flash*1.6*(.35+.65*max(n.z,0.));
 for(int i=0;i<${ar};i++){if(dl[i].w<=0.)continue;vec3 r=dl[i].xyz-p;c+=al*dc[i]*dl[i].w*max(dot(n,normalize(r)),.15)/(dot(r,r)+.25);}
 if(wt>.5){if(cave<.5){float wl=dot(c,vec3(.3,.6,.1));c=mix(vec3(.045,.066,.088),c/(1.+wl*2.6),.62);}c=c*(.75+.7*(q.x+.5))+vec3(.4,.5,.56)*smoothstep(.72,.9,fbm(p.xy*vec2(2.5,3.9)+vec2(t*.35,-t*.22)))*.09*(1.-cave)*(1.-night*.6)+vec3(.4,.5,.55)*rings(p.xy,2.6)*.08*(1.-night*.5);
  float e=0.;for(int k=0;k<${Mt?4:8};k++){float a=float(k)*${Mt?"1.571":".785"};vec2 of=vec2(cos(a),sin(a)*.74)*(.17+.07*sin(t*.8+p.x*1.3+p.y));float dz=dist(s+of);vec3 pp=p+vec3(of.x,0.,0.)+UP*of.y+FW*(dz-d);e+=step(waterz+.05,pp.z)*step(pp.z,.8)*${Mt?".25":".125"};}e=smoothstep(.05,.75,e);c+=vec3(.42,.5,.53)*e*smoothstep(.36,.7,fbm(p.xy*7.+vec2(t*.5,-t*.3)))*(cave>.5?.04:.15)*(1.-night*.65);}
 float fo=smoothstep(.45,.85,${Mt?"ns":"fbm"}(p.xy*${Mt?".22":".15"}+vec2(t*.03,-t*.018)))*exp(-max(p.z+.3,0.)*.7)*fog*.05;c=mix(c,mix(vec3(.17,.23,.27),vec3(.02,.05,.07),max(cave,night*.8)),fo);c+=gl*(cave>.5?1.2:.75)*(1.+night*1.1);
 o=vec4(max(c,0.),d-${as($c)});}`}),this.copy=new $t({glslVersion:rr,depthFunc:Pr,uniforms:{s:{value:this.rtB.texture}},vertexShader:"out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 u;out vec4 o;uniform sampler2D s;void main(){vec4 c=texture(s,u);o=vec4(c.rgb,1.);gl_FragDepth=clamp((c.a+${as($c)}-1.)/199.,0.,1.);}`}),this.ghost=new $t({glslVersion:rr,uniforms:{s:{value:this.rtB.texture},px:{value:new be},...this.U},transparent:!0,depthTest:!1,depthWrite:!1,blending:lo,blendEquation:jl,blendSrc:ea,blendDst:ea,vertexShader:"out vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;in vec3 w;out vec4 o;uniform sampler2D s;uniform vec2 px;uniform float night;const vec3 FW=vec3(0.,${as(ha.y)},${as(ha.z)});void main(){float d=dot(w,FW),f=0.;for(int i=-${Mt?1:2};i<=${Mt?1:2};i++)for(int j=-${Mt?1:2};j<=${Mt?1:2};j++)f+=step(texture(s,(gl_FragCoord.xy+vec2(i,j)*${Mt?"11.":"7."})*px).a,d-.6);o=vec4(vec3(.12,.15,.18)*(1.-night*.72)*smoothstep(.5,.95,f/${Mt?"9.":"25."}),1.);}`})}setupLights(){let e=this.scene;this.hemi=new so(10469334,3751983,1.75),this.hemi.position.set(0,0,1),this.sun=new Ss(16774886,4.2),this.sun.position.set(-6.2,4.2,9.5),this.rim=new Ss(11125982,.9),this.rim.position.set(4,8,3),e.add(this.hemi,this.sun,this.rim),this.lampL=[0,1].map(()=>{let t=new Ms(16742956,0);return e.add(t),t}),this.dynL=[0,1].map(()=>{let t=new Ms(16777215,0);return e.add(t),t})}light(e,t,n,s,r){let a={p:e.clone(),c:new qe(t),power:n,life:s,max:s,follow:r};return this.lights.push(a),this.lights.length>ar&&this.lights.splice(this.lights.findIndex(o=>!o.follow),1),a}setupRain(){let t=this.quad=new di(2,2),n=new Jr;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("r",new Jn(new Float32Array(1500*4).map(()=>Math.random()),4)),n.instanceCount=1500,this.rainG=n;let s=this.rainM=new Qe(n,new $t({glslVersion:rr,uniforms:this.U,transparent:!0,depthWrite:!1,side:qt,blending:Qs,vertexShader:this.C+"in vec4 r;uniform vec2 focus,view;uniform float tur;out float a;out vec2 q;void main(){if(tur>1.5){vec3 c=vec3(focus.x,focus.y/UP.y,0.),b=vec3(view.x*1.2,view.y*1.9,7.5);float sp=tur>2.5?.55+r.w*.5:.75+r.w*.8;vec3 p;p.z=mod(r.z*b.z-t*sp,b.z)-.3;vec2 w=vec2(-.5,-.25)*t*(tur>2.5?1.6:.7)+vec2(sin(t*(.6+r.w)+r.x*40.),cos(t*(.5+r.y)+r.w*40.))*(tur>2.5?.7:.35);p.xy=mod(r.xy*b.xy+w-c.xy,b.xy)-b.xy*.5+c.xy;float sz=(tur>2.5?.030:.016)*(.7+r.w);float fl=tur>2.5?.35+.65*abs(sin(t*(1.5+r.x*2.)+r.y*30.)):1.;vec3 o=p+(vec3(1,0,0)*position.x+UP*position.y*fl)*sz;a=(tur>2.5?.75:.35+.5*r.x);q=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(o,1.);return;}vec3 c=vec3(focus.x,focus.y/UP.y,0.),b=vec3(view.x*1.2,view.y*1.9,7.5);float sp=11.+r.w*3.;vec3 p,vel=normalize(vec3(-1.1,-.5,-10.));p.z=mod(r.z*b.z-t*sp,b.z)-.3;p.xy=mod(r.xy*b.xy+vel.xy/vel.z*p.z+floor(t*sp/b.z-r.z)*3.7-c.xy,b.xy)-b.xy*.5+c.xy;vec3 side=normalize(cross(vel,FW)),w=p+vel*position.y*(.13+.10*r.w)+side*position.x*.0055;a=.05+.13*r.x*r.x;q=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"precision highp float;in float a;in vec2 q;out vec4 o;uniform vec3 hren;uniform float night;void main(){o=vec4(hren*(1.-night*.45)*a*max(0.,1.-q.x*q.x)*max(0.,1.-q.y*q.y),1.);}"}));s.frustumCulled=!1,s.renderOrder=20,this.scene.add(s)}setupParts(){let e=this.PN=700;this.parts=Array.from({length:e},()=>({life:0})),this.pi=0;let t=new Jr;t.index=this.quad.index,t.setAttribute("position",this.quad.attributes.position);let n=(r,a)=>{let o=new Jn(new Float32Array(e*a),a).setUsage(sa);return t.setAttribute(r,o),o};this.pA=n("A",4),this.pB=n("B",4),this.pC=n("add",1),t.instanceCount=e;let s=new Qe(t,new $t({glslVersion:rr,uniforms:this.U,transparent:!0,depthWrite:!1,blending:lo,blendSrc:ea,blendDst:co,vertexShader:this.C+"in vec4 A,B;in float add;out vec2 q;out vec4 c;out float ad,sd;void main(){q=position.xy;c=B;ad=add;sd=A.x*7.+A.y*3.;vec3 w=A.xyz+(add>2.5?vec3(position.x,position.y,.0)*A.w:(vec3(1,0,0)*position.x+UP*position.y*(1.+step(1.5,add)*.55))*A.w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:this.C+"in vec2 q;in vec4 c;in float ad,sd;out vec4 o;void main(){float d=length(q),a=smoothstep(1.,.1,d);if(ad>2.5)a=smoothstep(.12,0.,abs(d-.86))+smoothstep(1.,.3,d)*.18;else if(ad>1.5){float n=fbm(q*1.7+vec2(sd,-t*3.2+sd));a=smoothstep(.12,.75,a*(.35+n*1.1)-max(q.y,0.)*.28);}else if(ad<.5)a*=.55+.6*fbm(q*2.+sd);a*=c.a;o=vec4(c.rgb*a,ad>.5?0.:a);}"}));s.frustumCulled=!1,s.renderOrder=15,this.scene.add(s)}emit(e){Object.assign(this.parts[this.pi=(this.pi+1)%this.PN],{x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,drag:.5,s0:.05,s1:.05,r:1,gr:1,b:1,a:1,add:1,max:1,floor:void 0},e,{life:e.max||1})}stepParts(e){this.parts.forEach((t,n)=>{if(t.life>0){t.life-=e;let s=1-Math.max(0,t.life)/t.max,r=Math.exp(-t.drag*e);t.vz-=t.g*e,t.vx*=r,t.vy*=r,t.vz*=r,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.floor!==void 0&&t.z<t.floor&&(t.z=t.floor,t.vx=t.vy=t.vz=0),this.pA.setXYZW(n,t.x,t.y,t.z,t.s0+(t.s1-t.s0)*s),this.pB.setXYZW(n,t.r,t.gr,t.b,t.a*Math.min(1,s*8)*(1-s)**.8),this.pC.setX(n,t.add)}else this.pA.setXYZW(n,0,0,-99,0)}),this.pA.needsUpdate=this.pB.needsUpdate=this.pC.needsUpdate=!0}setupPost(){this.fs=new Ws,this.fc=new $s,this.fm=new Qe(this.quad),this.fm.frustumCulled=!1,this.fs.add(this.fm);let e=(t,n)=>new $t({glslVersion:rr,uniforms:n,vertexShader:"out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;"+t,depthTest:!1,depthWrite:!1});this.blur=e("uniform sampler2D s;uniform vec2 d;uniform float th;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float g=exp(-float(i*i)/9.);vec3 x=min(texture(s,u+d*float(i)).rgb,vec3(6.));if(th>0.){float l=max(x.r,max(x.g,x.b));x*=smoothstep(th,th*2.5,l);}c+=x*g;w+=g;}o=vec4(c/w,1.);}",{s:{value:null},d:{value:new be},th:{value:0}}),this.fin=e(`uniform sampler2D s,b0,b1,b2;uniform float hurt,t,ex,sharp,gri;uniform vec2 px;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 tm(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}vec3 S(vec2 q){return pow(tm(max(texture(s,q).rgb,0.)*ex),vec3(1./2.2));}
void main(){vec3 c=S(u),m=(S(u+vec2(px.x,0.))+S(u-vec2(px.x,0.))+S(u+vec2(0.,px.y))+S(u-vec2(0.,px.y)))*.25;c=clamp(c+clamp((c-m)*sharp,-.12,.12),0.,1.);vec3 bl=(texture(b0,u).rgb*.4+texture(b1,u).rgb*.35+texture(b2,u).rgb*.35)*.55;c=1.-(1.-c)*(1.-clamp(bl,0.,.85));
 float l=dot(c,vec3(.25,.6,.15));c=mix(c,c*vec3(.86,1.01,1.16),smoothstep(.55,.05,l)*.75);c=mix(c,smoothstep(0.,1.,c),.08);c=pow(max(c,0.),vec3(.92));c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,.94);c=c*.985+vec3(.005,.008,.011);vec2 q=u-.5;float vg=smoothstep(1.02,.35,length(q*vec2(1.1,1.)));c*=mix(.86,1.,vg);c=mix(c,vec3(l*.75),gri);c.r+=hurt*.22*(1.-vg);c+=(h(u*vec2(1931.,1077.)+fract(t)*7.)-.5)*.012;o=vec4(c,1.);}`,{s:{value:this.rt.texture},b0:{value:this.bl[1].texture},b1:{value:this.bl[3].texture},b2:{value:this.bl[5].texture},hurt:{value:0},t:this.U.t,ex:{value:1},sharp:{value:.7},gri:{value:0},px:{value:new be}})}pass(e,t){this.fm.material=e,this.r.setRenderTarget(t),this.r.render(this.fs,this.fc)}tick(e,t,n){this.t+=e;let s=this.U;s.t.value=this.t,s.flash.value=this.flash;let r=this.opt,a=this.zone==="magara";{let h=t.z+1.9;s.hl.value.set(t.x,t.y-.3,h,s.night.value*.34)}s.fog.value=r.sis?1:0;let o=this.zone==="tokyo"?Td:mi[r.mevsim]||mi.bahar,l=a||!o.hava?0:[0,.3,.6,1][r.yagmur]*o.n*(o.hava===2?2:1);s.rain.value=l&&o.hava===1?.4+l*.6:0,s.tur.value=o.hava,s.hren.value.set(...o.renk),this.rainM.visible=l>0,this.rainG.instanceCount=Math.round(1500*Math.min(1,l)*(this.touch?.5:1));for(let h=0;h<Zc;h++){let u=n[h];u?s.actor.value[h].set(u.pos.x,u.pos.y,u.pos.z,u.state==="dead"?.45:u.spec.scale):s.actor.value[h].set(0,0,-99,0)}let c=this.map.lamps.map(h=>[h.power/((h.x-t.x)**2+(h.y-t.y)**2+1),h]).sort((h,u)=>u[0]-h[0]);this.lampL.forEach((h,u)=>{let d=c[u]?.[1];if(!d){h.intensity=0;return}h.position.set(d.x,d.y,d.z+.3),h.color.setRGB(...d.col),h.intensity=d.power/12.57*1.4});for(let h=this.lights.length-1;h>=0;h--){let u=this.lights[h];u.follow&&u.p.copy(u.follow.p).setZ(u.follow.p.z),(u.life-=e)<=0&&this.lights.splice(h,1)}for(let h=0;h<ar;h++){let u=this.lights[h],d=s.dl.value[h],f=u?u.power*(u.follow?1:u.life/u.max):0;u?(d.set(u.p.x,u.p.y,u.p.z,f/6),s.dc.value[h].set(u.c.r,u.c.g,u.c.b)):d.w=0,this.dynL[h]&&(this.dynL[h].intensity=f,u&&(this.dynL[h].position.copy(u.p),this.dynL[h].color.copy(u.c)))}this.stepParts(e),this.shake*=Math.exp(-9*e),this.stream()}draw(){let e=this.r,t=this.cam,n=this.opt.sarsinti?this.shake:0,s=this.focus.x,r=this.focus.y;this.focus.x+=n*Math.sin(this.t*71)*.3,this.focus.y+=n*Math.sin(this.t*93)*.3,t.position.set(this.focus.x,0,0).addScaledVector(rn,this.focus.y).addScaledVector(ha,-$c),t.updateMatrixWorld(),t.layers.set(0),e.setRenderTarget(this.rtB),e.setClearColor(0,0),e.clear(),e.render(this.bg,t),this.pass(this.copy,this.rt),this.ghost.uniforms.px.value.set(1/this.W,1/this.H),t.layers.set(1),this.scene.overrideMaterial=this.ghost,e.render(this.scene,t),this.scene.overrideMaterial=null,t.layers.set(0),e.render(this.scene,t);let a=this.rt,o=this.blur.uniforms;for(let c=0;c<3;c++){let h=this.bl[c*2],u=this.bl[c*2+1];o.s.value=a.texture,o.th.value=c?0:1.2,o.d.value.set(1.3/h.width,0),this.pass(this.blur,h),o.s.value=h.texture,o.th.value=0,o.d.value.set(0,1.3/h.height),this.pass(this.blur,u),a=u}let l=this.fin.uniforms;l.hurt.value=this.hurt,l.px.value.set(1/this.W,1/this.H),l.ex.value=(this.zone==="magara"?1.9:.92)*this.opt.parlaklik,this.pass(this.fin,null),this.focus.set(s,r)}screen(e){let t=e.y*rn.y+e.z*rn.z;return[((e.x-this.focus.x)/this.viewW+.5)*innerWidth,(.5-(t-this.focus.y)/this.viewH)*innerHeight]}};function jv(i,e=24){let t=i.sampleRate,n=t*e,s=t*2,r=i.createBuffer(2,n,t),a=h=>1-Math.exp(-2*Math.PI*h/t);for(let h=0;h<2;h++){let u=r.getChannelData(h),d=new Float32Array(n+s),f=0,p=0,b=0,g=0,m=0,_=0,S=a(850),y=a(130);for(let w=0;w<d.length;w++){let v=Math.random()*2-1;f=.99765*f+v*.099,p=.963*p+v*.2965,b=.57*b+v*1.0527,g+=S*((f+p+b+v*.1848)*.2-g),m+=S*(g-m),_+=y*(m-_),d[w]=(m-_)*.3}for(let w=0;w<n;w++){let v=w/n*2*Math.PI,x=.78+.14*Math.sin(v*2+h*.5)+.08*Math.sin(v*5+1);u[w]=(w<s?d[w]*Math.sqrt(w/s)+d[n+w]*Math.sqrt(1-w/s):d[w])*x}}let o=r.getChannelData(0),l=r.getChannelData(1),c=(h,u,d,f)=>{let p=Math.cos((d+1)*Math.PI/4),b=Math.sin((d+1)*Math.PI/4);for(let g=0;g<u;g++){let m=f(g/t),_=(h+g)%n;o[_]+=m*p,l[_]+=m*b}};for(let h=0;h<e*34;h++){let u=420*2**(Math.random()*1.7),d=.006+Math.random()*.01,f=.012*Math.random()**2,p=Math.random()*6.28;c(Math.random()*n|0,t*.07|0,Math.random()*1.8-.9,b=>Math.sin(2*Math.PI*u*b+p)*Math.min(1,b/.002)*Math.exp(-b/d)*f)}for(let h=0;h<e*.9;h++){let u=380+Math.random()*420,d=.008+Math.random()*.01;c(Math.random()*n|0,t*.3|0,Math.random()*1.4-.7,f=>Math.sin(2*Math.PI*(u*f+u*1.6*f*f))*Math.min(1,f/.006)*Math.exp(-f/.045)*d)}return r}var Vm=()=>(Math.random()*5|0)-2,th=class{constructor(e){this.o=e}start(){let e=this.c=new(window.AudioContext||window.webkitAudioContext),t=()=>e.createGain();this.master=t();let n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination),this.mus=t(),this.fx=t(),this.amb=t(),this.rn=t();for(let l of[this.mus,this.fx,this.amb,this.rn])l.connect(this.master);let s=this.n=e.createBuffer(1,e.sampleRate*4,e.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;let a=e.createBuffer(2,e.sampleRate*2.6,e.sampleRate);for(let l=0;l<2;l++){let c=a.getChannelData(l);for(let h=0;h<c.length;h++)c[h]=(Math.random()*2-1)*(1-h/c.length)**3}this.rev=e.createConvolver(),this.rev.buffer=a;let o=t();o.gain.value=.5,this.rev.connect(o).connect(this.mus);{let l=e.createBufferSource(),c=t();l.buffer=jv(e),l.loop=!0,c.gain.value=0,l.connect(c).connect(this.rn),l.start(),this.rainG=c.gain}this.low=this.loop("lowpass",460,.3),this.water=this.loop("bandpass",900,.7),this.fire=this.loop("lowpass",340,.8),this.drip=0,this.next=0,this.bar=0,this.apply()}apply(){if(!this.c)return;let e=this.o,t=this.c.currentTime,n=(s,r)=>s.gain.setTargetAtTime(r,t,.08);n(this.master,e.sessiz?0:e.ana/100),n(this.mus,e.muzik/100*.55),n(this.fx,e.efekt/100),n(this.amb,e.ortam/100),n(this.rn,(e.yagmurSes/100)**1.5)}loop(e,t,n){let s=this.c,r=s.createBufferSource(),a=s.createBiquadFilter(),o=s.createGain();return r.buffer=this.n,r.loop=!0,a.type=e,a.frequency.value=t,a.Q.value=n,o.gain.value=0,r.connect(a).connect(o).connect(this.amb),r.start(0,Math.random()*3),o.gain}hit(e,t,n,s,r="bandpass",a=1,o=0,l){if(!this.c)return;let c=this.c,h=c.currentTime,u=c.createBufferSource(),d=c.createBiquadFilter(),f=c.createGain(),p=c.createStereoPanner();u.buffer=this.n,d.type=r,d.Q.value=a,d.frequency.setValueAtTime(e,h),d.frequency.exponentialRampToValueAtTime(t,h+n),f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(s,h+Math.min(.02,n*.2)),f.gain.exponentialRampToValueAtTime(1e-4,h+n),p.pan.value=Math.max(-1,Math.min(1,o)),u.connect(d).connect(f).connect(p).connect(l||this.fx),u.start(h,Math.random()*3,n+.05)}tone(e,t,n,s="sine",r,a){if(!this.c)return;let o=this.c,l=o.currentTime,c=o.createOscillator(),h=o.createGain();c.type=s,c.frequency.setValueAtTime(e,l),r&&c.frequency.exponentialRampToValueAtTime(r,l+t),h.gain.setValueAtTime(n,l),h.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(a||this.fx),c.start(l),c.stop(l+t)}ring(e,t,n){for(let[s,r]of[[1,1],[2.76,.5],[5.4,.25]])this.tone(e*s,t/s**.5,n*r)}step(e,t){let n=.07+t*.06;e===2?(this.hit(260,120,.12,n*2.2,"lowpass",3),this.hit(1500,700,.05,n*.3)):e===3?(this.hit(1900,900,.06,n*.7),this.hit(240,110,.07,n*1.6,"lowpass",2)):(this.hit(2300,1200,.11,n*.4,"bandpass",.8),this.hit(150,70,.1,n*1.3,"lowpass"))}play(e){({tren:()=>{this.hit(300,900,1.6,.16,"bandpass",1);for(let t=0;t<8;t++)setTimeout(()=>this.hit(260,120,.07,.3,"lowpass",2),200+t*190+t%2*-70);[784,659,523,659,784].forEach((t,n)=>setTimeout(()=>this.ring(t,.9,.05),n*160))},can2:()=>this.ring(330,4,.12),suya:()=>{this.hit(700,260,.22,.22,"bandpass",1.2),this.tone(420,.16,.05,"sine",180)},isin:()=>{[392,587,784,1175].forEach((t,n)=>setTimeout(()=>this.tone(t,.8,.05,"sine"),n*60)),this.hit(500,3200,.5,.1)},swing:()=>this.hit(900,2600,.16,.17,"bandpass",1.4),hit:()=>{this.hit(420,90,.16,.5,"lowpass",1.5),this.hit(2400,700,.09,.25)},kill:()=>this.hit(240,60,.35,.55,"lowpass"),parry:()=>{this.ring(1500,.9,.09),this.hit(5200,2200,.12,.28)},block:()=>{this.ring(760,.3,.06),this.hit(2600,900,.1,.25)},dodge:()=>this.hit(500,1400,.25,.14),fire:()=>{this.hit(500,180,.5,.4,"lowpass"),this.hit(1200,300,.4,.2)},boom:()=>{this.hit(300,40,.7,.8,"lowpass"),this.hit(1600,200,.35,.3)},ice:()=>{for(let t=0;t<5;t++)this.tone(1400+Math.random()*2200,.5,.03);this.hit(6e3,1500,.4,.2)},zap:()=>{this.hit(7e3,400,.3,.45,"bandpass",.5),this.hit(120,40,.8,.6,"lowpass")},rage:()=>{this.tone(90,.8,.25,"sawtooth",45),this.hit(300,900,.6,.3)},gold:()=>{this.tone(1760,.12,.05),setTimeout(()=>this.tone(2350,.18,.05),60)},item:()=>{[523,659,784].forEach((t,n)=>setTimeout(()=>this.tone(t,.3,.06,"triangle"),n*70))},level:()=>{[392,523,659,784,1046].forEach((t,n)=>setTimeout(()=>this.tone(t,.7,.09,"triangle"),n*100))},chest:()=>{this.hit(300,140,.4,.35,"lowpass",4),setTimeout(()=>this.play("item"),250)},potion:()=>{for(let t=0;t<4;t++)setTimeout(()=>this.tone(300+t*90,.12,.08,"sine",420+t*90),t*90)},ui:()=>this.tone(520,.07,.04,"triangle"),no:()=>this.tone(150,.15,.08,"square",110),arrow:()=>this.hit(1800,4200,.14,.16),hurt:()=>{this.hit(500,120,.2,.5,"lowpass",2)},break:()=>{this.hit(900,200,.25,.5),this.hit(2600,700,.12,.3)},roar:()=>{this.tone(120,1.3,.3,"sawtooth",55),this.hit(500,120,1.2,.5,"lowpass",2)},shrine:()=>{[262,392,523].forEach(t=>this.tone(t,1.8,.06))}})[e]?.()}note(e,t,n,s,r="triangle"){let a=this.c,o=a.createOscillator(),l=a.createGain(),c=a.createBiquadFilter();c.type="lowpass",c.frequency.value=r==="sawtooth"?500:1900,o.type=r,o.frequency.value=e,l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+(r==="triangle"?.01:n*.4)),l.gain.exponentialRampToValueAtTime(1e-4,t+n),o.connect(c).connect(l),l.connect(this.mus),l.connect(this.rev),o.start(t),o.stop(t+n+.1)}music(e){let t=this.c,n=t.currentTime;if(n<this.next-.3)return;let s=Math.max(n+.05,this.next),r=[110,98,87.3,98][this.bar%4],a=[1,1.0667,1.25,1.3333,1.5,1.6,1.8,2],o=e==="dovus"?1.9:4.4;if(this.next=s+o,this.bar++,e==="chill"){let c=[[130.8,164.8,196,246.9],[110,164.8,196,261.6],[87.3,130.8,220,261.6],[98,146.8,196,246.9]][this.bar%4],h=[523.3,587.3,659.3,784,880],u=6.2;this.next=s+u,c.forEach((d,f)=>this.note(d,s+f*.16,u*1.1,.11,"sine")),this.note(c[0]/2,s,u,.16,"sine");for(let d=0;d<4;d++)Math.random()<.6&&this.note(h[Math.random()*5|0],s+d*u/4+Math.random()*.3,2.6,.055,"sine");return}let l=(c,h,u=.13)=>{this.note(c,h,1.9,u,"triangle"),this.note(c*2.003,h,.7,u*.35,"triangle")};if(e==="huzur"){let c=[293.7,311.1,392,440,466.2,587.3,622.3,784],h=5.6;this.next=s+h,l(c[[0,3,2,0][this.bar%4]]/2,s,.16);let u=Math.random()*6|0;for(let d=0;d<7;d++)if(Math.random()<.68){u=Math.max(0,Math.min(7,u+Vm()));let f=s+d*h/7+Math.random()*.05;if(l(c[u],f),Math.random()<.14)for(let p=1;p<4;p++)l(c[Math.max(0,u-p)],f+p*.085,.07)}if(this.bar%3===2){let d=c[[5,3,4][this.bar%3]];this.note(d,s+.6,3.2,.06,"sine"),this.note(c[2],s+3.4,2.2,.05,"sine")}return}if(e==="tokyo"){let c=[[146.8,220,261.6,329.6],[98,196,246.9,293.7],[130.8,196,246.9,329.6],[110,196,261.6,329.6]][this.bar%4],h=3.2,u=[523.3,587.3,659.3,784,880,987.8];this.next=s+h,c.slice(1).forEach((f,p)=>{this.note(f,s+p*.02,2.4,.075,"triangle"),this.note(f,s+h*.625+p*.02,1.1,.05,"triangle")});for(let[f,p]of[[0,1],[.375,1],[.5,1.5],[.875,1]])this.note(c[0]/2*p,s+h*f,.5,.24,"triangle");for(let f=0;f<8;f++){let p=Math.max(0,s+f*h/8+(f%2?.05:0)-t.currentTime)*1e3;setTimeout(()=>{f%4===2&&this.hit(1700,900,.12,.045,"bandpass",.8,0,this.mus),this.hit(7500,6e3,.035,.018,"highpass",1,.3,this.mus)},p)}let d=Math.random()*6|0;for(let f=0;f<8;f++)Math.random()<.34&&(d=Math.max(0,Math.min(5,d+Vm())),this.note(u[d],s+f*h/8+(f%2?.06:0),1.1,.07,"sine"));return}if(this.note(r/2,s,o*1.25,.16,"sawtooth"),this.note(r*.75,s,o*1.2,.06,"sawtooth"),e==="dovus")for(let c=0;c<8;c++){let h=s+c*o/8;[0,3,6].includes(c)&&this.note(c?62:52,h,.28,.8,"triangle"),c%2&&this.note(r*a[(c*3+this.bar)%8]*2,h,.22,.12)}else{let c=e==="magara"?2:5,h=Math.random()*8|0;for(let u=0;u<c;u++)h=Math.max(0,Math.min(7,h+(Math.random()*5|0)-2)),Math.random()<.85&&this.note(r*2*a[h],s+u*o/c+Math.random()*.08,1.7,.15)}}update(e,t){if(!this.c)return;let n=this.c.currentTime,s=.3,r=t.rain;if(this.rainG.setTargetAtTime(r&&.3+r*.45,n,1.2),this.low.setTargetAtTime(.012+t.cave*.08,n,s),this.water.setTargetAtTime(t.water*.1,n,s),this.fire.setTargetAtTime(t.fire*.2,n,s),Math.random()<t.fire*e*8&&this.hit(1800+Math.random()*3e3,900,.03,t.fire*.12*Math.random(),"bandpass",3,0,this.amb),t.cave&&Math.random()<e*.7&&this.tone(900+Math.random()*700,.25,.03,"sine",500,this.amb),t.night&&Math.random()<e*.55){let a=3900+Math.random()*700,o=.004+Math.random()*.006;for(let l=0;l<3;l++)setTimeout(()=>this.tone(a,.05,o,"sine",a*.97,this.amb),l*75)}this.music(t.mode)}};var Ct=i=>document.getElementById(i),Yv=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.innerHTML=t),n},hn=(i,e="0 0 48 48")=>`<svg viewBox="${e}" aria-hidden="true">${i}</svg>`,or={kilic:hn('<path d="M40 5 18 29l-2-2z" fill="#e9eef4"/><path d="M40 5 19 30l2 2L43 8z" fill="#8d99a8"/><path d="m11 25 12 12-3 3L8 28z" fill="#e8e6e0"/><path d="m13 33 3 3-7 8-4-4z" fill="#4a5160"/>'),girdap:hn('<path d="M24 6a18 18 0 1 1-17 12l5 2a13 13 0 1 0 12-9z" fill="#cfe0ee"/><path d="m24 1 2 13-11-6z" fill="#fff"/><path d="M24 17a7 7 0 1 1-7 7h3a4 4 0 1 0 4-4z" fill="#86a7c2"/>'),ates:hn('<path d="M25 3c3 9 14 13 13 27a14 14 0 0 1-28 0c0-8 5-10 6-17 4 3 5 6 5 9 4-4 6-10 4-19z" fill="#f2701d"/><path d="M24 22c2 5 7 7 7 13a7 7 0 0 1-14 0c0-5 5-7 7-13z" fill="#ffd25e"/>'),buz:hn('<g stroke="#bfeaff" stroke-width="3" stroke-linecap="round"><path d="M24 4v40M7 14l34 20M41 14 7 34"/><path d="m18 8 6 6 6-6M18 40l6-6 6 6M8 21l8-2-2-8M40 27l-8 2 2 8M8 27l8 2-2 8M40 21l-8-2 2-8" stroke-width="2.2"/></g>'),yildirim:hn('<path d="M29 2 10 27h11l-4 19 21-27H26z" fill="#ffe27a"/><path d="M29 2 18 23h10l-6 15 16-19H26z" fill="#fff6cf"/>'),ofke:hn('<path d="M24 43C9 32 5 24 7 16c2-7 12-9 17 0 5-9 15-7 17 0 2 8-2 16-17 27z" fill="#a5151f"/><path d="M24 36c-8-7-11-12-10-17 2-4 7-4 10 3 3-7 8-7 10-3 1 5-2 10-10 17z" fill="#e8404a"/>'),savun:hn('<path d="M24 4 40 9v13c0 11-7 18-16 22C15 40 8 33 8 22V9z" fill="#7b8494"/><path d="M24 9 36 13v10c0 8-5 13-12 16C17 36 12 31 12 23V13z" fill="#5b6673"/><path d="M24 9v30C17 36 12 31 12 23V13z" fill="#7f8b99"/>'),kacin:hn('<path d="M29 9a5 5 0 1 0-.1 0zM14 20l10-6 9 5 7-3 2 4-9 5-6-3-4 8 8 5-3 12h-5l2-9-9-5-7 8-6-3 8-10 5-11-5 3-2 7-4-1z" fill="#f1efe9"/>'),can:hn('<path d="M19 5h10v8l7 12a11 11 0 0 1-9 18h-6a11 11 0 0 1-9-18l7-12z" fill="#dfe6ea" opacity=".35"/><path d="M14 27h20l2 4a9 9 0 0 1-9 12h-6a9 9 0 0 1-9-12z" fill="#d0202c"/><path d="M18 3h12v5H18z" fill="#8b5a2b"/>'),mana:hn('<path d="M19 5h10v8l7 12a11 11 0 0 1-9 18h-6a11 11 0 0 1-9-18l7-12z" fill="#dfe6ea" opacity=".35"/><path d="M14 27h20l2 4a9 9 0 0 1-9 12h-6a9 9 0 0 1-9-12z" fill="#2a6fd6"/><path d="M18 3h12v5H18z" fill="#8b5a2b"/>'),canta:hn('<path d="M17 13h14l3 6c8 5 10 11 9 17-1 7-8 9-19 9S6 43 5 36c-1-6 1-12 9-17z" fill="#8a5630"/><path d="m16 5 8 4 8-4-1 8H17z" fill="#a86c3e"/><path d="M15 13h18v5H15z" fill="#d6a03c"/><circle cx="24" cy="31" r="6" fill="#d6a03c"/><circle cx="24" cy="31" r="3" fill="#4a5160"/>'),kisi:hn('<circle cx="24" cy="15" r="9" fill="#f1efe9"/><path d="M6 44c1-13 8-18 18-18s17 5 18 18z" fill="#8f7440"/>'),harita:hn('<path d="m5 11 12-5 14 5 12-5v31l-12 5-14-5-12 5z" fill="#e8e6e0"/><path d="M17 6v31M31 11v31" stroke="#7b8494" stroke-width="2"/><path d="m10 28 6-7 8 5 9-10" fill="none" stroke="#a5301f" stroke-width="2.6" stroke-dasharray="4 3"/>'),ayar:hn('<path d="m21 3-1 6-4 2-5-4-5 5 4 5-2 4-6 1v7l6 1 2 4-4 5 5 5 5-4 4 2 1 5h6l1-5 4-2 5 4 5-5-4-5 2-4 6-1v-7l-6-1-2-4 4-5-5-5-5 4-4-2-1-6z" fill="#e8e6e0"/><circle cx="24" cy="24" r="7.5" fill="#1c1611"/>'),zirh:hn('<path d="M14 6 6 12l4 9 3-1v22h22V20l3 1 4-9-8-6c-2 5-18 5-20 0z" fill="#71808f"/><path d="M24 11v31H13V20l-3 1-4-9 8-6c1 3 5 5 10 5z" fill="#93a2b1"/>'),yuzuk:hn('<path d="M24 16a14 14 0 1 0 .1 0zm0 6a8.500 8.500 0 1 1-.1 0z" fill="#d6a03c"/><path d="m24 3 7 6-7 9-7-9z" fill="#4fc3e8"/>'),silah:"",altin:hn('<circle cx="24" cy="24" r="17" fill="#d69a24"/><circle cx="24" cy="24" r="12" fill="#f3c651"/><path d="m24 15 3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z" fill="#b87a14"/>')};or.silah=or.kilic;var Rs='"Segoe UI",system-ui,sans-serif',nh=class{constructor(e){this.G=e;let t=Ct("hud");this.open=null,this.toastT=0,Ct("btns").innerHTML=[["ates","sit","Otur, dinlen (C)"],["harita","map","Harita ve \u0131\u015F\u0131nlan (M)"],["ayar","opt","Ayarlar (Esc)"]].map(([n,s,r])=>`<button class="rb" data-p="${s}" title="${r}" aria-label="${r}">${or[n]}</button>`).join(""),Ct("btns").onclick=n=>{let s=n.target.closest("[data-p]");s&&(s.dataset.p==="sit"?e.sit():this.toggle(s.dataset.p))},this.cv=Ct("ov"),this.cx=this.cv.getContext("2d"),this.mini={},this.nums=[],Ct("panel").addEventListener("click",n=>{(n.target.id==="panel"||n.target.closest(".x"))&&this.close()}),this.scale(),addEventListener("resize",()=>this.scale())}scale(){let e=Math.min(1.25,Math.max(Mt?.92:.55,Math.min(innerWidth/1500,innerHeight/820)))*Ht.hud;document.documentElement.style.setProperty("--s",e);let t=Math.min(devicePixelRatio,2);this.cv.width=innerWidth*t,this.cv.height=innerHeight*t,this.d=t}img(e){return e=ca(e),this.mini[e]||=Object.assign(new Image,{src:gi(`${e}/mini.webp`)})}toast(e,t=""){let n=Yv("div",t,e);for(Ct("log").append(n);Ct("log").children.length>5;)Ct("log").firstChild.remove();setTimeout(()=>n.classList.add("go"),3200),setTimeout(()=>n.remove(),4200)}banner(e,t=""){let n=Ct("ban");n.innerHTML=`<h2>${e}</h2><p>${t}</p>`,n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}num(e,t,n="#fff",s=0){Ht.sayilar&&this.nums.push({x:e.x+(Math.random()-.5)*.5,y:e.y,z:e.z+1.9,t,c:n,big:s,l:1})}frame(e){let t=this.G,n=t.P,s=t.D,r=(c,h,u)=>{Ct(c).style.width=Math.max(0,Math.min(100,h/u*100))+"%"},a=(c,h)=>{let u=Ct(c);u.textContent!==h&&(u.textContent=h)};r("bh",n.hp,s.hp),Ct("hp").classList.toggle("on",t.fight>0||n.hp<s.hp-.5);let o=t.prompt;Ct("ask").classList.toggle("on",!!o),o&&Ct("askt").textContent!==o&&(Ct("askt").textContent=o);let l=t.boss;Ct("boss").classList.toggle("on",!!l),l&&(r("bb",l.hp,l.max),a("bn",l.spec.ad)),this.over(e)}over(e){let t=this.cx,n=this.G,s=this.d;t.setTransform(s,0,0,s,0,0),t.clearRect(0,0,innerWidth,innerHeight),t.textAlign="center",t.lineJoin="round";let r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--s"))||1,a=(o,l,c,h,u,d=3)=>{t.font="600 "+h.replace("italic ","").replace("bold ",""),t.strokeStyle="rgba(8,6,4,.85)",t.lineWidth=d,t.strokeText(o,l,c),t.fillStyle=u,t.fillText(o,l,c)};this.isaret(t,r),t.textAlign="center";for(let o of n.mobs){if(o.state==="dead"||!(o.angry||o.hp<o.max)||o.spec.boss)continue;let[l,c]=n.scr(o.pos.x,o.pos.y,o.pos.z+2.05*o.spec.scale),h=(o.spec.elite?84:62)*r,u=o.hp/o.max;a(o.spec.ad,l,c-7*r,`${13*r}px ${Rs}`,o.spec.elite?"#f0b860":"#e9dfc8"),t.fillStyle="rgba(8,6,4,.85)",t.fillRect(l-h/2-1,c-1,h+2,6*r),t.fillStyle=o.state==="stun"?"#e8c84a":o.ice>0?"#6cc7f0":"#c4402a",t.fillRect(l-h/2,c,h*Math.max(0,u),4*r),(o.state==="stun"||o.ice>0)&&a(o.ice>0?"Donmu\u015F":"Sersem",l,c-24*r,`italic ${12*r}px ${Rs}`,o.ice>0?"#a8e2ff":"#ffe07a")}{let o=(l,c,h=2.08)=>{let[u,d]=n.scr(l.pos.x,l.pos.y,l.pos.z+h*l.spec.scale*(l.state==="sit"?.62:1));a(l.spec.ad||"Yi\u011Fit Mutlu",u,d,`${Math.max(11,(l===n.hero?15:14)*r)}px ${Rs}`,c),l.say>0&&a(l.line,u,d-19*r,`italic ${Math.max(12,16*r)}px ${Rs}`,"#ffffff",4)};if(n.playing){o(n.hero,"#ffffff");for(let l of n.dost)l.root.visible&&o(l,l.state==="dead"?"#a89f92":"#a9d8ff");n.boss?.say>0&&o(n.boss,"#ff9aa8",2.3)}}for(let o of n.folk)if(Math.hypot(o.pos.x-n.hero.pos.x,o.pos.y-n.hero.pos.y)<5&&o.state!=="dead"){let[c,h]=n.scr(o.pos.x,o.pos.y,o.pos.z+2.05);a(o.ad,c,h,`${14*r}px ${Rs}`,"#cfe0b0"),o.say>0&&a(o.line,c,h-20*r,`italic ${15*r}px ${Rs}`,"#ffffff",4)}for(let o of this.nums){o.l-=e*1.25,o.z+=e*1.1*o.l;let[l,c]=n.scr(o.x,o.y,o.z);t.globalAlpha=Math.max(0,Math.min(1,o.l*2)),a(o.t,l,c,`bold ${(o.big?27:18)*r*(o.l>.85?1+(o.l-.85)*3:1)}px ${Rs}`,o.c,4)}t.globalAlpha=1,this.nums=this.nums.filter(o=>o.l>0)}plot(e,t,n,s,r){let a=this.G,o=a.E.map,l=g=>(g/o.sw+.5)*t,c=(g,m,_=0)=>(.5-(m*.7431+_*.669)/o.sh)*n,h=(g,m,_,S)=>{e.beginPath(),e.arc(l(g),c(g,m),_,0,7),e.fillStyle=S,e.fill(),e.strokeStyle="#0a0805",e.lineWidth=1.2,e.stroke()},u=r?1.5:1;for(let g of a.dost)h(g.pos.x,g.pos.y,3.5*u,"#7cc4ff");o.poi.gul&&h(...o.poi.gul,5.5*u,"#ff4a6a");for(let g of o.poi.portal)h(g.x,g.y,5*u,"#b48cff");for(let g of o.poi.shrine)h(g[0],g[1],4.5*u,"#5fe0e8");for(let g of a.folk)g.state!=="dead"&&h(g.pos.x,g.pos.y,3.5*u,"#8fd06a");let d=a.hero.pos,f=l(d.x),p=c(d.x,d.y),b=-a.hero.dir;e.save(),e.translate(f,p),e.rotate(b),e.beginPath(),e.moveTo(0,-8*u),e.lineTo(5.5*u,6*u),e.lineTo(0,3*u),e.lineTo(-5.5*u,6*u),e.closePath(),e.fillStyle="#fff3cf",e.strokeStyle="#1a120a",e.lineWidth=1.6,e.fill(),e.stroke(),e.restore()}toggle(e,t){this.open===e&&!t?this.close():this.show(e,t)}close(){this.open&&(this.open=null,this.bolge=null,this.G.sehir?.kapat(),Ct("panel").classList.remove("on"),this.G.snd.play("ui"),Ad())}show(e,t){this.open=e,this.arg=t,Ct("panel").classList.add("on"),this.G.snd.play("ui"),this.render()}frameHtml(e,t,n=""){let s=Ct("panel").querySelector(".body")?.scrollTop||0;Ct("panel").innerHTML=`<div class="win ${n}"><h2>${e}</h2><button class="x" aria-label="Kapat">\u2715</button><div class="body">${t}</div></div>`,Ct("panel").querySelector(".body").scrollTop=s}render(){let e=this.G,t=this.open;t&&(t==="map"?this.harita():t==="opt"&&this.options())}async harita(){let e=this.G,t=this.bolge||(e.E.zone==="tokyo"?"tokyo":"dis"),n=await e.haritaAl(t);if(this.open!=="map")return;let s=n.poi.yer,r=e.E.zone===t,a=f=>(f/n.sw+.5)*100,o=(f,p)=>(.5-(f*.7431+p*.669)/n.sh)*100,l=(f,p)=>{let b=n.grid;return b.h[Math.round((p-b.y0)/b.st)*b.nx+Math.round((f-b.x0)/b.st)]||0};this.frameHtml("Nereye?",`<div class="tabs">${[["dis","K\xF6y"],["tokyo","Tokyo"]].map(([f,p])=>`<button data-b="${f}" class="${f===t?"on":""}">${p}${e.E.zone===f?" \xB7 buradas\u0131n":""}</button>`).join("")}</div><div class="hrt"><canvas id="bigm" width="1500" height="818"></canvas>${s.map((f,p)=>`<button class="yr" data-y="${p}" style="left:${a(f[1]).toFixed(1)}%;top:${o(f[2],l(f[1],f[2])).toFixed(1)}%"><b>${p+1}</b><span>${f[0]}</span></button>`).join("")}</div><div class="yerler">${s.map((f,p)=>`<button data-y="${p}"><b>${p+1}</b> ${f[0]}</button>`).join("")}</div>`,"wide hw");let c=(f,p)=>{this.bolge=null,e.isinlan(f,p,r?void 0:t)};for(let f of Ct("panel").querySelectorAll("[data-y]"))f.onclick=()=>c(...s[f.dataset.y].slice(1,3));for(let f of Ct("panel").querySelectorAll("[data-b]"))f.onclick=()=>{this.bolge=f.dataset.b,this.harita()};Ct("bigm").onclick=f=>{let p=Ct("bigm").getBoundingClientRect();c(((f.clientX-p.left)/p.width-.5)*n.sw,(.5-(f.clientY-p.top)/p.height)*n.sh/.7431)};let h=Ct("bigm").getContext("2d"),u=this.img(t),d=()=>{h.filter=t==="tokyo"?"brightness(1.5)":"none",h.drawImage(u,0,0,1500,818),h.filter="none",r&&this.plot(h,1500,818,1,!0)};u.complete?d():u.onload=d}isaret(e,t){let n=this.G,s=n.hero.pos,r=innerWidth,a=innerHeight;if(!Ht.isaret||!n.playing||n.busy||n.fight>0||n.hero.state==="sit"||n.E.zone==="magara")return;let o={},l=Math.max(12,15*t),c=(h,u,d,f)=>{e.font=`600 ${l}px ${Rs}`;let p=e.measureText(h).width+l*(f===void 0?1.4:2.9),b=l*1.9;if(u=Math.max(p/2+10,Math.min(r-p/2-10,u)),Mt&&f!==void 0){u+p/2>r-190&&d>a-215&&(d=a-222),u-p/2<175&&d>a-180&&(d=a-190);let g=Ct("ask");if(g.classList.contains("on")){let m=g.getBoundingClientRect();u+p/2>m.left-6&&u-p/2<m.right+6&&d+b/2>m.top-4&&d-b/2<m.bottom+4&&(d=m.top-b/2-8)}}e.fillStyle="rgba(13,16,23,.78)",e.beginPath(),e.roundRect(u-p/2,d-b/2,p,b,b/2),e.fill(),e.fillStyle="#fff",e.fillText(h,u+(f===void 0?0:l*.75),d+l*.35),f!==void 0&&(e.save(),e.translate(u-p/2+l*1.05,d),e.rotate(f),e.fillStyle="#ff5a4d",e.beginPath(),e.moveTo(l*.8,0),e.lineTo(-l*.6,-l*.46),e.lineTo(-l*.25,0),e.lineTo(-l*.6,l*.46),e.fill(),e.restore())};for(let h of n.E.map.poi.yer){let u=Math.hypot(h[1]-s.x,h[2]-s.y),[d,f]=n.scr(h[1],h[2],n.hAt(h[1],h[2])+2.6);if(d>40&&d<r-40&&f>40&&f<a-60){u>3.5&&c(h[0],d,f);continue}let[p,b]=n.scr(s.x,s.y,s.z+1),g=Math.atan2(f-b,d-p),m=Math.abs(Math.cos(g))*a>Math.abs(Math.sin(g))*r?Math.cos(g)>0?"sag":"sol":Math.sin(g)>0?"alt":"ust";(!o[m]||u<o[m].d)&&(o[m]={d:u,a:g,t:h[0],hx:p,hy:b})}for(let h in o){let{d:u,a:d,t:f,hx:p,hy:b}=o[h],g=Math.min(Math.abs((Math.cos(d)>0?r-46-p:p-46)/(Math.cos(d)||1e-6)),Math.abs((Math.sin(d)>0?a-(Mt?60:96)-b:b-(Mt?74:40))/(Math.sin(d)||1e-6)));c(`${f}  ${Math.round(u)} m`,p+Math.cos(d)*g,b+Math.sin(d)*g,d)}}options(){let e=this.G,t=(u,d,f=0,p=100,b=1,g=m=>m)=>`<label class="opt"><span>${d}</span><input type="range" data-o="${u}" min="${f}" max="${p}" step="${b}" value="${Ht[u]}"><output>${g(Ht[u])}</output></label>`,n=(u,d)=>`<label class="opt"><span>${d}</span><input type="checkbox" data-o="${u}" ${Ht[u]?"checked":""}></label>`,s=(u,d,f)=>`<div class="opt"><span>${d}</span><div class="seg">${f.map(([p,b])=>`<button data-o="${u}" data-v="${p}" class="${String(Ht[u])===String(p)?"on":""}">${b}</button>`).join("")}</div></div>`,r=this.tab||"ses",a={ses:n("sessiz","T\xFCm sesleri kapat")+t("ana","Ana ses")+t("muzik","M\xFCzik")+t("efekt","Efektler")+t("yagmurSes","Ya\u011Fmur sesi")+t("ortam","Ate\u015F, su ve ortam"),goruntu:s("mevsim","Mevsim",Object.entries(mi).map(([u,d])=>[u,d.ad]))+s("yagmur","Ya\u011Fmur, kar",[[0,"Kapal\u0131"],[1,"Az"],[2,"Orta"],[3,"\xC7ok"]])+s("kalite","G\xF6r\xFCnt\xFC kalitesi",[["oto","Otomatik"],["dusuk","D\xFC\u015F\xFCk"],["orta","Orta"],["yuksek","Y\xFCksek"]])+n("gece","Gece")+n("piksel","Piksel g\xF6r\xFCn\xFCm\xFC")+t("parlaklik","Parlakl\u0131k",.7,1.5,.05,u=>"%"+Math.round(u*100))+n("sis","Sis")+(document.documentElement.requestFullscreen?`<div class="opt"><span>Tam ekran</span><button data-fs>${document.fullscreenElement?"Kapat":"A\xE7"}</button></div>`:""),oyun:t("hud","Aray\xFCz boyutu",.7,1.3,.05,u=>"%"+Math.round(u*100))+n("isaret","Y\xF6n i\u015Faretleri")+n("sayilar","Hasar say\u0131lar\u0131")+n("sarsinti","Ekran sars\u0131nt\u0131s\u0131")+n("kan","Kan")+`<div class="opt"><span>Ayarlar\u0131 s\u0131f\u0131rla</span><button data-rs>S\u0131f\u0131rla</button></div><div class="opt"><span>Kayd\u0131 sil, ba\u015Ftan ba\u015Fla</span><button data-del class="red">${this.sure?"Emin misin? Tekrar bas":"Kayd\u0131 sil"}</button></div>`,tus:Mt?"<p>Sol tarafta parma\u011F\u0131n\u0131 s\xFCr\xFCkle: ko\u015F. Hafif s\xFCr\xFCkle: y\xFCr\xFC.</p><p>K\u0131l\u0131\xE7: vur, bas\u0131l\u0131 tutarsan vurmaya devam eder.</p><p>Kalkan: savun, tam an\u0131nda basarsan d\xFC\u015Fman sersemler.</p><p>Ko\u015Fan adam: ka\xE7\u0131n.</p><p>Alttaki yaz\u0131ya dokun: konu\u015F, gir, bal\u0131k tut.</p><p>Ate\u015F simgesi: otur, dinlen. Harita: dokundu\u011Fun yere \u0131\u015F\u0131nlan.</p>":`<table class="keys">${[["W A S D","Ko\u015F"],["Shift","Yava\u015F y\xFCr\xFC"],["Sol t\u0131k / J","Vur, bas\u0131l\u0131 tut: seri"],["Sa\u011F t\u0131k / K","Savun, tam an\u0131nda savu\u015Ftur"],["Bo\u015Fluk","Ka\xE7\u0131n"],["E","Konu\u015F, gir, dokun"],["C","Otur, dinlen"],["M","Harita, \u0131\u015F\u0131nlan"],["Esc","Ayarlar ve duraklat"]].map(([u,d])=>`<tr><td><kbd>${u}</kbd><td>${d}`).join("")}</table>`}[r];this.frameHtml("Ayarlar",`<div class="tabs">${[["ses","Ses"],["goruntu","G\xF6r\xFCnt\xFC"],["oyun","Oyun"],["tus","Tu\u015Flar"]].map(([u,d])=>`<button data-t="${u}" class="${u===r?"on":""}">${d}</button>`).join("")}</div>${a}<button class="go x">Oyuna d\xF6n</button>`,"mid"),/^\/idk\//.test(location.pathname)&&Ct("panel").querySelector(".go").insertAdjacentHTML("afterend",'<a class="geri" href="/idk/">\u2039 kasabaya d\xF6n</a>');let o=Ct("panel"),l=u=>o.querySelectorAll(u),c=()=>{e.applyOpt(),Ad()};l("[data-t]").forEach(u=>{u.onclick=()=>{this.tab=u.dataset.t,this.sure=0,this.options()}}),l("input[type=range]").forEach(u=>{u.oninput=()=>{Ht[u.dataset.o]=+u.value,u.nextElementSibling.textContent=+u.max<5?"%"+Math.round(u.value*100):u.value,c()}}),l("input[type=checkbox]").forEach(u=>{u.onchange=()=>{Ht[u.dataset.o]=u.checked,c()}}),l(".seg button").forEach(u=>{u.onclick=()=>{let d=u.dataset.v;if(Ht[u.dataset.o]=isNaN(d)?d:+d,c(),u.dataset.o==="mevsim"){e.mevsim();return}this.options()}});let h=u=>o.querySelector(u);h("[data-fs]")&&(h("[data-fs]").onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).then(()=>this.open==="opt"&&this.options()).catch(()=>{})}),h("[data-rs]")&&(h("[data-rs]").onclick=()=>{Object.assign(Ht,Ed),c(),this.options()}),h("[data-del]")&&(h("[data-del]").onclick=()=>{this.sure?(e.noSave=!0,Om(),location.reload()):(this.sure=1,this.options())})}};var Ro=i=>document.getElementById(i),lr=Math.hypot,ni=(i,e)=>i+Math.random()*(e-i),bi=i=>i[Math.random()*i.length|0],Nd=i=>new Promise(e=>setTimeout(e,i)),Wm=(i,e)=>{try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}},qm=(i,e)=>localStorage.setItem(i,JSON.stringify(e)),Jv=[["\u015Eoyu ramen","Suyu s\u0131cac\u0131k, eri\u015Ftesi tam k\u0131vam\u0131nda."],["Miso ramen","\xDCst\xFCnde m\u0131s\u0131r ve bir dilim tereya\u011F\u0131 var."],["Ac\u0131l\u0131 tantan","Emre iki bardak su i\xE7ti."],["Tonkotsu ramen","Saatlerce kaynam\u0131\u015F, ka\u015F\u0131k i\xE7inde duruyor."],["Yosunlu soba","Hafif ama doyurucu."],["Takoyaki","D\u0131\u015F\u0131 \xE7\u0131t\u0131r, i\xE7i fazla s\u0131cak. Dikkat."]],$v=["s\u0131cak ye\u015Fil \xE7ay","so\u011Fuk kahve","\xFCz\xFCml\xFC gazoz","s\u0131cak m\u0131s\u0131r \xE7orbas\u0131","\u015Feftalili su","limonlu soda","s\xFCtl\xFC \xE7ay","ne oldu\u011Funu anlamad\u0131\u011F\u0131n mavi bir \u015Fey"],Zv=[["B\xFCy\xFCk \u015Fans","Yan\u0131ndakiler do\u011Fru insanlar. Yola devam."],["B\xFCy\xFCk \u015Fans","Bekledi\u011Fin haber d\xFC\u015F\xFCnd\xFC\u011F\xFCnden iyi gelecek."],["Orta \u015Fans","Acele etme, k\xF6pr\xFCn\xFCn ortas\u0131nda bir dur, suya bak."],["Orta \u015Fans","Bug\xFCn ikinci k\xE2seyi s\xF6yle."],["K\xFC\xE7\xFCk \u015Fans","Kaybetti\u011Fini sand\u0131\u011F\u0131n \u015Fey cebinde."],["K\xFC\xE7\xFCk \u015Fans","Ya\u011Fmur dinmeden \xF6nce g\xFCzel bir \u015Fey olacak."],["Az\u0131c\u0131k \u015Fans","Doruk ile sumo yapma."],["\u015Eanss\u0131zl\u0131k","K\xE2\u011F\u0131d\u0131 dala ba\u011Fla, burada kals\u0131n."]],ih=[["\u{1F98A}","Tilki ruhu"],["\u{1F479}","K\u0131z\u0131l oni"],["\u{1F419}","Takoyaki ahtapotu"],["\u{1F35C}","Minik ramen"],["\u{1F5FC}","K\u0131rm\u0131z\u0131 kule"],["\u26E9\uFE0F","Torii"],["\u{1F41F}","Koi bal\u0131\u011F\u0131"],["\u{1F338}","Kiraz \xE7i\xE7e\u011Fi"],["\u{1F683}","Ye\u015Fil tren"],["\u{1F431}","\u015Eans kedisi"],["\u{1F5E1}\uFE0F","Katana"],["\u{1F339}","G\xFCl Karen A\xE7a (nadir)"]],Qv=["\u015Eemsiyeni unutma.","Son tren ka\xE7ta?","Kule bu gece \xE7ok g\xFCzel.","Ramen kokusu buraya kadar geliyor.","Pardon, ge\xE7ebilir miyim?","\u015Eu z\u0131rhl\u0131 adam ger\xE7ek mi?","Bu gece neonlar daha parlak.","Karaokeye ge\xE7 kald\u0131m!"];function Xm(i,e){let{hero:t,em:n,soyle:s,snd:r,ui:a,E:o,near:l,hAt:c,okAt:h,move:u,turn:d,angDelta:f,at2:p}=e,b=null,g=[],m=null,_=0,S={},y=(P,z,Z,ue,O)=>(t.state!=="sit"&&e.otur(),t.state!=="sit"?!1:(t.pos.set(P,z,c(P,z)),t.dir=Z,t.sabit=!0,b={x:P,y:z,dir:Z,tip:ue,t:0,laf:3},i.dost.forEach(($,ge)=>{let[te,oe,Ie]=O(ge);$.sabit=!0,$.pos.set(te,oe,c(te,oe)),$.dir=Ie,$.vel.set(0,0,0),$.av=null,$.go("sit"),$.weapon.visible=!1,$.shield&&($.shield.visible=!1)}),t.weapon.visible=!1,!0));S.kalkti=()=>{if(!b)return;let[P,z]=l(b.cx??b.x,b.cy??b.y);b=null,t.sabit=!1,t.root.position.z=0,t.pos.set(P,z,c(P,z)),i.dost.forEach(Z=>{Z.sabit=!1,Z.weapon.visible=!0,Z.shield&&(Z.shield.visible=!0),Z.go("idle")}),e.topla()},S.masa=()=>b;function w(P){let[z,Z]=P;if(!y(z,Z+.12,0,"ramen",$=>[z+[-.8,.8,-1.6,1.6][$],Z+.12,0]))return;let[ue,O]=bi(Jv);r.play("item"),a.toast(`${ue} geldi. ${O}`,"g"),b.cx=z,b.cy=Z-.7,b.sozler=["Bir k\xE2se daha!","Bu ne g\xFCzel \u015Feymi\u015F ya.","H\xF6p\xFCrdetmek serbest, buras\u0131 Japonya.","Hesab\u0131 Yi\u011Fit \xF6d\xFCyor.","\xC7ubukla nas\u0131l yiyorsunuz bunu?"]}function v([P,z,Z]){y(P,z-Z*.3,0,"kaplica",ue=>{let O=[.5,2.64,1.15,2][ue];return[P+Math.cos(O)*Z*.62,z+Math.sin(O)*Z*.42,p(-Math.cos(O),-Math.sin(O))]})&&(b.cx=P+.4,b.cy=z-Z-.8,a.toast("Suya girdin. B\xFCt\xFCn yorgunlu\u011Fun gitti.","g"),r.play("suya"),b.sozler=["Ohh, i\u015Fte hayat bu.","Beni burada b\u0131rak\u0131n.","Su tam k\u0131vam\u0131nda.","Kar ya\u011Farken de gelelim buraya.","Be\u015F dakika daha."])}function x([P,z]){y(P-.7,z-.55,0,"hanami",Z=>[[P+.7,z-.55,0],[P-1.9,z+.35,-1.2],[P+1.9,z+.55,1.2],[P+.5,z+1.1,3]][Z])&&(b.cx=P,b.cy=z-1.7,a.toast("A\u011Fac\u0131n alt\u0131na oturdunuz. \xC7ay demli, tatl\u0131lar taze.","g"),b.sozler=["\u015Eu yaprak \xE7ay\u0131ma d\xFC\u015Ft\xFC.","Foto\u011Fraf\u0131n\u0131 \xE7eksek ya.","Her sene gelelim buraya.","Son tatl\u0131y\u0131 kim ald\u0131?","Hi\xE7 kalkas\u0131m yok."])}function M([P,z]){e.otur(),t.state==="sit"&&(t.dir=0,a.toast("Kum \xE7izgilerine bak\u0131yorsun. Nefes al, nefes ver.","g"),r.play("can2"))}let C=(P,z,Z="mid")=>{a.open="oyun",Ro("panel").classList.add("on"),a.frameHtml(P,z,Z),r.play("ui")},R=()=>{m?.son?.(),m=null};S.kapat=R;let D=(P,z,Z,ue,O,$)=>{C(P,`<canvas id="oy" width="${Z}" height="${ue}" style="width:min(100%,calc((100dvh - 165px)*${(Z/ue).toFixed(3)}));max-width:100%;margin:0 auto;display:block;touch-action:none;background:#0b0c16"></canvas><p class="note" id="oyn">${z}</p>`);let ge=Ro("oy"),te=ge.getContext("2d"),oe=performance.now(),Ie=!1,K=xe=>{xe.repeat||!["Space","KeyD","KeyK","KeyF","KeyJ","ArrowUp","KeyW","ArrowLeft","ArrowRight","KeyE"].includes(xe.code)||(xe.preventDefault(),xe.stopPropagation(),$(["KeyK","KeyJ","ArrowRight"].includes(xe.code)?1:0,xe))},de=xe=>{xe.preventDefault();let J=ge.getBoundingClientRect();$((xe.clientX-J.x)/J.width>.5?1:0,xe)};addEventListener("keydown",K,!0),ge.addEventListener("pointerdown",de);let le=xe=>{if(Ie||!ge.isConnected)return;let J=Math.min(.04,(xe-oe)/1e3);oe=xe,O(te,J,Z,ue),requestAnimationFrame(le)};requestAnimationFrame(le),m={son(){Ie=!0,removeEventListener("keydown",K,!0)}}},N=(P,z,Z,ue,O,$,ge="center")=>{P.font=`700 ${O}px "Segoe UI",system-ui,sans-serif`,P.textAlign=ge,P.fillStyle=$,P.fillText(z,Z,ue)};function k(){let Z,ue,O,$,ge,te,oe,Ie=0,K,de=()=>Wm("yk-ninja",0),le=()=>{Z=190,ue=0,O=230,$=0,te=!1,oe=0,K=[],ge=[{x:0,w:700,y:220,r:0}]};le(),D("Neon Ninja",Mt?"Dokun: z\u0131pla. Havada bir daha dokun: takla at.":"Bo\u015Fluk ya da t\u0131k: z\u0131pla. Havada bir daha: takla at.",640,320,(J,Oe)=>{Ie+=Oe;let Ue=J.createLinearGradient(0,0,0,320);Ue.addColorStop(0,"#120b2b"),Ue.addColorStop(1,"#4a1450"),J.fillStyle=Ue,J.fillRect(0,0,640,320),J.fillStyle="#ffd9a0",J.beginPath(),J.arc(520,70,32,0,7),J.fill();for(let se=0;se<2;se++)for(let Ce=0;Ce<14;Ce++){let I=70+se*20,bt=((Ce*I-$*(2+se*4))%(14*I)+14*I)%(14*I)-I,Je=60+(Ce*73+se*31)%90;J.fillStyle=["#1d1240","#2a1552"][se],J.fillRect(bt,320-Je-40+se*30,I-8,Je+60),J.fillStyle=["#38e0ff55","#ff4fa055"][se];for(let ct=0;ct<3;ct++)J.fillRect(bt+10+(Ce*17+ct*19)%(I-26),320-Je-25+se*30+ct*20,7,9)}if(!te){O+=Oe*7,$+=Oe*O/23;for(let Ce of ge)Ce.x-=O*Oe;for(;ge[0].x+ge[0].w<-20;)ge.shift();let se=ge.at(-1);for(;se.x+se.w<840;){let Ce={x:se.x+se.w+ni(70,95+O*.22),w:ni(170,380),y:Math.max(170,Math.min(265,se.y+ni(-45,45))),r:Math.random()*4|0};Math.random()<.5&&Ce.w>220&&(Ce.engel=ni(110,Ce.w-60)),ge.push(Ce),se=Ce}ue+=1150*Oe,Z+=ue*Oe;for(let Ce of ge)120>Ce.x-6&&104<Ce.x+Ce.w&&(Z>=Ce.y&&Z-ue*Oe<=Ce.y+12?(Z=Ce.y,ue=0,oe=0):Z>Ce.y+12&&(te=!0),Ce.engel&&Math.abs(Ce.x+Ce.engel-112)<15&&Z>Ce.y-24&&(te=!0));Z>360&&(te=!0),te&&(r.play("hurt"),$>de()&&qm("yk-ninja",$|0))}for(let se of ge){let Ce=["#ff4fa0","#38e0ff","#ffc44d","#7dff9a"][se.r];J.fillStyle="#0c0a18",J.fillRect(se.x,se.y,se.w,320),J.fillStyle=Ce,J.fillRect(se.x,se.y,se.w,4);for(let I=se.x+18;I<se.x+se.w-14;I+=30)J.fillStyle=(I-se.x|0)%4<2?Ce+"88":"#ffffff18",J.fillRect(I,se.y+26,13,17);se.engel&&(J.fillStyle="#ff3b30",J.beginPath(),J.moveTo(se.x+se.engel-13,se.y),J.lineTo(se.x+se.engel,se.y-30),J.lineTo(se.x+se.engel+13,se.y),J.fill())}J.save(),J.translate(112,Z),oe===2&&J.rotate(Ie*16),J.fillStyle="#f4f4f8",J.fillRect(-7,-34,14,12),J.fillStyle="#e0223a",J.fillRect(-8,-30,16,4),J.fillRect(-26-Math.sin(Ie*20)*3,-31,19,4),J.fillStyle="#6f78d8",J.fillRect(-8,-22,16,14);let nt=Math.sin(Ie*22)*7;J.fillRect(-6+nt*.6,-9,5,9),J.fillRect(2-nt*.6,-9,5,9),J.restore(),N(J,`${$|0} m`,18,32,22,"#fff","left"),N(J,`rekor ${de()} m`,622,32,16,"#ffffffaa","right"),te&&(J.fillStyle="#000a",J.fillRect(0,0,640,320),N(J,`${$|0} metre ko\u015Ftun`,640/2,145,34,"#fff"),N(J,"Yeniden ba\u015Flamak i\xE7in bas",640/2,185,18,"#ffc44d"))},()=>{if(te){le();return}oe<2&&(ue=oe?-390:-440,oe++,r.play("dodge"))})}function G(){let ue=.5769230769230769,O=[],$=[0,2,4,7,9,7,4,2,0,4,7,12,9,7,4,7,9,12,14,12,9,7,4,2,4,7,4,2,0,2,0,-3],ge=$.length*2,te=-2.4,oe=0,Ie=0,K=0,de="",le=0,xe=!1,J=0,Oe=["Ya\u011Fmur d\xFC\u015Fer k\u0131y\u0131ya","fenerler yanar yolda","be\u015Fimiz bir masada","sabah olmas\u0131n daha"];for(let se=0;se<ge;se++){let Ce=392*2**($[se%$.length]/12);O.push({t:se*ue,f:Ce,k:(se*7+(se>>2))%3===0?1:0,var:se%4!==3||se%8===7,d:0}),se%8===6&&O.push({t:(se+.5)*ue,f:Ce*1.5,k:1,var:!0,d:0})}O.sort((se,Ce)=>se.t-Ce.t);let Ue=O.filter(se=>se.var).length;D("Emre Karaoke",Mt?"K\u0131rm\u0131z\u0131da sola, mavide sa\u011Fa dokun.":"K\u0131rm\u0131z\u0131: D ya da F. Mavi: J ya da K. Nota halkaya gelince bas.",640,300,(se,Ce)=>{te+=Ce,le-=Ce,se.fillStyle="#160a26",se.fillRect(0,0,640,300);for(let I=0;I<5;I++)se.fillStyle=["#ff4fa0","#38e0ff","#ffc44d","#a06bff","#7dff9a"][I]+"22",se.beginPath(),se.moveTo(60+I*130,0),se.lineTo(60+I*130+Math.sin(te*1.3+I)*120-60,300),se.lineTo(60+I*130+Math.sin(te*1.3+I)*120+60,300),se.fill();for(;J*ue<te+.02&&J<ge&&te>-.1;)r.c&&(r.tone(J%4?98:65,.16,.16,"triangle"),J%2&&r.hit(6e3,4e3,.04,.06)),J++;se.fillStyle="#ffffff10",se.fillRect(0,128,640,74),se.strokeStyle="#fff",se.lineWidth=3,se.beginPath(),se.arc(110,165,31,0,7),se.stroke();for(let I of O){if(I.d||!I.var)continue;let bt=110+(I.t-te)*235;if(te-I.t>.17){I.d=-1,Ie=0,de="ka\xE7t\u0131",le=.4;continue}if(bt>680)break;se.fillStyle=I.k?"#38b6ff":"#ff4a5a",se.beginPath(),se.arc(bt,165,25,0,7),se.fill(),se.strokeStyle="#fff",se.lineWidth=3,se.stroke()}if(N(se,Oe[Math.max(0,Math.floor(te/ue/8))%4],640/2,250,24,"#fff"),N(se,`${oe}`,20,38,26,"#fff","left"),Ie>3&&N(se,`${Ie} seri`,620,38,20,"#ffc44d","right"),le>0&&N(se,de,110,112,18,de==="ka\xE7t\u0131"?"#ff8f8f":"#b6ffcf"),te<0&&N(se,`${Math.ceil(-te*104/60)}`,640/2,100,54,"#ffc44d"),te>ge*ue+.8){if(!xe){xe=!0;let I=oe/(Ue*100);K=I,r.play("level");for(let bt of i.dost)s(bt,bi(I>.7?["Bravo reis!","Sesine sa\u011Fl\u0131k!","Bir daha!"]:["Olsun, e\u011Flendik.","Mikrofonu bana ver.","Kulaklar\u0131m!"]))}se.fillStyle="#000b",se.fillRect(0,0,640,300),N(se,K>.85?"Salon ayakta!":K>.6?"G\xFCzel s\xF6yledin":K>.3?"Fena de\u011Fil":"Kom\u015Fular \u015Fik\xE2yet\xE7i",640/2,135,38,"#fff"),N(se,`${oe} puan`,640/2,180,22,"#ffc44d")}},se=>{if(xe||te<-.2)return;let Ce=O.find(bt=>bt.var&&!bt.d&&Math.abs(bt.t-te)<.15);if(!Ce)return;let I=Math.abs(Ce.t-te);if(Ce.k!==se){Ce.d=-1,Ie=0,de="yanl\u0131\u015F",le=.4;return}Ce.d=1,Ie++,oe+=I<.06?100:60,de=I<.06?"s\xFCper":"iyi",le=.4,r.tone(Ce.f,.42,.13,"triangle"),r.tone(Ce.f*2,.22,.03,"sine")})}function H(){let Z=0,ue=0,O=0,$=-1,ge=0;D("Sumo: Yi\u011Fit ve Doruk",Mt?"S\u0131rayla sola ve sa\u011Fa h\u0131zl\u0131 h\u0131zl\u0131 dokun.":"S\u0131rayla F ve J tu\u015Flar\u0131na h\u0131zl\u0131 h\u0131zl\u0131 bas.",640,300,(oe,Ie)=>{ue+=Ie,!O&&ue>1.6&&(ge+=(-(.36+.16*Math.sin(ue*2.3))-ge*2.2)*Ie,Z+=ge*Ie,Z>1&&(O=1,r.play("boom"),s(i.dost[3],"Aya\u011F\u0131m kayd\u0131, say\u0131lmaz!")),Z<-1&&(O=-1,r.play("boom"),s(i.dost[3],"\u015Eampiyon Doruk!"))),oe.fillStyle="#d9c39a",oe.fillRect(0,0,640,300),oe.strokeStyle="#8a6a35",oe.lineWidth=14,oe.beginPath(),oe.ellipse(640/2,205,250,70,0,0,7),oe.stroke();let K=640/2+Z*205,de=Math.sin(ue*18)*3;for(let[le,xe,J]of[[-1,"#b8202c","#eee"],[1,"#2f4b2c","#2a1a10"]])oe.save(),oe.translate(K+le*42,200+(le>0?de:-de)),oe.fillStyle="#e0ac84",oe.beginPath(),oe.ellipse(0,-48,42,48,-le*.25,0,7),oe.fill(),oe.beginPath(),oe.arc(-le*14,-104,21,0,7),oe.fill(),oe.fillStyle=J,oe.beginPath(),oe.arc(-le*14,-110,20,3.1,6.3),oe.fill(),oe.fillStyle=xe,oe.fillRect(-38,-30,76,17),oe.fillStyle="#e0ac84",oe.fillRect(-27,-12,20,34),oe.fillRect(8,-12,20,34),oe.fillRect(-le*48-14,-72,34,15),oe.restore();oe.fillStyle="#0003",oe.fillRect(120,268,400,12),oe.fillStyle="#b8202c",oe.fillRect(120,268,200+Z*200,12),N(oe,"Yi\u011Fit",88,280,17,"#5a1018"),N(oe,"Doruk",552,280,17,"#1e331c"),ue<1.6&&N(oe,ue<.9?"Haz\u0131r...":"Hakkeyoi!",640/2,60,40,"#7a1018"),O&&N(oe,O>0?"Doruk halkan\u0131n d\u0131\u015F\u0131nda!":"Doruk seni d\u0131\u015Far\u0131 att\u0131",640/2,55,32,"#7a1018")},oe=>{O||ue<1.6||oe!==$&&(ge+=.115,$=oe,Math.random()<.4&&r.play("hit"))})}function Q(){let P=Wm("yk-figur",[]),z=Math.random()<.06?11:Math.random()*11|0,Z=!P.includes(z);Z&&(P.push(z),qm("yk-figur",P)),r.play("item");let[ue,O]=ih[z];C("Ga\xE7apon",`<div class="figur yeni">${ue}</div><h3 style="text-align:center">${O}${Z?"":" (sende vard\u0131)"}</h3><div class="raf">${ih.map(($,ge)=>`<span title="${P.includes(ge)?$[1]:"hen\xFCz \xE7\u0131kmad\u0131"}" class="${P.includes(ge)?"":"yok"}">${P.includes(ge)?$[0]:"?"}</span>`).join("")}</div><p class="note">${P.length} / ${ih.length} fig\xFCr. ${P.length===ih.length?"Koleksiyon tamam!":""}</p><button class="go" id="bir">Bir daha \xE7evir</button>`),Ro("bir").onclick=Q}function q(){let[P,z]=bi(Zv);[523,659,784].forEach((Z,ue)=>setTimeout(()=>r.c&&r.ring(Z,1.4,.05),ue*170)),C("Tap\u0131nak fal\u0131",`<div class="fal"><b>${P}</b><p>${z}</p></div><p class="note">Zili \xE7ald\u0131n, k\xE2\u011F\u0131d\u0131 \xE7ektin.</p>`)}async function he(){let P=Ro("hud"),z=t.pos,Z=t.dir;t.dir=Math.PI,e.topla(),i.dost.forEach((le,xe)=>{let[J,Oe]=l(z.x+[-1,1,-2,2][xe]*.95,z.y+[0,0,.25,.25][xe]);le.pos.set(J,Oe,c(J,Oe)),le.dir=Math.PI,le.vel.set(0,0,0)}),S.poz=1.2,a.toast("K\u0131p\u0131rdamay\u0131n... \xFC\xE7, iki, bir!"),await Nd(800),o.light(z.clone().add(new F(0,-2.4,1.9)),16774374,34,1.2),await Nd(120),o.draw();let ue=Ro("c"),O=document.createElement("canvas"),$=Math.min(ue.width,ue.height*1.25),ge=$/1.25;O.width=1e3,O.height=940;let te=O.getContext("2d");te.fillStyle="#f7f4ec",te.fillRect(0,0,1e3,940);let oe=i.scr(z.x,z.y,z.z+1),Ie=Math.max(0,Math.min(ue.width-$*.62,oe[0]/innerWidth*ue.width-$*.31)),K=Math.max(0,Math.min(ue.height-ge*.62,oe[1]/innerHeight*ue.height-ge*.34));te.drawImage(ue,Ie,K,$*.62,ge*.62,40,40,920,736),te.fillStyle="#2a2622",te.font='700 44px "Segoe UI",system-ui,sans-serif',te.fillText(o.zone==="tokyo"?"Tokyo gecesi":"Ya\u011Fmur K\u0131y\u0131s\u0131",44,858),te.font='26px "Segoe UI",system-ui,sans-serif',te.fillStyle="#7a7268",te.fillText("Yi\u011Fit, Deniz, Demir, Emre, Doruk",46,900);let de=O.toDataURL("image/jpeg",.92);o.flash=1,r.play("ui"),S.poz=0,t.dir=Z,await Nd(250),C("Foto\u011Fraf",`<img src="${de}" alt="Be\u015Finizin foto\u011Fraf\u0131" style="width:100%;display:block"><a class="go" style="text-align:center;text-decoration:none" download="yagmur-kiyisi.jpg" href="${de}">Foto\u011Fraf\u0131 kaydet</a>`)}function Y(){let P=bi($v);r.play("break"),a.toast(`Otomattan ${P} \xE7\u0131kt\u0131.`,"g"),Math.random()<.5&&s(bi(i.dost),bi(["Bana da al!","Bir yudum versene.","Ondan ben de istiyorum.","Jeton bende."]))}function ee(){let P=bi(["\xFC\xE7gen onigiri","yumurtal\u0131 sandvi\xE7","kavunlu ekmek","s\u0131cak nikuman","\xE7ilekli mochi"]);r.play("item"),a.toast(`Marketten be\u015F tane ${P} ald\u0131n, da\u011F\u0131tt\u0131n.`,"g"),i.dost.forEach((z,Z)=>setTimeout(()=>s(z,["Eyvallah!","Sa\u011F ol reis.","Ac\u0131km\u0131\u015Ft\u0131m ya.","Bir tane daha?"][Z]),300+Z*500))}S.yakin=P=>{let z=o.map.poi;if(!b){for(let Z of z.ramen||[])P(Z[0],Z[1]-.5,2.1,"Otur, bir \u015Feyler ye",()=>w(Z));for(let Z of z.otomat||[])P(Z[0],Z[1],1.3,"\u0130\xE7ecek al",Y);z.oyun&&P(z.oyun[0],z.oyun[1],3,"Neon Ninja oyna",k),z.gacha&&P(z.gacha[0],z.gacha[1],2,"Ga\xE7apon \xE7evir",Q),z.karaoke&&P(z.karaoke[0],z.karaoke[1],1.9,"Karaokeye gir",G),z.market&&P(z.market[0],z.market[1],1.9,"Markete u\u011Fra",ee),z.tapinak&&P(z.tapinak[0],z.tapinak[1],1.8,"Zili \xE7al, fal \xE7ek",q),z.foto&&P(z.foto[0],z.foto[1],1.8,"Foto\u011Fraf \xE7ekilin",he),z.kaplica&&P(z.kaplica[0],z.kaplica[1]-z.kaplica[2]*.74,1.9,"Kapl\u0131caya gir",()=>v(z.kaplica)),z.sumo&&P(z.sumo[0],z.sumo[1],2.8,"Doruk ile sumo yap",H),z.hanami&&P(z.hanami[0],z.hanami[1]-1.1,2.2,"A\u011Fac\u0131n alt\u0131na oturun",()=>x(z.hanami)),z.zen&&P(z.zen[0],z.zen[1],1.9,"Meditasyon yap",()=>M(z.zen))}};let ye=[[-30,7.5,29,7.5],[-29,6.7,30,6.7],[-28,-13,20,-13],[-29,-14.4,29,-14.4],[-5.4,-4.6,5.4,6.8],[5.4,-4.6,-5.4,6.8],[-6.6,-4.8,-6.6,6.8],[6.6,-4.8,6.6,6.8],[-3.6,7.2,3.6,7.2],[-29,-5,29,-5]],Le=new ys(.62,.3,10,1,!0),Ye=[12726336,15262940,3100554,3816004,14196794,6965914];return S.kur=P=>{if(b=null,g=[],P!=="tokyo")return;let z=Mt?6:16;for(let Z=0;Z<z;Z++){let ue=ye[Z%ye.length],O=Math.random(),$=e.yayaYap(["kadin","koylu","tuccar"][Z%3]),[ge,te]=l(ue[0]+(ue[2]-ue[0])*O,ue[1]+(ue[3]-ue[1])*O);if($.pos.set(ge,te,c(ge,te)),Object.assign($,{ad:"",yaya:!0,folk:!0,home:[ge,te],face:0,hp:1e9,max:1e9,say:0,hiz:ni(1.1,1.6),h:ue,yon:Math.random()<.5?1:0,dur:0}),Z%3!==1){let oe=new sn({color:Ye[Z%6],roughness:.5,side:qt}),Ie=new Qe(Le,oe),K=new Qe(new Ln(.012,.012,.95,5),new sn({color:2236970}));Ie.rotation.x=Math.PI/2,Ie.position.set(.1,.05,2.12),K.rotation.x=Math.PI/2,K.position.set(.1,.05,1.72),$.root.add(Ie,K),$.sems=[Ie,K,oe]}$.update(.016,{wind:e.wind}),i.folk.push($),g.push($)}},S.yaya=(P,z)=>{P.say-=z;let Z=P.yon?[P.h[2],P.h[3]]:[P.h[0],P.h[1]],ue=Z[0]-P.pos.x,O=Z[1]-P.pos.y,$=lr(ue,O),ge=lr(t.pos.x-P.pos.x,t.pos.y-P.pos.y);$<.8&&(P.yon^=1,Math.random()<.6&&(P.h=bi(ye.filter(le=>Math.min(lr(le[0]-P.pos.x,le[1]-P.pos.y),lr(le[2]-P.pos.x,le[3]-P.pos.y))<4).concat([P.h])))),ge<1.6&&P.say<-9&&Math.random()<z&&(P.line=bi(Qv),P.say=2.6);let te=ue/($||1),oe=O/($||1);for(let le of[t,...i.dost,...g])if(le!==P){let xe=P.pos.x-le.pos.x,J=P.pos.y-le.pos.y,Oe=lr(xe,J);Oe<1&&Oe>.01&&(te+=xe/Oe*(1-Oe)*1.6-oe*.25,oe+=J/Oe*(1-Oe)*1.6+te*.25)}let Ie=lr(te,oe)||1;P.vel.x+=(te/Ie*P.hiz-P.vel.x)*Math.min(1,z*5),P.vel.y+=(oe/Ie*P.hiz-P.vel.y)*Math.min(1,z*5),d(P,p(P.vel.x,P.vel.y),6,z);let K=P.pos.x,de=P.pos.y;u(P,z),P.dur=lr(P.pos.x-K,P.pos.y-de)<P.hiz*z*.3?P.dur+z:0,P.dur>1.2&&(P.dur=0,P.yon^=1)},S.kare=P=>{let z=o.map.poi,Z=t.pos,ue=(O,$)=>Math.abs(O-Z.x)<13&&Math.abs($-Z.y)<12;if(_-=P,_<0){_=.11;let O=($,ge,te,oe=1)=>n({x:$,y:ge,z:te,vx:ni(-.12,.12),vy:ni(-.05,.1),vz:ni(.3,.6),drag:.4,s0:.1*oe,s1:.42*oe,r:.5,gr:.5,b:.52,a:.16,add:0,max:ni(1.2,2.4)});for(let $ of z.ramen||[])ue(...$)&&O($[0]+ni(-1.5,1.5),$[1]+1.1,1.3);if(z.kaplica&&ue(z.kaplica[0],z.kaplica[1]))for(let $=0;$<2;$++){let ge=ni(0,6.3),te=Math.sqrt(Math.random())*z.kaplica[2]*.8;O(z.kaplica[0]+Math.cos(ge)*te,z.kaplica[1]+Math.sin(ge)*te*.7,c(...z.kaplica)+.3,1.7)}}if(b){if(b.t+=P,b.tip==="kaplica")for(let O of[t,...i.dost])O.batik=.34;(b.laf-=P)<0&&(b.laf=ni(5,10),s(bi(i.dost),bi(b.sozler)))}},S}var xt=i=>document.getElementById(i),ft=Math.hypot,Kt=(i,e)=>Math.atan2(-i,e),zd=i=>new Promise(e=>setTimeout(e,i)),ie=new eh(xt("c"),Ht),pt=new th(Ht);ie.touch&&document.body.classList.add("t");var ve={E:ie,snd:pt,P:km(),D:Rd,mobs:[],folk:[],dost:[],shots:[],prompt:"",boss:null,time:0,hero:null,fight:0,scr:(i,e,t)=>ie.screen({x:i,y:e,z:t}),seen:()=>!0},_n=!1,vn=!1,B,ah=[],Cs=[],qn=0,Hd=0,bn=0,hr=0,dr=!1,Km=0,fr=!1,yn=()=>ve.P,qd={x:-.9,y:-.4},fa=(i,e)=>{let t=ie.map.grid,n=Math.round((i-t.x0)/t.st),s=Math.round((e-t.y0)/t.st);return n<0||s<0||n>=t.nx||s>=t.ny?-1:s*t.nx+n},ls=(i,e)=>{let t=fa(i,e);return t>=0&&ie.map.grid.ok[t]==="1"&&!Cs.some(n=>n.solid&&ft(n.x-i,n.y-e)<n.solid)},tg=(i,e)=>{let t=fa(i,e);return t<0?0:+ie.map.grid.sf[t]};function Ot(i,e){let t=ie.map.grid,n=ti((i-t.x0)/t.st,0,t.nx-1.001),s=ti((e-t.y0)/t.st,0,t.ny-1.001),r=n|0,a=s|0,o=n-r,l=s-a,c=t.h,h=a*t.nx+r;return(c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+t.nx]*(1-o)+c[h+t.nx+1]*o)*l}var Mn=(i,e)=>{for(let t=0;t<30;t+=t<6?.25:1)for(let n=0;n<6.28;n+=.4){let s=i+Math.cos(n)*t,r=e+Math.sin(n)*t;if(ls(s,r))return[s,r]}return[i,e]},jm=(i,e)=>{let t=Math.ceil(ft(i.x-e.x,i.y-e.y)/.4),n=0;for(let s=1;s<t;s++)(fa(i.x+(e.x-i.x)*s/t,i.y+(e.y-i.y)*s/t)<0||!+ie.map.grid.ok[fa(i.x+(e.x-i.x)*s/t,i.y+(e.y-i.y)*s/t)])&&n++;return n<3},yi=i=>ie.emit(i),pr=(i,e)=>{for(let t=0;t<i;t++)yi(e(t))},Xd=(i,e,t)=>{Ht.kan&&pr(t,()=>{let n=e+Se(-.7,.7),s=Se(1,4);return{x:i.x,y:i.y,z:i.z+Se(.8,1.3),vx:-Math.sin(n)*s,vy:Math.cos(n)*s,vz:Se(.4,2.4),g:9.5,drag:1.2,s0:Se(.015,.04),s1:.03,r:.2,gr:.01,b:.01,a:.95,add:0,max:Se(.5,1.4),floor:Ot(i.x,i.y)+.02}})},oh=(i,e=3,t=1.7,n=.7,s=20)=>pr(s,()=>({x:i.x,y:i.y,z:i.z,vx:Se(-3,3),vy:Se(-3,3),vz:Se(.5,4),g:9,s0:.02,s1:.004,r:e,gr:t,b:n,max:Se(.15,.5)})),Lo=(i,e,t,n,s,r=.5,a=.8)=>yi({x:i.x,y:i.y,z:i.z+.08,s0:e*.25,s1:e,r:t,gr:n,b:s,a,add:3,max:r}),Po=i=>i.pos.clone().add(xi(0,0,1.1*i.spec.scale)),Kd=i=>{let e=new At;for(let[t,n=0,s=0,r=0]of i){let a=Eo.esya[t].clone();a.position.set(n,s,r),a.traverse(o=>{o.isMesh&&(o.material=Kd.m[o.material.name]||=Ld(o.material.name))}),e.add(a)}return e};Kd.m={};async function Ps(i,e,t){let n=ie.zone;B.state==="sit"&&ma(),vn=!0,xt("veil").style.opacity=1,!t&&(i==="tokyo"||n==="tokyo")&&pt.play("tren"),await zd(t?50:650);for(let o of[...ve.mobs,...ve.folk])o.dispose();for(let o of Cs)ie.scene.remove(o.o);ve.mobs=[],ve.folk=[],ve.shots.forEach(o=>o.o&&ie.scene.remove(o.o)),ve.shots=[],Cs=[],ve.boss=null,ie.lights.length=0,await ie.loadZone(i),yn().zone=i;let s=ie.map.poi,[r,a]=Mn(...e||s.start);B.pos.set(r,a,Ot(r,a)),B.vel.set(0,0,0),B.wrap.ready=!1,B.go("idle"),s.barrel.forEach(([o,l])=>{[o,l]=Mn(o,l);let c=Kd([["fici"]]);c.position.set(o,l,Ot(o,l)),c.rotation.z=o*7,ie.scene.add(c),Cs.push({k:"barrel",x:o,y:l,o:c,solid:.5,hp:1})}),ah=s.spawn.flatMap(o=>Array.from({length:o.n},()=>({k:o.k,x:o.x,y:o.y,r:o.r,dead:o.k==="reis"&&yn().boss?1e9:0,f:null}))),s.gul&&ah.push({k:"gul",x:s.gul[0],y:s.gul[1],r:.1,dead:0,f:null}),No(),s.npc.forEach(o=>{let l=new rs(ie.scene,Dd[o.k==="koylu"&&o.n==="Zeynep"?"kadin":o.k]),[c,h]=Mn(o.x,o.y);l.pos.set(c,h,Ot(c,h)),Object.assign(l,{dir:o.r,home:[c,h],face:o.r,ad:o.n,job:o.k,hp:70,max:70,folk:!0,say:0,wander:0}),l.update(.016,{wind:qd}),ve.folk.push(l)}),Fo.kur(i),No(),jd(),await ie.ready(),xt("veil").style.opacity=0,vn=!1,_n&&!t&&_t.banner(...i==="magara"?["K\xF6r Kuyu Ma\u011Faras\u0131"]:i==="tokyo"?["Tokyo","Gece uzun, acele yok"]:["Ya\u011Fmur K\u0131y\u0131s\u0131"]),Is()}var eM=()=>[Math.max(0,ie.map.sw/2-ie.viewW/2-.1),Math.max(0,ie.map.sh/2-ie.viewH/2-.1)],ng=()=>{let[i,e]=eM(),t=B.pos;return[ti(t.x+B.vel.x*.25,-i,i),ti(t.y*rn.y+(t.z+.8)*rn.z+B.vel.y*.18,-e,e)]},jd=()=>{let[i,e]=ng();ie.focus.set(i,e)},Is=()=>{ve.noSave||!_n||B.state==="dead"||(yn().pos=[+B.pos.x.toFixed(2),+B.pos.y.toFixed(2)],Um(yn()))};ve.applyOpt=()=>{pt.apply(),ie.gun(),ie.resize(),_t.scale()};var tM=()=>[...ve.mobs,...ve.folk].filter(i=>i.state!=="dead"&&!i.yaya);function lh(i,e,t={}){if(i.state==="dead")return;let n=i.spec,s=t.dir??Kt(i.pos.x-B.pos.x,i.pos.y-B.pos.y),r=e,a=Math.random()<ve.D.crit;if(n.shield&&!t.magic&&!t.brk&&!i.busy()&&Math.abs(Vn(i.dir,s+Math.PI))<1.1&&Math.random()<.8){pt.play("block"),oh(Po(i).lerp(Po(B),.35),3,2,1,8),i.vel.set(-Math.sin(s)*1.2,Math.cos(s)*1.2,0),_t.num(i.pos,"Savu\u015Fturdu","#b8c4d0"),i.angry=!0;return}if(i.ice>0&&!t.cold&&(r*=2,a=!0,i.ice=0,pt.play("ice"),oh(Po(i),.8,2,3,26),i.state==="frozen"&&i.go("hurt")),i.state==="stun"&&(r*=2.2,a=!0),a&&(r*=1.6),r=Math.round(r*Se(.9,1.1)),i.hp-=r,i.flash=1,i.angry=!0,qn=6,_t.num(i.pos,String(r),a?"#ffcf4a":"#fff",a),!t.dot){Xd(i.pos,s,a?18:10);let o=(t.push||1)/(1+n.scale*(n.poise||0)*.3);i.vel.set(-Math.sin(s)*o*2.4,Math.cos(s)*o*2.4,0)}if(i.folk&&!i.scared){i.scared=!0;for(let o of ve.folk)ft(o.pos.x-i.pos.x,o.pos.y-i.pos.y)<9&&(o.flee=9)}if(i.hp<=0)return nM(i);i.poi=(i.poi||0)+(t.poise??(t.dot?0:1)),!t.dot&&i.poi>(n.poise||0)&&!["stun","frozen"].includes(i.state)&&(i.poi=0,i.go("hurt"))}function nM(i){i.go("dead"),i.burn=i.ice=0,pt.play("kill");let e=i.spec;if(i.folk){i.back=60;return}yn().kills++,i.sp&&(i.sp.dead=e.geri||(e.boss?1e9:75),i.sp.f=null),e.boss&&(e.geri||(yn().boss=!0),ve.boss=null,_t.banner(`${e.ad} devrildi`,e.geri?"Hep beraber hallettiniz":""),e.geri&&ve.dost.forEach((t,n)=>setTimeout(()=>da(t,["Bitti bu i\u015F!","Krali\xE7e devrildi!","Helal olsun hepimize.","Ate\u015Fin ba\u015F\u0131na ge\xE7elim mi?"][n]),700+n*900)),pt.play("level"),Hd=.35,ie.shake=.5,Is())}function Yd(i,e,t={}){if(B.state==="dead"||B.state==="sit"||vn)return;let n=Kt(B.pos.x-e.x,B.pos.y-e.y);if(B.state==="dodge"&&B.st<.4)return void(B.missed||(B.missed=!0,_t.num(B.pos,"Ka\xE7t\u0131n","#bfe6a8")));if(B.state==="guard"&&Math.abs(Vn(B.dir,n+Math.PI))<1.25){let r=B.st<.26,a=Po(B).lerp(xi(e.x,e.y,B.pos.z+1.1),.3);if(r)return pt.play("parry"),oh(a),ie.light(a,12574975,30,.22),ie.shake=.12,_t.num(B.pos,"Savu\u015Fturdun","#ffe07a",1),t.src&&(t.src.go("stun",{stunT:t.src.spec.boss?1.3:2}),t.src.poi=0),"parry";pt.play("block"),oh(a,3,1.7,.7,8),i*=.2}let s=Math.max(1,Math.round(i*ve.D.red*Se(.9,1.1)));yn().hp=Math.max(1,yn().hp-s),B.flash=1,qn=6,_t.num(B.pos,"-"+s,"#ff7a6a"),pt.play("hurt"),Xd(B.pos,n,7),yn().hp<=0&&(yn().hp=0,B.go("dead"),pt.play("kill"),_t.banner("Yere d\xFC\u015Ft\xFCn"))}function iM(i){Cs.splice(Cs.indexOf(i),1),ie.scene.remove(i.o),pt.play("break");let e=Ot(i.x,i.y);pr(22,()=>({x:i.x,y:i.y,z:e+Se(.1,.8),vx:Se(-3,3),vy:Se(-3,3),vz:Se(1,4),g:10,s0:Se(.03,.08),s1:.04,r:.16,gr:.09,b:.045,a:1,add:0,max:Se(.5,1.2),floor:e+.03}))}function Jd(i,e){let t=ki[i.sw],n=i.slow||1,s=t.wind*n,r=t.cut*n,a=i===B;if(i.st>=s&&!i.wh){i.wh=!0,pt.play("swing");let o=t.spin?0:a?2.6:1.7;i.vel.x-=Math.sin(i.dir)*o,i.vel.y+=Math.cos(i.dir)*o}if(i.st>s+r*.25&&i.st<s+r+.06){let o=t.reach*(a?i.sw===2?1.9:1.45:.55+i.spec.scale*.42+(i.spec.weapon==="great"?.5:0));for(let l of e){if(l.state==="dead"||i.hits.has(l))continue;let c=l.pos.x-i.pos.x,h=l.pos.y-i.pos.y;if(ft(c,h)<o+.15&&Math.abs(Vn(i.dir,Kt(c,h)))<(a?i.sw===2?3.2:t.arc*1.35:t.arc)){if(i.hits.add(l),a)lh(l,t.dmg*ve.D.mul,{push:t.push*(i.sw===2?3:1.5),brk:i.sw===2||Math.random()<.6,poise:i.sw===2?6:1.2}),pt.play("hit"),ie.shake=Math.max(ie.shake,t.dmg>20?.2:.1);else if(i.dost)lh(l,i.spec.dmg*Se(.9,1.2)*(i.sw===2?1.5:1),{dir:Kt(c,h),push:1.6,brk:!0,poise:2}),pt.play("hit");else if(og(l,i.spec.dmg*i.pw*(i.sw===2?1.35:1),i.pos,{src:i})==="parry")return!0}}if(a)for(let l of[...Cs])l.k==="barrel"&&ft(l.x-i.pos.x,l.y-i.pos.y)<o&&(t.spin||Math.abs(Vn(i.dir,Kt(l.x-i.pos.x,l.y-i.pos.y)))<t.arc)&&iM(l)}return i.st>s+r+t.rec*n}var Do=(i,e)=>{i.swing(e),i.hits=new Set,i.wh=!1,i.slam=!1};function Ym(){if(!Bi.on||ie.touch){let t=ig(9);return t?Kt(t.pos.x-B.pos.x,t.pos.y-B.pos.y):B.dir}let i=ie.focus.x+(Bi.x/innerWidth-.5)*ie.viewW,e=ie.focus.y-(Bi.y/innerHeight-.5)*ie.viewH;return Kt(i-B.pos.x,(e-(B.pos.z+.8)*rn.z)/rn.y-B.pos.y)}var ig=(i,e=null,t=1.3)=>{let n=null,s=1e9;for(let r of ve.mobs){if(r.state==="dead")continue;let a=ft(r.pos.x-B.pos.x,r.pos.y-B.pos.y);if(a>i)continue;let o=a+(e===null?0:Math.abs(Vn(e,Kt(r.pos.x-B.pos.x,r.pos.y-B.pos.y)))*t*2);o<s&&(s=o,n=r)}return n},sM=new Ln(.012,.012,.7,5),rM=new sn({color:10123850,roughness:.9});function aM(i){let e=i.dir+Se(-.05,.05),t=new Qe(sM,rM);t.rotation.z=e,ie.scene.add(t),ve.shots.push({k:"arrow",p:Po(i).add(xi(-Math.sin(e)*.6,Math.cos(e)*.6,.2)),v:xi(-Math.sin(e)*12,Math.cos(e)*12,-.5),life:1.4,o:t,dmg:i.spec.dmg*i.pw,src:i}),pt.play("arrow")}function oM(i){for(let e of[...ve.shots]){e.p.addScaledVector(e.v,i),e.life-=i;let t=e.life<=0,n=fa(e.p.x,e.p.y),s=n<0||ie.map.grid.ok[n]==="0"&&e.p.z<Ot(e.p.x,e.p.y)+.1;e.o.position.copy(e.p),ft(B.pos.x-e.p.x,B.pos.y-e.p.y)<.42&&B.state!=="dead"&&B.state!=="dodge"&&(Yd(e.dmg,e.src.pos),t=!0),s&&(t=!0),t&&(ve.shots.splice(ve.shots.indexOf(e),1),e.o&&ie.scene.remove(e.o))}}var Oi=(i,e,t,n)=>{i.dir+=Vn(i.dir,e)*(1-Math.exp(-t*n))};function an(i,e){ls(i.pos.x,i.pos.y)||([i.pos.x,i.pos.y]=Mn(i.pos.x,i.pos.y));let t=i.pos.x+i.vel.x*e,n=i.pos.y+i.vel.y*e;if(ls(t,n))i.pos.x=t,i.pos.y=n;else if(ls(t,i.pos.y))i.pos.x=t,i.vel.y*=.2;else if(ls(i.pos.x,n))i.pos.y=n,i.vel.x*=.2;else{let s=ft(i.vel.x,i.vel.y),r=Math.atan2(i.vel.y,i.vel.x),a=!1;for(let o of[.6,-.6,1.1,-1.1]){let l=i.pos.x+Math.cos(r+o)*s*e*.7,c=i.pos.y+Math.sin(r+o)*s*e*.7;if(ls(l,c)){i.pos.x=l,i.pos.y=c,a=!0;break}}a||i.vel.multiplyScalar(.1)}fa(i.pos.x,i.pos.y)<0&&([i.pos.x,i.pos.y]=Mn(...i.home||ie.map.poi.start)),i.pos.z=cn(i.pos.z,Ot(i.pos.x,i.pos.y),16,e)}function lM(i){let e=B,t=yn(),n=ve.D,s=_n&&!vn;fr&&bn<.05&&(bn=.1),bn-=i,hr-=i;let r=(un.KeyD||un.ArrowRight?1:0)-(un.KeyA||un.ArrowLeft?1:0)+ii.x,a=(un.KeyW||un.ArrowUp?1:0)-(un.KeyS||un.ArrowDown?1:0)+ii.y,o=ft(r,a);o>1&&(r/=o,a/=o),s||(r=a=0);let l=ft(r,a)>.12,c=l?Kt(r,a):null,h=l&&(ft(ii.x,ii.y)>.1?ft(ii.x,ii.y)>.8:!(un.ShiftLeft||un.ShiftRight));if(e.state!=="dead"&&(t.hp=Math.min(n.hp,t.hp+i*(qn<=0?250:40))),e.state==="dead")return e.vel.multiplyScalar(Math.exp(-6*i)),e.st>2&&!vn&&fM(),an(e,i);if(e.state==="sit")return e.vel.set(0,0,0),Cn&&bn>0?(bn=0,fr=!1,ag()):(l||bn>0||hr>0||dr)&&(e.st>.35?ma():bn=0),e.sabit?void 0:an(e,i);if(e.state==="swing"){bn>0&&e.st>.16&&(e.q=!0,bn=0);let u=ki[e.sw],d=e.slow;{let p=l?Ao.run*.8:0;e.vel.x=cn(e.vel.x,r*p,8,i),e.vel.y=cn(e.vel.y,a*p,8,i)}if(e.sw===2&&!e.slam&&e.st>(u.wind+u.cut)*d){e.slam=!0;let p={x:e.pos.x-Math.sin(e.dir),y:e.pos.y+Math.cos(e.dir),z:e.pos.z};pt.play("boom"),ie.shake=.22,Lo(p,3.4,.9,1.1,1.3,.45,.9),pr(26,()=>({x:p.x+Se(-.6,.6),y:p.y+Se(-.6,.6),z:p.z+.1,vx:Se(-5,5),vy:Se(-5,5),vz:Se(.5,3),g:7,s0:.08,s1:.22,r:.2,gr:.17,b:.14,a:.5,add:0,max:Se(.4,.9)}))}let f=Jd(e,tM());e.q&&e.st>(u.wind+u.cut)*d+.06?(e.q=!1,kd(c),Do(e,u.spin?0:(e.sw+1)%3)):f&&e.go("idle"),hr>0&&Zm(c)}else if(e.state==="dodge"){let u=1-e.st/.46;e.vel.set(-Math.sin(e.dd)*(2.2+6*u),Math.cos(e.dd)*(2.2+6*u),0),e.st>.46&&e.go("idle")}else if(e.state==="hurt")e.vel.multiplyScalar(Math.exp(-7*i)),e.st>.28&&e.go("idle");else if(hr>0&&s)Zm(c);else if(bn>0&&s)bn=0,kd(ie.touch||!Bi.on||e.kb?c:Ym()),e.kb=!1,Do(e,0);else{let u=(dr||un.KeyK)&&s&&!_t.open;u&&e.state!=="guard"&&(e.go("guard"),kd(ie.touch||un.KeyK?null:Ym())),!u&&e.state==="guard"&&e.go("idle");let d=u?.9:(h?Ao.run:Ao.walk)*(l?Math.min(1,ft(r,a)*1.1):0);e.vel.x=cn(e.vel.x,r*d,l?9:10,i),e.vel.y=cn(e.vel.y,a*d,l?9:10,i),l&&!u&&Oi(e,c,h?13:10,i)}an(e,i)}var Cn=null,Jm=0,$m=["bir alabal\u0131k","bir sazan","bir levrek","minik bir hamsi","kocaman bir yay\u0131n","g\xFCm\xFC\u015F bir inci bal\u0131\u011F\u0131","yosunlu bir \xE7izme","uykulu bir turna"],sg=i=>{xt("hud").classList.toggle("chill",i),document.querySelector("[data-p=sit]").classList.toggle("on",i)};function dh(){if(!(!_n||vn||_t.open||["dead","sit"].includes(B.state))){B.fishing=!1,B.go("sit"),B.vel.set(0,0,0),qn=0,bn=0;for(let i of ve.mobs)i.angry=!1;sg(!0),pt.play("ui")}}function ma(){cM(),B.weapon.visible=!0,B.go("idle"),sg(!1),Fo.kalkti()}ve.sit=()=>B.state==="sit"?ma():dh();function ch(){if(ie.zone==="magara"||B.sabit||qn>0)return null;let i=B.pos;for(let e of[2.6,3.2,2.1])for(let t=0;t<16;t++){let n=B.dir+(t%2?-1:1)*(t+1>>1)*.39,s=i.x-Math.sin(n)*e,r=i.y+Math.cos(n)*e;if(Ot(s,r)<ie.map.water-.12&&Ot(s+.4,r)<ie.map.water&&Ot(s-.4,r)<ie.map.water)return{a:n,x:s,y:r}}return null}var ur=new At,rg=new Lt().setAttribute("position",new Ut(new Float32Array(48),3)),$d=new ji(rg,new bs({color:12568784,transparent:!0,opacity:.55})),hh=new Qe(new Ys(.055,10,8),new sn({color:14168092,emissive:5901830,roughness:.5}));{let i=new Ln(.005,.017,2.1,6);i.translate(0,.95,0),ur.add(new Qe(i,new sn({color:9067056,roughness:.8}))),$d.frustumCulled=!1}function Gd(){let i=ch();i&&(B.state!=="sit"&&dh(),B.state==="sit"&&(B.dir=i.a,B.fishing=!0,B.weapon.visible=!1,B.arm[1].wr.add(ur),ur.position.copy(B.weapon.position),ie.scene.add($d,hh),Cn={x:i.x,y:i.y,t:0,vur:Se(3.5,9),dal:0},pt.play("dodge")))}function cM(){Cn&&(Cn=null,B.fishing=!1,B.weapon.visible=!0,ur.removeFromParent(),ie.scene.remove($d,hh))}var sh=(i,e,t)=>yi({x:i,y:e,z:ie.map.water+.03,s0:.05,s1:t,r:.45,gr:.6,b:.75,a:.5,add:3,max:.9});function ag(){if(!Cn)return;let i=Cn;if(!(i.t<.8)){if(i.dal>0){let e=$m[Math.random()*$m.length|0];Jm++,pt.play("suya"),pt.play("item"),pr(16,()=>({x:i.x,y:i.y,z:ie.map.water,vx:Se(-1,1),vy:Se(-1,1),vz:Se(1,3),g:9,s0:.03,s1:.01,r:.5,gr:.7,b:.85,a:.8,add:1,max:.6})),_t.toast(`Oltana ${e} tak\u0131ld\u0131, suya geri b\u0131rakt\u0131n. (${Jm})`,"g")}else _t.toast("Erken \xE7ektin, oltay\u0131 yeniden att\u0131n.");i.t=0,i.dal=0,i.vur=Se(3.5,10),sh(i.x,i.y,.5)}}function hM(i){if(!Cn)return;let e=Cn,t=ie.map.water;e.t+=i,e.dal>0?(e.dal-=i,Math.random()<i*9&&sh(e.x,e.y,Se(.3,.7)),e.dal<=0&&(e.t=1,e.vur=e.t+Se(3,8))):e.t>e.vur?(e.dal=1.9,pt.play("suya"),sh(e.x,e.y,.8)):Math.random()<i*.5&&sh(e.x,e.y,.3),ur.rotation.copy(B.weapon.rotation),ur.updateWorldMatrix(!0,!0);let n=ur.localToWorld(xi(0,2,0)),s=ti(e.t/.7),r=t+.03+Math.sin(ve.time*2.2)*.012-(e.dal>0?.07+.05*Math.sin(ve.time*24):0)+Math.sin(s*Math.PI)*1.1;hh.position.set(n.x+(e.x-n.x)*s,n.y+(e.y-n.y)*s,n.z+(r-n.z)*s);let a=rg.attributes.position,o=hh.position,l=e.dal>0?.03:.22;for(let c=0;c<16;c++){let h=c/15;a.setXYZ(c,n.x+(o.x-n.x)*h,n.y+(o.y-n.y)*h,n.z+(o.z-n.z)*h-Math.sin(h*Math.PI)*l)}a.needsUpdate=!0}function uM(i){if(i.ulas)return i.ulas;let e=i.grid,t=new Uint8Array(e.nx*e.ny),[n,s]=Mn(...i.poi.start),r=[Math.round((s-e.y0)/e.st)*e.nx+Math.round((n-e.x0)/e.st)];for(t[r[0]]=1;r.length;){let a=r.pop();for(let o of[1,-1,e.nx,-e.nx]){let l=a+o;l>=0&&l<t.length&&!t[l]&&e.ok[l]==="1"&&(t[l]=1,r.push(l))}}return i.ulas=t}function dM(i,e){let t=ie.map,n=t.grid,s=uM(t),r=null,a=1e9;for(let o=0;o<s.length;o++)if(s[o]){let l=n.x0+o%n.nx*n.st,c=n.y0+(o/n.nx|0)*n.st,h=(l-i)**2+(c-e)**2;h<a&&ls(l,c)&&(a=h,r=[l,c])}return r}ve.yerler=()=>ie.zone==="magara"?[["Giri\u015Fe d\xF6n",-17,-9.6],["D\u0131\u015Far\u0131 \xE7\u0131k",15.4,18.4,"dis"]]:ie.zone==="tokyo"?[...ie.map.poi.yer,["K\xF6ye d\xF6n",-39.4,-3,"dis"]]:[...ie.map.poi.yer,["Tokyo",25.8,-12.8,"tokyo"]];ve.haritaAl=async i=>{let e=ca(i);return ie.zones[e]||=await fetch(gi(`${e}/map.json`)).then(t=>t.json())};ve.mevsim=async()=>{if(!_n){ie.zone==="dis"&&!vn&&await Ps("dis",null,!0);return}_t.close(),ie.zone==="dis"&&await Ps("dis",[B.pos.x,B.pos.y])};ve.isinlan=async(i,e,t)=>{if(vn||!_n||B.state==="dead")return;if(_t.close(),B.state==="sit"&&ma(),t&&t!==ie.zone)return Ps(t,[i,e]);let n=dM(i,e);if(!n)return;vn=!0,pt.play("isin");let s=B.pos.clone();Lo(s,1.6,.5,1.1,2.2,.5,1),xt("veil").style.opacity=1,await zd(420),B.pos.set(n[0],n[1],Ot(...n)),B.vel.set(0,0,0),B.go("idle"),B.wrap.ready=!1,No();for(let r of ve.mobs)r.angry=!1;qn=0,jd(),await Promise.race([ie.ready(),zd(6e3)]),xt("veil").style.opacity=0,vn=!1,Lo(B.pos,2.4,.5,1.1,2.2,.7,1),ie.light(B.pos.clone().add(xi(0,0,1)),8829183,30,.7),Is()};function Zm(i){hr=0,B.go("dodge",{missed:!1}),B.dd=i??B.dir+Math.PI,i!==null&&(B.dir=i),pt.play("dodge")}function kd(i){let e=ig(3,i,1.3);if(e){let t=Kt(e.pos.x-B.pos.x,e.pos.y-B.pos.y);if(i===null||Math.abs(Vn(i,t))<1){B.dir=t;return}}i!==null&&(B.dir=i)}async function fM(){vn=!0;let i=yn(),e=i.shrine?.z||"dis";i.hp=ve.D.hp,B.fall=0,await Ps(e,i.shrine?.p),B.go("idle"),qn=0}function pM(i,e){let t=gM(i),n=i.spec,s=t.pos.x-i.pos.x,r=t.pos.y-i.pos.y,a=ft(s,r),o=Kt(s,r);if(i.say>0&&(i.say-=e),i.burn>0&&(i.burn-=e,i.bt=(i.bt||0)-e,i.bt<0&&(i.bt=.5,lh(i,5*ve.D.magic,{dot:!0,magic:!0}),pr(3,()=>({x:i.pos.x+Se(-.2,.2),y:i.pos.y+Se(-.2,.2),z:i.pos.z+Se(.4,1.5),vz:1,s0:.15,s1:.04,r:2.4,gr:.7,b:.1,a:.7,add:2,max:.5})))),i.ice>0&&(i.ice-=e),i.state==="dead")return i.vel.multiplyScalar(Math.exp(-5*e)),an(i,e);if(i.state==="frozen"){i.vel.set(0,0,0),i.ice<=0&&i.go("idle");return}if(i.state==="stun")return i.vel.multiplyScalar(Math.exp(-6*e)),i.st>i.stunT&&i.go("idle"),an(i,e);if(i.state==="hurt")return i.vel.multiplyScalar(Math.exp(-6*e)),i.st>.36&&i.go("idle"),an(i,e);if(i.state==="swing"){let d=ki[i.sw];return i.vel.multiplyScalar(Math.exp(-6*e)),i.st<d.wind*i.slow*.7&&Oi(i,o,7,e),Jd(i,[t])&&i.state==="swing"&&(n.boss&&i.combo>0?(i.combo--,Do(i,(i.sw+1)%3)):(i.go("idle"),i.cool=Se(.35,1.15))),an(i,e)}if(i.state==="shoot")return i.vel.multiplyScalar(Math.exp(-8*e)),i.st<n.slow*.5&&Oi(i,o,8,e),!i.shot&&i.st>n.slow*.55&&(i.shot=!0,aM(i)),i.st>n.slow*.85&&(i.go("idle"),i.cool=Se(1,2.2)),an(i,e);if(i.leap){i.leap.t+=e;let d=Math.min(1,i.leap.t/.75);if(i.pos.x=i.leap.a.x+(i.leap.b[0]-i.leap.a.x)*d,i.pos.y=i.leap.a.y+(i.leap.b[1]-i.leap.a.y)*d,i.pos.z=Ot(i.pos.x,i.pos.y)+Math.sin(d*Math.PI)*2.6,d>=1){i.leap=null,i.go("stun",{stunT:.7}),pt.play("boom"),ie.shake=.5,Lo(i.pos,3.4,1.2,.8,.5,.5,1),pr(40,()=>({x:i.pos.x+Se(-1,1),y:i.pos.y+Se(-1,1),z:i.pos.z+.1,vx:Se(-4,4),vy:Se(-4,4),vz:Se(.5,3),g:6,s0:.12,s1:.3,r:.16,gr:.14,b:.12,a:.6,add:0,max:Se(.5,1.1)}));for(let f of[B,...ve.dost])ft(f.pos.x-i.pos.x,f.pos.y-i.pos.y)<3&&og(f,n.dmg*1.5*i.pw,i.pos,{})}return}i.cool-=e;let l=ft(i.pos.x-i.home[0],i.pos.y-i.home[1]);if(B.state==="dead"||B.state==="sit"||l>(n.boss?16:13)&&a>5)i.angry=!1;else if(!i.angry&&a<(n.boss?7.5:6.4)&&jm(i.pos,t.pos)){i.angry=!0,n.boss&&(pt.play("roar"),ie.shake=.3,_t.banner(n.ad,n.unvan||"Haydutlar\u0131n reisi"),n.geri&&(i.line=ie.zone==="tokyo"?"Kaleyi ald\u0131n\u0131z, \u015Fehri alamazs\u0131n\u0131z!":"Bu k\xF6y benim, dikenlerime basmay\u0131n!",i.say=4));for(let d of ve.mobs)ft(d.pos.x-i.pos.x,d.pos.y-i.pos.y)<4.5&&d.state!=="dead"&&(d.angry=!0)}let c=0,h=0,u=0;if(i.angry){if(qn=5,n.boss){if(ve.boss=i,i.hp<i.max*.5&&!i.ph){i.ph=1,i.slow*=.82,pt.play("roar"),ie.shake=.45,_t.toast(n.cagriYazi||"Demirboynuz adamlar\u0131n\u0131 \xE7a\u011F\u0131rd\u0131","r");for(let f of[-2.4,2.4]){let[p,b]=Mn(i.pos.x+f,i.pos.y-1),g=Zd(n.cagri||"haydut",p,b);g.angry=!0}}if(i.cool<0&&a>3.4&&a<8&&Math.random()<e*1.6){i.leap={t:0,a:i.pos.clone(),b:Mn(t.pos.x,t.pos.y)},yi({x:i.leap.b[0],y:i.leap.b[1],z:Ot(...i.leap.b)+.06,s0:3,s1:3,...n.renk?{r:n.renk[0],gr:n.renk[1],b:n.renk[2]}:{r:1.6,gr:.18,b:.08},a:.9,add:3,max:.85}),i.cool=2.4,pt.play("dodge");return}}Oi(i,o,7,e);let d=1.05+n.scale*.3+(n.weapon==="great"?.45:0);if(n.ranged)if(a<3.2)c=-s/a,h=-r/a,u=2.2;else if(a>7.5||!jm(i.pos,B.pos))c=s/a,h=r/a,u=n.run;else{let f=Math.sin(i.t*.7)>0?1:-1;if(c=-r/a*f,h=s/a*f,u=.7,i.cool<0){i.go("shoot"),i.shot=!1;return}}else{let f=ve.mobs.filter(p=>p!==i&&p.state==="swing"&&!p.spec.boss).length;if(a>d&&(u=a>2.6?n.run:i.cool<0?1.9:.5,c=s/a,h=r/a,a<2.8&&(i.cool>0||f>3))){let p=Math.sin(i.t*.6+i.home[0])>0?1:-1;c=-r/a*p,h=s/a*p,u=.9}if(a<d+.1&&i.cool<0&&f<4){let p=Math.random()<(n.elite||n.boss?.55:.3);i.combo=n.boss?1+(Math.random()*2|0):0,Do(i,n.boss&&Math.random()<.25?3:p?2:Math.random()<.5?0:1),p&&n.elite&&yi({x:t.pos.x,y:t.pos.y,z:t.pos.z+.06,s0:1.1,s1:1.1,r:1.4,gr:.15,b:.08,a:.8,add:3,max:ki[2].wind*i.slow});return}}}else{i.wander-=e,i.wander<0&&(i.wander=Se(3,8),i.goal=Mn(i.home[0]+Se(-2,2),i.home[1]+Se(-1.6,1.6)));let d=i.goal[0]-i.pos.x,f=i.goal[1]-i.pos.y,p=ft(d,f);p>.3&&(c=d/p,h=f/p,u=1,Oi(i,Kt(c,h),5,e)),l<3&&(i.hp=Math.min(i.max,i.hp+e*i.max*.05))}for(let d of ve.mobs)if(d!==i&&d.state!=="dead"){let f=i.pos.x-d.pos.x,p=i.pos.y-d.pos.y,b=ft(f,p);b<.85&&b>.01&&(c+=f/b*.8,h+=p/b*.8,u=Math.max(u,.7))}i.vel.x=cn(i.vel.x,c*u,6,e),i.vel.y=cn(i.vel.y,h*u,6,e),an(i,e)}function mM(i,e){let t=B.pos.x-i.pos.x,n=B.pos.y-i.pos.y,s=ft(t,n);if(i.say-=e,i.ice>0&&(i.ice-=e),i.state==="dead"){i.vel.multiplyScalar(Math.exp(-5*e)),an(i,e),(i.back-=e)<0&&s>14&&(i.pos.set(...i.home,Ot(...i.home)),i.hp=i.max,i.scared=!1,i.flee=0,i.go("idle"));return}if(i.state==="frozen"&&i.ice>0)return;if(i.busy()&&i.st<.4)return i.vel.multiplyScalar(Math.exp(-6*e)),an(i,e);i.busy()&&i.go("idle");let r=0,a=0,o=0;if((i.flee=(i.flee||0)-e)>0)r=-t/s,a=-n/s,o=3,Math.random()<e*.5&&(i.line=["\u0130mdat!","Yapma!","Ka\xE7\u0131n!"][Math.random()*3|0],i.say=1.5);else{let l=i.home[0]-i.pos.x,c=i.home[1]-i.pos.y,h=ft(l,c);i.scared=!1,h>.4?(r=l/h,a=c/h,o=1.2):Oi(i,s<3.4?Kt(t,n):i.face,4,e)}o&&Oi(i,Kt(r,a),7,e),i.vel.x=cn(i.vel.x,r*o,6,e),i.vel.y=cn(i.vel.y,a*o,6,e),an(i,e)}var ua=[[-1.5,-1],[1.5,-1],[-2.3,-2.2],[2.3,-2.2]],rh={gez:["Nereye gidiyoruz?","Ben arkanday\u0131m.","Kapl\u0131caya girelim mi?","Tokyo trenine binsek ya.","\u0130skelede bal\u0131k tutal\u0131m.","Ac\u0131kt\u0131m, ramen yiyelim.","Doruk seni sumoda yener.","Karaoke bende!"],dov:["Sa\u011Fdaki bende!","Hep beraber!","Yi\u011Fit, arkanday\u0131m!","Da\u011F\u0131tal\u0131m \u015Funlar\u0131!"],otur:["\u0130\u015Fte bu, ate\u015F ba\u015F\u0131.","Biraz soluklanal\u0131m.","Bir \xE7ay olsa.","B\xF6yle kalsak ya.","Kimse kalkmas\u0131n."],dus:["Tamam, kalk\u0131yorum.","Aya\u011F\u0131m kayd\u0131 ya.","Bir \u015Feyim yok!"]},da=(i,e)=>{i.line=e,i.say=3},Io=i=>i[Math.random()*i.length|0],Qm=9,gM=i=>{let e=B,t=B.state==="dead"?1e9:ft(B.pos.x-i.pos.x,B.pos.y-i.pos.y)-.4;if(B.state!=="sit"){for(let n of ve.dost)if(n.state!=="dead"){let s=ft(n.pos.x-i.pos.x,n.pos.y-i.pos.y);s<t&&(t=s,e=n)}}return e},og=(i,e,t,n)=>i===B?Yd(e,t,n):xM(i,e,t);function xM(i,e,t){if(i.state==="dead"||B.state==="sit")return;let n=Kt(i.pos.x-t.x,i.pos.y-t.y);i.flash=1,i.hp-=e*.5,Xd(i.pos,n,4),pt.play("hurt"),i.hp<=0&&(i.go("dead"),i.kalk=5)}function bM(){for(let i in Jc){let e=new rs(ie.scene,Jc[i]);Object.assign(e,{dost:!0,hp:260,max:260,pw:1,slow:Jc[i].slow,cool:0,say:0,no:ve.dost.length}),e.root.traverse(t=>t.layers.enable(1)),ve.dost.push(e)}}function No(){for(let i of ve.dost){let[e,t]=ua[i.no],n=Math.cos(B.dir),s=Math.sin(B.dir),[r,a]=Mn(B.pos.x+e*n-t*s,B.pos.y+e*s+t*n);i.pos.set(r,a,Ot(r,a)),i.vel.set(0,0,0),i.dir=B.dir,i.hp=i.max,i.fall=0,i.go("idle")}}function yM(i,e){let t=i.spec,n=B.pos.x-i.pos.x,s=B.pos.y-i.pos.y,r=ft(n,s);if(i.say-=e,i.sabit)return;if(i.cool-=e,i.hp=Math.min(i.max,i.hp+e*8),i.state==="dead")return i.vel.multiplyScalar(Math.exp(-5*e)),(i.kalk-=e)<0&&(i.hp=i.max,i.fall=0,i.go("idle"),da(i,Io(rh.dus))),an(i,e);let a=i.av?ft(i.av.pos.x-i.pos.x,i.av.pos.y-i.pos.y)>2.4:r>4;if(i.takil=a&&ft(i.pos.x-(i.ox??0),i.pos.y-(i.oy??0))<1.1*e?(i.takil||0)+e:0,i.ox=i.pos.x,i.oy=i.pos.y,r>15||i.takil>.7){i.takil=0;let[h,u]=Mn((i.av&&r<12?i.av:B).pos.x+ua[i.no][0]*.8,(i.av&&r<12?i.av:B).pos.y+ua[i.no][1]*.8);i.pos.set(h,u,Ot(h,u)),i.go("idle")}let o=(h,u,d,f)=>{let p=h-i.pos.x,b=u-i.pos.y,g=ft(p,b);if(g>f){let m=Math.min(d,g*3.2+.4);return i.vel.x=cn(i.vel.x,p/g*m,7,e),i.vel.y=cn(i.vel.y,b/g*m,7,e),Oi(i,Kt(p,b),9,e),!1}return i.vel.multiplyScalar(Math.exp(-10*e)),!0};if(B.state==="sit"){let h=ie.map.lamps.filter(b=>b.kind==="fire"&&ft(b.x-B.pos.x,b.y-B.pos.y)<3.2)[0],u=h?h.x:B.pos.x-Math.sin(B.dir)*1.25,d=h?h.y:B.pos.y+Math.cos(B.dir)*1.25,f=Math.atan2(B.pos.y-d,B.pos.x-u),p=h?1.9:1.6;if(i.state==="sit")return i.vel.set(0,0,0),Math.random()<e*.035&&da(i,Io(rh.otur)),an(i,e);if(!i.yer){let b=f+[.95,-.95,1.85,-1.85][i.no];i.yer=Mn(Cn?B.pos.x+ua[i.no][0]*.8:u+Math.cos(b)*p,Cn?B.pos.y+ua[i.no][1]*.7:d+Math.sin(b)*p),i.yt=0}return i.yt+=e,(o(...i.yer,2.2,.22)||i.yt>5)&&(i.dir+=Vn(i.dir,Cn?B.dir:Kt(u-i.pos.x,d-i.pos.y))*Math.min(1,e*9),(i.yt>5||Math.abs(Vn(i.dir,Cn?B.dir:Kt(u-i.pos.x,d-i.pos.y)))<.15)&&(i.go("sit"),i.vel.set(0,0,0))),an(i,e)}if(i.yer=null,i.state==="sit"&&i.go("idle"),i.state==="swing")return i.vel.multiplyScalar(Math.exp(-6*e)),Jd(i,ve.mobs)&&(i.go("idle"),i.cool=Se(.25,.8)),an(i,e);let l=null,c=1e9;for(let h of ve.mobs){if(h.state==="dead")continue;let u=ft(h.pos.x-i.pos.x,h.pos.y-i.pos.y),d=ft(h.pos.x-B.pos.x,h.pos.y-B.pos.y);if((h.angry?u<10:u<4.5)&&d<12){let f=u+ve.dost.filter(p=>p!==i&&p.av===h).length*1.4;f<c&&(c=f,l=h)}}if(i.av=l,i.angry=!!l,l){let h=l.pos.x-i.pos.x,u=l.pos.y-i.pos.y,d=ft(h,u),f=1.15+l.spec.scale*.25;d>f?o(l.pos.x,l.pos.y,t.run,f*.9):(i.vel.multiplyScalar(Math.exp(-9*e)),Oi(i,Kt(h,u),14,e),i.cool<0&&Math.abs(Vn(i.dir,Kt(h,u)))<.5&&(Do(i,Math.random()*3|0),i.say<-7&&Math.random()<.12&&da(i,Io(rh.dov))))}else{let[h,u]=ua[i.no],d=Math.cos(B.dir),f=Math.sin(B.dir),p=ft(B.vel.x,B.vel.y);p>.6||r>3.4?o(B.pos.x+h*d-u*f,B.pos.y+h*f+u*d,Math.max(2.2,Math.min(t.run+1.2,p*1.05+r*.25)),.35):i.vel.multiplyScalar(Math.exp(-9*e))}for(let h of[B,...ve.dost])if(h!==i&&h.state!=="dead"){let u=i.pos.x-h.pos.x,d=i.pos.y-h.pos.y,f=ft(u,d);f<.75&&f>.01&&(i.vel.x+=u/f*9*e,i.vel.y+=d/f*9*e)}an(i,e)}function Zd(i,e,t,n){let s=!Fi[i].boss&&!Fi[i].elite&&Math.random()<.22,r=s?{...Fi[i],ad:"Az\u0131l\u0131 "+Fi[i].ad,hp:Fi[i].hp*2.1,dmg:Fi[i].dmg*1.4,scale:Fi[i].scale*1.13,size:1.25,poise:Fi[i].poise+2,elite:!0}:Fi[i],a=new(r.wolf?Yc:rs)(ie.scene,r),o=1;return[e,t]=Mn(e,t),a.pos.set(e,t,Ot(e,t)),Object.assign(a,{home:[e,t],goal:[e,t],dir:Se(0,6),hp:Math.round(r.hp*o),max:Math.round(r.hp*o),pw:1,slow:r.slow,cool:Se(.3,1.2),wander:0,sp:n}),ve.mobs.push(a),a}function _M(i){for(let e of ah){let t=ft(e.x-B.pos.x,e.y-B.pos.y);if(e.dead>0)e.dead<1e8&&t>16&&(e.dead-=i);else if(!e.f&&t<19){e.f=Zd(e.k,e.x+Se(-e.r,e.r),e.y+Se(-e.r,e.r),e);return}else e.f&&t>27&&!e.f.angry&&(ve.mobs.splice(ve.mobs.indexOf(e.f),1),e.f.dispose(),e.f=null)}for(let e of[...ve.mobs])e.state==="dead"&&e.st>25&&(ve.mobs.splice(ve.mobs.indexOf(e),1),e.dispose())}var vM={"Ramen ustas\u0131 Kenji":["Otur, so\u011Futma.","Suyu d\xFCn geceden beri kayn\u0131yor.","\u015Eu z\u0131rh\u0131 \xE7\u0131kar da rahat ye."],Yuki:["Ga\xE7adan g\xFCl \xE7\u0131karsa bana g\xF6ster.","Markette kavunlu ekmek var, dene."],Hana:["Karaokede oda bo\u015F, girin!","D\xFCn gece biri cam\u0131 \xE7atlatt\u0131."],"Rahip Sora":["Zili bir kez \xE7al, i\xE7inden dile.","K\xF6t\xFC fal \xE7\u0131karsa dala ba\u011Fla."],"Makinist Taro":["K\xF6ye son tren hi\xE7 kalkmaz, rahat ol.","Kap\u0131lara dikkat."],"Ya\u015Fl\u0131 Cemal":["\u015Eelalenin sesi buradan bile duyulur.","Eskiden g\xF6l k\u0131y\u0131s\u0131nda bal\u0131k tutard\u0131m.","Dikkat et evlat, yol eskisi gibi de\u011Fil."],"T\xFCccar Nadir":["Mevsim d\xF6n\xFCnce yola \xE7\u0131kar\u0131m.","Kalenin merdivenlerinde goblin var, akl\u0131nda olsun."],"Demirci Halime":["Ocak yan\u0131yorsa i\u015F vard\u0131r.","K\u0131l\u0131c\u0131n\u0131 kuru tut."],Zeynep:["Adadaki a\u011Fac\u0131 g\xF6rd\xFCn m\xFC?","F\u0131r\u0131nc\u0131 bug\xFCn de a\xE7mad\u0131.","Ate\u015Fin ba\u015F\u0131 en g\xFCzel yer."]},Ui=null;function MM(){Ui=null,ve.prompt="";let i=1.9,e=B.pos,t=(n,s,r,a,o)=>{let l=ft(n-e.x,s-e.y);l<Math.min(i,r)&&(i=l,Ui=o,ve.prompt=a)};if(!(!_n||vn||_t.open||B.state==="dead")){if(B.state==="sit"){if(B.sabit){Ui=()=>ma(),ve.prompt="Kalk";return}Cn?Cn.dal>0&&(Ui=ag,ve.prompt="\xC7ek!"):ch()&&(Ui=Gd,ve.prompt="Bal\u0131k tut");return}for(let n of ie.map.poi.portal)t(n.x,n.y,1.9,n.name+(n.to==="dis"?"":" \xB7 Gir"),()=>{let s=n.to==="dis"?ie.zone==="tokyo"?[-39.4,-3]:[15.4,18.4]:null;n.to!=="dis"&&(yn().from=[B.pos.x,B.pos.y-.4]),Ps(n.to,s)});for(let n of ie.map.poi.shrine)t(n[0],n[1],1.8,"Dikilita\u015Fa dokun",()=>{yn().shrine={z:ie.zone,p:[n[0],n[1]-.8]},yn().hp=ve.D.hp,pt.play("shrine"),Lo({x:n[0],y:n[1],z:B.pos.z},2.6,.4,1.9,2.1,1),_t.toast("Yaralar\u0131n kapand\u0131. D\xFC\u015Fersen burada kalkacaks\u0131n.","g"),Is()});for(let n of ve.folk)n.state!=="dead"&&!n.yaya&&!(n.flee>0)&&t(n.pos.x,n.pos.y,1.9,"Konu\u015F",()=>{let s=vM[n.ad]||["Selam."];n.li=((n.li??-1)+1)%s.length,n.line=s[n.li],n.say=3.5,pt.play("ui")});Fo.yakin(t),!Ui&&ch()&&(Ui=Gd,ve.prompt="Bal\u0131k tut")}}var un={},ii={x:0,y:0},Bi={x:0,y:0,on:!1},_t=new nh(ve);ve.ui=_t;addEventListener("keydown",i=>{if(["Space","ArrowUp","ArrowDown","Tab"].includes(i.code)&&i.preventDefault(),i.repeat)return;let e={KeyM:"map"}[i.code];if(i.code==="Escape")return xt("start").classList.contains("off")||_t.open?_t.open?_t.close():_t.show("opt"):void 0;if(_n){if(e)return _t.toggle(e);if(_t.open){i.code==="KeyE"&&_t.close();return}un[i.code]=1,i.code==="Space"&&(hr=.25),i.code==="KeyJ"&&(bn=.35,B.kb=!0),i.code==="KeyE"&&Ui?.(),i.code==="KeyC"&&ve.sit()}});addEventListener("keyup",i=>{un[i.code]=0});var lg=()=>{for(let i in un)un[i]=0;dr=fr=!1,ii.x=ii.y=0};addEventListener("blur",lg);document.addEventListener("visibilitychange",()=>{document.hidden?(lg(),Is(),pt.c?.suspend?.()):pt.c?.resume?.()});xt("c").addEventListener("webglcontextlost",i=>{i.preventDefault(),Is(),setTimeout(()=>location.reload(),300)});addEventListener("pagehide",Is);addEventListener("contextmenu",i=>i.preventDefault());addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(Bi.x=i.clientX,Bi.y=i.clientY,Bi.on=!0)});xt("c").addEventListener("pointerdown",i=>{i.pointerType!=="mouse"||!_n||_t.open||(Bi.x=i.clientX,Bi.y=i.clientY,Bi.on=!0,i.button===0&&(bn=.35,fr=!0),i.button===2&&(dr=!0))});addEventListener("pointerup",i=>{i.button===2&&(dr=!1),i.button===0&&i.pointerType==="mouse"&&(fr=!1)});xt("ask").onclick=()=>Ui?.();{let i=xt("stick"),e=i.firstElementChild,t=null,n=r=>{let a=i.getBoundingClientRect(),o=(r.clientX-a.x)/a.width*2-1,l=(r.clientY-a.y)/a.height*2-1,c=ft(o,l);c>1&&(o/=c,l/=c),ii.x=o,ii.y=-l,e.style.transform=`translate(${o*37}px,${l*37}px)`},s=xt("zone");s.addEventListener("pointerdown",r=>{t===null&&(t=r.pointerId,s.setPointerCapture(t),i.style.left=ti(r.clientX-62,6,innerWidth)+"px",i.style.bottom=ti(innerHeight-r.clientY-62,6,innerHeight)+"px",i.classList.add("on"),n(r))}),s.addEventListener("pointermove",r=>{r.pointerId===t&&n(r)});for(let r of["pointerup","pointercancel"])s.addEventListener(r,a=>{a.pointerId===t&&(t=null,i.style.left=i.style.bottom="",i.classList.remove("on"),ii.x=ii.y=0,e.style.transform="")});xt("bA").innerHTML=or.kilic,xt("bG").innerHTML=or.savun,xt("bD").innerHTML=or.kacin,xt("bA").addEventListener("pointerdown",()=>{bn=.35,fr=!0});for(let r of["pointerup","pointercancel","pointerleave"])xt("bA").addEventListener(r,()=>{fr=!1});xt("bD").addEventListener("pointerdown",()=>{hr=.25}),xt("bG").addEventListener("pointerdown",()=>{dr=!0});for(let r of["pointerup","pointercancel","pointerleave"])xt("bG").addEventListener(r,()=>{dr=!1})}var fh=57,cg=new Float32Array(fh*6),Vd=new Float32Array(fh*2),pa=new Lt;pa.setAttribute("position",new Ut(cg,3));pa.setAttribute("a",new Ut(Vd,1));pa.setIndex(Array.from({length:fh-1},(i,e)=>[e*2,e*2+1,e*2+2,e*2+2,e*2+1,e*2+3]).flat());var ko=new Qe(pa,new $t({glslVersion:nr,uniforms:{c:{value:new qe}},transparent:!0,depthWrite:!1,side:qt,blending:Qs,vertexShader:"in float a;out float k;void main(){k=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in float k;out vec4 o;uniform vec3 c;void main(){float e=k*k;e*=e;o=vec4(c*(e*e*4.+k*k*.18),1.);}"}));ko.frustumCulled=!1;ko.renderOrder=16;ie.scene.add(ko);var os=[];function SM(i){let e=B.state==="swing"?ki[B.sw]:null;e&&B.st>e.wind*.9*B.slow&&B.st<(e.wind+e.cut)*B.slow+.06&&os.unshift([...B.blade(),1]);for(let n of os)n[2]-=i*7;for(;os.length>14||os.length&&os.at(-1)[2]<=0;)os.pop();let t=os.length;for(let n=0;n<fh;n++){let s=Math.min(n/4,t-1),r=s|0,a=s-r,o=l=>os[ti(l,0,t-1)];if(t>1)for(let l of[0,1])for(let c=0;c<3;c++){let h="xyz"[c],u=o(r-1)[l][h],d=o(r)[l][h],f=o(r+1)[l][h],p=o(r+2)[l][h];cg[n*6+l*3+c]=d+.5*a*(f-u+a*(2*u-5*d+4*f-p+a*(3*(d-f)+p-u)))}Vd[n*2]=0,Vd[n*2+1]=n/4<=t-1&&t>1?Math.max(0,o(r)[2]+(o(r+1)[2]-o(r)[2])*a):0}ko.visible=os.length>1,ko.material.uniforms.c.value.setRGB(.6,.75,.9),pa.attributes.position.needsUpdate=pa.attributes.a.needsUpdate=!0}var Fd=0;function wM(i){if(ie.zone==="dis"&&ie.map.poi.fall){let[n,s]=ie.map.poi.fall;if(Math.abs(n-B.pos.x)<14&&Math.abs(s-B.pos.y)<14)for(let r=0;r<2;r++)Math.random()<i*40&&yi({x:n+Se(-1.5,1.5),y:s+Se(-.6,.4),z:ie.map.water+Se(0,.3),vx:Se(-.4,.4),vy:Se(-.7,.1),vz:Se(.3,1.3),g:.8,drag:.9,s0:Se(.1,.2),s1:Se(.35,.6),r:.4,gr:.48,b:.55,a:.28*(ie.U.night.value?.45:1),add:0,max:Se(.9,1.8)})}{let n=mi[Ht.mevsim].yaprak;n&&ie.zone==="dis"&&Math.random()<i*5&&yi({x:B.pos.x+Se(-9,9),y:B.pos.y+Se(-6,9),z:B.pos.z+Se(3,6),vx:Se(-1,-.2),vy:Se(-.6,.3),vz:-.7,drag:0,s0:.05,s1:.05,r:n[0]*.5,gr:n[1]*.5,b:n[2]*.5,a:.9,add:0,max:6,floor:B.pos.z+.02})}if(ie.zone==="dis"&&Ht.mevsim!=="kar"&&ie.U.night.value&&Math.random()<i*9){let n=B.pos.x+Se(-9,9),s=B.pos.y+Se(-8,8);tg(n,s)===0&&Ot(n,s)>ie.map.water+.2&&yi({x:n,y:s,z:Ot(n,s)+Se(.3,1.5),vx:Se(-.3,.3),vy:Se(-.3,.3),vz:Se(-.05,.12),drag:.1,s0:.045,s1:.03,r:1.3,gr:2,b:.45,a:.9,add:1,max:Se(2.5,5.5)})}Fd+=i*26;let e=Fd|0;Fd-=e;let t=B.pos;for(let n of ie.map.lamps){if(n.kind!=="fire"&&n.kind!=="torch"||Math.abs(n.x-t.x)>12||Math.abs(n.y-t.y)>11)continue;let s=n.kind==="fire",r=s?Ot(n.x,n.y):n.z-.25;if(!(s&&n.power<130))for(let a=0;a<e;a++){if(!s&&Math.random()<.6)continue;let o=Se(0,s?.17:.04),l=Se(0,6.3);yi({x:n.x+Math.cos(l)*o,y:n.y+Math.sin(l)*o,z:r+Se(.18,.3),vz:Se(.7,1.2)*(s?1:.7),s0:Se(.17,.26)*(s?1:.5),s1:.04,r:2.3,gr:Se(.5,.85),b:.08,a:.8,add:2,max:Se(.4,.75)*(s?1:.7)}),Math.random()<.12&&yi({x:n.x,y:n.y,z:r+.4,vx:Se(-.5,.3),vy:Se(-.4,.4),vz:Se(1,2),drag:.7,s0:.014,s1:.006,r:4,gr:1.5,b:.3,max:Se(.8,1.8)})}}}function hg(i){ve.time+=i,qn-=i,ve.fight=qn;let e=i;if(Hd>0&&(Hd-=i,e=i*.06),lM(e),!vn){_M(i);for(let u of[...ve.mobs])pM(u,e);for(let u of ve.dost)yM(u,e);!vn&&_n&&(Qm-=i)<0&&(Qm=Se(16,34),qn<=0&&B.state!=="sit"&&ve.dost.length&&da(Io(ve.dost),Io(rh.gez)));for(let u of ve.folk)ft(u.pos.x-B.pos.x,u.pos.y-B.pos.y)<24&&(u.yaya?Fo.yaya(u,e):mM(u,e));oM(e)}ve.boss&&(ve.boss.state==="dead"||!ve.boss.angry)&&(ve.boss=null);let t=[B,...ve.dost,...ve.mobs,...ve.folk],n=[];for(let u of t){let d=u===B||Math.abs(u.pos.x-ie.focus.x)<ie.viewW/2+2.5&&Math.abs(u.pos.y*rn.y+u.pos.z*rn.z-ie.focus.y)<ie.viewH/2+3;u.root.visible=d,u.cape&&(u.cape.mesh.visible=d),u.wrap&&(u.wrap.mesh.visible=d),d&&(u.state!=="frozen"&&u.update(e,{wind:qd}),n.push(u))}let[s,r]=ng();ie.focus.x=cn(ie.focus.x,s,4,i),ie.focus.y=cn(ie.focus.y,r,4,i),wM(e),Fo.kare(e),SM(e),hM(e);{let u=B.state==="sit"?.62:1;Math.abs((ie.z||1)-u)>.002&&ie.setZoom(cn(ie.z||1,u,u<1?1.1:3,i))}ie.flash=Math.max(0,ie.flash-i*3),ie.hurt=cn(ie.hurt,ti(1-yn().hp/ve.D.hp*3)*.6,5,i),ie.fin.uniforms.gri.value=cn(ie.fin.uniforms.gri.value,B.state==="dead"?.85:0,3,i),n.sort((u,d)=>u.pos.distanceToSquared(B.pos)-d.pos.distanceToSquared(B.pos)),ie.tick(e,B.pos,n),MM(),(Km-=i)<0&&(Km=10,qn<=0&&Is());let a=B.pos,o=Math.min(9,...ie.map.lamps.filter(u=>u.kind==="fire").map(u=>ft(u.x-a.x,u.y-a.y))),l=0;for(let u=0;u<6.28;u+=.8)Ot(a.x+Math.cos(u)*3.5,a.y+Math.sin(u)*3.5)<ie.map.water&&(l+=.16);let c=ie.zone==="magara",h=ie.zone==="tokyo";pt.update(i,{rain:c||!h&&mi[Ht.mevsim].hava!==1?0:[0,.35,.65,1][Ht.yagmur],cave:c?1:0,water:Math.min(1,l),fire:ti(1.25-o/7),night:h?0:ie.U.night.value,mode:B.state==="sit"?"chill":qn>1?"dovus":c?"magara":h?"tokyo":"huzur"})}var Ud=0,Od=0,Bd=0,Co=0,cr=null,eg=!1;function Wd(i){if(ie.touch&&i-Ud<10){requestAnimationFrame(Wd);return}let e=Math.min(.05,(i-Ud)/1e3||0);if(Ud=i,!(_t.open||!_n&&!1)&&ie.map&&hg(e),ie.map&&(ie.draw(),_n&&_t.frame(e)),Od++,i-Bd>1e3)if(ve.fps=Od*1e3/(i-Bd),Bd=i,Od=0,(_n||ie.touch)&&!vn&&!eg&&Ht.kalite==="oto"&&!document.hidden&&ve.fps>(ie.touch?2:12)&&!(ie.touch&&ie.tiles.some(n=>n.st===1))){let n=r=>{if(ie.auto=r,ie.resize(),ie.touch)try{localStorage.setItem("yk-oto",r.toFixed(2))}catch{}},s=ve.fps;cr&&++cr.n>1?(s<cr.f*1.06&&(eg=!0,n(cr.a)),cr=null,Co=0):!cr&&s<48&&ie.auto>(ie.touch?.45:.55)?++Co>(s<30?1:2)&&(cr={a:ie.auto,f:s,n:0},Co=0,n(Math.max(.42,ie.auto-(s<30?.2:.12)))):Co=0}else Co=0;requestAnimationFrame(Wd)}var TM=0;await zm(()=>{xt("go").textContent=`Y\xFCkleniyor %${Math.round(++TM/Id.length*80)}`});B=ve.hero=new rs(ie.scene,Ao);B.root.traverse(i=>i.layers.enable(1));B.wrap.mesh.layers.enable(1);bM();var Fo=ve.sehir=Xm(ve,{hero:B,em:yi,soyle:da,snd:pt,ui:_t,E:ie,near:Mn,hAt:Ot,okAt:ls,move:an,turn:Oi,angDelta:Vn,at2:Kt,otur:dh,topla:No,wind:qd,yayaYap:i=>new rs(ie.scene,Dd[i])});B.slow=.72;B.onStep=i=>{let e=tg(B.pos.x,B.pos.y);pt.step(e,i)};var uh=Fm();await Ps("dis",null,!0);var Qd=async i=>{if(!_n){_n=!0;try{pt.start()}catch(e){console.warn(e)}i&&(ve.P=i,await Ps(i.zone,i.pos,!0)),xt("start").classList.add("off"),xt("hud").classList.add("on"),ie.touch&&document.documentElement.requestFullscreen?.().catch(()=>{})}};xt("go").disabled=!1;xt("go").textContent=uh?"Yeni oyun":"Oyna";xt("go").onclick=()=>{if(uh&&!xt("go").dataset.s){xt("go").dataset.s=1,xt("go").textContent="Kay\u0131t silinsin mi? Tekrar bas";return}Qd()};uh&&(xt("cont").hidden=!1,xt("cont").textContent="Devam et",xt("cont").onclick=()=>Qd(uh));xt("sopt").onclick=()=>{xt("panel").style.zIndex=7,_t.show("opt")};/^\/idk\//.test(location.pathname)&&(xt("geri").hidden=!1);xt("ipucu").textContent=ie.touch?"Solda s\xFCr\xFCkle: ko\u015F. Sa\u011Fda: vur. Haritaya dokun: \u0131\u015F\u0131nlan.":"WASD: ko\u015F. Sol t\u0131k: vur. C: otur. M: harita, \u0131\u015F\u0131nlan.";requestAnimationFrame(Wd);Object.assign(ve,{key:un,step(i,e=!0){for(let t=0;t<i*60;t++)_t.open||hg(1/60);e&&(ie.draw(),_t.frame(1/60))},attack(){bn=.35,B.kb=!0},use:()=>Ui?.(),otur:dh,oltaAt:Gd,olta:()=>Cn,suBul:ch,enter:Ps,okAt:ls,hAt:Ot,near:Mn,make:Zd,hurtFoe:lh,hurtHero:Yd,spawns:()=>ah,objs:()=>Cs,begin:Qd,tp(i,e){let[t,n]=Mn(i,e);B.state==="sit"&&ma(),B.pos.set(t,n,Ot(t,n)),B.vel.set(0,0,0),B.wrap.ready=!1,No(),jd()}});Object.defineProperties(ve,{playing:{get:()=>_n},busy:{get:()=>vn}});window.G=ve;
