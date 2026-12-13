(()=>{function wn(r){return globalThis.__PUPPY_ASSETS?.[r]??"./assets/"+r}var Tp=1,Ap=2;var Hh=0,cm=1,cr=2;var Cr=100,hm=101,um=102;var dm=200,pm=201,fm=202,mm=203,_c=204,xc=205,gm=206,vm=207,ym=208,_m=209,xm=210,Mm=211,bm=212,Sm=213,Em=214,wm=0,Tm=1,Am=2,Rm=3,Cm=4,Pm=5,Im=6,Lm=7;var Rp=4;var nd="attached",Nm="detached",hl=300,gs=301,vs=302,da=303,Mc=304,ul=306,Un=1e3,Gn=1001,pa=1002,An=1003,Vh=1004;var us=1005;var Dt=1006,oa=1007;var ai=1008,Cp=1008,Qi=1009,Pp=1010,Ip=1011,fa=1012,Gh=1013,Pr=1014,vn=1015,_n=1016,Wh=1017,Xh=1018,ys=1020,Lp=35902,Np=1021,Up=1022,Tn=1023,Dp=1024,Op=1025,ma=1026,_s=1027,jh=1028,qh=1029,Bp=1030,Yh=1031;var Zh=1033,Co=33776,Po=33777,Io=33778,Lo=33779,bc=35840,Sc=35841,Ec=35842,wc=35843,Tc=36196,Ac=37492,Rc=37496,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Nc=37812,Uc=37813,Dc=37814,Oc=37815,Bc=37816,Fc=37817,zc=37818,kc=37819,Hc=37820,Vc=37821,No=36492,Gc=36494,Wc=36495,Fp=36283,Xc=36284,jc=36285,qc=36286;var xs=2300,Ms=2301,Dl=2302,id=2400,rd=2401,sd=2402;var zp=0,dl=1,Pa=2;var Zi="",yt="srgb",Wt="srgb-linear",pl="linear",vt="srgb";var qr=7680;var Um=512,Dm=513,Om=514,Bm=515,Fm=516,zm=517,km=518,Hm=519,Yc=35044;var ad="300 es",bs=2e3,Uo=2001,er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,ps=Math.PI/180,Ss=180/Math.PI;function Hn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(ln[255&r]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]+"-"+ln[255&e]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[63&t|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[255&n]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Gt(r,e,t){return Math.max(e,Math.min(t,r))}function Zc(r,e){return(r%e+e)%e}function la(r,e,t){return(1-t)*r+t*e}function ni(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function gt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Qe={DEG2RAD:ps,RAD2DEG:Ss,generateUUID:Hn,clamp:Gt,euclideanModulo:Zc,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:la,damp:function(r,e,t,n){return la(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Zc(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(od=r);let e=od+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*ps},radToDeg:function(r){return r*Ss},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:gt,denormalize:ni},de=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],g=i[0],m=i[3],v=i[6],y=i[1],_=i[4],x=i[7],E=i[2],S=i[5],w=i[8];return s[0]=a*g+o*y+l*E,s[3]=a*m+o*_+l*S,s[6]=a*v+o*x+l*w,s[1]=c*g+h*y+d*E,s[4]=c*m+h*_+d*S,s[7]=c*v+h*x+d*w,s[2]=u*g+p*y+f*E,s[5]=u*m+p*_+f*S,s[8]=u*v+p*x+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+n*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=u*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new nt;function kp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ga(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vm(){let r=ga("canvas");return r.style.display="block",r}var ld={};function aa(r){r in ld||(ld[r]=!0,console.warn(r))}var ct={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===vt&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(r.r=fs(r.r),r.g=fs(r.g),r.b=fs(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?pl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function fs(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var cd=[.64,.33,.3,.6,.15,.06],hd=[.2126,.7152,.0722],ud=[.3127,.329],dd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Yr;ct.define({[Wt]:{primaries:cd,whitePoint:ud,transfer:pl,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:hd,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:cd,whitePoint:ud,transfer:vt,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:hd,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});var Kc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yr===void 0&&(Yr=ga("canvas")),Yr.width=e.width,Yr.height=e.height;let n=Yr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Yr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*wi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*wi(t[n]/255)):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,Do=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Bl(i[a].image)):s.push(Bl(i[a]))}else s=Bl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Bl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Kc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,$t=class r extends er{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Hn(),this.name="",this.source=new Do(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=hl,$t.DEFAULT_ANISOTROPY=1;var pt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,E=(v+1)/2,S=(h+u)/4,w=(d+g)/4,A=(f+m)/4;return _>x&&_>E?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=S/n,s=w/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=S/i,s=A/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=w/s,i=A/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-f)*(m-f)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends er{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Do(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Jc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oo=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(d!==g||l!==u||c!==p||h!==f){let m=1-o,v=l*u+c*p+h*f+d*g,y=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let E=Math.sqrt(_),S=Math.atan2(E,v*y);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let x=o*y;if(l=l*m+u*x,c=c*m+p*x,h=h*m+f*x,d=d*m+g*x,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),p=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new b,fd=new Lt,hn=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(s,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),qa.subVectors(this.max,qs),Zr.subVectors(e.a,qs),Kr.subVectors(e.b,qs),Jr.subVectors(e.c,qs),Gi.subVectors(Kr,Zr),Wi.subVectors(Jr,Kr),br.subVectors(Zr,Jr);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-br.z,br.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,br.z,0,-br.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-br.y,br.x,0];return!!zl(t,Zr,Kr,Jr,qa)&&(t=[1,0,0,0,1,0,0,0,1],!!zl(t,Zr,Kr,Jr,qa)&&(Ya.crossVectors(Gi,Wi),t=[Ya.x,Ya.y,Ya.z],zl(t,Zr,Kr,Jr,qa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Qn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new b,new b,new b,new b,new b,new b,new b,new b],Qn=new b,ja=new hn,Zr=new b,Kr=new b,Jr=new b,Gi=new b,Wi=new b,br=new b,qs=new b,qa=new b,Ya=new b,Sr=new b;function zl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Sr.fromArray(r,s);let o=i.x*Math.abs(Sr.x)+i.y*Math.abs(Sr.y)+i.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xm=new hn,Ys=new b,kl=new b,Rn=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ys,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(kl)),this.expandByPoint(Ys.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new b,Hl=new b,Za=new b,Xi=new b,Vl=new b,Ka=new b,Gl=new b,Ir=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Hl.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Hl);let s=.5*e.distanceTo(t),a=-this.direction.dot(Za),o=Xi.dot(this.direction),l=-Xi.dot(Za),c=Xi.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Hl).addScaledVector(Za,u),p}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,i,s){Vl.subVectors(t,e),Ka.subVectors(n,e),Gl.crossVectors(Vl,Ka);let a,o=this.direction.dot(Gl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Xi.subVectors(this.origin,e);let l=a*this.direction.dot(Ka.crossVectors(Xi,Ka));if(l<0)return null;let c=a*this.direction.dot(Vl.cross(Xi));if(c<0||l+c>o)return null;let h=-a*Xi.dot(Gl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class r{constructor(e,t,n,i,s,a,o,l,c,h,d,u,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,u,p,f,g,m)}set(e,t,n,i,s,a,o,l,c,h,d,u,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/$r.setFromMatrixColumn(e,0).length(),s=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u-g*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,qm)}lookAt(e,t,n){let i=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ji.crossVectors(n,Ln),ji.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ji.crossVectors(n,Ln)),ji.normalize(),Ja.crossVectors(Ln,ji),i[0]=ji.x,i[4]=Ja.x,i[8]=Ln.x,i[1]=ji.y,i[5]=Ja.y,i[9]=Ln.y,i[2]=ji.z,i[6]=Ja.z,i[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],g=n[6],m=n[10],v=n[14],y=n[3],_=n[7],x=n[11],E=n[15],S=i[0],w=i[4],A=i[8],I=i[12],O=i[1],V=i[5],k=i[9],D=i[13],B=i[2],H=i[6],Y=i[10],te=i[14],ie=i[3],ce=i[7],ne=i[11],$=i[15];return s[0]=a*S+o*O+l*B+c*ie,s[4]=a*w+o*V+l*H+c*ce,s[8]=a*A+o*k+l*Y+c*ne,s[12]=a*I+o*D+l*te+c*$,s[1]=h*S+d*O+u*B+p*ie,s[5]=h*w+d*V+u*H+p*ce,s[9]=h*A+d*k+u*Y+p*ne,s[13]=h*I+d*D+u*te+p*$,s[2]=f*S+g*O+m*B+v*ie,s[6]=f*w+g*V+m*H+v*ce,s[10]=f*A+g*k+m*Y+v*ne,s[14]=f*I+g*D+m*te+v*$,s[3]=y*S+_*O+x*B+E*ie,s[7]=y*w+_*V+x*H+E*ce,s[11]=y*A+_*k+x*Y+E*ne,s[15]=y*I+_*D+x*te+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],y=d*m*c-g*u*c+g*l*p-o*m*p-d*l*v+o*u*v,_=f*u*c-h*m*c-f*l*p+a*m*p+h*l*v-a*u*v,x=h*g*c-f*d*c+f*o*p-a*g*p-h*o*v+a*d*v,E=f*d*l-h*g*l-f*o*u+a*g*u+h*o*m-a*d*m,S=t*y+n*_+i*x+s*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=y*w,e[1]=(g*u*s-d*m*s-g*i*p+n*m*p+d*i*v-n*u*v)*w,e[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*v+n*l*v)*w,e[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*p-n*l*p)*w,e[4]=_*w,e[5]=(h*m*s-f*u*s+f*i*p-t*m*p-h*i*v+t*u*v)*w,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*v-t*l*v)*w,e[7]=(a*u*s-h*l*s+h*i*c-t*u*c-a*i*p+t*l*p)*w,e[8]=x*w,e[9]=(f*d*s-h*g*s-f*n*p+t*g*p+h*n*v-t*d*v)*w,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*v+t*o*v)*w,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*p-t*o*p)*w,e[12]=E*w,e[13]=(h*g*i-f*d*i+f*n*u-t*g*u-h*n*m+t*d*m)*w,e[14]=(f*o*i-a*g*i-f*n*l+t*g*l+a*n*m-t*o*m)*w,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,g=a*h,m=a*d,v=o*d,y=l*c,_=l*h,x=l*d,E=n.x,S=n.y,w=n.z;return i[0]=(1-(g+v))*E,i[1]=(p+x)*E,i[2]=(f-_)*E,i[3]=0,i[4]=(p-x)*S,i[5]=(1-(u+v))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(f+_)*w,i[9]=(m-y)*w,i[10]=(1-(u+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=$r.set(i[0],i[1],i[2]).length(),a=$r.set(i[4],i[5],i[6]).length(),o=$r.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ei.copy(this);let l=1/s,c=1/a,h=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,f;if(o===bs)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Uo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),u=(t+e)*c,p=(n+i)*h,f,g;if(o===bs)f=(a+s)*d,g=-2*d;else{if(o!==Uo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,g=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$r=new b,ei=new Ue,jm=new b(0,0,0),qm=new b(1,1,1),ji=new b,Ja=new b,Ln=new b,md=new Ue,gd=new Lt,un=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Ym=0,vd=new b,Qr=new Lt,yi=new Ue,$a=new b,Zs=new b,Zm=new b,Km=new Lt,yd=new b(1,0,0),_d=new b(0,1,0),xd=new b(0,0,1),Md={type:"added"},Jm={type:"removed"},es={type:"childadded",child:null},Wl={type:"childremoved",child:null},Ct=class r extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new b,t=new un,n=new Lt,i=new b(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new nt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Zs,$a,this.up):yi.lookAt($a,Zs,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),Qr.setFromRotationMatrix(yi),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Md),es.child=e,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Md),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,Zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ct.DEFAULT_UP=new b(0,1,0),Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new b,_i=new b,Xl=new b,xi=new b,ts=new b,ns=new b,bd=new b,jl=new b,ql=new b,Yl=new b,Zl=new pt,Kl=new pt,Jl=new pt,Si=class r{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ti.subVectors(e,t),i.cross(ti);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ti.subVectors(i,t),_i.subVectors(n,t),Xl.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(_i),l=ti.dot(Xl),c=_i.dot(_i),h=_i.dot(Xl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Zl.setScalar(0),Kl.setScalar(0),Jl.setScalar(0),Zl.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Zl,s.x),a.addScaledVector(Kl,s.y),a.addScaledVector(Jl,s.z),a}static isFrontFacing(e,t,n,i){return ti.subVectors(n,t),_i.subVectors(e,t),ti.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),.5*ti.cross(_i).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;ts.subVectors(i,n),ns.subVectors(s,n),jl.subVectors(e,n);let l=ts.dot(jl),c=ns.dot(jl);if(l<=0&&c<=0)return t.copy(n);ql.subVectors(e,i);let h=ts.dot(ql),d=ns.dot(ql);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ts,a);Yl.subVectors(e,s);let p=ts.dot(Yl),f=ns.dot(Yl);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ns,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return bd.subVectors(s,i),o=(d-h)/(d-h+(p-f)),t.copy(i).addScaledVector(bd,o);let v=1/(m+g+u);return a=g*v,o=u*v,t.copy(n).addScaledVector(ts,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function $l(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=Zc(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=$l(a,s,e+1/3),this.g=$l(a,s,e),this.b=$l(a,s,e-1/3)}return ct.toWorkingColorSpace(this,i),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ct.fromWorkingColorSpace(cn.copy(this),e),65536*Math.round(Gt(255*cn.r,0,255))+256*Math.round(Gt(255*cn.g,0,255))+Math.round(Gt(255*cn.b,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,s=cn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=yt){ct.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,i=cn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Qa);let n=la(qi.h,Qa.h,t),i=la(qi.s,Qa.s,t),s=la(qi.l,Qa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ee;Ee.NAMES=Hp;var $m=0,yn=class extends er{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Hn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=xc,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_c&&(n.blendSrc=this.blendSrc),this.blendDst!==xc&&(n.blendDst=this.blendDst),this.blendEquation!==Cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nt=class extends yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ei=Qm();function Qm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function eg(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Gt(r,-65504,65504),Ei.floatView[0]=r;let e=Ei.uint32View[0],t=e>>23&511;return Ei.baseTable[t]+((8388607&e)>>Ei.shiftTable[t])}function tg(r){let e=r>>10;return Ei.uint32View[0]=Ei.mantissaTable[Ei.offsetTable[e]+(1023&r)]+Ei.exponentTable[e],Ei.floatView[0]}var Ni={toHalfFloat:eg,fromHalfFloat:tg},Vt=new b,eo=new de,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yc&&(e.usage=this.usage),e}};var tr=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},ng=0,kn=new Ue,Ql=new Ct,is=new b,Nn=new hn,Ks=new hn,Jt=new b,dt=class r extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?Bo:tr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new b,1/0);if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Nn.min,Ks.min),Nn.expandByPoint(Jt),Jt.addVectors(Nn.max,Ks.max),Nn.expandByPoint(Jt)):(Nn.expandByPoint(Ks.min),Nn.expandByPoint(Ks.max))}Nn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Jt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(e,c),Jt.add(is)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new b,l[A]=new b;let c=new b,h=new b,d=new b,u=new de,p=new de,f=new de,g=new b,m=new b;function v(A,I,O){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,O),u.fromBufferAttribute(s,A),p.fromBufferAttribute(s,I),f.fromBufferAttribute(s,O),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let V=1/(p.x*f.y-f.x*p.y);isFinite(V)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(V),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(V),o[A].add(g),o[I].add(g),o[O].add(g),l[A].add(m),l[I].add(m),l[O].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,I=y.length;A<I;++A){let O=y[A],V=O.start;for(let k=V,D=V+O.count;k<D;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new b,x=new b,E=new b,S=new b;function w(A){E.fromBufferAttribute(i,A),S.copy(E);let I=o[A];_.copy(I),_.sub(E.multiplyScalar(E.dot(I))).normalize(),x.crossVectors(S,I);let O=x.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,O)}for(let A=0,I=y.length;A<I;++A){let O=y[A],V=O.start;for(let k=V,D=V+O.count;k<D;k+=3)w(e.getX(k+0)),w(e.getX(k+1)),w(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new b,s=new b,a=new b,o=new b,l=new b,c=new b,h=new b,d=new b;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new It(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sd=new Ue,Er=new Ir,to=new Rn,Ed=new b,no=new b,io=new b,ro=new b,ec=new b,so=new b,wd=new b,ao=new b,ke=class extends Ct{constructor(e=new dt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){so.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(ec.fromBufferAttribute(d,e),a?so.addScaledVector(ec,h):so.addScaledVector(ec.sub(t),h))}t.add(so)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),Er.copy(e.ray).recast(e.near),to.containsPoint(Er.origin)===!1&&(Er.intersectSphere(to,Ed)===null||Er.origin.distanceToSquared(Ed)>(e.far-e.near)**2))return;Sd.copy(s).invert(),Er.copy(e.ray).applyMatrix4(Sd),n.boundingBox!==null&&Er.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Er)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));y<_;y+=3)i=oo(this,v,e,n,c,h,d,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)i=oo(this,a,e,n,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<_;y+=3)i=oo(this,v,e,n,c,h,d,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)i=oo(this,a,e,n,c,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function oo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,no),r.getVertexPosition(l,io),r.getVertexPosition(c,ro);let h=(function(d,u,p,f,g,m,v,y){let _;if(_=u.side===1?f.intersectTriangle(v,m,g,!0,y):f.intersectTriangle(g,m,v,u.side===0,y),_===null)return null;ao.copy(y),ao.applyMatrix4(d.matrixWorld);let x=p.ray.origin.distanceTo(ao);return x<p.near||x>p.far?null:{distance:x,point:ao.clone(),object:d}})(r,e,t,n,no,io,ro,wd);if(h){let d=new b;Si.getBarycoord(wd,no,io,ro,d),i&&(h.uv=Si.getInterpolatedAttribute(i,o,l,c,d,new de)),s&&(h.uv1=Si.getInterpolatedAttribute(s,o,l,c,d,new de)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,l,c,d,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new b,materialIndex:0};Si.getNormal(no,io,ro,u.normal),h.face=u,h.barycoord=d}return h}var nr=class r extends dt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(g,m,v,y,_,x,E,S,w,A,I){let O=x/w,V=E/A,k=x/2,D=E/2,B=S/2,H=w+1,Y=A+1,te=0,ie=0,ce=new b;for(let ne=0;ne<Y;ne++){let $=ne*V-D;for(let N=0;N<H;N++){let le=N*O-k;ce[g]=le*y,ce[m]=$*_,ce[v]=B,c.push(ce.x,ce.y,ce.z),ce[g]=0,ce[m]=0,ce[v]=S>0?1:-1,h.push(ce.x,ce.y,ce.z),d.push(N/w),d.push(1-ne/A),te+=1}}for(let ne=0;ne<A;ne++)for(let $=0;$<w;$++){let N=u+$+H*ne,le=u+$+H*(ne+1),ue=u+($+1)+H*(ne+1),ae=u+($+1)+H*ne;l.push(N,le,ae),l.push(le,ue,ae),ie+=6}o.addGroup(p,ie,I),p+=ie,u+=te}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function gn(r){let e={};for(let t=0;t<r.length;t++){let n=Es(r[t]);for(let i in n)e[i]=n[i]}return e}function Vp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var ig={clone:Es,merge:gn},li=class extends yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ya=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=bs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new b,Td=new de,Ad=new de,qt=class extends ya{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ss*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ps*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ss*Math.atan(Math.tan(.5*ps*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Td,Ad),t.subVectors(Ad,Td)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ps*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=-90,Qc=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(rs,1,e,t);i.layers=this.layers,this.add(i);let s=new qt(rs,1,e,t);s.layers=this.layers,this.add(s);let a=new qt(rs,1,e,t);a.layers=this.layers,this.add(a);let o=new qt(rs,1,e,t);o.layers=this.layers,this.add(o);let l=new qt(rs,1,e,t);l.layers=this.layers,this.add(l);let c=new qt(rs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===bs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Uo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Fo=class extends $t{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:gs,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eh=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Fo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nr(5,5,5),s=new li({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new ke(i,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=Dt),new Qc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},tc=new b,rg=new b,sg=new nt,bi=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=tc.subVectors(n,t).cross(rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sg.getNormalMatrix(e),i=this.coplanarPoint(tc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Rn,lo=new b,ws=class{constructor(e=new bi,t=new bi,n=new bi,i=new bi,s=new bi,a=new bi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],f=i[9],g=i[10],m=i[11],v=i[12],y=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-s,u-c,m-p,x-v).normalize(),n[1].setComponents(l+s,u+c,m+p,x+v).normalize(),n[2].setComponents(l+a,u+h,m+f,x+y).normalize(),n[3].setComponents(l-a,u-h,m-f,x-y).normalize(),n[4].setComponents(l-o,u-d,m-g,x-_).normalize(),t===bs)n[5].setComponents(l+o,u+d,m+g,x+_).normalize();else{if(t!==Uo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){return wr.center.set(0,0,0),wr.radius=.7071067811865476,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(lo.x=i.normal.x>0?e.max.x:e.min.x,lo.y=i.normal.y>0?e.max.y:e.min.y,lo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function ag(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=r.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=r.SHORT;else if(o instanceof Uint32Array)d=r.UNSIGNED_INT;else if(o instanceof Int32Array)d=r.INT;else if(o instanceof Int8Array)d=r.BYTE;else if(o instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var ci=class r extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let y=v*u-a;for(let _=0;_<c;_++){let x=_*d-s;f.push(x,-y,0),g.push(0,0,1),m.push(_/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<o;y++){let _=y+c*v,x=y+c*(v+1),E=y+1+c*(v+1),S=y+1+c*v;p.push(_,x,S),p.push(x,E,S)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},rt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Te={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},si={basic:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ee(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ee(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:gn([Te.common,Te.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:gn([Te.lights,Te.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};si.physical={uniforms:gn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var co={r:0,b:0,g:0},Tr=new un,og=new Ue;function lg(r,e,t,n,i,s,a){let o=new Ee(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(co,Vp(r)),n.buffers.color.setClear(co.r,co.g,co.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,y=f(m);y===null?g(o,h):y&&y.isColor&&(g(y,1),v=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let y=f(v);y&&(y.isCubeTexture||y.mapping===ul)?(c===void 0&&(c=new ke(new nr(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Es(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,x,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Tr.copy(v.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(Tr)),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==vt,d===y&&u===y.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=y,u=y.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ke(new ci(2,2),new li({name:"BackgroundMaterial",uniforms:Es(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=y,u=y.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function cg(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let y=[],_=[],x=[];for(let E=0;E<t;E++)y[E]=0,_[E]=0,x[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:_,attributeDivisors:x,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let y=0,_=v.length;y<_;y++)v[y]=0}function d(v){u(v,0)}function u(v,y){let _=s.newAttributes,x=s.enabledAttributes,E=s.attributeDivisors;_[v]=1,x[v]===0&&(r.enableVertexAttribArray(v),x[v]=1),E[v]!==y&&(r.vertexAttribDivisor(v,y),E[v]=y)}function p(){let v=s.newAttributes,y=s.enabledAttributes;for(let _=0,x=y.length;_<x;_++)y[_]!==v[_]&&(r.disableVertexAttribArray(_),y[_]=0)}function f(v,y,_,x,E,S,w){w===!0?r.vertexAttribIPointer(v,y,_,E,S):r.vertexAttribPointer(v,y,_,x,E,S)}function g(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,y,_,x,E){let S=!1,w=(function(A,I,O){let V=O.wireframe===!0,k=n[A.id];k===void 0&&(k={},n[A.id]=k);let D=k[I.id];D===void 0&&(D={},k[I.id]=D);let B=D[V];return B===void 0&&(B=c(r.createVertexArray()),D[V]=B),B})(x,_,y);s!==w&&(s=w,o(s.object)),S=(function(A,I,O,V){let k=s.attributes,D=I.attributes,B=0,H=O.getAttributes();for(let Y in H)if(H[Y].location>=0){let te=k[Y],ie=D[Y];if(ie===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(ie=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(ie=A.instanceColor)),te===void 0||te.attribute!==ie||ie&&te.data!==ie.data)return!0;B++}return s.attributesNum!==B||s.index!==V})(v,x,_,E),S&&(function(A,I,O,V){let k={},D=I.attributes,B=0,H=O.getAttributes();for(let Y in H)if(H[Y].location>=0){let te=D[Y];te===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(te=A.instanceColor));let ie={};ie.attribute=te,te&&te.data&&(ie.data=te.data),k[Y]=ie,B++}s.attributes=k,s.attributesNum=B,s.index=V})(v,x,_,E),E!==null&&e.update(E,r.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(A,I,O,V){h();let k=V.attributes,D=O.getAttributes(),B=I.defaultAttributeValues;for(let H in D){let Y=D[H];if(Y.location>=0){let te=k[H];if(te===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(te=A.instanceColor)),te!==void 0){let ie=te.normalized,ce=te.itemSize,ne=e.get(te);if(ne===void 0)continue;let $=ne.buffer,N=ne.type,le=ne.bytesPerElement,ue=N===r.INT||N===r.UNSIGNED_INT||te.gpuType===Gh;if(te.isInterleavedBufferAttribute){let ae=te.data,P=ae.stride,R=te.offset;if(ae.isInstancedInterleavedBuffer){for(let G=0;G<Y.locationSize;G++)u(Y.location+G,ae.meshPerAttribute);A.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let G=0;G<Y.locationSize;G++)d(Y.location+G);r.bindBuffer(r.ARRAY_BUFFER,$);for(let G=0;G<Y.locationSize;G++)f(Y.location+G,ce/Y.locationSize,N,ie,P*le,(R+ce/Y.locationSize*G)*le,ue)}else{if(te.isInstancedBufferAttribute){for(let ae=0;ae<Y.locationSize;ae++)u(Y.location+ae,te.meshPerAttribute);A.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ae=0;ae<Y.locationSize;ae++)d(Y.location+ae);r.bindBuffer(r.ARRAY_BUFFER,$);for(let ae=0;ae<Y.locationSize;ae++)f(Y.location+ae,ce/Y.locationSize,N,ie,ce*le,ce/Y.locationSize*ae*le,ue)}}else if(B!==void 0){let ie=B[H];if(ie!==void 0)switch(ie.length){case 2:r.vertexAttrib2fv(Y.location,ie);break;case 3:r.vertexAttrib3fv(Y.location,ie);break;case 4:r.vertexAttrib4fv(Y.location,ie);break;default:r.vertexAttrib1fv(Y.location,ie)}}}}p()})(v,y,_,x),E!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in n){let y=n[v];for(let _ in y){let x=y[_];for(let E in x)l(x[E].object),delete x[E];delete y[_]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let y=n[v.id];for(let _ in y){let x=y[_];for(let E in x)l(x[E].object),delete x[E];delete y[_]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let y in n){let _=n[y];if(_[v.id]===void 0)continue;let x=_[v.id];for(let E in x)l(x[E].object),delete x[E];delete _[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function hg(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,n,1)}}}function ug(r,e,t,n){let i;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(u){return u===Tn||n.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Qi&&n.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==vn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function dg(r){let e=this,t=null,n=0,i=!1,s=!1,a=new bi,o=new nt,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=u+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=u;y!==f;++y,_+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,y=4*v,_=m.clippingState||null;l.value=_,_=c(p,d,y,u);for(let x=0;x!==y;++x)_[x]=t[x];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function pg(r){let e=new WeakMap;function t(i,s){return s===da?i.mapping=gs:s===Mc&&(i.mapping=vs),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===da||s===Mc){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new eh(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Ts=class extends ya{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rd=[.125,.215,.35,.446,.526,.582],Js=20,nc=new Ts,Cd=new Ee,ic=null,rc=0,sc=0,ac=!1,Rr=(1+Math.sqrt(5))/2,ss=1/Rr,Pd=[new b(-Rr,ss,0),new b(Rr,ss,0),new b(-ss,0,Rr),new b(ss,0,Rr),new b(0,Rr,-ss),new b(0,Rr,ss),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ic=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,rc,sc),this._renderer.xr.enabled=ac,e.scissorTest=!1,ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ic=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:_n,format:Tn,colorSpace:Wt,depthBuffer:!1},i=Id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Rd.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=Rd[u-a+4-1]:u===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,y=[m,m,v,m,v,v,m,m,v,v,m,v],_=6,x=6,E=3,S=2,w=1,A=new Float32Array(E*x*_),I=new Float32Array(S*x*_),O=new Float32Array(w*x*_);for(let k=0;k<_;k++){let D=k%3*2/3-1,B=k>2?0:-1,H=[D,B,0,D+2/3,B,0,D+2/3,B+1,0,D,B,0,D+2/3,B+1,0,D,B+1,0];A.set(H,E*x*k),I.set(y,S*x*k);let Y=[k,k,k,k,k,k];O.set(Y,w*x*k)}let V=new dt;V.setAttribute("position",new It(A,E)),V.setAttribute("uv",new It(I,S)),V.setAttribute("faceIndex",new It(O,w)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Js),h=new b(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,nc)}_sceneToCubeUV(e,t,n,i){let s=new qt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Cd),l.toneMapping=0,l.autoClear=!1;let d=new Nt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new ke(new nr,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(Cd),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let v=this._cubeSize;ho(i,m*v,g>2?v:0,v,v),l.setRenderTarget(i),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===gs||e.mapping===vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ho(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,nc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Pd[(i-s-1)%Pd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ke(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Js;g>Js&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let x=0;x<Js;++x){let E=x/f,S=Math.exp(-E*E/2);m.push(S),x===0?v+=S:x<g&&(v+=2*S)}for(let x=0;x<m.length;x++)m[x]=m[x]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let _=this._sizeLods[i];ho(t,3*_*(i>y-4?i-y+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,nc)}};function Id(r,e,t){let n=new Ti(r,e,t);return n.texture.mapping=ul,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ho(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ld(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Nd(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function fg(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===da||s===Mc,o=s===gs||s===vs;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new zo(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new zo(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function mg(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&aa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gg(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let m=0,v=g.length;m<v;m+=3){let y=g[m+0],_=g[m+1],x=g[m+2];c.push(y,_,_,x,x,y)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let y=m+0,_=m+1,x=m+2;c.push(y,_,_,x,x,y)}}}let p=new(kp(c)?Bo:tr)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function vg(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,n,1)}}}function yg(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function _g(r,e,t){let n=new WeakMap,i=new pt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==h){let A=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),f===!0&&(y=3);let _=a.attributes.position.count*y,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*x*4*h),S=new Oo(E,_,x,h);S.type=vn,S.needsUpdate=!0;let w=4*y;for(let I=0;I<h;I++){let O=g[I],V=m[I],k=v[I],D=_*x*4*I;for(let B=0;B<O.count;B++){let H=B*w;u===!0&&(i.fromBufferAttribute(O,B),E[D+H+0]=i.x,E[D+H+1]=i.y,E[D+H+2]=i.z,E[D+H+3]=0),p===!0&&(i.fromBufferAttribute(V,B),E[D+H+4]=i.x,E[D+H+5]=i.y,E[D+H+6]=i.z,E[D+H+7]=0),f===!0&&(i.fromBufferAttribute(k,B),E[D+H+8]=i.x,E[D+H+9]=i.y,E[D+H+10]=i.z,E[D+H+11]=k.itemSize===4?i.w:1)}}d={count:h,texture:S,size:new de(_,x)},n.set(a,d),a.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function xg(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var ko=class extends $t{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==ma&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ma&&(n=Pr),n===void 0&&h===_s&&(n=ys),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wp=new $t,Ud=new ko(1,1),Xp=new Oo,jp=new $c,qp=new Fo,Dd=[],Od=[],Bd=new Float32Array(16),Fd=new Float32Array(9),zd=new Float32Array(4);function Us(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Dd[i];if(s===void 0&&(s=new Float32Array(i),Dd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Yt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Zt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function fl(r,e){let t=Od[e];t===void 0&&(t=new Int32Array(e),Od[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Mg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function bg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2fv(this.addr,e),Zt(t,e)}}function Sg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;r.uniform3fv(this.addr,e),Zt(t,e)}}function Eg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4fv(this.addr,e),Zt(t,e)}}function wg(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;zd.set(n),r.uniformMatrix2fv(this.addr,!1,zd),Zt(t,n)}}function Tg(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Fd.set(n),r.uniformMatrix3fv(this.addr,!1,Fd),Zt(t,n)}}function Ag(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Bd.set(n),r.uniformMatrix4fv(this.addr,!1,Bd),Zt(t,n)}}function Rg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Cg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2iv(this.addr,e),Zt(t,e)}}function Pg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;r.uniform3iv(this.addr,e),Zt(t,e)}}function Ig(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4iv(this.addr,e),Zt(t,e)}}function Lg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ng(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2uiv(this.addr,e),Zt(t,e)}}function Ug(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;r.uniform3uiv(this.addr,e),Zt(t,e)}}function Dg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4uiv(this.addr,e),Zt(t,e)}}function Og(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Ud.compareFunction=515,s=Ud):s=Wp,t.setTexture2D(e||s,i)}function Bg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jp,i)}function Fg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qp,i)}function zg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Xp,i)}function kg(r,e){r.uniform1fv(this.addr,e)}function Hg(r,e){let t=Us(e,this.size,2);r.uniform2fv(this.addr,t)}function Vg(r,e){let t=Us(e,this.size,3);r.uniform3fv(this.addr,t)}function Gg(r,e){let t=Us(e,this.size,4);r.uniform4fv(this.addr,t)}function Wg(r,e){let t=Us(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Xg(r,e){let t=Us(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function jg(r,e){let t=Us(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function qg(r,e){r.uniform1iv(this.addr,e)}function Yg(r,e){r.uniform2iv(this.addr,e)}function Zg(r,e){r.uniform3iv(this.addr,e)}function Kg(r,e){r.uniform4iv(this.addr,e)}function Jg(r,e){r.uniform1uiv(this.addr,e)}function $g(r,e){r.uniform2uiv(this.addr,e)}function Qg(r,e){r.uniform3uiv(this.addr,e)}function e0(r,e){r.uniform4uiv(this.addr,e)}function t0(r,e,t){let n=this.cache,i=e.length,s=fl(t,i);Yt(n,s)||(r.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Wp,s[a])}function n0(r,e,t){let n=this.cache,i=e.length,s=fl(t,i);Yt(n,s)||(r.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||jp,s[a])}function i0(r,e,t){let n=this.cache,i=e.length,s=fl(t,i);Yt(n,s)||(r.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||qp,s[a])}function r0(r,e,t){let n=this.cache,i=e.length,s=fl(t,i);Yt(n,s)||(r.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Xp,s[a])}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return Eg;case 35674:return wg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Ng;case 36295:return Ug;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return zg}})(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Vg;case 35666:return Gg;case 35674:return Wg;case 35675:return Xg;case 35676:return jg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Kg;case 5125:return Jg;case 36294:return $g;case 36295:return Qg;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return r0}})(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function kd(r,e){r.seq.push(e),r.map[e.id]=e}function s0(r,e,t){let n=r.name,i=n.length;for(oc.lastIndex=0;;){let s=oc.exec(n),a=oc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){kd(t,c===void 0?new th(o,r,e):new nh(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ih(o),kd(t,h)),t=h}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);s0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Hd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var a0=0,Vd=new nt;function Gd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function o0(r,e){let t=(function(n){ct._getMatrix(Vd,ct.workingColorSpace,n);let i=`mat3( ${Vd.elements.map((s=>s.toFixed(4)))} )`;switch(ct.getTransfer(n)){case pl:return[i,"LinearTransferOETF"];case vt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l0(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uo=new b;function c0(){return ct.getLuminanceCoefficients(uo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${uo.x.toFixed(4)}, ${uo.y.toFixed(4)}, ${uo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $s(r){return r!==""}function Wd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(r){return r.replace(h0,d0)}var u0=new Map;function d0(r,e){let t=rt[e];if(t===void 0){let n=u0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return rh(t)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(r){return r.replace(p0,f0)}function f0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function m0(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(V){let k="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===1?k="SHADOWMAP_TYPE_PCF":V.shadowMapType===2?k="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===3&&(k="SHADOWMAP_TYPE_VSM"),k})(t),c=(function(V){let k="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case gs:case vs:k="ENVMAP_TYPE_CUBE";break;case ul:k="ENVMAP_TYPE_CUBE_UV"}return k})(t),h=(function(V){let k="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===vs&&(k="ENVMAP_MODE_REFRACTION"),k})(t),d=(function(V){let k="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case 0:k="ENVMAP_BLENDING_MULTIPLY";break;case 1:k="ENVMAP_BLENDING_MIX";break;case 2:k="ENVMAP_BLENDING_ADD"}return k})(t),u=(function(V){let k=V.envMapCubeUVHeight;if(k===null)return null;let D=Math.log2(k)-2,B=1/k;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:B,maxMip:D}})(t),p=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)})(t),f=(function(V){let k=[];for(let D in V){let B=V[D];B!==!1&&k.push("#define "+D+" "+B)}return k.join(`
`)})(s),g=i.createProgram(),m,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($s).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($s).join(`
`),v.length>0&&(v+=`
`)):(m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),v=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?rt.tonemapping_pars_fragment:"",t.toneMapping!==0?l0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,o0("linearToOutputTexel",t.outputColorSpace),c0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),a=rh(a),a=Wd(a,t),a=Xd(a,t),o=rh(o),o=Wd(o,t),o=Xd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=y+m+a,x=y+v+o,E=Hd(i,i.VERTEX_SHADER,_),S=Hd(i,i.FRAGMENT_SHADER,x);function w(V){if(r.debug.checkShaderErrors){let k=i.getProgramInfoLog(g).trim(),D=i.getShaderInfoLog(E).trim(),B=i.getShaderInfoLog(S).trim(),H=!0,Y=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,E,S);else{let te=Gd(i,E,"vertex"),ie=Gd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+k+`
`+te+`
`+ie)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):D!==""&&B!==""||(Y=!1);Y&&(V.diagnostics={runnable:H,programLog:k,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:v}})}i.deleteShader(E),i.deleteShader(S),A=new ms(i,g),I=(function(k,D){let B={},H=k.getProgramParameter(D,k.ACTIVE_ATTRIBUTES);for(let Y=0;Y<H;Y++){let te=k.getActiveAttrib(D,Y),ie=te.name,ce=1;te.type===k.FLOAT_MAT2&&(ce=2),te.type===k.FLOAT_MAT3&&(ce=3),te.type===k.FLOAT_MAT4&&(ce=4),B[ie]={type:te.type,location:k.getAttribLocation(D,ie),locationSize:ce}}return B})(i,g)}let A,I;i.attachShader(g,E),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return A===void 0&&w(this),A},this.getAttributes=function(){return I===void 0&&w(this),I};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(g,37297)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=S,this}var g0=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ah(e),t.set(e,n)),n}},ah=class{constructor(e){this.id=g0++,this.code=e,this.usedTimes=0}};function v0(r,e,t,n,i,s,a){let o=new va,l=new sh,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,y,_,x){let E=_.fog,S=x.geometry,w=m.isMeshStandardMaterial?_.environment:null,A=(m.isMeshStandardMaterial?t:e).get(m.envMap||w),I=A&&A.mapping===ul?A.image.height:null,O=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let V=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,k=V!==void 0?V.length:0,D,B,H,Y,te=0;if(S.morphAttributes.position!==void 0&&(te=1),S.morphAttributes.normal!==void 0&&(te=2),S.morphAttributes.color!==void 0&&(te=3),O){let Be=si[O];D=Be.vertexShader,B=Be.fragmentShader}else D=m.vertexShader,B=m.fragmentShader,l.update(m),H=l.getVertexShaderID(m),Y=l.getFragmentShaderID(m);let ie=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),ne=x.isInstancedMesh===!0,$=x.isBatchedMesh===!0,N=!!m.map,le=!!m.matcap,ue=!!A,ae=!!m.aoMap,P=!!m.lightMap,R=!!m.bumpMap,G=!!m.normalMap,U=!!m.displacementMap,F=!!m.emissiveMap,W=!!m.metalnessMap,M=!!m.roughnessMap,L=m.anisotropy>0,Z=m.clearcoat>0,oe=m.dispersion>0,K=m.iridescence>0,he=m.sheen>0,ee=m.transmission>0,se=L&&!!m.anisotropyMap,ge=Z&&!!m.clearcoatMap,_e=Z&&!!m.clearcoatNormalMap,ve=Z&&!!m.clearcoatRoughnessMap,pe=K&&!!m.iridescenceMap,Se=K&&!!m.iridescenceThicknessMap,We=he&&!!m.sheenColorMap,me=he&&!!m.sheenRoughnessMap,Ke=!!m.specularMap,Je=!!m.specularColorMap,ht=!!m.specularIntensityMap,Ae=ee&&!!m.transmissionMap,Pe=ee&&!!m.thicknessMap,tt=!!m.gradientMap,zt=!!m.alphaMap,kt=m.alphaTest>0,we=!!m.alphaHash,Oe=!!m.extensions,Xe=0;m.toneMapped&&(ie!==null&&ie.isXRRenderTarget!==!0||(Xe=r.toneMapping));let j={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:D,fragmentShader:B,defines:m.defines,customVertexShaderID:H,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:$,batchingColor:$&&x._colorsTexture!==null,instancing:ne,instancingColor:ne&&x.instanceColor!==null,instancingMorph:ne&&x.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?r.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Wt,alphaToCoverage:!!m.alphaToCoverage,map:N,matcap:le,envMap:ue,envMapMode:ue&&A.mapping,envMapCubeUVHeight:I,aoMap:ae,lightMap:P,bumpMap:R,normalMap:G,displacementMap:u&&U,emissiveMap:F,normalMapObjectSpace:G&&m.normalMapType===1,normalMapTangentSpace:G&&m.normalMapType===0,metalnessMap:W,roughnessMap:M,anisotropy:L,anisotropyMap:se,clearcoat:Z,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,dispersion:oe,iridescence:K,iridescenceMap:pe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:We,sheenRoughnessMap:me,specularMap:Ke,specularColorMap:Je,specularIntensityMap:ht,transmission:ee,transmissionMap:Ae,thicknessMap:Pe,gradientMap:tt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:zt,alphaTest:kt,alphaHash:we,combine:m.combine,mapUv:N&&g(m.map.channel),aoMapUv:ae&&g(m.aoMap.channel),lightMapUv:P&&g(m.lightMap.channel),bumpMapUv:R&&g(m.bumpMap.channel),normalMapUv:G&&g(m.normalMap.channel),displacementMapUv:U&&g(m.displacementMap.channel),emissiveMapUv:F&&g(m.emissiveMap.channel),metalnessMapUv:W&&g(m.metalnessMap.channel),roughnessMapUv:M&&g(m.roughnessMap.channel),anisotropyMapUv:se&&g(m.anisotropyMap.channel),clearcoatMapUv:ge&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:We&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(m.sheenRoughnessMap.channel),specularMapUv:Ke&&g(m.specularMap.channel),specularColorMapUv:Je&&g(m.specularColorMap.channel),specularIntensityMapUv:ht&&g(m.specularIntensityMap.channel),transmissionMapUv:Ae&&g(m.transmissionMap.channel),thicknessMapUv:Pe&&g(m.thicknessMap.channel),alphaMapUv:zt&&g(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(G||L),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!S.attributes.uv&&(N||zt),fog:!!E,useFog:m.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ce,skinning:x.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:te,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:Xe,decodeVideoTexture:N&&m.map.isVideoTexture===!0&&ct.getTransfer(m.map.colorSpace)===vt,decodeVideoTextureEmissive:F&&m.emissiveMap.isVideoTexture===!0&&ct.getTransfer(m.emissiveMap.colorSpace)===vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Oe&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&m.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)v.push(y),v.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)})(v,m),(function(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],y;if(v){let _=si[v];y=ig.clone(_.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,v){let y;for(let _=0,x=h.length;_<x;_++){let E=h[_];if(E.cacheKey===v){y=E,++y.usedTimes;break}}return y===void 0&&(y=new m0(r,v,m,s),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function y0(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function _0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Yd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Zd(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||_0),n.length>1&&n.sort(o||Yd),i.length>1&&i.sort(o||Yd)}}}function x0(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Zd,r.set(e,[i])):t>=n.length?(i=new Zd,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function M0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new Ee};break;case"SpotLight":t={position:new b,direction:new b,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new b,halfWidth:new b,halfHeight:new b}}return r[e.id]=t,t}}}var b0=0;function S0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function E0(r){let e=new M0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new b);let i=new b,s=new Ue,a=new Ue;return{setup:function(o){let l=0,c=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,u=0,p=0,f=0,g=0,m=0,v=0,y=0,_=0,x=0,E=0;o.sort(S0);for(let w=0,A=o.length;w<A;w++){let I=o[w],O=I.color,V=I.intensity,k=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=O.r*V,c+=O.g*V,h+=O.b*V;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],V);E++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,Y=t.get(I);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=I.shadow.matrix,m++}n.directional[d]=B,d++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(O).multiplyScalar(V),B.distance=k,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[p]=B;let H=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,H.updateMatrices(I),I.castShadow&&x++),n.spotLightMatrix[p]=H.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[p]=Y,n.spotShadowMap[p]=D,y++}p++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(O).multiplyScalar(V),B.halfWidth.set(.5*I.width,0,0),B.halfHeight.set(0,.5*I.height,0),n.rectArea[f]=B,f++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let H=I.shadow,Y=t.get(I);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[u]=Y,n.pointShadowMap[u]=D,n.pointShadowMatrix[u]=I.shadow.matrix,v++}n.point[u]=B,u++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(V),B.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[g]=B,g++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===d&&S.pointLength===u&&S.spotLength===p&&S.rectAreaLength===f&&S.hemiLength===g&&S.numDirectionalShadows===m&&S.numPointShadows===v&&S.numSpotShadows===y&&S.numSpotMaps===_&&S.numLightProbes===E||(n.directional.length=d,n.spot.length=p,n.rectArea.length=f,n.point.length=u,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+_-x,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=E,S.directionalLength=d,S.pointLength=u,S.spotLength=p,S.rectAreaLength=f,S.hemiLength=g,S.numDirectionalShadows=m,S.numPointShadows=v,S.numSpotShadows=y,S.numSpotMaps=_,S.numLightProbes=E,n.version=b0++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let y=n.directional[c];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),c++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let y=n.rectArea[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),p++}}},state:n}}function Kd(r){let e=new E0(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function w0(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Kd(r),e.set(t,[s])):n>=i.length?(s=new Kd(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var oh=class extends yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function T0(r,e,t){let n=new ws,i=new de,s=new de,a=new pt,o=new oh({depthPacking:3201}),l=new lh,c={},h=t.maxTextureSize,d={[Hh]:1,[cm]:0,[cr]:2},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new dt;f.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ke(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function y(S,w){let A=e.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ti(i.x,i.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(w,null,A,u,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(w,null,A,p,g,null)}function _(S,w,A,I){let O=null,V=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(V!==void 0)O=V;else if(O=A.isPointLight===!0?l:o,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let k=O.uuid,D=w.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let H=B[D];H===void 0&&(H=O.clone(),B[D]=H,w.addEventListener("dispose",E)),O=H}return O.visible=w.visible,O.wireframe=w.wireframe,O.side=I===3?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:d[w.side],O.alphaMap=w.alphaMap,O.alphaTest=w.alphaTest,O.map=w.map,O.clipShadows=w.clipShadows,O.clippingPlanes=w.clippingPlanes,O.clipIntersection=w.clipIntersection,O.displacementMap=w.displacementMap,O.displacementScale=w.displacementScale,O.displacementBias=w.displacementBias,O.wireframeLinewidth=w.wireframeLinewidth,O.linewidth=w.linewidth,A.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=A),O}function x(S,w,A,I,O){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===3)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let k=e.update(S),D=S.material;if(Array.isArray(D)){let B=k.groups;for(let H=0,Y=B.length;H<Y;H++){let te=B[H],ie=D[te.materialIndex];if(ie&&ie.visible){let ce=_(S,ie,I,O);S.onBeforeShadow(r,S,w,A,k,ce,te),r.renderBufferDirect(A,null,k,ce,S,te),S.onAfterShadow(r,S,w,A,k,ce,te)}}}else if(D.visible){let B=_(S,D,I,O);S.onBeforeShadow(r,S,w,A,k,B,null),r.renderBufferDirect(A,null,k,B,S,null),S.onAfterShadow(r,S,w,A,k,B,null)}}let V=S.children;for(let k=0,D=V.length;k<D;k++)x(V[k],w,A,I,O)}function E(S){S.target.removeEventListener("dispose",E);for(let w in c){let A=c[w],I=S.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}this.render=function(S,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let I=r.getRenderTarget(),O=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),k=r.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=v!==3&&this.type===3,B=v===3&&this.type!==3;for(let H=0,Y=S.length;H<Y;H++){let te=S[H],ie=te.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;i.copy(ie.mapSize);let ce=ie.getFrameExtents();if(i.multiply(ce),s.copy(ie.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ce.x),i.x=s.x*ce.x,ie.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ce.y),i.y=s.y*ce.y,ie.mapSize.y=s.y)),ie.map===null||D===!0||B===!0){let $=this.type!==3?{minFilter:An,magFilter:An}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Ti(i.x,i.y,$),ie.map.texture.name=te.name+".shadowMap",ie.camera.updateProjectionMatrix()}r.setRenderTarget(ie.map),r.clear();let ne=ie.getViewportCount();for(let $=0;$<ne;$++){let N=ie.getViewport($);a.set(s.x*N.x,s.y*N.y,s.x*N.z,s.y*N.w),k.viewport(a),ie.updateMatrices(te,$),n=ie.getFrustum(),x(w,A,ie.camera,te,this.type)}ie.isPointLightShadow!==!0&&this.type===3&&y(ie,A),ie.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(I,O,V)}}var A0={[wm]:1,[Am]:6,[Cm]:7,[Rm]:5,[Tm]:0,[Im]:2,[Lm]:4,[Pm]:3};function R0(r,e){let t=new function(){let M=!1,L=new pt,Z=null,oe=new pt(0,0,0,0);return{setMask:function(K){Z===K||M||(r.colorMask(K,K,K,K),Z=K)},setLocked:function(K){M=K},setClear:function(K,he,ee,se,ge){ge===!0&&(K*=se,he*=se,ee*=se),L.set(K,he,ee,se),oe.equals(L)===!1&&(r.clearColor(K,he,ee,se),oe.copy(L))},reset:function(){M=!1,Z=null,oe.set(-1,0,0,0)}}},n=new function(){let M=!1,L=!1,Z=null,oe=null,K=null;return{setReversed:function(he){if(L!==he){let ee=e.get("EXT_clip_control");L?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let se=K;K=null,this.setClear(se)}L=he},getReversed:function(){return L},setTest:function(he){he?ue(r.DEPTH_TEST):ae(r.DEPTH_TEST)},setMask:function(he){Z===he||M||(r.depthMask(he),Z=he)},setFunc:function(he){if(L&&(he=A0[he]),oe!==he){switch(he){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}oe=he}},setLocked:function(he){M=he},setClear:function(he){K!==he&&(L&&(he=1-he),r.clearDepth(he),K=he)},reset:function(){M=!1,Z=null,oe=null,K=null,L=!1}}},i=new function(){let M=!1,L=null,Z=null,oe=null,K=null,he=null,ee=null,se=null,ge=null;return{setTest:function(_e){M||(_e?ue(r.STENCIL_TEST):ae(r.STENCIL_TEST))},setMask:function(_e){L===_e||M||(r.stencilMask(_e),L=_e)},setFunc:function(_e,ve,pe){Z===_e&&oe===ve&&K===pe||(r.stencilFunc(_e,ve,pe),Z=_e,oe=ve,K=pe)},setOp:function(_e,ve,pe){he===_e&&ee===ve&&se===pe||(r.stencilOp(_e,ve,pe),he=_e,ee=ve,se=pe)},setLocked:function(_e){M=_e},setClear:function(_e){ge!==_e&&(r.clearStencil(_e),ge=_e)},reset:function(){M=!1,L=null,Z=null,oe=null,K=null,he=null,ee=null,se=null,ge=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,y=null,_=null,x=new Ee(0,0,0),E=0,S=!1,w=null,A=null,I=null,O=null,V=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(H)[1]),D=B>=1):H.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),D=B>=2);let Y=null,te={},ie=r.getParameter(r.SCISSOR_BOX),ce=r.getParameter(r.VIEWPORT),ne=new pt().fromArray(ie),$=new pt().fromArray(ce);function N(M,L,Z,oe){let K=new Uint8Array(4),he=r.createTexture();r.bindTexture(M,he),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ee=0;ee<Z;ee++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,oe,0,r.RGBA,r.UNSIGNED_BYTE,K):r.texImage2D(L+ee,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,K);return he}let le={};function ue(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function ae(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}le[r.TEXTURE_2D]=N(r.TEXTURE_2D,r.TEXTURE_2D,1),le[r.TEXTURE_CUBE_MAP]=N(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[r.TEXTURE_2D_ARRAY]=N(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),le[r.TEXTURE_3D]=N(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),ue(r.DEPTH_TEST),n.setFunc(3),U(!1),F(1),ue(r.CULL_FACE),G(0);let P={[Cr]:r.FUNC_ADD,[hm]:r.FUNC_SUBTRACT,[um]:r.FUNC_REVERSE_SUBTRACT};P[103]=r.MIN,P[104]=r.MAX;let R={[dm]:r.ZERO,[pm]:r.ONE,[fm]:r.SRC_COLOR,[_c]:r.SRC_ALPHA,[xm]:r.SRC_ALPHA_SATURATE,[ym]:r.DST_COLOR,[gm]:r.DST_ALPHA,[mm]:r.ONE_MINUS_SRC_COLOR,[xc]:r.ONE_MINUS_SRC_ALPHA,[_m]:r.ONE_MINUS_DST_COLOR,[vm]:r.ONE_MINUS_DST_ALPHA,[Mm]:r.CONSTANT_COLOR,[bm]:r.ONE_MINUS_CONSTANT_COLOR,[Sm]:r.CONSTANT_ALPHA,[Em]:r.ONE_MINUS_CONSTANT_ALPHA};function G(M,L,Z,oe,K,he,ee,se,ge,_e){if(M!==0){if(u===!1&&(ue(r.BLEND),u=!0),M===5)K=K||L,he=he||Z,ee=ee||oe,L===f&&K===v||(r.blendEquationSeparate(P[L],P[K]),f=L,v=K),Z===g&&oe===m&&he===y&&ee===_||(r.blendFuncSeparate(R[Z],R[oe],R[he],R[ee]),g=Z,m=oe,y=he,_=ee),se.equals(x)!==!1&&ge===E||(r.blendColor(se.r,se.g,se.b,ge),x.copy(se),E=ge),p=M,S=!1;else if(M!==p||_e!==S){if(f===Cr&&v===Cr||(r.blendEquation(r.FUNC_ADD),f=Cr,v=Cr),_e)switch(M){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}g=null,m=null,y=null,_=null,x.set(0,0,0),E=0,p=M,S=_e}}else u===!0&&(ae(r.BLEND),u=!1)}function U(M){w!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),w=M)}function F(M){M!==0?(ue(r.CULL_FACE),M!==A&&(M===1?r.cullFace(r.BACK):M===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ae(r.CULL_FACE),A=M}function W(M,L,Z){M?(ue(r.POLYGON_OFFSET_FILL),O===L&&V===Z||(r.polygonOffset(L,Z),O=L,V=Z)):ae(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:ue,disable:ae,bindFramebuffer:function(M,L){return l[M]!==L&&(r.bindFramebuffer(M,L),l[M]=L,M===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=L),M===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(M,L){let Z=h,oe=!1;if(M){Z=c.get(L),Z===void 0&&(Z=[],c.set(L,Z));let K=M.textures;if(Z.length!==K.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let he=0,ee=K.length;he<ee;he++)Z[he]=r.COLOR_ATTACHMENT0+he;Z.length=K.length,oe=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,oe=!0);oe&&r.drawBuffers(Z)},useProgram:function(M){return d!==M&&(r.useProgram(M),d=M,!0)},setBlending:G,setMaterial:function(M,L){M.side===2?ae(r.CULL_FACE):ue(r.CULL_FACE);let Z=M.side===1;L&&(Z=!Z),U(Z),M.blending===1&&M.transparent===!1?G(0):G(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let oe=M.stencilWrite;i.setTest(oe),oe&&(i.setMask(M.stencilWriteMask),i.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),i.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),W(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ue(r.SAMPLE_ALPHA_TO_COVERAGE):ae(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:F,setLineWidth:function(M){M!==I&&(D&&r.lineWidth(M),I=M)},setPolygonOffset:W,setScissorTest:function(M){M?ue(r.SCISSOR_TEST):ae(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+k-1),Y!==M&&(r.activeTexture(M),Y=M)},bindTexture:function(M,L,Z){Z===void 0&&(Z=Y===null?r.TEXTURE0+k-1:Y);let oe=te[Z];oe===void 0&&(oe={type:void 0,texture:void 0},te[Z]=oe),oe.type===M&&oe.texture===L||(Y!==Z&&(r.activeTexture(Z),Y=Z),r.bindTexture(M,L||le[M]),oe.type=M,oe.texture=L)},unbindTexture:function(){let M=te[Y];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,L){let Z=a.get(L);Z===void 0&&(Z=new WeakMap,a.set(L,Z));let oe=Z.get(M);oe===void 0&&(oe=r.getUniformBlockIndex(L,M.name),Z.set(M,oe))},uniformBlockBinding:function(M,L){let Z=a.get(L).get(M);s.get(L)!==Z&&(r.uniformBlockBinding(L,Z,M.__bindingPointIndex),s.set(L,Z))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){ne.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),ne.copy(M))},viewport:function(M){$.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),$.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Y=null,te={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,y=null,_=null,x=new Ee(0,0,0),E=0,S=!1,w=null,A=null,I=null,O=null,V=null,ne.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Jd(r,e,t,n){let i=(function(s){switch(s){case Qi:case Pp:return{byteLength:1,components:1};case fa:case Ip:case _n:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case Pr:case Gh:case vn:return{byteLength:4,components:1};case Lp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Np:case Dp:return r*e;case Op:return r*e*2;case jh:case qh:return r*e/i.components*i.byteLength;case Bp:case Yh:return r*e*2/i.components*i.byteLength;case Up:return r*e*3/i.components*i.byteLength;case Tn:case Zh:return r*e*4/i.components*i.byteLength;case Co:case Po:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Sc:case wc:return Math.max(r,16)*Math.max(e,8)/4;case bc:case Ec:return Math.max(r,8)*Math.max(e,8)/2;case Tc:case Ac:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Rc:case Cc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case No:case Gc:case Wc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Fp:case Xc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case jc:case qc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C0(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,R){return p?new OffscreenCanvas(P,R):ga("canvas")}function g(P,R,G){let U=1,F=ae(P);if((F.width>G||F.height>G)&&(U=G/Math.max(F.width,F.height)),U<1){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let W=Math.floor(U*F.width),M=Math.floor(U*F.height);d===void 0&&(d=f(W,M));let L=R?f(W,M):d;return L.width=W,L.height=M,L.getContext("2d").drawImage(P,0,0,W,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+W+"x"+M+")."),L}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),P}return P}function m(P){return P.generateMipmaps}function v(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(P,R,G,U,F=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let W=R;if(R===r.RED&&(G===r.FLOAT&&(W=r.R32F),G===r.HALF_FLOAT&&(W=r.R16F),G===r.UNSIGNED_BYTE&&(W=r.R8)),R===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.R8UI),G===r.UNSIGNED_SHORT&&(W=r.R16UI),G===r.UNSIGNED_INT&&(W=r.R32UI),G===r.BYTE&&(W=r.R8I),G===r.SHORT&&(W=r.R16I),G===r.INT&&(W=r.R32I)),R===r.RG&&(G===r.FLOAT&&(W=r.RG32F),G===r.HALF_FLOAT&&(W=r.RG16F),G===r.UNSIGNED_BYTE&&(W=r.RG8)),R===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RG8UI),G===r.UNSIGNED_SHORT&&(W=r.RG16UI),G===r.UNSIGNED_INT&&(W=r.RG32UI),G===r.BYTE&&(W=r.RG8I),G===r.SHORT&&(W=r.RG16I),G===r.INT&&(W=r.RG32I)),R===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGB8UI),G===r.UNSIGNED_SHORT&&(W=r.RGB16UI),G===r.UNSIGNED_INT&&(W=r.RGB32UI),G===r.BYTE&&(W=r.RGB8I),G===r.SHORT&&(W=r.RGB16I),G===r.INT&&(W=r.RGB32I)),R===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(W=r.RGBA16UI),G===r.UNSIGNED_INT&&(W=r.RGBA32UI),G===r.BYTE&&(W=r.RGBA8I),G===r.SHORT&&(W=r.RGBA16I),G===r.INT&&(W=r.RGBA32I)),R===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(W=r.RGB9_E5),R===r.RGBA){let M=F?pl:ct.getTransfer(U);G===r.FLOAT&&(W=r.RGBA32F),G===r.HALF_FLOAT&&(W=r.RGBA16F),G===r.UNSIGNED_BYTE&&(W=M===vt?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return W!==r.R16F&&W!==r.R32F&&W!==r.RG16F&&W!==r.RG32F&&W!==r.RGBA16F&&W!==r.RGBA32F||e.get("EXT_color_buffer_float"),W}function x(P,R){let G;return P?R===null||R===Pr||R===ys?G=r.DEPTH24_STENCIL8:R===vn?G=r.DEPTH32F_STENCIL8:R===fa&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Pr||R===ys?G=r.DEPTH_COMPONENT24:R===vn?G=r.DEPTH_COMPONENT32F:R===fa&&(G=r.DEPTH_COMPONENT16),G}function E(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==An&&P.minFilter!==Dt?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function S(P){let R=P.target;R.removeEventListener("dispose",S),(function(G){let U=n.get(G);if(U.__webglInit===void 0)return;let F=G.source,W=u.get(F);if(W){let M=W[U.__cacheKey];M.usedTimes--,M.usedTimes===0&&A(G),Object.keys(W).length===0&&u.delete(F)}n.remove(G)})(R),R.isVideoTexture&&h.delete(R)}function w(P){let R=P.target;R.removeEventListener("dispose",w),(function(G){let U=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(U.__webglFramebuffer[W]))for(let M=0;M<U.__webglFramebuffer[W].length;M++)r.deleteFramebuffer(U.__webglFramebuffer[W][M]);else r.deleteFramebuffer(U.__webglFramebuffer[W]);U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer[W])}else{if(Array.isArray(U.__webglFramebuffer))for(let W=0;W<U.__webglFramebuffer.length;W++)r.deleteFramebuffer(U.__webglFramebuffer[W]);else r.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&r.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let W=0;W<U.__webglColorRenderbuffer.length;W++)U.__webglColorRenderbuffer[W]&&r.deleteRenderbuffer(U.__webglColorRenderbuffer[W]);U.__webglDepthRenderbuffer&&r.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let F=G.textures;for(let W=0,M=F.length;W<M;W++){let L=n.get(F[W]);L.__webglTexture&&(r.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(F[W])}n.remove(G)})(R)}function A(P){let R=n.get(P);r.deleteTexture(R.__webglTexture);let G=P.source;delete u.get(G)[R.__cacheKey],a.memory.textures--}let I=0;function O(P,R){let G=n.get(P);if(P.isVideoTexture&&(function(U){let F=a.render.frame;h.get(U)!==F&&(h.set(U,F),U.update())})(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let U=P.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void Y(G,P,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+R)}let V={[Un]:r.REPEAT,[Gn]:r.CLAMP_TO_EDGE,[pa]:r.MIRRORED_REPEAT},k={[An]:r.NEAREST,[Vh]:r.NEAREST_MIPMAP_NEAREST,[us]:r.NEAREST_MIPMAP_LINEAR,[Dt]:r.LINEAR,[oa]:r.LINEAR_MIPMAP_NEAREST,[ai]:r.LINEAR_MIPMAP_LINEAR},D={[Um]:r.NEVER,[Hm]:r.ALWAYS,[Dm]:r.LESS,[Bm]:r.LEQUAL,[Om]:r.EQUAL,[km]:r.GEQUAL,[Fm]:r.GREATER,[zm]:r.NOTEQUAL};function B(P,R){if(R.type!==vn||e.has("OES_texture_float_linear")!==!1||R.magFilter!==Dt&&R.magFilter!==oa&&R.magFilter!==us&&R.magFilter!==ai&&R.minFilter!==Dt&&R.minFilter!==oa&&R.minFilter!==us&&R.minFilter!==ai||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,V[R.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,V[R.wrapT]),P!==r.TEXTURE_3D&&P!==r.TEXTURE_2D_ARRAY||r.texParameteri(P,r.TEXTURE_WRAP_R,V[R.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,k[R.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,k[R.minFilter]),R.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,D[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===An||R.minFilter!==us&&R.minFilter!==ai||R.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function H(P,R){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",S));let U=R.source,F=u.get(U);F===void 0&&(F={},u.set(U,F));let W=(function(M){let L=[];return L.push(M.wrapS),L.push(M.wrapT),L.push(M.wrapR||0),L.push(M.magFilter),L.push(M.minFilter),L.push(M.anisotropy),L.push(M.internalFormat),L.push(M.format),L.push(M.type),L.push(M.generateMipmaps),L.push(M.premultiplyAlpha),L.push(M.flipY),L.push(M.unpackAlignment),L.push(M.colorSpace),L.join()})(R);if(W!==P.__cacheKey){F[W]===void 0&&(F[W]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),F[W].usedTimes++;let M=F[P.__cacheKey];M!==void 0&&(F[P.__cacheKey].usedTimes--,M.usedTimes===0&&A(R)),P.__cacheKey=W,P.__webglTexture=F[W].texture}return G}function Y(P,R,G){let U=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(U=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(U=r.TEXTURE_3D);let F=H(P,R),W=R.source;t.bindTexture(U,P.__webglTexture,r.TEXTURE0+G);let M=n.get(W);if(W.version!==M.__version||F===!0){t.activeTexture(r.TEXTURE0+G);let L=ct.getPrimaries(ct.workingColorSpace),Z=R.colorSpace===Zi?null:ct.getPrimaries(R.colorSpace),oe=R.colorSpace===Zi||L===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let K=g(R.image,!1,i.maxTextureSize);K=ue(R,K);let he=s.convert(R.format,R.colorSpace),ee=s.convert(R.type),se,ge=_(R.internalFormat,he,ee,R.colorSpace,R.isVideoTexture);B(U,R);let _e=R.mipmaps,ve=R.isVideoTexture!==!0,pe=M.__version===void 0||F===!0,Se=W.dataReady,We=E(R,K);if(R.isDepthTexture)ge=x(R.format===_s,R.type),pe&&(ve?t.texStorage2D(r.TEXTURE_2D,1,ge,K.width,K.height):t.texImage2D(r.TEXTURE_2D,0,ge,K.width,K.height,0,he,ee,null));else if(R.isDataTexture)if(_e.length>0){ve&&pe&&t.texStorage2D(r.TEXTURE_2D,We,ge,_e[0].width,_e[0].height);for(let me=0,Ke=_e.length;me<Ke;me++)se=_e[me],ve?Se&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,se.width,se.height,he,ee,se.data):t.texImage2D(r.TEXTURE_2D,me,ge,se.width,se.height,0,he,ee,se.data);R.generateMipmaps=!1}else ve?(pe&&t.texStorage2D(r.TEXTURE_2D,We,ge,K.width,K.height),Se&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,K.width,K.height,he,ee,K.data)):t.texImage2D(r.TEXTURE_2D,0,ge,K.width,K.height,0,he,ee,K.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ve&&pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,We,ge,_e[0].width,_e[0].height,K.depth);for(let me=0,Ke=_e.length;me<Ke;me++)if(se=_e[me],R.format!==Tn)if(he!==null)if(ve){if(Se)if(R.layerUpdates.size>0){let Je=Jd(se.width,se.height,R.format,R.type);for(let ht of R.layerUpdates){let Ae=se.data.subarray(ht*Je/se.data.BYTES_PER_ELEMENT,(ht+1)*Je/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,ht,se.width,se.height,1,he,Ae)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,K.depth,he,se.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,me,ge,se.width,se.height,K.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Se&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,K.depth,he,ee,se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,me,ge,se.width,se.height,K.depth,0,he,ee,se.data)}else{ve&&pe&&t.texStorage2D(r.TEXTURE_2D,We,ge,_e[0].width,_e[0].height);for(let me=0,Ke=_e.length;me<Ke;me++)se=_e[me],R.format!==Tn?he!==null?ve?Se&&t.compressedTexSubImage2D(r.TEXTURE_2D,me,0,0,se.width,se.height,he,se.data):t.compressedTexImage2D(r.TEXTURE_2D,me,ge,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Se&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,se.width,se.height,he,ee,se.data):t.texImage2D(r.TEXTURE_2D,me,ge,se.width,se.height,0,he,ee,se.data)}else if(R.isDataArrayTexture)if(ve){if(pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,We,ge,K.width,K.height,K.depth),Se)if(R.layerUpdates.size>0){let me=Jd(K.width,K.height,R.format,R.type);for(let Ke of R.layerUpdates){let Je=K.data.subarray(Ke*me/K.data.BYTES_PER_ELEMENT,(Ke+1)*me/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ke,K.width,K.height,1,he,ee,Je)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,he,ee,K.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ge,K.width,K.height,K.depth,0,he,ee,K.data);else if(R.isData3DTexture)ve?(pe&&t.texStorage3D(r.TEXTURE_3D,We,ge,K.width,K.height,K.depth),Se&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,he,ee,K.data)):t.texImage3D(r.TEXTURE_3D,0,ge,K.width,K.height,K.depth,0,he,ee,K.data);else if(R.isFramebufferTexture){if(pe)if(ve)t.texStorage2D(r.TEXTURE_2D,We,ge,K.width,K.height);else{let me=K.width,Ke=K.height;for(let Je=0;Je<We;Je++)t.texImage2D(r.TEXTURE_2D,Je,ge,me,Ke,0,he,ee,null),me>>=1,Ke>>=1}}else if(_e.length>0){if(ve&&pe){let me=ae(_e[0]);t.texStorage2D(r.TEXTURE_2D,We,ge,me.width,me.height)}for(let me=0,Ke=_e.length;me<Ke;me++)se=_e[me],ve?Se&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,he,ee,se):t.texImage2D(r.TEXTURE_2D,me,ge,he,ee,se);R.generateMipmaps=!1}else if(ve){if(pe){let me=ae(K);t.texStorage2D(r.TEXTURE_2D,We,ge,me.width,me.height)}Se&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,ee,K)}else t.texImage2D(r.TEXTURE_2D,0,ge,he,ee,K);m(R)&&v(U),M.__version=W.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function te(P,R,G,U,F,W){let M=s.convert(G.format,G.colorSpace),L=s.convert(G.type),Z=_(G.internalFormat,M,L,G.colorSpace),oe=n.get(R),K=n.get(G);if(K.__renderTarget=R,!oe.__hasExternalTextures){let he=Math.max(1,R.width>>W),ee=Math.max(1,R.height>>W);F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?t.texImage3D(F,W,Z,he,ee,R.depth,0,M,L,null):t.texImage2D(F,W,Z,he,ee,0,M,L,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),le(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,U,F,K.__webglTexture,0,N(R)):(F===r.TEXTURE_2D||F>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,U,F,K.__webglTexture,W),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(P,R,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),R.depthBuffer){let U=R.depthTexture,F=U&&U.isDepthTexture?U.type:null,W=x(R.stencilBuffer,F),M=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=N(R);le(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,L,W,R.width,R.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,L,W,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,W,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,P)}else{let U=R.textures;for(let F=0;F<U.length;F++){let W=U[F],M=s.convert(W.format,W.colorSpace),L=s.convert(W.type),Z=_(W.internalFormat,M,L,W.colorSpace),oe=N(R);G&&le(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,Z,R.width,R.height):le(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe,Z,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Z,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(P){let R=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let U=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),U){let F=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,U.removeEventListener("dispose",F)};U.addEventListener("dispose",F),R.__depthDisposeCallback=F}R.__boundDepthTexture=U}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");(function(U,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,U),!F.depthTexture||!F.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(F.depthTexture);W.__renderTarget=F,W.__webglTexture&&F.depthTexture.image.width===F.width&&F.depthTexture.image.height===F.height||(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),O(F.depthTexture,0);let M=W.__webglTexture,L=N(F);if(F.depthTexture.format===ma)le(F)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0);else{if(F.depthTexture.format!==_s)throw new Error("Unknown depthTexture format");le(F)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0)}})(R.__webglFramebuffer,P)}else if(G){R.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[U]),R.__webglDepthbuffer[U]===void 0)R.__webglDepthbuffer[U]=r.createRenderbuffer(),ie(R.__webglDepthbuffer[U],P,!1);else{let F=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=R.__webglDepthbuffer[U];r.bindRenderbuffer(r.RENDERBUFFER,W),r.framebufferRenderbuffer(r.FRAMEBUFFER,F,r.RENDERBUFFER,W)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),ie(R.__webglDepthbuffer,P,!1);else{let U=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,F),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,F)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ne=[],$=[];function N(P){return Math.min(i.maxSamples,P.samples)}function le(P){let R=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ue(P,R){let G=P.colorSpace,U=P.format,F=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Wt&&G!==Zi&&(ct.getTransfer(G)===vt?U===Tn&&F===Qi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=function(){let P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P},this.resetTextureUnits=function(){I=0},this.setTexture2D=O,this.setTexture2DArray=function(P,R){let G=n.get(P);P.version>0&&G.__version!==P.version?Y(G,P,R):t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+R)},this.setTexture3D=function(P,R){let G=n.get(P);P.version>0&&G.__version!==P.version?Y(G,P,R):t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+R)},this.setTextureCube=function(P,R){let G=n.get(P);P.version>0&&G.__version!==P.version?(function(U,F,W){if(F.image.length!==6)return;let M=H(U,F),L=F.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+W);let Z=n.get(L);if(L.version!==Z.__version||M===!0){t.activeTexture(r.TEXTURE0+W);let oe=ct.getPrimaries(ct.workingColorSpace),K=F.colorSpace===Zi?null:ct.getPrimaries(F.colorSpace),he=F.colorSpace===Zi||oe===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,F.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,F.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ee=F.isCompressedTexture||F.image[0].isCompressedTexture,se=F.image[0]&&F.image[0].isDataTexture,ge=[];for(let Ae=0;Ae<6;Ae++)ge[Ae]=ee||se?se?F.image[Ae].image:F.image[Ae]:g(F.image[Ae],!0,i.maxCubemapSize),ge[Ae]=ue(F,ge[Ae]);let _e=ge[0],ve=s.convert(F.format,F.colorSpace),pe=s.convert(F.type),Se=_(F.internalFormat,ve,pe,F.colorSpace),We=F.isVideoTexture!==!0,me=Z.__version===void 0||M===!0,Ke=L.dataReady,Je,ht=E(F,_e);if(B(r.TEXTURE_CUBE_MAP,F),ee){We&&me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Se,_e.width,_e.height);for(let Ae=0;Ae<6;Ae++){Je=ge[Ae].mipmaps;for(let Pe=0;Pe<Je.length;Pe++){let tt=Je[Pe];F.format!==Tn?ve!==null?We?Ke&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe,0,0,tt.width,tt.height,ve,tt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe,Se,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe,0,0,tt.width,tt.height,ve,pe,tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe,Se,tt.width,tt.height,0,ve,pe,tt.data)}}}else{if(Je=F.mipmaps,We&&me){Je.length>0&&ht++;let Ae=ae(ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(se){We?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ge[Ae].width,ge[Ae].height,ve,pe,ge[Ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,ge[Ae].width,ge[Ae].height,0,ve,pe,ge[Ae].data);for(let Pe=0;Pe<Je.length;Pe++){let tt=Je[Pe].image[Ae].image;We?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe+1,0,0,tt.width,tt.height,ve,pe,tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe+1,Se,tt.width,tt.height,0,ve,pe,tt.data)}}else{We?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ve,pe,ge[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,ve,pe,ge[Ae]);for(let Pe=0;Pe<Je.length;Pe++){let tt=Je[Pe];We?Ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe+1,0,0,ve,pe,tt.image[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe+1,Se,ve,pe,tt.image[Ae])}}}m(F)&&v(r.TEXTURE_CUBE_MAP),Z.__version=L.version,F.onUpdate&&F.onUpdate(F)}U.__version=F.version})(G,P,R):t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+R)},this.rebindTextures=function(P,R,G){let U=n.get(P);R!==void 0&&te(U.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&ce(P)},this.setupRenderTarget=function(P){let R=P.texture,G=n.get(P),U=n.get(R);P.addEventListener("dispose",w);let F=P.textures,W=P.isWebGLCubeRenderTarget===!0,M=F.length>1;if(M||(U.__webglTexture===void 0&&(U.__webglTexture=r.createTexture()),U.__version=R.version,a.memory.textures++),W){G.__webglFramebuffer=[];for(let L=0;L<6;L++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[L]=[];for(let Z=0;Z<R.mipmaps.length;Z++)G.__webglFramebuffer[L][Z]=r.createFramebuffer()}else G.__webglFramebuffer[L]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let L=0;L<R.mipmaps.length;L++)G.__webglFramebuffer[L]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(M)for(let L=0,Z=F.length;L<Z;L++){let oe=n.get(F[L]);oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&le(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let L=0;L<F.length;L++){let Z=F[L];G.__webglColorRenderbuffer[L]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[L]);let oe=s.convert(Z.format,Z.colorSpace),K=s.convert(Z.type),he=_(Z.internalFormat,oe,K,Z.colorSpace,P.isXRRenderTarget===!0),ee=N(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,he,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+L,r.RENDERBUFFER,G.__webglColorRenderbuffer[L])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(W){t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture),B(r.TEXTURE_CUBE_MAP,R);for(let L=0;L<6;L++)if(R.mipmaps&&R.mipmaps.length>0)for(let Z=0;Z<R.mipmaps.length;Z++)te(G.__webglFramebuffer[L][Z],P,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,Z);else te(G.__webglFramebuffer[L],P,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);m(R)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(M){for(let L=0,Z=F.length;L<Z;L++){let oe=F[L],K=n.get(oe);t.bindTexture(r.TEXTURE_2D,K.__webglTexture),B(r.TEXTURE_2D,oe),te(G.__webglFramebuffer,P,oe,r.COLOR_ATTACHMENT0+L,r.TEXTURE_2D,0),m(oe)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let L=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,U.__webglTexture),B(L,R),R.mipmaps&&R.mipmaps.length>0)for(let Z=0;Z<R.mipmaps.length;Z++)te(G.__webglFramebuffer[Z],P,R,r.COLOR_ATTACHMENT0,L,Z);else te(G.__webglFramebuffer,P,R,r.COLOR_ATTACHMENT0,L,0);m(R)&&v(L),t.unbindTexture()}P.depthBuffer&&ce(P)},this.updateRenderTargetMipmap=function(P){let R=P.textures;for(let G=0,U=R.length;G<U;G++){let F=R[G];if(m(F)){let W=y(P),M=n.get(F).__webglTexture;t.bindTexture(W,M),v(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(P.samples>0){if(le(P)===!1){let R=P.textures,G=P.width,U=P.height,F=r.COLOR_BUFFER_BIT,W=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=n.get(P),L=R.length>1;if(L)for(let Z=0;Z<R.length;Z++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let Z=0;Z<R.length;Z++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(F|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(F|=r.STENCIL_BUFFER_BIT)),L){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[Z]);let oe=n.get(R[Z]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,oe,0)}r.blitFramebuffer(0,0,G,U,0,0,G,U,F,r.NEAREST),l===!0&&(ne.length=0,$.length=0,ne.push(r.COLOR_ATTACHMENT0+Z),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ne.push(W),$.push(W),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,$)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),L)for(let Z=0;Z<R.length;Z++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,M.__webglColorRenderbuffer[Z]);let oe=n.get(R[Z]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.TEXTURE_2D,oe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let R=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=te,this.useMultisampledRTT=le}function P0(r,e){return{convert:function(t,n=""){let i,s=ct.getTransfer(n);if(t===Qi)return r.UNSIGNED_BYTE;if(t===Wh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Xh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Lp)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Pp)return r.BYTE;if(t===Ip)return r.SHORT;if(t===fa)return r.UNSIGNED_SHORT;if(t===Gh)return r.INT;if(t===Pr)return r.UNSIGNED_INT;if(t===vn)return r.FLOAT;if(t===_n)return r.HALF_FLOAT;if(t===Np)return r.ALPHA;if(t===Up)return r.RGB;if(t===Tn)return r.RGBA;if(t===Dp)return r.LUMINANCE;if(t===Op)return r.LUMINANCE_ALPHA;if(t===ma)return r.DEPTH_COMPONENT;if(t===_s)return r.DEPTH_STENCIL;if(t===jh)return r.RED;if(t===qh)return r.RED_INTEGER;if(t===Bp)return r.RG;if(t===Yh)return r.RG_INTEGER;if(t===Zh)return r.RGBA_INTEGER;if(t===Co||t===Po||t===Io||t===Lo)if(s===vt){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Co)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Po)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Io)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Lo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Co)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Po)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Io)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Lo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===bc||t===Sc||t===Ec||t===wc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===bc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Sc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ec)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===wc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Tc||t===Ac||t===Rc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Tc||t===Ac)return s===vt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Rc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Cc||t===Pc||t===Ic||t===Lc||t===Nc||t===Uc||t===Dc||t===Oc||t===Bc||t===Fc||t===zc||t===kc||t===Hc||t===Vc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Cc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Pc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ic)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Lc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Nc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Uc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Dc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Oc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Bc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Fc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===zc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===kc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Hc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Vc)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===No||t===Gc||t===Wc){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===No)return s===vt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Gc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Wc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Fp||t===Xc||t===jc||t===qc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===No)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Xc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===jc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===qc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ys?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var ch=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ot=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},I0={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new $t;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new li({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends er{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,g=new hh,m=t.getContextAttributes(),v=null,y=null,_=[],x=[],E=new de,S=null,w=new qt;w.viewport=new pt;let A=new qt;A.viewport=new pt;let I=[w,A],O=new ch,V=null,k=null;function D($){let N=x.indexOf($.inputSource);if(N===-1)return;let le=_[N];le!==void 0&&(le.update($.inputSource,$.frame,c||a),le.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",H);for(let $=0;$<_.length;$++){let N=x[$];N!==null&&(x[$]=null,_[$].disconnect(N))}V=null,k=null,g.reset(),e.setRenderTarget(v),p=null,u=null,d=null,i=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function H($){for(let N=0;N<$.removed.length;N++){let le=$.removed[N],ue=x.indexOf(le);ue>=0&&(x[ue]=null,_[ue].disconnect(le))}for(let N=0;N<$.added.length;N++){let le=$.added[N],ue=x.indexOf(le);if(ue===-1){for(let P=0;P<_.length;P++){if(P>=x.length){x.push(le),ue=P;break}if(x[P]===null){x[P]=le,ue=P;break}}if(ue===-1)break}let ae=_[ue];ae&&ae.connect(le)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let N=_[$];return N===void 0&&(N=new ca,_[$]=N),N.getTargetRaySpace()},this.getControllerGrip=function($){let N=_[$];return N===void 0&&(N=new ca,_[$]=N),N.getGripSpace()},this.getHand=function($){let N=_[$];return N===void 0&&(N=new ca,_[$]=N),N.getHandSpace()},this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",B),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){let N={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,N),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ti(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let N=null,le=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,N=m.stencil?_s:ma,le=m.stencil?ys:Pr);let ae={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(ae),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Ti(u.textureWidth,u.textureHeight,{format:Tn,type:Qi,depthTexture:new ko(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let Y=new b,te=new b;function ie($,N){N===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(N.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let N=$.near,le=$.far;g.texture!==null&&(g.depthNear>0&&(N=g.depthNear),g.depthFar>0&&(le=g.depthFar)),O.near=A.near=w.near=N,O.far=A.far=w.far=le,V===O.near&&k===O.far||(i.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,k=O.far),w.layers.mask=2|$.layers.mask,A.layers.mask=4|$.layers.mask,O.layers.mask=w.layers.mask|A.layers.mask;let ue=$.parent,ae=O.cameras;ie(O,ue);for(let P=0;P<ae.length;P++)ie(ae[P],ue);ae.length===2?(function(P,R,G){Y.setFromMatrixPosition(R.matrixWorld),te.setFromMatrixPosition(G.matrixWorld);let U=Y.distanceTo(te),F=R.projectionMatrix.elements,W=G.projectionMatrix.elements,M=F[14]/(F[10]-1),L=F[14]/(F[10]+1),Z=(F[9]+1)/F[5],oe=(F[9]-1)/F[5],K=(F[8]-1)/F[0],he=(W[8]+1)/W[0],ee=M*K,se=M*he,ge=U/(-K+he),_e=ge*-K;if(R.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(_e),P.translateZ(ge),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),F[10]===-1)P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let ve=M+ge,pe=L+ge,Se=ee-_e,We=se+(U-_e),me=Z*L/pe*ve,Ke=oe*L/pe*ve;P.projectionMatrix.makePerspective(Se,We,me,Ke,ve,pe),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}})(O,w,A):O.projectionMatrix.copy(w.projectionMatrix),(function(P,R,G){G===null?P.matrix.copy(R.matrixWorld):(P.matrix.copy(G.matrixWorld),P.matrix.invert(),P.matrix.multiply(R.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*Ss*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)})($,O,ue)},this.getCamera=function(){return O},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)};let ce=null,ne=new Gp;ne.setAnimationLoop((function($,N){if(h=N.getViewerPose(c||a),f=N,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ue=!1;le.length!==O.cameras.length&&(O.cameras.length=0,ue=!0);for(let P=0;P<le.length;P++){let R=le[P],G=null;if(p!==null)G=p.getViewport(R);else{let F=d.getViewSubImage(u,R);G=F.viewport,P===0&&(e.setRenderTargetTextures(y,F.colorTexture,u.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(y))}let U=I[P];U===void 0&&(U=new qt,U.layers.enable(P),U.viewport=new pt,I[P]=U),U.matrix.fromArray(R.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(R.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(G.x,G.y,G.width,G.height),P===0&&(O.matrix.copy(U.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ue===!0&&O.cameras.push(U)}let ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")){let P=d.getDepthInformation(le[0]);P&&P.isValid&&P.texture&&g.init(e,P,i.renderState)}}for(let le=0;le<_.length;le++){let ue=x[le],ae=_[le];ue!==null&&ae!==void 0&&ae.update(ue,N,c||a)}ce&&ce($,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),f=null})),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},Ar=new un,L0=new Ue;function N0(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Ar.copy(l),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),i.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Ar)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Vp(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function U0(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let g=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(m){let v=m.uniforms,y=0,_=16;for(let E=0,S=v.length;E<S;E++){let w=Array.isArray(v[E])?v[E]:[v[E]];for(let A=0,I=w.length;A<I;A++){let O=w[A],V=Array.isArray(O.value)?O.value:[O.value];for(let k=0,D=V.length;k<D;k++){let B=c(V[k]),H=y%_,Y=H%B.boundary,te=H+Y;y+=Y,te!==0&&_-te<B.storage&&(y+=_-te),O.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=B.storage}}}let x=y%_;x>0&&(y+=_-x),m.__size=y,m.__cache={}})(d),p=(function(m){let v=(function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let y=r.createBuffer(),_=m.__size,x=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y})(d),i[d.id]=p,d.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(d,f);let g=e.render.frame;s[d.id]!==g&&((function(m){let v=i[m.id],y=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let x=0,E=y.length;x<E;x++){let S=Array.isArray(y[x])?y[x]:[y[x]];for(let w=0,A=S.length;w<A;w++){let I=S[w];if(l(I,x,w,_)===!0){let O=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],k=0;for(let D=0;D<V.length;D++){let B=V[D],H=c(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,O+k,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=g)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var Ho=class{constructor(e={}){let{canvas:t=Vm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=0,this.toneMappingExposure=1;let x=this,E=!1,S=0,w=0,A=null,I=-1,O=null,V=new pt,k=new pt,D=null,B=new Ee(0),H=0,Y=t.width,te=t.height,ie=1,ce=null,ne=null,$=new pt(0,0,Y,te),N=new pt(0,0,Y,te),le=!1,ue=new ws,ae=!1,P=!1,R=new Ue,G=new Ue,U=new b,F=new pt,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function L(){return A===null?ie:1}let Z,oe,K,he,ee,se,ge,_e,ve,pe,Se,We,me,Ke,Je,ht,Ae,Pe,tt,zt,kt,we,Oe,Xe,j=n;function Be(C,T){return t.getContext(C,T)}try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Xt,!1),t.addEventListener("webglcontextrestored",At,!1),t.addEventListener("webglcontextcreationerror",ft,!1),j===null){let T="webgl2";if(j=Be(T,C),j===null)throw Be(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function st(){Z=new mg(j),Z.init(),we=new P0(j,Z),oe=new ug(j,Z,e,we),K=new R0(j,Z),oe.reverseDepthBuffer&&u&&K.buffers.depth.setReversed(!0),he=new yg(j),ee=new y0,se=new C0(j,Z,K,ee,oe,we,he),ge=new pg(x),_e=new fg(x),ve=new ag(j),Oe=new cg(j,ve),pe=new gg(j,ve,he,Oe),Se=new xg(j,pe,ve,he),tt=new _g(j,oe,se),ht=new dg(ee),We=new v0(x,ge,_e,Z,oe,Oe,ht),me=new N0(x,ee),Ke=new x0,Je=new w0(Z),Pe=new lg(x,ge,_e,K,Se,p,l),Ae=new T0(x,Se,oe),Xe=new U0(j,he,oe,K),zt=new hg(j,Z,he),kt=new vg(j,Z,he),he.programs=We.programs,x.capabilities=oe,x.extensions=Z,x.properties=ee,x.renderLists=Ke,x.shadowMap=Ae,x.state=K,x.info=he}st();let ze=new uh(x,j);function Xt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=he.autoReset,T=Ae.enabled,z=Ae.autoUpdate,q=Ae.needsUpdate,X=Ae.type;st(),he.autoReset=C,Ae.enabled=T,Ae.autoUpdate=z,Ae.needsUpdate=q,Ae.type=X}function ft(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function it(C){let T=C.target;T.removeEventListener("dispose",it),(function(z){(function(q){let X=ee.get(q).programs;X!==void 0&&(X.forEach((function(J){We.releaseProgram(J)})),q.isShaderMaterial&&We.releaseShaderCache(q))})(z),ee.remove(z)})(T)}function et(C,T,z){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=1,C.needsUpdate=!0,Ht(C,T,z),C.side=0,C.needsUpdate=!0,Ht(C,T,z),C.side=2):Ht(C,T,z)}this.xr=ze,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(C){C!==void 0&&(ie=C,this.setSize(Y,te,!1))},this.getSize=function(C){return C.set(Y,te)},this.setSize=function(C,T,z=!0){ze.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=C,te=T,t.width=Math.floor(C*ie),t.height=Math.floor(T*ie),z===!0&&(t.style.width=C+"px",t.style.height=T+"px"),this.setViewport(0,0,C,T))},this.getDrawingBufferSize=function(C){return C.set(Y*ie,te*ie).floor()},this.setDrawingBufferSize=function(C,T,z){Y=C,te=T,ie=z,t.width=Math.floor(C*z),t.height=Math.floor(T*z),this.setViewport(0,0,C,T)},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,T,z,q){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,T,z,q),K.viewport(V.copy($).multiplyScalar(ie).round())},this.getScissor=function(C){return C.copy(N)},this.setScissor=function(C,T,z,q){C.isVector4?N.set(C.x,C.y,C.z,C.w):N.set(C,T,z,q),K.scissor(k.copy(N).multiplyScalar(ie).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(C){K.setScissorTest(le=C)},this.setOpaqueSort=function(C){ce=C},this.setTransparentSort=function(C){ne=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(C=!0,T=!0,z=!0){let q=0;if(C){let X=!1;if(A!==null){let J=A.texture.format;X=J===Zh||J===Yh||J===qh}if(X){let J=A.texture.type,re=J===Qi||J===Pr||J===fa||J===ys||J===Wh||J===Xh,fe=Pe.getClearColor(),ye=Pe.getClearAlpha(),be=fe.r,xe=fe.g,Me=fe.b;re?(f[0]=be,f[1]=xe,f[2]=Me,f[3]=ye,j.clearBufferuiv(j.COLOR,0,f)):(g[0]=be,g[1]=xe,g[2]=Me,g[3]=ye,j.clearBufferiv(j.COLOR,0,g))}else q|=j.COLOR_BUFFER_BIT}T&&(q|=j.DEPTH_BUFFER_BIT),z&&(q|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xt,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),Ke.dispose(),Je.dispose(),ee.dispose(),ge.dispose(),_e.dispose(),Se.dispose(),Oe.dispose(),Xe.dispose(),We.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Kt),ze.removeEventListener("sessionend",Pn),Ye.stop()},this.renderBufferDirect=function(C,T,z,q,X,J){T===null&&(T=W);let re=X.isMesh&&X.matrixWorld.determinant()<0,fe=(function(Ge,mt,bt,Ze,He){mt.isScene!==!0&&(mt=W),se.resetTextureUnits();let tn=mt.fog,Wr=Ze.isMeshStandardMaterial?mt.environment:null,Fi=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Wt,zi=(Ze.isMeshStandardMaterial?_e:ge).get(Ze.envMap||Wr),Hs=Ze.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,Jn=!!bt.attributes.tangent&&(!!Ze.normalMap||Ze.anisotropy>0),ki=!!bt.morphAttributes.position,bn=!!bt.morphAttributes.normal,Ju=!!bt.morphAttributes.color,Hi=0;Ze.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(Hi=x.toneMapping));let vr=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,yr=vr!==void 0?vr.length:0,ot=ee.get(Ze),Vs=v.state.lights;if(ae===!0&&(P===!0||Ge!==O)){let on=Ge===O&&Ze.id===I;ht.setState(Ze,Ge,on)}let fn=!1;Ze.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==Vs.state.version||ot.outputColorSpace!==Fi||He.isBatchedMesh&&ot.batching===!1?fn=!0:He.isBatchedMesh||ot.batching!==!0?He.isBatchedMesh&&ot.batchingColor===!0&&He.colorTexture===null||He.isBatchedMesh&&ot.batchingColor===!1&&He.colorTexture!==null||He.isInstancedMesh&&ot.instancing===!1?fn=!0:He.isInstancedMesh||ot.instancing!==!0?He.isSkinnedMesh&&ot.skinning===!1?fn=!0:He.isSkinnedMesh||ot.skinning!==!0?He.isInstancedMesh&&ot.instancingColor===!0&&He.instanceColor===null||He.isInstancedMesh&&ot.instancingColor===!1&&He.instanceColor!==null||He.isInstancedMesh&&ot.instancingMorph===!0&&He.morphTexture===null||He.isInstancedMesh&&ot.instancingMorph===!1&&He.morphTexture!==null||ot.envMap!==zi||Ze.fog===!0&&ot.fog!==tn?fn=!0:ot.numClippingPlanes===void 0||ot.numClippingPlanes===ht.numPlanes&&ot.numIntersection===ht.numIntersection?(ot.vertexAlphas!==Hs||ot.vertexTangents!==Jn||ot.morphTargets!==ki||ot.morphNormals!==bn||ot.morphColors!==Ju||ot.toneMapping!==Hi||ot.morphTargetsCount!==yr)&&(fn=!0):fn=!0:fn=!0:fn=!0:fn=!0:(fn=!0,ot.__version=Ze.version);let ri=ot.currentProgram;fn===!0&&(ri=Ht(Ze,mt,He));let Gs=!1,$n=!1,_r=!1,Rt=ri.getUniforms(),Sn=ot.uniforms;if(K.useProgram(ri.program)&&(Gs=!0,$n=!0,_r=!0),Ze.id!==I&&(I=Ze.id,$n=!0),Gs||O!==Ge){K.buffers.depth.getReversed()?(R.copy(Ge.projectionMatrix),(function(In){let xt=In.elements;xt[2]=.5*xt[2]+.5*xt[3],xt[6]=.5*xt[6]+.5*xt[7],xt[10]=.5*xt[10]+.5*xt[11],xt[14]=.5*xt[14]+.5*xt[15]})(R),(function(In){let xt=In.elements;xt[11]===-1?(xt[10]=-xt[10]-1,xt[14]=-xt[14]):(xt[10]=-xt[10],xt[14]=1-xt[14])})(R),Rt.setValue(j,"projectionMatrix",R)):Rt.setValue(j,"projectionMatrix",Ge.projectionMatrix),Rt.setValue(j,"viewMatrix",Ge.matrixWorldInverse);let on=Rt.map.cameraPosition;on!==void 0&&on.setValue(j,U.setFromMatrixPosition(Ge.matrixWorld)),oe.logarithmicDepthBuffer&&Rt.setValue(j,"logDepthBufFC",2/(Math.log(Ge.far+1)/Math.LN2)),(Ze.isMeshPhongMaterial||Ze.isMeshToonMaterial||Ze.isMeshLambertMaterial||Ze.isMeshBasicMaterial||Ze.isMeshStandardMaterial||Ze.isShaderMaterial)&&Rt.setValue(j,"isOrthographic",Ge.isOrthographicCamera===!0),O!==Ge&&(O=Ge,$n=!0,_r=!0)}if(He.isSkinnedMesh){Rt.setOptional(j,He,"bindMatrix"),Rt.setOptional(j,He,"bindMatrixInverse");let on=He.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Rt.setValue(j,"boneTexture",on.boneTexture,se))}He.isBatchedMesh&&(Rt.setOptional(j,He,"batchingTexture"),Rt.setValue(j,"batchingTexture",He._matricesTexture,se),Rt.setOptional(j,He,"batchingIdTexture"),Rt.setValue(j,"batchingIdTexture",He._indirectTexture,se),Rt.setOptional(j,He,"batchingColorTexture"),He._colorsTexture!==null&&Rt.setValue(j,"batchingColorTexture",He._colorsTexture,se));let xr=bt.morphAttributes;xr.position===void 0&&xr.normal===void 0&&xr.color===void 0||tt.update(He,bt,ri),($n||ot.receiveShadow!==He.receiveShadow)&&(ot.receiveShadow=He.receiveShadow,Rt.setValue(j,"receiveShadow",He.receiveShadow)),Ze.isMeshGouraudMaterial&&Ze.envMap!==null&&(Sn.envMap.value=zi,Sn.flipEnvMap.value=zi.isCubeTexture&&zi.isRenderTargetTexture===!1?-1:1),Ze.isMeshStandardMaterial&&Ze.envMap===null&&mt.environment!==null&&(Sn.envMapIntensity.value=mt.environmentIntensity),$n&&(Rt.setValue(j,"toneMappingExposure",x.toneMappingExposure),ot.needsLights&&(an=_r,(En=Sn).ambientLightColor.needsUpdate=an,En.lightProbe.needsUpdate=an,En.directionalLights.needsUpdate=an,En.directionalLightShadows.needsUpdate=an,En.pointLights.needsUpdate=an,En.pointLightShadows.needsUpdate=an,En.spotLights.needsUpdate=an,En.spotLightShadows.needsUpdate=an,En.rectAreaLights.needsUpdate=an,En.hemisphereLights.needsUpdate=an),tn&&Ze.fog===!0&&me.refreshFogUniforms(Sn,tn),me.refreshMaterialUniforms(Sn,Ze,ie,te,v.state.transmissionRenderTarget[Ge.id]),ms.upload(j,zn(ot),Sn,se));var En,an;if(Ze.isShaderMaterial&&Ze.uniformsNeedUpdate===!0&&(ms.upload(j,zn(ot),Sn,se),Ze.uniformsNeedUpdate=!1),Ze.isSpriteMaterial&&Rt.setValue(j,"center",He.center),Rt.setValue(j,"modelViewMatrix",He.modelViewMatrix),Rt.setValue(j,"normalMatrix",He.normalMatrix),Rt.setValue(j,"modelMatrix",He.matrixWorld),Ze.isShaderMaterial||Ze.isRawShaderMaterial){let on=Ze.uniformsGroups;for(let In=0,xt=on.length;In<xt;In++){let Ws=on[In];Xe.update(Ws,ri),Xe.bind(Ws,ri)}}return ri})(C,T,z,q,X);K.setMaterial(q,re);let ye=z.index,be=1;if(q.wireframe===!0){if(ye=pe.getWireframeAttribute(z),ye===void 0)return;be=2}let xe=z.drawRange,Me=z.attributes.position,Ne=xe.start*be,je=(xe.start+xe.count)*be;J!==null&&(Ne=Math.max(Ne,J.start*be),je=Math.min(je,(J.start+J.count)*be)),ye!==null?(Ne=Math.max(Ne,0),je=Math.min(je,ye.count)):Me!=null&&(Ne=Math.max(Ne,0),je=Math.min(je,Me.count));let qe=je-Ne;if(qe<0||qe===1/0)return;let at;Oe.setup(X,q,fe,z,ye);let $e=zt;if(ye!==null&&(at=ve.get(ye),$e=kt,$e.setIndex(at)),X.isMesh)q.wireframe===!0?(K.setLineWidth(q.wireframeLinewidth*L()),$e.setMode(j.LINES)):$e.setMode(j.TRIANGLES);else if(X.isLine){let Ge=q.linewidth;Ge===void 0&&(Ge=1),K.setLineWidth(Ge*L()),X.isLineSegments?$e.setMode(j.LINES):X.isLineLoop?$e.setMode(j.LINE_LOOP):$e.setMode(j.LINE_STRIP)}else X.isPoints?$e.setMode(j.POINTS):X.isSprite&&$e.setMode(j.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)$e.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))$e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ge=X._multiDrawStarts,mt=X._multiDrawCounts,bt=X._multiDrawCount,Ze=ye?ve.get(ye).bytesPerElement:1,He=ee.get(q).currentProgram.getUniforms();for(let tn=0;tn<bt;tn++)He.setValue(j,"_gl_DrawID",tn),$e.render(Ge[tn]/Ze,mt[tn])}else if(X.isInstancedMesh)$e.renderInstances(Ne,qe,X.count);else if(z.isInstancedBufferGeometry){let Ge=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,mt=Math.min(z.instanceCount,Ge);$e.renderInstances(Ne,qe,mt)}else $e.render(Ne,qe)},this.compile=function(C,T,z=null){z===null&&(z=C),v=Je.get(z),v.init(T),_.push(v),z.traverseVisible((function(X){X.isLight&&X.layers.test(T.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))})),C!==z&&C.traverseVisible((function(X){X.isLight&&X.layers.test(T.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))})),v.setupLights();let q=new Set;return C.traverse((function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let J=X.material;if(J)if(Array.isArray(J))for(let re=0;re<J.length;re++){let fe=J[re];et(fe,z,X),q.add(fe)}else et(J,z,X),q.add(J)})),_.pop(),v=null,q},this.compileAsync=function(C,T,z=null){let q=this.compile(C,T,z);return new Promise((X=>{function J(){q.forEach((function(re){ee.get(re).currentProgram.isReady()&&q.delete(re)})),q.size!==0?setTimeout(J,10):X(C)}Z.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)}))};let ut=null;function Kt(){Ye.stop()}function Pn(){Ye.start()}let Ye=new Gp;function jt(C,T,z,q){if(C.visible===!1)return;if(C.layers.test(T.layers)){if(C.isGroup)z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(T);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ue.intersectsSprite(C)){q&&F.setFromMatrixPosition(C.matrixWorld).applyMatrix4(G);let J=Se.update(C),re=C.material;re.visible&&m.push(C,J,re,z,F.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ue.intersectsObject(C))){let J=Se.update(C),re=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),F.copy(C.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),F.copy(J.boundingSphere.center)),F.applyMatrix4(C.matrixWorld).applyMatrix4(G)),Array.isArray(re)){let fe=J.groups;for(let ye=0,be=fe.length;ye<be;ye++){let xe=fe[ye],Me=re[xe.materialIndex];Me&&Me.visible&&m.push(C,J,Me,z,F.z,xe)}}else re.visible&&m.push(C,J,re,z,F.z,null)}}let X=C.children;for(let J=0,re=X.length;J<re;J++)jt(X[J],T,z,q)}function pn(C,T,z,q){let X=C.opaque,J=C.transmissive,re=C.transparent;v.setupLightsView(z),ae===!0&&ht.setGlobalState(x.clippingPlanes,z),q&&K.viewport(V.copy(q)),X.length>0&&rn(X,T,z),J.length>0&&rn(J,T,z),re.length>0&&rn(re,T,z),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Fn(C,T,z,q){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[q.id]===void 0&&(v.state.transmissionRenderTarget[q.id]=new Ti(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?_n:Qi,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let X=v.state.transmissionRenderTarget[q.id],J=q.viewport||V;X.setSize(J.z,J.w);let re=x.getRenderTarget();x.setRenderTarget(X),x.getClearColor(B),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),M&&Pe.render(z);let fe=x.toneMapping;x.toneMapping=0;let ye=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),v.setupLightsView(q),ae===!0&&ht.setGlobalState(x.clippingPlanes,q),rn(C,z,q),se.updateMultisampleRenderTarget(X),se.updateRenderTargetMipmap(X),Z.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let xe=0,Me=T.length;xe<Me;xe++){let Ne=T[xe],je=Ne.object,qe=Ne.geometry,at=Ne.material,$e=Ne.group;if(at.side===2&&je.layers.test(q.layers)){let Ge=at.side;at.side=1,at.needsUpdate=!0,sn(je,z,q,qe,at,$e),at.side=Ge,at.needsUpdate=!0,be=!0}}be===!0&&(se.updateMultisampleRenderTarget(X),se.updateRenderTargetMipmap(X))}x.setRenderTarget(re),x.setClearColor(B,H),ye!==void 0&&(q.viewport=ye),x.toneMapping=fe}function rn(C,T,z){let q=T.isScene===!0?T.overrideMaterial:null;for(let X=0,J=C.length;X<J;X++){let re=C[X],fe=re.object,ye=re.geometry,be=q===null?re.material:q,xe=re.group;fe.layers.test(z.layers)&&sn(fe,T,z,ye,be,xe)}}function sn(C,T,z,q,X,J){C.onBeforeRender(x,T,z,q,X,J),C.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(x,T,z,q,C,J),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,x.renderBufferDirect(z,T,q,X,C,J),X.side=0,X.needsUpdate=!0,x.renderBufferDirect(z,T,q,X,C,J),X.side=2):x.renderBufferDirect(z,T,q,X,C,J),C.onAfterRender(x,T,z,q,X,J)}function Ht(C,T,z){T.isScene!==!0&&(T=W);let q=ee.get(C),X=v.state.lights,J=v.state.shadowsArray,re=X.state.version,fe=We.getParameters(C,X.state,J,T,z),ye=We.getProgramCacheKey(fe),be=q.programs;q.environment=C.isMeshStandardMaterial?T.environment:null,q.fog=T.fog,q.envMap=(C.isMeshStandardMaterial?_e:ge).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?T.environmentRotation:C.envMapRotation,be===void 0&&(C.addEventListener("dispose",it),be=new Map,q.programs=be);let xe=be.get(ye);if(xe!==void 0){if(q.currentProgram===xe&&q.lightsStateVersion===re)return Tt(C,fe),xe}else fe.uniforms=We.getUniforms(C),C.onBeforeCompile(fe,x),xe=We.acquireProgram(fe,ye),be.set(ye,xe),q.uniforms=fe.uniforms;let Me=q.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Me.clippingPlanes=ht.uniform),Tt(C,fe),q.needsLights=(function(Ne){return Ne.isMeshLambertMaterial||Ne.isMeshToonMaterial||Ne.isMeshPhongMaterial||Ne.isMeshStandardMaterial||Ne.isShadowMaterial||Ne.isShaderMaterial&&Ne.lights===!0})(C),q.lightsStateVersion=re,q.needsLights&&(Me.ambientLightColor.value=X.state.ambient,Me.lightProbe.value=X.state.probe,Me.directionalLights.value=X.state.directional,Me.directionalLightShadows.value=X.state.directionalShadow,Me.spotLights.value=X.state.spot,Me.spotLightShadows.value=X.state.spotShadow,Me.rectAreaLights.value=X.state.rectArea,Me.ltc_1.value=X.state.rectAreaLTC1,Me.ltc_2.value=X.state.rectAreaLTC2,Me.pointLights.value=X.state.point,Me.pointLightShadows.value=X.state.pointShadow,Me.hemisphereLights.value=X.state.hemi,Me.directionalShadowMap.value=X.state.directionalShadowMap,Me.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Me.spotShadowMap.value=X.state.spotShadowMap,Me.spotLightMatrix.value=X.state.spotLightMatrix,Me.spotLightMap.value=X.state.spotLightMap,Me.pointShadowMap.value=X.state.pointShadowMap,Me.pointShadowMatrix.value=X.state.pointShadowMatrix),q.currentProgram=xe,q.uniformsList=null,xe}function zn(C){if(C.uniformsList===null){let T=C.currentProgram.getUniforms();C.uniformsList=ms.seqWithValue(T.seq,C.uniforms)}return C.uniformsList}function Tt(C,T){let z=ee.get(C);z.outputColorSpace=T.outputColorSpace,z.batching=T.batching,z.batchingColor=T.batchingColor,z.instancing=T.instancing,z.instancingColor=T.instancingColor,z.instancingMorph=T.instancingMorph,z.skinning=T.skinning,z.morphTargets=T.morphTargets,z.morphNormals=T.morphNormals,z.morphColors=T.morphColors,z.morphTargetsCount=T.morphTargetsCount,z.numClippingPlanes=T.numClippingPlanes,z.numIntersection=T.numClipIntersection,z.vertexAlphas=T.vertexAlphas,z.vertexTangents=T.vertexTangents,z.toneMapping=T.toneMapping}Ye.setAnimationLoop((function(C){ut&&ut(C)})),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(C){ut=C,ze.setAnimationLoop(C),C===null?Ye.stop():Ye.start()},ze.addEventListener("sessionstart",Kt),ze.addEventListener("sessionend",Pn),this.render=function(C,T){if(T!==void 0&&T.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(T),T=ze.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,T,A),v=Je.get(C,_.length),v.init(T),_.push(v),G.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),ue.setFromProjectionMatrix(G),P=this.localClippingEnabled,ae=ht.init(this.clippingPlanes,P),m=Ke.get(C,y.length),m.init(),y.push(m),ze.enabled===!0&&ze.isPresenting===!0){let J=x.xr.getDepthSensingMesh();J!==null&&jt(J,T,-1/0,x.sortObjects)}jt(C,T,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ce,ne),M=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,M&&Pe.addToRenderList(m,C),this.info.render.frame++,ae===!0&&ht.beginShadows();let z=v.state.shadowsArray;Ae.render(z,C,T),ae===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,X=m.transmissive;if(v.setupLights(),T.isArrayCamera){let J=T.cameras;if(X.length>0)for(let re=0,fe=J.length;re<fe;re++)Fn(q,X,C,J[re]);M&&Pe.render(C);for(let re=0,fe=J.length;re<fe;re++){let ye=J[re];pn(m,C,ye,ye.viewport)}}else X.length>0&&Fn(q,X,C,T),M&&Pe.render(C),pn(m,C,T);A!==null&&(se.updateMultisampleRenderTarget(A),se.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(x,C,T),Oe.resetDefaultState(),I=-1,O=null,_.pop(),_.length>0?(v=_[_.length-1],ae===!0&&ht.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,y.pop(),m=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,T,z){ee.get(C.texture).__webglTexture=T,ee.get(C.depthTexture).__webglTexture=z;let q=ee.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=z===void 0,q.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,T){let z=ee.get(C);z.__webglFramebuffer=T,z.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(C,T=0,z=0){A=C,S=T,w=z;let q=!0,X=null,J=!1,re=!1;if(C){let fe=ee.get(C);if(fe.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(j.FRAMEBUFFER,null),q=!1;else if(fe.__webglFramebuffer===void 0)se.setupRenderTarget(C);else if(fe.__hasExternalTextures)se.rebindTextures(C,ee.get(C.texture).__webglTexture,ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let xe=C.depthTexture;if(fe.__boundDepthTexture!==xe){if(xe!==null&&ee.has(xe)&&(C.width!==xe.image.width||C.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(C)}}let ye=C.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(re=!0);let be=ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(X=Array.isArray(be[T])?be[T][z]:be[T],J=!0):X=C.samples>0&&se.useMultisampledRTT(C)===!1?ee.get(C).__webglMultisampledFramebuffer:Array.isArray(be)?be[z]:be,V.copy(C.viewport),k.copy(C.scissor),D=C.scissorTest}else V.copy($).multiplyScalar(ie).floor(),k.copy(N).multiplyScalar(ie).floor(),D=le;if(K.bindFramebuffer(j.FRAMEBUFFER,X)&&q&&K.drawBuffers(C,X),K.viewport(V),K.scissor(k),K.setScissorTest(D),J){let fe=ee.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+T,fe.__webglTexture,z)}else if(re){let fe=ee.get(C.texture),ye=T||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,fe.__webglTexture,z||0,ye)}I=-1},this.readRenderTargetPixels=function(C,T,z,q,X,J,re){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&re!==void 0&&(fe=fe[re]),fe){K.bindFramebuffer(j.FRAMEBUFFER,fe);try{let ye=C.texture,be=ye.format,xe=ye.type;if(!oe.textureFormatReadable(be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(xe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");T>=0&&T<=C.width-q&&z>=0&&z<=C.height-X&&j.readPixels(T,z,q,X,we.convert(be),we.convert(xe),J)}finally{let ye=A!==null?ee.get(A).__webglFramebuffer:null;K.bindFramebuffer(j.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(C,T,z,q,X,J,re){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&re!==void 0&&(fe=fe[re]),fe){let ye=C.texture,be=ye.format,xe=ye.type;if(!oe.textureFormatReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(T>=0&&T<=C.width-q&&z>=0&&z<=C.height-X){K.bindFramebuffer(j.FRAMEBUFFER,fe);let Me=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Me),j.bufferData(j.PIXEL_PACK_BUFFER,J.byteLength,j.STREAM_READ),j.readPixels(T,z,q,X,we.convert(be),we.convert(xe),0);let Ne=A!==null?ee.get(A).__webglFramebuffer:null;K.bindFramebuffer(j.FRAMEBUFFER,Ne);let je=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await(function(qe,at,$e){return new Promise((function(Ge,mt){setTimeout((function bt(){switch(qe.clientWaitSync(at,qe.SYNC_FLUSH_COMMANDS_BIT,0)){case qe.WAIT_FAILED:mt();break;case qe.TIMEOUT_EXPIRED:setTimeout(bt,$e);break;default:Ge()}}),$e)}))})(j,je,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Me),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,J),j.deleteBuffer(Me),j.deleteSync(je),J}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,T=null,z=0){C.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),T=arguments[0]||null,C=arguments[1]);let q=Math.pow(2,-z),X=Math.floor(C.image.width*q),J=Math.floor(C.image.height*q),re=T!==null?T.x:0,fe=T!==null?T.y:0;se.setTexture2D(C,0),j.copyTexSubImage2D(j.TEXTURE_2D,z,0,0,re,fe,X,J),K.unbindTexture()},this.copyTextureToTexture=function(C,T,z=null,q=null,X=0){let J,re,fe,ye,be,xe,Me,Ne,je;C.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],T=arguments[2],X=arguments[3]||0,z=null);let qe=C.isCompressedTexture?C.mipmaps[X]:C.image;z!==null?(J=z.max.x-z.min.x,re=z.max.y-z.min.y,fe=z.isBox3?z.max.z-z.min.z:1,ye=z.min.x,be=z.min.y,xe=z.isBox3?z.min.z:0):(J=qe.width,re=qe.height,fe=qe.depth||1,ye=0,be=0,xe=0),q!==null?(Me=q.x,Ne=q.y,je=q.z):(Me=0,Ne=0,je=0);let at=we.convert(T.format),$e=we.convert(T.type),Ge;T.isData3DTexture?(se.setTexture3D(T,0),Ge=j.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(se.setTexture2DArray(T,0),Ge=j.TEXTURE_2D_ARRAY):(se.setTexture2D(T,0),Ge=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,T.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=j.getParameter(j.UNPACK_ROW_LENGTH),bt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Ze=j.getParameter(j.UNPACK_SKIP_PIXELS),He=j.getParameter(j.UNPACK_SKIP_ROWS),tn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,qe.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,qe.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,ye),j.pixelStorei(j.UNPACK_SKIP_ROWS,be),j.pixelStorei(j.UNPACK_SKIP_IMAGES,xe);let Wr=C.isDataArrayTexture||C.isData3DTexture,Fi=T.isDataArrayTexture||T.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let zi=ee.get(C),Hs=ee.get(T),Jn=ee.get(zi.__renderTarget),ki=ee.get(Hs.__renderTarget);K.bindFramebuffer(j.READ_FRAMEBUFFER,Jn.__webglFramebuffer),K.bindFramebuffer(j.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let bn=0;bn<fe;bn++)Wr&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ee.get(C).__webglTexture,X,xe+bn),C.isDepthTexture?(Fi&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ee.get(T).__webglTexture,X,je+bn),j.blitFramebuffer(ye,be,J,re,Me,Ne,J,re,j.DEPTH_BUFFER_BIT,j.NEAREST)):Fi?j.copyTexSubImage3D(Ge,X,Me,Ne,je+bn,ye,be,J,re):j.copyTexSubImage2D(Ge,X,Me,Ne,je+bn,ye,be,J,re);K.bindFramebuffer(j.READ_FRAMEBUFFER,null),K.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Fi?C.isDataTexture||C.isData3DTexture?j.texSubImage3D(Ge,X,Me,Ne,je,J,re,fe,at,$e,qe.data):T.isCompressedArrayTexture?j.compressedTexSubImage3D(Ge,X,Me,Ne,je,J,re,fe,at,qe.data):j.texSubImage3D(Ge,X,Me,Ne,je,J,re,fe,at,$e,qe):C.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,X,Me,Ne,J,re,at,$e,qe.data):C.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,X,Me,Ne,qe.width,qe.height,at,qe.data):j.texSubImage2D(j.TEXTURE_2D,X,Me,Ne,J,re,at,$e,qe);j.pixelStorei(j.UNPACK_ROW_LENGTH,mt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,bt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ze),j.pixelStorei(j.UNPACK_SKIP_ROWS,He),j.pixelStorei(j.UNPACK_SKIP_IMAGES,tn),X===0&&T.generateMipmaps&&j.generateMipmap(Ge),K.unbindTexture()},this.copyTextureToTexture3D=function(C,T,z=null,q=null,X=0){return C.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,q=arguments[1]||null,C=arguments[2],T=arguments[3],X=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,T,z,q,X)},this.initRenderTarget=function(C){ee.get(C).__webglFramebuffer===void 0&&se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?se.setTextureCube(C,0):C.isData3DTexture?se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?se.setTexture2DArray(C,0):se.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,K.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Vo=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},As=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new b,Lr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_a=class extends yn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,Qs=new b,os=new b,ls=new b,cs=new de,ea=new de,Yp=new Ue,po=new b,ta=new b,fo=new b,$d=new de,lc=new de,Qd=new de,Go=class extends Ct{constructor(e=new _a){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new As(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Lr(n,3,0,!1)),as.setAttribute("uv",new Lr(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Yp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;mo(po.set(-.5,-.5,0),ls,a,os,i,s),mo(ta.set(.5,-.5,0),ls,a,os,i,s),mo(fo.set(.5,.5,0),ls,a,os,i,s),$d.set(0,0),lc.set(1,0),Qd.set(1,1);let o=e.ray.intersectTriangle(po,ta,fo,!1,Qs);if(o===null&&(mo(ta.set(-.5,.5,0),ls,a,os,i,s),lc.set(0,1),o=e.ray.intersectTriangle(po,fo,ta,!1,Qs),o===null))return;let l=e.ray.origin.distanceTo(Qs);l<e.near||l>e.far||t.push({distance:l,point:Qs.clone(),uv:Si.getInterpolation(Qs,po,ta,fo,$d,lc,Qd,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function mo(r,e,t,n,i,s){cs.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ea.x=s*cs.x-i*cs.y,ea.y=i*cs.x+s*cs.y):ea.copy(cs),r.copy(e),r.x+=ea.x,r.y+=ea.y,r.applyMatrix4(Yp)}var Pv=new b,Iv=new b;var ep=new b,tp=new pt,np=new pt,D0=new b,ip=new Ue,go=new b,cc=new Rn,rp=new Ue,hc=new Ir,ir=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nd,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,go),this.boundingBox.expandByPoint(go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,go),this.boundingSphere.expandByPoint(go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(i),e.ray.intersectsSphere(cc)!==!1&&(rp.copy(i).invert(),hc.copy(e.ray).applyMatrix4(rp),this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;tp.fromBufferAttribute(i.attributes.skinIndex,e),np.fromBufferAttribute(i.attributes.skinWeight,e),ep.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=np.getComponent(s);if(a!==0){let o=tp.getComponent(s);ip.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(D0.copy(ep).applyMatrix4(ip),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ur=class extends $t{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sp=new Ue,O0=new Ue,Rs=class r{constructor(e=[],t=[]){this.uuid=Hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:O0;sp.multiplyMatrices(o,t[s]),sp.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ur(t,e,e,Tn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Nr),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Dr=class extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new Ue,ap=new Ue,vo=[],op=new hn,B0=new Ue,na=new ke,ia=new Rn,Wo=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,B0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),op.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),ia.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hs),ap.multiplyMatrices(n,hs),na.matrixWorld=ap,na.raycast(e,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=s,l.object=this,t.push(l)}vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(i*this.count),i,this.count,jh,vn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var dh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Lv=new Ue,Nv=new Ee(1,1,1),Uv=new ws,Dv=new hn,Ov=new Rn,Bv=new b,Fv=new b,zv=new b,kv=new dh,Hv=new ke;var xa=class extends yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xo=new b,jo=new b,lp=new Ue,ra=new Ir,yo=new Rn,uc=new b,cp=new b,Cs=class extends Ct{constructor(e=new dt,t=new xa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Xo.fromBufferAttribute(t,i-1),jo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xo.distanceTo(jo);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),yo.radius+=s,e.ray.intersectsSphere(yo)===!1)return;lp.copy(i).invert(),ra.copy(e.ray).applyMatrix4(lp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=u,g=p-1;f<g;f+=c){let m=h.getX(f),v=h.getX(f+1),y=_o(this,e,ra,l,m,v);y&&t.push(y)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(u),m=_o(this,e,ra,l,f,g);m&&t.push(m)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,g=p-1;f<g;f+=c){let m=_o(this,e,ra,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=_o(this,e,ra,l,p-1,u);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function _o(r,e,t,n,i,s){let a=r.geometry.attributes.position;if(Xo.fromBufferAttribute(a,i),jo.fromBufferAttribute(a,s),t.distanceSqToSegment(Xo,jo,uc,cp)>n)return;uc.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(uc);return o<e.near||o>e.far?void 0:{distance:o,point:cp.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var hp=new b,up=new b,qo=class extends Cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)hp.fromBufferAttribute(t,i),up.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hp.distanceTo(up);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Cs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ma=class extends yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dp=new Ue,ph=new Ir,xo=new Rn,Mo=new b,Zo=class extends Ct{constructor(e=new dt,t=new Ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),xo.radius+=s,e.ray.intersectsSphere(xo)===!1)return;dp.copy(i).invert(),ph.copy(e.ray).applyMatrix4(dp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);d<u;d++){let p=c.getX(d);Mo.fromBufferAttribute(h,p),pp(Mo,p,l,i,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)Mo.fromBufferAttribute(h,d),pp(Mo,d,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function pp(r,e,t,n,i,s,a){let o=ph.distanceSqToPoint(r);if(o<t){let l=new b;ph.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var rr=class extends $t{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new de:new b);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new b,i=[],s=[],a=[],o=new b,l=new Ue;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new b)}s[0]=new b,a[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Gt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Gt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ba=class extends Wn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fh=class extends ba{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var bo=new b,dc=new Jh,pc=new Jh,fc=new Jh,sr=class extends Wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new b){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(bo.subVectors(i[0],i[1]).add(i[0]),o=bo);let d=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(bo.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),dc.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,g,m),pc.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,g,m),fc.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),pc.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),fc.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return n.set(dc.calc(h),pc.calc(h),fc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new b().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fp(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function ha(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function ua(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Ko=class extends Wn{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,i.x,s.x,a.x,o.x),ua(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends Wn{constructor(e=new b,t=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new b){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,i.x,s.x,a.x,o.x),ua(e,i.y,s.y,a.y,o.y),ua(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends Wn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends Wn{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Wn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ha(e,i.x,s.x,a.x),ha(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Wn{constructor(e=new b,t=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new b){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ha(e,i.x,s.x,a.x),ha(e,i.y,s.y,a.y),ha(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(fp(o,l.x,c.x,h.x,d.x),fp(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}},el=Object.freeze({__proto__:null,ArcCurve:fh,CatmullRomCurve3:sr,CubicBezierCurve:Ko,CubicBezierCurve3:mh,EllipseCurve:ba,LineCurve:Jo,LineCurve3:gh,QuadraticBezierCurve:$o,QuadraticBezierCurve3:Qo,SplineCurve:Sa}),vh=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new el[i.type]().fromJSON(i))}return this}},Ea=class extends vh{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jo(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new $o(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Ko(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new ba(e,t,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hi=class r extends dt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Gt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new b,u=new de,p=new b,f=new b,g=new b,m=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let y=0;y<=t;y++){let _=n+y*h*i,x=Math.sin(_),E=Math.cos(_);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*x,d.y=e[S].y,d.z=e[S].x*E,a.push(d.x,d.y,d.z),u.x=y/t,u.y=S/(e.length-1),o.push(u.x,u.y);let w=l[3*S+0]*x,A=l[3*S+1],I=l[3*S+0]*E;c.push(w,A,I)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,E=x,S=x+e.length,w=x+e.length+1,A=x+1;s.push(E,S,A),s.push(w,A,S)}this.setIndex(s),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},wa=class r extends hi{constructor(e=1,t=1,n=4,i=8){let s=new Ea;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Ps=class r extends dt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new b,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nn=class r extends dt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,g=[],m=n/2,v=0;function y(_){let x=f,E=new de,S=new b,w=0,A=_===!0?e:t,I=_===!0?1:-1;for(let V=1;V<=i;V++)d.push(0,m*I,0),u.push(0,I,0),p.push(.5,.5),f++;let O=f;for(let V=0;V<=i;V++){let k=V/i*l+o,D=Math.cos(k),B=Math.sin(k);S.x=A*B,S.y=m*I,S.z=A*D,d.push(S.x,S.y,S.z),u.push(0,I,0),E.x=.5*D+.5,E.y=.5*B*I+.5,p.push(E.x,E.y),f++}for(let V=0;V<i;V++){let k=x+V,D=O+V;_===!0?h.push(D,D+1,k):h.push(D+1,D,k),w+=3}c.addGroup(v,w,_===!0?1:2),v+=w}(function(){let _=new b,x=new b,E=0,S=(t-e)/n;for(let w=0;w<=s;w++){let A=[],I=w/s,O=I*(t-e)+e;for(let V=0;V<=i;V++){let k=V/i,D=k*l+o,B=Math.sin(D),H=Math.cos(D);x.x=O*B,x.y=-I*n+m,x.z=O*H,d.push(x.x,x.y,x.z),_.set(B,S,H).normalize(),u.push(_.x,_.y,_.z),p.push(k,1-I),A.push(f++)}g.push(A)}for(let w=0;w<i;w++)for(let A=0;A<s;A++){let I=g[A][w],O=g[A+1][w],V=g[A+1][w+1],k=g[A][w+1];(e>0||A!==0)&&(h.push(I,O,k),E+=3),(t>0||A!==s-1)&&(h.push(O,V,k),E+=3)}c.addGroup(v,E,0),v+=E})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yh=class r extends nn{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Or=class r extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(u,p,f,g){let m=g+1,v=[];for(let y=0;y<=m;y++){v[y]=[];let _=u.clone().lerp(f,y/m),x=p.clone().lerp(f,y/m),E=m-y;for(let S=0;S<=E;S++)v[y][S]=S===0&&y===m?_:_.clone().lerp(x,S/E)}for(let y=0;y<m;y++)for(let _=0;_<2*(m-y)-1;_++){let x=Math.floor(_/2);_%2==0?(l(v[y][x+1]),l(v[y+1][x]),l(v[y][x])):(l(v[y][x+1]),l(v[y+1][x+1]),l(v[y+1][x]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,g){g<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new b,f=new b,g=new b;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,u)})(i),(function(u){let p=new b;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let u=new b;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let g=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new b,g=new b,m=new b,v=new b,y=new de,_=new de,x=new de;for(let E=0,S=0;E<s.length;E+=9,S+=6){f.set(s[E+0],s[E+1],s[E+2]),g.set(s[E+3],s[E+4],s[E+5]),m.set(s[E+6],s[E+7],s[E+8]),y.set(a[S+0],a[S+1]),_.set(a[S+2],a[S+3]),x.set(a[S+4],a[S+5]),v.copy(f).add(g).add(m).divideScalar(3);let w=d(v);h(y,S+0,f,w),h(_,S+2,g,w),h(x,S+4,m,w)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],y=Math.max(g,m,v),_=Math.min(g,m,v);y>.9&&_<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(s.slice(),3)),this.setAttribute("uv",new Re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},_h=class r extends Or{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},So=new b,Eo=new b,mc=new b,wo=new Si,xh=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(ps*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=wo;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),wo.getNormal(mc),d[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let _=(y+1)%3,x=d[y],E=d[_],S=wo[h[y]],w=wo[h[_]],A=`${x}_${E}`,I=`${E}_${x}`;I in u&&u[I]?(mc.dot(u[I].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(w.x,w.y,w.z)),u[I]=null):A in u||(u[A]={index0:c[y],index1:c[_],normal:mc.clone()})}}for(let f in u)if(u[f]){let{index0:g,index1:m}=u[f];So.fromBufferAttribute(o,g),Eo.fromBufferAttribute(o,m),p.push(So.x,So.y,So.z),p.push(Eo.x,Eo.y,Eo.z)}this.setAttribute("position",new Re(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Is=class extends Ea{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ea().fromJSON(i))}return this}},F0=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=mp(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(n&&(s=(function(f,g,m,v){let y=[],_,x,E,S,w;for(_=0,x=g.length;_<x;_++)E=g[_]*v,S=_<x-1?g[_+1]*v:f.length,w=mp(f,E,S,v,!1),w===w.next&&(w.steiner=!0),y.push(j0(w));for(y.sort(G0),_=0;_<y.length;_++)m=W0(y[_],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)d=r[f],u=r[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ta(s,a,t,o,l,p,0),a};function mp(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=gp(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=gp(s,r[s],r[s+1],a);return a&&ml(a,a.next)&&(Ra(a),a=a.next),a}function Br(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!ml(n,n.next)&&Pt(n.prev,n,n.next)!==0)n=n.next;else{if(Ra(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ta(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=Mh(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,v,y,_,x,E,S,w,A=1;do{for(v=g,g=null,x=null,E=0;v;){for(E++,y=v,S=0,m=0;m<A&&(S++,y=y.nextZ,y);m++);for(w=A;S>0||w>0&&y;)S!==0&&(w===0||!y||v.z<=y.z)?(_=v,v=v.nextZ,S--):(_=y,y=y.nextZ,w--),x?x.nextZ=_:g=_,_.prevZ=x,x=_;v=y}x.nextZ=null,A*=2}while(E>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?k0(r,n,i,s):z0(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ra(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Ta(r=H0(Br(r),e,t),e,t,n,i,s,2):a===2&&V0(r,e,t,n,i,s):Ta(Br(r),e,t,n,i,s,1);break}}function z0(r){let e=r.prev,t=r,n=r.next;if(Pt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&ds(i,o,s,l,a,c,f.x,f.y)&&Pt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function k0(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Pt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,g=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,v=Mh(p,f,e,t,n),y=Mh(g,m,e,t,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=v&&x&&x.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&ds(o,h,l,d,c,u,_.x,_.y)&&Pt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==i&&x!==a&&ds(o,h,l,d,c,u,x.x,x.y)&&Pt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=v;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&ds(o,h,l,d,c,u,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==i&&x!==a&&ds(o,h,l,d,c,u,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function H0(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!ml(i,s)&&Zp(i,n,n.next,s)&&Aa(i,s)&&Aa(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ra(n),Ra(n.next),n=r=s),n=n.next}while(n!==r);return Br(n)}function V0(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&q0(a,o)){let l=Kp(a,o);return a=Br(a,a.next),l=Br(l,l.next),Ta(a,e,t,n,i,s,0),void Ta(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function G0(r,e){return r.x-e.x}function W0(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&ds(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Aa(o,i)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&X0(a,o)))&&(a=o,g=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Kp(t,r);return Br(n,n.next),Br(t,t.next)}function X0(r,e){return Pt(r.prev,r,e.prev)<0&&Pt(e.next,r,r.next)<0}function Mh(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function j0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function ds(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function q0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Zp(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Aa(r,e)&&Aa(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Pt(r.prev,r,e.prev)||Pt(r,e.prev,e))||ml(r,e)&&Pt(r.prev,r,r.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ml(r,e){return r.x===e.x&&r.y===e.y}function Zp(r,e,t,n){let i=Ao(Pt(r,e,t)),s=Ao(Pt(r,e,n)),a=Ao(Pt(t,n,r)),o=Ao(Pt(t,n,e));return i!==s&&a!==o||!(i!==0||!To(r,t,e))||!(s!==0||!To(r,n,e))||!(a!==0||!To(t,r,n))||!(o!==0||!To(t,e,n))}function To(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ao(r){return r>0?1:r<0?-1:0}function Aa(r,e){return Pt(r.prev,r,r.next)<0?Pt(r,e,r.next)>=0&&Pt(r,r.prev,e)>=0:Pt(r,e,r.prev)<0||Pt(r,r.next,e)<0}function Kp(r,e){let t=new bh(r.i,r.x,r.y),n=new bh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function gp(r,e,t,n){let i=new bh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ra(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function bh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var oi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];vp(e),yp(n,e);let a=e.length;t.forEach(vp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,yp(n,t[l]);let o=F0(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function yp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Sh=class r extends dt{constructor(e=new Is([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Y0,_,x,E,S,w,A=!1;v&&(_=v.getSpacedPoints(h),A=!0,u=!1,x=v.computeFrenetFrames(h,!1),E=new b,S=new b,w=new b),u||(m=0,p=0,f=0,g=0);let I=o.extractPoints(c),O=I.shape,V=I.holes;if(!oi.isClockWise(O)){O=O.reverse();for(let U=0,F=V.length;U<F;U++){let W=V[U];oi.isClockWise(W)&&(V[U]=W.reverse())}}let k=oi.triangulateShape(O,V),D=O;for(let U=0,F=V.length;U<F;U++){let W=V[U];O=O.concat(W)}function B(U,F,W){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(F,W)}let H=O.length,Y=k.length;function te(U,F,W){let M,L,Z,oe=U.x-F.x,K=U.y-F.y,he=W.x-U.x,ee=W.y-U.y,se=oe*oe+K*K,ge=oe*ee-K*he;if(Math.abs(ge)>Number.EPSILON){let _e=Math.sqrt(se),ve=Math.sqrt(he*he+ee*ee),pe=F.x-K/_e,Se=F.y+oe/_e,We=((W.x-ee/ve-pe)*ee-(W.y+he/ve-Se)*he)/(oe*ee-K*he);M=pe+oe*We-U.x,L=Se+K*We-U.y;let me=M*M+L*L;if(me<=2)return new de(M,L);Z=Math.sqrt(me/2)}else{let _e=!1;oe>Number.EPSILON?he>Number.EPSILON&&(_e=!0):oe<-Number.EPSILON?he<-Number.EPSILON&&(_e=!0):Math.sign(K)===Math.sign(ee)&&(_e=!0),_e?(M=-K,L=oe,Z=Math.sqrt(se)):(M=oe,L=K,Z=Math.sqrt(se/2))}return new de(M/Z,L/Z)}let ie=[];for(let U=0,F=D.length,W=F-1,M=U+1;U<F;U++,W++,M++)W===F&&(W=0),M===F&&(M=0),ie[U]=te(D[U],D[W],D[M]);let ce=[],ne,$=ie.concat();for(let U=0,F=V.length;U<F;U++){let W=V[U];ne=[];for(let M=0,L=W.length,Z=L-1,oe=M+1;M<L;M++,Z++,oe++)Z===L&&(Z=0),oe===L&&(oe=0),ne[M]=te(W[M],W[Z],W[oe]);ce.push(ne),$=$.concat(ne)}for(let U=0;U<m;U++){let F=U/m,W=p*Math.cos(F*Math.PI/2),M=f*Math.sin(F*Math.PI/2)+g;for(let L=0,Z=D.length;L<Z;L++){let oe=B(D[L],ie[L],M);ue(oe.x,oe.y,-W)}for(let L=0,Z=V.length;L<Z;L++){let oe=V[L];ne=ce[L];for(let K=0,he=oe.length;K<he;K++){let ee=B(oe[K],ne[K],M);ue(ee.x,ee.y,-W)}}}let N=f+g;for(let U=0;U<H;U++){let F=u?B(O[U],$[U],N):O[U];A?(S.copy(x.normals[0]).multiplyScalar(F.x),E.copy(x.binormals[0]).multiplyScalar(F.y),w.copy(_[0]).add(S).add(E),ue(w.x,w.y,w.z)):ue(F.x,F.y,0)}for(let U=1;U<=h;U++)for(let F=0;F<H;F++){let W=u?B(O[F],$[F],N):O[F];A?(S.copy(x.normals[U]).multiplyScalar(W.x),E.copy(x.binormals[U]).multiplyScalar(W.y),w.copy(_[U]).add(S).add(E),ue(w.x,w.y,w.z)):ue(W.x,W.y,d/h*U)}for(let U=m-1;U>=0;U--){let F=U/m,W=p*Math.cos(F*Math.PI/2),M=f*Math.sin(F*Math.PI/2)+g;for(let L=0,Z=D.length;L<Z;L++){let oe=B(D[L],ie[L],M);ue(oe.x,oe.y,d+W)}for(let L=0,Z=V.length;L<Z;L++){let oe=V[L];ne=ce[L];for(let K=0,he=oe.length;K<he;K++){let ee=B(oe[K],ne[K],M);A?ue(ee.x,ee.y+_[h-1].y,_[h-1].x+W):ue(ee.x,ee.y,d+W)}}}function le(U,F){let W=U.length;for(;--W>=0;){let M=W,L=W-1;L<0&&(L=U.length-1);for(let Z=0,oe=h+2*m;Z<oe;Z++){let K=H*Z,he=H*(Z+1);P(F+M+K,F+L+K,F+L+he,F+M+he)}}}function ue(U,F,W){l.push(U),l.push(F),l.push(W)}function ae(U,F,W){R(U),R(F),R(W);let M=i.length/3,L=y.generateTopUV(n,i,M-3,M-2,M-1);G(L[0]),G(L[1]),G(L[2])}function P(U,F,W,M){R(U),R(F),R(M),R(F),R(W),R(M);let L=i.length/3,Z=y.generateSideWallUV(n,i,L-6,L-3,L-2,L-1);G(Z[0]),G(Z[1]),G(Z[3]),G(Z[1]),G(Z[2]),G(Z[3])}function R(U){i.push(l[3*U+0]),i.push(l[3*U+1]),i.push(l[3*U+2])}function G(U){s.push(U.x),s.push(U.y)}(function(){let U=i.length/3;if(u){let F=0,W=H*F;for(let M=0;M<Y;M++){let L=k[M];ae(L[2]+W,L[1]+W,L[0]+W)}F=h+2*m,W=H*F;for(let M=0;M<Y;M++){let L=k[M];ae(L[0]+W,L[1]+W,L[2]+W)}}else{for(let F=0;F<Y;F++){let W=k[F];ae(W[2],W[1],W[0])}for(let F=0;F<Y;F++){let W=k[F];ae(W[0]+H*h,W[1]+H*h,W[2]+H*h)}}n.addGroup(U,i.length/3-U,0)})(),(function(){let U=i.length/3,F=0;le(D,F),F+=D.length;for(let W=0,M=V.length;W<M;W++){let L=V[W];le(L,F),F+=L.length}n.addGroup(U,i.length/3-U,1)})()}this.setAttribute("position",new Re(i,3)),this.setAttribute("uv",new Re(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new el[i.type]().fromJSON(i)),new r(n,e.options)}},Y0={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new de(s,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],f=e[3*i+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-d),new de(u,1-f),new de(g,1-v)]:[new de(o,1-l),new de(h,1-d),new de(p,1-f),new de(m,1-v)]}},Ai=class r extends Or{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Eh=class r extends Or{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},wh=class r extends dt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new b,f=new de;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let v=s+m/n*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<i;g++){let m=g*(n+1);for(let v=0;v<n;v++){let y=v+m,_=y,x=y+n+1,E=y+n+2,S=y+1;o.push(_,x,S),o.push(x,E,S)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Th=class r extends dt{constructor(e=new Is([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;oi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let y=f[m];oi.isClockWise(y)===!0&&(f[m]=y.reverse())}let g=oi.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let y=f[m];p=p.concat(y)}for(let m=0,v=p.length;m<v;m++){let y=p[m];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,v=g.length;m<v;m++){let y=g[m],_=y[0]+d,x=y[1]+d,E=y[2]+d;n.push(_,x,E),l+=3}}this.setIndex(n),this.setAttribute("position",new Re(i,3)),this.setAttribute("normal",new Re(s,3)),this.setAttribute("uv",new Re(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Et=class r extends dt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new b,u=new b,p=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){let y=[],_=v/n,x=0;v===0&&a===0?x=.5/t:v===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let S=E/t;d.x=-e*Math.cos(i+S*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(i+S*s)*Math.sin(a+_*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(S+x,1-_),y.push(c++)}h.push(y)}for(let v=0;v<n;v++)for(let y=0;y<t;y++){let _=h[v][y+1],x=h[v][y],E=h[v+1][y],S=h[v+1][y+1];(v!==0||a>0)&&p.push(_,x,S),(v!==n-1||l<Math.PI)&&p.push(x,E,S)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ah=class r extends Or{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ri=class r extends dt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new b,d=new b,u=new b;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let g=f/i*s,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let g=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,v=(i+1)*(p-1)+f,y=(i+1)*p+f;a.push(g,m,y),a.push(m,v,y)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Rh=class r extends dt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new b,u=new b,p=new b,f=new b,g=new b,m=new b,v=new b;for(let _=0;_<=n;++_){let x=_/n*s*Math.PI*2;y(x,s,a,e,p),y(x+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let E=0;E<=i;++E){let S=E/i*Math.PI*2,w=-t*Math.cos(S),A=t*Math.sin(S);d.x=p.x+(w*v.x+A*g.x),d.y=p.y+(w*v.y+A*g.y),d.z=p.z+(w*v.z+A*g.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(_/n),h.push(E/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let E=(i+1)*(_-1)+(x-1),S=(i+1)*_+(x-1),w=(i+1)*_+x,A=(i+1)*(_-1)+x;o.push(E,S,A),o.push(S,w,A)}function y(_,x,E,S,w){let A=Math.cos(_),I=Math.sin(_),O=E/x*_,V=Math.cos(O);w.x=S*(2+V)*.5*A,w.y=S*(2+V)*I*.5,w.z=S*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Fr=class r extends dt{constructor(e=new Qo(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new b,l=new b,c=new de,h=new b,d=[],u=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],y=a.binormals[m];for(let _=0;_<=i;_++){let x=_/i*Math.PI*2,E=Math.sin(x),S=-Math.cos(x);l.x=S*v.x+E*y.x,l.y=S*v.y+E*y.y,l.z=S*v.z+E*y.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=i;v++)c.x=m/t,c.y=v/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=i;v++){let y=(i+1)*(m-1)+(v-1),_=(i+1)*m+(v-1),x=(i+1)*m+v,E=(i+1)*(m-1)+v;f.push(y,_,E),f.push(_,x,E)}})()})(),this.setIndex(f),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new el[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ch=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new b,s=new b;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),_p(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),_p(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function _p(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Vv=Object.freeze({__proto__:null,BoxGeometry:nr,CapsuleGeometry:wa,CircleGeometry:Ps,ConeGeometry:yh,CylinderGeometry:nn,DodecahedronGeometry:_h,EdgesGeometry:xh,ExtrudeGeometry:Sh,IcosahedronGeometry:Ai,LatheGeometry:hi,OctahedronGeometry:Eh,PlaneGeometry:ci,PolyhedronGeometry:Or,RingGeometry:wh,ShapeGeometry:Th,SphereGeometry:Et,TetrahedronGeometry:Ah,TorusGeometry:Ri,TorusKnotGeometry:Rh,TubeGeometry:Fr,WireframeGeometry:Ch}),tl=class extends yn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Ee(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ut=class extends yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wt=class extends Ut{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ro(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Z0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function K0(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,i){return r[n]-r[i]})),t}function xp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Jp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var ar=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ph=class extends ar{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case rd:s=e,o=2*t-n;break;case sd:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rd:a=e,l=2*n-t;break;case sd:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),g=f*f,m=g*f,v=-u*m+2*u*g-u*f,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*f+1,_=(-1-p)*m+(1.5+p)*g+.5*f,x=p*m-p*g;for(let E=0;E!==o;++E)s[E]=v*a[h+E]+y*a[c+E]+_*a[l+E]+x*a[d+E];return s}},Ih=class extends ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Lh=class extends ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ph(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case Ms:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Ms;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Z0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Vn.prototype.TimeBufferType=Float32Array,Vn.prototype.ValueBufferType=Float32Array,Vn.prototype.DefaultInterpolation=Ms;var Ki=class extends Vn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool",Ki.prototype.ValueBufferType=Array,Ki.prototype.DefaultInterpolation=xs,Ki.prototype.InterpolantFactoryMethodLinear=void 0,Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Vn{};nl.prototype.ValueTypeName="color";var Ci=class extends Vn{};Ci.prototype.ValueTypeName="number";var Nh=class extends ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Lt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Pi=class extends Vn{InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion",Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Vn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string",Ji.prototype.ValueBufferType=Array,Ji.prototype.DefaultInterpolation=xs,Ji.prototype.InterpolantFactoryMethodLinear=void 0,Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Vn{};Ii.prototype.ValueTypeName="vector";var il=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Hn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(J0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Vn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=K0(l);l=xp(l,1,h),c=xp(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Ci(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,u,p,f){if(u.length!==0){let g=[],m=[];Jp(u,g,m,p),g.length!==0&&f.push(new h(d,g,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(d&&d.length!==0)if(d[0].morphTargets){let u={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let f=0;f<d[p].morphTargets.length;f++)u[d[p].morphTargets[f]]=-1;for(let f in u){let g=[],m=[];for(let v=0;v!==d[p].morphTargets.length;++v){let y=d[p];g.push(y.time),m.push(y.morphTarget===f?1:0)}i.push(new Ci(".morphTargetInfluence["+f+"]",g,m))}l=u.length*a}else{let u=".bones["+t[h].name+"]";n(Ii,u+".position",d,"pos",i),n(Pi,u+".quaternion",d,"rot",i),n(Ii,u+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function J0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return nl;case"quaternion":return Pi;case"bool":case"boolean":return Ki;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];Jp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var $i={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Uh=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},$0=new Uh,Xn=class{constructor(e){this.manager=e!==void 0?e:$0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Dh=class extends Error{constructor(e,t){super(e),this.response=t}},or=class extends Xn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=$i.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(Mi[e]!==void 0)return void Mi[e].push({onLoad:t,onProgress:n,onError:i});Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Mi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,f=p!==0,g=0,m=new ReadableStream({start(v){(function y(){d.read().then((({done:_,value:x})=>{if(_)v.close();else{g+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:p});for(let S=0,w=h.length;S<w;S++){let A=h[S];A.onProgress&&A.onProgress(E)}v.enqueue(x),y()}}),(_=>{v.error(_)}))})()}});return new Response(m)}throw new Dh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then((p=>u.decode(p)))}}})).then((c=>{$i.add(e,c);let h=Mi[e];delete Mi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Mi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Oh=class extends Xn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$i.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=ga("img");function l(){h(),$i.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var rl=class extends Xn{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Ur,o=new or(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,(function(l){let c;try{c=s.parse(l)}catch(h){if(i===void 0)return void console.error(h);i(h)}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Gn,a.wrapT=c.wrapT!==void 0?c.wrapT:Gn,a.magFilter=c.magFilter!==void 0?c.magFilter:Dt,a.minFilter=c.minFilter!==void 0?c.minFilter:Dt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=ai),c.mipmapCount===1&&(a.minFilter=Dt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)}),n,i),a}},Ls=class extends Xn{constructor(e){super(e)}load(e,t,n,i){let s=new $t,a=new Oh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),n,i),s}},Ns=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sl=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gc=new Ue,Mp=new b,bp=new b,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bh=class extends Ca{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Ss*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},al=class extends Ns{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sp=new Ue,sa=new b,vc=new b,Fh=class extends Ca{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(sa),vc.copy(n.position),vc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vc),n.updateMatrixWorld(),i.makeTranslation(-sa.x,-sa.y,-sa.z),Sp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sp)}},ol=class extends Ns{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Fh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zh=class extends Ca{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var lr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ll=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$i.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{i&&i(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return $i.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){i&&i(c),$i.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));$i.add(e,l),s.manager.itemStart(e)}};var Gv=new Ue,Wv=new Ue,Xv=new Ue;var jv=new b,qv=new Lt,Yv=new b,Zv=new b;var Kv=new b,Jv=new Lt,$v=new b,Qv=new b;var $h="\\[\\]\\.:\\/",Q0=new RegExp("["+$h+"]","g"),yc="[^"+$h+"]",e1="[^"+$h.replace("\\.","")+"]",t1=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",yc)+/(WCOD+)?/.source.replace("WCOD",e1)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc)+"$"),n1=["material","materials","bones","map"],St=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(e){let t=t1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);n1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=class{constructor(r,e,t){let n=t||St.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray],St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var Ep=new Ue,cl=class{constructor(e,t,n=0,i=1/0){this.ray=new Ir(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ep.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ep),this}intersectObject(e,t=!0,n=[]){return kh(e,this,n,t),n.sort(wp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)kh(e[i],this,n,t);return n.sort(wp),n}};function wp(r,e){return r.distance-e.distance}function kh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)kh(s[a],e,t,!0)}}var ty=new de;var ny=new b,iy=new b;var ry=new b;var sy=new b,ay=new Ue,oy=new Ue;var ly=new b,cy=new Ee,hy=new Ee;var uy=new b,dy=new b,py=new b;var fy=new b,my=new ya;var gy=new hn;var vy=new b;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var i1=Array(1024).fill(0).map((r,e)=>Math.pow(e/255*.9478672986+.0521327014,2.4)),gl=class extends Xn{constructor(e){super(e),this.type=_n}setDataType(e){return this.type=e,this}parse(e,t){let n={version:null,baseRenditionIsHDR:null,gainMapMin:null,gainMapMax:null,gamma:null,offsetSDR:null,offsetHDR:null,hdrCapacityMin:null,hdrCapacityMax:null},i=new TextDecoder,s=new DataView(e),a=0,o=[];for(;a<s.byteLength;){let h=s.getUint8(a);if(h===255){let d=s.getUint8(a+1);[216,224,225,226].includes(d)?(o.push({sectionType:d,section:[h,d],sectionOffset:a+2}),a+=2):(o[o.length-1].section.push(h,d),a+=2)}else o[o.length-1].section.push(h),a++}let l,c;for(let h=0;h<o.length;h++){let{sectionType:d,section:u,sectionOffset:p}=o[h];if(d!==224){if(d===225)this._parseXMPMetadata(i.decode(new Uint8Array(u)),n);else if(d===226){let f=new DataView(new Uint8Array(u.slice(2)).buffer);if(f.getUint32(2,!1)===1297106432){let m=f.getUint32(6)===1229531648,v=60,y=f.getUint32(v,m),_=f.getUint32(v+4,m),x=f.getUint32(v+16,m),E=f.getUint32(v+20,m)+p+6;l=new Uint8Array(s.buffer,_,y),c=new Uint8Array(s.buffer,E,x)}}}}if(!n.version)throw new Error("THREE.UltraHDRLoader: Not a valid UltraHDR image");if(l&&c)this._applyGainmapToSDR(n,l,c,(h,d,u)=>{t({width:d,height:u,data:h,format:Tn,type:this.type})},h=>{throw new Error(h)});else throw new Error("THREE.UltraHDRLoader: Could not parse UltraHDR images")}load(e,t,n,i){let s=new Ur(this.type===_n?new Uint16Array:new Float32Array,0,0,Tn,this.type,hl,Gn,Gn,Dt,Cp,1,Wt);s.generateMipmaps=!0,s.flipY=!0;let a=new or(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,o=>{try{this.parse(o,l=>{s.image={data:l.data,width:l.width,height:l.height},s.needsUpdate=!0,t&&t(s,l)})}catch(l){i&&i(l),console.error(l)}},n,i),s}_parseXMPMetadata(e,t){let i=new DOMParser().parseFromString(e.substring(e.indexOf("<"),e.lastIndexOf(">")+1),"text/xml"),[s]=i.getElementsByTagName("Container:Directory");if(!s){let[a]=i.getElementsByTagName("rdf:Description");t.version=a.getAttribute("hdrgm:Version"),t.baseRenditionIsHDR=a.getAttribute("hdrgm:BaseRenditionIsHDR")==="True",t.gainMapMin=parseFloat(a.getAttribute("hdrgm:GainMapMin")||0),t.gainMapMax=parseFloat(a.getAttribute("hdrgm:GainMapMax")||1),t.gamma=parseFloat(a.getAttribute("hdrgm:Gamma")||1),t.offsetSDR=parseFloat(a.getAttribute("hdrgm:OffsetSDR")/(1/64)),t.offsetHDR=parseFloat(a.getAttribute("hdrgm:OffsetHDR")/(1/64)),t.hdrCapacityMin=parseFloat(a.getAttribute("hdrgm:HDRCapacityMin")||0),t.hdrCapacityMax=parseFloat(a.getAttribute("hdrgm:HDRCapacityMax")||1)}}_srgbToLinear(e){return e/255<.04045?e/255*.0773993808:e<1024?i1[~~e]:Math.pow(e/255*.9478672986+.0521327014,2.4)}_applyGainmapToSDR(e,t,n,i,s){let a=o=>new Promise((l,c)=>{let h=document.createElement("img");h.onload=()=>{let d={width:h.naturalWidth,height:h.naturalHeight,source:h};URL.revokeObjectURL(h.src),l(d)},h.onerror=()=>{URL.revokeObjectURL(h.src),c()},h.src=URL.createObjectURL(new Blob([o],{type:"image/jpeg"}))});Promise.all([a(t),a(n)]).then(([o,l])=>{let c=o.width/o.height,h=l.width/l.height;if(c!==h){s("THREE.UltraHDRLoader Error: Aspect ratio mismatch between SDR and Gainmap images");return}let d=document.createElement("canvas"),u=d.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});d.width=o.width,d.height=o.height,u.drawImage(l.source,0,0,l.width,l.height,0,0,o.width,o.height);let p=u.getImageData(0,0,o.width,o.height,{colorSpace:"srgb"});u.drawImage(o.source,0,0);let f=u.getImageData(0,0,o.width,o.height,{colorSpace:"srgb"}),g;this.type===_n?g=new Uint16Array(f.data.length).fill(23544):g=new Float32Array(f.data.length).fill(255);let m=Math.sqrt(Math.pow(1.8,e.hdrCapacityMax)),v=(Math.log2(m)-e.hdrCapacityMin)/(e.hdrCapacityMax-e.hdrCapacityMin),y=Math.min(Math.max(v,0),1),_=e.gamma===1;for(let x=0;x<f.data.length;x+=4){let E=x/4%o.width,S=Math.floor(x/4/o.width);for(let w=0;w<3;w++){let A=f.data[x+w],I=(S*o.width+E)*4+w,O=p.data[I]/255,V=_?O:Math.pow(O,1/e.gamma),k=e.gainMapMin*(1-V)+e.gainMapMax*V,D=(A+e.offsetSDR)*(k*y===0?1:Math.pow(2,k*y))-e.offsetHDR,B=Math.min(Math.max(this._srgbToLinear(D),0),65504);g[x+w]=this.type===_n?Ni.toHalfFloat(B):B}}i(g,o.width,o.height)}).catch(()=>{throw new Error("THREE.UltraHDRLoader Error: Could not parse UltraHDR images")})}};var vl=class extends rl{constructor(e){super(e),this.type=_n}parse(e){let a=function(A,I){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(I||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(I||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(I||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(I||""))}},d=function(A,I,O){I=I||1024;let k=A.pos,D=-1,B=0,H="",Y=String.fromCharCode.apply(null,new Uint16Array(A.subarray(k,k+128)));for(;0>(D=Y.indexOf(`
`))&&B<I&&k<A.byteLength;)H+=Y,B+=Y.length,k+=128,Y+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(k,k+128)));return-1<D?(O!==!1&&(A.pos+=B+D+1),H+Y.slice(0,D)):!1},u=function(A){let I=/^#\?(\S+)/,O=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,V=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,B={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,Y;for((A.pos>=A.byteLength||!(H=d(A)))&&a(1,"no header found"),(Y=H.match(I))||a(3,"bad initial token"),B.valid|=1,B.programtype=Y[1],B.string+=H+`
`;H=d(A),H!==!1;){if(B.string+=H+`
`,H.charAt(0)==="#"){B.comments+=H+`
`;continue}if((Y=H.match(O))&&(B.gamma=parseFloat(Y[1])),(Y=H.match(V))&&(B.exposure=parseFloat(Y[1])),(Y=H.match(k))&&(B.valid|=2,B.format=Y[1]),(Y=H.match(D))&&(B.valid|=4,B.height=parseInt(Y[1],10),B.width=parseInt(Y[2],10)),B.valid&2&&B.valid&4)break}return B.valid&2||a(3,"missing format specifier"),B.valid&4||a(3,"missing image size specifier"),B},p=function(A,I,O){let V=I;if(V<8||V>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);V!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");let k=new Uint8Array(4*I*O);k.length||a(4,"unable to allocate buffer space");let D=0,B=0,H=4*V,Y=new Uint8Array(4),te=new Uint8Array(H),ie=O;for(;ie>0&&B<A.byteLength;){B+4>A.byteLength&&a(1),Y[0]=A[B++],Y[1]=A[B++],Y[2]=A[B++],Y[3]=A[B++],(Y[0]!=2||Y[1]!=2||(Y[2]<<8|Y[3])!=V)&&a(3,"bad rgbe scanline format");let ce=0,ne;for(;ce<H&&B<A.byteLength;){ne=A[B++];let N=ne>128;if(N&&(ne-=128),(ne===0||ce+ne>H)&&a(3,"bad scanline data"),N){let le=A[B++];for(let ue=0;ue<ne;ue++)te[ce++]=le}else te.set(A.subarray(B,B+ne),ce),ce+=ne,B+=ne}let $=V;for(let N=0;N<$;N++){let le=0;k[D]=te[N+le],le+=V,k[D+1]=te[N+le],le+=V,k[D+2]=te[N+le],le+=V,k[D+3]=te[N+le],D+=4}ie--}return k},f=function(A,I,O,V){let k=A[I+3],D=Math.pow(2,k-128)/255;O[V+0]=A[I+0]*D,O[V+1]=A[I+1]*D,O[V+2]=A[I+2]*D,O[V+3]=1},g=function(A,I,O,V){let k=A[I+3],D=Math.pow(2,k-128)/255;O[V+0]=Ni.toHalfFloat(Math.min(A[I+0]*D,65504)),O[V+1]=Ni.toHalfFloat(Math.min(A[I+1]*D,65504)),O[V+2]=Ni.toHalfFloat(Math.min(A[I+2]*D,65504)),O[V+3]=Ni.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let v=u(m),y=v.width,_=v.height,x=p(m.subarray(m.pos),y,_),E,S,w;switch(this.type){case vn:w=x.length/4;let A=new Float32Array(w*4);for(let O=0;O<w;O++)f(x,O*4,A,O*4);E=A,S=vn;break;case _n:w=x.length/4;let I=new Uint16Array(w*4);for(let O=0;O<w;O++)g(x,O*4,I,O*4);E=I,S=_n;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:_,data:E,header:v.string,gamma:v.gamma,exposure:v.exposure,type:S}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(a,o){switch(a.type){case vn:case _n:a.colorSpace=Wt,a.minFilter=Dt,a.magFilter=Dt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,i)}};var yl=class extends ke{constructor(e,t,n,i=128){if(t<=0||n<=0||i<=0)throw new Error("GroundedSkybox height, radius, and resolution must be positive.");let s=new Et(n,2*i,i);s.scale(1,1,-1);let a=s.getAttribute("position"),o=new b;for(let l=0;l<a.count;++l)if(o.fromBufferAttribute(a,l),o.y<0){let c=-t*3/2,h=o.y<c?-t/o.y:1-o.y*o.y/(3*c*c);o.multiplyScalar(h),o.toArray(a.array,3*l)}a.needsUpdate=!0,super(s,new Nt({map:e,depthWrite:!1}))}};function Qh(r,e,t=Zi){let n=document.createElement("canvas");n.width=n.height=r,e(n.getContext("2d"),r);let i=new rr(n);return i.colorSpace=t,i}function r1(){let r=Qh(256,(e,t)=>{let n=e.createImageData(t,t),i=52673;for(let s=0;s<n.data.length;s+=4){i=Math.imul(i,1664525)+1013904223>>>0;let a=i/4294967296,o=a<.026?-38:(a-.44)*28,l=s/4/t|0,c=Math.sin(l/t*Math.PI*7)*3;n.data[s]=146+o+c,n.data[s+1]=155+o+c,n.data[s+2]=137+o+c,n.data[s+3]=255}e.putImageData(n,0,0)},yt);return r.wrapS=Un,r.repeat.set(4,1),r.anisotropy=5,r}function s1(r,e,t,n,i){let s=new ke(new ci(2,2),new tl({color:"#261e16",opacity:e}));s.rotation.x=-Math.PI/2,s.position.y=.005,s.receiveShadow=!0,r.add(s);let a=Qh(96,(f,g)=>{let m=g/2,v=f.createRadialGradient(m,m,1,m,m,m);v.addColorStop(0,"rgba(23,17,11,.86)"),v.addColorStop(.25,"rgba(23,17,11,.67)"),v.addColorStop(.6,"rgba(29,21,12,.30)"),v.addColorStop(1,"rgba(29,21,12,0)"),f.fillStyle=v,f.fillRect(0,0,g,g)},yt);function o(f,g,m,v,y){let _=new ke(new ci(m,v),new Nt({map:a,transparent:!0,opacity:y,depthWrite:!1,toneMapped:!1}));return _.position.set(f,.008,g),_.rotation.x=-Math.PI/2,r.add(_),_}let l=o(-.078,-.058,.36,.34,t?.62:.52),c=o(-.056,t?.104:.095,t?.082:.096,.112,.76),h=o(t?-.116:-.167,t?.104:.012,.082,.112,.74),d=null,u=null,p=null;return t&&(d=o(-.128,-.03,.086,.115,.64),u=o(-.038,-.03,.086,.115,.64),p=o(n.x,n.z,.245*i,.24*i,.52)),{rump:l,nearPaw:c,liftedPaw:h,hindFarPaw:d,hindNearPaw:u,bowlShadow:p}}function a1(){let r=Qh(256,(e,t)=>{let n=e.createImageData(t,t),i=19381;for(let s=0;s<t;s++)for(let a=0;a<t;a++){i=Math.imul(i,1664525)+1013904223>>>0;let o=i/4294967296-.5,l=Math.sin(a/t*Math.PI*18+Math.sin(s/t*Math.PI*4)*1.6)*9+Math.sin(a/t*Math.PI*46)*3.5,c=(s*t+a)*4;n.data[c]=Qe.clamp(192+l+o*8,0,255),n.data[c+1]=Qe.clamp(154+l*.82+o*7,0,255),n.data[c+2]=Qe.clamp(112+l*.62+o*6,0,255),n.data[c+3]=255}e.putImageData(n,0,0)},yt);return r.wrapS=r.wrapT=Un,r.anisotropy=4,r}function $p(r,e=.2,t=!1,n=!1){let i=new b(n?-.082:-.096,.052,n?.208:.279),s=n?.68:1,a=s1(r,e,t,i,s),o=n?.036:.031,l=n?.46:.63,c=new hi([[0,.01],[.074,.01],[.09,.0105],[.096,.012],[.099,.016],[.099,.021],[.094,.039],[.087,.059],[.084,.066],[.082,.069],[.078,.069],[.075,.067],[.074,.063],[.072,.051],[.067,.037],[.059,.025],[.049,.023],[0,.023]].map(([V,k],D)=>{if(!t)return new de(V,k);let B=k>.031?.031+l*(k-.031):k;return new de(V,D>=14?Math.max(B,o):B)}),96),h=new ke(c,new wt({map:r1(),roughness:.49,clearcoat:.26,clearcoatRoughness:.28,specularIntensity:.58,envMapIntensity:.78}));h.scale.set(s,1,s),h.castShadow=!0,h.receiveShadow=!0;let d=new Ot;d.position.set(i.x,0,i.z),d.add(h);let u=new wt({color:"#bde6f5",roughness:.12,metalness:0,transmission:0,transparent:!0,opacity:0,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1}),p=new ke(new Ps(.066*s,48),u);p.rotation.x=-Math.PI/2,p.position.y=o+.009,p.visible=!1,d.add(p),r.add(d);let f=null,g=null,m=null,v=[],y=[];if(n){let V=new Ut({map:a1(),roughness:.56,metalness:0,envMapIntensity:.65}),k=new Ut({color:"#2b241e",roughness:.88});f=new Ot,f.position.set(i.x,0,i.z);let D=.074,B=.061,H=.018,Y=new hi([[B,0],[D-.0025,0],[D,.0025],[D,H-.0025],[D-.0025,H],[B+.002,H],[B,H-.002],[B,0]].map(([ce,ne])=>new de(ce,ne)),64);g=new ke(Y,V),g.castShadow=!0,g.receiveShadow=!0,f.add(g),m=new ke(new Ri(.069,.0042,12,48),V),m.rotation.x=Math.PI/2,m.castShadow=!0,m.receiveShadow=!0,f.add(m);let te=new nn(.007,.0056,1,16),ie=new nn(.0062,.0065,.004,16);for(let ce=0;ce<4;ce++){let ne=(ce+.5)*(Math.PI/2),$=new ke(te,V);$.castShadow=!0,$.receiveShadow=!0,f.add($),v.push({mesh:$,angle:ne});let N=new ke(ie,k);N.position.set(Math.cos(ne)*.072,.007,Math.sin(ne)*.072),f.add(N),y.push(N)}r.add(f)}let _=new ke(new Ps(.097,64),new Nt({color:"#30251e",transparent:!0,opacity:.23,depthWrite:!1,toneMapped:!1}));_.rotation.x=-Math.PI/2,_.position.set(i.x,.009,i.z),t||r.add(_);let x=0;function E(V=0,k=i.z){if(x=Math.max(0,V),i.z=k,d.position.set(i.x,x,k),i.y=.052+x,O.bowlFloor=o+x,a.bowlShadow&&(a.bowlShadow.position.z=k),f&&(f.position.z=k,f.visible=x>.005,f.visible)){let D=x+.013;g.position.y=D;let B=.005,H=D+.003,Y=.066,te=.072,ie=(B+H)*.5,ce=Math.max(.02,H-B),ne=te-Y,$=Math.hypot(ce,ne),N=Math.atan2(ne,ce);m.position.y=B+ce*.38;for(let{mesh:le,angle:ue}of v){let ae=(Y+te)*.5;le.position.set(Math.cos(ue)*ae,ie,Math.sin(ue)*ae),le.scale.set(1,$,1),le.rotation.set(0,-ue,N)}}}let S=-1/0,w=0,A=0,I=0,O={bowl:i,bowlMesh:h,bowlFloor:o,bowlRadius:.084*s,setElevation:E,setWater(V=0){I=Qe.clamp(V,0,1)},nudgeBowl(V=1){S=performance.now(),w=Math.max(w*.5,V)},animate(V,k=0,D=!1){let B=V===null?0:Qe.smoothstep(V,.1,.88)*(1-Qe.smoothstep(V,2.47,3.19)),{rump:H,nearPaw:Y,liftedPaw:te,hindFarPaw:ie,hindNearPaw:ce}=a;if(H.material.opacity=(t?.62:.52)*(1-.74*k),H.position.z=-.058+.035*k,t&&(Y.position.x=-.056+.022*k,Y.position.z=.104+.028*k,te.position.x=-.116-.022*k,ie&&(ie.position.z=-.03-.028*k),ce&&(ce.position.z=-.03-.028*k)),te.material.opacity=(t?.74:.48)*(1-.86*B),te.position.z=(t?.104+.028*k:.012)+.13*B,te.scale.setScalar(1+.55*B),A+=(I-A)*.12,A>.01){p.visible=!0,u.opacity=A*.68;let $=D?0:Math.sin(performance.now()*.014)*.0012;p.position.y=o+.005+A*.008+$;let N=.92+A*.08+(D?0:Math.sin(performance.now()*.011)*.015);p.scale.setScalar(N)}else p.visible=!1;let ne=(performance.now()-S)/1e3;if(!D&&ne>=0&&ne<.46){let $=Math.exp(-ne*8.5)*w,N=Math.sin(ne*28)*$;h.rotation.z=N*.038,h.rotation.x=Math.cos(ne*24)*$*.022,h.scale.set(s*(1+N*.028),1-N*.036,s*(1+N*.028))}else h.rotation.set(0,0,0),h.scale.set(s,1,s),ne>=.46&&(w=0)}};return O}function hr(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new dt,c=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<r.length;++u){let p=r[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=Qp(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][u]);let f=Qp(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Qp(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new It(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<t;f++){let g=h.getComponent(u,f);o.setComponent(u+d,f,g)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function eu(r,e){if(e===zp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Pa||e===dl){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Pa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var _l=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new Mu(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=lr.extractUrlBase(e);a=lr.resolveURL(c,this.path)}else a=lr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new or(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sf){try{a[lt.KHR_BINARY_GLTF]=new bu(e)}catch(d){i&&i(d);return}s=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Cu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case lt.KHR_MATERIALS_UNLIT:a[d]=new su;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Su(s,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[d]=new Eu;break;case lt.KHR_MESH_QUANTIZATION:a[d]=new wu;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function o1(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ru=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Wt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Li(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ol(h),c.distance=d;break;case"spot":c=new al(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},su=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let i=[];e.color=new Ee(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Wt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,yt))}return Promise.all(i)}},au=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(o,o)}return Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},cu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Wt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,yt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(o[0],o[1],o[2],Wt),Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},fu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(o[0],o[1],o[2],Wt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,yt)),Promise.all(s)}},mu=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},gu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},vu=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},yu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},_u=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xu=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,u,i.mode,i.filter),p})})}else return null}},Mu=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(let f of d){let g=new Ue,m=new b,v=new Lt,y=new b(1,1,1),_=new Wo(f.geometry,f.material,u);for(let x=0;x<u;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,g.compose(m,v,y));for(let x in l)if(x==="_COLOR_0"){let E=l[x];_.instanceColor=new Dr(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&f.geometry.setAttribute(x,l[x]);Ct.prototype.copy.call(_,f),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},sf="glTF",Ia=12,ef={JSON:1313821514,BIN:5130562},bu=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ia,s=new DataView(e,Ia),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===ef.JSON){let c=new Uint8Array(e,Ia+a,o);this.content=n.decode(c)}else if(l===ef.BIN){let c=Ia+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Su=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=Au[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Au[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Ds[u.componentType];c[d]=p.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let g=p.attributes[f],m=l[f];m!==void 0&&(g.normalized=m)}d(p)},o,c,Wt,u)})})}},Eu=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},wu=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},xl=class extends ar{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,u=d*d,p=u*d,f=e*c,g=f-c,m=-2*p+3*u,v=p-u,y=1-m,_=v-u+d;for(let x=0;x!==o;x++){let E=a[g+x+o],S=a[g+x+l]*h,w=a[f+x+o],A=a[f+x]*h;s[x]=y*E+_*S+m*w+v*A}return s}},l1=new Lt,Tu=class extends xl{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return l1.fromArray(s).normalize().toArray(s),s}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tf={9728:An,9729:Dt,9984:Vh,9985:oa,9986:us,9987:ai},nf={33071:Gn,33648:pa,10497:Un},tu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Au={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ur={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},c1={CUBICSPLINE:void 0,LINEAR:Ms,STEP:xs},nu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function h1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hh})),r.DefaultMaterial}function zr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function u1(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function d1(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p1(r){let e,t=r.extensions&&r.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+iu(t.attributes):e=r.indices+":"+iu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+iu(r.targets[n]);return e}function iu(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Ru(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function f1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var m1=new Ue,Cu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new o1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Ls(this.options.manager):this.textureLoader=new ll(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return zr(s,o,i),Di(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(lr.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=tu[i.type],o=Ds[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new It(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=tu[i.type],c=Ds[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,g,m;if(p&&p!==d){let v=Math.floor(u/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,_=t.cache.get(y);_||(g=new c(o,v*p,i.count*p/h),_=new As(g,p/h),t.cache.add(y,_)),m=new Lr(_,l,u%p/h,f)}else o===null?g=new c(i.count*l):g=new c(o,u,i.count*l),m=new It(g,l,f);if(i.sparse!==void 0){let v=tu.SCALAR,y=Ds[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,E=new y(a[1],_,i.sparse.count*v),S=new c(a[2],x,i.sparse.count*l);o!==null&&(m=new It(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,A=E.length;w<A;w++){let I=E[w];if(m.setX(I,S[w*l]),l>=2&&m.setY(I,S[w*l+1]),l>=3&&m.setZ(I,S[w*l+2]),l>=4&&m.setW(I,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=tf[u.magFilter]||Dt,h.minFilter=tf[u.minFilter]||ai,h.wrapS=nf[u.wrapS]||Un,h.wrapT=nf[u.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==An&&h.minFilter!==Dt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(d){return new Promise(function(u,p){let f=u;t.isImageBitmapLoader===!0&&(f=function(g){let m=new $t(g);m.needsUpdate=!0,u(m)}),t.load(lr.resolveURL(d,s.path),f,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Di(d,a),d.userData.mimeType=a.mimeType||f1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[lt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ma,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new xa,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ut}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){let d=i[lt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Wt),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,yt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=cr);let h=s.alphaMode||nu.OPAQUE;if(h===nu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===nu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new de(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Nt){let d=s.emissiveFactor;o.emissive=new Ee().setRGB(d[0],d[1],d[2],Wt)}return s.emissiveTexture!==void 0&&a!==Nt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,yt)),Promise.all(c).then(function(){let d=new a(o);return s.name&&(d.name=s.name),Di(d,s),t.associations.set(d,{materials:e}),s.extensions&&zr(i,d,s),d})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return rf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=p1(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=rf(new dt,c,t),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?h1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,f=h.length;p<f;p++){let g=h[p],m=a[p],v,y=c[p];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0)v=s.isSkinnedMesh===!0?new ir(g,y):new ke(g,y),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),m.mode===jn.TRIANGLE_STRIP?v.geometry=eu(v.geometry,dl):m.mode===jn.TRIANGLE_FAN&&(v.geometry=eu(v.geometry,Pa));else if(m.mode===jn.LINES)v=new qo(g,y);else if(m.mode===jn.LINE_STRIP)v=new Cs(g,y);else if(m.mode===jn.LINE_LOOP)v=new Yo(g,y);else if(m.mode===jn.POINTS)v=new Zo(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(v.geometry.morphAttributes).length>0&&d1(v,s),v.name=t.createUniqueName(s.name||"mesh_"+e),Di(v,s),m.extensions&&zr(i,v,m),t.assignFinalMaterial(v),d.push(v)}for(let p=0,f=d.length;p<f;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&zr(i,d[0],s),d[0];let u=new Ot;s.extensions&&zr(i,u,s),t.associations.set(u,{meshes:e});for(let p=0,f=d.length;p<f;p++)u.add(d[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Qe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ts(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new Ue;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Rs(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let p=i.channels[d],f=i.samplers[p.sampler],g=p.target,m=g.node,v=i.parameters!==void 0?i.parameters[f.input]:f.input,y=i.parameters!==void 0?i.parameters[f.output]:f.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",y)),c.push(f),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],p=d[1],f=d[2],g=d[3],m=d[4],v=[];for(let y=0,_=u.length;y<_;y++){let x=u[y],E=p[y],S=f[y],w=g[y],A=m[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let I=n._createAnimationTracks(x,E,S,w,A);if(I)for(let O=0;O<I.length;O++)v.push(I[O])}return new il(s,void 0,v)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,m1)});for(let p=0,f=d.length;p<f;p++)h.add(d[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Nr:c.length>1?h=new Ot:c.length===1?h=c[0]:h=new Ct,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=a),Di(h,s),s.extensions&&zr(n,h,s),s.matrix!==void 0){let d=new Ue;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ot;n.name&&(s.name=i.createUniqueName(n.name)),Di(s,n),n.extensions&&zr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);let c=h=>{let d=new Map;for(let[u,p]of i.associations)(u instanceof yn||u instanceof $t)&&d.set(u,p);return h.traverse(u=>{let p=i.associations.get(u);p!=null&&d.set(u,p)}),d};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];ur[s.path]===ur.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(ur[s.path]){case ur.weights:c=Ci;break;case ur.rotation:c=Pi;break;case ur.position:case ur.scale:c=Ii;break;default:n.itemSize===1?c=Ci:c=Ii;break}let h=i.interpolation!==void 0?c1[i.interpolation]:Ms,d=this._getArrayFromAccessor(n);for(let u=0,p=l.length;u<p;u++){let f=new c(l[u]+"."+ur[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ru(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Pi?Tu:xl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function g1(r,e,t){let n=e.attributes,i=new hn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new b(l[0],l[1],l[2]),new b(c[0],c[1],c[2])),o.normalized){let h=Ru(Ds[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new b,l=new b;for(let c=0,h=s.length;c<h;c++){let d=s[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],p=u.min,f=u.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),u.normalized){let g=Ru(Ds[u.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Rn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function rf(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=Au[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return ct.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Di(r,e),g1(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?u1(r,e.targets,t):r})}var Ce=Qe.smoothstep,v1=13e3,y1=95e3;function Pu(r,e=null,t=!1,n=null,i=!1,s=null){return r.onBeforeCompile=a=>{n&&(a.uniforms.petContact=n.contact,a.uniforms.petStroke=n.stroke),s&&(a.uniforms.uEyeClose=s),a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",i?`#include <map_fragment>
      float coatY = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
      float coatL = pow(clamp(coatY, 0.0, 1.0), 1.35);
      // Lifted deep charcoal (#1c1917 - #26211e range in sRGB) to preserve shadow detail without chocolate cast
      diffuseColor.rgb = vec3(.0135, .0128, .0124) + coatL * vec3(.0240, .0225, .0215);`:`#include <map_fragment>
      float coatY = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
      diffuseColor.rgb = mix(vec3(coatY), diffuseColor.rgb, .88);
      diffuseColor.rgb += .006 * (1. - smoothstep(.007, .040, coatY));`),t&&(a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 coatPosition;
        varying vec3 coatNormal;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        coatPosition = position;
        coatNormal = normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 coatPosition;
        varying vec3 coatNormal;
        ${n?"uniform vec4 petContact; uniform vec3 petStroke;":""}
        ${s?"uniform float uEyeClose;":""}
        float coatHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float coatFibers(vec2 uv) {
          vec2 cell = floor(uv);
          vec2 f = fract(uv);
          f = f*f*(3.0-2.0*f);
          return mix(mix(coatHash(cell), coatHash(cell+vec2(1.0,0.0)), f.x),
            mix(coatHash(cell+vec2(0.0,1.0)), coatHash(cell+1.0), f.x), f.y);
        }`),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`
        vec3 coatP = coatPosition;
        ${n?`float stroked = petContact.w*(1.0-smoothstep(.02,.074,distance(coatP,petContact.xyz)));
        coatP -= petStroke * (.007*stroked);`:""}
        float stroke = mix(coatP.x + .16*coatP.y, coatP.z - .41*coatP.y + .16*coatP.x,
          smoothstep(.30, .84, abs(normalize(coatNormal).x)));
        vec2 grainUV = vec2(stroke*440.0, coatP.y*54.0);
        float grain = coatFibers(grainUV) - .5;
        float fine2 = coatFibers(grainUV*vec2(1.9,.85)+11.3) - .5;
        float broad = coatFibers(grainUV*vec2(.32,.62)+7.9) - .5;
        float faceVelvet = (coatFibers(coatP.xy * 680.0 + coatP.z * 420.0) - .5) * .65 +
          (coatFibers(coatP.zy * 920.0 - coatP.x * 540.0 + 5.3) - .5) * .35;
        float awayFromFace = 1.0 - smoothstep(.125,.185,coatP.z)*smoothstep(.280,.365,coatP.y);
        float screenFilter = 1.0 - smoothstep(.38,1.65,fwidth(grainUV.x));
        float bodyGrain = (.085*grain + .045*fine2)*screenFilter + .048*broad;
        diffuseColor.rgb *= 1.0 + mix(${i?".048*faceVelvet":"0.0"}, bodyGrain, awayFromFace);
        ${n?"diffuseColor.rgb *= 1.0 + .075*stroked*awayFromFace;":""}
        ${i?`
        float dEyeL = distance(coatP, vec3(-.1072, .3758, .1636));
        float dEyeR = distance(coatP, vec3(-.0528, .3758, .1636));
        float dEye = min(dEyeL, dEyeR);
        // Calm dark chestnut-brown iris + crisp dark pupil + razor-tight moist eyelid waterline
        float darkTex = 1.0 - smoothstep(.10, .24, coatY);
        float eyeMask = (1.0 - smoothstep(.0050, .0085, dEye)) * darkTex;
        float pupilMask = (1.0 - smoothstep(.0020, .0044, dEye)) * darkTex;
        float lidLine = smoothstep(.0072, .0086, dEye) * (1.0 - smoothstep(.0090, .0106, dEye));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.014, .0065, .0025), eyeMask * .62);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.004, .003, .003), pupilMask * .90);
        diffuseColor.rgb += vec3(.0050, .0046, .0044) * lidLine;`:""}
        ${s?`
        // Flush zero-geometry shader eyelid closing (matches face lighting/velvet fur with zero eggshell bulge!)
        if (uEyeClose > 0.01) {
          vec3 eL = vec3(-.1072, .3758, .1636);
          vec3 eR = vec3(-.0528, .3758, .1636);
          float dEL = distance(coatP, eL);
          float dER = distance(coatP, eR);
          vec3 nearE = dEL < dER ? eL : eR;
          vec3 relE = coatP - nearE;
          float sockR = length(vec3(relE.x / .0138, relE.y / .0112, relE.z / .0142));
          float inSock = 1.0 - smoothstep(.66, 1.04, sockR);
          // Sweep upper lid smoothly down with a gentle smiling/sleeping crescent curve
          float lidY = mix(.0094, -.0066, uEyeClose) + (relE.x * relE.x) * 20.0;
          float underLid = smoothstep(lidY - .0016, lidY + .0016, relE.y);
          float lidM = inSock * underLid * smoothstep(.01, .16, uEyeClose);
          float lashArc = inSock * (1.0 - smoothstep(.0005, .0022, abs(relE.y - lidY))) * smoothstep(.18, .52, uEyeClose);
          vec3 furLid = ${i?"vec3(.019, .0185, .018)":"vec3(.52, .365, .215)"} * (1.0 + .055 * faceVelvet);
          vec3 lashCol = ${i?"vec3(.004, .004, .005)":"vec3(.048, .026, .013)"};
          diffuseColor.rgb = mix(diffuseColor.rgb, furLid, lidM * .98);
          diffuseColor.rgb = mix(diffuseColor.rgb, lashCol, lashArc * .86);
        }`:""}
        #include <roughnessmap_fragment>`),i&&(a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float dEyeR2 = min(distance(coatPosition, vec3(-.1072, .3758, .1636)), distance(coatPosition, vec3(-.0528, .3758, .1636)));
          float wetEye = (1.0 - smoothstep(.0050, .0085, dEyeR2)) * (1.0 - smoothstep(.10, .24, coatY))${s?" * (1.0 - smoothstep(.10, .65, uEyeClose))":""};
          float wetLid = smoothstep(.0072, .0086, dEyeR2) * (1.0 - smoothstep(.0090, .0106, dEyeR2));
          // Keep wet nose strictly above the upper lip seam (y > 0.330) with glossy pebbled moisture
          float wetNose = (1.0 - smoothstep(.011, .020, distance(coatPosition, vec3(-.080, .340, .207)))) *
            smoothstep(.330, .336, coatPosition.y);
          float nosePebble = coatFibers(coatPosition.xy * 580.0 + coatPosition.z * 420.0) - .5;
          float noseAA = 1.0 - smoothstep(.35, 1.4, fwidth(coatPosition.x * 580.0));
          float furTexMask = 1.0 - clamp(max(max(wetEye, wetNose), wetLid), 0.0, 1.0);
          float microRough = mix(faceVelvet * .06, (.07 * grain * screenFilter + .04 * broad), awayFromFace);
          roughnessFactor = clamp(roughnessFactor + furTexMask * microRough, .48, .95);
          roughnessFactor = mix(roughnessFactor, .18 + .06 * nosePebble, wetNose * .92);
          roughnessFactor = mix(roughnessFactor, .24, wetLid * .65);
          roughnessFactor = mix(roughnessFactor, .04, wetEye);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          {
            // Fine isotropic velvet bump on face/muzzle + gentle pebble bump on moist nose + fiber bump on body
            vec3 dPosX = dFdx(vViewPosition);
            vec3 dPosY = dFdy(vViewPosition);
            vec3 r1 = cross(dPosY, normal);
            vec3 r2 = cross(normal, dPosX);
            float det = dot(dPosX, r1);
            if (abs(det) > 1e-8) {
              float hFur = mix(faceVelvet * .55, (grain * .65 + fine2 * .35) * screenFilter, awayFromFace);
              float bumpAmt = mix(.0013, .0021, awayFromFace);
              vec3 surfGrad = sign(det) * (dFdx(hFur) * r1 + dFdy(hFur) * r2);
              vec3 noseGrad = sign(det) * (dFdx(nosePebble) * r1 + dFdy(nosePebble) * r2);
              normal = normalize(abs(det) * normal - furTexMask * bumpAmt * surfGrad - wetNose * noseAA * .0009 * noseGrad);
            }
          }`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
          material.clearcoat = clamp(max(wetEye, wetNose * .88), 0.0, 1.0);
          material.clearcoatRoughness = max(mix(.12, .035, wetEye), .0525);`).replace("#include <dithering_fragment>",`
          {
            // Cool-neutral daylight window rim glow on grazing fur edges, muted at the mouth seam
            float mouthMute = 1.0 - smoothstep(.168, .185, coatPosition.z) *
              smoothstep(.308, .318, coatPosition.y) * (1.0 - smoothstep(.328, .336, coatPosition.y));
            float rimF = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 3.0);
            gl_FragColor.rgb += vec3(.095, .100, .112) * rimF * mouthMute;
          }
          #include <dithering_fragment>`))),e&&(a.uniforms.coatMotion=e,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 strandBend;
        uniform vec2 coatMotion;
        ${n?"attribute float strandFreedom; uniform vec4 petContact; uniform vec3 petStroke;":""}`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float sway = sin(coatMotion.x * 8.0 + position.y * 21.0 + position.z * 9.0);
        transformed += strandBend * (sway * coatMotion.y);
        ${n?`float touchFalloff = petContact.w*(1.0-smoothstep(.018,.071,distance(position,petContact.xyz)));
        vec3 strokeAlongCoat = petStroke-normal*dot(normal,petStroke);
        transformed += (strokeAlongCoat*.010-normal*.0028) * strandFreedom * touchFalloff;`:""}`),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`normal *= faceDirection;
#include <normal_fragment_maps>`),i&&(a.fragmentShader=a.fragmentShader.replace("#include <dithering_fragment>",`
          {
            float rimS = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 2.8);
            gl_FragColor.rgb += vec3(.105, .112, .125) * rimS;
          }
          #include <dithering_fragment>`)))},r.customProgramCacheKey=()=>{let a=e?"retriever-groomed-strands":t?"retriever-fiber-pattern":"puppy-coat-color";return(i?"black-":"")+(n?a+"-pet":a)},r}var _1=115e3,x1=[[-.1097,.323,.1752],[-.0623,.323,.1752]];function af(r,e=null){return r.onBeforeCompile=t=>{e&&(t.uniforms.uEyeClose=e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 shibaPos;
        varying vec3 shibaNorm;
        ${e?"uniform float uEyeClose;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        shibaPos = position;
        shibaNorm = normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 shibaPos;
        varying vec3 shibaNorm;
        ${e?"uniform float uEyeClose;":""}
        float shibaHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float shibaNoise(vec2 uv) {
          vec2 cell = floor(uv), f = fract(uv);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(shibaHash(cell), shibaHash(cell + vec2(1.0, 0.0)), f.x),
            mix(shibaHash(cell + vec2(0.0, 1.0)), shibaHash(cell + 1.0), f.x),
            f.y
          );
        }`).replace("#include <map_fragment>",`#include <map_fragment>
        float coatY = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
        float dEyeL = distance(shibaPos, vec3(-.1097, .3230, .1752));
        float dEyeR = distance(shibaPos, vec3(-.0623, .3230, .1752));
        float openEye = ${e?"(1.0 - smoothstep(.08, .55, uEyeClose))":"1.0"};
        float eyeMaskRaw = 1.0 - smoothstep(.0072, .0112, min(dEyeL, dEyeR));
        float eyeZone = eyeMaskRaw * (1.0 - smoothstep(.12, .28, coatY)) * openEye;
        vec3 nRel = (shibaPos - vec3(-.086, .300, .201)) / vec3(.018, .011, .016);
        float noseZone = (1.0 - smoothstep(.78, 1.08, length(nRel))) * (1.0 - smoothstep(.08, .20, coatY));
        float mouthZone = smoothstep(.170, .182, shibaPos.z) * smoothstep(.266, .274, shibaPos.y) *
          (1.0 - smoothstep(.290, .296, shibaPos.y)) * (1.0 - smoothstep(.026, .036, abs(shibaPos.x + .086)));
        float wetMask = clamp(max(max(eyeZone, noseZone), mouthZone), 0.0, 1.0);
        // Deep, calm, warm dark-espresso Shiba eyes (eliminates milky/rolling-up white glare on lower eyeball)
        float pupilCore = (1.0 - smoothstep(.0035, .0076, min(dEyeL, dEyeR))) * (1.0 - smoothstep(.18, .38, coatY)) * openEye;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.052, .026, .014), eyeZone * .65);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.014, .009, .007), pupilCore * .82);
        // Soften jagged bright teeth/gum noise inside the resting closed mouth seam into a clean gentle lip line
        float teethGap = smoothstep(.178, .192, shibaPos.z) * smoothstep(.271, .276, shibaPos.y) *
          (1.0 - smoothstep(.284, .289, shibaPos.y)) * (1.0 - smoothstep(.016, .024, abs(shibaPos.x + .086)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.032, .020, .018), teethGap * smoothstep(.045, .14, coatY) * .88);
        // Directional fur fiber micro-detail with bilateral spinal flow on the back
        vec3 fn = normalize(shibaNorm);
        float spineSide = sign(shibaPos.x + .086);
        float backMask = (1.0 - smoothstep(.04, .11, shibaPos.z)) * smoothstep(.08, .15, shibaPos.y);
        float sideFlow = mix(shibaPos.x + .12 * shibaPos.y, shibaPos.z - .35 * shibaPos.y + .15 * shibaPos.x,
          smoothstep(.30, .82, abs(fn.x)));
        float spineFlow = abs(shibaPos.x + .086) * 1.15 - .28 * shibaPos.y - .18 * shibaPos.z;
        float flowU = mix(sideFlow, spineFlow, backMask * .75);
        vec2 furUV = vec2(flowU * 480.0, shibaPos.y * 62.0 + spineSide * .35);
        float fine = shibaNoise(furUV) - .5;
        float fine2 = shibaNoise(furUV * vec2(1.9, .85) + 11.3) - .5;
        float clump = shibaNoise(furUV * vec2(.30, .58) + 4.7) - .5;
        float aa = 1.0 - smoothstep(.35, 1.65, fwidth(furUV.x));
        float furRegion = 1.0 - wetMask;
        diffuseColor.rgb *= 1.0 + furRegion * ((.095 * fine + .055 * fine2) * aa + (.058 + .035 * backMask) * clump);
        // Gentle crevice AO under chin and chest fold
        float chinAO = smoothstep(.11, .165, shibaPos.z) * (1.0 - smoothstep(.245, .280, shibaPos.y)) *
          smoothstep(.215, .255, shibaPos.y) * (1.0 - smoothstep(.025, .065, abs(shibaPos.x + .086)));
        diffuseColor.rgb *= 1.0 - .14 * chinAO;
        ${e?`
        // Flush zero-geometry shader eyelid closing on Shiba Inu (zero eggshell bulge!)
        if (uEyeClose > 0.01) {
          vec3 sEL = vec3(-.1097, .3230, .1752);
          vec3 sER = vec3(-.0623, .3230, .1752);
          vec3 nearSE = dEyeL < dEyeR ? sEL : sER;
          vec3 relSE = shibaPos - nearSE;
          float sSockR = length(vec3(relSE.x / .0128, relSE.y / .0108, relSE.z / .0130));
          float inSSock = 1.0 - smoothstep(.66, 1.04, sSockR);
          float sLidY = mix(.0088, -.0066, uEyeClose) + (relSE.x * relSE.x) * 24.0;
          float sUnder = smoothstep(sLidY - .0016, sLidY + .0016, relSE.y);
          float sLidM = inSSock * sUnder * smoothstep(.01, .16, uEyeClose);
          float sLash = inSSock * (1.0 - smoothstep(.0006, .0022, abs(relSE.y - sLidY))) * smoothstep(.18, .52, uEyeClose);
          vec3 sFurLid = vec3(.58, .32, .145) * (1.0 + .06 * fine * aa);
          diffuseColor.rgb = mix(diffuseColor.rgb, sFurLid, sLidM * .98);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.048, .024, .012), sLash * .90);
        }`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float pebble = shibaNoise(shibaPos.xy * 520.0 + shibaPos.z * 360.0) * .68 +
          shibaNoise(shibaPos.xy * 920.0 - shibaPos.z * 640.0) * .32;
        float pebbleAA = 1.0 - smoothstep(.35, 1.4, fwidth(shibaPos.x * 520.0));
        float furRough = clamp(.88 + .06 * fine * aa, .80, .96);
        roughnessFactor = mix(furRough, .48, mouthZone);
        roughnessFactor = mix(roughnessFactor, .34 + .08 * pebble, noseZone);
        roughnessFactor = mix(roughnessFactor, .16, eyeZone);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if (noseZone > .02) {
          vec3 dPosX = dFdx(vViewPosition);
          vec3 dPosY = dFdy(vViewPosition);
          vec3 r1 = cross(dPosY, normal);
          vec3 r2 = cross(normal, dPosX);
          float det = dot(dPosX, r1);
          if (abs(det) > 1e-8) {
            vec3 surfGrad = sign(det) * (dFdx(pebble) * r1 + dFdy(pebble) * r2);
            normal = normalize(abs(det) * normal - noseZone * pebbleAA * .0007 * surfGrad);
          }
        }`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        material.clearcoat = max(max(eyeZone * .38, noseZone * .38), mouthZone * .08);
        material.clearcoatRoughness = max(mix(.32, .12, eyeZone), .08);`)},r.customProgramCacheKey=()=>"shiba-pbr-multizone",r}function of(r,e,t,n=!1,i=null,s=!1,a=!1){let o=r.geometry,{position:l,normal:c,uv:h,skinIndex:d,skinWeight:u}=o.attributes,p=new Ee,f=new Ee,g=new Ee,m=o.index.array.subarray(0,t),v=new Float32Array(m.length/3),y=new b,_=new b,x=new b,E=0;for(let se=0;se<m.length;se+=3)y.fromBufferAttribute(l,m[se]),_.fromBufferAttribute(l,m[se+1]).sub(y),x.fromBufferAttribute(l,m[se+2]).sub(y),E+=_.cross(x).length()*.5,v[se/3]=E;let S=50325;function w(){return S=Math.imul(S,1664525)+1013904223>>>0,S/4294967296}function A(){let se=w()*E,ge=0,_e=v.length-1;for(;ge<_e;){let ve=ge+_e>>>1;v[ve]<se?ge=ve+1:_e=ve}return ge*3}let I=[],O=[],V=[],k=[],D=[],B=[],H=[],Y=[],te=[],ie=new Float32Array(3),ce=new Float32Array(r.skeleton.bones.length),ne=[...ce.keys()],$=new b,N=new b,le=new b,ue=new b,ae=new b,P=new b,R=new b,G=new b,U=new b,F=0,W=0,M=0;function L(se,ge,_e=0,ve=null){I.push(se.x,se.y,se.z),O.push(N.x,N.y,N.z),V.push(F,W),ve?k.push(ve.r*ge,ve.g*ge,ve.b*ge):k.push(ge,ge*.966,ge*.94),n&&D.push(U.x*_e,U.y*_e,U.z*_e),i&&B.push(_e);for(let pe=0;pe<4;pe++){let Se=ne[pe];H.push(Se),Y.push(ce[Se]/M)}}let Z=s?_1:n?y1:v1;for(let se=0;se<Z;se++){let ge=A(),_e=Math.sqrt(w());ie[0]=1-_e,ie[1]=_e*w(),ie[2]=1-ie[0]-ie[1],$.set(0,0,0),N.set(0,0,0),ce.fill(0),F=0,W=0;for(let j=0;j<3;j++){let Be=m[ge+j],st=ie[j];$.addScaledVector(le.fromBufferAttribute(l,Be),st),N.addScaledVector(le.fromBufferAttribute(c,Be),st),h&&(F+=h.getX(Be)*st,W+=h.getY(Be)*st);for(let ze=0;ze<4;ze++){let Xt=d.getComponent(Be,ze);ce[Xt]+=u.getComponent(Be,ze)*st}}let ve=$.x,pe=$.y,Se=$.z;if(pe<.009)continue;if(s){if(Se>.166&&pe>.264&&pe<.296&&Math.abs(ve+.086)<.036||((ve+.086)/.019)**2+((pe-.301)/.013)**2+((Se-.203)/.018)**2<1||x1.some(([fe,ye,be])=>(ve-fe)**2+(pe-ye)**2+(Se-be)**2<18e-5)||(N.normalize(),N.lengthSq()<.5))continue;ne.sort((fe,ye)=>ce[ye]-ce[fe]),M=ce[ne[0]]+ce[ne[1]]+ce[ne[2]]+ce[ne[3]];let j=ve+.086,Be=Math.abs(j),st=Ce(pe,.012,.024)*(1-Ce(pe,.042,.062))*Ce(Se,.055,.085),ze=(1-Ce(pe,.055,.115))*Ce(Se,.035,.085)*(1-.75*st),Xt=Ce(Se,.155,.19)*Ce(pe,.275,.31)*(1-Ce(Be,.022,.042)),At=Ce(pe,.32,.348)*Ce(Se,.13,.172),ft=Ce(pe,.338,.36),it=Math.max(ze,Xt,At*.75,ft*.85);if(it>.65&&w()<it*.42)continue;let et=Ce(pe,.265,.315)*(1-Ce(pe,.325,.352))*Ce(Se,.105,.155)*(1-Ce(Se,.165,.185))*Ce(Be,.028,.052),ut=Ce(pe,.105,.175)*(1-Ce(pe,.255,.295))*Ce(Se,.025,.095),Kt=1-Ce(Se,-.11,-.065),Pn=(1-Ce(Se,.035,.095))*Ce(pe,.115,.185)*(1-Kt),Ye=(1-Ce(Se,-.075,-.015))*(1-Ce(pe,.105,.165))*(1-Kt),jt=ve*270+Math.sin(pe*155+Se*95)*2.1,pn=Se*235-pe*190+ve*80,Fn=.5+.5*Math.sin(jt)*Math.sin(pn),rn=Math.cos(jt)*.35,sn=w()*(.58+.58*Fn),Ht=(.0058+.0072*sn**1.25)*(1-.64*it),zn=.0055*et+.0072*ut+.0085*Kt+.006*Ye+.0045*st,Tt=Ht+zn*(.55+.65*sn),C=(2e-4+w()*18e-5)*(1-.32*it+.3*Kt),T=Ce(pe,.265,.315)*Ce(Se,.1,.165),z=Pn*Math.sign(j||1)*(1.35+.9*Ce(Be,.005,.045));ue.set(j*(1.5+1.8*et)+z+rn*(.35+.65*Pn)+(w()-.5)*.34,-1-.55*st+.55*T+.95*Kt*(N.y>0?.7:-.3),-.55-.85*T-.55*Pn+.55*ut+.45*st-.65*Kt+(w()-.5)*.28),ue.addScaledVector(N,-ue.dot(N)),ue.lengthSq()<1e-5&&ue.set(0,-1,0),ue.normalize(),ae.crossVectors(N,ue).normalize();let q=.26+.24*et+.22*ut+.42*Kt+.18*Ye-.12*it;$.addScaledVector(N,-35e-5),P.copy($).addScaledVector(N,Tt*q).addScaledVector(ue,Tt*.46),R.copy($).addScaledVector(N,Tt*(q*1.25)).addScaledVector(ue,Tt*.96);let X=Ce(N.y,.35,.85)*(1-Ce(Se,.08,.15))*Ce(pe,.12,.24)*(w()<.26?.22:0),J=.92+.18*Fn+(w()-.5)*.08;p.setRGB(.7*J,.66*J,.62*J),g.setRGB((1.06-X)*J,(1.04-X*1.15)*J,(1.01-X*1.25)*J),f.copy(p).lerp(g,.58);let re=I.length/3;L(G.copy($).addScaledVector(ae,-C),1,0,p),L(G.copy($).addScaledVector(ae,C),1,0,p),L(G.copy(P).addScaledVector(ae,-C*.62),1,0,f),L(G.copy(P).addScaledVector(ae,C*.62),1,0,f),L(R,1,0,g),te.push(re,re+1,re+2,re+2,re+1,re+3,re+2,re+3,re+4);continue}if(n){let j=ve+.08,Be=Math.abs(j);if(Se>.166&&pe>.295&&pe<.342&&Be<.036||(j/.022)**2+((pe-.334)/.018)**2+((Se-.206)/.022)**2<1||(ve+.1072)**2+(pe-.3758)**2+(Se-.1636)**2<33e-5||(ve+.0528)**2+(pe-.3758)**2+(Se-.1636)**2<33e-5||(N.normalize(),N.lengthSq()<.5))continue;ne.sort((ye,be)=>ce[be]-ce[ye]),M=ce[ne[0]]+ce[ne[1]]+ce[ne[2]]+ce[ne[3]];let st=(1-Ce(pe,.055,.13))*Ce(Se,.035,.105),ze=Ce(pe,.045,.09)*(1-Ce(pe,.145,.195))*Ce(Se,.005,.055)*(1-Ce(Se,.062,.092))*Ce(Be,.022,.055),Xt=Ce(Se,.15,.192)*Ce(pe,.305,.36)*(1-Ce(Be,.025,.05)),At=Ce(pe,.348,.395)*Ce(Se,.105,.168),ft=Math.max(st*(1-.75*ze),Xt,At*.78);if(ft>.62&&w()<ft*.48)continue;let it=Ce(pe,.115,.185)*(1-Ce(pe,.255,.31))*Ce(Se,.055,.125),et=Ce(pe,.275,.318)*(1-Ce(pe,.358,.392))*(1-Ce(Se,.135,.172))*Ce(Be,.026,.056),ut=Ce(ve,-.015,.065)*(1-Ce(Se,-.13,-.068))*(1-Ce(pe,.045,.09)),Kt=(1-Ce(Se,.025,.095))*Ce(pe,.12,.21)*(1-ut),Pn=(1-Ce(Se,-.095,-.015))*(1-Ce(pe,.11,.185))*(1-ut),Ye=ve*210+Math.sin(pe*120+Se*85)*2.4,jt=Se*185-pe*150+ve*65,pn=.5+.5*Math.sin(Ye)*Math.sin(jt),Fn=Math.cos(Ye)*.42,rn=w()*(.56+.6*pn),sn=(1-Ce(Se,-.075,.025))*(1-Ce(pe,.085,.175))*Ce(Be,.052,.082)*(1-ut),Ht=(.0065+.0085*rn**1.2)*(1-.68*ft)*(1-.42*sn),zn=.0095*it+.0085*et+.0135*ut+.0025*Pn*(1-sn)+.0065*ze+.004*Kt,Tt=Ht+zn*(.55+.65*rn),C=(21e-5+w()*2e-4)*(1-.36*ft+.28*ut+.15*it),T=At*(1-et),z=Kt*Math.sign(j||1)*(1.15+.8*Ce(Be,.006,.05));ue.set(j*(.95+1.5*T)+z+Fn*(.38+.55*Kt+.45*et)+1.35*ut+(w()-.5)*.28,-1.05+.72*ut+.42*T-.35*et-.25*it,-.52-.68*T+.72*it-.58*ut-.42*ze+(w()-.5)*.24),ue.addScaledVector(N,-ue.dot(N)),ue.lengthSq()<1e-5&&ue.set(0,-1,0),ue.normalize(),ae.crossVectors(N,ue).normalize();let q=Ce(N.y,.25,.75)*(1-ut),X=Math.max(.02,(.2+.16*it+.13*et+.24*ut-.1*Pn-.12*ft-.13*q)*(1-.82*sn)),J=Math.sin(pe*95+ve*70+Se*55)*Tt*(.12+.14*et+.12*it+.16*ut);$.addScaledVector(N,-3e-4-45e-5*sn),P.copy($).addScaledVector(N,Tt*X).addScaledVector(ue,Tt*.47).addScaledVector(ae,J),R.copy($).addScaledVector(N,Tt*(X*1.18)).addScaledVector(ue,Tt*.96).addScaledVector(ae,-J*.45),U.copy(N).multiplyScalar(.82).addScaledVector(ae,.26).multiplyScalar(Tt*(.035+.18*it+.15*et+.26*ut+.1*ze));let re=.96+.09*pn+(w()-.5)*.04;a?(p.setRGB(.76*re,.77*re,.8*re),g.setRGB(1.02*re,1.03*re,1.06*re)):(p.setRGB(.88*re,.85*re,.8*re),g.setRGB(1.04*re,1.02*re,.99*re)),f.copy(p).lerp(g,.58);let fe=I.length/3;L(G.copy($).addScaledVector(ae,-C),1,0,p),L(G.copy($).addScaledVector(ae,C),1,0,p),L(G.copy(P).addScaledVector(ae,-C*.6),1,.38,f),L(G.copy(P).addScaledVector(ae,C*.6),1,.38,f),L(R,1,1,g),te.push(fe,fe+1,fe+2,fe+2,fe+1,fe+3,fe+2,fe+3,fe+4);continue}let We=1-Ce(Math.abs(ve+.091),.038,.08),me=Ce(Se,.156,.206)*We,Ke=Ce(Se,.142,.195)*Ce(pe,.295,.325),Je=Math.max(me,Ke);if(Je>.4&&w()<Je*.92||(N.normalize(),N.lengthSq()<.5))continue;ne.sort((j,Be)=>ce[Be]-ce[j]),M=ce[ne[0]]+ce[ne[1]]+ce[ne[2]]+ce[ne[3]];let ht=1-Ce(pe,.065,.17),Ae=Ce(pe,.3,.37),tt=(.0027+.0091*w()**1.5)*(1-.68*Math.max(ht*.75,Je,Ae*.56)),zt=(145e-6+w()*205e-6)*(1-ht*.36),kt=.76+w()*.3;ue.set((ve+.069)*1.9+(w()-.5)*.4,-1,-.5+w()*.33),ue.addScaledVector(N,-ue.dot(N)).normalize(),ae.crossVectors(N,ue).normalize(),$.addScaledVector(N,-38e-5),P.copy($).addScaledVector(N,tt*.47).addScaledVector(ue,tt*.38),R.copy($).addScaledVector(N,tt*.58).addScaledVector(ue,tt*.82);let Oe=I.length/3;L(G.copy($).addScaledVector(ae,-zt),kt*.68),L(G.copy($).addScaledVector(ae,zt),kt*.68);let Xe=zt*.68;L(G.copy(P).addScaledVector(ae,-Xe),kt,.34),L(G.copy(P).addScaledVector(ae,Xe),kt,.34),L(R,kt*.87,1),te.push(Oe,Oe+1,Oe+2,Oe+2,Oe+1,Oe+3,Oe+2,Oe+3,Oe+4)}let oe=new dt;oe.setAttribute("position",new Re(I,3)),oe.setAttribute("normal",new Re(O,3)),oe.setAttribute("uv",new Re(V,2)),oe.setAttribute("color",new Re(k,3)),oe.setAttribute("skinIndex",new tr(H,4)),oe.setAttribute("skinWeight",new Re(Y,4)),n&&oe.setAttribute("strandBend",new Re(D,3)),i&&oe.setAttribute("strandFreedom",new Re(B,1)),oe.setIndex(te);let K=n?{value:new de}:null,he=s?new wt({map:e,vertexColors:!0,side:cr,roughness:.8,specularIntensity:.26,sheen:.55,sheenColor:new Ee("#f7d8b5"),sheenRoughness:.55,envMapIntensity:.46}):Pu(new wt({map:e,vertexColors:!0,side:cr,roughness:a?.78:n?.82:1,envMapIntensity:a?.52:n?.58:.4,specularIntensity:a?.16:n?.2:.11,sheen:a?.56:n?.55:0,sheenColor:new Ee(a?"#5a606a":"#ffebd0"),sheenRoughness:a?.66:.62}),K,!1,i,a);s&&(he.onBeforeCompile=se=>{se.fragmentShader=se.fragmentShader.replace("#include <normal_fragment_maps>",`normal *= faceDirection;
#include <normal_fragment_maps>`)},he.customProgramCacheKey=()=>"shiba-guard-hair");let ee=new ir(oe,he);return ee.name="Coat strands",ee.frustumCulled=!1,ee.bind(r.skeleton,r.bindMatrix),r.add(ee),K}var{smoothstep:Ly,lerp:Ny}=Qe;var Uy=new Ee("#bf5f22"),Dy=new Ee("#d98a3c"),Oy=new Ee("#f4dfbc"),By=new Ee("#8c4a26");function Os(r,e,t,n,i,s,a=0){let o=Math.cos(a),l=Math.sin(a),c=Math.min(n,i,s);return(h,d,u)=>{let p=d-e,f=u-t,g=(h-r)/n,m=(o*p+l*f)/i,v=(o*f-l*p)/s;return(Math.sqrt(g*g+m*m+v*v)-1)*c}}function La(r,e,t){let n=Math.max(t-Math.abs(r-e),0)/t;return Math.min(r,e)-n*n*t*.25}var M1=Os(0,30.32,10.44,7,5.3,5.95,-.18),b1=Os(3.7,27.9,12.3,4.7,3.9,4.7,.1),S1=Os(0,26.34,15.62,3.32,1.58,4.34,-.12),E1=Os(.84,27.58,17.62,2.4,1.97,3.46,-.19),w1=Os(0,29.35,15.92,2.06,2.58,3.79,-.32),T1=Os(4.9,26.6,10,2.8,2.5,4.3,.64);function A1(r,e,t){let n=Math.abs(r),i=La(M1(r,e,t),b1(n,e,t),1.35),s=La(i,T1(n,e,t),.92),a=La(E1(n,e,t),w1(r,e,t),1.18);return La(La(s,a,.87),S1(r,e,t),.86)}var lf=.44,Fy=Math.cos(lf),zy=Math.sin(lf),R1=3.2,C1=30.92,P1=13.5;for(let r=13.5;r<18;r+=.024)A1(R1,C1,r)<0&&(P1=r);var kr=Qe.smoothstep;function Iu(r,e){return .278+.004*kr(e,.187,.211)+.001*(1-kr(e,.15,.181))+.001*kr(Math.abs(r+.083),.022,.054)-.005*(1-kr(r,-.103,-.087))*(1-kr(e,.195,.213))}function Lu(r,e){return kr(e,.143,.178)*(1-kr(Math.abs(r+.081),.04,.069))}function cf(r,e=Iu,t=Lu){let{position:n,normal:i,uv:s}=r.attributes,a=Array.from(n.array),o=Array.from(i.array),l=[],c=new Float32Array(n.count),h=new Array(n.count).fill(0);for(let y=0;y<n.count;y++)l.push(s.getX(y),s.getY(y)),c[y]=n.getY(y)-e(n.getX(y),n.getZ(y));let d=new Map;function u(y,_){let x=Math.min(y,_)*n.count+Math.max(y,_),E=d.get(x);if(!E){let S=c[y]/(c[y]-c[_]),w=new b().fromBufferAttribute(n,y).lerp(new b().fromBufferAttribute(n,_),S),A=new b().fromBufferAttribute(i,y).lerp(new b().fromBufferAttribute(i,_),S).normalize();E={point:w,surfaceNormal:A,u:Qe.lerp(s.getX(y),s.getX(_),S),v:Qe.lerp(s.getY(y),s.getY(_),S),active:t(w.x,w.z)>.002},d.set(x,E)}return E}function p(y,_){let x=_+1;if(y.vertices??=[],y.vertices[x]!==void 0)return y.vertices[x];let E=y.point.clone();_===0&&E.addScaledVector(y.surfaceNormal,-.008);let S=a.length/3;return a.push(E.x,E.y,E.z),o.push(y.surfaceNormal.x,y.surfaceNormal.y,y.surfaceNormal.z),l.push(y.u,y.v),h.push(_===0?2:_),y.vertices[x]=S,S}let f=[],g=[],m=r.index.array;function v(y,_,x){let E=[];for(let S=0;S<3;S++){let w=y[S];c[w]>=0==(_===1)&&E.push(w),x[S]&&E.push(p(x[S],_))}for(let S=2;S<E.length;S++)f.push(E[0],E[S-1],E[S])}for(let y=0;y<m.length;y+=3){let _=m[y],x=m[y+1],E=m[y+2],S=c[_]>=0;if(S===c[x]>=0&&S===c[E]>=0){f.push(_,x,E);continue}let w=[_,x,E],A=w.map((te,ie)=>{let ce=w[(ie+1)%3];return c[te]>=0==c[ce]>=0?null:u(te,ce)});if(!A.some(te=>te?.active)){f.push(_,x,E);continue}v(w,1,A),v(w,-1,A);let[I,O]=A.filter(Boolean),V=p(I,1),k=p(O,1),D=p(I,0),B=p(O,0),H=p(I,-1),Y=p(O,-1);g.push(V,k,B,V,B,D,D,B,Y,D,Y,H)}return r.setAttribute("position",new Re(a,3)),r.setAttribute("normal",new Re(o,3)),r.setAttribute("uv",new Re(l,2)),r.setIndex(f.concat(g)),r.clearGroups(),r.addGroup(0,f.length,0),r.addGroup(f.length,g.length,1),{lipSides:h,exteriorCount:f.length}}var Na=1.65,ui={contact:1.24,grip:1.45,lift:1.58,tuck:1.74,hide:1.95,duration:4200,chews:[{open:2,peak:2.12,close:2.18,end:2.31,weight:1},{open:2.4,peak:2.49,close:2.55,end:2.72,weight:.75},{open:2.85,peak:2.98,close:3.07,end:3.23,weight:.56}]},Mt=Qe.smoothstep;function Nu(r,e,t,{liftY:n=.012,forwardZ:i=.034,pawStepZ:s=.044,pawStepX:a=0}={}){let o=r.position.clone(),l=e.position.clone(),c=t.position.clone(),h=o.clone().add(l).add(c),d=new b,u=l.length(),p=c.length(),f=(u+p)*.992,g=l.clone().normalize(),m=c.clone().normalize(),v=h.clone().sub(o).normalize(),y=l.clone().addScaledVector(v,-l.dot(v)).normalize(),_=new b,x=new b,E=new b,S=new b,w=new Lt;return A=>{r.position.copy(o),r.position.x+=A*a*.35,r.position.y+=A*n,r.position.z+=A*i,d.copy(h),d.x+=A*a,d.z+=A*s;let I=_.subVectors(d,r.position).length(),O=Math.min(I,f);_.normalize(),x.copy(y).addScaledVector(_,-y.dot(_)).normalize();let V=(u**2-p**2+O**2)/(2*O),k=Math.sqrt(Math.max(0,u**2-V**2));E.copy(_).multiplyScalar(V).addScaledVector(x,k),r.quaternion.setFromUnitVectors(g,S.copy(E).normalize()),w.copy(r.quaternion).invert(),S.subVectors(d,r.position).sub(E).normalize().applyQuaternion(w),e.quaternion.setFromUnitVectors(m,S),t.quaternion.multiplyQuaternions(r.quaternion,e.quaternion).invert()}}function hf(r,e){let t=r.attributes.position,n=-.08,i=.356;for(let s=0;s<t.count;s++){let a=t.getX(s),o=t.getY(s),l=t.getZ(s),c=Mt(o,.255,.308);if(c>0){let E=a-(n-.0013),S=o-i,w=.024*c,A=Math.cos(w),I=Math.sin(w),O=E*A-S*I,V=E*I+S*A,k=Mt(o,.348,.385)*Mt(l,.12,.165)*c;O*=O<0?1-.018*k:1+.018*k;let D=Mt(o,.298,.325)*(1-Mt(o,.342,.362))*Mt(l,.14,.185)*c;O*=O<0?1+.036*D:1-.036*D;let B=Mt(l,.162,.198)*Mt(o,.312,.338)*(1-Mt(o,.362,.382))*(1-Mt(Math.abs(O),.024,.048))*c;O+=.0024*B,V+=O*.045*B,a=n+O,o=i+V}let h=(1-Mt(o,.013,.041))*Mt(l,.089,.134),d=a>-.086?-.046:-.126,u=Math.abs(a-d),p=h*(1-Mt(u,.015,.029)),f=Mt(o,.032,.049)*(1-Mt(o,.064,.085))*Mt(l,.069,.102)*(1-Mt(u,.016,.034)),g=Math.abs(o-e(a,l)),v=9e-4*(Mt(l,.155,.182)*(1-Mt(l,.194,.209))*Mt(Math.abs(a+.08),.018,.03))*(1-Mt(g,7e-4,.004)),y=a<-.08?1:-1,_=Math.max(1-Mt(Math.abs(a-d-.008),.001,.0035),1-Mt(Math.abs(a-d+.007),.001,.0035)),x=Mt(a,.017,.078)*(1-Mt(l,-.128,-.081))*(1-Mt(o,.035,.069));t.setXYZ(s,a-.11*(a-d)*f+y*v,o-.0038*p*Mt(o,.003,.013)-.33*x*Math.max(0,o-.013),l-.0036*p*_+.23*x*(-.15-l))}t.needsUpdate=!0,r.computeVertexNormals()}var Q=Qe.smoothstep,Fs=Qe.lerp,qn=1.16,df=1.45,Bs=[["body",null,[0,0,0]],["chest","body",[-.095,.144,.017]],["neck","chest",[-.1,.227,.074]],["head","neck",[-.1,.301,.125]],["jaw","head",[-.086,.29,.155]],["earOutside","head",[-.16,.351,.109]],["earInside","head",[-.036,.354,.112]],["shoulder","body",[-.153,.178,.045]],["elbow","shoulder",[-.164,.109,.012]],["wrist","elbow",[-.171,.039,.004]],["tailBase","body",[.046,.042,-.166]],["tailTip","tailBase",[.113,.024,-.188]]],pf=[["nearShoulder","body",[-.042,.187,.089]],["nearElbow","nearShoulder",[-.044,.109,.077]],["nearWrist","nearElbow",[-.048,.034,.104]]],I1=[["pelvis","body",[-.084,.168,.045]],["hindLeg","pelvis",[-.084,.045,-.035]]],L1={pelvis:[-.08,.175,.048],hindLeg:[-.08,.048,-.035],neck:[-.08,.25,.077],head:[-.08,.327,.122],jaw:[-.08,.326,.15],earOutside:[-.122,.382,.107],earInside:[-.036,.382,.107],shoulder:[-.128,.18,.089],elbow:[-.126,.108,.076],wrist:[-.126,.035,.105],tailBase:[-.012,.037,-.124],tailTip:[.025,.016,-.153]},N1={pelvis:[-.086,.165,.045],hindLeg:[-.086,.045,-.035],chest:[-.086,.162,.032],neck:[-.086,.236,.074],head:[-.086,.295,.118],jaw:[-.086,.286,.162],earOutside:[-.125,.348,.135],earInside:[-.047,.348,.135],shoulder:[-.112,.172,.076],elbow:[-.109,.104,.064],wrist:[-.105,.026,.098],nearShoulder:[-.06,.172,.076],nearElbow:[-.063,.104,.064],nearWrist:[-.067,.026,.098],tailBase:[-.086,.048,-.088],tailTip:[-.095,.095,-.135]};function U1(r,e){return .282+.002*Q(e,.185,.205)}function D1(r,e){return Q(e,.162,.182)*(1-Q(Math.abs(r+.086),.02,.036))}function O1(r,e,t,n){let i=r+.086,s=Fs(.045,.048,Q(e,.045,.115)),a=Q(t,s,s+.02)*(1-Q(e,.125,.205)),o=(1-Q(t,-.105,-.072))*(1-Q(e,.13,.175)),l=Q(e,.342,.362)*(1-Q(t,.155,.185));return{frontLeg:a*(1-Q(i,-.004,.004)),nearLeg:a*Q(i,-.004,.004),chest:Q(e,.095,.205)*Q(t,-.055,.045),neck:Q(e,.2,.275)*Q(t,.015,.095),head:Math.max(Q(e,.258,.3)*Q(t,.045,.115),Q(t,.145,.175)*Q(e,.25,.275),n*Q(e,.252,.282)),tail:o,tailTip:1-Q(t,-.145,-.1),earOutside:(1-Q(i,-.034,-.018))*l,earInside:Q(i,.018,.034)*l}}function uf(r,e){return .323+.009*Q(e,.184,.21)-.001*Q(-r,.076,.104)}function B1(r,e){return Q(e,.148,.183)*(1-Q(Math.abs(r+.08),.032,.062))}function F1(r,e,t,n){let i=(1-Q(Math.abs(r+.128),.024,.049))*Q(t,.027,.07)*(1-Q(e,.155,.225)),s=(1-Q(Math.abs(r+.047),.018,.035))*Q(t,.028,.07)*(1-Q(e,.15,.23)),a=Q(r,.001,.032)*(1-Q(e,.03,.057))*(1-Q(t,-.135,-.08)),o=Q(e,.108,.256)*Q(t,-.109,.093),l=Q(e,.199,.327)*Q(t,-.015,.11),c=Math.max(Q(e,.301,.346)*Q(t,.003,.078),Q(t,.111,.161)*Q(e,.269,.309),n*Q(e,.27,.312)),h=Q(e,.277,.306)*(1-Q(e,.369,.395))*(1-Q(t,.132,.16));return{frontLeg:i,nearLeg:s,tail:a,chest:o,neck:l,head:c,tailTip:Q(r,.025,.067),earOutside:Q(-r,.112,.136)*h,earInside:(1-Q(-r,.027,.051))*h}}function z1(r,e,t,n){let i=Math.abs(r-Fs(-.173,-.15,Q(e,.014,.176))),s=Fs(-.064,-.028,Q(e,.115,.198)),a=(1-Q(i,.025,.06))*Q(t,s,s+.031)*(1-Q(e,.144,.214)),o=Q(r,.049,.094)*(1-Q(e,.031,.062))*(1-Q(t,-.089,-.018)),l=Q(e,.11,.224)*Q(t,-.079,.093),c=Q(e,.204,.283)*Q(t,.015,.1),h=Math.max(Q(e,.273,.321)*Q(t,.007,.085),Q(t,.127,.166)*Q(e,.231,.267),n*Q(e,.234,.262)),d=Q(e,.252,.285)*(1-Q(e,.345,.373))*(1-Q(t,.155,.185));return{frontLeg:a,tail:o,chest:l,neck:c,head:h,tailTip:Q(r,.104,.155),earOutside:Q(-r,.147,.174)*d,earInside:(1-Q(-r,.017,.05))*d}}function k1(r,e,t,n,i,s,a=!1){let o=r.attributes.position,l=new Uint16Array(o.count*4),c=new Float32Array(o.count*4),h=new Float32Array(s),d=[...h.keys()];for(let u=0;u<o.count;u++){let p=o.getX(u),f=o.getY(u),g=o.getZ(u),m=i(p,g),{frontLeg:v,nearLeg:y=0,tail:_,chest:x,neck:E,head:S,tailTip:w,earOutside:A,earInside:I}=t(p,f,g,m),O=1-Q(f,.028,.067),V=1-Q(f,.09,.138),k=Math.max(0,1-v-y-_),D=e[u],B=m*(D===-1?1:D===1?0:D===2?.5:1-Q(f-n(p,g),a?-.003:-.006,a?.003:.007)),H=!a&&s>Bs.length&&D===0?.13*Q(g,.126,.149)*(1-Q(g,.153,.183))*Q(f,.3,.316)*(1-Q(f,.326,.345))*Q(Math.abs(p+.08),.015,.035):0,Y=Math.max(B,H),te=k*S,ie=k*(1-S)*(1-E)*(1-x),ce=s>Bs.length+pf.length,$=Math.abs(p-(a?-.086:-.08)),N=ce?Q($,.018,.036)*(1-Q(f,.058,.115))*(a?1:Q(g,-.11,-.075)):0;h[0]=ce?0:ie,h[1]=k*(1-S)*(1-E)*x,h[2]=k*(1-S)*E,h[3]=te*(1-Y-A-I),h[4]=te*Y,h[5]=te*A,h[6]=te*I,h[7]=v*(1-V),h[8]=v*V*(1-O),h[9]=v*V*O,h[10]=_*(1-w),h[11]=_*w,s>Bs.length&&h.fill(0,Bs.length),y&&(h[12]=y*(1-V),h[13]=y*V*(1-O),h[14]=y*V*O),ce&&(h[15]=ie*(1-N),h[16]=ie*N),d.sort((ue,ae)=>h[ae]-h[ue]);let le=h[d[0]]+h[d[1]]+h[d[2]]+h[d[3]];for(let ue=0;ue<4;ue++){let ae=u*4+ue;l[ae]=d[ue],c[ae]=h[d[ue]]/le}}r.setAttribute("skinIndex",new tr(l,4)),r.setAttribute("skinWeight",new Re(c,4))}function H1(r){let e=r.attributes.position,t=-.086;for(let n=0;n<e.count;n++){let i=e.getX(n),s=e.getY(n),a=e.getZ(n),o=i-t,l=Math.abs(o),c=o<0?-1:1,h=Q(s,.07,.14)*(1-Q(s,.195,.255)),d=Q(a,-.105,-.005),u=.175*h*d;i=t+o*(1-u);let p=Q(s,.19,.235)*(1-Q(s,.248,.282));i+=o*.085*p,a+=.0045*p*Q(a,.035,.115);let g=Q(s,.006,.035)*(1-Q(s,.095,.145))*Q(a,.035,.075)*Q(l,.003,.016)*(1-Q(l,.036,.058));i+=c*.0038*g;let m=(1-Q(a,-.035,.065))*(1-Q(l,.038,.08)),v=Q(s,.195,.24)*(1-Q(s,.258,.295))*m;a+=.011*v;let y=Q(s,.135,.18)*(1-Q(s,.195,.232))*(1-Q(a,-.075,.015));a-=.006*y;let _=Q(s,.105,.155)*(1-Q(s,.185,.232))*Q(a,.082,.135);a-=.014*_;let x=Q(s,.08,.112)*(1-Q(s,.128,.165))*Q(a,.025,.075)*(1-Q(a,.09,.125))*Q(l,.018,.045);a-=.008*x;let E=(1-Q(s,.018,.062))*Q(a,.055,.095)*(1-Q(l,.04,.062));a+=.005*E;let S=Q(s,.038,.078)*(1-Q(s,.105,.145))*Q(a,-.065,-.005)*(1-Q(a,.025,.065))*Q(l,.028,.058);a-=.01*S,s+=.005*S;let w=(1-Q(s,.028,.062))*Q(a,-.085,-.01)*(1-Q(a,.03,.068))*Q(l,.032,.056);a-=.013*w;let A=Q(a,.17,.192)*Q(s,.258,.272)*(1-Q(s,.279,.287))*(1-Q(l,.016,.032));s+=.0042*A;let I=Q(a,.168,.188)*Q(s,.274,.284)*(1-Q(s,.292,.302))*Q(l,.016,.024)*(1-Q(l,.032,.044));i-=c*.0024*I,s-=.0022*I,e.setXYZ(n,i,Math.max(s,.001),a)}r.computeVertexNormals()}async function Ml(r=!1,e=!1,t=!1,n=!1,i=!1,s=!1){let a=n?"shiba-scan.glb":r?"golden-retriever.glb":"puppy.glb",l=(await new _l().loadAsync(wn(a))).scene.getObjectByProperty("isMesh",!0),c=l.geometry;n?(c.scale(.004304,.004304,.004304),c.translate(-.08569,.00199,-.04472),H1(c)):r&&(c.scale(.214,.214,.214),c.translate(-.058,.20441,.024),hf(c,uf));let h=n?U1:r?uf:Iu,d=n?D1:r?B1:Lu,{lipSides:u,exteriorCount:p}=n?{lipSides:new Int8Array(c.attributes.position.count),exteriorCount:c.index.count}:cf(c,h,d),f=r?Bs.concat(pf,I1):Bs;k1(c,u,n?O1:r?F1:z1,h,d,f.length,n);let g=n?N1:r?L1:{},m=new Map;for(let[we,Oe,Xe]of f){let j=g[we]??Xe,Be=new Nr;Be.name=we,Be.position.set(...j);let st=r&&(we==="chest"||we==="tailBase")?"pelvis":Oe;m.set(we,{joint:Be,bindPosition:new b(...j),parentName:st})}for(let{joint:we,parentName:Oe}of m.values())if(Oe){let Xe=m.get(Oe);we.position.sub(Xe.bindPosition),Xe.joint.add(we)}let v=t&&!e&&!n?{contact:{value:new pt},stroke:{value:new b}}:null,y=r&&!e?{value:0}:null,_=n?e?new Ut({color:"#b7b0a8",roughness:.86,side:l.material.side}):af(new wt({map:l.material.map??l.material.emissiveMap,color:"#ffffff",roughness:.88,side:l.material.side,specularIntensity:.32,clearcoat:1,clearcoatRoughness:.05,sheen:.5,sheenColor:new Ee("#f5d2ab"),sheenRoughness:.65,envMapIntensity:.65}),y):Pu(new wt({map:e?null:l.material.map??l.material.emissiveMap,color:e?"#b8b6b2":s?"#ffffff":r?"#f6ebd8":"#ffffff",roughness:s?.8:r?.84:.92,side:l.material.side,specularIntensity:s?.16:r?.28:.23,clearcoat:s?1:0,clearcoatRoughness:.05,sheen:r&&!e?s?.44:.54:0,sheenColor:new Ee(s?"#525862":"#f7d8a8"),sheenRoughness:s?.72:.56,envMapIntensity:s?.54:r?.56:.48}),null,r&&!e,v,s,y);_.map&&(_.map.anisotropy=8);let x=n?null:new Ut({color:e?"#353535":s?"#221515":r?"#41292a":"#28171a",side:cr,roughness:.98,envMapIntensity:.23}),E=new ir(c,n?_:[_,x]);E.name="Puppy",E.castShadow=!0,E.receiveShadow=!1,E.frustumCulled=!1,E.add(m.get("body").joint),E.updateMatrixWorld(!0),E.bind(new Rs([...m.values()].map(we=>we.joint)));let S=e?null:of(E,_.map,p,n?!1:r,v,n,s),w=we=>m.get(we).joint,A=null,I=null,O=null,V=null;if(y&&(A=we=>{let Oe=Qe.clamp(we,0,1);y.value=Oe,I&&(I.opacity=.16*(1-Q(Oe,.1,.65))),O&&(O.opacity=.82*(1-Q(Oe,.08,.55))),V&&(V.opacity=.88*(1-Q(Oe,.08,.48)))}),s&&!e){let we=m.get("head").bindPosition,Oe=.0068,Xe=new Et(Oe,20,12,0,Math.PI*2,0,Math.PI*.38),j=new wt({color:"#ffffff",transparent:!0,opacity:.16,roughness:.04,metalness:0,ior:1.45,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,envMapIntensity:3.8,depthWrite:!1}),Be=new Et(95e-5,10,8),st=new Nt({color:"#ffffff",transparent:!0,opacity:.82,depthWrite:!1});I=j,O=st;let ze=new b(0,1,0);for(let[Xt,At]of[[[-.1072,.3758,.1636],[-.625,-.05,.779]],[[-.0528,.3758,.1636],[.625,-.05,.779]]]){let ft=new b(...Xt),it=new b(...At).normalize(),et=new ke(Xe,j);et.position.copy(ft).addScaledVector(it,-(Oe-6e-4)).sub(we),et.quaternion.setFromUnitVectors(ze,it),et.renderOrder=2,w("head").add(et);let ut=new ke(Be,st);ut.position.copy(ft).addScaledVector(it,.001).sub(we),ut.position.x-=.0013,ut.position.y+=.0015,ut.position.z+=6e-4,ut.renderOrder=3,w("head").add(ut)}}if(n&&!e){let we=m.get("head").bindPosition,Oe=new Et(.0011,10,8),Xe=new Nt({color:"#ffffff",transparent:!0,opacity:.88,depthWrite:!1});V=Xe;for(let[j,Be,st]of[[-.1102,.325,.1832],[-.0638,.325,.1832]]){let ze=new ke(Oe,Xe);ze.position.set(j-we.x,Be-we.y,st-we.z),ze.renderOrder=3,w("head").add(ze)}}let k=w("jaw"),D=w("head");n&&D.scale.setScalar(.93);let B=w("neck"),H=w("chest"),Y=D.position.clone(),te=B.position.clone(),ie=n?-.086:t?-.08:-.063,ce=n?.201:t?.196:.19,ne=h(ie,ce),$=new b(ie,ne,ce).sub(m.get("head").bindPosition),N=new b(ie,ne,ce).sub(m.get("jaw").bindPosition),le=new Et(1,20,14);le.translate(0,0,1);let ue=n?.054:.058;le.scale(n?.0088:.0102,.0036,ue*.5);let ae=le.attributes.position;for(let we=0;we<ae.count;we++){let Oe=ae.getZ(we),Xe=Qe.clamp(Oe/ue,0,1),j=ae.getX(we),Be=-.009*Xe*Xe,st=-8e-4*(1-Math.min(1,Math.abs(j)/.005))*Xe;ae.setY(we,ae.getY(we)+Be+st)}le.computeVertexNormals();let P=new Ut({color:"#e68491",roughness:.36,metalness:0}),R=new ke(le,P),G=new b(0,N.y-.002,N.z-(n?.024:.026));R.position.copy(G),R.visible=!1,k.add(R);let U=new Ot;U.position.copy($);let F=new Ut({color:"#e8a84a",roughness:.94,metalness:0}),W=new Et(.0021,8,6),M=n?[[.014,.006,-.003,1.15,.55],[.018,.003,-.007,.85,.5],[-.013,.005,-.004,.9,.55]]:[[.015,.007,-.002,1.15,.55],[.019,.004,-.007,.85,.5],[-.014,.006,-.003,.92,.55]];for(let[we,Oe,Xe,j,Be]of M){let st=new ke(W,F);st.position.set(we,Oe,Xe),st.scale.set(j,Be,.7),U.add(st)}U.visible=!1,D.add(U);function L(we,Oe="#e8a84a"){U.visible=!!we,we&&F.color.set(Oe)}let Z=new b,oe=new b,K=new b,he=new Lt,ee=m.get("pelvis")?.joint??null,se=ee?ee.position.clone():null,ge=m.get("hindLeg")?.joint??null,_e=m.get("hindLeg")?.bindPosition.clone()??null,ve=new b,pe=new Ue,Se=r?[Nu(w("shoulder"),w("elbow"),w("wrist"),{liftY:n?.004:.005,forwardZ:.018,pawStepZ:.028,pawStepX:-.022}),Nu(w("nearShoulder"),w("nearElbow"),w("nearWrist"),{liftY:n?.004:.005,forwardZ:.018,pawStepZ:.028,pawStepX:.022})]:[],We=new b(...r?[-.079,.324,.202]:[-.071,.272,.205]).sub(m.get("jaw").bindPosition);function me(we,Oe,Xe,j,Be){return Q(we,Oe,Xe)*(1-Q(we,j,Be))}let Ke=H.position.clone(),Je=new b,ht=new b;function Ae(we,Oe,Xe){we.worldToLocal(kt(oe)),we.worldToLocal(ht.copy(Je));let j=oe,Be=ht,st=Math.atan2(j.z*Be.x-j.x*Be.z,j.z*Be.z+j.x*Be.x),ze=Math.atan2(j.y*Be.z-j.z*Be.y,j.y*Be.y+j.z*Be.z);we.rotation.y=Qe.clamp(we.rotation.y+.65*st,-Xe,Xe),we.rotation.x=Qe.clamp(we.rotation.x+.65*ze,-.055,Oe)}function Pe(we,Oe){Je.copy(kt(oe)).lerp(we,Oe);for(let Xe=0;Xe<5;Xe++)Ae(H,.22,.06),Ae(B,.85,.24),Ae(D,.6,.26)}function tt(we,Oe,Xe,j,Be,st=null,ze=null,Xt=!1,At=null){let ft=j?0:1,it=At?.sleep??0,et=1-it,ut=Fs(3.7,1.35,it),Kt=Fs(.008,.015,it),Pn=Math.sin(we*ut)*Kt*ft,Ye=Oe??-1,{contact:jt,grip:pn,lift:Fn}=ui,rn=r?jt:qn,sn=1-Q(Ye,r?3.49:2.69,r?4.06:3.25),Ht=1-.77*Q(Ye,r?Fn:qn+.04,r?2.04:1.55),zn=Q(Ye,.22,r?1.18:1.14)*Ht*sn,Tt=Q(Ye,.36,rn)*Ht*sn,C=Q(Ye,.48,rn)*Ht*sn,T=me(Ye,0,.21,.31,.61),z=At?.foodStyle??null,q=z==="veggie"?1.55:1,X=me(Ye,.62,.77,.85,.98)*q,J=r?Fs(.26*me(Ye,.99,1.19,1.27,pn),.116,Q(Ye,1.27,pn))*(1-Q(Ye,1.76,1.96)):me(Ye,qn-.11,qn-.01,qn+.025,qn+.115),re=r?ui.chews.reduce((Mr,{open:jr,peak:Xs,close:js,end:om,weight:lm})=>Mr+me(Ye,jr,Xs,js,om)*lm,0):me(Ye,df,1.59,1.65,1.84)+me(Ye,1.93,2.035,2.075,2.23)*.92+me(Ye,2.32,2.43,2.46,2.6)*.69,fe=r?me(Ye,1.74,2.13,3.22,4.04):me(Ye,1.23,1.55,2.6,3.22),ye=r?me(Ye,3.35,3.47,3.54,3.74):me(Ye,2.63,2.72,2.76,2.9),be=r?Q(Ye,.54,1.31)*(1-Q(Ye,1.69,2.19)):C,xe=Xe===null?0:Q(Xe,.12,.88)*(1-Q(Xe,2.47,3.19)),Me=xe*Math.sin(Math.max(0,(Xe??0)-.65)*10.8)*ft,Ne=Xe===null?0:Q(Xe,0,.48),je=ft&&t&&st!==null?(1-Q(Ye,0,.24))*et:0,qe=st??0,at=At?.reactionStyle??null,$e=at==="meat"?1.42:1,Ge=at==="tangy"?1.55:1,mt=je*me(qe,0,.18,1.1,Na),bt=je*me(qe,0,.23,.53,1.39)*(at==="meat"?1.28:1),Ze=je*me(qe,.14,.31,.76,1.34)*Ge,He=(qe-.14)*Math.PI*(at==="tangy"?4.4:3.2),tn=Ze*Math.sin(He),Wr=Ze*Math.sin(He-.7),Fi=z==="crisp"?re*.16*ft:0,zi=at==="tangy"?je*me(qe,.08,.2,.62,.95):0,Hs=at==="soft"?je*me(qe,.1,.35,.95,1.5)*.14:0,Jn=At?.sneeze??null,ki=Jn===null?0:me(Jn,0,.18,.24,.3),bn=Jn===null?0:me(Jn,.25,.31,.39,.54),Hi=(Jn===null?0:me(Jn,.42,.52,.74,1.02)*ft)*Math.sin((Jn??0)*Math.PI*11),vr=At?.burp??null,yr=vr===null?0:me(vr,0,.14,.24,.58),ot=vr===null?0:me(vr,.08,.17,.25,.42),Vs=At?.earFlick??null,fn=Vs===null?0:me(Vs,0,.1,.42,.72),ri=fn*Math.sin((Vs??0)*Math.PI*12)*ft,Gs=At?.yawn??null,$n=Gs===null?0:me(Gs,0,.48,1.15,2.05),_r=At?.sleepTap??null,Rt=_r===null?0:me(_r,0,.12,.25,.62)*Math.sin((_r??0)*Math.PI*8),Sn=At?.drink??null,xr=Sn===null?0:me(Sn,0,.42,2.25,2.85)*et,En=Sn===null?0:me(Sn,.42,.56,2.15,2.35)*et,an=En*(.5+.5*Math.sin((Sn??0)*16)),on=At?.wipe??null,In=on===null?0:me(on,0,.18,.78,1.22)*et,xt=In*Math.sin((on??0)*14),Ws=At?.comb??null,pi=Ws===null?0:me(Ws,0,.25,1.65,2.18)*et,nm=ft&&t&&Oe===null&&Xe===null?.016*Math.sin(we*1.2)*et:0,im=t&&!Xt&&Xe===null?(1-Q(Ye,.15,.67)+Q(Ye,3.48,4.06))*et:0,fi=Oe===null&&Xe===null?(ze?.strength??0)*ft*et:0,Ll=ze?.zone==="head"?fi:0,$u=ze?.zone==="body"?fi:0,rm=0,Xr=r&&Xe===null?Math.max(je*me(qe,.15,.42,1.22,Na),.82*fi)*et:0,mi=n&&Xt==="smile"?1:0,Nl=n&&Xt==="chew"?1:0,Vi=Xt==="pant"?.91:Xt==="smile"?.24:Xr,Ul=0;ee&&(ee.position.copy(se),ee.rotation.set(0,0,0),ge&&(ge.position.copy(_e).sub(se),ge.rotation.set(0,0,0))),H.position.set(Ke.x,Ke.y-(r?0:.053)*zn+(n?.006*Vi:0)-.014*it,Ke.z+(r?0:.052)*zn+(n?.005*Vi:0)+.008*it),H.rotation.set((r?.16:.48)*zn+Pn*(1-Tt)-.039*Ne-(n?.055*Vi:0)+.1*it-.04*$n+.06*bn-.03*yr+.14*xr-.03*pi,0,.077*xe);let Qu=n?-.12*(1-Tt)*et:0;if(w("neck").rotation.set(Qu+(n?.56:r?.54:.34)*Tt-.034*ye-.035*Ne-.05*mi+.04*Vi+.34*it-.09*$n-.12*ki+.24*bn-.08*yr-.06*Ll+.48*xr-.08*In-.07*pi,(-.095*T+.05*xe+.045*tn+.06*mi-.04*Nl+.09*Hi+.08*xt)*et+.07*it,(-.013*ft*Math.sin(we*1.7)*(1-Tt)+.04*mi)*et+.08*it),w("head").rotation.set(-Qu*.96+(n?.22:r?.24:.206)*C+.086*T+.027*X+.004*re-.06*Ne+(n?.075:.15)*im-.13*bt-.065*fi-.08*Ll-.08*mi+.05*Vi+.06*Nl+.18*it-.12*$n-.16*ki+.28*bn-.12*yr+.26*xr+.05*an-.11*In-.09*pi,(.105*fe+.035*Math.sin(we*1.34)*(1-Tt)*ft+.25*tn+.075*fi+rm+.05*mi+.22*Hi+.11*fn+.12*xt+(n?.14*Me:0))*et+.14*it,(-.085*Ne+(n?.22:.04)*Me+nm-.065*tn+.2*fi+.12*mi-.07*Nl+Hs+.15*fn-.08*Hi+.14*pi)*et+.18*it),k.rotation.x=(n?J*.42+.18*re+(.22+.022*Math.sin(we*12))*Vi+.04*mi:(r?J:.155*J)+(r?.28:.332)*re+.014*Ne+.185*Xr)+.3*$n+.16*bn+.14*ot+(.22+.09*an)*En+.08*pi,k.rotation.y=-.012*re,R.visible=En>.04,R.visible&&(R.position.copy(G),R.scale.set(1,1,.56+.44*an),R.rotation.x=.2+.34*an),A){let Mr=(we+.46)%4.63,jr=Math.max(me(Mr,.19,.28,.3,.43),.72*me(Mr,.62,.68,.7,.81)),Xs=Math.max(ft*jr*et,it,zi,.92*$n,Math.max(ki,bn),.88*Ll,.78*In,.9*pi),js=Xt==="smile"?1:Math.max(mt,.62*fi,pi);A(Xs,js,k.rotation.x)}let ed=(n?.22*Vi-.08*mi:0)+.18*Tt+.14*it+.12*ki,td=(n?.18*Vi-.05*mi:0)+.12*Tt+.08*it;if(w("earOutside").rotation.set(-.084*be-.024*X+.032*Xr-ed-Fi-.1*yr,0,.036*Me+.021*be+.095*Wr-.052*Xr+td+.18*ri+.14*Hi+.14*Rt),w("earInside").rotation.set(-.098*be-.019*X+.028*Xr-ed-Fi-.1*yr,0,-.036*Me-.018*be+.083*Wr+.044*Xr-td-.18*ri+.12*Hi-.1*Rt),r){if(Se[0]?.(Ul),n||xe<.005)Se[1]?.(Ul);else{let jr=w("nearShoulder"),Xs=w("nearElbow"),js=w("nearWrist");jr.position.y=.187+.022*xe,jr.rotation.set(-.86*xe,-.16*xe,.18*xe),Xs.rotation.set(-1.05*xe-.28*Me,0,-.12*Me),js.rotation.set(.52*xe+.28*Me,0,-.26*Me)}D.position.copy(Y),B.position.copy(te);let Mr=Be?me(Ye,.89,jt,Fn,n?1.8:1.88):0;Mr&&Pe(Be,Mr),B.position.y+=.0042*ye,B.position.z-=.0035*ye}else w("shoulder").position.y=.178+.012*xe,w("shoulder").rotation.set(-.58*xe,.13*xe,-.14*xe),w("elbow").rotation.set(-1.16*xe-.25*Me,0,.1*Me),w("wrist").rotation.set(.58*xe+.25*Me,0,.21*Me);let sm=at==="meat"?7.2:5.2,Wa=qe*Math.PI*sm,am=(.17+.045*Tt+.27*fi+.22*$u+.28*pi+.18*In)*Math.sin(we*(6.5+2.4*$u+2.2*pi))*ft*et,Xa=n?.61:1;return w("tailBase").rotation.set(0,Xa*(am*(1-mt)+.62*$e*mt*Math.sin(Wa)),Xa*(.077*Ne+mt*(.24+.13*Math.sin(Wa-.32))*$e+.1*fi)*et),w("tailTip").rotation.set(0,Xa*(.14*(1-mt)*Math.sin(we*6.3-.65)*ft*et+.4*$e*mt*Math.sin(Wa-.85)),Xa*mt*(.08+.1*Math.sin(Wa-.97))*$e*et),S?.value.set(we,ft*(.19+.57*be+.72*mt)*et),v&&ze&&(v.contact.value.set(ze.point.x,ze.point.y,ze.point.z,ze.strength*(j?.4:1)*et),v.stroke.value.copy(ze.stroke)),Ul}function zt(we){return k.localToWorld(we.copy(We))}function kt(we){return D.localToWorld(we.copy($)),k.localToWorld(Z.copy(N)),we.lerp(Z,.52)}return{mesh:E,pose:tt,mouthPosition:zt,gripPosition:kt,skull:D,setMouthCrumbs:L}}var yf=[["carrot","\u80E1\u841D\u535C"],["chicken","\u9E21\u8089"],["blueberry","\u84DD\u8393"],["radish","\u767D\u841D\u535C"],["broccoli","\u897F\u5170\u82B1"],["strawberry","\u8349\u8393"],["cherry","\u8F66\u5398\u5B50"],["pork","\u732A\u8089"],["steak","\u725B\u6392"],["shrimp","\u867E"],["lamb","\u7F8A\u6392"],["kibble","\u72D7\u7CAE"],["pumpkin","\u719F\u5357\u74DC"],["sweetpotato","\u719F\u7EA2\u85AF"],["rice","\u767D\u7C73\u996D"],["apple","\u53BB\u6838\u82F9\u679C"],["cucumber","\u9EC4\u74DC"],["greenbean","\u719F\u56DB\u5B63\u8C46"]],_f={carrot:.052,chicken:.061,blueberry:.034,radish:.06,broccoli:.057,strawberry:.051,cherry:.031,pork:.059,steak:.064,shrimp:.062,lamb:.06,kibble:.042,pumpkin:.052,sweetpotato:.048,rice:.044,apple:.052,cucumber:.046,greenbean:.052},{sin:Ve,cos:Qt,PI:bl,abs:Ua,sqrt:xf,atan2:Bi,hypot:dr}=Math,dn=Qe.clamp,Ie=Qe.smoothstep,Le=r=>new Ee(r),Da=2.399963,V1=Le("#ffffff"),ff={meat:{key:"meat",freq:[28,18,9],bump:.0042,speck:.075,wet:.24,sss:[.42,.12,.06],sssAmp:.08},juicy:{key:"juicy",freq:[24,24,24],bump:.0026,speck:.055,wet:.32,sss:[.85,.28,.16],sssAmp:.16},crisp:{key:"crisp",freq:[32,22,32],bump:.0022,speck:.045,wet:.28,sss:[.75,.82,.52],sssAmp:.14},root:{key:"root",freq:[26,20,26],bump:.0028,speck:.06,wet:.22,sss:[.92,.45,.14],sssAmp:.14},starchy:{key:"starchy",freq:[34,34,34],bump:.0038,speck:.065,wet:.1,sss:[.95,.58,.18],sssAmp:.1},bloom:{key:"bloom",freq:[16,16,16],bump:.0016,speck:.085,wet:.08,sss:[.22,.25,.48],sssAmp:.05},berry:{key:"berry",freq:[22,22,22],bump:.001,speck:.03,wet:.36,sss:[.72,.08,.12],sssAmp:.15},floret:{key:"floret",freq:[48,48,48],bump:.0055,speck:.09,wet:.06,sss:[.35,.58,.16],sssAmp:.08},baked:{key:"baked",freq:[52,52,52],bump:.0065,speck:.105,wet:.08,sss:[.28,.16,.08],sssAmp:.02},starch:{key:"starch",freq:[22,22,22],bump:.0012,speck:.028,wet:.34,sss:[.96,.92,.8],sssAmp:.14},shell:{key:"shell",freq:[24,24,24],bump:.002,speck:.048,wet:.3,sss:[.95,.48,.32],sssAmp:.18},pod:{key:"pod",freq:[18,36,18],bump:.0022,speck:.05,wet:.24,sss:[.42,.72,.2],sssAmp:.12},leaf:{key:"leaf",freq:[26,26,26],bump:.0024,speck:.055,wet:.1,sss:[.32,.62,.16],sssAmp:.1}};function G1(r,e="crisp"){let t=ff[e]??ff.crisp;return r.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vFoodPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFoodPos = position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFoodPos;
        float fHash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float fNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(fHash(i + vec3(0,0,0)), fHash(i + vec3(1,0,0)), f.x),
                mix(fHash(i + vec3(0,1,0)), fHash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(fHash(i + vec3(0,0,1)), fHash(i + vec3(1,0,1)), f.x),
                mix(fHash(i + vec3(0,1,1)), fHash(i + vec3(1,1,1)), f.x), f.y),
            f.z);
        }
        float fFbm(vec3 p) {
          return fNoise(p) * 0.62 + fNoise(p * 2.17 + 7.3) * 0.28 + fNoise(p * 4.61 - 3.1) * 0.10;
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 fp = vFoodPos * vec3(${t.freq[0].toFixed(1)}, ${t.freq[1].toFixed(1)}, ${t.freq[2].toFixed(1)});
        float fn1 = fFbm(fp);
        float fn2 = fNoise(fp * 2.4 + 13.7);
        diffuseColor.rgb *= 1.0 + (fn1 - 0.5) * ${(t.speck*2).toFixed(3)} + (fn2 - 0.5) * ${t.speck.toFixed(3)};`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float moist = smoothstep(0.32, 0.78, fn1 * 0.65 + fn2 * 0.35);
        roughnessFactor = clamp(roughnessFactor - moist * ${t.wet.toFixed(3)} + (fn2 - 0.5) * 0.08, 0.06, 0.98);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 dPosX = dFdx(vViewPosition);
          vec3 dPosY = dFdy(vViewPosition);
          vec3 r1 = cross(dPosY, normal);
          vec3 r2 = cross(normal, dPosX);
          float det = dot(dPosX, r1);
          if (abs(det) > 1e-8) {
            float h = fn1 * 0.7 + fn2 * 0.3;
            vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
            normal = normalize(abs(det) * normal - ${t.bump.toFixed(5)} * grad);
          }
        }`).replace("#include <dithering_fragment>",`
        {
          float rim = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 2.2);
          gl_FragColor.rgb += vec3(${t.sss[0].toFixed(2)}, ${t.sss[1].toFixed(2)}, ${t.sss[2].toFixed(2)}) * rim * ${t.sssAmp.toFixed(3)};
        }
        #include <dithering_fragment>`)},r.customProgramCacheKey=()=>"food-pbr-"+t.key,r}function Yn(r,e){let t=r.attributes.position,n=new Float32Array(t.count*3);for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));n[i*3]=s.r,n[i*3+1]=s.g,n[i*3+2]=s.b}return r.setAttribute("color",new It(n,3)),r}function Oi(r){return r.attributes.uv&&r.deleteAttribute("uv"),r.index||r.setIndex(Array.from({length:r.attributes.position.count},(e,t)=>t)),r.attributes.normal||r.computeVertexNormals(),r}function xn(r,e){return Ve(37*r+17*e)*Ve(41*e-12*r)*.57+Ve(95*r-121*e)*.19}function Mf(r){let e=new Is;for(let t=0;t<r.length;t++){let[n,i]=r[t],[s,a]=r[(t+1)%r.length],o=[(n+s)/2,(i+a)/2];t===0?e.moveTo(...o):e.quadraticCurveTo(n,i,...o)}return e.quadraticCurveTo(...r[0],(r[0][0]+r[1][0])/2,(r[0][1]+r[1][1])/2),e}function pr(r,e,t,n=(s,a)=>xn(s,a)*.007,i=72){let s=Mf(r).getSpacedPoints(i).slice(0,-1);oi.isClockWise(s)||s.reverse();let a=[],o=[],l=[],c=s.length,h=[...Array.from({length:24},(u,p)=>[.003+p*.0405,"cut"]),[.975,"cut"],[.996,"bevel"],[1,"side"],[.978,"lowSide"],[.945,"base"],[.003,"base"]];for(let[u,p]of h)for(let f of s){let g=f.x*u,m=f.y*u,v=e(g,m,u)/2,y=p==="cut"?n(g,m):xn(g,m)*.003,_=p==="cut"?v+y:p==="bevel"?v*.78+y:p==="side"?v*.2+y:p==="lowSide"?-v*.58+y:-v+y,x=t(g,m,u,p);a.push(g,_,m),o.push(x.r,x.g,x.b)}for(let u=1;u<h.length;u++)for(let p=0;p<c;p++){let f=(u-1)*c+p,g=(u-1)*c+(p+1)%c;l.push(f,g+c,g,f,f+c,g+c)}for(let u=1;u<c-1;u++){l.push(0,u,u+1);let p=(h.length-1)*c;l.push(p,p+u+1,p+u)}let d=new dt;return d.setAttribute("position",new Re(a,3)),d.setAttribute("color",new Re(o,3)),d.setIndex(l),d.computeVertexNormals(),d}var bf={carrot:{points:[[-.9,-.12],[-.7,-.56],[-.25,-.74],[.24,-.76],[.68,-.48],[.86,-.08],[.78,.34],[.38,.66],[-.14,.74],[-.64,.5],[-.82,.22]],body:"#df5c16",core:"#f69b3a",cambium:"#c24610",skin:"#9d390e",thickness:(r,e)=>.28+.08*r+.06*e},radish:{points:[[-.9,-.24],[-.62,-.76],[-.06,-.88],[.52,-.75],[.86,-.36],[.88,.18],[.76,.64],[.24,.84],[-.34,.82],[-.78,.5],[-.92,.12]],body:"#ebe6d6",core:"#f8f6ef",cambium:"#ded9c8",skin:"#b4c29c",thickness:r=>.24+.04*r}};function W1(r,e){let{points:t,body:n,core:i,cambium:s,skin:a,thickness:o}=bf[e],l=Le(n),c=Le(i),h=Le(s),d=Le(a),u=e==="radish";r(pr(t,o,(p,f,g,m)=>{let v=dr(p+.04,f*.92),y=Bi(f,p),_=1-Ie(v,.34,.44),x=Math.exp(-(((v-.42)/.055)**2)),E=Ve(y*(u?22:18)+v*7)*.045,S=Ve(v*32+.4*Ve(y*5))*.03,w=m!=="cut"?Ie(Ve(p*16+f*24),.65,.95)*.16:0,A=Ie(g,.89,1)*(u?.75:.55);return l.clone().lerp(c,_*.84+.06).lerp(h,x*(u?.32:.55)).lerp(d,m==="cut"?A:.92).multiplyScalar(1+E+S-w+xn(p,f)*.06)},(p,f)=>xn(p,f)*.006+Ve(dr(p,f)*34)*.0025),{roughness:u?.36:.48,clearcoat:u?.38:.22,clearcoatRoughness:.22},[1,1,1],[0,0,0],u?"crisp":"root")}var Sf={chicken:{points:[[-.96,-.08],[-.88,-.35],[-.62,-.52],[-.3,-.54],[-.06,-.48],[.18,-.58],[.44,-.42],[.62,-.34],[.88,-.1],[.82,.18],[.58,.3],[.42,.46],[.18,.54],[-.12,.48],[-.44,.54],[-.74,.4],[-.9,.24]],lean:"#d9b594",light:"#f4e0c6",edge:"#b67d52",fat:"#f6e7cf",thickness:(r,e)=>.32-.12*r+.045*Ve(6*e+2*r)+.012*Ve(17*r+9*e)},pork:{points:[[-.88,-.36],[-.58,-.58],[-.18,-.5],[.36,-.54],[.78,-.26],[.88,.06],[.68,.44],[.4,.54],[.02,.48],[-.38,.58],[-.72,.36],[-.82,.08]],lean:"#c28b74",light:"#e0b39d",edge:"#7a422b",fat:"#efe0c6",thickness:(r,e)=>.36+.04*r+.048*Qt(4*r-6*e)},steak:{points:[[-1,-.18],[-.86,-.48],[-.5,-.58],[-.22,-.48],[-.02,-.4],[.22,-.52],[.6,-.46],[.9,-.22],[.98,.04],[.84,.32],[.62,.52],[.18,.48],[-.16,.38],[-.5,.56],[-.74,.44],[-.92,.22]],lean:"#8f3f38",light:"#b85b4c",edge:"#3e2116",fat:"#e8d4b7",thickness:(r,e,t)=>(.38+.05*r+.065*e+.035*Ve(7*r+4*e))*(1-.14*Ie(t,.76,1))},lamb:{points:[[-.96,-.22],[-.78,-.52],[-.42,-.6],[-.08,-.46],[.34,-.34],[.76,-.04],[.96,.2],[.56,.42],[.22,.48],[-.04,.3],[-.34,.5],[-.66,.36],[-.86,.14]],lean:"#9a4f40",light:"#c47964",edge:"#4a2719",fat:"#efe1c9",thickness:(r,e)=>.4-.06*r+.046*Ve(8*e-5*r)}};function X1(r,e){let{points:t,lean:n,light:i,edge:s,fat:a,thickness:o}=Sf[e],l=Le(n),c=Le(i),h=Le(s),d=Le(a),u=e==="chicken",p=e==="steak";function f(g,m){let v=m+.06*Ve(2.8*g)+.028*Ve(5.4*g+.7),y=v*42+1.3*Ve(v*12)+.28*Ve(g*9+m*7);return(.42+.58*Ie(Ve(v*16+g*1.3),-.55,.65))*(Ve(y)+.28*Ve(y*2.3))}r(pr(t,o,(g,m,v,y)=>{let _=f(g,m)*(u?.32:.18),x=m-(.14+.12*Ve(4.2*g+.5)+.04*Ve(14*g)),E=m+(.22+.09*Qt(5.5*g-.4)),S=1-Ie(Ua(x),.008,.052),w=(1-Ie(Ua(E),.006,.036))*.65,A=u?0:Ie(v,.78,.95)*Ie(m,.1,.38)*.72,I=dn((S+w)*(u?.08:.42)+A,0,.88),O=u?0:Ie(Ve((g*.85+m*.55)*14),.72,.96)*Ie(v,.15,.55)*.32,V=.48+.38*Ie(Ve(7*g+6*m)+.4*Qt(13*m),-.6,.8),k=y==="cut"?Ie(v,.84,1)*V*.85:dn(V*1.05,0,1),D=p?(1-Ie(v,.2,.78))*.22:0;return l.clone().lerp(c,dn(.52+_+.05*Ve(4*g+3*m)-D,0,1)).lerp(d,I).lerp(h,dn(k*(u?.52:1)+O,0,.94))},(g,m)=>f(g,m)*(u?.012:.0085)),{roughness:u?.48:.52,clearcoat:u?.26:.24,clearcoatRoughness:.3},[1,1,1],[0,0,0],"meat")}var mf=[[-.76,-.36],[-.56,-.7],[-.22,-.74],[.02,-.62],[.3,-.72],[.64,-.58],[.78,-.3],[.66,.04],[.48,.34],[.22,.64],[.02,.84],[-.18,.68],[-.44,.42],[-.66,.1]],gf=(r,e,t)=>(.22-.055*e+.016*Ve(5*r))*(1-.32*Ie(t,.7,1));function j1(r){let e=Le("#d62431"),t=Le("#ec444a"),n=Le("#fae0d6"),i=Le("#9e1422");r(pr(mf,gf,(h,d,u,p)=>{let f=(1-Ie(Ua(h-.01+.03*Ve(8*d)),.02,.42))*(1-Ie(Ua(d+.06),.08,.58)),g=Math.exp(-(((dr(h*1.3,d+.05)-.32)/.08)**2))*.35,m=Ve(Bi(d+.16,h)*24+8*u)*.045;return e.clone().lerp(t,Ie(u,.45,.82)*.45).lerp(n,dn(f*.88+g,0,.95)).lerp(i,p==="cut"?Ie(u,.76,1)*.55:.82).multiplyScalar(1+xn(h,d)*.08+m)},(h,d)=>xn(h,d)*.005),{roughness:.34,clearcoat:.52,clearcoatRoughness:.16},[1,1,1],[0,0,0],"juicy");let s=[];for(let[h,d]of Mf(mf).getSpacedPoints(24).slice(0,-1).entries()){let u=.9-.05*Ve(h*Da),p=d.x*u,f=d.y*u;if(f<-.58)continue;let g=Yn(new Et(1,8,6),()=>Le(h%3?"#c99c48":"#edd07c"));g.scale(.016,.009,.026).rotateY(Bi(p,f)).translate(p,gf(p,f,u)/2+.004,f),s.push(Oi(g))}r(hr(s),{roughness:.72,clearcoat:.12},[1,1,1],[0,0,0],"baked");let a=[],o=Le("#2d6124"),l=Le("#578e38");for(let[h,d,u]of[[-1.05,.36,.14],[-.52,.42,.16],[0,.44,.17],[.52,.42,.16],[1.05,.36,.14]]){let p=Yn(new Et(1,10,6),(f,g,m)=>o.clone().lerp(l,dn(.45+m*.35+g*.4,0,1)));p.scale(u,.036,d).translate(0,0,-d*.45).rotateX(.18).rotateY(h).translate(.02,.055,-.64),a.push(Oi(p))}let c=Yn(new nn(.032,.048,.22,8),(h,d)=>o.clone().lerp(l,.4+d*2));c.rotateX(1.38).translate(.02,.08,-.76),a.push(Oi(c)),r(hr(a),{roughness:.76,sheen:.22,sheenColor:Le("#8db860")},[1,1,1],[0,0,0],"leaf")}function q1(){let r=[[0,-.48],[.28,-.46],[.48,-.36],[.62,-.22],[.68,-.02],[.65,.18],[.52,.34],[.34,.43],[.2,.44],[.14,.36],[.06,.31],[0,.31]],e=new hi(r.map(([a,o])=>new de(a,o)),32),t=e.attributes.position;for(let a=0;a<t.count;a++){let o=t.getX(a),l=t.getY(a),c=t.getZ(a),h=Bi(c,o),d=1+.035*Ve(3*h)+.022*Ve(5*h+2*l),u=(1-Ie(dr(o,c),.14,.28))*Ie(l,.26,.42);t.setXYZ(a,o*d,l+.075*u*Qt(h*5),c*d*.95)}e.computeVertexNormals();let n=Le("#1e254a"),i=Le("#7c8eb8"),s=Le("#2e2d48");return Yn(e,(a,o,l)=>{let c=dr(a,l),h=Ve(16*a+9*o)*Ve(18*l-11*o)*.16+Ve(31*a+23*l)*.07,d=(1-Ie(c,.12,.24))*Ie(o,.24,.36),u=Ie(c,.18,.48);return n.clone().lerp(i,dn((.48+o*.26+h)*u,.08,.82)).lerp(s,d*.75)})}function Y1(r,e){if(e){let h=[];for(let[d,u,p]of[[[-.42,-.02,.22],[.22,.4,-.18],.64],[[.44,-.04,.18],[-.18,2.1,.26],.6],[[.02,0,-.44],[.32,-1.2,.12],.62]]){let f=q1();f.scale(p,p,p).rotateX(u[0]).rotateY(u[1]).rotateZ(u[2]).translate(...d),h.push(Oi(f))}r(hr(h),{roughness:.78,clearcoat:.06,sheen:.45,sheenColor:Le("#a5b8de"),sheenRoughness:.72},[1,1,1],[0,0,0],"bloom");return}let t=[[0,-.42],[.3,-.4],[.52,-.32],[.7,-.12],[.75,.1],[.65,.28],[.46,.34],[.24,.3],[.12,.19],[.05,.16],[0,.16]],n=new hi(t.map(([h,d])=>new de(h,d)),40),i=n.attributes.position;for(let h=0;h<i.count;h++){let d=i.getX(h),u=i.getY(h),p=i.getZ(h),f=-.04*Math.exp(-((d*4)**2))*Ie(p,.1,.7);i.setXYZ(h,d*1.04,u,p*.94+f)}n.computeVertexNormals();let s=Le("#4e0916"),a=Le("#9e1428"),o=Le("#c42a3b");r(Yn(n,(h,d,u)=>s.clone().lerp(a,dn(.48+d*.45+u*.22,0,1)).lerp(o,Ie(d,.05,.32)*.35)),{roughness:.16,clearcoat:.95,clearcoatRoughness:.06},[1,1,1],[0,0,0],"berry");let l=new sr([new b(0,.17,0),new b(.06,.52,-.04),new b(.22,.86,-.1)]),c=Yn(new Fr(l,12,.036,8,!1),(h,d)=>Le("#4f732c").lerp(Le("#6b8f38"),dn(d,0,1)));r(c,{roughness:.72},[1,1,1],[0,0,0],"leaf")}function vf(r,e,t,n,i){let s=new b(...e),a=new b(...t),o=new nn(i,n,s.distanceTo(a),10,4),l=o.attributes.position;for(let d=0;d<l.count;d++){let u=l.getX(d),p=l.getY(d),f=l.getZ(d),g=1+.07*Qt(Bi(f,u)*6);l.setXYZ(d,u*g,p,f*g)}o.computeVertexNormals();let c=Le("#b5c982"),h=Le("#62843a");Yn(o,(d,u,p)=>c.clone().lerp(h,dn(.22+Ve(Bi(p,d)*6)*.12+u*.42,0,1))),o.applyQuaternion(new Lt().setFromUnitVectors(new b(0,1,0),a.clone().sub(s).normalize())),o.translate(...s.add(a).multiplyScalar(.5).toArray()),r(Oi(o))}function Z1(r){let e=[],t=o=>e.push(Oi(o));vf(t,[.06,-.14,-.94],[.02,0,-.22],.175,.135);let n=[{at:[-.4,.04,.12],size:[.36,.32,.35],buds:28},{at:[.08,.17,.34],size:[.44,.39,.4],buds:42},{at:[.48,.02,.02],size:[.31,.27,.32],buds:22},{at:[-.1,-.04,.48],size:[.26,.23,.26],buds:18}],i=Le("#3a612a"),s=Le("#1c361a"),a=Le("#719442");for(let{at:o,size:l,buds:c}of n){vf(t,[.02,-.01,-.3],[o[0],o[1]-.09,o[2]],.102,.054);let h=new Et(1,36,20),d=h.attributes.position;for(let u=0;u<d.count;u++){let p=d.getX(u),f=d.getY(u),g=d.getZ(u),m=.95+.072*Ve(7*p+3*f)*Ve(7*g-2*p)+.036*Qt(18*p+9*g)*Ve(16*f-11*g)+.018*Ve(42*p)*Qt(34*g+15*f);d.setXYZ(u,p*m,f*m,g*m)}h.computeVertexNormals(),Yn(h,(u,p,f)=>i.clone().lerp(s,dn((.68-p)*.48,0,.72)).lerp(a,dn((p+.18)*.36+.16*Ve(u*15+f*9)*Qt(p*11-f*8),0,.68))),h.scale(...l).translate(...o),t(h);for(let u=0;u<c;u++){let p=.06+.9*(u+.5)/c,f=xf(Math.max(0,1-p*p)),g=f*Qt(u*Da),m=f*Ve(u*Da),v=.046+.02*Qt(u*2.7+o[0]),y=new Ai(v,1);Yn(y,(_,x)=>i.clone().lerp(a,dn(.28+p*.38+.14*Qt(u*2)+x*.35,0,1))),t(y.scale(1,.76,1).translate(o[0]+g*l[0]*.95,o[1]+p*l[1]*.97,o[2]+m*l[2]*.94))}}r(hr(e).rotateY(-2.26),{roughness:.88,sheen:.25,sheenColor:Le("#8db35c")},[1,1,1],[0,0,0],"floret")}function K1(r){let e=new sr([new b(-.62,-.01,-.27),new b(-.48,.05,.29),new b(-.05,.07,.55),new b(.4,.03,.36),new b(.54,-.04,-.16)]),t=96,n=new Fr(e,t,.265,20,!1),i=n.attributes.position,s=Le("#f7dfd0"),a=Le("#e26f48"),o=Le("#c43f26"),l=[];for(let g=0;g<i.count;g++){let m=Math.floor(g/21)/t,v=e.getPointAt(m),y=new b().fromBufferAttribute(i,g).sub(v),_=6.28*m+.32*m*m+.07*Qt(y.y*12),x=_-Math.floor(_),E=Ie(x,.04,.16)*(1-Ie(x,.2,.92)),S=Ie(x,.12,.32)*(1-Ie(x,.45,.72)),w=1-Ie(x,.02,.14)+Ie(x,.92,1),A=(1-.62*m)*(.9+.14*E)*(.22+.78*Ie(m,0,.06)),I=Ie(y.y,-.08,.18),O=s.clone().lerp(a,dn(.22+I*.68+E*.18,0,1)).lerp(o,dn(S*I*.68+w*.25+Ie(m,.82,1)*.28,0,.82));l.push(O.r,O.g,O.b),y.multiplyScalar(A).add(v),i.setXYZ(g,y.x,y.y,y.z)}n.computeVertexNormals(),n.setAttribute("color",new Re(l,3)),r(n,{roughness:.34,clearcoat:.52,clearcoatRoughness:.16},[1,1,1],[0,0,0],"shell");let c=e.getPointAt(1),h=e.getTangentAt(1),d=Bi(-h.x,-h.z),u=Le("#b83824"),p=Le("#ee8052"),f=[[-.04,.051],[-.11,-.08],[-.16,-.238],[-.088,-.37],[.031,-.4],[.132,-.3],[.12,-.145],[.052,.046]];for(let g of[-.72,0,.69]){let m=pr(f,(v,y)=>.03+.034*Ie(y,-.32,.03),(v,y,_)=>u.clone().lerp(p,.16+.5*_+.14*Qt(v*26)),void 0,36);m.rotateX(.24).rotateY(d+g).translate(c.x,c.y+(g===0?.013:0),c.z),r(m,{roughness:.36,clearcoat:.42},[1,1,1],[0,0,0],"shell")}}function J1(r){let e=[[-.76,-.38],[-.4,-.72],[.18,-.78],[.7,-.52],[.82,-.02],[.66,.44],[.18,.68],[-.4,.64],[-.78,.28]],t=Le("#265222"),n=Le("#c6e39b"),i=Le("#e9f5c8"),s=Le("#f7f4dc");r(pr(e,(a,o,l)=>(.22+.03*a)*(1-.14*Ie(l,.82,1)),(a,o,l,c)=>{let h=dr(a,o*1.06),d=Bi(o,a),u=.46+.08*Qt(d*3+.4),p=1-Ie(h,u-.1,u+.06),f=(d+bl)%(2*bl/3)-bl/3,g=Math.exp(-(((h-.26)/.085)**2)-(f/.26)**2)*Ie(h,.08,.18),m=c!=="cut"?.08*Qt(d*14):0,v=c==="cut"?Ie(l,.86,1)*.92:.95;return n.clone().lerp(i,p*.78).lerp(s,g*.75).lerp(t,v).multiplyScalar(1+m+xn(a,o)*.04)},(a,o)=>xn(a,o)*.004-.004*(1-Ie(dr(a,o),.35,.52))),{roughness:.28,clearcoat:.56,clearcoatRoughness:.14},[1,1,1],[0,0,0],"crisp")}function $1(r){let e=[[-.94,.06],[-.56,-.42],[-.02,-.64],[.56,-.54],[.88,-.16],[.58,.16],[.06,.34],[-.54,.26]],t=Le("#f6e6bc"),n=Le("#fff7dc"),i=Le("#b82528"),s=Le("#d96842");r(pr(e,(a,o)=>.14+.32*(1-Ie(o,-.55,.32)),(a,o,l,c)=>{let h=Ie(-o,.12,.48)*Ie(l,.84,1),d=i.clone().lerp(s,.32+.28*Ve(a*7+o*5)),p=c!=="cut"&&o<.12?.94:h*.88;return t.clone().lerp(n,(1-Ie(l,.15,.78))*.68).lerp(d,p).multiplyScalar(1+xn(a,o)*.04)},(a,o)=>xn(a,o)*.004),{roughness:.32,clearcoat:.48,clearcoatRoughness:.16},[1,1,1],[0,0,0],"crisp")}function Q1(r){let e=[[-.82,-.46],[-.1,-.64],[.68,-.34],[.62,.12],[.44,.58],[-.42,.64],[-.66,.22]],t=Le("#e87f1e"),n=Le("#f9b446"),i=Le("#294524"),s=Le("#58753e");r(pr(e,(a,o,l)=>.38*(1+.14*a-.14*Ie(l,.78,1)),(a,o,l,c)=>{let h=c!=="cut"&&o<-.1||c==="cut"&&Ie(l,.86,1)*Ie(-o,.15,.48)>.25,d=i.clone().lerp(s,Ie(Ve(a*14+o*9),.2,.8)*.55),u=h?c==="cut"?Ie(l,.86,1)*Ie(-o,.15,.48)*.9:.92:0;return t.clone().lerp(n,(1-Ie(l,.15,.75))*.62).lerp(d,u).multiplyScalar(1+xn(a,o)*.07)},(a,o)=>xn(a,o)*.009),{roughness:.64,clearcoat:.14,clearcoatRoughness:.35},[1,1,1],[0,0,0],"starchy")}function ev(r){let e=[[-.82,-.22],[-.48,-.54],[.2,-.58],[.74,-.26],[.68,.3],[.24,.54],[-.38,.48],[-.8,.24]],t=Le("#e58d2e"),n=Le("#f8c262"),i=Le("#782d38"),s=Le("#c46822");r(pr(e,(a,o,l)=>.42*(1+.1*a-.15*Ie(l,.78,1)),(a,o,l,c)=>{let h=c==="cut"?Ie(l,.87,1)*.82:.94,d=Ie(l,.55,.88)*.28;return t.clone().lerp(n,(1-Ie(l,.12,.7))*.68).lerp(s,d).lerp(i,h).multiplyScalar(1+xn(a,o)*.07)},(a,o)=>xn(a,o)*.008),{roughness:.56,clearcoat:.2,clearcoatRoughness:.3},[1,1,1],[0,0,0],"starchy")}function tv(r){let e=["#7b4b2f","#663d26","#8a5534","#72442a"],t=[],n=[[-.52,-.08,.2,.3],[.48,-.09,.18,.29],[.12,-.1,-.46,.31],[-.34,-.09,-.36,.28],[.54,-.08,-.28,.27],[-.06,-.08,.48,.29],[-.2,.13,-.06,.3],[.22,.12,.16,.28],[.04,.14,-.28,.26]];for(let[i,[s,a,o,l]]of n.entries()){let c=new Et(l,14,10),h=c.attributes.position;for(let u=0;u<h.count;u++){let p=h.getX(u),f=h.getY(u),g=h.getZ(u),m=Bi(g,p),v=dr(p,g)/l,y=1+.1*Qt(m*3+i)+.04*Ve(m*5),_=1-.22*Math.exp(-((v*2.4)**2)),x=1+.05*Ve(p*38+g*29);h.setXYZ(u,p*y*x,f*.54*_,g*y*x)}c.computeVertexNormals();let d=Le(e[i%e.length]);Yn(c,(u,p,f)=>d.clone().multiplyScalar(.92+.18*Ie(p,-.12,.12)+.1*xn(u*3,f*3))),c.rotateY(i*Da).rotateX(.15*Ve(i*2.1)).translate(s,a,o),t.push(Oi(c))}r(hr(t),{roughness:.88,clearcoat:.06,clearcoatRoughness:.55},[1,1,1],[0,0,0],"baked")}function nv(r){let e=[];for(let n=0;n<72;n++){let i=(n+.5)/72,s=.76*xf(i),a=n*Da,o=.24*(1-i*.88)+.05*Ve(n*4.7),l=Yn(new Et(1,8,6),(c,h)=>Le(n%5===0?"#ede4d0":"#fcf8ee").multiplyScalar(.95+.07*h));l.scale(.19,.085,.078).rotateZ(.35*Ve(n*3.1)).rotateX(.28*Qt(n*2.3)).rotateY(a*.85+n).translate(s*Qt(a),o-.1,s*Ve(a)*.88),e.push(Oi(l))}r(hr(e),{roughness:.28,clearcoat:.58,clearcoatRoughness:.16},[1,1,1],[0,0,0],"starch")}function iv(r){let e=[],t=Le("#3e6e24"),n=Le("#6fa33c"),i=Le("#8bb854");for(let[s,[a,o,l,c,h,d]]of[[-.34,-.06,-.08,.28,.06,.14],[-.04,.05,.04,.62,-.08,-.12],[.24,-.07,-.04,.95,.05,.11],[.12,-.05,.28,-.35,.04,-.1]].entries()){let u=new sr([new b(0,0,-.52),new b(d,.03,-.16),new b(d*.8,.02,.18),new b(0,-.01,.52)]),p=new Fr(u,18,.125,10,!1),f=p.attributes.position;for(let g=0;g<f.count;g++){let m=Math.floor(g/11)/18,v=u.getPointAt(m),y=new b().fromBufferAttribute(f,g).sub(v),_=Ie(m,0,.14)*(1-Ie(m,.86,1))*.75+.25,x=1+.14*Ve(m*bl*3.5);y.x*=.86*_*x,y.y*=1.05*_*x,f.setXYZ(g,v.x+y.x,v.y+y.y,v.z+y.z)}p.computeVertexNormals(),Yn(p,(g,m,v)=>t.clone().lerp(n,dn(.45+m*2.5+.12*Ve(v*11),0,1)).lerp(i,Ie(Ua(g),.08,.12)*.35)),p.rotateX(h).rotateY(c).translate(a,o,l),e.push(Oi(p))}r(hr(e),{roughness:.42,clearcoat:.34,clearcoatRoughness:.22},[1,1,1],[0,0,0],"pod")}function Ef(r,e){function t(n,i,s=[1,1,1],a=[0,0,0],o="crisp"){let l=G1(new wt({color:V1,vertexColors:!!n.attributes.color,...i}),o),c=new ke(n,l);return c.scale.set(...s),c.position.set(...a),c.castShadow=!0,c.receiveShadow=!0,e.add(c),c}bf[r]?W1(t,r):Sf[r]?X1(t,r):r==="blueberry"||r==="cherry"?Y1(t,r==="blueberry"):r==="strawberry"?j1(t):r==="broccoli"?Z1(t):r==="shrimp"?K1(t):r==="cucumber"?J1(t):r==="apple"?$1(t):r==="pumpkin"?Q1(t):r==="sweetpotato"?ev(t):r==="kibble"?tv(t):r==="rice"?nv(t):r==="greenbean"&&iv(t)}var Zn=.004,rv=.04,Uu=[[0,0],[2,-2],[-2,2],[3,1],[-3,-1],[1,3],[-3,-2],[3,-2],[-2,3],[0,-3],[0,3],[4,0],[-4,0]],Du=[[0,0,0],[-.14,.31,.11],[.12,-.25,-.1]],Oa=320,Ba=(r,e)=>r*128+e,sv=8;function av(r,e){let t=new Map,n=new Ue().makeRotationFromEuler(e);n.scale(new b().setScalar(r.scale));let i=new Ue,s=new b;for(let a of r.shape.children){a.updateMatrix(),i.multiplyMatrices(n,a.matrix);let o=a.geometry.attributes.position,l=Array.from({length:o.count},(d,u)=>s.fromBufferAttribute(o,u).applyMatrix4(i).toArray()),c=a.geometry.index?.array,h=c?.length??l.length;for(let d=0;d<h;d+=3){let[u,p,f]=l[c?c[d]:d],[g,m,v]=l[c?c[d+1]:d+1],[y,_,x]=l[c?c[d+2]:d+2],E=g-u,S=v-f,w=y-u,A=x-f,I=E*A-S*w;if(Math.abs(I)<1e-10)continue;let O=Math.ceil(Math.min(u,g,y)/Zn),V=Math.floor(Math.max(u,g,y)/Zn),k=Math.ceil(Math.min(f,v,x)/Zn),D=Math.floor(Math.max(f,v,x)/Zn);for(let B=O;B<=V;B++)for(let H=k;H<=D;H++){let Y=B*Zn-u,te=H*Zn-f,ie=(Y*A-te*w)/I,ce=(E*te-S*Y)/I;if(ie<-1e-4||ce<-1e-4||ie+ce>1.0001)continue;let ne=p+ie*(m-p)+ce*(_-p),$=Ba(B,H),N=t.get($);N?(N.low=Math.min(N.low,ne),N.high=Math.max(N.high,ne)):t.set($,{x:B,z:H,low:ne,high:ne})}}}return[...t.values()]}function ov(r,e){let t=[],n=[],i=[],s=new Map,{x:a,z:o,height:l,contacts:c}=r;for(let{sample:u,contactHeight:p,height:f}of c){let g=l-p;g>=.011||(s.set(Ba(u.x,u.z),{index:t.length/3,receiver:f}),t.push(e.x+(a+u.x)*Zn,f+6e-4,e.z+(o+u.z)*Zn),n.push(.19,.15,.11,.24*(1-Qe.smoothstep(g,5e-4,.011))))}for(let{sample:u,ceramic:p}of c){let f=[[0,0],[0,1],[1,1],[1,0]].map(([x,E])=>s.get(Ba(u.x+x,u.z+E)));if(f.some(x=>!x))continue;let g=f.map(x=>x.receiver);if(Math.max(...g)-Math.min(...g)>(p?.005:.003))continue;let[m,v,y,_]=f.map(x=>x.index);i.push(m,v,y,m,y,_)}let h=new dt;h.setAttribute("position",new Re(t,3)),h.setAttribute("color",new Re(n,4)),h.setIndex(i);let d=new Nt({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1});return new ke(h,d)}function wf(r,e,t,n,i){let s=i,a=[],o=new Map;function l(u,p){if(a.length>=sv)return!1;let f=e(u);if(!f)return!1;let g=new Map,m=new Set;for(let E of a)for(let S of E.profile){let w=Ba(E.x+S.x,E.z+S.z);g.set(w,Math.max(g.get(w)??-1/0,E.position.y+S.high)),E.name==="blueberry"&&Math.hypot(S.x,S.z)<=2.5&&m.add(w)}let v;for(let E=0;E<Du.length;E++){let S=(a.length+E)%Du.length,[w,A,I]=Du[S],O=new un(n.x+w,n.y+A,n.z+I),V=u+S;o.has(V)||o.set(V,av(f,O));let k=o.get(V),D=Math.min(...k.map(B=>B.low));for(let B=0;B<Uu.length;B++){let[H,Y]=Uu[(a.length+B)%Uu.length],te=-1/0,ie=[],ce=!1;for(let G of k){let U=Zn*Math.hypot(H+G.x,Y+G.z);if(U>rv){te=1/0;break}let F=Ba(H+G.x,Y+G.z),W=s+Math.max(0,U-.033)*1.45,M=Math.max(W,g.get(F)??-1/0),L=M-G.low;te=Math.max(te,L),ie.push({sample:G,contactHeight:L,height:M,ceramic:M===W}),ce||=m.has(F)}if(!Number.isFinite(te))continue;let ne=ie.filter(G=>te-G.contactHeight<.0027),$=ne.reduce((G,{sample:U})=>G+U.x,0)/ne.length,N=ne.reduce((G,{sample:U})=>G+U.z,0)/ne.length,le=Zn*Math.hypot($,N),ue=ne.filter(G=>G.ceramic).length/ne.length,ae=u==="blueberry"&&H+Y>9,P=(1-ue)*(u==="shrimp"?.011:.005),R=te+D+le*.24+(ce?.024:0)+P-(ae?.006:0);if((!v||R<v.score-8e-4)&&(v={x:H,z:Y,height:te,score:R,profile:k,restingRotation:O,contacts:ie}),!a.length&&ue===1&&(u!=="blueberry"||ae)&&le<.007)break}}if(!v)return!1;let y=new b(t.x+v.x*Zn,v.height,t.z+v.z*Zn),_=f.shape.clone(!0);_.visible=!0,_.scale.setScalar(f.scale),_.rotation.copy(v.restingRotation),_.position.copy(y),_.position.y+=.064;let x=ov(v,t);return x.visible=!1,r.add(_,x),a.push({name:u,mesh:_,shadow:x,position:y,profile:v.profile,x:v.x,z:v.z,droppedAt:p,baseScale:f.scale,eating:!1}),!0}function c(u,p){for(let f of a){if(f.shadow.visible=f.mesh.visible,!f.mesh.visible)continue;let g=u-f.droppedAt,m=p?1:Qe.clamp(g/Oa,0,1);if(f.mesh.position.y=f.position.y+.064*(1-m**2),f.shadow.material.opacity=Qe.smoothstep(m,.88,1),!p&&g>=Oa&&g<Oa+220){let v=(g-Oa)/220,y=Math.sin(v*Math.PI*2)*(1-v)*.12;f.mesh.scale.set(f.baseScale*(1+y*.65),f.baseScale*(1-y),f.baseScale*(1+y*.65))}else f.mesh.scale.setScalar(f.baseScale)}}let h=t.z;function d(u,p=h){let f=u-s,g=p-h;if(!(Math.abs(f)<1e-6&&Math.abs(g)<1e-6)){s=u,h=p;for(let m of a)m.position.y+=f,m.position.z+=g,m.mesh.position.y+=f,m.mesh.position.z+=g,m.shadow.position.y+=f,m.shadow.position.z+=g}}return{add:l,draw:c,setFloorY:d,size:()=>a.length,next:()=>{for(let u=a.length-1;u>=0;u--)if(!a[u].eating)return a[u];return null},remove(u){let p=a.indexOf(u);p!==-1&&(r.remove(u.mesh,u.shadow),u.shadow.geometry.dispose(),u.shadow.material.dispose(),a.splice(p,1))},settledAt:(u=a.at(-1))=>(u?.droppedAt??0)+Oa}}var Fa=[{id:"carrot",zh:"\u80E1\u841D\u535C",en:"Carrot",category:"crisp",sound:"crisp",heart:"#e3883e"},{id:"chicken",zh:"\u719F\u9E21\u8089",en:"Chicken",category:"meat",sound:"soft",heart:"#d9635f"},{id:"blueberry",zh:"\u84DD\u8393",en:"Blueberry",category:"tangy",sound:"soft",heart:"#6f7cc4"},{id:"broccoli",zh:"\u897F\u5170\u82B1",en:"Broccoli",category:"veggie",sound:"crisp",heart:"#6ca058"},{id:"kibble",zh:"\u72D7\u7CAE",en:"Kibble",category:"crisp",sound:"crisp",heart:"#c8834b"},{id:"pumpkin",zh:"\u719F\u5357\u74DC",en:"Pumpkin",category:"soft",sound:"soft",heart:"#e39638"},{id:"strawberry",zh:"\u8349\u8393",en:"Strawberry",category:"tangy",sound:"soft",heart:"#de5b6d"},{id:"cucumber",zh:"\u9EC4\u74DC",en:"Cucumber",category:"crisp",sound:"crisp",heart:"#6da86b"},{id:"apple",zh:"\u53BB\u6838\u82F9\u679C",en:"Apple",category:"crisp",sound:"crisp",heart:"#d95f5b"},{id:"steak",zh:"\u53BB\u9AA8\u719F\u725B\u8089",en:"Beef",category:"meat",sound:"soft",heart:"#cf5353"},{id:"sweetpotato",zh:"\u719F\u7EA2\u85AF",en:"Sweet Potato",category:"soft",sound:"soft",heart:"#d68249"},{id:"greenbean",zh:"\u719F\u56DB\u5B63\u8C46",en:"Green Bean",category:"veggie",sound:"crisp",heart:"#6fa25a"},{id:"radish",zh:"\u767D\u841D\u535C",en:"Radish",category:"crisp",sound:"crisp",heart:"#c48f6e"},{id:"pork",zh:"\u53BB\u9AA8\u719F\u732A\u8089",en:"Pork",category:"meat",sound:"soft",heart:"#d46662"},{id:"rice",zh:"\u767D\u7C73\u996D",en:"Rice",category:"soft",sound:"soft",heart:"#cf9b5a"},{id:"lamb",zh:"\u53BB\u9AA8\u719F\u7F8A\u8089",en:"Lamb",category:"meat",sound:"soft",heart:"#cf5b58"}],Ou=new Map(Fa.map(r=>[r.id,r]));function Tf(r){return Ou.get(r)??Fa[0]}function Bu(r){return Ou.get(r)?.category??"soft"}function Af(r){return Ou.get(r)?.sound==="crisp"}var lv=3390,Cn=Qe.smoothstep,Rf={pumpkin(r,e){e(r,new Et(1,32,20,0,Math.PI*1.45),"#345324",[1.04,.6,.79],[0,-.1,-.015]),e(r,new Et(1,32,20,0,Math.PI*1.45),"#e89121",[.95,.57,.77])},carrot(r,e){let t=e(r,new nn(.83,.82,.27,36),"#ed6718",[1,1,1]);t.rotation.x=.93,e(r,new nn(.31,.31,.015,28),"#ffa13b",[1,1,1],[0,.08,.112]).rotation.copy(t.rotation)},chicken(r,e){let t=e(r,new Et(1,28,20),"#e6bd8e",[.95,.49,.7]);t.rotation.z=.23,e(r,new Et(1,24,14),"#f2dabe",[.77,.33,.68],[.1,-.06,.1])},broccoli(r,e){let t=e(r,new nn(.23,.19,1.08,12),"#86a94b",[1,1,1],[.02,-.27,0]);t.rotation.z=-.14;for(let n=0;n<37;n++){let i=n*2.39996,s=Math.sqrt(n/37);e(r,new Ai(.22,1),["#367129","#4a8128","#275223"][n%3],[1,1,1],[Math.cos(i)*s*.6,.18+(1-s*s)*.4,Math.sin(i)*s*.48])}},sweetpotato(r,e){let t=e(r,new Ai(1,1),"#985747",[1.02,.65,.72],[-.08,-.03,0]);t.rotation.z=-.26;let n=e(r,new Ai(1,1),"#eeb044",[.66,.58,.55],[.34,.05,.23]);n.rotation.z=-.26},blueberry(r,e){for(let[t,n,i,s]of[[-.4,-.08,.1,.49],[.45,-.1,.12,.48],[.02,.37,-.19,.5]]){e(r,new Et(s,24,18),"#334760",[1,.9,1],[t,n,i]);let a=e(r,new Ri(s*.25,.027,7,18),"#172b3d",[1,1,1],[t,n+.18,i+s*.86]);a.rotation.x=-.42}}};function cv(r,e,t,n,i,s,a){let o=n==="retriever",l=new Ho({canvas:r,alpha:!0,antialias:!0});l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65)),l.outputColorSpace=yt,l.toneMapping=Rp,l.toneMappingExposure=1.02,l.shadowMap.enabled=!0,l.shadowMap.type=o?Tp:Ap;let c=new Vo,h=new qt(35,1,.04,10);s?h.position.set(.918,.425,.556):t?h.position.set(.7,.365,.86):h.position.set(.182,.456,1.046);let d=new b(-.052,.184,.09),u=h.position.clone().sub(d);h.lookAt(d);function p(T){h.position.copy(u).applyAxisAngle(h.up,Qe.degToRad(T)).add(d),h.lookAt(d),h.updateMatrixWorld()}let f=$p(c,t||s?.26:void 0,o,s),{bowl:g}=f,m={retriever:{elevation:.152,z:.228},black:{elevation:.152,z:.228},shiba:{elevation:.13,z:.216}};s&&f.setElevation(m.retriever.elevation,m.retriever.z);let v=new b,y=new b,_=new cl,x=new de,E=new b;function S(T,z){return z==="shiba"?T.z>.176&&T.y>.255&&T.y<.338&&Math.abs(T.x+.086)<.034?"nose":T.y>.322&&T.z>.085&&T.z<.175&&Math.abs(T.x+.086)>.026?"ear":T.y>.268&&T.z>.075?"head":"body":T.z>.174&&T.y>.285&&T.y<.388&&Math.abs(T.x+.08)<.038?"nose":T.y>.275&&T.z>.052&&T.z<.162&&Math.abs(T.x+.08)>.046?"ear":T.y>.312&&T.z>.072?"head":"body"}function w(T,z,q,X="retriever"){let J=r.getBoundingClientRect();if(!J.width||!J.height||z<J.left||z>J.right||q<J.top||q>J.bottom)return null;x.set((z-J.left)/J.width*2-1,1-(q-J.top)/J.height*2),_.setFromCamera(x,h);let re=_.intersectObject(T,!1)[0];if(!re?.barycoord)return null;let fe=_.intersectObject(f.bowlMesh,!1)[0];if(fe&&fe.distance<re.distance)return null;let{face:ye,barycoord:be}=re,xe=T.geometry.attributes.position,Me=new b().fromBufferAttribute(xe,ye.a).multiplyScalar(be.x).addScaledVector(E.fromBufferAttribute(xe,ye.b),be.y).addScaledVector(E.fromBufferAttribute(xe,ye.c),be.z);return{point:Me,zone:S(Me,X)}}function A(T,z){let q=r.getBoundingClientRect();return!q.width||!q.height||T<q.left||T>q.right||z<q.top||z>q.bottom?null:(x.set((T-q.left)/q.width*2-1,1-(z-q.top)/q.height*2),_.setFromCamera(x,h),_.intersectObject(f.bowlMesh,!1).length>0?"bowl":_.ray.direction.y<-.08?"floor":null)}function I(){let T=r.getBoundingClientRect();return!T.width||!T.height?null:(v.copy(g).project(h),y.setFromMatrixColumn(h.matrixWorld,0).multiplyScalar(f.bowlRadius).add(g).project(h),{x:T.left+(v.x+1)*T.width/2,y:T.top+(1-v.y)*T.height/2,radius:Math.abs(y.x-v.x)*T.width/2})}let O={room:null,floor:null},V=s&&!i?hv(c,O):t||s?Promise.resolve():uv(e),k=new sl(s?"#fffaf4":"#e9eff9",s?"#dfd2c0":"#9f978e",s?1.28:1.17);c.add(k);let D=new Li("#fff8ed",s?.85:1.71);s&&!i?D.position.set(.12,1.19,-.79):D.position.set(-.8,1.19,.42),D.target.position.set(-.04,.01,.1),D.castShadow=!0,D.shadow.mapSize.set(1024,1024),o&&(D.shadow.radius=3.5),D.shadow.camera.left=-.59,D.shadow.camera.right=.59,D.shadow.camera.top=.6,D.shadow.camera.bottom=-.62,D.shadow.camera.near=.1,D.shadow.camera.far=3,D.shadow.normalBias=.003,D.shadow.bias=-13e-5,c.add(D,D.target);let B=new Li(s?"#fff5e6":"#f4f6ff",s?.7:.44);s?B.position.set(.83,.64,.87):B.position.set(.68,.65,.93),c.add(B);let H=s?new Li("#fff4e4",.4):null;H&&(H.castShadow=!1,H.position.set(-1.15,.52,.95),c.add(H));let Y=s?new Li("#c49664",0):null;Y&&(Y.castShadow=!1,Y.position.set(-.18,-.42,1.15),c.add(Y));let te=s?.45:.49,ie=-1.28,ce="retriever",ne=0,$=new Ee("#ffffff"),N=new Ee("#ffcca3"),le=new Ee("#6a6c8e"),ue=new Ee("#dacbb3"),ae=new Ee("#c29f7e"),P=new Ee("#686375"),R=new Ee("#fff8ed"),G=new Ee("#ffb978"),U=new Ee("#ffd3a6"),F=new Ee("#8e96b8"),W=new Ee("#5a4b3f"),M=new Ee;function L(){if(!s)return;let T=ce==="black",z=Qe.clamp(ne,0,1),q=Math.min(1,z*1.6),X=Math.max(0,(z-.35)/.65),J=M.set(T?"#f6f7fa":"#fffaf4");k.color.copy(J).lerp(F,X*.72),k.groundColor.set(T?"#a67d52":"#dfd2c0").lerp(W,z*.65),k.intensity=(T?1.9:1.28)*(1-.42*z),D.color.copy(R).lerp(G,q*.85).lerp(U,X*.5),D.intensity=(T?.92:.85)*(1-.48*z),B.color.set("#fff5e6").lerp(G,z*.45),B.intensity=(T?.88:.7)*(1-.36*z),H&&(H.intensity=(T?1.55:.4)*(1-.45*z)),Y&&(Y.intensity=(T?.58:0)*(1-.35*z)),te=(T?.68:.45)*(1-.52*z),ie=T?-.55:-1.28,c.environment&&(c.environmentIntensity=te),c.environmentRotation.y=ie,l.toneMappingExposure=1.02-.18*z,O.room&&O.room.material.color.copy($).lerp(N,q*.65).lerp(le,X*.75),O.floor&&O.floor.material.color.copy(ue).lerp(ae,q*.55).lerp(P,X*.7)}function Z(T){ce=T,L()}function oe(T){let z=Qe.clamp(T,0,1);Math.abs(z-ne)<.002||(ne=z,L())}function K(T){T.mapping=da,c.environment=T,c.environmentIntensity=te,c.environmentRotation.y=ie}let he=new vl().loadAsync(wn(s?"blinds-512.hdr":"blinds.hdr")).then(T=>{let z=T.image.data,{fromHalfFloat:q,toHalfFloat:X}=Ni;for(let J=0;J<z.length;J+=4){let re=q(z[J]),fe=q(z[J+1]),ye=q(z[J+2]),be=.2126*re+.7152*fe+.0722*ye;z[J]=X(Qe.lerp(re,be,.73)),z[J+1]=X(Qe.lerp(fe,be,.73)),z[J+2]=X(Qe.lerp(ye,be,.73))}K(T)}).catch(()=>new gl().loadAsync(wn("royal_esplanade.hdr.jpg")).then(K).catch(()=>{})),ee=new Ot;c.add(ee);function se(T,z,q,X,J=[0,0,0]){let re=new ke(z,new Ut({color:q,roughness:.63}));return re.scale.set(...X),re.position.set(...J),re.castShadow=!0,re.receiveShadow=!0,T.add(re),re}let ge=new Map,_e=new hn,ve=new b,pe=s?new un(.08,.35,-.08):o?new un(1.06,.06,-.04):new un(.28,.42,-.11),Se=new Set(o?yf.map(([T])=>T):t?[t]:Object.keys(Rf));function We(T){if(!Se.has(T))return null;if(ge.has(T))return ge.get(T);let z=new Ot;o?Ef(T,z):Rf[T](z,se),_e.setFromObject(z,!0).getSize(ve);let q=s?_f[T]*.74/Math.max(ve.x,ve.z):o?Math.min(.0165,.0065/ve.y):.018;z.rotation.copy(pe),_e.setFromObject(z,!0);let X={shape:z,scale:q,baseMinY:_e.min.y*q};return z.rotation.set(0,0,0),ge.set(T,X),X}ee.visible=!1;function me(){let{width:T,height:z}=e.getBoundingClientRect();!T||!z||(l.setSize(T,z,!1),h.aspect=T/z,h.fov=t||s?Math.min(58,(n==="retriever"?34.8:37.5)/Math.min(h.aspect,1.24)):Qe.clamp(31.5/Math.sqrt(h.aspect),25,43),h.updateProjectionMatrix(),h.updateMatrixWorld(),a())}let Ke=new b,Je=new b,ht=new b,Ae=g.clone().add(new b(.022,0,-.023)),Pe=new b,tt=new Lt,zt=new Lt,kt=new b,we=new b,Oe=s?wf(c,We,g,pe,f.bowlFloor):null;function Xe(T){if(!s)return;let z=m[T]??m.retriever;f.setElevation(z.elevation,z.z),Oe?.setFloorY(f.bowlFloor,z.z)}function j(T){let z=e.getBoundingClientRect(),q=(T.left+T.width/2-z.left)/z.width*2-1,X=(T.top+T.height/3-z.top)/z.height*2-1;Ke.set(q,-Math.min(X,1.1),-.2).unproject(h),Je.set(q,-Math.min(X,1.1),1).unproject(h);let J=(.73-Ke.z)/(Je.z-Ke.z);ht.copy(Ke).lerp(Je,J)}function Be(T){return!T||!o?null:T.piece?T.piece.position:(Ae.y=f.bowlFloor-We(T.name).baseMinY,Ae)}let st=null,ze=t;function Xt(T,z,q,X){let J=o?ui.hide:qn+.13;T&&!T.piece&&(ze=o&&z>=J&&!T.gripped?T.name:null);let re=T?.piece;if(ee.visible=re?!!T.gripped&&z<J:!!ze||!!T&&z<J,!ee.visible&&!(re&&z>=ui.grip&&z<J))return;let fe=T?.name??ze,ye=We(fe);st!==ye.shape&&(st&&ee.remove(st),st=ye.shape,ee.add(st));let xe=t||re?1:Qe.clamp((z-.045)/(.5-.045),0,1),Me=re?.position??Ae;re||(Ae.y=f.bowlFloor-ye.baseMinY),ee.position.copy(ht).lerp(Me,xe),ee.rotation.copy(re?re.mesh.rotation:pe);let Ne=ye.scale;if(o&&t&&T&&z<.28&&!q){let je=Qe.clamp(z/.28,0,1);ee.position.y+=.055*(1-je**2)}if(!q&&xe<1&&(ee.position.y+=.085*4*xe*(1-xe),ee.rotation.x-=.65*(1-xe),ee.rotation.z+=.38*(1-xe)),o&&T&&z>=ui.grip){let{grip:je,lift:qe,tuck:at,hide:$e}=ui;if(!T.gripped&&z<=qe+.034&&z>=je&&(X.gripPosition(we),we.distanceToSquared(Me)<.024**2&&(X.skull.worldToLocal(Pe.copy(Me)),X.skull.getWorldQuaternion(zt).invert(),tt.multiplyQuaternions(zt,ee.quaternion),T.gripped=!0,re&&(re.mesh.visible=!1,re.shadow.visible=!1,ee.visible=!0))),T.gripped){let Ge=Cn(z,re?at-.035:at,$e);kt.copy(Pe),re&&(kt.x-=.012*Ge,Ne*=1-Cn(z,at-.01,$e-.025)*.8),kt.z-=(re?.032:.027)*Ge,kt.y+=.003*Ge,ee.position.copy(X.skull.localToWorld(kt)),ee.quaternion.multiplyQuaternions(X.skull.getWorldQuaternion(zt),tt)}}else if(!o&&z>=qn){let je=Cn(z,qn,qn+.07);X.mouthPosition(we),ee.position.lerp(we,je),ee.position.y+=.004*Math.sin(Math.PI*je),Ne*=1-Cn(z,qn+.045,J)}ee.scale.setScalar(Ne)}let At=Promise.all([Ml(o,i,s),V,he]).then(([T])=>(T.mesh.position.y=.01,c.add(T.mesh),L(),T)),ft,it;function et(T){return T==="retriever"?At:T==="black"?(it??=Ml(!0,i,s,!1,!1,!0).catch(z=>{throw it=null,z}),it):(ft??=Ml(!0,i,s,!0).catch(z=>{throw ft=null,z}),ft)}let ut=new Ot;c.add(ut);function Kt(){let T=new Ot,z=document.createElement("canvas");z.width=z.height=256;let q=z.getContext("2d");q.fillStyle="#f6e7cc",q.fillRect(0,0,256,256);for(let be=0;be<256;be+=6)for(let xe=0;xe<256;xe+=6)q.fillStyle=(xe+be)%12===0?"rgba(205,178,142,0.34)":"rgba(255,248,236,0.30)",q.fillRect(xe,be,3,3);q.fillStyle="#dc7e56",q.fillRect(0,174,256,24),q.fillStyle="#ecad88",q.fillRect(0,160,256,8),q.fillRect(0,203,256,8),q.strokeStyle="rgba(182,140,98,0.45)",q.lineWidth=3,q.setLineDash([8,6]),q.strokeRect(10,10,236,236);let X=new rr(z);X.colorSpace=yt;let J=new Ut({map:X,roughness:.92,metalness:0}),re=(be,xe,Me,Ne)=>{let je=new nr(be,xe,Me,10,8,2),qe=je.attributes.position;for(let $e=0;$e<qe.count;$e++){let Ge=qe.getX($e),mt=qe.getY($e),bt=qe.getZ($e),Ze=Ge/(be*.5),He=mt/(xe*.5),tn=Math.max(0,1-(Ze*Ze+He*He)*.28);bt*=.55+.55*tn,bt+=Math.cos(Ze*Math.PI*.5)*Ne+Math.sin(He*Math.PI*.5)*.003,qe.setXYZ($e,Ge,mt,bt)}je.computeVertexNormals();let at=new ke(je,J);return at.castShadow=!0,at},fe=re(.07,.054,.014,.006),ye=re(.066,.052,.012,.003);return ye.position.set(.003,.005,-.009),ye.rotation.z=-.07,T.add(fe,ye),T.visible=!1,c.add(T),T}function Pn(){let T=new Ot,z=new Ut({color:"#c88b4e",roughness:.54,metalness:0}),q=new Ut({color:"#8f592a",roughness:.62,metalness:0}),X=new Ut({color:"#f6ead7",roughness:.82,metalness:0}),J=new Ut({color:"#fff4e0",roughness:.55,metalness:0}),re=new ke(new nn(.03,.032,.012,24),z);re.scale.set(1,1,1.38),re.castShadow=!0;let fe=new ke(new Et(.03,20,12,0,Math.PI*2,0,Math.PI*.5),z);fe.scale.set(1,.36,1.38),fe.position.y=.005,fe.castShadow=!0;let ye=new ke(new nn(.025,.025,.005,20),X);ye.scale.set(1,1,1.32),ye.position.y=-.007;let be=new nn(.0016,.0014,.014,7),xe=new Et(.002,7,6);for(let qe=-2;qe<=2;qe++)for(let at=-3;at<=3;at++){let $e=qe*.0095,Ge=at*.0102;if(($e/.022)**2+(Ge/.031)**2>1)continue;let mt=new ke(be,q);mt.position.set($e,-.015,Ge);let bt=new ke(xe,J);bt.position.set($e,-.022,Ge),T.add(mt,bt)}let Me=new ke(new wa(.0078,.064,8,14),z);Me.rotation.x=Math.PI/2,Me.position.set(0,.002,-.068),Me.castShadow=!0;let Ne=new ke(new Ri(.0088,.0022,8,16),q);Ne.position.set(0,.002,-.038);let je=new ke(new Ri(.0042,.0015,8,14),q);return je.rotation.x=Math.PI/2,je.position.set(0,.008,-.095),T.add(re,fe,ye,Me,Ne,je),T.scale.setScalar(.86),T.visible=!1,c.add(T),T}let Ye=Kt(),jt=Pn(),pn=new b;function Fn(T,z,q,X){if(T!==null&&T<=1.32&&q){let J=Cn(T,0,.18),re=1-Cn(T,1.02,1.3),fe=J*re;if(Ye.visible=fe>.02,Ye.visible){q.mouthPosition(pn);let ye=Math.sin(T*13.5);Ye.position.set(pn.x+.006+ye*.03,pn.y-.002+Math.cos(T*27)*.005,pn.z+.034+(1-fe)*.065),Ye.rotation.set(-.1,.42+ye*.18,ye*.24),Ye.scale.setScalar(.55+.45*fe)}}else Ye.visible=!1;if(z!==null&&z<=2.24){let J=Cn(z,0,.2),re=1-Cn(z,1.9,2.22),fe=J*re;if(jt.visible=fe>.02,jt.visible){let ye=X==="shiba",be=ye?.378:.424,xe=z*1.42%1,Me=xe<.74?Cn(xe,0,.74):1-Cn(xe,.74,1),Ne=xe<.74?0:Math.sin((xe-.74)/.26*Math.PI)*.026;jt.position.set(-.048+Me*.026+(1-fe)*.045,be+.012-Me*(ye?.085:.112)+Ne+(1-fe)*.055,.096-Me*.118),jt.rotation.set(-.26-Me*.28,-.28-Me*.12,-.42-Me*.18),jt.scale.setScalar(.52+.36*fe)}}else jt.visible=!1}let rn={};function sn(T){if(rn[T])return rn[T];let z=document.createElement("canvas");z.width=z.height=64;let q=z.getContext("2d");if(q.clearRect(0,0,64,64),T==="crumb")q.fillStyle="#f2d39c",q.beginPath(),q.arc(32,32,18,0,Math.PI*2),q.fill();else if(T==="water"){let J=q.createRadialGradient(26,24,4,32,32,22);J.addColorStop(0,"rgba(255,255,255,.95)"),J.addColorStop(.55,"rgba(164,224,248,.85)"),J.addColorStop(1,"rgba(130,206,242,0)"),q.fillStyle=J,q.beginPath(),q.arc(32,32,22,0,Math.PI*2),q.fill()}else if(T==="sparkle"){q.fillStyle="#fff3b8",q.beginPath();for(let J=0;J<8;J++){let re=J%2===0?26:9,fe=J*Math.PI/4,ye=32+Math.cos(fe)*re,be=32+Math.sin(fe)*re;J===0?q.moveTo(ye,be):q.lineTo(ye,be)}q.closePath(),q.fill()}else q.fillStyle="#ffffff",q.beginPath(),q.moveTo(32,50),q.bezierCurveTo(10,36,10,14,24,14),q.bezierCurveTo(30,14,32,20,32,22),q.bezierCurveTo(32,20,34,14,40,14),q.bezierCurveTo(54,14,54,36,32,50),q.fill();let X=new rr(z);return X.colorSpace=yt,rn[T]=X,X}let Ht=[];function zn(T,z,q="#e3883e",X=6){let J=sn(T),re=performance.now();for(let fe=0;fe<X;fe++){if(Ht.length>=24){let je=Ht.shift();ut.remove(je.sprite),je.sprite.material.dispose()}let ye=new _a({map:J,color:q,transparent:!0,opacity:.92,depthWrite:!1}),be=new Go(ye),xe=T==="crumb"?.012+Math.random()*.009:T==="water"?.016+Math.random()*.011:T==="heart"?.034+Math.random()*.014:.022+Math.random()*.014;be.scale.setScalar(xe),be.position.copy(z),be.position.x+=(Math.random()-.5)*.045,be.position.y+=(Math.random()-.5)*.025,be.position.z+=(Math.random()-.5)*.045,ut.add(be);let Me=T==="crumb"||T==="water"?.1+Math.random()*.1:.14+Math.random()*.09,Ne=T==="crumb"||T==="water"?-.52:-.04;Ht.push({sprite:be,vx:(Math.random()-.5)*(T==="crumb"||T==="water"?.16:.08),vy:Me,vz:(Math.random()-.5)*(T==="crumb"||T==="water"?.16:.08),gravity:Ne,baseSize:xe,born:re,life:T==="crumb"||T==="water"?560:1050})}}function Tt(T,z){for(let q=Ht.length-1;q>=0;q--){let X=Ht[q],J=(T-X.born)/X.life;if(J>=1){ut.remove(X.sprite),X.sprite.material.dispose(),Ht.splice(q,1);continue}X.vy+=X.gravity*z,X.sprite.position.x+=X.vx*z,X.sprite.position.y+=X.vy*z,X.sprite.position.z+=X.vz*z;let re=J<.18?J/.18:1-(J-.18)/.82;X.sprite.material.opacity=Math.max(0,re*.92),X.sprite.scale.setScalar(X.baseSize*(1-J*.35))}}function C(){let T=r.getBoundingClientRect();return!T.width||!T.height?null:(v.set(-.08,.31,.16).project(h),{x:T.left+(v.x+1)*T.width/2,y:T.top+(1-v.y)*T.height/2})}return new ResizeObserver(me).observe(e),me(),{renderer:l,world:c,camera:h,puppy:At,loadBreed:et,setBreedLighting:Z,setDaylight:oe,setBreedBowl:Xe,itemPosition:j,foodTarget:Be,animateFood:Xt,kitchen:f,pile:Oe,setViewYaw:p,bowlScreenPosition:I,dogScreenPosition:C,pickCoat:w,hitBowlOrFloor:A,spawnParticles:zn,updateParticles:Tt,updateCareProps:Fn,combProp:jt,activeParticles:Ht}}async function hv(r,e){let t=new Ls,[n,i]=await Promise.all([t.loadAsync(wn("lebombo-room.webp")).catch(()=>null),t.loadAsync(wn("wood-floor.webp")).catch(()=>null)]);if(n){n.colorSpace=yt,n.anisotropy=4;let s=1.36,a=new yl(n,s,6.8,112);a.position.y=s,a.rotation.y=-3.03,a.material.toneMapped=!1,a.renderOrder=-1,r.add(a),e&&(e.room=a)}if(i){i.colorSpace=yt,i.wrapS=i.wrapT=Un,i.anisotropy=8,i.repeat.set(3.8/1.7,3.8/1.7);let s=new ke(new ci(3.8,3.8),new Nt({map:i,color:"#dacbb3",transparent:!0,depthWrite:!1,toneMapped:!1}));s.material.onBeforeCompile=a=>{a.vertexShader=`varying vec2 floorPosition;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
floorPosition = position.xy;`),a.fragmentShader=`varying vec2 floorPosition;
`+a.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
diffuseColor.a *= 1.0 - smoothstep(0.63, 1.72, length(floorPosition));`)},s.rotation.x=-Math.PI/2,s.position.y=.002,s.renderOrder=-1,r.add(s),e&&(e.floor=s)}}function uv(r){let e=new Image;return e.src=wn("kitchen.webp"),e.decode().then(()=>{r.style.backgroundImage='url("'+e.src+'")'}).catch(()=>{})}function Cf(r,{presetFood:e=null,dog:t="bernese",clay:n=!1,meal:i=!1,onBiteSound:s}={}){let a=t==="retriever"?ui.duration:lv,o=r.querySelector("canvas"),l=r.querySelector(".plate"),c=matchMedia("(prefers-reduced-motion: reduce)"),h=null,d=null,u=!1,p=0,f=0,g=null,m=null,v=null,y=null,_=null,x=null,E=null,S=null,w=-1,A=null,I=null,O=-1,V=!1,k="retriever",D,B=!1,H,Y=null,te=-1/0,ie=0,ce=!1,ne=!1,$=null,N={point:new b,target:new b,stroke:new b,strength:0,held:!1,startedAt:-1/0,releasedAt:-1/0,zone:"body"},le=new b,ue=new b(.08,-1,-.4).normalize(),ae=new b;function P(){o.hidden=!0,l&&(l.hidden=!1),r.dataset.renderer="still",ce=!0}function R(M){Y=null;let L=ie?Math.min(.05,(M-ie)/1e3):.016,Z=g===null?null:(M-g)/1e3,oe=v===null?null:(M-v)/1e3,K=y===null?null:(M-y)/1e3,he=_===null?null:(M-_)/1e3,ee=x===null?null:(M-x)/1e3,se=E===null?null:(M-E)/1e3,ge=S===null?null:(M-S)/1e3,_e=A===null?null:(M-A)/1e3,ve=I===null?null:(M-I)/1e3;if(oe!==null&&oe>1.1&&(v=null),K!==null&&K>1&&(y=null),he!==null&&he>.8&&(_=null),ee!==null&&ee>2.2&&(x=null),se!==null&&se>.7&&(E=null),ge!==null){if(ge>2.95)S=null,H.kitchen.setWater(0);else if(H.kitchen.setWater(ge<2.25?1:0),ge>=.48&&ge<=2.15){let Pe=Math.floor((ge-.48)/.38);Pe!==w&&(w=Pe,c.matches||(ae.copy(H.kitchen.bowl),ae.y=H.kitchen.bowlFloor+.018,H.spawnParticles("water",ae,"#d6f1ff",4)))}}if(_e!==null&&_e>1.3&&(A=null),ve!==null)if(ve>2.25)I=null;else{let Pe=Math.sin(ve*3.1);N.point.set(-.08+Pe*.018,.28-Pe*.025,.04+Pe*.065),N.target.copy(N.point),N.stroke.set(0,-.35,-.94).normalize(),N.zone="head";let tt=Math.floor(ve/.52);tt!==O&&!c.matches&&(O=tt,ae.copy(H.combProp.visible?H.combProp.position:ae.set(-.05,.36,.08)),H.spawnParticles("sparkle",ae,"#fff2ba",4))}let pe=d===null?null:(M-d)/1e3;if(pe!==null&&pe>=3.25&&u&&(p=1,d=null,u=!1),Math.abs(p-f)>.001){let Pe=p>f?1.65:2.2;f+=Math.sign(p-f)*Math.min(Math.abs(p-f),L*Pe)}let Se=N.held||M-N.releasedAt<720||I!==null,We=v!==null||y!==null||_!==null||x!==null||E!==null||S!==null||A!==null||I!==null||Math.abs(p-f)>.001||(H?.activeParticles?.length??0)>0,me=!!h||Se||We||Z!==null&&Z<Na||d!==null&&M-d<3400,Ke=!i||!c.matches;if(!me&&Ke&&M-te<30){G();return}ie=M,te=M;let Je=h?(M-h.start)/1e3:null;N.point.lerp(N.target,.48),N.strength=I!==null?Cn(M-I,0,220)*(1-Cn(M-I,1750,2220)):Cn(M-N.startedAt,0,135)*(N.held?1:1-Cn(M-N.releasedAt,70,720));let ht={foodStyle:h?Bu(h.name):null,reactionStyle:m,sneeze:oe,burp:K,earFlick:he,yawn:ee,sleep:f,sleepTap:se,drink:ge,wipe:_e,comb:ve},Ae=D.pose(M/1e3,Je,pe,c.matches,H.foodTarget(h),Z,N,!1,ht)??0;if(H.kitchen.animate(pe,Ae,c.matches),H.pile?.draw(M,c.matches),H.animateFood(h,Je,c.matches,D),H.updateCareProps(_e,ve,D,k),H.updateParticles(M,L),s&&h?.piece&&h.gripped){for(let[Pe,{close:tt}]of ui.chews.entries()){let zt=tt+.04;h.lastSoundTime<zt&&Je>=zt&&Je-zt<.16&&(s(h.name,Pe),Bu(h.name)==="crisp"&&!c.matches&&(D.mouthPosition(ae),H.spawnParticles("crumb",ae,"#f2d39c",5)))}h.lastSoundTime=Je}if(H.renderer.render(H.world,H.camera),Je!==null&&Je*1e3>=a){let Pe=h;h=null,Pe.piece&&(Pe.gripped?H.pile.remove(Pe.piece):Pe.piece.eating=!1,Pe.resolve(!!Pe.gripped))}(me||Ke)&&G()}function G(){Y===null&&D&&!ne&&!document.hidden&&(Y=requestAnimationFrame(R))}function U(){te=-1/0,G()}function F(){Y!==null&&cancelAnimationFrame(Y),Y=null}let W;try{H=cv(o,r,e,t,n,i,U),W=H.puppy.then(M=>{D=M,!ne&&(ce=!0,o.hidden=!1,l&&(l.hidden=!0),r.dataset.renderer="three",U())}).catch(P),o.addEventListener("webglcontextlost",M=>{M.preventDefault(),ne=!0,h?.piece&&(h.piece.mesh.visible=!0,h.resolve(!1),h=null),F(),P()}),o.addEventListener("webglcontextrestored",()=>{ne=!1,D&&(o.hidden=!1,l&&(l.hidden=!0),r.dataset.renderer="three",U())})}catch{P(),W=Promise.resolve()}return document.addEventListener("visibilitychange",()=>{if(i){let M=performance.now();document.hidden?$=M:$!==null&&(h?.piece&&(h.start+=M-$),$=null)}document.hidden?F():U()}),c.addEventListener("change",U),{ready:W,duration:a,isReady:()=>ce,async selectDog(M){if(M!=="retriever"&&M!=="shiba"&&M!=="black"||!i||!D||h||ne||B)return!1;B=!0;try{let L=await H.loadBreed(M);return ne?!1:(k=M,L.mesh.position.y=.01,H.world.remove(D.mesh),H.world.add(L.mesh),H.setBreedLighting(M),H.setBreedBowl(M),D=L,V=!1,D.setMouthCrumbs?.(!1),g=null,v=y=_=x=S=A=I=null,H?.updateCareProps(null,null,null,k),H.kitchen.setWater(0),N.held=!1,N.startedAt=N.releasedAt=-1/0,U(),!0)}catch{return!1}finally{B=!1}},bowlScreenPosition:()=>H?.bowlScreenPosition(),dogScreenPosition:()=>H?.dogScreenPosition(),setMouthCrumbs(M,L="#e8a84a"){V=!!M,D?.setMouthCrumbs?.(V,L),U()},hasMouthCrumbs:()=>V,startDrink(){return!D||ne||p>.5||d!==null||h||S!==null?!1:(S=performance.now(),w=-1,H.kitchen.setWater(1),H.kitchen.nudgeBowl(.55),U(),!0)},wipeMouth(){return!D||ne||p>.5||d!==null||h?!1:(A=performance.now(),V=!1,D.setMouthCrumbs?.(!1),c.matches||(D.mouthPosition(ae),ae.z+=.015,H.spawnParticles("sparkle",ae,"#fff6c4",8)),U(),!0)},startComb(){return!D||ne||p>.5||d!==null||h?!1:(I=performance.now(),O=-1,U(),!0)},touchDog(M,L){if(!i||!D||ne)return null;let Z=H.pickCoat(D.mesh,M,L,k);return Z?(N.held?(le.subVectors(Z.point,N.target),le.lengthSq()>8e-6&&N.stroke.lerp(le.normalize(),.65)):(N.startedAt=performance.now(),N.held=!0,N.point.copy(Z.point),N.stroke.copy(ue)),N.zone=Z.zone,N.target.copy(Z.point),U(),Z.zone):null},releaseDog(){N.held&&(N.held=!1,N.releasedAt=performance.now(),U())},tapStage(M,L){return!i||!H||ne?null:H.hitBowlOrFloor(M,L)},nudgeBowl(M=1){!H||ne||(H.kitchen.nudgeBowl(M),U())},cheer(M="soft",L="#d9635f"){g=performance.now(),m=M,D&&!c.matches&&(D.mouthPosition(ae),ae.y+=.065,M==="meat"?H.spawnParticles("heart",ae,L,5):M==="tangy"?H.spawnParticles("sparkle",ae,"#ffe694",5):H.spawnParticles("heart",ae,L,2)),U()},triggerSneeze(){return!D||ne||p>.5||h?!1:(v=performance.now(),c.matches||(D.mouthPosition(ae),ae.z+=.02,H.spawnParticles("sparkle",ae,"#fff2ba",6)),U(),!0)},triggerBurp(){return!D||ne||p>.5?!1:(y=performance.now(),c.matches||(D.mouthPosition(ae),ae.y+=.04,H.spawnParticles("sparkle",ae,"#ffd9a8",4)),U(),!0)},triggerEarFlick(){return!D||ne||p>.5||h?!1:(_=performance.now(),U(),!0)},triggerYawn(){return!D||ne||p>.5||h?!1:(x=performance.now(),U(),!0)},triggerSleepTap(){return!D||ne?!1:(E=performance.now(),U(),!0)},setDaylight(M){!H||ne||(H.setDaylight(M),U())},startBedtime(){ne||(h=null,d=performance.now(),u=!0,U())},setSleeping(M,L=!1){u=!1,d=null,p=M?1:0,L&&(f=p),M&&(h=null,N.held=!1),U()},wakeUp(){u=!1,d=null,p=0,v=y=_=x=E=null,H?.setDaylight(0),U()},setViewYaw(M){!i||!H||ne||(H.setViewYaw(M),U())},addFood(M){return ne||p>.5||d!==null||!H?.pile?.add(M,performance.now())?!1:(H.kitchen.nudgeBowl(.65),U(),!0)},undoFood(){let M=H?.pile,L=M?.next();return!L||ne?null:(M.remove(L),U(),L.name)},bowlSize:()=>H?.pile?.size()??0,nextFood:()=>H?.pile?.next()?.name??null,eatNext(){let M=H?.pile?.next();return!M||h||ne||p>.5||d!==null?Promise.resolve(!1):(M.eating=!0,new Promise(L=>{let Z=Math.max(performance.now(),H.pile.settledAt(M));h={name:M.name,piece:M,start:Z,resolve:L,lastSoundTime:-1/0},U()}))},feed(M,L){e||H?.itemPosition(L),h={name:M,start:performance.now()},U()},goodbye(){h=null,d=performance.now(),U()},reset(){h=null,d=null,U()}}}var Pf="golden-retriever-muted",dv=9,pv=.32,fv=.27,mv=[1,.73,.48];function If(){let r=window.AudioContext||window.webkitAudioContext,e=!1,t,n,i,s=null,a=new Map;try{e=localStorage.getItem(Pf)==="1"}catch{}if(r)for(let[u,p]of[["crisp","dog-chew-crisp.mp3"],["soft","dog-chew-soft.mp3"],["bark","dog-bark.mp3"],["goodbye","goodbye.mp3"]]){let f=fetch(wn(p)).then(g=>g.ok?g.arrayBuffer():null).catch(()=>null);a.set(u,{encoded:f,buffer:null,next:0})}function o(){n&&(n.gain.value=e||document.hidden?0:.72)}function l(){if(!t||s)return s;let u=Math.floor(t.sampleRate*.6),p=t.createBuffer(1,u,t.sampleRate),f=p.getChannelData(0);for(let g=0;g<u;g++)f[g]=Math.random()*2-1;return s=p,p}function c(){if(!(!r||e))try{if(!t){t=new r,n=t.createGain(),n.connect(t.destination),i=t.createGain(),i.gain.value=.65,i.connect(n),o();for(let u of a.values())u.encoded.then(p=>p&&t.decodeAudioData(p)).then(p=>{u.buffer=p}).catch(()=>{})}t.state!=="running"&&t.resume().catch(()=>{})}catch{}}function h(){return!e&&!document.hidden&&t&&t.state==="running"&&n}function d(u){return u==="shiba"?1.16:u==="black"?.92:1}return document.addEventListener("visibilitychange",o),{isMuted:()=>e,getContext:()=>t,getBgmBus:()=>i,toggle(){e=!e,o();try{localStorage.setItem(Pf,e?"1":"0")}catch{}c()},unlock:c,play(u,p){let f=a.get(Af(u)?"crisp":"soft");if(!h()||!f?.buffer)return;let g=t.createBufferSource(),m=t.createGain();g.buffer=f.buffer,m.gain.value=mv[p]??.6,g.connect(m).connect(n),g.start(0,f.next*pv,fv),f.next=(f.next+1)%dv},bark(u="retriever"){let p=a.get("bark");if(!h()||!p?.buffer)return;let f=t.createBufferSource(),g=t.createGain();f.buffer=p.buffer;let m=u==="shiba"?1.18:u==="black"?.9:.96;f.playbackRate.value=m*(.96+Math.random()*.08),g.gain.value=.54,f.connect(g).connect(n),f.start(0)},goodbye(){let u=a.get("goodbye");if(!h()||!u?.buffer)return;let p=t.createBufferSource(),f=t.createGain();p.buffer=u.buffer,f.gain.value=.88,p.connect(f).connect(n),p.start(0)},bowlTap(u=!1){if(!h())return;let p=t.currentTime,f=t.createOscillator(),g=t.createOscillator(),m=t.createGain();f.type="sine",g.type="triangle";let v=u?620+Math.random()*55:790+Math.random()*60;f.frequency.setValueAtTime(v,p),f.frequency.exponentialRampToValueAtTime(v*.86,p+.11),g.frequency.setValueAtTime(v*2.15,p),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(u?.1:.15,p+.006),m.gain.exponentialRampToValueAtTime(1e-4,p+.14),f.connect(m),g.connect(m),m.connect(n),f.start(p),g.start(p),f.stop(p+.15),g.stop(p+.15)},floorTap(){if(!h())return;let u=t.currentTime,p=t.createOscillator(),f=t.createGain();p.type="triangle",p.frequency.setValueAtTime(175+Math.random()*20,u),p.frequency.exponentialRampToValueAtTime(78,u+.09),f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(.14,u+.005),f.gain.exponentialRampToValueAtTime(1e-4,u+.1),p.connect(f).connect(n),p.start(u),p.stop(u+.11)},sneeze(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createOscillator(),m=t.createGain();g.type="sine",g.frequency.setValueAtTime(360*f,p),g.frequency.exponentialRampToValueAtTime(580*f,p+.14),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(.06,p+.05),m.gain.exponentialRampToValueAtTime(1e-4,p+.16),g.connect(m).connect(n),g.start(p),g.stop(p+.17);let v=p+.23,y=t.createBufferSource();y.buffer=l();let _=t.createBiquadFilter();_.type="bandpass",_.frequency.setValueAtTime(2400*f,v),_.frequency.exponentialRampToValueAtTime(950*f,v+.16),_.Q.value=2.2;let x=t.createGain();x.gain.setValueAtTime(1e-4,v),x.gain.linearRampToValueAtTime(.24,v+.018),x.gain.exponentialRampToValueAtTime(1e-4,v+.18),y.connect(_).connect(x).connect(n),y.start(v,0,.2);let E=t.createOscillator(),S=t.createGain();E.type="sine",E.frequency.setValueAtTime(640*f,v),E.frequency.exponentialRampToValueAtTime(280*f,v+.12),S.gain.setValueAtTime(1e-4,v),S.gain.linearRampToValueAtTime(.09,v+.015),S.gain.exponentialRampToValueAtTime(1e-4,v+.13),E.connect(S).connect(n),E.start(v),E.stop(v+.14)},burp(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createOscillator(),m=t.createGain();g.type="sine",g.frequency.setValueAtTime(210*f,p),g.frequency.exponentialRampToValueAtTime(410*f,p+.075),g.frequency.exponentialRampToValueAtTime(260*f,p+.15),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(.14,p+.022),m.gain.exponentialRampToValueAtTime(1e-4,p+.17),g.connect(m).connect(n),g.start(p),g.stop(p+.18)},purr(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createOscillator(),m=t.createGain();g.type="sine",g.frequency.setValueAtTime(260*f,p),g.frequency.exponentialRampToValueAtTime(340*f,p+.12),g.frequency.exponentialRampToValueAtTime(240*f,p+.34),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(.065,p+.06),m.gain.exponentialRampToValueAtTime(1e-4,p+.36),g.connect(m).connect(n),g.start(p),g.stop(p+.38)},yawn(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createOscillator(),m=t.createGain();g.type="sine",g.frequency.setValueAtTime(380*f,p),g.frequency.exponentialRampToValueAtTime(460*f,p+.22),g.frequency.exponentialRampToValueAtTime(210*f,p+.85),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(.075,p+.16),m.gain.exponentialRampToValueAtTime(1e-4,p+.9),g.connect(m).connect(n),g.start(p),g.stop(p+.92)},snore(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createBufferSource();g.buffer=l();let m=t.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(380*f,p);let v=t.createGain();v.gain.setValueAtTime(1e-4,p),v.gain.linearRampToValueAtTime(.065,p+.2),v.gain.exponentialRampToValueAtTime(1e-4,p+.55),g.connect(m).connect(v).connect(n),g.start(p,0,.58)},lapWater(){if(!h())return;let u=t.currentTime,p=t.createOscillator(),f=t.createGain();p.type="sine";let g=360+Math.random()*110;p.frequency.setValueAtTime(g,u),p.frequency.exponentialRampToValueAtTime(g*1.65,u+.075),f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(.11,u+.018),f.gain.exponentialRampToValueAtTime(1e-4,u+.11),p.connect(f).connect(n),p.start(u),p.stop(u+.12)},wipe(){if(!h())return;let u=t.currentTime,p=t.createBufferSource();p.buffer=l();let f=t.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(1100,u),f.frequency.exponentialRampToValueAtTime(1850,u+.18),f.Q.value=1.6;let g=t.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.linearRampToValueAtTime(.09,u+.04),g.gain.exponentialRampToValueAtTime(1e-4,u+.22),p.connect(f).connect(g).connect(n),p.start(u,0,.24);let m=t.createOscillator(),v=t.createGain();m.type="sine",m.frequency.setValueAtTime(880,u+.08),m.frequency.exponentialRampToValueAtTime(1174.66,u+.22),v.gain.setValueAtTime(1e-4,u+.08),v.gain.linearRampToValueAtTime(.06,u+.11),v.gain.exponentialRampToValueAtTime(1e-4,u+.3),m.connect(v).connect(n),m.start(u+.08),m.stop(u+.32)},brush(){if(!h())return;let u=t.currentTime,p=t.createBufferSource();p.buffer=l();let f=t.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(1400,u),f.frequency.exponentialRampToValueAtTime(780,u+.24),f.Q.value=1.3;let g=t.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.linearRampToValueAtTime(.085,u+.05),g.gain.exponentialRampToValueAtTime(1e-4,u+.26),p.connect(f).connect(g).connect(n),p.start(u,0,.28)}}}var Lf="doggy-feed-session-v1",gv={mode:"unlimited",minutes:5,bitesLimit:5,startedAt:0,endsAt:0,bitesEaten:0,sleeping:!1};function za(r,e,t){return Math.max(e,Math.min(t,r))}function Nf(){let r={...gv};function e(){try{let l=localStorage.getItem(Lf);if(!l)return;let c=JSON.parse(l);c&&typeof c=="object"&&(r={mode:c.mode==="time"||c.mode==="bites"?c.mode:"unlimited",minutes:za(Number(c.minutes)||5,1,60),bitesLimit:za(Number(c.bitesLimit)||5,1,20),startedAt:Number(c.startedAt)||0,endsAt:Number(c.endsAt)||0,bitesEaten:Math.max(0,Number(c.bitesEaten)||0),sleeping:!!c.sleeping})}catch{}}function t(){try{localStorage.setItem(Lf,JSON.stringify(r))}catch{}}e();function n({mode:l,minutes:c,bitesLimit:h}={}){let d=l==="time"||l==="bites"?l:"unlimited",u=za(Number(c??r.minutes)||5,1,60),p=za(Number(h??r.bitesLimit)||5,1,20),f=Date.now();return r={mode:d,minutes:u,bitesLimit:p,startedAt:f,endsAt:d==="time"?f+u*6e4:0,bitesEaten:0,sleeping:!1},t(),o(f)}function i(){let l=Date.now();return r.sleeping=!1,r.bitesEaten=0,r.startedAt=l,r.endsAt=r.mode==="time"?l+r.minutes*6e4:0,t(),o(l)}function s(){return r.sleeping=!0,t(),o()}function a(){return r.bitesEaten+=1,t(),o()}function o(l=Date.now()){if(r.sleeping)return{...r,remainingMs:0,bitesLeft:0,dusk:1,due:!0,sleepyWarning:!1};if(r.mode==="time"){let c=Math.max(6e4,r.minutes*6e4),h=r.endsAt||l+c,d=Math.max(0,h-l),u=Math.min(6e4,c*.45),p=d>=u?0:za(1-d/u,0,1)*.78;return{...r,remainingMs:d,bitesLeft:1/0,dusk:p,due:d<=0,sleepyWarning:d>0&&d<=Math.min(45e3,u)}}if(r.mode==="bites"){let c=Math.max(0,r.bitesLimit-r.bitesEaten),h=0;return c<=0?h=.78:c===1?h=.52:c===2&&r.bitesLimit>=3&&(h=.24),{...r,remainingMs:1/0,bitesLeft:c,dusk:h,due:c<=0,sleepyWarning:c===1}}return{...r,remainingMs:1/0,bitesLeft:1/0,dusk:0,due:!1,sleepyWarning:!1}}return{snapshot:o,configure:n,wakeUp:i,markSleeping:s,recordBite:a}}var Bf="doggy-feed-lang-v1",Uf="doggy-feed-voice-v1",Fu=[{id:"zh",label:"\u4E2D\u6587",speechLang:"zh-CN"},{id:"en",label:"English",speechLang:"en-US"},{id:"ja",label:"\u65E5\u672C\u8A9E",speechLang:"ja-JP"}],Df={carrot:{zh:"\u80E1\u841D\u535C",en:"Carrot",ja:"\u306B\u3093\u3058\u3093"},chicken:{zh:"\u719F\u9E21\u8089",en:"Chicken",ja:"\u3068\u308A\u306B\u304F"},blueberry:{zh:"\u84DD\u8393",en:"Blueberry",ja:"\u30D6\u30EB\u30FC\u30D9\u30EA\u30FC"},broccoli:{zh:"\u897F\u5170\u82B1",en:"Broccoli",ja:"\u30D6\u30ED\u30C3\u30B3\u30EA\u30FC"},kibble:{zh:"\u72D7\u7CAE",en:"Kibble",ja:"\u30C9\u30C3\u30B0\u30D5\u30FC\u30C9"},pumpkin:{zh:"\u719F\u5357\u74DC",en:"Pumpkin",ja:"\u304B\u307C\u3061\u3083"},strawberry:{zh:"\u8349\u8393",en:"Strawberry",ja:"\u3044\u3061\u3054"},cucumber:{zh:"\u9EC4\u74DC",en:"Cucumber",ja:"\u304D\u3085\u3046\u308A"},apple:{zh:"\u53BB\u6838\u82F9\u679C",en:"Apple",ja:"\u308A\u3093\u3054"},steak:{zh:"\u53BB\u9AA8\u719F\u725B\u8089",en:"Beef",ja:"\u304E\u3085\u3046\u306B\u304F"},sweetpotato:{zh:"\u719F\u7EA2\u85AF",en:"Sweet Potato",ja:"\u3055\u3064\u307E\u3044\u3082"},greenbean:{zh:"\u719F\u56DB\u5B63\u8C46",en:"Green Bean",ja:"\u3044\u3093\u3052\u3093"},radish:{zh:"\u767D\u841D\u535C",en:"Radish",ja:"\u3060\u3044\u3053\u3093"},pork:{zh:"\u53BB\u9AA8\u719F\u732A\u8089",en:"Pork",ja:"\u3076\u305F\u306B\u304F"},rice:{zh:"\u767D\u7C73\u996D",en:"Rice",ja:"\u3054\u306F\u3093"},lamb:{zh:"\u53BB\u9AA8\u719F\u7F8A\u8089",en:"Lamb",ja:"\u30E9\u30E0\u306B\u304F"}},Of={water:{zh:"\u559D\u6C34\u5566",en:"Water",ja:"\u304A\u307F\u305A"},towel:{zh:"\u64E6\u64E6\u5634",en:"Wipe clean",ja:"\u304D\u308C\u3044\u306B\u3075\u3053\u3046"},comb:{zh:"\u68B3\u68B3\u6BDB",en:"Brush fur",ja:"\u30D6\u30E9\u30C3\u30B7\u30F3\u30B0"},goodbye:{zh:"\u6211\u5403\u9971\u5566\uFF0C\u5929\u9ED1\u8981\u53BB\u7761\u89C9\u89C9\u54AF\uFF0C\u62DC\u62DC\uFF01",en:"All full! Time for sleepy time. Bye-bye!",ja:"\u304A\u306A\u304B\u3044\u3063\u3071\u3044\u3002\u3082\u3046\u306D\u308B\u3058\u304B\u3093\u3060\u3088\u3001\u30D0\u30A4\u30D0\u30A4\uFF01"}},Sl={zh:{appTitle:"\u72D7\u72D7\u7684\u5C0F\u9910\u5385",parentTitle:"\u5BB6\u957F\u8BBE\u7F6E",parentClose:"\u5173\u95ED\u5BB6\u957F\u8BBE\u7F6E",timerHeading:"\u665A\u5B89\u5B9A\u65F6\uFF08\u5230\u70B9\u72D7\u72D7\u6325\u624B\u7761\u89C9\uFF09",audioHeading:"\u58F0\u97F3\u3001\u97F3\u4E50\u4E0E\u89C6\u89D2",langHeading:"\u8BED\u8A00\u4E0E\u98DF\u7269\u8BED\u97F3\u542F\u8499",voiceOn:"\u{1F5E3}\uFE0F \u98DF\u7269\u8BFB\u97F3\uFF1A\u5F00\u542F",voiceOff:"\u{1F5E3}\uFE0F \u98DF\u7269\u8BFB\u97F3\uFF1A\u5173\u95ED",bgmOn:"\u{1F3B5} \u8F7B\u67D4\u80CC\u666F\u97F3\u4E50\uFF1A\u5F00\u542F",bgmOff:"\u{1F3B5} \u8F7B\u67D4\u80CC\u666F\u97F3\u4E50\uFF1A\u5173\u95ED",soundOn:"\u{1F50A} \u97F3\u6548\u5F00\u542F",soundOff:"\u{1F507} \u5DF2\u9759\u97F3",resetView:"\u21B6 \u8F6C\u56DE\u521D\u59CB\u89C6\u89D2",wakeDog:"\u2600\uFE0F \u53EB\u9192\u72D7\u72D7\uFF08\u5F00\u59CB\u65B0\u4E00\u8F6E\uFF09",restartTimer:"\u{1F504} \u91CD\u65B0\u5F00\u59CB\u672C\u8F6E\u8BA1\u65F6",demoGoodbye:"\u{1F319} \u7ACB\u5373\u6F14\u793A\u665A\u5B89\u544A\u522B",safetyNote:"\u771F\u72D7\u72D7\u5403\u4EC0\u4E48\uFF0C\u5148\u95EE\u95EE\u5927\u4EBA\u3002",presets:{unlimited:"\u4E0D\u9650\u65F6","time-1":"1 \u5206\u949F\u4F53\u9A8C","time-3":"3 \u5206\u949F","time-5":"5 \u5206\u949F","time-10":"10 \u5206\u949F","time-15":"15 \u5206\u949F","bites-5":"\u5403 5 \u53E3\u544A\u522B"},statusSleeping:"\u72D7\u72D7\u5DF2\u7ECF\u76D6\u88AB\u7761\u7740\u5566\uFF0C\u70B9\u4E0B\u65B9\u6309\u94AE\u53EF\u53EB\u9192\u5F00\u59CB\u65B0\u4E00\u8F6E\u3002",statusUnlimited:"\u5F53\u524D\u4E0D\u9650\u65F6\uFF0C\u5B9D\u5B9D\u53EF\u4EE5\u81EA\u7531\u63A2\u7D22\u5582\u98DF",statusTime:(r,e)=>`\u8DDD\u79BB\u665A\u5B89\u544A\u522B\u8FD8\u6709 ${r} \u5206 ${e} \u79D2`,statusBites:r=>`\u518D\u5403 ${r} \u53E3\u540E\uFF0C\u72D7\u72D7\u4F1A\u6325\u624B\u665A\u5B89\u7761\u89C9`},en:{appTitle:"Puppy Kitchen",parentTitle:"Parent Settings",parentClose:"Close Parent Settings",timerHeading:"Bedtime Timer (Wave & Sleep)",audioHeading:"Sound, Music & Camera",langHeading:"Language & Spoken Food Names",voiceOn:"\u{1F5E3}\uFE0F Food Voice: On",voiceOff:"\u{1F5E3}\uFE0F Food Voice: Off",bgmOn:"\u{1F3B5} Gentle Music: On",bgmOff:"\u{1F3B5} Gentle Music: Off",soundOn:"\u{1F50A} Sound On",soundOff:"\u{1F507} Muted",resetView:"\u21B6 Reset View",wakeDog:"\u2600\uFE0F Wake Puppy (New Round)",restartTimer:"\u{1F504} Restart Timer",demoGoodbye:"\u{1F319} Preview Bedtime Wave",safetyNote:"Always ask a grown-up before feeding real dogs.",presets:{unlimited:"No Limit","time-1":"1 min Demo","time-3":"3 min","time-5":"5 min","time-10":"10 min","time-15":"15 min","bites-5":"5 Bites"},statusSleeping:"Puppy is fast asleep. Tap below to wake up for a new session.",statusUnlimited:"No timer set. Free open-ended play.",statusTime:(r,e)=>`Bedtime wave in ${r}:${e}`,statusBites:r=>`${r} more bite${r===1?"":"s"} until bedtime wave`},ja:{appTitle:"\u308F\u3093\u3061\u3083\u3093\u306E\u30EC\u30B9\u30C8\u30E9\u30F3",parentTitle:"\u4FDD\u8B77\u8005\u8A2D\u5B9A",parentClose:"\u4FDD\u8B77\u8005\u8A2D\u5B9A\u3092\u9589\u3058\u308B",timerHeading:"\u304A\u3084\u3059\u307F\u30BF\u30A4\u30DE\u30FC\uFF08\u30D0\u30A4\u30D0\u30A4\u3057\u3066\u306D\u3093\u306D\uFF09",audioHeading:"\u97F3\u30FBBGM\u30FB\u30AB\u30E1\u30E9",langHeading:"\u8A00\u8A9E\u3068\u305F\u3079\u3082\u306E\u8AAD\u307F\u4E0A\u3052",voiceOn:"\u{1F5E3}\uFE0F \u305F\u3079\u3082\u306E\u97F3\u58F0\uFF1A\u30AA\u30F3",voiceOff:"\u{1F5E3}\uFE0F \u305F\u3079\u3082\u306E\u97F3\u58F0\uFF1A\u30AA\u30D5",bgmOn:"\u{1F3B5} \u3084\u3055\u3057\u3044BGM\uFF1A\u30AA\u30F3",bgmOff:"\u{1F3B5} \u3084\u3055\u3057\u3044BGM\uFF1A\u30AA\u30D5",soundOn:"\u{1F50A} \u52B9\u679C\u97F3\u30AA\u30F3",soundOff:"\u{1F507} \u30DF\u30E5\u30FC\u30C8\u4E2D",resetView:"\u21B6 \u8996\u70B9\u3092\u30EA\u30BB\u30C3\u30C8",wakeDog:"\u2600\uFE0F \u308F\u3093\u3061\u3083\u3093\u3092\u8D77\u3053\u3059",restartTimer:"\u{1F504} \u30BF\u30A4\u30DE\u30FC\u3092\u3084\u308A\u76F4\u3059",demoGoodbye:"\u{1F319} \u304A\u3084\u3059\u307F\u6F14\u51FA\u3092\u8A66\u3059",safetyNote:"\u672C\u7269\u306E\u72AC\u306B\u3042\u3052\u308B\u98DF\u3079\u7269\u306F\u3001\u5FC5\u305A\u5927\u4EBA\u306B\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002",presets:{unlimited:"\u5236\u9650\u306A\u3057","time-1":"1\u5206\u30C6\u30B9\u30C8","time-3":"3\u5206","time-5":"5\u5206","time-10":"10\u5206","time-15":"15\u5206","bites-5":"5\u53E3\u3067\u304A\u3084\u3059\u307F"},statusSleeping:"\u308F\u3093\u3061\u3083\u3093\u306F\u3050\u3063\u3059\u308A\u7720\u3063\u3066\u3044\u307E\u3059\u3002\u4E0B\u306E\u30DC\u30BF\u30F3\u3067\u8D77\u3053\u305B\u307E\u3059\u3002",statusUnlimited:"\u30BF\u30A4\u30DE\u30FC\u306A\u3057\u30FB\u81EA\u7531\u306B\u904A\u3079\u307E\u3059",statusTime:(r,e)=>`\u304A\u3084\u3059\u307F\u307E\u3067 \u3042\u3068 ${r}\u5206${e}\u79D2`,statusBites:r=>`\u3042\u3068 ${r}\u53E3 \u3067\u304A\u3084\u3059\u307F\u30D0\u30A4\u30D0\u30A4\u3057\u307E\u3059`}};function vv(){try{let e=localStorage.getItem(Bf);if(e&&Sl[e])return e}catch{}let r=(navigator.language||"zh").toLowerCase();return r.startsWith("ja")?"ja":r.startsWith("en")?"en":"zh"}function Ff(){let r=vv(),e=!0;try{localStorage.getItem(Uf)==="0"&&(e=!1)}catch{}let t=new Set;function n(){for(let a of t)a(r,e)}function i(a=r){return Fu.find(o=>o.id===a)?.speechLang??"zh-CN"}function s(a){if(!(!e||!a||typeof speechSynthesis>"u"))try{speechSynthesis.cancel();let o=new SpeechSynthesisUtterance(a),l=i(r);o.lang=l,o.rate=r==="zh"?.92:.9,o.pitch=1.08,o.volume=.88;let c=speechSynthesis.getVoices?.()??[],h=l.slice(0,2).toLowerCase(),d=c.find(u=>u.lang?.toLowerCase().startsWith(h)&&!u.name?.toLowerCase().includes("compact"))??c.find(u=>u.lang?.toLowerCase().startsWith(h));d&&(o.voice=d),speechSynthesis.speak(o)}catch{}}return{getLang:()=>r,setLang(a){if(!(!Sl[a]||a===r)){r=a;try{localStorage.setItem(Bf,r)}catch{}document.documentElement.lang=r==="zh"?"zh-Hans":r,document.title=Sl[r].appTitle,n()}},isVoiceEnabled:()=>e,toggleVoice(){e=!e;try{localStorage.setItem(Uf,e?"1":"0")}catch{}if(!e)try{speechSynthesis?.cancel()}catch{}n()},strings:()=>Sl[r],foodName:a=>Df[a]?.[r]??a,speakFood(a){s(Df[a]?.[r])},speakCare(a){s(Of[a]?.[r])},speakGoodbye(){s(Of.goodbye[r])},onChange(a){return t.add(a),()=>t.delete(a)}}}var zf=2500,zu=2*Math.PI*19,yv=[{id:"unlimited",mode:"unlimited"},{id:"time-1",mode:"time",minutes:1},{id:"time-3",mode:"time",minutes:3},{id:"time-5",mode:"time",minutes:5},{id:"time-10",mode:"time",minutes:10},{id:"time-15",mode:"time",minutes:15},{id:"bites-5",mode:"bites",bitesLimit:5}];function _v(r){return r.mode==="time"?`time-${r.minutes}`:r.mode==="bites"?`bites-${r.bitesLimit}`:"unlimited"}function xv(r,e){if(r.sleeping)return e.statusSleeping;if(r.mode==="time"){let t=Math.ceil(r.remainingMs/1e3),n=Math.floor(t/60),i=String(t%60).padStart(2,"0");return e.statusTime(n,i)}return r.mode==="bites"?e.statusBites(r.bitesLeft):e.statusUnlimited}function kf({trigger:r,modal:e,timer:t,sound:n,bgm:i,i18n:s,onResetView:a,onWakeUp:o,onDemoGoodbye:l,onConfigChange:c}){let h=r.querySelector(".hold-ring-progress"),d=e.querySelector("#parent-modal-title"),u=e.querySelector("#parent-close"),p=e.querySelector("#parent-timer-heading"),f=e.querySelector("#parent-audio-heading"),g=e.querySelector("#parent-lang-heading"),m=e.querySelector("#parent-safety-note"),v=e.querySelector("#timer-presets"),y=e.querySelector("#lang-picker"),_=e.querySelector("#parent-timer-status"),x=e.querySelector("#parent-wake-dog"),E=e.querySelector("#parent-demo-goodbye"),S=e.querySelector("#toggle-sound"),w=e.querySelector("#toggle-bgm"),A=e.querySelector("#toggle-voice"),I=e.querySelector("#reset-view");h&&(h.style.strokeDasharray=String(zu),h.style.strokeDashoffset=String(zu));let O=null,V=null,k=0,D=null,B=[],H=[];for(let N of yv){let le=document.createElement("button");le.type="button",le.className="preset-btn",le.dataset.preset=N.id,le.addEventListener("click",()=>{let ue=t.configure(N);Y(),c?.(ue)}),v.append(le),B.push(le)}for(let N of Fu){let le=document.createElement("button");le.type="button",le.className="preset-btn",le.dataset.lang=N.id,le.textContent=N.label,le.addEventListener("click",()=>{s.setLang(N.id),Y()}),y.append(le),H.push(le)}function Y(){let N=s.strings(),le=t.snapshot(),ue=_v(le),ae=s.getLang();d&&(d.textContent=N.parentTitle),u.setAttribute("aria-label",N.parentClose),p&&(p.textContent=N.timerHeading),f&&(f.textContent=N.audioHeading),g&&(g.textContent=N.langHeading),m&&(m.textContent=N.safetyNote);for(let U of B)U.textContent=N.presets[U.dataset.preset]??U.dataset.preset,U.setAttribute("aria-pressed",String(U.dataset.preset===ue));for(let U of H)U.setAttribute("aria-pressed",String(U.dataset.lang===ae));_.textContent=xv(le,N),x.hidden=!le.sleeping&&le.mode==="unlimited",x.textContent=le.sleeping?N.wakeDog:N.restartTimer,E.hidden=le.sleeping,E.textContent=N.demoGoodbye,I.textContent=N.resetView;let P=n.isMuted();S.setAttribute("aria-pressed",String(P)),S.textContent=P?N.soundOff:N.soundOn;let R=i.isEnabled();w.setAttribute("aria-pressed",String(R)),w.textContent=R?N.bgmOn:N.bgmOff;let G=s.isVoiceEnabled();A.setAttribute("aria-pressed",String(G)),A.textContent=G?N.voiceOn:N.voiceOff}function te(N){if(!h)return;let le=Math.max(0,Math.min(1,N));h.style.strokeDashoffset=String(zu*(1-le))}function ie(N=!1){V!==null&&cancelAnimationFrame(V),V=null;let le=O!==null;O=null,r.classList.remove("holding"),te(0),N&&le&&(r.classList.remove("nudge"),r.offsetWidth,r.classList.add("nudge"))}function ce(){ie(!1),Y(),e.hidden=!1,clearInterval(D),D=setInterval(Y,1e3),u.focus()}function ne(){e.hidden=!0,clearInterval(D),D=null}function $(N){if(O===null)return;let le=(N-k)/zf;if(te(le),le>=1){ce();return}V=requestAnimationFrame($)}r.addEventListener("pointerdown",N=>{!N.isPrimary||N.button!==0||!e.hidden||(N.preventDefault(),N.stopPropagation(),O=N.pointerId,k=performance.now(),r.setPointerCapture(N.pointerId),r.classList.add("holding"),V=requestAnimationFrame($))});for(let N of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(N,le=>{if(O!==le.pointerId)return;let ue=performance.now()-k;ie(ue<zf&&ue>40)});return r.addEventListener("contextmenu",N=>N.preventDefault()),r.addEventListener("keydown",N=>{(N.key==="Enter"||N.key===" ")&&!N.repeat&&e.hidden&&(N.preventDefault(),O="key",k=performance.now(),r.classList.add("holding"),V=requestAnimationFrame($))}),r.addEventListener("keyup",N=>{O==="key"&&(N.key==="Enter"||N.key===" ")&&ie(!0)}),u.addEventListener("click",ne),e.addEventListener("click",N=>{N.target===e&&ne()}),document.addEventListener("keydown",N=>{N.key==="Escape"&&!e.hidden&&ne()}),S.addEventListener("click",()=>{n.toggle(),Y()}),w.addEventListener("click",()=>{n.unlock(),i.toggle(),Y()}),A.addEventListener("click",()=>{s.toggleVoice(),Y()}),I.addEventListener("click",()=>{a?.(),ne()}),x.addEventListener("click",()=>{let N=t.wakeUp();Y(),o?.(N),ne()}),E.addEventListener("click",()=>{ne(),l?.()}),s.onChange(Y),Y(),{isOpen:()=>!e.hidden,refresh:Y,setResetViewVisible(N){I.hidden=!N}}}var Hf="doggy-feed-bgm-v1",Mv=[[261.63,329.63,392,523.25,392,329.63],[220,261.63,329.63,440,329.63,261.63],[174.61,220,261.63,349.23,261.63,220],[196,246.94,293.66,392,293.66,246.94]],bv=[[261.63,329.63,392,329.63],[220,261.63,329.63,261.63],[174.61,220,261.63,220],[196,293.66,329.63,261.63]];function Vf(r){let e=!0;try{localStorage.getItem(Hf)==="0"&&(e=!1)}catch{}let t=0,n=!1,i=0,s=null,a=!1;function o(){if(clearTimeout(s),!a||!e)return;let c=t>.35||n;s=setTimeout(()=>{l(),o()},n?1150:c?780:540)}function l(){if(!e||document.hidden||r.isMuted())return;let c=r.getContext?.(),h=r.getBgmBus?.();if(!c||!h||c.state!=="running")return;let d=t>.35||n,u=d?bv:Mv,p=u[0].length,f=Math.floor(i/p)%u.length,g=i%p;i+=1;let m=u[f][g],v=c.currentTime,y=c.createOscillator(),_=c.createOscillator(),x=c.createBiquadFilter(),E=c.createGain();y.type=d?"sine":"triangle",_.type="sine",y.frequency.setValueAtTime(m,v),_.frequency.setValueAtTime(m*2,v),x.type="lowpass",x.frequency.setValueAtTime(d?900:1450,v),x.frequency.exponentialRampToValueAtTime(480,v+(d?1.4:.85));let S=n?.042:d?.068:.085,w=g===0?1.15:.88,A=d?1.55:.95;E.gain.setValueAtTime(1e-4,v),E.gain.linearRampToValueAtTime(S*w,v+.028),E.gain.exponentialRampToValueAtTime(1e-4,v+A);let I=c.createGain();I.gain.value=d?.14:.22,y.connect(x),_.connect(I).connect(x),x.connect(E).connect(h),y.start(v),_.start(v),y.stop(v+A+.04),_.stop(v+A+.04)}return document.addEventListener("visibilitychange",()=>{document.hidden?clearTimeout(s):a&&e&&o()}),{isEnabled:()=>e,start(){a||(a=!0,e&&o())},toggle(){e=!e;try{localStorage.setItem(Hf,e?"1":"0")}catch{}return e?(a=!0,o()):clearTimeout(s),e},setMoodState(c,h){t=c,n=h}}}var qf=4,Gf={pumpkin:"#e39638",sweetpotato:"#e3a544",rice:"#f4efe6"},Kn=document.getElementById("demo-stage"),Dn=Kn.querySelector("canvas"),Yf=document.getElementById("parent-gate-trigger"),Sv=document.getElementById("parent-modal"),Zf=document.getElementById("dog-picker"),Hu=[...Zf.querySelectorAll("button")],ju=document.getElementById("care-bar"),Kf=[...ju.querySelectorAll("button")],Ev=ju.querySelector('[data-care="towel"]'),Vu=document.getElementById("food-menu"),Vr=document.getElementById("dog-message"),wv=document.getElementById("tap-cue"),fr=document.getElementById("bowl-target"),ka=document.getElementById("meal-hearts"),Tv=document.getElementById("sleep-zzz"),Ha=matchMedia("(prefers-reduced-motion: reduce)"),_t=If(),gr=Ff(),Cl=Vf(_t),mr=Nf(),De=Cf(Kn,{meal:!0,dog:"retriever",clay:new URLSearchParams(location.search).has("clay"),onBiteSound:_t.play}),qu=[],Fe="loading",On="retriever",Jf=!0,Ft=null,en=null,Bt=null,Hr=0,wl,$f,Qf,di=!1,Mn=!1,Gu=0,Tl=0,Wf=0,Wu=0,Va=null,Xu="\u6478\u6478\u6211\uFF0C\u597D\u8212\u670D\u5440\uFF01";function ks(){_t.unlock(),Cl.start()}function Gr(r){Kn.style.setProperty("--dusk",String(r)),De.setDaylight(r),Cl.setMoodState(r,Fe==="sleeping")}function ii(){let r=Kn.dataset.renderer==="three",t=r&&(Fe==="hungry"||Fe==="happy"||Fe==="eating")&&!Mn&&De.bowlSize()<qf;for(let s of qu)s.disabled=!t;let n=r&&(Fe==="hungry"||Fe==="happy")&&!di&&!Mn&&De.bowlSize()===0;for(let s of Hu)s.disabled=!n;let i=r&&(Fe==="hungry"||Fe==="happy")&&!di&&!Mn;for(let s of Kf)s.disabled=!i;Ev?.classList.toggle("needs-care",i&&De.hasMouthCrumbs()),Tv.hidden=Fe!=="sleeping",Zu()}function Bn(r,e){Fe=r,Kn.dataset.mood=r,e&&(Vr.textContent=e),Cl.setMoodState(mr.snapshot().dusk,Fe==="sleeping"),ii()}function Ga(r){Hr=r%360,De.setViewYaw(Hr),Yu.setResetViewVisible(Math.min(Math.abs(Hr),360-Math.abs(Hr))>=1)}function em(){for(;De.bowlSize()&&De.undoFood(););}function Pl(){Fe==="goodbye"||Fe==="sleeping"||(clearTimeout(wl),clearTimeout(Va),ka.hidden=!0,em(),De.setMouthCrumbs(!1),Bn("goodbye","\u6211\u5403\u9971\u5566\uFF0C\u5929\u9ED1\u8981\u53BB\u7761\u89C9\u89C9\u54AF\uFF0C\u62DC\u62DC\uFF01"),Gr(.86),ks(),gr.getLang()==="zh"?_t.goodbye():_t.isMuted()||gr.speakGoodbye(),De.startBedtime(),Va=setTimeout(()=>{Va=null,Fe==="goodbye"&&(mr.markSleeping(),Gr(1),Bn("sleeping","\u72D7\u72D7\u5DF2\u7ECF\u547C\u547C\u7761\u7740\u5566\uFF0C\u660E\u5929\u518D\u89C1\u54E6\u3002"),_t.snore(On))},3850))}function Xf(r){clearTimeout(Va),Va=null,Gu=0,Wu=0,Mn=!1,De.wakeUp(),Gr(r?.dusk??0),Kn.dataset.renderer==="three"&&Bn("hungry","\u6C6A\u6C6A\uFF01\u65B0\u7684\u4E00\u5929\u5F00\u59CB\u5566\uFF01")}var Yu=kf({trigger:Yf,modal:Sv,timer:mr,sound:_t,bgm:Cl,i18n:gr,onResetView:()=>Ga(0),onWakeUp:Xf,onDemoGoodbye:()=>{di?(mr.configure({mode:"bites",bitesLimit:1}),mr.recordBite()):Pl()},onConfigChange:r=>{!r.sleeping&&Fe==="sleeping"?Xf(r):Gr(r.dusk)}});Dn.addEventListener("pointerdown",r=>{if(en||Bt||Ft||Fe==="switching"||Yu.isOpen()||!r.isPrimary||r.button!==0)return;if(ks(),Fe==="sleeping"){Ft={id:r.pointerId,x:r.clientX,y:r.clientY,startX:r.clientX,startY:r.clientY,moved:!1,scale:360/Dn.clientWidth,petting:!1,zone:null,lastSample:performance.now()},Dn.setPointerCapture(r.pointerId);return}let e=De.touchDog(r.clientX,r.clientY),t=!!e;Ft={id:r.pointerId,x:r.clientX,y:r.clientY,startX:r.clientX,startY:r.clientY,moved:!1,scale:360/Dn.clientWidth,petting:t,zone:e,lastSample:performance.now()},Dn.setPointerCapture(r.pointerId),Dn.classList.add(t?"petting":"dragging"),t&&Fe!=="eating"&&(clearTimeout($f),Vr.textContent!==Xu&&(Qf=Vr.textContent),Vr.textContent=Xu)});Dn.addEventListener("pointermove",r=>{if(!(en||Bt||Ft?.id!==r.pointerId))if(!Ft.moved&&Math.hypot(r.clientX-Ft.startX,r.clientY-Ft.startY)>10&&(Ft.moved=!0),Ft.petting){let e=performance.now();if(e-Ft.lastSample<65)return;Ft.lastSample=e;let t=De.touchDog(r.clientX,r.clientY);t?t==="head"&&Ft.moved&&e-Tl>1450&&(Tl=e,_t.purr(On)):De.releaseDog()}else Ga(Hr-(r.clientX-Ft.x)*Ft.scale),Ft.x=r.clientX});for(let r of["pointerup","pointercancel","lostpointercapture"])Dn.addEventListener(r,e=>{if(Ft?.id!==e.pointerId)return;let{petting:t,zone:n,moved:i}=Ft;if(Ft=null,Dn.classList.remove("dragging","petting"),t&&(De.releaseDog(),$f=setTimeout(()=>{Vr.textContent===Xu&&(Vr.textContent=Qf)},1150)),r==="pointerup"&&!i){if(Fe==="sleeping"){De.triggerSleepTap(),_t.snore(On);return}if(t&&Fe!=="eating"&&Fe!=="goodbye"){if(n==="nose")De.triggerSneeze()&&_t.sneeze(On);else if(n==="ear")De.triggerEarFlick()&&_t.purr(On);else if(n==="head"){let s=performance.now();s-Tl>900&&(Tl=s,_t.purr(On))}}else if(!t){let s=De.tapStage(e.clientX,e.clientY);s==="bowl"?(De.nudgeBowl(1.15),_t.bowlTap(!1)):s==="floor"&&_t.floorTap()}}});Dn.addEventListener("keydown",r=>{if(!(en||Bt||Yu.isOpen())){if(r.key==="ArrowLeft")Ga(Hr+20);else if(r.key==="ArrowRight")Ga(Hr-20);else if(r.key==="Home")Ga(0);else return;r.preventDefault()}});function Al(r){let{left:e,top:t,width:n,height:i}=r.getBoundingClientRect();return{x:e+n/2,y:t+i/2}}function tm(r,e){let t=new Image;return t.src=wn("menu-"+r+".webp"),t.alt="",t.className="food-ghost",t.setAttribute("aria-hidden","true"),document.body.append(t),Il(t,e),t}function El(r,e){let t=document.createElement("div");t.className="care-ghost",t.setAttribute("aria-hidden","true");let n=r.querySelector("svg");return n&&t.append(n.cloneNode(!0)),document.body.append(t),Il(t,e),t}function Il(r,{x:e,y:t}){r.style.left=e+"px",r.style.top=t+"px"}function zs(r,e,t,n){if(Ha.matches||!t){r.remove();return}r.animate([{left:e.x+"px",top:e.y+"px",opacity:1},{left:t.x+"px",top:t.y+"px",opacity:0,transform:"translate(-50%, -50%) scale(.55)"}],{duration:n?230:160,easing:"ease-out"}).finished.then(()=>r.remove(),()=>r.remove())}function Av(r,e){let t=Kn.getBoundingClientRect();fr.style.left=r.x-t.left+"px",fr.style.top=r.y-t.top+r.radius*.2+"px",fr.style.width=Math.max(70,r.radius*2.2)+"px",fr.style.height=Math.max(32,r.radius*.95)+"px",fr.dataset.mode=e,fr.hidden=!1}function Zu(){let r=Jf&&Fe==="hungry"&&!en&&!Bt;Vu.classList.toggle("show-cue",r),!en&&!Bt&&(fr.hidden=!0)}function Rl(r){let e=De.bowlScreenPosition();if(!e)return!1;let t=Math.max(82,e.radius*1.32+38),n=Math.max(72,e.radius*.92+36),i=((r.x-e.x)/t)**2+((r.y-e.y)/n)**2<=1;return Av(e,i?"hot":"drag"),i}function ku(r,e,t,n){if(Mn||di||Fe!=="hungry"&&Fe!=="happy"){n?.remove();return}if(ks(),_t.isMuted()||gr.speakCare(r),r==="water"){if(!De.startDrink()){n?.remove();return}Mn=!0,De.setMouthCrumbs(!1),ii();let i=De.bowlScreenPosition();(n||!Ha.matches)&&zs(n??El(e,t),t,i,!0);for(let s of[520,900,1280,1660,2040])setTimeout(()=>{Fe!=="sleeping"&&Fe!=="goodbye"&&_t.lapWater()},s);setTimeout(()=>{Mn=!1,Fe!=="sleeping"&&Fe!=="goodbye"&&(De.cheer("soft","#6ac4ec"),ii())},2850);return}if(r==="towel"){if(!De.wipeMouth()){n?.remove();return}Mn=!0,ii();let i=De.dogScreenPosition();(n||!Ha.matches)&&zs(n??El(e,t),t,i,!0),_t.wipe(),setTimeout(()=>{Mn=!1,Fe!=="sleeping"&&Fe!=="goodbye"&&(De.cheer("soft","#e6a66c"),ii())},1250);return}if(r==="comb"){if(!De.startComb()){n?.remove();return}Mn=!0,ii();let i=De.dogScreenPosition();(n||!Ha.matches)&&zs(n??El(e,t),t,i,!0),_t.brush(),setTimeout(()=>{Fe!=="sleeping"&&Fe!=="goodbye"&&_t.brush()},650),setTimeout(()=>{Fe!=="sleeping"&&Fe!=="goodbye"&&_t.purr(On)},1150),setTimeout(()=>{Mn=!1,Fe!=="sleeping"&&Fe!=="goodbye"&&ii()},2200)}}for(let r of Kf){let n=function(i){if(Bt?.id!==i.pointerId)return;let{ghost:s,brushed:a,wiped:o}=Bt;if(Bt=null,r.classList.remove("dragging"),De.releaseDog(),fr.hidden=!0,s){t=!0;let l={x:i.clientX,y:i.clientY};i.type==="pointerup"?e==="water"&&Rl(l)?ku("water",r,l,s):e==="towel"&&!o&&De.touchDog(l.x,l.y)?(De.releaseDog(),ku("towel",r,l,s)):e==="comb"&&a?(s.remove(),_t.purr(On),De.cheer("soft","#ffe694")):zs(s,l,Al(r),!1):s.remove()}Zu()},e=r.dataset.care,t=!1;r.addEventListener("click",i=>{if(i.detail&&t){t=!1;return}ku(e,r,Al(r))}),r.addEventListener("pointerdown",i=>{!i.isPrimary||i.button!==0||Ft||en||Bt||r.disabled||(ks(),t=!1,Bt={id:i.pointerId,kind:e,start:{x:i.clientX,y:i.clientY},ghost:null,brushed:!1,wiped:!1},r.setPointerCapture(i.pointerId))}),r.addEventListener("pointermove",i=>{if(Bt?.id!==i.pointerId)return;let s={x:i.clientX,y:i.clientY};if(!(!Bt.ghost&&Math.hypot(s.x-Bt.start.x,s.y-Bt.start.y)<8))if(Bt.ghost??=El(r,s),r.classList.add("dragging"),Il(Bt.ghost,s),e==="water")Rl(s);else if(e==="comb")if(De.touchDog(s.x,s.y)){Bt.brushed=!0;let o=performance.now();o-Wf>420&&(Wf=o,_t.brush())}else De.releaseDog();else e==="towel"&&De.touchDog(s.x,s.y)&&!Bt.wiped&&(Bt.wiped=!0,De.wipeMouth(),_t.wipe(),ii())});for(let i of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(i,n)}async function Rv(){if(!di){di=!0;try{for(;De.nextFood()&&Fe!=="goodbye"&&Fe!=="sleeping"&&Fe!=="switching";){let r=De.nextFood(),e=Tf(r);if(Bn("eating","\u597D\u9999\u5440\uFF01"),!await De.eatNext()){De.undoFood(),Kn.dataset.renderer==="three"&&Fe==="eating"&&Bn("hungry","\u518D\u5582\u6211\u4E00\u6B21\u5427\uFF01");break}Gu+=1;let n=mr.recordBite();if(Gr(n.dusk),e.category==="soft"&&Gf[e.id]?De.setMouthCrumbs(!0,Gf[e.id]):De.hasMouthCrumbs()&&De.setMouthCrumbs(!1),De.cheer(e.category,e.heart),ka.style.color=e.heart,ka.hidden=!1,clearTimeout(wl),wl=setTimeout(()=>{ka.hidden=!0},1420),Gu%4===0?(De.triggerBurp(),_t.burp(On)):_t.bark(On),n.due){await new Promise(i=>setTimeout(i,750)),Pl();return}!De.nextFood()&&Kn.dataset.renderer==="three"?Bn("happy","\u597D\u5403\uFF01\u8C22\u8C22\u4F60\uFF01"):ii()}}finally{di=!1,ii()}}}function jf(r,e,t,n){if(!(Fe==="hungry"||Fe==="happy"||Fe==="eating")||Mn||De.bowlSize()>=qf||!De.addFood(r)){n?.remove();return}Jf=!1,ks(),_t.bowlTap(!0),_t.isMuted()||gr.speakFood(r),(n||!Ha.matches)&&zs(n??tm(r,t),t,De.bowlScreenPosition(),!0),e.classList.add("feeding"),setTimeout(()=>e.classList.remove("feeding"),320),ii(),Rv()}for(let r of Fa){let s=function(a){if(en?.id!==a.pointerId)return;let{ghost:o}=en;if(en=null,t.classList.remove("dragging"),o){i=!0;let l={x:a.clientX,y:a.clientY};a.type==="pointerup"&&Rl(l)?jf(e,t,l,o):a.type==="pointerup"?(zs(o,l,Al(n),!1),Vr.textContent="\u628A\u98DF\u6750\u653E\u8FDB\u4EAE\u4EAE\u7684\u98DF\u76C6\u5427\uFF01"):o.remove()}Zu()},{id:e}=r,t=document.createElement("button");t.type="button",t.className="food-card",t.dataset.food=e,t.setAttribute("aria-label",gr.foodName(e)),t.disabled=!0;let n=new Image;n.alt="",n.src=wn("menu-"+e+".webp"),n.draggable=!1,t.append(n),e===Fa[0].id&&t.append(wv.content.cloneNode(!0));let i=!1;t.addEventListener("click",a=>{if(a.detail&&i){i=!1;return}jf(e,t,Al(n))}),t.addEventListener("pointerdown",a=>{!a.isPrimary||a.button!==0||Ft||en||Bt||t.disabled||(i=!1,en={id:a.pointerId,start:{x:a.clientX,y:a.clientY},ghost:null},t.setPointerCapture(a.pointerId))}),t.addEventListener("pointermove",a=>{if(en?.id!==a.pointerId)return;let o={x:a.clientX,y:a.clientY};!en.ghost&&Math.hypot(o.x-en.start.x,o.y-en.start.y)<8||(en.ghost??=tm(e,o),Vu.classList.remove("show-cue"),t.classList.add("dragging"),Il(en.ghost,o),Rl(o))});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,s);qu.push(t),Vu.append(t)}gr.onChange(()=>{for(let r of qu)r.setAttribute("aria-label",gr.foodName(r.dataset.food))});for(let r of Hu){let e=r.dataset.breed,t=new Image;t.src=wn("dog-"+e+".webp"),t.alt="",t.draggable=!1,r.append(t),r.addEventListener("click",async()=>{if(!(e===On||Ft||en||Bt||di||Mn||Fe==="goodbye"||Fe==="sleeping"))if(ks(),clearTimeout(wl),ka.hidden=!0,Bn("switching","\u72D7\u72D7\u9A6C\u4E0A\u5C31\u6765\u2026"),await De.selectDog(e)){On=e,Dn.setAttribute("aria-label",r.getAttribute("aria-label")+"\u548C\u5B83\u7684\u98DF\u76C6");for(let n of Hu)n.setAttribute("aria-pressed",String(n===r));Bn("hungry","\u6C6A\u6C6A\uFF01\u6211\u997F\u5566\uFF01")}else Kn.dataset.renderer==="three"&&Bn("hungry","\u8FD9\u53EA\u72D7\u72D7\u6682\u65F6\u6CA1\u80FD\u51FA\u73B0\u3002")})}setInterval(()=>{if(Kn.dataset.renderer!=="three"||Fe==="loading"||Fe==="switching")return;let r=mr.snapshot();if(Fe!=="goodbye"&&Gr(r.dusk),r.sleeping&&Fe!=="sleeping"){De.setSleeping(!0,!1),Bn("sleeping","\u72D7\u72D7\u5DF2\u7ECF\u547C\u547C\u7761\u7740\u5566\uFF0C\u660E\u5929\u518D\u89C1\u54E6\u3002");return}if(r.sleepyWarning&&!di&&!Mn&&(Fe==="hungry"||Fe==="happy")){let e=performance.now();e-Wu>16e3&&(Wu=e,De.triggerYawn()&&_t.yawn(On))}r.due&&!di&&!Mn&&Fe!=="goodbye"&&Fe!=="sleeping"&&Pl()},1e3);function Ku(){let r=Kn.dataset.renderer==="three";if(Yf.hidden=!r,Zf.hidden=!r,ju.hidden=!r,!r)Bn("unavailable","\u8FD9\u53F0\u8BBE\u5907\u6682\u65F6\u770B\u4E0D\u5230\u72D7\u72D7\u3002");else{em();let e=mr.snapshot();Gr(e.dusk),e.sleeping?(De.setSleeping(!0,!0),Bn("sleeping","\u72D7\u72D7\u5DF2\u7ECF\u547C\u547C\u7761\u7740\u5566\uFF0C\u660E\u5929\u518D\u89C1\u54E6\u3002")):e.due?Pl():Bn("hungry","\u6C6A\u6C6A\uFF01\u6211\u997F\u5566\uFF01")}}De.ready.then(Ku);Dn.addEventListener("webglcontextlost",Ku);Dn.addEventListener("webglcontextrestored",Ku);"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
