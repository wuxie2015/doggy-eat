(()=>{function En(r){return globalThis.__PUPPY_ASSETS?.[r]??"./assets/"+r}var Sp=1,Ep=2;var zh=0,rm=1,Ni=2;var Er=100,sm=101,am=102;var om=200,lm=201,cm=202,hm=203,gc=204,vc=205,um=206,dm=207,pm=208,fm=209,mm=210,gm=211,vm=212,ym=213,_m=214,xm=0,Mm=1,bm=2,Sm=3,Em=4,wm=5,Tm=6,Am=7;var wp=4;var Qu="attached",Rm="detached",ll=300,fs=301,ms=302,ua=303,yc=304,cl=306,Un=1e3,kn=1001,da=1002,Tn=1003,Hh=1004;var cs=1005;var zt=1006,aa=1007;var ii=1008,Tp=1008,Qi=1009,Ap=1010,Rp=1011,pa=1012,kh=1013,wr=1014,fn=1015,gn=1016,Vh=1017,Gh=1018,gs=1020,Cp=35902,Pp=1021,Ip=1022,wn=1023,Lp=1024,Np=1025,fa=1026,vs=1027,Wh=1028,Xh=1029,Up=1030,jh=1031;var qh=1033,Ro=33776,Co=33777,Po=33778,Io=33779,_c=35840,xc=35841,Mc=35842,bc=35843,Sc=36196,Ec=37492,wc=37496,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Ic=37813,Lc=37814,Nc=37815,Uc=37816,Dc=37817,Oc=37818,Bc=37819,Fc=37820,zc=37821,Lo=36492,Hc=36494,kc=36495,Dp=36283,Vc=36284,Gc=36285,Wc=36286;var ys=2300,_s=2301,Ll=2302,ed=2400,td=2401,nd=2402;var Op=0,hl=1,Ra=2;var Zi="",Et="srgb",Yt="srgb-linear",ul="linear",Mt="srgb";var Xr=7680;var Cm=512,Pm=513,Im=514,Lm=515,Nm=516,Um=517,Dm=518,Om=519,Xc=35044;var id="300 es",xs=2e3,No=2001,er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=1234567,us=Math.PI/180,Ms=180/Math.PI;function zn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(on[255&r]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]+"-"+on[255&e]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[63&t|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[255&n]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Xt(r,e,t){return Math.max(e,Math.min(t,r))}function jc(r,e){return(r%e+e)%e}function oa(r,e,t){return(1-t)*r+t*e}function Qn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function vt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Qe={DEG2RAD:us,RAD2DEG:Ms,generateUUID:zn,clamp:Xt,euclideanModulo:jc,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:oa,damp:function(r,e,t,n){return oa(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(jc(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(rd=r);let e=rd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*us},radToDeg:function(r){return r*Ms},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:vt,denormalize:Qn},fe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],g=i[0],m=i[3],v=i[6],y=i[1],_=i[4],x=i[7],E=i[2],M=i[5],T=i[8];return s[0]=a*g+o*y+l*E,s[3]=a*m+o*_+l*M,s[6]=a*v+o*x+l*T,s[1]=c*g+h*y+d*E,s[4]=c*m+h*_+d*M,s[7]=c*v+h*x+d*T,s[2]=u*g+p*y+f*E,s[5]=u*m+p*_+f*M,s[8]=u*v+p*x+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+n*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=u*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new it;function Bp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ma(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Bm(){let r=ma("canvas");return r.style.display="block",r}var sd={};function sa(r){r in sd||(sd[r]=!0,console.warn(r))}var ct={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Mt&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?ul:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ds(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var ad=[.64,.33,.3,.6,.15,.06],od=[.2126,.7152,.0722],ld=[.3127,.329],cd=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),jr;ct.define({[Yt]:{primaries:ad,whitePoint:ld,transfer:ul,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:od,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:ad,whitePoint:ld,transfer:Mt,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:od,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}});var qc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{jr===void 0&&(jr=ma("canvas")),jr.width=e.width,jr.height=e.height;let n=jr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=jr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*wi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*wi(t[n]/255)):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fm=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ul(i[a].image)):s.push(Ul(i[a]))}else s=Ul(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ul(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zm=0,rn=class r extends er{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=zn(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=ll,rn.DEFAULT_ANISOTROPY=1;var mt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,E=(v+1)/2,M=(h+u)/4,T=(d+g)/4,A=(f+m)/4;return _>x&&_>E?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=M/n,s=T/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=M/i,s=A/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=T/s,i=A/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-f)*(m-f)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends er{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Do=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(d!==g||l!==u||c!==p||h!==f){let m=1-o,v=l*u+c*p+h*f+d*g,y=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let E=Math.sqrt(_),M=Math.atan2(E,v*y);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E}let x=o*y;if(l=l*m+u*x,c=c*m+p*x,h=h*m+f*x,d=d*m+g*x,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),p=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new S,ud=new Ot,cn=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(s,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(e.matrixWorld),this.union(Xa)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),ja.subVectors(this.max,js),qr.subVectors(e.a,js),Yr.subVectors(e.b,js),Zr.subVectors(e.c,js),Gi.subVectors(Yr,qr),Wi.subVectors(Zr,Yr),vr.subVectors(qr,Zr);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-vr.z,vr.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,vr.z,0,-vr.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-vr.y,vr.x,0];return!!Ol(t,qr,Yr,Zr,ja)&&(t=[1,0,0,0,1,0,0,0,1],!!Ol(t,qr,Yr,Zr,ja)&&(qa.crossVectors(Gi,Wi),t=[qa.x,qa.y,qa.z],Ol(t,qr,Yr,Zr,ja)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Kn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new S,new S,new S,new S,new S,new S,new S,new S],Kn=new S,Xa=new cn,qr=new S,Yr=new S,Zr=new S,Gi=new S,Wi=new S,vr=new S,js=new S,ja=new S,qa=new S,yr=new S;function Ol(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){yr.fromArray(r,s);let o=i.x*Math.abs(yr.x)+i.y*Math.abs(yr.y)+i.z*Math.abs(yr.z),l=e.dot(yr),c=t.dot(yr),h=n.dot(yr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hm=new cn,qs=new S,Bl=new S,An=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(qs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Bl)),this.expandByPoint(qs.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new S,Fl=new S,Ya=new S,Xi=new S,zl=new S,Za=new S,Hl=new S,Tr=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Fl.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Fl);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ya),o=Xi.dot(this.direction),l=-Xi.dot(Ya),c=Xi.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fl).addScaledVector(Ya,u),p}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,i,s){zl.subVectors(t,e),Za.subVectors(n,e),Hl.crossVectors(zl,Za);let a,o=this.direction.dot(Hl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Xi.subVectors(this.origin,e);let l=a*this.direction.dot(Za.crossVectors(Xi,Za));if(l<0)return null;let c=a*this.direction.dot(zl.cross(Xi));if(c<0||l+c>o)return null;let h=-a*Xi.dot(Hl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class r{constructor(e,t,n,i,s,a,o,l,c,h,d,u,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,u,p,f,g,m)}set(e,t,n,i,s,a,o,l,c,h,d,u,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Kr.setFromMatrixColumn(e,0).length(),s=1/Kr.setFromMatrixColumn(e,1).length(),a=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u-g*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,Vm)}lookAt(e,t,n){let i=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ji.crossVectors(n,Ln),ji.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ji.crossVectors(n,Ln)),ji.normalize(),Ka.crossVectors(Ln,ji),i[0]=ji.x,i[4]=Ka.x,i[8]=Ln.x,i[1]=ji.y,i[5]=Ka.y,i[9]=Ln.y,i[2]=ji.z,i[6]=Ka.z,i[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],g=n[6],m=n[10],v=n[14],y=n[3],_=n[7],x=n[11],E=n[15],M=i[0],T=i[4],A=i[8],P=i[12],U=i[1],F=i[5],z=i[9],B=i[13],O=i[2],H=i[6],W=i[10],$=i[14],te=i[3],ce=i[7],Q=i[11],Z=i[15];return s[0]=a*M+o*U+l*O+c*te,s[4]=a*T+o*F+l*H+c*ce,s[8]=a*A+o*z+l*W+c*Q,s[12]=a*P+o*B+l*$+c*Z,s[1]=h*M+d*U+u*O+p*te,s[5]=h*T+d*F+u*H+p*ce,s[9]=h*A+d*z+u*W+p*Q,s[13]=h*P+d*B+u*$+p*Z,s[2]=f*M+g*U+m*O+v*te,s[6]=f*T+g*F+m*H+v*ce,s[10]=f*A+g*z+m*W+v*Q,s[14]=f*P+g*B+m*$+v*Z,s[3]=y*M+_*U+x*O+E*te,s[7]=y*T+_*F+x*H+E*ce,s[11]=y*A+_*z+x*W+E*Q,s[15]=y*P+_*B+x*$+E*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],y=d*m*c-g*u*c+g*l*p-o*m*p-d*l*v+o*u*v,_=f*u*c-h*m*c-f*l*p+a*m*p+h*l*v-a*u*v,x=h*g*c-f*d*c+f*o*p-a*g*p-h*o*v+a*d*v,E=f*d*l-h*g*l-f*o*u+a*g*u+h*o*m-a*d*m,M=t*y+n*_+i*x+s*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=y*T,e[1]=(g*u*s-d*m*s-g*i*p+n*m*p+d*i*v-n*u*v)*T,e[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*v+n*l*v)*T,e[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*p-n*l*p)*T,e[4]=_*T,e[5]=(h*m*s-f*u*s+f*i*p-t*m*p-h*i*v+t*u*v)*T,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*v-t*l*v)*T,e[7]=(a*u*s-h*l*s+h*i*c-t*u*c-a*i*p+t*l*p)*T,e[8]=x*T,e[9]=(f*d*s-h*g*s-f*n*p+t*g*p+h*n*v-t*d*v)*T,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*v+t*o*v)*T,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*p-t*o*p)*T,e[12]=E*T,e[13]=(h*g*i-f*d*i+f*n*u-t*g*u-h*n*m+t*d*m)*T,e[14]=(f*o*i-a*g*i-f*n*l+t*g*l+a*n*m-t*o*m)*T,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,g=a*h,m=a*d,v=o*d,y=l*c,_=l*h,x=l*d,E=n.x,M=n.y,T=n.z;return i[0]=(1-(g+v))*E,i[1]=(p+x)*E,i[2]=(f-_)*E,i[3]=0,i[4]=(p-x)*M,i[5]=(1-(u+v))*M,i[6]=(m+y)*M,i[7]=0,i[8]=(f+_)*T,i[9]=(m-y)*T,i[10]=(1-(u+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Kr.set(i[0],i[1],i[2]).length(),a=Kr.set(i[4],i[5],i[6]).length(),o=Kr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Jn.copy(this);let l=1/s,c=1/a,h=1/o;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,f;if(o===xs)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==No)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),u=(t+e)*c,p=(n+i)*h,f,g;if(o===xs)f=(a+s)*d,g=-2*d;else{if(o!==No)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,g=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kr=new S,Jn=new He,km=new S(0,0,0),Vm=new S(1,1,1),ji=new S,Ka=new S,Ln=new S,dd=new He,pd=new Ot,hn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Gm=0,fd=new S,Jr=new Ot,yi=new He,Ja=new S,Ys=new S,Wm=new S,Xm=new Ot,md=new S(1,0,0),gd=new S(0,1,0),vd=new S(0,0,1),yd={type:"added"},jm={type:"removed"},$r={type:"childadded",child:null},kl={type:"childremoved",child:null},Lt=class r extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new hn,n=new Ot,i=new S(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new it}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ys,Ja,this.up):yi.lookAt(Ja,Ys,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),Jr.setFromRotationMatrix(yi),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),kl.child=e,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Lt.DEFAULT_UP=new S(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new S,_i=new S,Vl=new S,xi=new S,Qr=new S,es=new S,_d=new S,Gl=new S,Wl=new S,Xl=new S,jl=new mt,ql=new mt,Yl=new mt,Si=class r{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){$n.subVectors(i,t),_i.subVectors(n,t),Vl.subVectors(e,t);let a=$n.dot($n),o=$n.dot(_i),l=$n.dot(Vl),c=_i.dot(_i),h=_i.dot(Vl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return jl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),jl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(jl,s.x),a.addScaledVector(ql,s.y),a.addScaledVector(Yl,s.z),a}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),_i.subVectors(e,t),$n.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),.5*$n.cross(_i).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Qr.subVectors(i,n),es.subVectors(s,n),Gl.subVectors(e,n);let l=Qr.dot(Gl),c=es.dot(Gl);if(l<=0&&c<=0)return t.copy(n);Wl.subVectors(e,i);let h=Qr.dot(Wl),d=es.dot(Wl);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Qr,a);Xl.subVectors(e,s);let p=Qr.dot(Xl),f=es.dot(Xl);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(es,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return _d.subVectors(s,i),o=(d-h)/(d-h+(p-f)),t.copy(i).addScaledVector(_d,o);let v=1/(m+g+u);return a=g*v,o=u*v,t.copy(n).addScaledVector(Qr,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Zl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=jc(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Zl(a,s,e+1/3),this.g=Zl(a,s,e),this.b=Zl(a,s,e-1/3)}return ct.toWorkingColorSpace(this,i),this}setStyle(e,t=Et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Fp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return ct.fromWorkingColorSpace(ln.copy(this),e),65536*Math.round(Xt(255*ln.r,0,255))+256*Math.round(Xt(255*ln.g,0,255))+Math.round(Xt(255*ln.b,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(ln.copy(this),t);let n=ln.r,i=ln.g,s=ln.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Et){ct.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,i=ln.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL($a);let n=oa(qi.h,$a.h,t),i=oa(qi.s,$a.s,t),s=oa(qi.l,$a.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Se;Se.NAMES=Fp;var qm=0,mn=class extends er{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=zn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=vc,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gc&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==Er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ht=class extends mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ei=Ym();function Ym(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Zm(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Xt(r,-65504,65504),Ei.floatView[0]=r;let e=Ei.uint32View[0],t=e>>23&511;return Ei.baseTable[t]+((8388607&e)>>Ei.shiftTable[t])}function Km(r){let e=r>>10;return Ei.uint32View[0]=Ei.mantissaTable[Ei.offsetTable[e]+(1023&r)]+Ei.exponentTable[e],Ei.floatView[0]}var Ui={toHalfFloat:Zm,fromHalfFloat:Km},Wt=new S,Qa=new fe,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xc&&(e.usage=this.usage),e}};var tr=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oo=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ce=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jm=0,Fn=new He,Kl=new Lt,ts=new S,Nn=new cn,Zs=new cn,nn=new S,dt=class r extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bp(e)?Oo:tr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new it().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Nn.min,Zs.min),Nn.expandByPoint(nn),nn.addVectors(Nn.max,Zs.max),Nn.expandByPoint(nn)):(Nn.expandByPoint(Zs.min),Nn.expandByPoint(Zs.max))}Nn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)nn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(nn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(e,c),nn.add(ts)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new S,l[A]=new S;let c=new S,h=new S,d=new S,u=new fe,p=new fe,f=new fe,g=new S,m=new S;function v(A,P,U){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,U),u.fromBufferAttribute(s,A),p.fromBufferAttribute(s,P),f.fromBufferAttribute(s,U),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let F=1/(p.x*f.y-f.x*p.y);isFinite(F)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(F),o[A].add(g),o[P].add(g),o[U].add(g),l[A].add(m),l[P].add(m),l[U].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,P=y.length;A<P;++A){let U=y[A],F=U.start;for(let z=F,B=F+U.count;z<B;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new S,x=new S,E=new S,M=new S;function T(A){E.fromBufferAttribute(i,A),M.copy(E);let P=o[A];_.copy(P),_.sub(E.multiplyScalar(E.dot(P))).normalize(),x.crossVectors(M,P);let U=x.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,U)}for(let A=0,P=y.length;A<P;++A){let U=y[A],F=U.start;for(let z=F,B=F+U.count;z<B;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new S,s=new S,a=new S,o=new S,l=new S,c=new S,h=new S,d=new S;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new Dt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new He,_r=new Tr,eo=new An,Md=new S,to=new S,no=new S,io=new S,Jl=new S,ro=new S,bd=new S,so=new S,Ze=class extends Lt{constructor(e=new dt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Jl.fromBufferAttribute(d,e),a?ro.addScaledVector(Jl,h):ro.addScaledVector(Jl.sub(t),h))}t.add(ro)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),_r.copy(e.ray).recast(e.near),eo.containsPoint(_r.origin)===!1&&(_r.intersectSphere(eo,Md)===null||_r.origin.distanceToSquared(Md)>(e.far-e.near)**2))return;xd.copy(s).invert(),_r.copy(e.ray).applyMatrix4(xd),n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,_r)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));y<_;y+=3)i=ao(this,v,e,n,c,h,d,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)i=ao(this,a,e,n,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<_;y+=3)i=ao(this,v,e,n,c,h,d,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)i=ao(this,a,e,n,c,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function ao(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,to),r.getVertexPosition(l,no),r.getVertexPosition(c,io);let h=(function(d,u,p,f,g,m,v,y){let _;if(_=u.side===1?f.intersectTriangle(v,m,g,!0,y):f.intersectTriangle(g,m,v,u.side===0,y),_===null)return null;so.copy(y),so.applyMatrix4(d.matrixWorld);let x=p.ray.origin.distanceTo(so);return x<p.near||x>p.far?null:{distance:x,point:so.clone(),object:d}})(r,e,t,n,to,no,io,bd);if(h){let d=new S;Si.getBarycoord(bd,to,no,io,d),i&&(h.uv=Si.getInterpolatedAttribute(i,o,l,c,d,new fe)),s&&(h.uv1=Si.getInterpolatedAttribute(s,o,l,c,d,new fe)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,l,c,d,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new S,materialIndex:0};Si.getNormal(to,no,io,u.normal),h.face=u,h.barycoord=d}return h}var bs=class r extends dt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(g,m,v,y,_,x,E,M,T,A,P){let U=x/T,F=E/A,z=x/2,B=E/2,O=M/2,H=T+1,W=A+1,$=0,te=0,ce=new S;for(let Q=0;Q<W;Q++){let Z=Q*F-B;for(let L=0;L<H;L++){let ae=L*U-z;ce[g]=ae*y,ce[m]=Z*_,ce[v]=O,c.push(ce.x,ce.y,ce.z),ce[g]=0,ce[m]=0,ce[v]=M>0?1:-1,h.push(ce.x,ce.y,ce.z),d.push(L/T),d.push(1-Q/A),$+=1}}for(let Q=0;Q<A;Q++)for(let Z=0;Z<T;Z++){let L=u+Z+H*Q,ae=u+Z+H*(Q+1),pe=u+(Z+1)+H*(Q+1),oe=u+(Z+1)+H*Q;l.push(L,ae,oe),l.push(ae,pe,oe),te+=6}o.addGroup(p,te,P),p+=te,u+=$}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(r){let e={};for(let t=0;t<r.length;t++){let n=Ss(r[t]);for(let i in n)e[i]=n[i]}return e}function zp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var $m={clone:Ss,merge:pn},si=class extends mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},va=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=xs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new S,Sd=new fe,Ed=new fe,Jt=class extends va{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ms*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*us*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ms*Math.atan(Math.tan(.5*us*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,Ed),t.subVectors(Ed,Sd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*us*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=-90,Kc=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(ns,1,e,t);i.layers=this.layers,this.add(i);let s=new Jt(ns,1,e,t);s.layers=this.layers,this.add(s);let a=new Jt(ns,1,e,t);a.layers=this.layers,this.add(a);let o=new Jt(ns,1,e,t);o.layers=this.layers,this.add(o);let l=new Jt(ns,1,e,t);l.layers=this.layers,this.add(l);let c=new Jt(ns,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===xs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==No)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Bo=class extends rn{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:fs,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jc=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bs(5,5,5),s=new si({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ze(i,s),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=zt),new Kc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},$l=new S,Qm=new S,eg=new it,bi=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$l.subVectors(n,t).cross(Qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||eg.getNormalMatrix(e),i=this.coplanarPoint($l).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new An,oo=new S,Es=class{constructor(e=new bi,t=new bi,n=new bi,i=new bi,s=new bi,a=new bi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],f=i[9],g=i[10],m=i[11],v=i[12],y=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-s,u-c,m-p,x-v).normalize(),n[1].setComponents(l+s,u+c,m+p,x+v).normalize(),n[2].setComponents(l+a,u+h,m+f,x+y).normalize(),n[3].setComponents(l-a,u-h,m-f,x-y).normalize(),n[4].setComponents(l-o,u-d,m-g,x-_).normalize(),t===xs)n[5].setComponents(l+o,u+d,m+g,x+_).normalize();else{if(t!==No)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oo.x=i.normal.x>0?e.max.x:e.min.x,oo.y=i.normal.y>0?e.max.y:e.min.y,oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function tg(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=r.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=r.SHORT;else if(o instanceof Uint32Array)d=r.UNSIGNED_INT;else if(o instanceof Int32Array)d=r.INT;else if(o instanceof Int8Array)d=r.BYTE;else if(o instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var ai=class r extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let y=v*u-a;for(let _=0;_<c;_++){let x=_*d-s;f.push(x,-y,0),g.push(0,0,1),m.push(_/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<o;y++){let _=y+c*v,x=y+c*(v+1),E=y+1+c*(v+1),M=y+1+c*v;p.push(_,x,M),p.push(x,E,M)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},rt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Te={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ni={basic:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Se(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:pn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:pn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Se(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:pn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:pn([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:pn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:pn([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:pn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:pn([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:pn([Te.common,Te.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:pn([Te.lights,Te.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ni.physical={uniforms:pn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var lo={r:0,b:0,g:0},Mr=new hn,ng=new He;function ig(r,e,t,n,i,s,a){let o=new Se(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(lo,zp(r)),n.buffers.color.setClear(lo.r,lo.g,lo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,y=f(m);y===null?g(o,h):y&&y.isColor&&(g(y,1),v=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let y=f(v);y&&(y.isCubeTexture||y.mapping===cl)?(c===void 0&&(c=new Ze(new bs(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Ss(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,x,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Mr.copy(v.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(Mr)),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==Mt,d===y&&u===y.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=y,u=y.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ze(new ai(2,2),new si({name:"BackgroundMaterial",uniforms:Ss(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=y,u=y.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function rg(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let y=[],_=[],x=[];for(let E=0;E<t;E++)y[E]=0,_[E]=0,x[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:_,attributeDivisors:x,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let y=0,_=v.length;y<_;y++)v[y]=0}function d(v){u(v,0)}function u(v,y){let _=s.newAttributes,x=s.enabledAttributes,E=s.attributeDivisors;_[v]=1,x[v]===0&&(r.enableVertexAttribArray(v),x[v]=1),E[v]!==y&&(r.vertexAttribDivisor(v,y),E[v]=y)}function p(){let v=s.newAttributes,y=s.enabledAttributes;for(let _=0,x=y.length;_<x;_++)y[_]!==v[_]&&(r.disableVertexAttribArray(_),y[_]=0)}function f(v,y,_,x,E,M,T){T===!0?r.vertexAttribIPointer(v,y,_,E,M):r.vertexAttribPointer(v,y,_,x,E,M)}function g(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,y,_,x,E){let M=!1,T=(function(A,P,U){let F=U.wireframe===!0,z=n[A.id];z===void 0&&(z={},n[A.id]=z);let B=z[P.id];B===void 0&&(B={},z[P.id]=B);let O=B[F];return O===void 0&&(O=c(r.createVertexArray()),B[F]=O),O})(x,_,y);s!==T&&(s=T,o(s.object)),M=(function(A,P,U,F){let z=s.attributes,B=P.attributes,O=0,H=U.getAttributes();for(let W in H)if(H[W].location>=0){let $=z[W],te=B[W];if(te===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(te=A.instanceColor)),$===void 0||$.attribute!==te||te&&$.data!==te.data)return!0;O++}return s.attributesNum!==O||s.index!==F})(v,x,_,E),M&&(function(A,P,U,F){let z={},B=P.attributes,O=0,H=U.getAttributes();for(let W in H)if(H[W].location>=0){let $=B[W];$===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&($=A.instanceColor));let te={};te.attribute=$,$&&$.data&&(te.data=$.data),z[W]=te,O++}s.attributes=z,s.attributesNum=O,s.index=F})(v,x,_,E),E!==null&&e.update(E,r.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(A,P,U,F){h();let z=F.attributes,B=U.getAttributes(),O=P.defaultAttributeValues;for(let H in B){let W=B[H];if(W.location>=0){let $=z[H];if($===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&($=A.instanceColor)),$!==void 0){let te=$.normalized,ce=$.itemSize,Q=e.get($);if(Q===void 0)continue;let Z=Q.buffer,L=Q.type,ae=Q.bytesPerElement,pe=L===r.INT||L===r.UNSIGNED_INT||$.gpuType===kh;if($.isInterleavedBufferAttribute){let oe=$.data,C=oe.stride,R=$.offset;if(oe.isInstancedInterleavedBuffer){for(let k=0;k<W.locationSize;k++)u(W.location+k,oe.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let k=0;k<W.locationSize;k++)d(W.location+k);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let k=0;k<W.locationSize;k++)f(W.location+k,ce/W.locationSize,L,te,C*ae,(R+ce/W.locationSize*k)*ae,pe)}else{if($.isInstancedBufferAttribute){for(let oe=0;oe<W.locationSize;oe++)u(W.location+oe,$.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let oe=0;oe<W.locationSize;oe++)d(W.location+oe);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let oe=0;oe<W.locationSize;oe++)f(W.location+oe,ce/W.locationSize,L,te,ce*ae,ce/W.locationSize*oe*ae,pe)}}else if(O!==void 0){let te=O[H];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(W.location,te);break;case 3:r.vertexAttrib3fv(W.location,te);break;case 4:r.vertexAttrib4fv(W.location,te);break;default:r.vertexAttrib1fv(W.location,te)}}}}p()})(v,y,_,x),E!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in n){let y=n[v];for(let _ in y){let x=y[_];for(let E in x)l(x[E].object),delete x[E];delete y[_]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let y=n[v.id];for(let _ in y){let x=y[_];for(let E in x)l(x[E].object),delete x[E];delete y[_]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let y in n){let _=n[y];if(_[v.id]===void 0)continue;let x=_[v.id];for(let E in x)l(x[E].object),delete x[E];delete _[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function sg(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,n,1)}}}function ag(r,e,t,n){let i;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(u){return u===wn||n.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Qi&&n.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==fn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function og(r){let e=this,t=null,n=0,i=!1,s=!1,a=new bi,o=new it,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=u+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=u;y!==f;++y,_+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,y=4*v,_=m.clippingState||null;l.value=_,_=c(p,d,y,u);for(let x=0;x!==y;++x)_[x]=t[x];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function lg(r){let e=new WeakMap;function t(i,s){return s===ua?i.mapping=fs:s===yc&&(i.mapping=ms),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===ua||s===yc){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Jc(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var ws=class extends va{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wd=[.125,.215,.35,.446,.526,.582],Ks=20,Ql=new ws,Td=new Se,ec=null,tc=0,nc=0,ic=!1,Sr=(1+Math.sqrt(5))/2,is=1/Sr,Ad=[new S(-Sr,is,0),new S(Sr,is,0),new S(-is,0,Sr),new S(is,0,Sr),new S(0,Sr,-is),new S(0,Sr,is),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],Fo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ec,tc,nc),this._renderer.xr.enabled=ic,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:gn,format:wn,colorSpace:Yt,depthBuffer:!1},i=Rd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+wd.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=wd[u-a+4-1]:u===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,y=[m,m,v,m,v,v,m,m,v,v,m,v],_=6,x=6,E=3,M=2,T=1,A=new Float32Array(E*x*_),P=new Float32Array(M*x*_),U=new Float32Array(T*x*_);for(let z=0;z<_;z++){let B=z%3*2/3-1,O=z>2?0:-1,H=[B,O,0,B+2/3,O,0,B+2/3,O+1,0,B,O,0,B+2/3,O+1,0,B,O+1,0];A.set(H,E*x*z),P.set(y,M*x*z);let W=[z,z,z,z,z,z];U.set(W,T*x*z)}let F=new dt;F.setAttribute("position",new Dt(A,E)),F.setAttribute("uv",new Dt(P,M)),F.setAttribute("faceIndex",new Dt(U,T)),o.push(F),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ks),h=new S(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Ql)}_sceneToCubeUV(e,t,n,i){let s=new Jt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Td),l.toneMapping=0,l.autoClear=!1;let d=new Ht({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Ze(new bs,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(Td),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let v=this._cubeSize;co(i,m*v,g>2?v:0,v,v),l.setRenderTarget(i),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fs||e.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cd());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;co(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ql)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ad[(i-s-1)%Ad.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ze(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Ks;g>Ks&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let x=0;x<Ks;++x){let E=x/f,M=Math.exp(-E*E/2);m.push(M),x===0?v+=M:x<g&&(v+=2*M)}for(let x=0;x<m.length;x++)m[x]=m[x]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let _=this._sizeLods[i];co(t,3*_*(i>y-4?i-y+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Ql)}};function Rd(r,e,t){let n=new Ti(r,e,t);return n.texture.mapping=cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Cd(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Pd(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function cg(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===ua||s===yc,o=s===fs||s===ms;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Fo(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new Fo(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function hg(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&sa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ug(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let m=0,v=g.length;m<v;m+=3){let y=g[m+0],_=g[m+1],x=g[m+2];c.push(y,_,_,x,x,y)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let y=m+0,_=m+1,x=m+2;c.push(y,_,_,x,x,y)}}}let p=new(Bp(c)?Oo:tr)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function dg(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,n,1)}}}function pg(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function fg(r,e,t){let n=new WeakMap,i=new mt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==h){let A=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),f===!0&&(y=3);let _=a.attributes.position.count*y,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*x*4*h),M=new Do(E,_,x,h);M.type=fn,M.needsUpdate=!0;let T=4*y;for(let P=0;P<h;P++){let U=g[P],F=m[P],z=v[P],B=_*x*4*P;for(let O=0;O<U.count;O++){let H=O*T;u===!0&&(i.fromBufferAttribute(U,O),E[B+H+0]=i.x,E[B+H+1]=i.y,E[B+H+2]=i.z,E[B+H+3]=0),p===!0&&(i.fromBufferAttribute(F,O),E[B+H+4]=i.x,E[B+H+5]=i.y,E[B+H+6]=i.z,E[B+H+7]=0),f===!0&&(i.fromBufferAttribute(z,O),E[B+H+8]=i.x,E[B+H+9]=i.y,E[B+H+10]=i.z,E[B+H+11]=z.itemSize===4?i.w:1)}}d={count:h,texture:M,size:new fe(_,x)},n.set(a,d),a.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function mg(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var zo=class extends rn{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==fa&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fa&&(n=wr),n===void 0&&h===vs&&(n=gs),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kp=new rn,Id=new zo(1,1),Vp=new Do,Gp=new Zc,Wp=new Bo,Ld=[],Nd=[],Ud=new Float32Array(16),Dd=new Float32Array(9),Od=new Float32Array(4);function Us(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Ld[i];if(s===void 0&&(s=new Float32Array(i),Ld[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function $t(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Qt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function dl(r,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function gg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function vg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2fv(this.addr,e),Qt(t,e)}}function yg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;r.uniform3fv(this.addr,e),Qt(t,e)}}function _g(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4fv(this.addr,e),Qt(t,e)}}function xg(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Od.set(n),r.uniformMatrix2fv(this.addr,!1,Od),Qt(t,n)}}function Mg(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Dd.set(n),r.uniformMatrix3fv(this.addr,!1,Dd),Qt(t,n)}}function bg(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Ud.set(n),r.uniformMatrix4fv(this.addr,!1,Ud),Qt(t,n)}}function Sg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Eg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2iv(this.addr,e),Qt(t,e)}}function wg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;r.uniform3iv(this.addr,e),Qt(t,e)}}function Tg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4iv(this.addr,e),Qt(t,e)}}function Ag(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Rg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2uiv(this.addr,e),Qt(t,e)}}function Cg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;r.uniform3uiv(this.addr,e),Qt(t,e)}}function Pg(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4uiv(this.addr,e),Qt(t,e)}}function Ig(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Id.compareFunction=515,s=Id):s=kp,t.setTexture2D(e||s,i)}function Lg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gp,i)}function Ng(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Wp,i)}function Ug(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vp,i)}function Dg(r,e){r.uniform1fv(this.addr,e)}function Og(r,e){let t=Us(e,this.size,2);r.uniform2fv(this.addr,t)}function Bg(r,e){let t=Us(e,this.size,3);r.uniform3fv(this.addr,t)}function Fg(r,e){let t=Us(e,this.size,4);r.uniform4fv(this.addr,t)}function zg(r,e){let t=Us(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Hg(r,e){let t=Us(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function kg(r,e){let t=Us(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Vg(r,e){r.uniform1iv(this.addr,e)}function Gg(r,e){r.uniform2iv(this.addr,e)}function Wg(r,e){r.uniform3iv(this.addr,e)}function Xg(r,e){r.uniform4iv(this.addr,e)}function jg(r,e){r.uniform1uiv(this.addr,e)}function qg(r,e){r.uniform2uiv(this.addr,e)}function Yg(r,e){r.uniform3uiv(this.addr,e)}function Zg(r,e){r.uniform4uiv(this.addr,e)}function Kg(r,e,t){let n=this.cache,i=e.length,s=dl(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||kp,s[a])}function Jg(r,e,t){let n=this.cache,i=e.length,s=dl(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Gp,s[a])}function $g(r,e,t){let n=this.cache,i=e.length,s=dl(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Wp,s[a])}function Qg(r,e,t){let n=this.cache,i=e.length,s=dl(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Vp,s[a])}var $c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return gg;case 35664:return vg;case 35665:return yg;case 35666:return _g;case 35674:return xg;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return Sg;case 35667:case 35671:return Eg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}})(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Dg;case 35664:return Og;case 35665:return Bg;case 35666:return Fg;case 35674:return zg;case 35675:return Hg;case 35676:return kg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return jg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Qg}})(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function Bd(r,e){r.seq.push(e),r.map[e.id]=e}function e0(r,e,t){let n=r.name,i=n.length;for(rc.lastIndex=0;;){let s=rc.exec(n),a=rc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Bd(t,c===void 0?new $c(o,r,e):new Qc(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new eh(o),Bd(t,h)),t=h}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);e0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Fd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var t0=0,zd=new it;function Hd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function n0(r,e){let t=(function(n){ct._getMatrix(zd,ct.workingColorSpace,n);let i=`mat3( ${zd.elements.map((s=>s.toFixed(4)))} )`;switch(ct.getTransfer(n)){case ul:return[i,"LinearTransferOETF"];case Mt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i0(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new S;function r0(){return ct.getLuminanceCoefficients(ho),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ho.x.toFixed(4)}, ${ho.y.toFixed(4)}, ${ho.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Js(r){return r!==""}function kd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(r){return r.replace(s0,o0)}var a0=new Map;function o0(r,e){let t=rt[e];if(t===void 0){let n=a0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return th(t)}var l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(r){return r.replace(l0,c0)}function c0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Wd(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function h0(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(F){let z="SHADOWMAP_TYPE_BASIC";return F.shadowMapType===1?z="SHADOWMAP_TYPE_PCF":F.shadowMapType===2?z="SHADOWMAP_TYPE_PCF_SOFT":F.shadowMapType===3&&(z="SHADOWMAP_TYPE_VSM"),z})(t),c=(function(F){let z="ENVMAP_TYPE_CUBE";if(F.envMap)switch(F.envMapMode){case fs:case ms:z="ENVMAP_TYPE_CUBE";break;case cl:z="ENVMAP_TYPE_CUBE_UV"}return z})(t),h=(function(F){let z="ENVMAP_MODE_REFLECTION";return F.envMap&&F.envMapMode===ms&&(z="ENVMAP_MODE_REFRACTION"),z})(t),d=(function(F){let z="ENVMAP_BLENDING_NONE";if(F.envMap)switch(F.combine){case 0:z="ENVMAP_BLENDING_MULTIPLY";break;case 1:z="ENVMAP_BLENDING_MIX";break;case 2:z="ENVMAP_BLENDING_ADD"}return z})(t),u=(function(F){let z=F.envMapCubeUVHeight;if(z===null)return null;let B=Math.log2(z)-2,O=1/z;return{texelWidth:1/(3*Math.max(Math.pow(2,B),112)),texelHeight:O,maxMip:B}})(t),p=(function(F){return[F.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",F.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)})(t),f=(function(F){let z=[];for(let B in F){let O=F[B];O!==!1&&z.push("#define "+B+" "+O)}return z.join(`
`)})(s),g=i.createProgram(),m,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Js).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Js).join(`
`),v.length>0&&(v+=`
`)):(m=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),v=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?rt.tonemapping_pars_fragment:"",t.toneMapping!==0?i0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,n0("linearToOutputTexel",t.outputColorSpace),r0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=th(a),a=kd(a,t),a=Vd(a,t),o=th(o),o=kd(o,t),o=Vd(o,t),a=Gd(a),o=Gd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=y+m+a,x=y+v+o,E=Fd(i,i.VERTEX_SHADER,_),M=Fd(i,i.FRAGMENT_SHADER,x);function T(F){if(r.debug.checkShaderErrors){let z=i.getProgramInfoLog(g).trim(),B=i.getShaderInfoLog(E).trim(),O=i.getShaderInfoLog(M).trim(),H=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,E,M);else{let $=Hd(i,E,"vertex"),te=Hd(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+z+`
`+$+`
`+te)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):B!==""&&O!==""||(W=!1);W&&(F.diagnostics={runnable:H,programLog:z,vertexShader:{log:B,prefix:m},fragmentShader:{log:O,prefix:v}})}i.deleteShader(E),i.deleteShader(M),A=new ps(i,g),P=(function(z,B){let O={},H=z.getProgramParameter(B,z.ACTIVE_ATTRIBUTES);for(let W=0;W<H;W++){let $=z.getActiveAttrib(B,W),te=$.name,ce=1;$.type===z.FLOAT_MAT2&&(ce=2),$.type===z.FLOAT_MAT3&&(ce=3),$.type===z.FLOAT_MAT4&&(ce=4),O[te]={type:$.type,location:z.getAttribLocation(B,te),locationSize:ce}}return O})(i,g)}let A,P;i.attachShader(g,E),i.attachShader(g,M),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return A===void 0&&T(this),A},this.getAttributes=function(){return P===void 0&&T(this),P};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(g,37297)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}var u0=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ih(e),t.set(e,n)),n}},ih=class{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}};function d0(r,e,t,n,i,s,a){let o=new ga,l=new nh,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,y,_,x){let E=_.fog,M=x.geometry,T=m.isMeshStandardMaterial?_.environment:null,A=(m.isMeshStandardMaterial?t:e).get(m.envMap||T),P=A&&A.mapping===cl?A.image.height:null,U=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let F=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,z=F!==void 0?F.length:0,B,O,H,W,$=0;if(M.morphAttributes.position!==void 0&&($=1),M.morphAttributes.normal!==void 0&&($=2),M.morphAttributes.color!==void 0&&($=3),U){let Ue=ni[U];B=Ue.vertexShader,O=Ue.fragmentShader}else B=m.vertexShader,O=m.fragmentShader,l.update(m),H=l.getVertexShaderID(m),W=l.getFragmentShaderID(m);let te=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),Q=x.isInstancedMesh===!0,Z=x.isBatchedMesh===!0,L=!!m.map,ae=!!m.matcap,pe=!!A,oe=!!m.aoMap,C=!!m.lightMap,R=!!m.bumpMap,k=!!m.normalMap,N=!!m.displacementMap,D=!!m.emissiveMap,G=!!m.metalnessMap,b=!!m.roughnessMap,I=m.anisotropy>0,X=m.clearcoat>0,le=m.dispersion>0,j=m.iridescence>0,ue=m.sheen>0,ee=m.transmission>0,se=I&&!!m.anisotropyMap,_e=X&&!!m.clearcoatMap,de=X&&!!m.clearcoatNormalMap,ye=X&&!!m.clearcoatRoughnessMap,me=j&&!!m.iridescenceMap,be=j&&!!m.iridescenceThicknessMap,qe=ue&&!!m.sheenColorMap,Ie=ue&&!!m.sheenRoughnessMap,et=!!m.specularMap,$e=!!m.specularColorMap,ht=!!m.specularIntensityMap,re=ee&&!!m.transmissionMap,Me=ee&&!!m.thicknessMap,Ee=!!m.gradientMap,Ke=!!m.alphaMap,Ye=m.alphaTest>0,lt=!!m.alphaHash,ke=!!m.extensions,pt=0;m.toneMapped&&(te!==null&&te.isXRRenderTarget!==!0||(pt=r.toneMapping));let V={shaderID:U,shaderType:m.type,shaderName:m.name,vertexShader:B,fragmentShader:O,defines:m.defines,customVertexShaderID:H,customFragmentShaderID:W,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:Z,batchingColor:Z&&x._colorsTexture!==null,instancing:Q,instancingColor:Q&&x.instanceColor!==null,instancingMorph:Q&&x.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?r.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Yt,alphaToCoverage:!!m.alphaToCoverage,map:L,matcap:ae,envMap:pe,envMapMode:pe&&A.mapping,envMapCubeUVHeight:P,aoMap:oe,lightMap:C,bumpMap:R,normalMap:k,displacementMap:u&&N,emissiveMap:D,normalMapObjectSpace:k&&m.normalMapType===1,normalMapTangentSpace:k&&m.normalMapType===0,metalnessMap:G,roughnessMap:b,anisotropy:I,anisotropyMap:se,clearcoat:X,clearcoatMap:_e,clearcoatNormalMap:de,clearcoatRoughnessMap:ye,dispersion:le,iridescence:j,iridescenceMap:me,iridescenceThicknessMap:be,sheen:ue,sheenColorMap:qe,sheenRoughnessMap:Ie,specularMap:et,specularColorMap:$e,specularIntensityMap:ht,transmission:ee,transmissionMap:re,thicknessMap:Me,gradientMap:Ee,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ke,alphaTest:Ye,alphaHash:lt,combine:m.combine,mapUv:L&&g(m.map.channel),aoMapUv:oe&&g(m.aoMap.channel),lightMapUv:C&&g(m.lightMap.channel),bumpMapUv:R&&g(m.bumpMap.channel),normalMapUv:k&&g(m.normalMap.channel),displacementMapUv:N&&g(m.displacementMap.channel),emissiveMapUv:D&&g(m.emissiveMap.channel),metalnessMapUv:G&&g(m.metalnessMap.channel),roughnessMapUv:b&&g(m.roughnessMap.channel),anisotropyMapUv:se&&g(m.anisotropyMap.channel),clearcoatMapUv:_e&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:be&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(m.sheenRoughnessMap.channel),specularMapUv:et&&g(m.specularMap.channel),specularColorMapUv:$e&&g(m.specularColorMap.channel),specularIntensityMapUv:ht&&g(m.specularIntensityMap.channel),transmissionMapUv:re&&g(m.transmissionMap.channel),thicknessMapUv:Me&&g(m.thicknessMap.channel),alphaMapUv:Ke&&g(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(k||I),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(L||Ke),fog:!!E,useFog:m.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ce,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:$,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:pt,decodeVideoTexture:L&&m.map.isVideoTexture===!0&&ct.getTransfer(m.map.colorSpace)===Mt,decodeVideoTextureEmissive:D&&m.emissiveMap.isVideoTexture===!0&&ct.getTransfer(m.emissiveMap.colorSpace)===Mt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ke&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&m.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)v.push(y),v.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)})(v,m),(function(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],y;if(v){let _=ni[v];y=$m.clone(_.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,v){let y;for(let _=0,x=h.length;_<x;_++){let E=h[_];if(E.cacheKey===v){y=E,++y.usedTimes;break}}return y===void 0&&(y=new h0(r,v,m,s),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function p0(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function f0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Xd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function jd(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||f0),n.length>1&&n.sort(o||Xd),i.length>1&&i.sort(o||Xd)}}}function m0(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new jd,r.set(e,[i])):t>=n.length?(i=new jd,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function g0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new Se};break;case"SpotLight":t={position:new S,direction:new S,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new S,halfWidth:new S,halfHeight:new S}}return r[e.id]=t,t}}}var v0=0;function y0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function _0(r){let e=new g0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new S);let i=new S,s=new He,a=new He;return{setup:function(o){let l=0,c=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,u=0,p=0,f=0,g=0,m=0,v=0,y=0,_=0,x=0,E=0;o.sort(y0);for(let T=0,A=o.length;T<A;T++){let P=o[T],U=P.color,F=P.intensity,z=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=U.r*F,c+=U.g*F,h+=U.b*F;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],F);E++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,W=t.get(P);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=P.shadow.matrix,m++}n.directional[d]=O,d++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(U).multiplyScalar(F),O.distance=z,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[p]=O;let H=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,H.updateMatrices(P),P.castShadow&&x++),n.spotLightMatrix[p]=H.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.spotShadow[p]=W,n.spotShadowMap[p]=B,y++}p++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(U).multiplyScalar(F),O.halfWidth.set(.5*P.width,0,0),O.halfHeight.set(0,.5*P.height,0),n.rectArea[f]=O,f++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let H=P.shadow,W=t.get(P);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,n.pointShadow[u]=W,n.pointShadowMap[u]=B,n.pointShadowMatrix[u]=P.shadow.matrix,v++}n.point[u]=O,u++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(F),O.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[g]=O,g++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===d&&M.pointLength===u&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===g&&M.numDirectionalShadows===m&&M.numPointShadows===v&&M.numSpotShadows===y&&M.numSpotMaps===_&&M.numLightProbes===E||(n.directional.length=d,n.spot.length=p,n.rectArea.length=f,n.point.length=u,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+_-x,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=E,M.directionalLength=d,M.pointLength=u,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=g,M.numDirectionalShadows=m,M.numPointShadows=v,M.numSpotShadows=y,M.numSpotMaps=_,M.numLightProbes=E,n.version=v0++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let y=n.directional[c];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),c++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let y=n.rectArea[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),p++}}},state:n}}function qd(r){let e=new _0(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function x0(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new qd(r),e.set(t,[s])):n>=i.length?(s=new qd(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var rh=class extends mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function M0(r,e,t){let n=new Es,i=new fe,s=new fe,a=new mt,o=new rh({depthPacking:3201}),l=new sh,c={},h=t.maxTextureSize,d={[zh]:1,[rm]:0,[Ni]:2},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new dt;f.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ze(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function y(M,T){let A=e.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ti(i.x,i.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(T,null,A,u,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(T,null,A,p,g,null)}function _(M,T,A,P){let U=null,F=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)U=F;else if(U=A.isPointLight===!0?l:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let z=U.uuid,B=T.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let H=O[B];H===void 0&&(H=U.clone(),O[B]=H,T.addEventListener("dispose",E)),U=H}return U.visible=T.visible,U.wireframe=T.wireframe,U.side=P===3?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:d[T.side],U.alphaMap=T.alphaMap,U.alphaTest=T.alphaTest,U.map=T.map,U.clipShadows=T.clipShadows,U.clippingPlanes=T.clippingPlanes,U.clipIntersection=T.clipIntersection,U.displacementMap=T.displacementMap,U.displacementScale=T.displacementScale,U.displacementBias=T.displacementBias,U.wireframeLinewidth=T.wireframeLinewidth,U.linewidth=T.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=A),U}function x(M,T,A,P,U){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let z=e.update(M),B=M.material;if(Array.isArray(B)){let O=z.groups;for(let H=0,W=O.length;H<W;H++){let $=O[H],te=B[$.materialIndex];if(te&&te.visible){let ce=_(M,te,P,U);M.onBeforeShadow(r,M,T,A,z,ce,$),r.renderBufferDirect(A,null,z,ce,M,$),M.onAfterShadow(r,M,T,A,z,ce,$)}}}else if(B.visible){let O=_(M,B,P,U);M.onBeforeShadow(r,M,T,A,z,O,null),r.renderBufferDirect(A,null,z,O,M,null),M.onAfterShadow(r,M,T,A,z,O,null)}}let F=M.children;for(let z=0,B=F.length;z<B;z++)x(F[z],T,A,P,U)}function E(M){M.target.removeEventListener("dispose",E);for(let T in c){let A=c[T],P=M.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}this.render=function(M,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let P=r.getRenderTarget(),U=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),z=r.state;z.setBlending(0),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let B=v!==3&&this.type===3,O=v===3&&this.type!==3;for(let H=0,W=M.length;H<W;H++){let $=M[H],te=$.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;i.copy(te.mapSize);let ce=te.getFrameExtents();if(i.multiply(ce),s.copy(te.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ce.x),i.x=s.x*ce.x,te.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ce.y),i.y=s.y*ce.y,te.mapSize.y=s.y)),te.map===null||B===!0||O===!0){let Z=this.type!==3?{minFilter:Tn,magFilter:Tn}:{};te.map!==null&&te.map.dispose(),te.map=new Ti(i.x,i.y,Z),te.map.texture.name=$.name+".shadowMap",te.camera.updateProjectionMatrix()}r.setRenderTarget(te.map),r.clear();let Q=te.getViewportCount();for(let Z=0;Z<Q;Z++){let L=te.getViewport(Z);a.set(s.x*L.x,s.y*L.y,s.x*L.z,s.y*L.w),z.viewport(a),te.updateMatrices($,Z),n=te.getFrustum(),x(T,A,te.camera,$,this.type)}te.isPointLightShadow!==!0&&this.type===3&&y(te,A),te.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(P,U,F)}}var b0={[xm]:1,[bm]:6,[Em]:7,[Sm]:5,[Mm]:0,[Tm]:2,[Am]:4,[wm]:3};function S0(r,e){let t=new function(){let b=!1,I=new mt,X=null,le=new mt(0,0,0,0);return{setMask:function(j){X===j||b||(r.colorMask(j,j,j,j),X=j)},setLocked:function(j){b=j},setClear:function(j,ue,ee,se,_e){_e===!0&&(j*=se,ue*=se,ee*=se),I.set(j,ue,ee,se),le.equals(I)===!1&&(r.clearColor(j,ue,ee,se),le.copy(I))},reset:function(){b=!1,X=null,le.set(-1,0,0,0)}}},n=new function(){let b=!1,I=!1,X=null,le=null,j=null;return{setReversed:function(ue){if(I!==ue){let ee=e.get("EXT_clip_control");I?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let se=j;j=null,this.setClear(se)}I=ue},getReversed:function(){return I},setTest:function(ue){ue?pe(r.DEPTH_TEST):oe(r.DEPTH_TEST)},setMask:function(ue){X===ue||b||(r.depthMask(ue),X=ue)},setFunc:function(ue){if(I&&(ue=b0[ue]),le!==ue){switch(ue){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}le=ue}},setLocked:function(ue){b=ue},setClear:function(ue){j!==ue&&(I&&(ue=1-ue),r.clearDepth(ue),j=ue)},reset:function(){b=!1,X=null,le=null,j=null,I=!1}}},i=new function(){let b=!1,I=null,X=null,le=null,j=null,ue=null,ee=null,se=null,_e=null;return{setTest:function(de){b||(de?pe(r.STENCIL_TEST):oe(r.STENCIL_TEST))},setMask:function(de){I===de||b||(r.stencilMask(de),I=de)},setFunc:function(de,ye,me){X===de&&le===ye&&j===me||(r.stencilFunc(de,ye,me),X=de,le=ye,j=me)},setOp:function(de,ye,me){ue===de&&ee===ye&&se===me||(r.stencilOp(de,ye,me),ue=de,ee=ye,se=me)},setLocked:function(de){b=de},setClear:function(de){_e!==de&&(r.clearStencil(de),_e=de)},reset:function(){b=!1,I=null,X=null,le=null,j=null,ue=null,ee=null,se=null,_e=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,y=null,_=null,x=new Se(0,0,0),E=0,M=!1,T=null,A=null,P=null,U=null,F=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,O=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=O>=1):H.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=O>=2);let W=null,$={},te=r.getParameter(r.SCISSOR_BOX),ce=r.getParameter(r.VIEWPORT),Q=new mt().fromArray(te),Z=new mt().fromArray(ce);function L(b,I,X,le){let j=new Uint8Array(4),ue=r.createTexture();r.bindTexture(b,ue),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ee=0;ee<X;ee++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(I,0,r.RGBA,1,1,le,0,r.RGBA,r.UNSIGNED_BYTE,j):r.texImage2D(I+ee,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,j);return ue}let ae={};function pe(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function oe(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}ae[r.TEXTURE_2D]=L(r.TEXTURE_2D,r.TEXTURE_2D,1),ae[r.TEXTURE_CUBE_MAP]=L(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[r.TEXTURE_2D_ARRAY]=L(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ae[r.TEXTURE_3D]=L(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),pe(r.DEPTH_TEST),n.setFunc(3),N(!1),D(1),pe(r.CULL_FACE),k(0);let C={[Er]:r.FUNC_ADD,[sm]:r.FUNC_SUBTRACT,[am]:r.FUNC_REVERSE_SUBTRACT};C[103]=r.MIN,C[104]=r.MAX;let R={[om]:r.ZERO,[lm]:r.ONE,[cm]:r.SRC_COLOR,[gc]:r.SRC_ALPHA,[mm]:r.SRC_ALPHA_SATURATE,[pm]:r.DST_COLOR,[um]:r.DST_ALPHA,[hm]:r.ONE_MINUS_SRC_COLOR,[vc]:r.ONE_MINUS_SRC_ALPHA,[fm]:r.ONE_MINUS_DST_COLOR,[dm]:r.ONE_MINUS_DST_ALPHA,[gm]:r.CONSTANT_COLOR,[vm]:r.ONE_MINUS_CONSTANT_COLOR,[ym]:r.CONSTANT_ALPHA,[_m]:r.ONE_MINUS_CONSTANT_ALPHA};function k(b,I,X,le,j,ue,ee,se,_e,de){if(b!==0){if(u===!1&&(pe(r.BLEND),u=!0),b===5)j=j||I,ue=ue||X,ee=ee||le,I===f&&j===v||(r.blendEquationSeparate(C[I],C[j]),f=I,v=j),X===g&&le===m&&ue===y&&ee===_||(r.blendFuncSeparate(R[X],R[le],R[ue],R[ee]),g=X,m=le,y=ue,_=ee),se.equals(x)!==!1&&_e===E||(r.blendColor(se.r,se.g,se.b,_e),x.copy(se),E=_e),p=b,M=!1;else if(b!==p||de!==M){if(f===Er&&v===Er||(r.blendEquation(r.FUNC_ADD),f=Er,v=Er),de)switch(b){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}g=null,m=null,y=null,_=null,x.set(0,0,0),E=0,p=b,M=de}}else u===!0&&(oe(r.BLEND),u=!1)}function N(b){T!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),T=b)}function D(b){b!==0?(pe(r.CULL_FACE),b!==A&&(b===1?r.cullFace(r.BACK):b===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):oe(r.CULL_FACE),A=b}function G(b,I,X){b?(pe(r.POLYGON_OFFSET_FILL),U===I&&F===X||(r.polygonOffset(I,X),U=I,F=X)):oe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:pe,disable:oe,bindFramebuffer:function(b,I){return l[b]!==I&&(r.bindFramebuffer(b,I),l[b]=I,b===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=I),b===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(b,I){let X=h,le=!1;if(b){X=c.get(I),X===void 0&&(X=[],c.set(I,X));let j=b.textures;if(X.length!==j.length||X[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,ee=j.length;ue<ee;ue++)X[ue]=r.COLOR_ATTACHMENT0+ue;X.length=j.length,le=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,le=!0);le&&r.drawBuffers(X)},useProgram:function(b){return d!==b&&(r.useProgram(b),d=b,!0)},setBlending:k,setMaterial:function(b,I){b.side===2?oe(r.CULL_FACE):pe(r.CULL_FACE);let X=b.side===1;I&&(X=!X),N(X),b.blending===1&&b.transparent===!1?k(0):k(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let le=b.stencilWrite;i.setTest(le),le&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),G(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?pe(r.SAMPLE_ALPHA_TO_COVERAGE):oe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:D,setLineWidth:function(b){b!==P&&(B&&r.lineWidth(b),P=b)},setPolygonOffset:G,setScissorTest:function(b){b?pe(r.SCISSOR_TEST):oe(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+z-1),W!==b&&(r.activeTexture(b),W=b)},bindTexture:function(b,I,X){X===void 0&&(X=W===null?r.TEXTURE0+z-1:W);let le=$[X];le===void 0&&(le={type:void 0,texture:void 0},$[X]=le),le.type===b&&le.texture===I||(W!==X&&(r.activeTexture(X),W=X),r.bindTexture(b,I||ae[b]),le.type=b,le.texture=I)},unbindTexture:function(){let b=$[W];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,I){let X=a.get(I);X===void 0&&(X=new WeakMap,a.set(I,X));let le=X.get(b);le===void 0&&(le=r.getUniformBlockIndex(I,b.name),X.set(b,le))},uniformBlockBinding:function(b,I){let X=a.get(I).get(b);s.get(I)!==X&&(r.uniformBlockBinding(I,X,b.__bindingPointIndex),s.set(I,X))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){Q.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),Q.copy(b))},viewport:function(b){Z.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),Z.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},W=null,$={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,y=null,_=null,x=new Se(0,0,0),E=0,M=!1,T=null,A=null,P=null,U=null,F=null,Q.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Yd(r,e,t,n){let i=(function(s){switch(s){case Qi:case Ap:return{byteLength:1,components:1};case pa:case Rp:case gn:return{byteLength:2,components:1};case Vh:case Gh:return{byteLength:2,components:4};case wr:case kh:case fn:return{byteLength:4,components:1};case Cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Pp:case Lp:return r*e;case Np:return r*e*2;case Wh:case Xh:return r*e/i.components*i.byteLength;case Up:case jh:return r*e*2/i.components*i.byteLength;case Ip:return r*e*3/i.components*i.byteLength;case wn:case qh:return r*e*4/i.components*i.byteLength;case Ro:case Co:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Po:case Io:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xc:case bc:return Math.max(r,16)*Math.max(e,8)/4;case _c:case Mc:return Math.max(r,8)*Math.max(e,8)/2;case Sc:case Ec:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Lo:case Hc:case kc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Dp:case Vc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Gc:case Wc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E0(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,R){return p?new OffscreenCanvas(C,R):ma("canvas")}function g(C,R,k){let N=1,D=oe(C);if((D.width>k||D.height>k)&&(N=k/Math.max(D.width,D.height)),N<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let G=Math.floor(N*D.width),b=Math.floor(N*D.height);d===void 0&&(d=f(G,b));let I=R?f(G,b):d;return I.width=G,I.height=b,I.getContext("2d").drawImage(C,0,0,G,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+G+"x"+b+")."),I}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),C}return C}function m(C){return C.generateMipmaps}function v(C){r.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(C,R,k,N,D=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let G=R;if(R===r.RED&&(k===r.FLOAT&&(G=r.R32F),k===r.HALF_FLOAT&&(G=r.R16F),k===r.UNSIGNED_BYTE&&(G=r.R8)),R===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(G=r.R8UI),k===r.UNSIGNED_SHORT&&(G=r.R16UI),k===r.UNSIGNED_INT&&(G=r.R32UI),k===r.BYTE&&(G=r.R8I),k===r.SHORT&&(G=r.R16I),k===r.INT&&(G=r.R32I)),R===r.RG&&(k===r.FLOAT&&(G=r.RG32F),k===r.HALF_FLOAT&&(G=r.RG16F),k===r.UNSIGNED_BYTE&&(G=r.RG8)),R===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(G=r.RG8UI),k===r.UNSIGNED_SHORT&&(G=r.RG16UI),k===r.UNSIGNED_INT&&(G=r.RG32UI),k===r.BYTE&&(G=r.RG8I),k===r.SHORT&&(G=r.RG16I),k===r.INT&&(G=r.RG32I)),R===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(G=r.RGB8UI),k===r.UNSIGNED_SHORT&&(G=r.RGB16UI),k===r.UNSIGNED_INT&&(G=r.RGB32UI),k===r.BYTE&&(G=r.RGB8I),k===r.SHORT&&(G=r.RGB16I),k===r.INT&&(G=r.RGB32I)),R===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(G=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(G=r.RGBA16UI),k===r.UNSIGNED_INT&&(G=r.RGBA32UI),k===r.BYTE&&(G=r.RGBA8I),k===r.SHORT&&(G=r.RGBA16I),k===r.INT&&(G=r.RGBA32I)),R===r.RGB&&k===r.UNSIGNED_INT_5_9_9_9_REV&&(G=r.RGB9_E5),R===r.RGBA){let b=D?ul:ct.getTransfer(N);k===r.FLOAT&&(G=r.RGBA32F),k===r.HALF_FLOAT&&(G=r.RGBA16F),k===r.UNSIGNED_BYTE&&(G=b===Mt?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(G=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(G=r.RGB5_A1)}return G!==r.R16F&&G!==r.R32F&&G!==r.RG16F&&G!==r.RG32F&&G!==r.RGBA16F&&G!==r.RGBA32F||e.get("EXT_color_buffer_float"),G}function x(C,R){let k;return C?R===null||R===wr||R===gs?k=r.DEPTH24_STENCIL8:R===fn?k=r.DEPTH32F_STENCIL8:R===pa&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===wr||R===gs?k=r.DEPTH_COMPONENT24:R===fn?k=r.DEPTH_COMPONENT32F:R===pa&&(k=r.DEPTH_COMPONENT16),k}function E(C,R){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Tn&&C.minFilter!==zt?Math.log2(Math.max(R.width,R.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?R.mipmaps.length:1}function M(C){let R=C.target;R.removeEventListener("dispose",M),(function(k){let N=n.get(k);if(N.__webglInit===void 0)return;let D=k.source,G=u.get(D);if(G){let b=G[N.__cacheKey];b.usedTimes--,b.usedTimes===0&&A(k),Object.keys(G).length===0&&u.delete(D)}n.remove(k)})(R),R.isVideoTexture&&h.delete(R)}function T(C){let R=C.target;R.removeEventListener("dispose",T),(function(k){let N=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(N.__webglFramebuffer[G]))for(let b=0;b<N.__webglFramebuffer[G].length;b++)r.deleteFramebuffer(N.__webglFramebuffer[G][b]);else r.deleteFramebuffer(N.__webglFramebuffer[G]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[G])}else{if(Array.isArray(N.__webglFramebuffer))for(let G=0;G<N.__webglFramebuffer.length;G++)r.deleteFramebuffer(N.__webglFramebuffer[G]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let G=0;G<N.__webglColorRenderbuffer.length;G++)N.__webglColorRenderbuffer[G]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[G]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let D=k.textures;for(let G=0,b=D.length;G<b;G++){let I=n.get(D[G]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(D[G])}n.remove(k)})(R)}function A(C){let R=n.get(C);r.deleteTexture(R.__webglTexture);let k=C.source;delete u.get(k)[R.__cacheKey],a.memory.textures--}let P=0;function U(C,R){let k=n.get(C);if(C.isVideoTexture&&(function(N){let D=a.render.frame;h.get(N)!==D&&(h.set(N,D),N.update())})(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){let N=C.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void W(k,C,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+R)}let F={[Un]:r.REPEAT,[kn]:r.CLAMP_TO_EDGE,[da]:r.MIRRORED_REPEAT},z={[Tn]:r.NEAREST,[Hh]:r.NEAREST_MIPMAP_NEAREST,[cs]:r.NEAREST_MIPMAP_LINEAR,[zt]:r.LINEAR,[aa]:r.LINEAR_MIPMAP_NEAREST,[ii]:r.LINEAR_MIPMAP_LINEAR},B={[Cm]:r.NEVER,[Om]:r.ALWAYS,[Pm]:r.LESS,[Lm]:r.LEQUAL,[Im]:r.EQUAL,[Dm]:r.GEQUAL,[Nm]:r.GREATER,[Um]:r.NOTEQUAL};function O(C,R){if(R.type!==fn||e.has("OES_texture_float_linear")!==!1||R.magFilter!==zt&&R.magFilter!==aa&&R.magFilter!==cs&&R.magFilter!==ii&&R.minFilter!==zt&&R.minFilter!==aa&&R.minFilter!==cs&&R.minFilter!==ii||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,F[R.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,F[R.wrapT]),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,F[R.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,z[R.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,z[R.minFilter]),R.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Tn||R.minFilter!==cs&&R.minFilter!==ii||R.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function H(C,R){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,R.addEventListener("dispose",M));let N=R.source,D=u.get(N);D===void 0&&(D={},u.set(N,D));let G=(function(b){let I=[];return I.push(b.wrapS),I.push(b.wrapT),I.push(b.wrapR||0),I.push(b.magFilter),I.push(b.minFilter),I.push(b.anisotropy),I.push(b.internalFormat),I.push(b.format),I.push(b.type),I.push(b.generateMipmaps),I.push(b.premultiplyAlpha),I.push(b.flipY),I.push(b.unpackAlignment),I.push(b.colorSpace),I.join()})(R);if(G!==C.__cacheKey){D[G]===void 0&&(D[G]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),D[G].usedTimes++;let b=D[C.__cacheKey];b!==void 0&&(D[C.__cacheKey].usedTimes--,b.usedTimes===0&&A(R)),C.__cacheKey=G,C.__webglTexture=D[G].texture}return k}function W(C,R,k){let N=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(N=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(N=r.TEXTURE_3D);let D=H(C,R),G=R.source;t.bindTexture(N,C.__webglTexture,r.TEXTURE0+k);let b=n.get(G);if(G.version!==b.__version||D===!0){t.activeTexture(r.TEXTURE0+k);let I=ct.getPrimaries(ct.workingColorSpace),X=R.colorSpace===Zi?null:ct.getPrimaries(R.colorSpace),le=R.colorSpace===Zi||I===X?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let j=g(R.image,!1,i.maxTextureSize);j=pe(R,j);let ue=s.convert(R.format,R.colorSpace),ee=s.convert(R.type),se,_e=_(R.internalFormat,ue,ee,R.colorSpace,R.isVideoTexture);O(N,R);let de=R.mipmaps,ye=R.isVideoTexture!==!0,me=b.__version===void 0||D===!0,be=G.dataReady,qe=E(R,j);if(R.isDepthTexture)_e=x(R.format===vs,R.type),me&&(ye?t.texStorage2D(r.TEXTURE_2D,1,_e,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,_e,j.width,j.height,0,ue,ee,null));else if(R.isDataTexture)if(de.length>0){ye&&me&&t.texStorage2D(r.TEXTURE_2D,qe,_e,de[0].width,de[0].height);for(let Ie=0,et=de.length;Ie<et;Ie++)se=de[Ie],ye?be&&t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,se.width,se.height,ue,ee,se.data):t.texImage2D(r.TEXTURE_2D,Ie,_e,se.width,se.height,0,ue,ee,se.data);R.generateMipmaps=!1}else ye?(me&&t.texStorage2D(r.TEXTURE_2D,qe,_e,j.width,j.height),be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,j.width,j.height,ue,ee,j.data)):t.texImage2D(r.TEXTURE_2D,0,_e,j.width,j.height,0,ue,ee,j.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ye&&me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,_e,de[0].width,de[0].height,j.depth);for(let Ie=0,et=de.length;Ie<et;Ie++)if(se=de[Ie],R.format!==wn)if(ue!==null)if(ye){if(be)if(R.layerUpdates.size>0){let $e=Yd(se.width,se.height,R.format,R.type);for(let ht of R.layerUpdates){let re=se.data.subarray(ht*$e/se.data.BYTES_PER_ELEMENT,(ht+1)*$e/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,ht,se.width,se.height,1,ue,re)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,0,se.width,se.height,j.depth,ue,se.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ie,_e,se.width,se.height,j.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,0,se.width,se.height,j.depth,ue,ee,se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ie,_e,se.width,se.height,j.depth,0,ue,ee,se.data)}else{ye&&me&&t.texStorage2D(r.TEXTURE_2D,qe,_e,de[0].width,de[0].height);for(let Ie=0,et=de.length;Ie<et;Ie++)se=de[Ie],R.format!==wn?ue!==null?ye?be&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ie,0,0,se.width,se.height,ue,se.data):t.compressedTexImage2D(r.TEXTURE_2D,Ie,_e,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?be&&t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,se.width,se.height,ue,ee,se.data):t.texImage2D(r.TEXTURE_2D,Ie,_e,se.width,se.height,0,ue,ee,se.data)}else if(R.isDataArrayTexture)if(ye){if(me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,_e,j.width,j.height,j.depth),be)if(R.layerUpdates.size>0){let Ie=Yd(j.width,j.height,R.format,R.type);for(let et of R.layerUpdates){let $e=j.data.subarray(et*Ie/j.data.BYTES_PER_ELEMENT,(et+1)*Ie/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,j.width,j.height,1,ue,ee,$e)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,ee,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,_e,j.width,j.height,j.depth,0,ue,ee,j.data);else if(R.isData3DTexture)ye?(me&&t.texStorage3D(r.TEXTURE_3D,qe,_e,j.width,j.height,j.depth),be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,ee,j.data)):t.texImage3D(r.TEXTURE_3D,0,_e,j.width,j.height,j.depth,0,ue,ee,j.data);else if(R.isFramebufferTexture){if(me)if(ye)t.texStorage2D(r.TEXTURE_2D,qe,_e,j.width,j.height);else{let Ie=j.width,et=j.height;for(let $e=0;$e<qe;$e++)t.texImage2D(r.TEXTURE_2D,$e,_e,Ie,et,0,ue,ee,null),Ie>>=1,et>>=1}}else if(de.length>0){if(ye&&me){let Ie=oe(de[0]);t.texStorage2D(r.TEXTURE_2D,qe,_e,Ie.width,Ie.height)}for(let Ie=0,et=de.length;Ie<et;Ie++)se=de[Ie],ye?be&&t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,ue,ee,se):t.texImage2D(r.TEXTURE_2D,Ie,_e,ue,ee,se);R.generateMipmaps=!1}else if(ye){if(me){let Ie=oe(j);t.texStorage2D(r.TEXTURE_2D,qe,_e,Ie.width,Ie.height)}be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ue,ee,j)}else t.texImage2D(r.TEXTURE_2D,0,_e,ue,ee,j);m(R)&&v(N),b.__version=G.version,R.onUpdate&&R.onUpdate(R)}C.__version=R.version}function $(C,R,k,N,D,G){let b=s.convert(k.format,k.colorSpace),I=s.convert(k.type),X=_(k.internalFormat,b,I,k.colorSpace),le=n.get(R),j=n.get(k);if(j.__renderTarget=R,!le.__hasExternalTextures){let ue=Math.max(1,R.width>>G),ee=Math.max(1,R.height>>G);D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?t.texImage3D(D,G,X,ue,ee,R.depth,0,b,I,null):t.texImage2D(D,G,X,ue,ee,0,b,I,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),ae(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,N,D,j.__webglTexture,0,L(R)):(D===r.TEXTURE_2D||D>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,N,D,j.__webglTexture,G),t.bindFramebuffer(r.FRAMEBUFFER,null)}function te(C,R,k){if(r.bindRenderbuffer(r.RENDERBUFFER,C),R.depthBuffer){let N=R.depthTexture,D=N&&N.isDepthTexture?N.type:null,G=x(R.stencilBuffer,D),b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=L(R);ae(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,I,G,R.width,R.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,I,G,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,G,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,C)}else{let N=R.textures;for(let D=0;D<N.length;D++){let G=N[D],b=s.convert(G.format,G.colorSpace),I=s.convert(G.type),X=_(G.internalFormat,b,I,G.colorSpace),le=L(R);k&&ae(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,le,X,R.width,R.height):ae(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le,X,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,X,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(C){let R=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==C.depthTexture){let N=C.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),N){let D=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,N.removeEventListener("dispose",D)};N.addEventListener("dispose",D),R.__depthDisposeCallback=D}R.__boundDepthTexture=N}if(C.depthTexture&&!R.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(D.depthTexture);G.__renderTarget=D,G.__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),U(D.depthTexture,0);let b=G.__webglTexture,I=L(D);if(D.depthTexture.format===fa)ae(D)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0);else{if(D.depthTexture.format!==vs)throw new Error("Unknown depthTexture format");ae(D)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0)}})(R.__webglFramebuffer,C)}else if(k){R.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[N]),R.__webglDepthbuffer[N]===void 0)R.__webglDepthbuffer[N]=r.createRenderbuffer(),te(R.__webglDepthbuffer[N],C,!1);else{let D=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,G=R.__webglDepthbuffer[N];r.bindRenderbuffer(r.RENDERBUFFER,G),r.framebufferRenderbuffer(r.FRAMEBUFFER,D,r.RENDERBUFFER,G)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),te(R.__webglDepthbuffer,C,!1);else{let N=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,D)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Q=[],Z=[];function L(C){return Math.min(i.maxSamples,C.samples)}function ae(C){let R=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function pe(C,R){let k=C.colorSpace,N=C.format,D=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Yt&&k!==Zi&&(ct.getTransfer(k)===Mt?N===wn&&D===Qi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),R}function oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C},this.resetTextureUnits=function(){P=0},this.setTexture2D=U,this.setTexture2DArray=function(C,R){let k=n.get(C);C.version>0&&k.__version!==C.version?W(k,C,R):t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+R)},this.setTexture3D=function(C,R){let k=n.get(C);C.version>0&&k.__version!==C.version?W(k,C,R):t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+R)},this.setTextureCube=function(C,R){let k=n.get(C);C.version>0&&k.__version!==C.version?(function(N,D,G){if(D.image.length!==6)return;let b=H(N,D),I=D.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+G);let X=n.get(I);if(I.version!==X.__version||b===!0){t.activeTexture(r.TEXTURE0+G);let le=ct.getPrimaries(ct.workingColorSpace),j=D.colorSpace===Zi?null:ct.getPrimaries(D.colorSpace),ue=D.colorSpace===Zi||le===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,D.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,D.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ee=D.isCompressedTexture||D.image[0].isCompressedTexture,se=D.image[0]&&D.image[0].isDataTexture,_e=[];for(let re=0;re<6;re++)_e[re]=ee||se?se?D.image[re].image:D.image[re]:g(D.image[re],!0,i.maxCubemapSize),_e[re]=pe(D,_e[re]);let de=_e[0],ye=s.convert(D.format,D.colorSpace),me=s.convert(D.type),be=_(D.internalFormat,ye,me,D.colorSpace),qe=D.isVideoTexture!==!0,Ie=X.__version===void 0||b===!0,et=I.dataReady,$e,ht=E(D,de);if(O(r.TEXTURE_CUBE_MAP,D),ee){qe&&Ie&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ht,be,de.width,de.height);for(let re=0;re<6;re++){$e=_e[re].mipmaps;for(let Me=0;Me<$e.length;Me++){let Ee=$e[Me];D.format!==wn?ye!==null?qe?et&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,0,0,Ee.width,Ee.height,ye,Ee.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,be,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,0,0,Ee.width,Ee.height,ye,me,Ee.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,be,Ee.width,Ee.height,0,ye,me,Ee.data)}}}else{if($e=D.mipmaps,qe&&Ie){$e.length>0&&ht++;let re=oe(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ht,be,re.width,re.height)}for(let re=0;re<6;re++)if(se){qe?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,_e[re].width,_e[re].height,ye,me,_e[re].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,be,_e[re].width,_e[re].height,0,ye,me,_e[re].data);for(let Me=0;Me<$e.length;Me++){let Ee=$e[Me].image[re].image;qe?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,0,0,Ee.width,Ee.height,ye,me,Ee.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,be,Ee.width,Ee.height,0,ye,me,Ee.data)}}else{qe?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ye,me,_e[re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,be,ye,me,_e[re]);for(let Me=0;Me<$e.length;Me++){let Ee=$e[Me];qe?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,0,0,ye,me,Ee.image[re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,be,ye,me,Ee.image[re])}}}m(D)&&v(r.TEXTURE_CUBE_MAP),X.__version=I.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version})(k,C,R):t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+R)},this.rebindTextures=function(C,R,k){let N=n.get(C);R!==void 0&&$(N.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&ce(C)},this.setupRenderTarget=function(C){let R=C.texture,k=n.get(C),N=n.get(R);C.addEventListener("dispose",T);let D=C.textures,G=C.isWebGLCubeRenderTarget===!0,b=D.length>1;if(b||(N.__webglTexture===void 0&&(N.__webglTexture=r.createTexture()),N.__version=R.version,a.memory.textures++),G){k.__webglFramebuffer=[];for(let I=0;I<6;I++)if(R.mipmaps&&R.mipmaps.length>0){k.__webglFramebuffer[I]=[];for(let X=0;X<R.mipmaps.length;X++)k.__webglFramebuffer[I][X]=r.createFramebuffer()}else k.__webglFramebuffer[I]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){k.__webglFramebuffer=[];for(let I=0;I<R.mipmaps.length;I++)k.__webglFramebuffer[I]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(b)for(let I=0,X=D.length;I<X;I++){let le=n.get(D[I]);le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&ae(C)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let I=0;I<D.length;I++){let X=D[I];k.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[I]);let le=s.convert(X.format,X.colorSpace),j=s.convert(X.type),ue=_(X.internalFormat,le,j,X.colorSpace,C.isXRRenderTarget===!0),ee=L(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,ue,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,k.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),te(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(G){t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture),O(r.TEXTURE_CUBE_MAP,R);for(let I=0;I<6;I++)if(R.mipmaps&&R.mipmaps.length>0)for(let X=0;X<R.mipmaps.length;X++)$(k.__webglFramebuffer[I][X],C,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,X);else $(k.__webglFramebuffer[I],C,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(R)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let I=0,X=D.length;I<X;I++){let le=D[I],j=n.get(le);t.bindTexture(r.TEXTURE_2D,j.__webglTexture),O(r.TEXTURE_2D,le),$(k.__webglFramebuffer,C,le,r.COLOR_ATTACHMENT0+I,r.TEXTURE_2D,0),m(le)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let I=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,N.__webglTexture),O(I,R),R.mipmaps&&R.mipmaps.length>0)for(let X=0;X<R.mipmaps.length;X++)$(k.__webglFramebuffer[X],C,R,r.COLOR_ATTACHMENT0,I,X);else $(k.__webglFramebuffer,C,R,r.COLOR_ATTACHMENT0,I,0);m(R)&&v(I),t.unbindTexture()}C.depthBuffer&&ce(C)},this.updateRenderTargetMipmap=function(C){let R=C.textures;for(let k=0,N=R.length;k<N;k++){let D=R[k];if(m(D)){let G=y(C),b=n.get(D).__webglTexture;t.bindTexture(G,b),v(G),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(ae(C)===!1){let R=C.textures,k=C.width,N=C.height,D=r.COLOR_BUFFER_BIT,G=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,b=n.get(C),I=R.length>1;if(I)for(let X=0;X<R.length;X++)t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+X,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+X,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let X=0;X<R.length;X++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(D|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(D|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,b.__webglColorRenderbuffer[X]);let le=n.get(R[X]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,le,0)}r.blitFramebuffer(0,0,k,N,0,0,k,N,D,r.NEAREST),l===!0&&(Q.length=0,Z.length=0,Q.push(r.COLOR_ATTACHMENT0+X),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Q.push(G),Z.push(G),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let X=0;X<R.length;X++){t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+X,r.RENDERBUFFER,b.__webglColorRenderbuffer[X]);let le=n.get(R[X]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+X,r.TEXTURE_2D,le,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let R=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ae}function w0(r,e){return{convert:function(t,n=""){let i,s=ct.getTransfer(n);if(t===Qi)return r.UNSIGNED_BYTE;if(t===Vh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Gh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Cp)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Ap)return r.BYTE;if(t===Rp)return r.SHORT;if(t===pa)return r.UNSIGNED_SHORT;if(t===kh)return r.INT;if(t===wr)return r.UNSIGNED_INT;if(t===fn)return r.FLOAT;if(t===gn)return r.HALF_FLOAT;if(t===Pp)return r.ALPHA;if(t===Ip)return r.RGB;if(t===wn)return r.RGBA;if(t===Lp)return r.LUMINANCE;if(t===Np)return r.LUMINANCE_ALPHA;if(t===fa)return r.DEPTH_COMPONENT;if(t===vs)return r.DEPTH_STENCIL;if(t===Wh)return r.RED;if(t===Xh)return r.RED_INTEGER;if(t===Up)return r.RG;if(t===jh)return r.RG_INTEGER;if(t===qh)return r.RGBA_INTEGER;if(t===Ro||t===Co||t===Po||t===Io)if(s===Mt){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Ro)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Co)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Po)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Io)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Ro)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Co)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Po)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Io)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===_c||t===xc||t===Mc||t===bc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===_c)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===xc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Mc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===bc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Sc||t===Ec||t===wc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Sc||t===Ec)return s===Mt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===wc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Tc||t===Ac||t===Rc||t===Cc||t===Pc||t===Ic||t===Lc||t===Nc||t===Uc||t===Dc||t===Oc||t===Bc||t===Fc||t===zc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Tc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ac)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Rc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Cc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Pc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ic)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Lc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Nc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Uc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Dc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Oc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Bc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Fc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===zc)return s===Mt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Lo||t===Hc||t===kc){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Lo)return s===Mt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Hc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===kc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Dp||t===Vc||t===Gc||t===Wc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Lo)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Vc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Gc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Wc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===gs?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var ah=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},jt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new rn;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends er{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,g=new oh,m=t.getContextAttributes(),v=null,y=null,_=[],x=[],E=new fe,M=null,T=new Jt;T.viewport=new mt;let A=new Jt;A.viewport=new mt;let P=[T,A],U=new ah,F=null,z=null;function B(Z){let L=x.indexOf(Z.inputSource);if(L===-1)return;let ae=_[L];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,c||a),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",H);for(let Z=0;Z<_.length;Z++){let L=x[Z];L!==null&&(x[Z]=null,_[Z].disconnect(L))}F=null,z=null,g.reset(),e.setRenderTarget(v),p=null,u=null,d=null,i=null,y=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function H(Z){for(let L=0;L<Z.removed.length;L++){let ae=Z.removed[L],pe=x.indexOf(ae);pe>=0&&(x[pe]=null,_[pe].disconnect(ae))}for(let L=0;L<Z.added.length;L++){let ae=Z.added[L],pe=x.indexOf(ae);if(pe===-1){for(let C=0;C<_.length;C++){if(C>=x.length){x.push(ae),pe=C;break}if(x[C]===null){x[C]=ae,pe=C;break}}if(pe===-1)break}let oe=_[pe];oe&&oe.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let L=_[Z];return L===void 0&&(L=new la,_[Z]=L),L.getTargetRaySpace()},this.getControllerGrip=function(Z){let L=_[Z];return L===void 0&&(L=new la,_[Z]=L),L.getGripSpace()},this.getHand=function(Z){let L=_[Z];return L===void 0&&(L=new la,_[Z]=L),L.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",O),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){let L={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,L),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ti(p.framebufferWidth,p.framebufferHeight,{format:wn,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let L=null,ae=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,L=m.stencil?vs:fa,ae=m.stencil?gs:wr);let oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(oe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Ti(u.textureWidth,u.textureHeight,{format:wn,type:Qi,depthTexture:new zo(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,L),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Q.setContext(i),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let W=new S,$=new S;function te(Z,L){L===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(L.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let L=Z.near,ae=Z.far;g.texture!==null&&(g.depthNear>0&&(L=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),U.near=A.near=T.near=L,U.far=A.far=T.far=ae,F===U.near&&z===U.far||(i.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,z=U.far),T.layers.mask=2|Z.layers.mask,A.layers.mask=4|Z.layers.mask,U.layers.mask=T.layers.mask|A.layers.mask;let pe=Z.parent,oe=U.cameras;te(U,pe);for(let C=0;C<oe.length;C++)te(oe[C],pe);oe.length===2?(function(C,R,k){W.setFromMatrixPosition(R.matrixWorld),$.setFromMatrixPosition(k.matrixWorld);let N=W.distanceTo($),D=R.projectionMatrix.elements,G=k.projectionMatrix.elements,b=D[14]/(D[10]-1),I=D[14]/(D[10]+1),X=(D[9]+1)/D[5],le=(D[9]-1)/D[5],j=(D[8]-1)/D[0],ue=(G[8]+1)/G[0],ee=b*j,se=b*ue,_e=N/(-j+ue),de=_e*-j;if(R.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(de),C.translateZ(_e),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),D[10]===-1)C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let ye=b+_e,me=I+_e,be=ee-de,qe=se+(N-de),Ie=X*I/me*ye,et=le*I/me*ye;C.projectionMatrix.makePerspective(be,qe,Ie,et,ye,me),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}})(U,T,A):U.projectionMatrix.copy(T.projectionMatrix),(function(C,R,k){k===null?C.matrix.copy(R.matrixWorld):(C.matrix.copy(k.matrixWorld),C.matrix.invert(),C.matrix.multiply(R.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*Ms*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(Z,U,pe)},this.getCamera=function(){return U},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)};let ce=null,Q=new Hp;Q.setAnimationLoop((function(Z,L){if(h=L.getViewerPose(c||a),f=L,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let pe=!1;ae.length!==U.cameras.length&&(U.cameras.length=0,pe=!0);for(let C=0;C<ae.length;C++){let R=ae[C],k=null;if(p!==null)k=p.getViewport(R);else{let D=d.getViewSubImage(u,R);k=D.viewport,C===0&&(e.setRenderTargetTextures(y,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let N=P[C];N===void 0&&(N=new Jt,N.layers.enable(C),N.viewport=new mt,P[C]=N),N.matrix.fromArray(R.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(R.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(k.x,k.y,k.width,k.height),C===0&&(U.matrix.copy(N.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),pe===!0&&U.cameras.push(N)}let oe=i.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let C=d.getDepthInformation(ae[0]);C&&C.isValid&&C.texture&&g.init(e,C,i.renderState)}}for(let ae=0;ae<_.length;ae++){let pe=x[ae],oe=_[ae];pe!==null&&oe!==void 0&&oe.update(pe,L,c||a)}ce&&ce(Z,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),f=null})),this.setAnimationLoop=function(Z){ce=Z},this.dispose=function(){}}},br=new hn,A0=new He;function R0(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,br.copy(l),br.x*=-1,br.y*=-1,br.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),i.envMapRotation.value.setFromMatrix4(A0.makeRotationFromEuler(br)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,zp(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function C0(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let g=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(m){let v=m.uniforms,y=0,_=16;for(let E=0,M=v.length;E<M;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let A=0,P=T.length;A<P;A++){let U=T[A],F=Array.isArray(U.value)?U.value:[U.value];for(let z=0,B=F.length;z<B;z++){let O=c(F[z]),H=y%_,W=H%O.boundary,$=H+W;y+=W,$!==0&&_-$<O.storage&&(y+=_-$),U.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=O.storage}}}let x=y%_;x>0&&(y+=_-x),m.__size=y,m.__cache={}})(d),p=(function(m){let v=(function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let y=r.createBuffer(),_=m.__size,x=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y})(d),i[d.id]=p,d.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(d,f);let g=e.render.frame;s[d.id]!==g&&((function(m){let v=i[m.id],y=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let x=0,E=y.length;x<E;x++){let M=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,A=M.length;T<A;T++){let P=M[T];if(l(P,x,T,_)===!0){let U=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],z=0;for(let B=0;B<F.length;B++){let O=F[B],H=c(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,U+z,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,z),z+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=g)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var Ho=class{constructor(e={}){let{canvas:t=Bm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=0,this.toneMappingExposure=1;let x=this,E=!1,M=0,T=0,A=null,P=-1,U=null,F=new mt,z=new mt,B=null,O=new Se(0),H=0,W=t.width,$=t.height,te=1,ce=null,Q=null,Z=new mt(0,0,W,$),L=new mt(0,0,W,$),ae=!1,pe=new Es,oe=!1,C=!1,R=new He,k=new He,N=new S,D=new mt,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function I(){return A===null?te:1}let X,le,j,ue,ee,se,_e,de,ye,me,be,qe,Ie,et,$e,ht,re,Me,Ee,Ke,Ye,lt,ke,pt,V=n;function Ue(w,q){return t.getContext(w,q)}try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",ft,!1),V===null){let q="webgl2";if(V=Ue(q,w),V===null)throw Ue(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function Ne(){X=new hg(V),X.init(),lt=new w0(V,X),le=new ag(V,X,e,lt),j=new S0(V,X),le.reverseDepthBuffer&&u&&j.buffers.depth.setReversed(!0),ue=new pg(V),ee=new p0,se=new E0(V,X,j,ee,le,lt,ue),_e=new lg(x),de=new cg(x),ye=new tg(V),ke=new rg(V,ye),me=new ug(V,ye,ue,ke),be=new mg(V,me,ye,ue),Ee=new fg(V,le,se),ht=new og(ee),qe=new d0(x,_e,de,X,le,ke,ht),Ie=new R0(x,ee),et=new m0,$e=new x0(X),Me=new ig(x,_e,de,j,be,p,l),re=new M0(x,be,le),pt=new C0(V,ue,le,j),Ke=new sg(V,X,ue),Ye=new dg(V,X,ue),ue.programs=qe.programs,x.capabilities=le,x.extensions=X,x.properties=ee,x.renderLists=et,x.shadowMap=re,x.state=j,x.info=ue}Ne();let Ae=new lh(x,V);function At(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=ue.autoReset,q=re.enabled,K=re.autoUpdate,ie=re.needsUpdate,Y=re.type;Ne(),ue.autoReset=w,re.enabled=q,re.autoUpdate=K,re.needsUpdate=ie,re.type=Y}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){let q=w.target;q.removeEventListener("dispose",We),(function(K){(function(ie){let Y=ee.get(ie).programs;Y!==void 0&&(Y.forEach((function(he){qe.releaseProgram(he)})),ie.isShaderMaterial&&qe.releaseShaderCache(ie))})(K),ee.remove(K)})(q)}function Zt(w,q,K){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,we(w,q,K),w.side=0,w.needsUpdate=!0,we(w,q,K),w.side=2):we(w,q,K)}this.xr=Ae,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=X.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=X.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(w){w!==void 0&&(te=w,this.setSize(W,$,!1))},this.getSize=function(w){return w.set(W,$)},this.setSize=function(w,q,K=!0){Ae.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(W=w,$=q,t.width=Math.floor(w*te),t.height=Math.floor(q*te),K===!0&&(t.style.width=w+"px",t.style.height=q+"px"),this.setViewport(0,0,w,q))},this.getDrawingBufferSize=function(w){return w.set(W*te,$*te).floor()},this.setDrawingBufferSize=function(w,q,K){W=w,$=q,te=K,t.width=Math.floor(w*K),t.height=Math.floor(q*K),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,q,K,ie){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,q,K,ie),j.viewport(F.copy(Z).multiplyScalar(te).round())},this.getScissor=function(w){return w.copy(L)},this.setScissor=function(w,q,K,ie){w.isVector4?L.set(w.x,w.y,w.z,w.w):L.set(w,q,K,ie),j.scissor(z.copy(L).multiplyScalar(te).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){j.setScissorTest(ae=w)},this.setOpaqueSort=function(w){ce=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(w=!0,q=!0,K=!0){let ie=0;if(w){let Y=!1;if(A!==null){let he=A.texture.format;Y=he===qh||he===jh||he===Xh}if(Y){let he=A.texture.type,ge=he===Qi||he===wr||he===pa||he===gs||he===Vh||he===Gh,xe=Me.getClearColor(),Le=Me.getClearAlpha(),Oe=xe.r,Xe=xe.g,Fe=xe.b;ge?(f[0]=Oe,f[1]=Xe,f[2]=Fe,f[3]=Le,V.clearBufferuiv(V.COLOR,0,f)):(g[0]=Oe,g[1]=Xe,g[2]=Fe,g[3]=Le,V.clearBufferiv(V.COLOR,0,g))}else ie|=V.COLOR_BUFFER_BIT}q&&(ie|=V.DEPTH_BUFFER_BIT),K&&(ie|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),et.dispose(),$e.dispose(),ee.dispose(),_e.dispose(),de.dispose(),be.dispose(),ke.dispose(),pt.dispose(),qe.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Bt),Ae.removeEventListener("sessionend",_n),Rt.stop()},this.renderBufferDirect=function(w,q,K,ie,Y,he){q===null&&(q=G);let ge=Y.isMesh&&Y.matrixWorld.determinant()<0,xe=(function(at,tn,Gt,nt,Je){tn.isScene!==!0&&(tn=G),se.resetTextureUnits();let Kt=tn.fog,zi=nt.isMeshStandardMaterial?tn.environment:null,Zn=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yt,mr=(nt.isMeshStandardMaterial?de:_e).get(nt.envMap||zi),ui=nt.vertexColors===!0&&!!Gt.attributes.color&&Gt.attributes.color.itemSize===4,Hi=!!Gt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),di=!!Gt.morphAttributes.position,ti=!!Gt.morphAttributes.normal,ks=!!Gt.morphAttributes.color,zr=0;nt.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(zr=x.toneMapping));let Vs=Gt.morphAttributes.position||Gt.morphAttributes.normal||Gt.morphAttributes.color,Va=Vs!==void 0?Vs.length:0,tt=ee.get(nt),Gs=v.state.lights;if(oe===!0&&(C===!0||at!==U)){let Sn=at===U&&nt.id===P;ht.setState(nt,at,Sn)}let Mn=!1;nt.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Gs.state.version||tt.outputColorSpace!==Zn||Je.isBatchedMesh&&tt.batching===!1?Mn=!0:Je.isBatchedMesh||tt.batching!==!0?Je.isBatchedMesh&&tt.batchingColor===!0&&Je.colorTexture===null||Je.isBatchedMesh&&tt.batchingColor===!1&&Je.colorTexture!==null||Je.isInstancedMesh&&tt.instancing===!1?Mn=!0:Je.isInstancedMesh||tt.instancing!==!0?Je.isSkinnedMesh&&tt.skinning===!1?Mn=!0:Je.isSkinnedMesh||tt.skinning!==!0?Je.isInstancedMesh&&tt.instancingColor===!0&&Je.instanceColor===null||Je.isInstancedMesh&&tt.instancingColor===!1&&Je.instanceColor!==null||Je.isInstancedMesh&&tt.instancingMorph===!0&&Je.morphTexture===null||Je.isInstancedMesh&&tt.instancingMorph===!1&&Je.morphTexture!==null||tt.envMap!==mr||nt.fog===!0&&tt.fog!==Kt?Mn=!0:tt.numClippingPlanes===void 0||tt.numClippingPlanes===ht.numPlanes&&tt.numIntersection===ht.numIntersection?(tt.vertexAlphas!==ui||tt.vertexTangents!==Hi||tt.morphTargets!==di||tt.morphNormals!==ti||tt.morphColors!==ks||tt.toneMapping!==zr||tt.morphTargetsCount!==Va)&&(Mn=!0):Mn=!0:Mn=!0:Mn=!0:Mn=!0:(Mn=!0,tt.__version=nt.version);let Pn=tt.currentProgram;Mn===!0&&(Pn=we(nt,tn,Je));let Hr=!1,pi=!1,ki=!1,It=Pn.getUniforms(),bn=tt.uniforms;if(j.useProgram(Pn.program)&&(Hr=!0,pi=!0,ki=!0),nt.id!==P&&(P=nt.id,pi=!0),Hr||U!==at){j.buffers.depth.getReversed()?(R.copy(at.projectionMatrix),(function(fi){let ut=fi.elements;ut[2]=.5*ut[2]+.5*ut[3],ut[6]=.5*ut[6]+.5*ut[7],ut[10]=.5*ut[10]+.5*ut[11],ut[14]=.5*ut[14]+.5*ut[15]})(R),(function(fi){let ut=fi.elements;ut[11]===-1?(ut[10]=-ut[10]-1,ut[14]=-ut[14]):(ut[10]=-ut[10],ut[14]=1-ut[14])})(R),It.setValue(V,"projectionMatrix",R)):It.setValue(V,"projectionMatrix",at.projectionMatrix),It.setValue(V,"viewMatrix",at.matrixWorldInverse);let Sn=It.map.cameraPosition;Sn!==void 0&&Sn.setValue(V,N.setFromMatrixPosition(at.matrixWorld)),le.logarithmicDepthBuffer&&It.setValue(V,"logDepthBufFC",2/(Math.log(at.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&It.setValue(V,"isOrthographic",at.isOrthographicCamera===!0),U!==at&&(U=at,pi=!0,ki=!0)}if(Je.isSkinnedMesh){It.setOptional(V,Je,"bindMatrix"),It.setOptional(V,Je,"bindMatrixInverse");let Sn=Je.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),It.setValue(V,"boneTexture",Sn.boneTexture,se))}Je.isBatchedMesh&&(It.setOptional(V,Je,"batchingTexture"),It.setValue(V,"batchingTexture",Je._matricesTexture,se),It.setOptional(V,Je,"batchingIdTexture"),It.setValue(V,"batchingIdTexture",Je._indirectTexture,se),It.setOptional(V,Je,"batchingColorTexture"),Je._colorsTexture!==null&&It.setValue(V,"batchingColorTexture",Je._colorsTexture,se));let kr=Gt.morphAttributes;kr.position===void 0&&kr.normal===void 0&&kr.color===void 0||Ee.update(Je,Gt,Pn),(pi||tt.receiveShadow!==Je.receiveShadow)&&(tt.receiveShadow=Je.receiveShadow,It.setValue(V,"receiveShadow",Je.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(bn.envMap.value=mr,bn.flipEnvMap.value=mr.isCubeTexture&&mr.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&tn.environment!==null&&(bn.envMapIntensity.value=tn.environmentIntensity),pi&&(It.setValue(V,"toneMappingExposure",x.toneMappingExposure),tt.needsLights&&(Ft=ki,(In=bn).ambientLightColor.needsUpdate=Ft,In.lightProbe.needsUpdate=Ft,In.directionalLights.needsUpdate=Ft,In.directionalLightShadows.needsUpdate=Ft,In.pointLights.needsUpdate=Ft,In.pointLightShadows.needsUpdate=Ft,In.spotLights.needsUpdate=Ft,In.spotLightShadows.needsUpdate=Ft,In.rectAreaLights.needsUpdate=Ft,In.hemisphereLights.needsUpdate=Ft),Kt&&nt.fog===!0&&Ie.refreshFogUniforms(bn,Kt),Ie.refreshMaterialUniforms(bn,nt,te,$,v.state.transmissionRenderTarget[at.id]),ps.upload(V,ze(tt),bn,se));var In,Ft;if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ps.upload(V,ze(tt),bn,se),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&It.setValue(V,"center",Je.center),It.setValue(V,"modelViewMatrix",Je.modelViewMatrix),It.setValue(V,"normalMatrix",Je.normalMatrix),It.setValue(V,"modelMatrix",Je.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Sn=nt.uniformsGroups;for(let fi=0,ut=Sn.length;fi<ut;fi++){let Vr=Sn[fi];pt.update(Vr,Pn),pt.bind(Vr,Pn)}}return Pn})(w,q,K,ie,Y);j.setMaterial(ie,ge);let Le=K.index,Oe=1;if(ie.wireframe===!0){if(Le=me.getWireframeAttribute(K),Le===void 0)return;Oe=2}let Xe=K.drawRange,Fe=K.attributes.position,st=Xe.start*Oe,gt=(Xe.start+Xe.count)*Oe;he!==null&&(st=Math.max(st,he.start*Oe),gt=Math.min(gt,(he.start+he.count)*Oe)),Le!==null?(st=Math.max(st,0),gt=Math.min(gt,Le.count)):Fe!=null&&(st=Math.max(st,0),gt=Math.min(gt,Fe.count));let _t=gt-st;if(_t<0||_t===1/0)return;let Ut;ke.setup(Y,ie,xe,K,Le);let xt=Ke;if(Le!==null&&(Ut=ye.get(Le),xt=Ye,xt.setIndex(Ut)),Y.isMesh)ie.wireframe===!0?(j.setLineWidth(ie.wireframeLinewidth*I()),xt.setMode(V.LINES)):xt.setMode(V.TRIANGLES);else if(Y.isLine){let at=ie.linewidth;at===void 0&&(at=1),j.setLineWidth(at*I()),Y.isLineSegments?xt.setMode(V.LINES):Y.isLineLoop?xt.setMode(V.LINE_LOOP):xt.setMode(V.LINE_STRIP)}else Y.isPoints?xt.setMode(V.POINTS):Y.isSprite&&xt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))xt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let at=Y._multiDrawStarts,tn=Y._multiDrawCounts,Gt=Y._multiDrawCount,nt=Le?ye.get(Le).bytesPerElement:1,Je=ee.get(ie).currentProgram.getUniforms();for(let Kt=0;Kt<Gt;Kt++)Je.setValue(V,"_gl_DrawID",Kt),xt.render(at[Kt]/nt,tn[Kt])}else if(Y.isInstancedMesh)xt.renderInstances(st,_t,Y.count);else if(K.isInstancedBufferGeometry){let at=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,tn=Math.min(K.instanceCount,at);xt.renderInstances(st,_t,tn)}else xt.render(st,_t)},this.compile=function(w,q,K=null){K===null&&(K=w),v=$e.get(K),v.init(q),_.push(v),K.traverseVisible((function(Y){Y.isLight&&Y.layers.test(q.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))})),w!==K&&w.traverseVisible((function(Y){Y.isLight&&Y.layers.test(q.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))})),v.setupLights();let ie=new Set;return w.traverse((function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let he=Y.material;if(he)if(Array.isArray(he))for(let ge=0;ge<he.length;ge++){let xe=he[ge];Zt(xe,K,Y),ie.add(xe)}else Zt(he,K,Y),ie.add(he)})),_.pop(),v=null,ie},this.compileAsync=function(w,q,K=null){let ie=this.compile(w,q,K);return new Promise((Y=>{function he(){ie.forEach((function(ge){ee.get(ge).currentProgram.isReady()&&ie.delete(ge)})),ie.size!==0?setTimeout(he,10):Y(w)}X.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)}))};let yt=null;function Bt(){Rt.stop()}function _n(){Rt.start()}let Rt=new Hp;function xn(w,q,K,ie){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||pe.intersectsSprite(w)){ie&&D.setFromMatrixPosition(w.matrixWorld).applyMatrix4(k);let he=be.update(w),ge=w.material;ge.visible&&m.push(w,he,ge,K,D.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||pe.intersectsObject(w))){let he=be.update(w),ge=w.material;if(ie&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),D.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),D.copy(he.boundingSphere.center)),D.applyMatrix4(w.matrixWorld).applyMatrix4(k)),Array.isArray(ge)){let xe=he.groups;for(let Le=0,Oe=xe.length;Le<Oe;Le++){let Xe=xe[Le],Fe=ge[Xe.materialIndex];Fe&&Fe.visible&&m.push(w,he,Fe,K,D.z,Xe)}}else ge.visible&&m.push(w,he,ge,K,D.z,null)}}let Y=w.children;for(let he=0,ge=Y.length;he<ge;he++)xn(Y[he],q,K,ie)}function Cn(w,q,K,ie){let Y=w.opaque,he=w.transmissive,ge=w.transparent;v.setupLightsView(K),oe===!0&&ht.setGlobalState(x.clippingPlanes,K),ie&&j.viewport(F.copy(ie)),Y.length>0&&J(Y,q,K),he.length>0&&J(he,q,K),ge.length>0&&J(ge,q,K),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function en(w,q,K,ie){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ie.id]===void 0&&(v.state.transmissionRenderTarget[ie.id]=new Ti(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?gn:Qi,minFilter:ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let Y=v.state.transmissionRenderTarget[ie.id],he=ie.viewport||F;Y.setSize(he.z,he.w);let ge=x.getRenderTarget();x.setRenderTarget(Y),x.getClearColor(O),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),b&&Me.render(K);let xe=x.toneMapping;x.toneMapping=0;let Le=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),v.setupLightsView(ie),oe===!0&&ht.setGlobalState(x.clippingPlanes,ie),J(w,K,ie),se.updateMultisampleRenderTarget(Y),se.updateRenderTargetMipmap(Y),X.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Xe=0,Fe=q.length;Xe<Fe;Xe++){let st=q[Xe],gt=st.object,_t=st.geometry,Ut=st.material,xt=st.group;if(Ut.side===2&&gt.layers.test(ie.layers)){let at=Ut.side;Ut.side=1,Ut.needsUpdate=!0,ve(gt,K,ie,_t,Ut,xt),Ut.side=at,Ut.needsUpdate=!0,Oe=!0}}Oe===!0&&(se.updateMultisampleRenderTarget(Y),se.updateRenderTargetMipmap(Y))}x.setRenderTarget(ge),x.setClearColor(O,H),Le!==void 0&&(ie.viewport=Le),x.toneMapping=xe}function J(w,q,K){let ie=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,he=w.length;Y<he;Y++){let ge=w[Y],xe=ge.object,Le=ge.geometry,Oe=ie===null?ge.material:ie,Xe=ge.group;xe.layers.test(K.layers)&&ve(xe,q,K,Le,Oe,Xe)}}function ve(w,q,K,ie,Y,he){w.onBeforeRender(x,q,K,ie,Y,he),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(x,q,K,ie,w,he),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,x.renderBufferDirect(K,q,ie,Y,w,he),Y.side=0,Y.needsUpdate=!0,x.renderBufferDirect(K,q,ie,Y,w,he),Y.side=2):x.renderBufferDirect(K,q,ie,Y,w,he),w.onAfterRender(x,q,K,ie,Y,he)}function we(w,q,K){q.isScene!==!0&&(q=G);let ie=ee.get(w),Y=v.state.lights,he=v.state.shadowsArray,ge=Y.state.version,xe=qe.getParameters(w,Y.state,he,q,K),Le=qe.getProgramCacheKey(xe),Oe=ie.programs;ie.environment=w.isMeshStandardMaterial?q.environment:null,ie.fog=q.fog,ie.envMap=(w.isMeshStandardMaterial?de:_e).get(w.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",We),Oe=new Map,ie.programs=Oe);let Xe=Oe.get(Le);if(Xe!==void 0){if(ie.currentProgram===Xe&&ie.lightsStateVersion===ge)return Re(w,xe),Xe}else xe.uniforms=qe.getUniforms(w),w.onBeforeCompile(xe,x),Xe=qe.acquireProgram(xe,Le),Oe.set(Le,Xe),ie.uniforms=xe.uniforms;let Fe=ie.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Fe.clippingPlanes=ht.uniform),Re(w,xe),ie.needsLights=(function(st){return st.isMeshLambertMaterial||st.isMeshToonMaterial||st.isMeshPhongMaterial||st.isMeshStandardMaterial||st.isShadowMaterial||st.isShaderMaterial&&st.lights===!0})(w),ie.lightsStateVersion=ge,ie.needsLights&&(Fe.ambientLightColor.value=Y.state.ambient,Fe.lightProbe.value=Y.state.probe,Fe.directionalLights.value=Y.state.directional,Fe.directionalLightShadows.value=Y.state.directionalShadow,Fe.spotLights.value=Y.state.spot,Fe.spotLightShadows.value=Y.state.spotShadow,Fe.rectAreaLights.value=Y.state.rectArea,Fe.ltc_1.value=Y.state.rectAreaLTC1,Fe.ltc_2.value=Y.state.rectAreaLTC2,Fe.pointLights.value=Y.state.point,Fe.pointLightShadows.value=Y.state.pointShadow,Fe.hemisphereLights.value=Y.state.hemi,Fe.directionalShadowMap.value=Y.state.directionalShadowMap,Fe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Fe.spotShadowMap.value=Y.state.spotShadowMap,Fe.spotLightMatrix.value=Y.state.spotLightMatrix,Fe.spotLightMap.value=Y.state.spotLightMap,Fe.pointShadowMap.value=Y.state.pointShadowMap,Fe.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=Xe,ie.uniformsList=null,Xe}function ze(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=ps.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function Re(w,q){let K=ee.get(w);K.outputColorSpace=q.outputColorSpace,K.batching=q.batching,K.batchingColor=q.batchingColor,K.instancing=q.instancing,K.instancingColor=q.instancingColor,K.instancingMorph=q.instancingMorph,K.skinning=q.skinning,K.morphTargets=q.morphTargets,K.morphNormals=q.morphNormals,K.morphColors=q.morphColors,K.morphTargetsCount=q.morphTargetsCount,K.numClippingPlanes=q.numClippingPlanes,K.numIntersection=q.numClipIntersection,K.vertexAlphas=q.vertexAlphas,K.vertexTangents=q.vertexTangents,K.toneMapping=q.toneMapping}Rt.setAnimationLoop((function(w){yt&&yt(w)})),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(w){yt=w,Ae.setAnimationLoop(w),w===null?Rt.stop():Rt.start()},Ae.addEventListener("sessionstart",Bt),Ae.addEventListener("sessionend",_n),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(q),q=Ae.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,q,A),v=$e.get(w,_.length),v.init(q),_.push(v),k.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),pe.setFromProjectionMatrix(k),C=this.localClippingEnabled,oe=ht.init(this.clippingPlanes,C),m=et.get(w,y.length),m.init(),y.push(m),Ae.enabled===!0&&Ae.isPresenting===!0){let he=x.xr.getDepthSensingMesh();he!==null&&xn(he,q,-1/0,x.sortObjects)}xn(w,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ce,Q),b=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,b&&Me.addToRenderList(m,w),this.info.render.frame++,oe===!0&&ht.beginShadows();let K=v.state.shadowsArray;re.render(K,w,q),oe===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,Y=m.transmissive;if(v.setupLights(),q.isArrayCamera){let he=q.cameras;if(Y.length>0)for(let ge=0,xe=he.length;ge<xe;ge++)en(ie,Y,w,he[ge]);b&&Me.render(w);for(let ge=0,xe=he.length;ge<xe;ge++){let Le=he[ge];Cn(m,w,Le,Le.viewport)}}else Y.length>0&&en(ie,Y,w,q),b&&Me.render(w),Cn(m,w,q);A!==null&&(se.updateMultisampleRenderTarget(A),se.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(x,w,q),ke.resetDefaultState(),P=-1,U=null,_.pop(),_.length>0?(v=_[_.length-1],oe===!0&&ht.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,y.pop(),m=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,q,K){ee.get(w.texture).__webglTexture=q,ee.get(w.depthTexture).__webglTexture=K;let ie=ee.get(w);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=K===void 0,ie.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,q){let K=ee.get(w);K.__webglFramebuffer=q,K.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,K=0){A=w,M=q,T=K;let ie=!0,Y=null,he=!1,ge=!1;if(w){let xe=ee.get(w);if(xe.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(V.FRAMEBUFFER,null),ie=!1;else if(xe.__webglFramebuffer===void 0)se.setupRenderTarget(w);else if(xe.__hasExternalTextures)se.rebindTextures(w,ee.get(w.texture).__webglTexture,ee.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xe=w.depthTexture;if(xe.__boundDepthTexture!==Xe){if(Xe!==null&&ee.has(Xe)&&(w.width!==Xe.image.width||w.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ge=!0);let Oe=ee.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Y=Array.isArray(Oe[q])?Oe[q][K]:Oe[q],he=!0):Y=w.samples>0&&se.useMultisampledRTT(w)===!1?ee.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[K]:Oe,F.copy(w.viewport),z.copy(w.scissor),B=w.scissorTest}else F.copy(Z).multiplyScalar(te).floor(),z.copy(L).multiplyScalar(te).floor(),B=ae;if(j.bindFramebuffer(V.FRAMEBUFFER,Y)&&ie&&j.drawBuffers(w,Y),j.viewport(F),j.scissor(z),j.setScissorTest(B),he){let xe=ee.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,xe.__webglTexture,K)}else if(ge){let xe=ee.get(w.texture),Le=q||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.__webglTexture,K||0,Le)}P=-1},this.readRenderTargetPixels=function(w,q,K,ie,Y,he,ge){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe){j.bindFramebuffer(V.FRAMEBUFFER,xe);try{let Le=w.texture,Oe=Le.format,Xe=Le.type;if(!le.textureFormatReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Xe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=w.width-ie&&K>=0&&K<=w.height-Y&&V.readPixels(q,K,ie,Y,lt.convert(Oe),lt.convert(Xe),he)}finally{let Le=A!==null?ee.get(A).__webglFramebuffer:null;j.bindFramebuffer(V.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,q,K,ie,Y,he,ge){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe){let Le=w.texture,Oe=Le.format,Xe=Le.type;if(!le.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=w.width-ie&&K>=0&&K<=w.height-Y){j.bindFramebuffer(V.FRAMEBUFFER,xe);let Fe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Fe),V.bufferData(V.PIXEL_PACK_BUFFER,he.byteLength,V.STREAM_READ),V.readPixels(q,K,ie,Y,lt.convert(Oe),lt.convert(Xe),0);let st=A!==null?ee.get(A).__webglFramebuffer:null;j.bindFramebuffer(V.FRAMEBUFFER,st);let gt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await(function(_t,Ut,xt){return new Promise((function(at,tn){setTimeout((function Gt(){switch(_t.clientWaitSync(Ut,_t.SYNC_FLUSH_COMMANDS_BIT,0)){case _t.WAIT_FAILED:tn();break;case _t.TIMEOUT_EXPIRED:setTimeout(Gt,xt);break;default:at()}}),xt)}))})(V,gt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Fe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,he),V.deleteBuffer(Fe),V.deleteSync(gt),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,q=null,K=0){w.isTexture!==!0&&(sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1]);let ie=Math.pow(2,-K),Y=Math.floor(w.image.width*ie),he=Math.floor(w.image.height*ie),ge=q!==null?q.x:0,xe=q!==null?q.y:0;se.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,ge,xe,Y,he),j.unbindTexture()},this.copyTextureToTexture=function(w,q,K=null,ie=null,Y=0){let he,ge,xe,Le,Oe,Xe,Fe,st,gt;w.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,w=arguments[1],q=arguments[2],Y=arguments[3]||0,K=null);let _t=w.isCompressedTexture?w.mipmaps[Y]:w.image;K!==null?(he=K.max.x-K.min.x,ge=K.max.y-K.min.y,xe=K.isBox3?K.max.z-K.min.z:1,Le=K.min.x,Oe=K.min.y,Xe=K.isBox3?K.min.z:0):(he=_t.width,ge=_t.height,xe=_t.depth||1,Le=0,Oe=0,Xe=0),ie!==null?(Fe=ie.x,st=ie.y,gt=ie.z):(Fe=0,st=0,gt=0);let Ut=lt.convert(q.format),xt=lt.convert(q.type),at;q.isData3DTexture?(se.setTexture3D(q,0),at=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(se.setTexture2DArray(q,0),at=V.TEXTURE_2D_ARRAY):(se.setTexture2D(q,0),at=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let tn=V.getParameter(V.UNPACK_ROW_LENGTH),Gt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),nt=V.getParameter(V.UNPACK_SKIP_PIXELS),Je=V.getParameter(V.UNPACK_SKIP_ROWS),Kt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,_t.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_t.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Le),V.pixelStorei(V.UNPACK_SKIP_ROWS,Oe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xe);let zi=w.isDataArrayTexture||w.isData3DTexture,Zn=q.isDataArrayTexture||q.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let mr=ee.get(w),ui=ee.get(q),Hi=ee.get(mr.__renderTarget),di=ee.get(ui.__renderTarget);j.bindFramebuffer(V.READ_FRAMEBUFFER,Hi.__webglFramebuffer),j.bindFramebuffer(V.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let ti=0;ti<xe;ti++)zi&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ee.get(w).__webglTexture,Y,Xe+ti),w.isDepthTexture?(Zn&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ee.get(q).__webglTexture,Y,gt+ti),V.blitFramebuffer(Le,Oe,he,ge,Fe,st,he,ge,V.DEPTH_BUFFER_BIT,V.NEAREST)):Zn?V.copyTexSubImage3D(at,Y,Fe,st,gt+ti,Le,Oe,he,ge):V.copyTexSubImage2D(at,Y,Fe,st,gt+ti,Le,Oe,he,ge);j.bindFramebuffer(V.READ_FRAMEBUFFER,null),j.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Zn?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(at,Y,Fe,st,gt,he,ge,xe,Ut,xt,_t.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(at,Y,Fe,st,gt,he,ge,xe,Ut,_t.data):V.texSubImage3D(at,Y,Fe,st,gt,he,ge,xe,Ut,xt,_t):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Y,Fe,st,he,ge,Ut,xt,_t.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Y,Fe,st,_t.width,_t.height,Ut,_t.data):V.texSubImage2D(V.TEXTURE_2D,Y,Fe,st,he,ge,Ut,xt,_t);V.pixelStorei(V.UNPACK_ROW_LENGTH,tn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Gt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,nt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Je),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt),Y===0&&q.generateMipmaps&&V.generateMipmap(at),j.unbindTexture()},this.copyTextureToTexture3D=function(w,q,K=null,ie=null,Y=0){return w.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,ie=arguments[1]||null,w=arguments[2],q=arguments[3],Y=arguments[4]||0),sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,q,K,ie,Y)},this.initRenderTarget=function(w){ee.get(w).__webglFramebuffer===void 0&&se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?se.setTextureCube(w,0):w.isData3DTexture?se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?se.setTexture2DArray(w,0):se.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){M=0,T=0,A=null,j.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var ko=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new S,Ar=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ya=class extends mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rs,$s=new S,ss=new S,as=new S,os=new fe,Qs=new fe,Xp=new He,uo=new S,ea=new S,po=new S,Zd=new fe,sc=new fe,Kd=new fe,Vo=class extends Lt{constructor(e=new ya){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ts(t,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new Ar(n,3,0,!1)),rs.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=rs,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Xp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-as.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;fo(uo.set(-.5,-.5,0),as,a,ss,i,s),fo(ea.set(.5,-.5,0),as,a,ss,i,s),fo(po.set(.5,.5,0),as,a,ss,i,s),Zd.set(0,0),sc.set(1,0),Kd.set(1,1);let o=e.ray.intersectTriangle(uo,ea,po,!1,$s);if(o===null&&(fo(ea.set(-.5,.5,0),as,a,ss,i,s),sc.set(0,1),o=e.ray.intersectTriangle(uo,po,ea,!1,$s),o===null))return;let l=e.ray.origin.distanceTo($s);l<e.near||l>e.far||t.push({distance:l,point:$s.clone(),uv:Si.getInterpolation($s,uo,ea,po,Zd,sc,Kd,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fo(r,e,t,n,i,s){os.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Qs.x=s*os.x-i*os.y,Qs.y=i*os.x+s*os.y):Qs.copy(os),r.copy(e),r.x+=Qs.x,r.y+=Qs.y,r.applyMatrix4(Xp)}var wv=new S,Tv=new S;var Jd=new S,$d=new mt,Qd=new mt,P0=new S,ep=new He,mo=new S,ac=new An,tp=new He,oc=new Tr,nr=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qu,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mo),this.boundingBox.expandByPoint(mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mo),this.boundingSphere.expandByPoint(mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(i),e.ray.intersectsSphere(ac)!==!1&&(tp.copy(i).invert(),oc.copy(e.ray).applyMatrix4(tp),this.boundingBox!==null&&oc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;$d.fromBufferAttribute(i.attributes.skinIndex,e),Qd.fromBufferAttribute(i.attributes.skinWeight,e),Jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Qd.getComponent(s);if(a!==0){let o=$d.getComponent(s);ep.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(P0.copy(Jd).applyMatrix4(ep),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cr=class extends rn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},np=new He,I0=new He,As=class r{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:I0;np.multiplyMatrices(o,t[s]),np.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cr(t,e,e,wn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Rr),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Pr=class extends Dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ls=new He,ip=new He,go=[],rp=new cn,L0=new He,ta=new Ze,na=new An,Go=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),rp.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),na.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ls),ip.multiplyMatrices(n,ls),ta.matrixWorld=ip,ta.raycast(e,go);for(let a=0,o=go.length;a<o;a++){let l=go[a];l.instanceId=s,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(i*this.count),i,this.count,Wh,fn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ch=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Av=new He,Rv=new Se(1,1,1),Cv=new Es,Pv=new cn,Iv=new An,Lv=new S,Nv=new S,Uv=new S,Dv=new ch,Ov=new Ze;var _a=class extends mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wo=new S,Xo=new S,sp=new He,ia=new Tr,vo=new An,lc=new S,ap=new S,Rs=class extends Lt{constructor(e=new dt,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Wo.fromBufferAttribute(t,i-1),Xo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(Xo);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=s,e.ray.intersectsSphere(vo)===!1)return;sp.copy(i).invert(),ia.copy(e.ray).applyMatrix4(sp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=u,g=p-1;f<g;f+=c){let m=h.getX(f),v=h.getX(f+1),y=yo(this,e,ia,l,m,v);y&&t.push(y)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(u),m=yo(this,e,ia,l,f,g);m&&t.push(m)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,g=p-1;f<g;f+=c){let m=yo(this,e,ia,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=yo(this,e,ia,l,p-1,u);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function yo(r,e,t,n,i,s){let a=r.geometry.attributes.position;if(Wo.fromBufferAttribute(a,i),Xo.fromBufferAttribute(a,s),t.distanceSqToSegment(Wo,Xo,lc,ap)>n)return;lc.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(lc);return o<e.near||o>e.far?void 0:{distance:o,point:ap.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var op=new S,lp=new S,jo=class extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)op.fromBufferAttribute(t,i),lp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+op.distanceTo(lp);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qo=class extends Rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xa=class extends mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cp=new He,hh=new Tr,_o=new An,xo=new S,Yo=class extends Lt{constructor(e=new dt,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=s,e.ray.intersectsSphere(_o)===!1)return;cp.copy(i).invert(),hh.copy(e.ray).applyMatrix4(cp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);d<u;d++){let p=c.getX(d);xo.fromBufferAttribute(h,p),hp(xo,p,l,i,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)xo.fromBufferAttribute(h,d),hp(xo,d,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function hp(r,e,t,n,i,s,a){let o=hh.distanceSqToPoint(r);if(o<t){let l=new S;hh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ir=class extends rn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new fe:new S);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new S,i=[],s=[],a=[],o=new S,l=new He;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new S)}s[0]=new S,a[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Xt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Xt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ma=class extends Vn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uh=class extends Ma{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Mo=new S,cc=new Zh,hc=new Zh,uc=new Zh,ir=class extends Vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new S){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Mo.subVectors(i[0],i[1]).add(i[0]),o=Mo);let d=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Mo.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),cc.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,g,m),hc.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,g,m),uc.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),hc.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),uc.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return n.set(cc.calc(h),hc.calc(h),uc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new S().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function up(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function ca(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function ha(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Zo=class extends Vn{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,i.x,s.x,a.x,o.x),ha(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dh=class extends Vn{constructor(e=new S,t=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,i.x,s.x,a.x,o.x),ha(e,i.y,s.y,a.y,o.y),ha(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Vn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ph=class extends Vn{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Vn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ca(e,i.x,s.x,a.x),ca(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends Vn{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ca(e,i.x,s.x,a.x),ca(e,i.y,s.y,a.y),ca(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(up(o,l.x,c.x,h.x,d.x),up(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},$o=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:ir,CubicBezierCurve:Zo,CubicBezierCurve3:dh,EllipseCurve:Ma,LineCurve:Ko,LineCurve3:ph,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Cs,SplineCurve:ba}),fh=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $o[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new $o[i.type]().fromJSON(i))}return this}},Sa=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ko(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Jo(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Zo(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Ma(e,t,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oi=class r extends dt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new S,u=new fe,p=new S,f=new S,g=new S,m=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let y=0;y<=t;y++){let _=n+y*h*i,x=Math.sin(_),E=Math.cos(_);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*x,d.y=e[M].y,d.z=e[M].x*E,a.push(d.x,d.y,d.z),u.x=y/t,u.y=M/(e.length-1),o.push(u.x,u.y);let T=l[3*M+0]*x,A=l[3*M+1],P=l[3*M+0]*E;c.push(T,A,P)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,E=x,M=x+e.length,T=x+e.length+1,A=x+1;s.push(E,M,A),s.push(T,A,M)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},mh=class r extends oi{constructor(e=1,t=1,n=4,i=8){let s=new Sa;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Ps=class r extends dt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new S,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rn=class r extends dt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,g=[],m=n/2,v=0;function y(_){let x=f,E=new fe,M=new S,T=0,A=_===!0?e:t,P=_===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*P,0),u.push(0,P,0),p.push(.5,.5),f++;let U=f;for(let F=0;F<=i;F++){let z=F/i*l+o,B=Math.cos(z),O=Math.sin(z);M.x=A*O,M.y=m*P,M.z=A*B,d.push(M.x,M.y,M.z),u.push(0,P,0),E.x=.5*B+.5,E.y=.5*O*P+.5,p.push(E.x,E.y),f++}for(let F=0;F<i;F++){let z=x+F,B=U+F;_===!0?h.push(B,B+1,z):h.push(B+1,B,z),T+=3}c.addGroup(v,T,_===!0?1:2),v+=T}(function(){let _=new S,x=new S,E=0,M=(t-e)/n;for(let T=0;T<=s;T++){let A=[],P=T/s,U=P*(t-e)+e;for(let F=0;F<=i;F++){let z=F/i,B=z*l+o,O=Math.sin(B),H=Math.cos(B);x.x=U*O,x.y=-P*n+m,x.z=U*H,d.push(x.x,x.y,x.z),_.set(O,M,H).normalize(),u.push(_.x,_.y,_.z),p.push(z,1-P),A.push(f++)}g.push(A)}for(let T=0;T<i;T++)for(let A=0;A<s;A++){let P=g[A][T],U=g[A+1][T],F=g[A+1][T+1],z=g[A][T+1];(e>0||A!==0)&&(h.push(P,U,z),E+=3),(t>0||A!==s-1)&&(h.push(U,F,z),E+=3)}c.addGroup(v,E,0),v+=E})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gh=class r extends Rn{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lr=class r extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(u,p,f,g){let m=g+1,v=[];for(let y=0;y<=m;y++){v[y]=[];let _=u.clone().lerp(f,y/m),x=p.clone().lerp(f,y/m),E=m-y;for(let M=0;M<=E;M++)v[y][M]=M===0&&y===m?_:_.clone().lerp(x,M/E)}for(let y=0;y<m;y++)for(let _=0;_<2*(m-y)-1;_++){let x=Math.floor(_/2);_%2==0?(l(v[y][x+1]),l(v[y+1][x]),l(v[y][x])):(l(v[y][x+1]),l(v[y+1][x+1]),l(v[y+1][x]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,g){g<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new S,f=new S,g=new S;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,u)})(i),(function(u){let p=new S;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let u=new S;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let g=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new S,g=new S,m=new S,v=new S,y=new fe,_=new fe,x=new fe;for(let E=0,M=0;E<s.length;E+=9,M+=6){f.set(s[E+0],s[E+1],s[E+2]),g.set(s[E+3],s[E+4],s[E+5]),m.set(s[E+6],s[E+7],s[E+8]),y.set(a[M+0],a[M+1]),_.set(a[M+2],a[M+3]),x.set(a[M+4],a[M+5]),v.copy(f).add(g).add(m).divideScalar(3);let T=d(v);h(y,M+0,f,T),h(_,M+2,g,T),h(x,M+4,m,T)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],y=Math.max(g,m,v),_=Math.min(g,m,v);y>.9&&_<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},vh=class r extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},bo=new S,So=new S,dc=new S,Eo=new Si,yh=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(us*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=Eo;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Eo.getNormal(dc),d[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let _=(y+1)%3,x=d[y],E=d[_],M=Eo[h[y]],T=Eo[h[_]],A=`${x}_${E}`,P=`${E}_${x}`;P in u&&u[P]?(dc.dot(u[P].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(T.x,T.y,T.z)),u[P]=null):A in u||(u[A]={index0:c[y],index1:c[_],normal:dc.clone()})}}for(let f in u)if(u[f]){let{index0:g,index1:m}=u[f];bo.fromBufferAttribute(o,g),So.fromBufferAttribute(o,m),p.push(bo.x,bo.y,bo.z),p.push(So.x,So.y,So.z)}this.setAttribute("position",new Ce(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Is=class extends Sa{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Sa().fromJSON(i))}return this}},N0=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=dp(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(n&&(s=(function(f,g,m,v){let y=[],_,x,E,M,T;for(_=0,x=g.length;_<x;_++)E=g[_]*v,M=_<x-1?g[_+1]*v:f.length,T=dp(f,E,M,v,!1),T===T.next&&(T.steiner=!0),y.push(k0(T));for(y.sort(F0),_=0;_<y.length;_++)m=z0(y[_],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)d=r[f],u=r[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ea(s,a,t,o,l,p,0),a};function dp(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=pp(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=pp(s,r[s],r[s+1],a);return a&&pl(a,a.next)&&(Ta(a),a=a.next),a}function Nr(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!pl(n,n.next)&&Nt(n.prev,n,n.next)!==0)n=n.next;else{if(Ta(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ea(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=_h(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,v,y,_,x,E,M,T,A=1;do{for(v=g,g=null,x=null,E=0;v;){for(E++,y=v,M=0,m=0;m<A&&(M++,y=y.nextZ,y);m++);for(T=A;M>0||T>0&&y;)M!==0&&(T===0||!y||v.z<=y.z)?(_=v,v=v.nextZ,M--):(_=y,y=y.nextZ,T--),x?x.nextZ=_:g=_,_.prevZ=x,x=_;v=y}x.nextZ=null,A*=2}while(E>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?D0(r,n,i,s):U0(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ta(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Ea(r=O0(Nr(r),e,t),e,t,n,i,s,2):a===2&&B0(r,e,t,n,i,s):Ea(Nr(r),e,t,n,i,s,1);break}}function U0(r){let e=r.prev,t=r,n=r.next;if(Nt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&hs(i,o,s,l,a,c,f.x,f.y)&&Nt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function D0(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Nt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,g=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,v=_h(p,f,e,t,n),y=_h(g,m,e,t,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=v&&x&&x.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&hs(o,h,l,d,c,u,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==i&&x!==a&&hs(o,h,l,d,c,u,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=v;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&hs(o,h,l,d,c,u,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==i&&x!==a&&hs(o,h,l,d,c,u,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function O0(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!pl(i,s)&&jp(i,n,n.next,s)&&wa(i,s)&&wa(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ta(n),Ta(n.next),n=r=s),n=n.next}while(n!==r);return Nr(n)}function B0(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&V0(a,o)){let l=qp(a,o);return a=Nr(a,a.next),l=Nr(l,l.next),Ea(a,e,t,n,i,s,0),void Ea(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function F0(r,e){return r.x-e.x}function z0(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&hs(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),wa(o,i)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&H0(a,o)))&&(a=o,g=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=qp(t,r);return Nr(n,n.next),Nr(t,t.next)}function H0(r,e){return Nt(r.prev,r,e.prev)<0&&Nt(e.next,r,r.next)<0}function _h(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function k0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function hs(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function V0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&jp(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(wa(r,e)&&wa(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Nt(r.prev,r,e.prev)||Nt(r,e.prev,e))||pl(r,e)&&Nt(r.prev,r,r.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function pl(r,e){return r.x===e.x&&r.y===e.y}function jp(r,e,t,n){let i=To(Nt(r,e,t)),s=To(Nt(r,e,n)),a=To(Nt(t,n,r)),o=To(Nt(t,n,e));return i!==s&&a!==o||!(i!==0||!wo(r,t,e))||!(s!==0||!wo(r,n,e))||!(a!==0||!wo(t,r,n))||!(o!==0||!wo(t,e,n))}function wo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function To(r){return r>0?1:r<0?-1:0}function wa(r,e){return Nt(r.prev,r,r.next)<0?Nt(r,e,r.next)>=0&&Nt(r,r.prev,e)>=0:Nt(r,e,r.prev)<0||Nt(r,r.next,e)<0}function qp(r,e){let t=new xh(r.i,r.x,r.y),n=new xh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function pp(r,e,t,n){let i=new xh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ta(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function xh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ri=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];fp(e),mp(n,e);let a=e.length;t.forEach(fp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,mp(n,t[l]);let o=N0(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function fp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function mp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Mh=class r extends dt{constructor(e=new Is([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:G0,_,x,E,M,T,A=!1;v&&(_=v.getSpacedPoints(h),A=!0,u=!1,x=v.computeFrenetFrames(h,!1),E=new S,M=new S,T=new S),u||(m=0,p=0,f=0,g=0);let P=o.extractPoints(c),U=P.shape,F=P.holes;if(!ri.isClockWise(U)){U=U.reverse();for(let N=0,D=F.length;N<D;N++){let G=F[N];ri.isClockWise(G)&&(F[N]=G.reverse())}}let z=ri.triangulateShape(U,F),B=U;for(let N=0,D=F.length;N<D;N++){let G=F[N];U=U.concat(G)}function O(N,D,G){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(D,G)}let H=U.length,W=z.length;function $(N,D,G){let b,I,X,le=N.x-D.x,j=N.y-D.y,ue=G.x-N.x,ee=G.y-N.y,se=le*le+j*j,_e=le*ee-j*ue;if(Math.abs(_e)>Number.EPSILON){let de=Math.sqrt(se),ye=Math.sqrt(ue*ue+ee*ee),me=D.x-j/de,be=D.y+le/de,qe=((G.x-ee/ye-me)*ee-(G.y+ue/ye-be)*ue)/(le*ee-j*ue);b=me+le*qe-N.x,I=be+j*qe-N.y;let Ie=b*b+I*I;if(Ie<=2)return new fe(b,I);X=Math.sqrt(Ie/2)}else{let de=!1;le>Number.EPSILON?ue>Number.EPSILON&&(de=!0):le<-Number.EPSILON?ue<-Number.EPSILON&&(de=!0):Math.sign(j)===Math.sign(ee)&&(de=!0),de?(b=-j,I=le,X=Math.sqrt(se)):(b=le,I=j,X=Math.sqrt(se/2))}return new fe(b/X,I/X)}let te=[];for(let N=0,D=B.length,G=D-1,b=N+1;N<D;N++,G++,b++)G===D&&(G=0),b===D&&(b=0),te[N]=$(B[N],B[G],B[b]);let ce=[],Q,Z=te.concat();for(let N=0,D=F.length;N<D;N++){let G=F[N];Q=[];for(let b=0,I=G.length,X=I-1,le=b+1;b<I;b++,X++,le++)X===I&&(X=0),le===I&&(le=0),Q[b]=$(G[b],G[X],G[le]);ce.push(Q),Z=Z.concat(Q)}for(let N=0;N<m;N++){let D=N/m,G=p*Math.cos(D*Math.PI/2),b=f*Math.sin(D*Math.PI/2)+g;for(let I=0,X=B.length;I<X;I++){let le=O(B[I],te[I],b);pe(le.x,le.y,-G)}for(let I=0,X=F.length;I<X;I++){let le=F[I];Q=ce[I];for(let j=0,ue=le.length;j<ue;j++){let ee=O(le[j],Q[j],b);pe(ee.x,ee.y,-G)}}}let L=f+g;for(let N=0;N<H;N++){let D=u?O(U[N],Z[N],L):U[N];A?(M.copy(x.normals[0]).multiplyScalar(D.x),E.copy(x.binormals[0]).multiplyScalar(D.y),T.copy(_[0]).add(M).add(E),pe(T.x,T.y,T.z)):pe(D.x,D.y,0)}for(let N=1;N<=h;N++)for(let D=0;D<H;D++){let G=u?O(U[D],Z[D],L):U[D];A?(M.copy(x.normals[N]).multiplyScalar(G.x),E.copy(x.binormals[N]).multiplyScalar(G.y),T.copy(_[N]).add(M).add(E),pe(T.x,T.y,T.z)):pe(G.x,G.y,d/h*N)}for(let N=m-1;N>=0;N--){let D=N/m,G=p*Math.cos(D*Math.PI/2),b=f*Math.sin(D*Math.PI/2)+g;for(let I=0,X=B.length;I<X;I++){let le=O(B[I],te[I],b);pe(le.x,le.y,d+G)}for(let I=0,X=F.length;I<X;I++){let le=F[I];Q=ce[I];for(let j=0,ue=le.length;j<ue;j++){let ee=O(le[j],Q[j],b);A?pe(ee.x,ee.y+_[h-1].y,_[h-1].x+G):pe(ee.x,ee.y,d+G)}}}function ae(N,D){let G=N.length;for(;--G>=0;){let b=G,I=G-1;I<0&&(I=N.length-1);for(let X=0,le=h+2*m;X<le;X++){let j=H*X,ue=H*(X+1);C(D+b+j,D+I+j,D+I+ue,D+b+ue)}}}function pe(N,D,G){l.push(N),l.push(D),l.push(G)}function oe(N,D,G){R(N),R(D),R(G);let b=i.length/3,I=y.generateTopUV(n,i,b-3,b-2,b-1);k(I[0]),k(I[1]),k(I[2])}function C(N,D,G,b){R(N),R(D),R(b),R(D),R(G),R(b);let I=i.length/3,X=y.generateSideWallUV(n,i,I-6,I-3,I-2,I-1);k(X[0]),k(X[1]),k(X[3]),k(X[1]),k(X[2]),k(X[3])}function R(N){i.push(l[3*N+0]),i.push(l[3*N+1]),i.push(l[3*N+2])}function k(N){s.push(N.x),s.push(N.y)}(function(){let N=i.length/3;if(u){let D=0,G=H*D;for(let b=0;b<W;b++){let I=z[b];oe(I[2]+G,I[1]+G,I[0]+G)}D=h+2*m,G=H*D;for(let b=0;b<W;b++){let I=z[b];oe(I[0]+G,I[1]+G,I[2]+G)}}else{for(let D=0;D<W;D++){let G=z[D];oe(G[2],G[1],G[0])}for(let D=0;D<W;D++){let G=z[D];oe(G[0]+H*h,G[1]+H*h,G[2]+H*h)}}n.addGroup(N,i.length/3-N,0)})(),(function(){let N=i.length/3,D=0;ae(B,D),D+=B.length;for(let G=0,b=F.length;G<b;G++){let I=F[G];ae(I,D),D+=I.length}n.addGroup(N,i.length/3-N,1)})()}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new $o[i.type]().fromJSON(i)),new r(n,e.options)}},G0={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new fe(s,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],f=e[3*i+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-d),new fe(u,1-f),new fe(g,1-v)]:[new fe(o,1-l),new fe(h,1-d),new fe(p,1-f),new fe(m,1-v)]}},Ai=class r extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},bh=class r extends Lr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Sh=class r extends dt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new S,f=new fe;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let v=s+m/n*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<i;g++){let m=g*(n+1);for(let v=0;v<n;v++){let y=v+m,_=y,x=y+n+1,E=y+n+2,M=y+1;o.push(_,x,M),o.push(x,E,M)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Eh=class r extends dt{constructor(e=new Is([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;ri.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let y=f[m];ri.isClockWise(y)===!0&&(f[m]=y.reverse())}let g=ri.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let y=f[m];p=p.concat(y)}for(let m=0,v=p.length;m<v;m++){let y=p[m];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,v=g.length;m<v;m++){let y=g[m],_=y[0]+d,x=y[1]+d,E=y[2]+d;n.push(_,x,E),l+=3}}this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Pt=class r extends dt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new S,u=new S,p=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){let y=[],_=v/n,x=0;v===0&&a===0?x=.5/t:v===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let M=E/t;d.x=-e*Math.cos(i+M*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(i+M*s)*Math.sin(a+_*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(M+x,1-_),y.push(c++)}h.push(y)}for(let v=0;v<n;v++)for(let y=0;y<t;y++){let _=h[v][y+1],x=h[v][y],E=h[v+1][y],M=h[v+1][y+1];(v!==0||a>0)&&p.push(_,x,M),(v!==n-1||l<Math.PI)&&p.push(x,E,M)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},wh=class r extends Lr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},li=class r extends dt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new S,d=new S,u=new S;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let g=f/i*s,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let g=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,v=(i+1)*(p-1)+f,y=(i+1)*p+f;a.push(g,m,y),a.push(m,v,y)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Th=class r extends dt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new S,u=new S,p=new S,f=new S,g=new S,m=new S,v=new S;for(let _=0;_<=n;++_){let x=_/n*s*Math.PI*2;y(x,s,a,e,p),y(x+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let E=0;E<=i;++E){let M=E/i*Math.PI*2,T=-t*Math.cos(M),A=t*Math.sin(M);d.x=p.x+(T*v.x+A*g.x),d.y=p.y+(T*v.y+A*g.y),d.z=p.z+(T*v.z+A*g.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(_/n),h.push(E/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let E=(i+1)*(_-1)+(x-1),M=(i+1)*_+(x-1),T=(i+1)*_+x,A=(i+1)*(_-1)+x;o.push(E,M,A),o.push(M,T,A)}function y(_,x,E,M,T){let A=Math.cos(_),P=Math.sin(_),U=E/x*_,F=Math.cos(U);T.x=M*(2+F)*.5*A,T.y=M*(2+F)*P*.5,T.z=M*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ri=class r extends dt{constructor(e=new Cs(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new S,l=new S,c=new fe,h=new S,d=[],u=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],y=a.binormals[m];for(let _=0;_<=i;_++){let x=_/i*Math.PI*2,E=Math.sin(x),M=-Math.cos(x);l.x=M*v.x+E*y.x,l.y=M*v.y+E*y.y,l.z=M*v.z+E*y.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=i;v++)c.x=m/t,c.y=v/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=i;v++){let y=(i+1)*(m-1)+(v-1),_=(i+1)*m+(v-1),x=(i+1)*m+v,E=(i+1)*(m-1)+v;f.push(y,_,E),f.push(_,x,E)}})()})(),this.setIndex(f),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new $o[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ah=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new S,s=new S;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),gp(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),gp(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function gp(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Bv=Object.freeze({__proto__:null,BoxGeometry:bs,CapsuleGeometry:mh,CircleGeometry:Ps,ConeGeometry:gh,CylinderGeometry:Rn,DodecahedronGeometry:vh,EdgesGeometry:yh,ExtrudeGeometry:Mh,IcosahedronGeometry:Ai,LatheGeometry:oi,OctahedronGeometry:bh,PlaneGeometry:ai,PolyhedronGeometry:Lr,RingGeometry:Sh,ShapeGeometry:Eh,SphereGeometry:Pt,TetrahedronGeometry:wh,TorusGeometry:li,TorusKnotGeometry:Th,TubeGeometry:Ri,WireframeGeometry:Ah}),Qo=class extends mn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Se(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var qt=class extends mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wt=class extends qt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ao(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function W0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function X0(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,i){return r[n]-r[i]})),t}function vp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Yp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var rr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends rr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ed,endingEnd:ed}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case td:s=e,o=2*t-n;break;case nd:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case td:a=e,l=2*n-t;break;case nd:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),g=f*f,m=g*f,v=-u*m+2*u*g-u*f,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*f+1,_=(-1-p)*m+(1.5+p)*g+.5*f,x=p*m-p*g;for(let E=0;E!==o;++E)s[E]=v*a[h+E]+y*a[c+E]+_*a[l+E]+x*a[d+E];return s}},Ch=class extends rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Ph=class extends rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&W0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ll,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Hn.prototype.TimeBufferType=Float32Array,Hn.prototype.ValueBufferType=Float32Array,Hn.prototype.DefaultInterpolation=_s;var Ki=class extends Hn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool",Ki.prototype.ValueBufferType=Array,Ki.prototype.DefaultInterpolation=ys,Ki.prototype.InterpolantFactoryMethodLinear=void 0,Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Hn{};el.prototype.ValueTypeName="color";var Ci=class extends Hn{};Ci.prototype.ValueTypeName="number";var Ih=class extends rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ot.slerpFlat(s,0,a,c-o,a,c,l);return s}},Pi=class extends Hn{InterpolantFactoryMethodLinear(e){return new Ih(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion",Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Hn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string",Ji.prototype.ValueBufferType=Array,Ji.prototype.DefaultInterpolation=ys,Ji.prototype.InterpolantFactoryMethodLinear=void 0,Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Hn{};Ii.prototype.ValueTypeName="vector";var tl=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(j0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Hn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=X0(l);l=vp(l,1,h),c=vp(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Ci(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,u,p,f){if(u.length!==0){let g=[],m=[];Yp(u,g,m,p),g.length!==0&&f.push(new h(d,g,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(d&&d.length!==0)if(d[0].morphTargets){let u={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let f=0;f<d[p].morphTargets.length;f++)u[d[p].morphTargets[f]]=-1;for(let f in u){let g=[],m=[];for(let v=0;v!==d[p].morphTargets.length;++v){let y=d[p];g.push(y.time),m.push(y.morphTarget===f?1:0)}i.push(new Ci(".morphTargetInfluence["+f+"]",g,m))}l=u.length*a}else{let u=".bones["+t[h].name+"]";n(Ii,u+".position",d,"pos",i),n(Pi,u+".quaternion",d,"rot",i),n(Ii,u+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function j0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return el;case"quaternion":return Pi;case"bool":case"boolean":return Ki;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];Yp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var $i={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Lh=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},q0=new Lh,Gn=class{constructor(e){this.manager=e!==void 0?e:q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Nh=class extends Error{constructor(e,t){super(e),this.response=t}},sr=class extends Gn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=$i.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(Mi[e]!==void 0)return void Mi[e].push({onLoad:t,onProgress:n,onError:i});Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Mi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,f=p!==0,g=0,m=new ReadableStream({start(v){(function y(){d.read().then((({done:_,value:x})=>{if(_)v.close();else{g+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:p});for(let M=0,T=h.length;M<T;M++){let A=h[M];A.onProgress&&A.onProgress(E)}v.enqueue(x),y()}}),(_=>{v.error(_)}))})()}});return new Response(m)}throw new Nh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then((p=>u.decode(p)))}}})).then((c=>{$i.add(e,c);let h=Mi[e];delete Mi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Mi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Uh=class extends Gn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$i.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=ma("img");function l(){h(),$i.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var nl=class extends Gn{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Cr,o=new sr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,(function(l){let c;try{c=s.parse(l)}catch(h){if(i===void 0)return void console.error(h);i(h)}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:kn,a.wrapT=c.wrapT!==void 0?c.wrapT:kn,a.magFilter=c.magFilter!==void 0?c.magFilter:zt,a.minFilter=c.minFilter!==void 0?c.minFilter:zt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=ii),c.mipmapCount===1&&(a.minFilter=zt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)}),n,i),a}},Ls=class extends Gn{constructor(e){super(e)}load(e,t,n,i){let s=new rn,a=new Uh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),n,i),s}},Ns=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},il=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pc=new He,yp=new S,_p=new S,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),_p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_p),t.updateMatrixWorld(),pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dh=class extends Aa{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Ms*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},rl=class extends Ns{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xp=new He,ra=new S,fc=new S,Oh=class extends Aa{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ra.setFromMatrixPosition(e.matrixWorld),n.position.copy(ra),fc.copy(n.position),fc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fc),n.updateMatrixWorld(),i.makeTranslation(-ra.x,-ra.y,-ra.z),xp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xp)}},sl=class extends Ns{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Oh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bh=class extends Aa{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ar=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var al=class extends Gn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$i.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{i&&i(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return $i.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){i&&i(c),$i.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));$i.add(e,l),s.manager.itemStart(e)}};var Fv=new He,zv=new He,Hv=new He;var kv=new S,Vv=new Ot,Gv=new S,Wv=new S;var Xv=new S,jv=new Ot,qv=new S,Yv=new S;var Kh="\\[\\]\\.:\\/",Y0=new RegExp("["+Kh+"]","g"),mc="[^"+Kh+"]",Z0="[^"+Kh.replace("\\.","")+"]",K0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",mc)+/(WCOD+)?/.source.replace("WCOD",Z0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc)+"$"),J0=["material","materials","bones","map"],Ct=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(e){let t=K0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);J0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=class{constructor(r,e,t){let n=t||Ct.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray],Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);var Mp=new He,ol=class{constructor(e,t,n=0,i=1/0){this.ray=new Tr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mp),this}intersectObject(e,t=!0,n=[]){return Fh(e,this,n,t),n.sort(bp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Fh(e[i],this,n,t);return n.sort(bp),n}};function bp(r,e){return r.distance-e.distance}function Fh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Fh(s[a],e,t,!0)}}var Kv=new fe;var Jv=new S,$v=new S;var Qv=new S;var ey=new S,ty=new He,ny=new He;var iy=new S,ry=new Se,sy=new Se;var ay=new S,oy=new S,ly=new S;var cy=new S,hy=new va;var uy=new cn;var dy=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var $0=Array(1024).fill(0).map((r,e)=>Math.pow(e/255*.9478672986+.0521327014,2.4)),fl=class extends Gn{constructor(e){super(e),this.type=gn}setDataType(e){return this.type=e,this}parse(e,t){let n={version:null,baseRenditionIsHDR:null,gainMapMin:null,gainMapMax:null,gamma:null,offsetSDR:null,offsetHDR:null,hdrCapacityMin:null,hdrCapacityMax:null},i=new TextDecoder,s=new DataView(e),a=0,o=[];for(;a<s.byteLength;){let h=s.getUint8(a);if(h===255){let d=s.getUint8(a+1);[216,224,225,226].includes(d)?(o.push({sectionType:d,section:[h,d],sectionOffset:a+2}),a+=2):(o[o.length-1].section.push(h,d),a+=2)}else o[o.length-1].section.push(h),a++}let l,c;for(let h=0;h<o.length;h++){let{sectionType:d,section:u,sectionOffset:p}=o[h];if(d!==224){if(d===225)this._parseXMPMetadata(i.decode(new Uint8Array(u)),n);else if(d===226){let f=new DataView(new Uint8Array(u.slice(2)).buffer);if(f.getUint32(2,!1)===1297106432){let m=f.getUint32(6)===1229531648,v=60,y=f.getUint32(v,m),_=f.getUint32(v+4,m),x=f.getUint32(v+16,m),E=f.getUint32(v+20,m)+p+6;l=new Uint8Array(s.buffer,_,y),c=new Uint8Array(s.buffer,E,x)}}}}if(!n.version)throw new Error("THREE.UltraHDRLoader: Not a valid UltraHDR image");if(l&&c)this._applyGainmapToSDR(n,l,c,(h,d,u)=>{t({width:d,height:u,data:h,format:wn,type:this.type})},h=>{throw new Error(h)});else throw new Error("THREE.UltraHDRLoader: Could not parse UltraHDR images")}load(e,t,n,i){let s=new Cr(this.type===gn?new Uint16Array:new Float32Array,0,0,wn,this.type,ll,kn,kn,zt,Tp,1,Yt);s.generateMipmaps=!0,s.flipY=!0;let a=new sr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,o=>{try{this.parse(o,l=>{s.image={data:l.data,width:l.width,height:l.height},s.needsUpdate=!0,t&&t(s,l)})}catch(l){i&&i(l),console.error(l)}},n,i),s}_parseXMPMetadata(e,t){let i=new DOMParser().parseFromString(e.substring(e.indexOf("<"),e.lastIndexOf(">")+1),"text/xml"),[s]=i.getElementsByTagName("Container:Directory");if(!s){let[a]=i.getElementsByTagName("rdf:Description");t.version=a.getAttribute("hdrgm:Version"),t.baseRenditionIsHDR=a.getAttribute("hdrgm:BaseRenditionIsHDR")==="True",t.gainMapMin=parseFloat(a.getAttribute("hdrgm:GainMapMin")||0),t.gainMapMax=parseFloat(a.getAttribute("hdrgm:GainMapMax")||1),t.gamma=parseFloat(a.getAttribute("hdrgm:Gamma")||1),t.offsetSDR=parseFloat(a.getAttribute("hdrgm:OffsetSDR")/(1/64)),t.offsetHDR=parseFloat(a.getAttribute("hdrgm:OffsetHDR")/(1/64)),t.hdrCapacityMin=parseFloat(a.getAttribute("hdrgm:HDRCapacityMin")||0),t.hdrCapacityMax=parseFloat(a.getAttribute("hdrgm:HDRCapacityMax")||1)}}_srgbToLinear(e){return e/255<.04045?e/255*.0773993808:e<1024?$0[~~e]:Math.pow(e/255*.9478672986+.0521327014,2.4)}_applyGainmapToSDR(e,t,n,i,s){let a=o=>new Promise((l,c)=>{let h=document.createElement("img");h.onload=()=>{let d={width:h.naturalWidth,height:h.naturalHeight,source:h};URL.revokeObjectURL(h.src),l(d)},h.onerror=()=>{URL.revokeObjectURL(h.src),c()},h.src=URL.createObjectURL(new Blob([o],{type:"image/jpeg"}))});Promise.all([a(t),a(n)]).then(([o,l])=>{let c=o.width/o.height,h=l.width/l.height;if(c!==h){s("THREE.UltraHDRLoader Error: Aspect ratio mismatch between SDR and Gainmap images");return}let d=document.createElement("canvas"),u=d.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});d.width=o.width,d.height=o.height,u.drawImage(l.source,0,0,l.width,l.height,0,0,o.width,o.height);let p=u.getImageData(0,0,o.width,o.height,{colorSpace:"srgb"});u.drawImage(o.source,0,0);let f=u.getImageData(0,0,o.width,o.height,{colorSpace:"srgb"}),g;this.type===gn?g=new Uint16Array(f.data.length).fill(23544):g=new Float32Array(f.data.length).fill(255);let m=Math.sqrt(Math.pow(1.8,e.hdrCapacityMax)),v=(Math.log2(m)-e.hdrCapacityMin)/(e.hdrCapacityMax-e.hdrCapacityMin),y=Math.min(Math.max(v,0),1),_=e.gamma===1;for(let x=0;x<f.data.length;x+=4){let E=x/4%o.width,M=Math.floor(x/4/o.width);for(let T=0;T<3;T++){let A=f.data[x+T],P=(M*o.width+E)*4+T,U=p.data[P]/255,F=_?U:Math.pow(U,1/e.gamma),z=e.gainMapMin*(1-F)+e.gainMapMax*F,B=(A+e.offsetSDR)*(z*y===0?1:Math.pow(2,z*y))-e.offsetHDR,O=Math.min(Math.max(this._srgbToLinear(B),0),65504);g[x+T]=this.type===gn?Ui.toHalfFloat(O):O}}i(g,o.width,o.height)}).catch(()=>{throw new Error("THREE.UltraHDRLoader Error: Could not parse UltraHDR images")})}};var ml=class extends nl{constructor(e){super(e),this.type=gn}parse(e){let a=function(A,P){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(P||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(P||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(P||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(P||""))}},d=function(A,P,U){P=P||1024;let z=A.pos,B=-1,O=0,H="",W=String.fromCharCode.apply(null,new Uint16Array(A.subarray(z,z+128)));for(;0>(B=W.indexOf(`
`))&&O<P&&z<A.byteLength;)H+=W,O+=W.length,z+=128,W+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(z,z+128)));return-1<B?(U!==!1&&(A.pos+=O+B+1),H+W.slice(0,B)):!1},u=function(A){let P=/^#\?(\S+)/,U=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*FORMAT=(\S+)\s*$/,B=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,W;for((A.pos>=A.byteLength||!(H=d(A)))&&a(1,"no header found"),(W=H.match(P))||a(3,"bad initial token"),O.valid|=1,O.programtype=W[1],O.string+=H+`
`;H=d(A),H!==!1;){if(O.string+=H+`
`,H.charAt(0)==="#"){O.comments+=H+`
`;continue}if((W=H.match(U))&&(O.gamma=parseFloat(W[1])),(W=H.match(F))&&(O.exposure=parseFloat(W[1])),(W=H.match(z))&&(O.valid|=2,O.format=W[1]),(W=H.match(B))&&(O.valid|=4,O.height=parseInt(W[1],10),O.width=parseInt(W[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||a(3,"missing format specifier"),O.valid&4||a(3,"missing image size specifier"),O},p=function(A,P,U){let F=P;if(F<8||F>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);F!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");let z=new Uint8Array(4*P*U);z.length||a(4,"unable to allocate buffer space");let B=0,O=0,H=4*F,W=new Uint8Array(4),$=new Uint8Array(H),te=U;for(;te>0&&O<A.byteLength;){O+4>A.byteLength&&a(1),W[0]=A[O++],W[1]=A[O++],W[2]=A[O++],W[3]=A[O++],(W[0]!=2||W[1]!=2||(W[2]<<8|W[3])!=F)&&a(3,"bad rgbe scanline format");let ce=0,Q;for(;ce<H&&O<A.byteLength;){Q=A[O++];let L=Q>128;if(L&&(Q-=128),(Q===0||ce+Q>H)&&a(3,"bad scanline data"),L){let ae=A[O++];for(let pe=0;pe<Q;pe++)$[ce++]=ae}else $.set(A.subarray(O,O+Q),ce),ce+=Q,O+=Q}let Z=F;for(let L=0;L<Z;L++){let ae=0;z[B]=$[L+ae],ae+=F,z[B+1]=$[L+ae],ae+=F,z[B+2]=$[L+ae],ae+=F,z[B+3]=$[L+ae],B+=4}te--}return z},f=function(A,P,U,F){let z=A[P+3],B=Math.pow(2,z-128)/255;U[F+0]=A[P+0]*B,U[F+1]=A[P+1]*B,U[F+2]=A[P+2]*B,U[F+3]=1},g=function(A,P,U,F){let z=A[P+3],B=Math.pow(2,z-128)/255;U[F+0]=Ui.toHalfFloat(Math.min(A[P+0]*B,65504)),U[F+1]=Ui.toHalfFloat(Math.min(A[P+1]*B,65504)),U[F+2]=Ui.toHalfFloat(Math.min(A[P+2]*B,65504)),U[F+3]=Ui.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let v=u(m),y=v.width,_=v.height,x=p(m.subarray(m.pos),y,_),E,M,T;switch(this.type){case fn:T=x.length/4;let A=new Float32Array(T*4);for(let U=0;U<T;U++)f(x,U*4,A,U*4);E=A,M=fn;break;case gn:T=x.length/4;let P=new Uint16Array(T*4);for(let U=0;U<T;U++)g(x,U*4,P,U*4);E=P,M=gn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:_,data:E,header:v.string,gamma:v.gamma,exposure:v.exposure,type:M}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(a,o){switch(a.type){case fn:case gn:a.colorSpace=Yt,a.minFilter=zt,a.magFilter=zt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,i)}};var gl=class extends Ze{constructor(e,t,n,i=128){if(t<=0||n<=0||i<=0)throw new Error("GroundedSkybox height, radius, and resolution must be positive.");let s=new Pt(n,2*i,i);s.scale(1,1,-1);let a=s.getAttribute("position"),o=new S;for(let l=0;l<a.count;++l)if(o.fromBufferAttribute(a,l),o.y<0){let c=-t*3/2,h=o.y<c?-t/o.y:1-o.y*o.y/(3*c*c);o.multiplyScalar(h),o.toArray(a.array,3*l)}a.needsUpdate=!0,super(s,new Ht({map:e,depthWrite:!1}))}};function Jh(r,e,t=Zi){let n=document.createElement("canvas");n.width=n.height=r,e(n.getContext("2d"),r);let i=new Ir(n);return i.colorSpace=t,i}function Q0(){let r=Jh(256,(e,t)=>{let n=e.createImageData(t,t),i=52673;for(let s=0;s<n.data.length;s+=4){i=Math.imul(i,1664525)+1013904223>>>0;let a=i/4294967296,o=a<.026?-38:(a-.44)*28,l=s/4/t|0,c=Math.sin(l/t*Math.PI*7)*3;n.data[s]=146+o+c,n.data[s+1]=155+o+c,n.data[s+2]=137+o+c,n.data[s+3]=255}e.putImageData(n,0,0)},Et);return r.wrapS=Un,r.repeat.set(4,1),r.anisotropy=5,r}function e1(r,e,t,n,i){let s=new Ze(new ai(2,2),new Qo({color:"#261e16",opacity:e}));s.rotation.x=-Math.PI/2,s.position.y=.005,s.receiveShadow=!0,r.add(s);let a=Jh(96,(f,g)=>{let m=g/2,v=f.createRadialGradient(m,m,1,m,m,m);v.addColorStop(0,"rgba(23,17,11,.86)"),v.addColorStop(.25,"rgba(23,17,11,.67)"),v.addColorStop(.6,"rgba(29,21,12,.30)"),v.addColorStop(1,"rgba(29,21,12,0)"),f.fillStyle=v,f.fillRect(0,0,g,g)},Et);function o(f,g,m,v,y){let _=new Ze(new ai(m,v),new Ht({map:a,transparent:!0,opacity:y,depthWrite:!1,toneMapped:!1}));return _.position.set(f,.008,g),_.rotation.x=-Math.PI/2,r.add(_),_}let l=o(-.078,-.058,.36,.34,t?.62:.52),c=o(-.056,t?.104:.095,t?.082:.096,.112,.76),h=o(t?-.116:-.167,t?.104:.012,.082,.112,.74),d=null,u=null,p=null;return t&&(d=o(-.128,-.03,.086,.115,.64),u=o(-.038,-.03,.086,.115,.64),p=o(n.x,n.z,.245*i,.24*i,.52)),{rump:l,nearPaw:c,liftedPaw:h,hindFarPaw:d,hindNearPaw:u,bowlShadow:p}}function t1(){let r=Jh(256,(e,t)=>{let n=e.createImageData(t,t),i=19381;for(let s=0;s<t;s++)for(let a=0;a<t;a++){i=Math.imul(i,1664525)+1013904223>>>0;let o=i/4294967296-.5,l=Math.sin(a/t*Math.PI*18+Math.sin(s/t*Math.PI*4)*1.6)*9+Math.sin(a/t*Math.PI*46)*3.5,c=(s*t+a)*4;n.data[c]=Qe.clamp(192+l+o*8,0,255),n.data[c+1]=Qe.clamp(154+l*.82+o*7,0,255),n.data[c+2]=Qe.clamp(112+l*.62+o*6,0,255),n.data[c+3]=255}e.putImageData(n,0,0)},Et);return r.wrapS=r.wrapT=Un,r.anisotropy=4,r}function Zp(r,e=.2,t=!1,n=!1){let i=new S(n?-.082:-.096,.052,n?.208:.279),s=n?.68:1,a=e1(r,e,t,i,s),o=n?.036:.031,l=n?.46:.63,c=new oi([[0,.01],[.074,.01],[.09,.0105],[.096,.012],[.099,.016],[.099,.021],[.094,.039],[.087,.059],[.084,.066],[.082,.069],[.078,.069],[.075,.067],[.074,.063],[.072,.051],[.067,.037],[.059,.025],[.049,.023],[0,.023]].map(([F,z],B)=>{if(!t)return new fe(F,z);let O=z>.031?.031+l*(z-.031):z;return new fe(F,B>=14?Math.max(O,o):O)}),96),h=new Ze(c,new wt({map:Q0(),roughness:.49,clearcoat:.26,clearcoatRoughness:.28,specularIntensity:.58,envMapIntensity:.78}));h.scale.set(s,1,s),h.castShadow=!0,h.receiveShadow=!0;let d=new jt;d.position.set(i.x,0,i.z),d.add(h);let u=new wt({color:"#bde6f5",roughness:.12,metalness:0,transmission:0,transparent:!0,opacity:0,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1}),p=new Ze(new Ps(.066*s,48),u);p.rotation.x=-Math.PI/2,p.position.y=o+.009,p.visible=!1,d.add(p),r.add(d);let f=null,g=null,m=null,v=[],y=[];if(n){let F=new qt({map:t1(),roughness:.56,metalness:0,envMapIntensity:.65}),z=new qt({color:"#2b241e",roughness:.88});f=new jt,f.position.set(i.x,0,i.z);let B=.074,O=.061,H=.018,W=new oi([[O,0],[B-.0025,0],[B,.0025],[B,H-.0025],[B-.0025,H],[O+.002,H],[O,H-.002],[O,0]].map(([ce,Q])=>new fe(ce,Q)),64);g=new Ze(W,F),g.castShadow=!0,g.receiveShadow=!0,f.add(g),m=new Ze(new li(.069,.0042,12,48),F),m.rotation.x=Math.PI/2,m.castShadow=!0,m.receiveShadow=!0,f.add(m);let $=new Rn(.007,.0056,1,16),te=new Rn(.0062,.0065,.004,16);for(let ce=0;ce<4;ce++){let Q=(ce+.5)*(Math.PI/2),Z=new Ze($,F);Z.castShadow=!0,Z.receiveShadow=!0,f.add(Z),v.push({mesh:Z,angle:Q});let L=new Ze(te,z);L.position.set(Math.cos(Q)*.072,.007,Math.sin(Q)*.072),f.add(L),y.push(L)}r.add(f)}let _=new Ze(new Ps(.097,64),new Ht({color:"#30251e",transparent:!0,opacity:.23,depthWrite:!1,toneMapped:!1}));_.rotation.x=-Math.PI/2,_.position.set(i.x,.009,i.z),t||r.add(_);let x=0;function E(F=0,z=i.z){if(x=Math.max(0,F),i.z=z,d.position.set(i.x,x,z),i.y=.052+x,U.bowlFloor=o+x,a.bowlShadow&&(a.bowlShadow.position.z=z),f&&(f.position.z=z,f.visible=x>.005,f.visible)){let B=x+.013;g.position.y=B;let O=.005,H=B+.003,W=.066,$=.072,te=(O+H)*.5,ce=Math.max(.02,H-O),Q=$-W,Z=Math.hypot(ce,Q),L=Math.atan2(Q,ce);m.position.y=O+ce*.38;for(let{mesh:ae,angle:pe}of v){let oe=(W+$)*.5;ae.position.set(Math.cos(pe)*oe,te,Math.sin(pe)*oe),ae.scale.set(1,Z,1),ae.rotation.set(0,-pe,L)}}}let M=-1/0,T=0,A=0,P=0,U={bowl:i,bowlMesh:h,bowlFloor:o,bowlRadius:.084*s,setElevation:E,setWater(F=0){P=Qe.clamp(F,0,1)},nudgeBowl(F=1){M=performance.now(),T=Math.max(T*.5,F)},animate(F,z=0,B=!1){let O=F===null?0:Qe.smoothstep(F,.1,.88)*(1-Qe.smoothstep(F,2.47,3.19)),{rump:H,nearPaw:W,liftedPaw:$,hindFarPaw:te,hindNearPaw:ce}=a;if(H.material.opacity=(t?.62:.52)*(1-.74*z),H.position.z=-.058+.035*z,t&&(W.position.x=-.056+.022*z,W.position.z=.104+.028*z,$.position.x=-.116-.022*z,te&&(te.position.z=-.03-.028*z),ce&&(ce.position.z=-.03-.028*z)),$.material.opacity=(t?.74:.48)*(1-.86*O),$.position.z=(t?.104+.028*z:.012)+.13*O,$.scale.setScalar(1+.55*O),A+=(P-A)*.12,A>.01){p.visible=!0,u.opacity=A*.68;let Z=B?0:Math.sin(performance.now()*.014)*.0012;p.position.y=o+.005+A*.008+Z;let L=.92+A*.08+(B?0:Math.sin(performance.now()*.011)*.015);p.scale.setScalar(L)}else p.visible=!1;let Q=(performance.now()-M)/1e3;if(!B&&Q>=0&&Q<.46){let Z=Math.exp(-Q*8.5)*T,L=Math.sin(Q*28)*Z;h.rotation.z=L*.038,h.rotation.x=Math.cos(Q*24)*Z*.022,h.scale.set(s*(1+L*.028),1-L*.036,s*(1+L*.028))}else h.rotation.set(0,0,0),h.scale.set(s,1,s),Q>=.46&&(T=0)}};return U}function or(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new dt,c=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<r.length;++u){let p=r[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=Kp(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][u]);let f=Kp(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Kp(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Dt(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<t;f++){let g=h.getComponent(u,f);o.setComponent(u+d,f,g)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function $h(r,e){if(e===Op)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ra||e===hl){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Ra)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var vl=class extends Gn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new su(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new _u(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ar.extractUrlBase(e);a=ar.resolveURL(c,this.path)}else a=ar.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new sr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===tf){try{a[ot.KHR_BINARY_GLTF]=new xu(e)}catch(d){i&&i(d);return}s=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Au(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case ot.KHR_MATERIALS_UNLIT:a[d]=new iu;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[d]=new Mu(s,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[d]=new bu;break;case ot.KHR_MESH_QUANTIZATION:a[d]=new Su;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function n1(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nu=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Li(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new sl(h),c.distance=d;break;case"spot":c=new rl(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},iu=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let i=[];e.color=new Se(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Et))}return Promise.all(i)}},ru=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(o,o)}return Promise.all(s)}},au=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Et)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(o[0],o[1],o[2],Yt),Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(o[0],o[1],o[2],Yt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Et)),Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},mu=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},gu=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},vu=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},yu=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,u,i.mode,i.filter),p})})}else return null}},_u=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(let f of d){let g=new He,m=new S,v=new Ot,y=new S(1,1,1),_=new Go(f.geometry,f.material,u);for(let x=0;x<u;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,g.compose(m,v,y));for(let x in l)if(x==="_COLOR_0"){let E=l[x];_.instanceColor=new Pr(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&f.geometry.setAttribute(x,l[x]);Lt.prototype.copy.call(_,f),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},tf="glTF",Ca=12,Jp={JSON:1313821514,BIN:5130562},xu=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ca,s=new DataView(e,Ca),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Jp.JSON){let c=new Uint8Array(e,Ca+a,o);this.content=n.decode(c)}else if(l===Jp.BIN){let c=Ca+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=wu[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=wu[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Ds[u.componentType];c[d]=p.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let g=p.attributes[f],m=l[f];m!==void 0&&(g.normalized=m)}d(p)},o,c,Yt,u)})})}},bu=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Su=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},yl=class extends rr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,u=d*d,p=u*d,f=e*c,g=f-c,m=-2*p+3*u,v=p-u,y=1-m,_=v-u+d;for(let x=0;x!==o;x++){let E=a[g+x+o],M=a[g+x+l]*h,T=a[f+x+o],A=a[f+x]*h;s[x]=y*E+_*M+m*T+v*A}return s}},i1=new Ot,Eu=class extends yl{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return i1.fromArray(s).normalize().toArray(s),s}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$p={9728:Tn,9729:zt,9984:Hh,9985:aa,9986:cs,9987:ii},Qp={33071:kn,33648:da,10497:Un},Qh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},lr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r1={CUBICSPLINE:void 0,LINEAR:_s,STEP:ys},eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function s1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zh})),r.DefaultMaterial}function Ur(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function a1(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function o1(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l1(r){let e,t=r.extensions&&r.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tu(t.attributes):e=r.indices+":"+tu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+tu(r.targets[n]);return e}function tu(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Tu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function c1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h1=new He,Au=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Ls(this.options.manager):this.textureLoader=new al(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ur(s,o,i),Oi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(ar.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Qh[i.type],o=Ds[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Dt(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Qh[i.type],c=Ds[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,g,m;if(p&&p!==d){let v=Math.floor(u/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,_=t.cache.get(y);_||(g=new c(o,v*p,i.count*p/h),_=new Ts(g,p/h),t.cache.add(y,_)),m=new Ar(_,l,u%p/h,f)}else o===null?g=new c(i.count*l):g=new c(o,u,i.count*l),m=new Dt(g,l,f);if(i.sparse!==void 0){let v=Qh.SCALAR,y=Ds[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,E=new y(a[1],_,i.sparse.count*v),M=new c(a[2],x,i.sparse.count*l);o!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=E.length;T<A;T++){let P=E[T];if(m.setX(P,M[T*l]),l>=2&&m.setY(P,M[T*l+1]),l>=3&&m.setZ(P,M[T*l+2]),l>=4&&m.setW(P,M[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=$p[u.magFilter]||zt,h.minFilter=$p[u.minFilter]||ii,h.wrapS=Qp[u.wrapS]||Un,h.wrapT=Qp[u.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tn&&h.minFilter!==zt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(d){return new Promise(function(u,p){let f=u;t.isImageBitmapLoader===!0&&(f=function(g){let m=new rn(g);m.needsUpdate=!0,u(m)}),t.load(ar.resolveURL(d,s.path),f,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Oi(d,a),d.userData.mimeType=a.mimeType||c1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new xa,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _a,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let d=i[ot.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Yt),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Et)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Ni);let h=s.alphaMode||eu.OPAQUE;if(h===eu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===eu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ht&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new fe(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==Ht&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ht){let d=s.emissiveFactor;o.emissive=new Se().setRGB(d[0],d[1],d[2],Yt)}return s.emissiveTexture!==void 0&&a!==Ht&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Et)),Promise.all(c).then(function(){let d=new a(o);return s.name&&(d.name=s.name),Oi(d,s),t.associations.set(d,{materials:e}),s.extensions&&Ur(i,d,s),d})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ef(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=l1(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=ef(new dt,c,t),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?s1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,f=h.length;p<f;p++){let g=h[p],m=a[p],v,y=c[p];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)v=s.isSkinnedMesh===!0?new nr(g,y):new Ze(g,y),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?v.geometry=$h(v.geometry,hl):m.mode===Wn.TRIANGLE_FAN&&(v.geometry=$h(v.geometry,Ra));else if(m.mode===Wn.LINES)v=new jo(g,y);else if(m.mode===Wn.LINE_STRIP)v=new Rs(g,y);else if(m.mode===Wn.LINE_LOOP)v=new qo(g,y);else if(m.mode===Wn.POINTS)v=new Yo(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(v.geometry.morphAttributes).length>0&&o1(v,s),v.name=t.createUniqueName(s.name||"mesh_"+e),Oi(v,s),m.extensions&&Ur(i,v,m),t.assignFinalMaterial(v),d.push(v)}for(let p=0,f=d.length;p<f;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Ur(i,d[0],s),d[0];let u=new jt;s.extensions&&Ur(i,u,s),t.associations.set(u,{meshes:e});for(let p=0,f=d.length;p<f;p++)u.add(d[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Qe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ws(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new He;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new As(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let p=i.channels[d],f=i.samplers[p.sampler],g=p.target,m=g.node,v=i.parameters!==void 0?i.parameters[f.input]:f.input,y=i.parameters!==void 0?i.parameters[f.output]:f.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",y)),c.push(f),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],p=d[1],f=d[2],g=d[3],m=d[4],v=[];for(let y=0,_=u.length;y<_;y++){let x=u[y],E=p[y],M=f[y],T=g[y],A=m[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let P=n._createAnimationTracks(x,E,M,T,A);if(P)for(let U=0;U<P.length;U++)v.push(P[U])}return new tl(s,void 0,v)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,h1)});for(let p=0,f=d.length;p<f;p++)h.add(d[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Rr:c.length>1?h=new jt:c.length===1?h=c[0]:h=new Lt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=a),Oi(h,s),s.extensions&&Ur(n,h,s),s.matrix!==void 0){let d=new He;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new jt;n.name&&(s.name=i.createUniqueName(n.name)),Oi(s,n),n.extensions&&Ur(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);let c=h=>{let d=new Map;for(let[u,p]of i.associations)(u instanceof mn||u instanceof rn)&&d.set(u,p);return h.traverse(u=>{let p=i.associations.get(u);p!=null&&d.set(u,p)}),d};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];lr[s.path]===lr.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(lr[s.path]){case lr.weights:c=Ci;break;case lr.rotation:c=Pi;break;case lr.position:case lr.scale:c=Ii;break;default:n.itemSize===1?c=Ci:c=Ii;break}let h=i.interpolation!==void 0?r1[i.interpolation]:_s,d=this._getArrayFromAccessor(n);for(let u=0,p=l.length;u<p;u++){let f=new c(l[u]+"."+lr[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tu(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Pi?Eu:yl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function u1(r,e,t){let n=e.attributes,i=new cn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),o.normalized){let h=Tu(Ds[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new S,l=new S;for(let c=0,h=s.length;c<h;c++){let d=s[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],p=u.min,f=u.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),u.normalized){let g=Tu(Ds[u.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new An;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function ef(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=wu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return ct.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Oi(r,e),u1(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?a1(r,e.targets,t):r})}var Pe=Qe.smoothstep,d1=13e3,p1=95e3;function Ru(r,e=null,t=!1,n=null,i=!1){return r.onBeforeCompile=s=>{n&&(s.uniforms.petContact=n.contact,s.uniforms.petStroke=n.stroke),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",i?`#include <map_fragment>
      float coatY = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
      float coatL = pow(clamp(coatY, 0.0, 1.0), 1.35);
      // Lifted deep charcoal (#1c1917 - #26211e range in sRGB) to preserve shadow detail without chocolate cast
      diffuseColor.rgb = vec3(.0135, .0128, .0124) + coatL * vec3(.0240, .0225, .0215);`:`#include <map_fragment>
      float coatY = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
      diffuseColor.rgb = mix(vec3(coatY), diffuseColor.rgb, .88);
      diffuseColor.rgb += .006 * (1. - smoothstep(.007, .040, coatY));`),t&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 coatPosition;
        varying vec3 coatNormal;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        coatPosition = position;
        coatNormal = normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 coatPosition;
        varying vec3 coatNormal;
        ${n?"uniform vec4 petContact; uniform vec3 petStroke;":""}
        float coatHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float coatFibers(vec2 uv) {
          vec2 cell = floor(uv);
          vec2 f = fract(uv);
          f = f*f*(3.0-2.0*f);
          return mix(mix(coatHash(cell), coatHash(cell+vec2(1.0,0.0)), f.x),
            mix(coatHash(cell+vec2(0.0,1.0)), coatHash(cell+1.0), f.x), f.y);
        }`),s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
        #include <roughnessmap_fragment>`),i&&(s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float dEyeR2 = min(distance(coatPosition, vec3(-.1072, .3758, .1636)), distance(coatPosition, vec3(-.0528, .3758, .1636)));
          float wetEye = (1.0 - smoothstep(.0050, .0085, dEyeR2)) * (1.0 - smoothstep(.10, .24, coatY));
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
          #include <dithering_fragment>`))),e&&(s.uniforms.coatMotion=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 strandBend;
        uniform vec2 coatMotion;
        ${n?"attribute float strandFreedom; uniform vec4 petContact; uniform vec3 petStroke;":""}`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float sway = sin(coatMotion.x * 8.0 + position.y * 21.0 + position.z * 9.0);
        transformed += strandBend * (sway * coatMotion.y);
        ${n?`float touchFalloff = petContact.w*(1.0-smoothstep(.018,.071,distance(position,petContact.xyz)));
        vec3 strokeAlongCoat = petStroke-normal*dot(normal,petStroke);
        transformed += (strokeAlongCoat*.010-normal*.0028) * strandFreedom * touchFalloff;`:""}`),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",`normal *= faceDirection;
#include <normal_fragment_maps>`),i&&(s.fragmentShader=s.fragmentShader.replace("#include <dithering_fragment>",`
          {
            float rimS = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 2.8);
            gl_FragColor.rgb += vec3(.105, .112, .125) * rimS;
          }
          #include <dithering_fragment>`)))},r.customProgramCacheKey=()=>{let s=e?"retriever-groomed-strands":t?"retriever-fiber-pattern":"puppy-coat-color";return(i?"black-":"")+(n?s+"-pet":s)},r}var f1=115e3,m1=[[-.1097,.323,.1752],[-.0623,.323,.1752]];function nf(r){return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 shibaPos;
        varying vec3 shibaNorm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        shibaPos = position;
        shibaNorm = normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 shibaPos;
        varying vec3 shibaNorm;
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
        float eyeZone = (1.0 - smoothstep(.0075, .0115, min(dEyeL, dEyeR))) * (1.0 - smoothstep(.10, .24, coatY));
        vec3 nRel = (shibaPos - vec3(-.086, .300, .201)) / vec3(.018, .011, .016);
        float noseZone = (1.0 - smoothstep(.78, 1.08, length(nRel))) * (1.0 - smoothstep(.08, .20, coatY));
        float mouthZone = smoothstep(.170, .182, shibaPos.z) * smoothstep(.266, .274, shibaPos.y) *
          (1.0 - smoothstep(.290, .296, shibaPos.y)) * (1.0 - smoothstep(.026, .036, abs(shibaPos.x + .086)));
        float wetMask = clamp(max(max(eyeZone, noseZone), mouthZone), 0.0, 1.0);
        // Subtle warm amber-brown iris depth on dark eyes
        float irisRing = eyeZone * smoothstep(.012, .055, coatY) * (1.0 - smoothstep(.09, .18, coatY));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.14, .065, .022), irisRing * .55);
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
        diffuseColor.rgb *= 1.0 - .14 * chinAO;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float pebble = shibaNoise(shibaPos.xy * 520.0 + shibaPos.z * 360.0) * .68 +
          shibaNoise(shibaPos.xy * 920.0 - shibaPos.z * 640.0) * .32;
        float pebbleAA = 1.0 - smoothstep(.35, 1.4, fwidth(shibaPos.x * 520.0));
        float furRough = clamp(.88 + .06 * fine * aa, .80, .96);
        roughnessFactor = mix(furRough, .42, mouthZone);
        roughnessFactor = mix(roughnessFactor, .34 + .08 * pebble, noseZone);
        roughnessFactor = mix(roughnessFactor, .04, eyeZone);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
        material.clearcoat = max(max(eyeZone, noseZone * .38), mouthZone * .10);
        material.clearcoatRoughness = max(mix(.32, .035, eyeZone), .0525);`)},r.customProgramCacheKey=()=>"shiba-pbr-multizone",r}function rf(r,e,t,n=!1,i=null,s=!1,a=!1){let o=r.geometry,{position:l,normal:c,uv:h,skinIndex:d,skinWeight:u}=o.attributes,p=new Se,f=new Se,g=new Se,m=o.index.array.subarray(0,t),v=new Float32Array(m.length/3),y=new S,_=new S,x=new S,E=0;for(let se=0;se<m.length;se+=3)y.fromBufferAttribute(l,m[se]),_.fromBufferAttribute(l,m[se+1]).sub(y),x.fromBufferAttribute(l,m[se+2]).sub(y),E+=_.cross(x).length()*.5,v[se/3]=E;let M=50325;function T(){return M=Math.imul(M,1664525)+1013904223>>>0,M/4294967296}function A(){let se=T()*E,_e=0,de=v.length-1;for(;_e<de;){let ye=_e+de>>>1;v[ye]<se?_e=ye+1:de=ye}return _e*3}let P=[],U=[],F=[],z=[],B=[],O=[],H=[],W=[],$=[],te=new Float32Array(3),ce=new Float32Array(r.skeleton.bones.length),Q=[...ce.keys()],Z=new S,L=new S,ae=new S,pe=new S,oe=new S,C=new S,R=new S,k=new S,N=new S,D=0,G=0,b=0;function I(se,_e,de=0,ye=null){P.push(se.x,se.y,se.z),U.push(L.x,L.y,L.z),F.push(D,G),ye?z.push(ye.r*_e,ye.g*_e,ye.b*_e):z.push(_e,_e*.966,_e*.94),n&&B.push(N.x*de,N.y*de,N.z*de),i&&O.push(de);for(let me=0;me<4;me++){let be=Q[me];H.push(be),W.push(ce[be]/b)}}let X=s?f1:n?p1:d1;for(let se=0;se<X;se++){let _e=A(),de=Math.sqrt(T());te[0]=1-de,te[1]=de*T(),te[2]=1-te[0]-te[1],Z.set(0,0,0),L.set(0,0,0),ce.fill(0),D=0,G=0;for(let V=0;V<3;V++){let Ue=m[_e+V],Ne=te[V];Z.addScaledVector(ae.fromBufferAttribute(l,Ue),Ne),L.addScaledVector(ae.fromBufferAttribute(c,Ue),Ne),h&&(D+=h.getX(Ue)*Ne,G+=h.getY(Ue)*Ne);for(let Ae=0;Ae<4;Ae++){let At=d.getComponent(Ue,Ae);ce[At]+=u.getComponent(Ue,Ae)*Ne}}let ye=Z.x,me=Z.y,be=Z.z;if(me<.009)continue;if(s){if(be>.166&&me>.264&&me<.296&&Math.abs(ye+.086)<.036||((ye+.086)/.019)**2+((me-.301)/.013)**2+((be-.203)/.018)**2<1||m1.some(([xe,Le,Oe])=>(ye-xe)**2+(me-Le)**2+(be-Oe)**2<18e-5)||(L.normalize(),L.lengthSq()<.5))continue;Q.sort((xe,Le)=>ce[Le]-ce[xe]),b=ce[Q[0]]+ce[Q[1]]+ce[Q[2]]+ce[Q[3]];let V=ye+.086,Ue=Math.abs(V),Ne=Pe(me,.012,.024)*(1-Pe(me,.042,.062))*Pe(be,.055,.085),Ae=(1-Pe(me,.055,.115))*Pe(be,.035,.085)*(1-.75*Ne),At=Pe(be,.155,.19)*Pe(me,.275,.31)*(1-Pe(Ue,.022,.042)),St=Pe(me,.32,.348)*Pe(be,.13,.172),ft=Pe(me,.338,.36),We=Math.max(Ae,At,St*.75,ft*.85);if(We>.65&&T()<We*.42)continue;let Zt=Pe(me,.265,.315)*(1-Pe(me,.325,.352))*Pe(be,.105,.155)*(1-Pe(be,.165,.185))*Pe(Ue,.028,.052),yt=Pe(me,.105,.175)*(1-Pe(me,.255,.295))*Pe(be,.025,.095),Bt=1-Pe(be,-.11,-.065),_n=(1-Pe(be,.035,.095))*Pe(me,.115,.185)*(1-Bt),Rt=(1-Pe(be,-.075,-.015))*(1-Pe(me,.105,.165))*(1-Bt),xn=ye*270+Math.sin(me*155+be*95)*2.1,Cn=be*235-me*190+ye*80,en=.5+.5*Math.sin(xn)*Math.sin(Cn),J=Math.cos(xn)*.35,ve=T()*(.58+.58*en),we=(.0058+.0072*ve**1.25)*(1-.64*We),ze=.0055*Zt+.0072*yt+.0085*Bt+.006*Rt+.0045*Ne,Re=we+ze*(.55+.65*ve),w=(2e-4+T()*18e-5)*(1-.32*We+.3*Bt),q=Pe(me,.265,.315)*Pe(be,.1,.165),K=_n*Math.sign(V||1)*(1.35+.9*Pe(Ue,.005,.045));pe.set(V*(1.5+1.8*Zt)+K+J*(.35+.65*_n)+(T()-.5)*.34,-1-.55*Ne+.55*q+.95*Bt*(L.y>0?.7:-.3),-.55-.85*q-.55*_n+.55*yt+.45*Ne-.65*Bt+(T()-.5)*.28),pe.addScaledVector(L,-pe.dot(L)),pe.lengthSq()<1e-5&&pe.set(0,-1,0),pe.normalize(),oe.crossVectors(L,pe).normalize();let ie=.26+.24*Zt+.22*yt+.42*Bt+.18*Rt-.12*We;Z.addScaledVector(L,-35e-5),C.copy(Z).addScaledVector(L,Re*ie).addScaledVector(pe,Re*.46),R.copy(Z).addScaledVector(L,Re*(ie*1.25)).addScaledVector(pe,Re*.96);let Y=Pe(L.y,.35,.85)*(1-Pe(be,.08,.15))*Pe(me,.12,.24)*(T()<.26?.22:0),he=.92+.18*en+(T()-.5)*.08;p.setRGB(.7*he,.66*he,.62*he),g.setRGB((1.06-Y)*he,(1.04-Y*1.15)*he,(1.01-Y*1.25)*he),f.copy(p).lerp(g,.58);let ge=P.length/3;I(k.copy(Z).addScaledVector(oe,-w),1,0,p),I(k.copy(Z).addScaledVector(oe,w),1,0,p),I(k.copy(C).addScaledVector(oe,-w*.62),1,0,f),I(k.copy(C).addScaledVector(oe,w*.62),1,0,f),I(R,1,0,g),$.push(ge,ge+1,ge+2,ge+2,ge+1,ge+3,ge+2,ge+3,ge+4);continue}if(n){let V=ye+.08,Ue=Math.abs(V);if(be>.166&&me>.295&&me<.342&&Ue<.036||(V/.022)**2+((me-.334)/.018)**2+((be-.206)/.022)**2<1||(ye+.1072)**2+(me-.3758)**2+(be-.1636)**2<33e-5||(ye+.0528)**2+(me-.3758)**2+(be-.1636)**2<33e-5||(L.normalize(),L.lengthSq()<.5))continue;Q.sort((Le,Oe)=>ce[Oe]-ce[Le]),b=ce[Q[0]]+ce[Q[1]]+ce[Q[2]]+ce[Q[3]];let Ne=(1-Pe(me,.055,.13))*Pe(be,.035,.105),Ae=Pe(me,.045,.09)*(1-Pe(me,.145,.195))*Pe(be,.005,.055)*(1-Pe(be,.062,.092))*Pe(Ue,.022,.055),At=Pe(be,.15,.192)*Pe(me,.305,.36)*(1-Pe(Ue,.025,.05)),St=Pe(me,.348,.395)*Pe(be,.105,.168),ft=Math.max(Ne*(1-.75*Ae),At,St*.78);if(ft>.62&&T()<ft*.48)continue;let We=Pe(me,.115,.185)*(1-Pe(me,.255,.31))*Pe(be,.055,.125),Zt=Pe(me,.275,.318)*(1-Pe(me,.358,.392))*(1-Pe(be,.135,.172))*Pe(Ue,.026,.056),yt=Pe(ye,-.015,.065)*(1-Pe(be,-.13,-.068))*(1-Pe(me,.045,.09)),Bt=(1-Pe(be,.025,.095))*Pe(me,.12,.21)*(1-yt),_n=(1-Pe(be,-.095,-.015))*(1-Pe(me,.11,.185))*(1-yt),Rt=ye*210+Math.sin(me*120+be*85)*2.4,xn=be*185-me*150+ye*65,Cn=.5+.5*Math.sin(Rt)*Math.sin(xn),en=Math.cos(Rt)*.42,J=T()*(.56+.6*Cn),ve=(1-Pe(be,-.075,.025))*(1-Pe(me,.085,.175))*Pe(Ue,.052,.082)*(1-yt),we=(.0065+.0085*J**1.2)*(1-.68*ft)*(1-.42*ve),ze=.0095*We+.0085*Zt+.0135*yt+.0025*_n*(1-ve)+.0065*Ae+.004*Bt,Re=we+ze*(.55+.65*J),w=(21e-5+T()*2e-4)*(1-.36*ft+.28*yt+.15*We),q=St*(1-Zt),K=Bt*Math.sign(V||1)*(1.15+.8*Pe(Ue,.006,.05));pe.set(V*(.95+1.5*q)+K+en*(.38+.55*Bt+.45*Zt)+1.35*yt+(T()-.5)*.28,-1.05+.72*yt+.42*q-.35*Zt-.25*We,-.52-.68*q+.72*We-.58*yt-.42*Ae+(T()-.5)*.24),pe.addScaledVector(L,-pe.dot(L)),pe.lengthSq()<1e-5&&pe.set(0,-1,0),pe.normalize(),oe.crossVectors(L,pe).normalize();let ie=Pe(L.y,.25,.75)*(1-yt),Y=Math.max(.02,(.2+.16*We+.13*Zt+.24*yt-.1*_n-.12*ft-.13*ie)*(1-.82*ve)),he=Math.sin(me*95+ye*70+be*55)*Re*(.12+.14*Zt+.12*We+.16*yt);Z.addScaledVector(L,-3e-4-45e-5*ve),C.copy(Z).addScaledVector(L,Re*Y).addScaledVector(pe,Re*.47).addScaledVector(oe,he),R.copy(Z).addScaledVector(L,Re*(Y*1.18)).addScaledVector(pe,Re*.96).addScaledVector(oe,-he*.45),N.copy(L).multiplyScalar(.82).addScaledVector(oe,.26).multiplyScalar(Re*(.035+.18*We+.15*Zt+.26*yt+.1*Ae));let ge=.96+.09*Cn+(T()-.5)*.04;a?(p.setRGB(.76*ge,.77*ge,.8*ge),g.setRGB(1.02*ge,1.03*ge,1.06*ge)):(p.setRGB(.88*ge,.85*ge,.8*ge),g.setRGB(1.04*ge,1.02*ge,.99*ge)),f.copy(p).lerp(g,.58);let xe=P.length/3;I(k.copy(Z).addScaledVector(oe,-w),1,0,p),I(k.copy(Z).addScaledVector(oe,w),1,0,p),I(k.copy(C).addScaledVector(oe,-w*.6),1,.38,f),I(k.copy(C).addScaledVector(oe,w*.6),1,.38,f),I(R,1,1,g),$.push(xe,xe+1,xe+2,xe+2,xe+1,xe+3,xe+2,xe+3,xe+4);continue}let qe=1-Pe(Math.abs(ye+.091),.038,.08),Ie=Pe(be,.156,.206)*qe,et=Pe(be,.142,.195)*Pe(me,.295,.325),$e=Math.max(Ie,et);if($e>.4&&T()<$e*.92||(L.normalize(),L.lengthSq()<.5))continue;Q.sort((V,Ue)=>ce[Ue]-ce[V]),b=ce[Q[0]]+ce[Q[1]]+ce[Q[2]]+ce[Q[3]];let ht=1-Pe(me,.065,.17),re=Pe(me,.3,.37),Ee=(.0027+.0091*T()**1.5)*(1-.68*Math.max(ht*.75,$e,re*.56)),Ke=(145e-6+T()*205e-6)*(1-ht*.36),Ye=.76+T()*.3;pe.set((ye+.069)*1.9+(T()-.5)*.4,-1,-.5+T()*.33),pe.addScaledVector(L,-pe.dot(L)).normalize(),oe.crossVectors(L,pe).normalize(),Z.addScaledVector(L,-38e-5),C.copy(Z).addScaledVector(L,Ee*.47).addScaledVector(pe,Ee*.38),R.copy(Z).addScaledVector(L,Ee*.58).addScaledVector(pe,Ee*.82);let ke=P.length/3;I(k.copy(Z).addScaledVector(oe,-Ke),Ye*.68),I(k.copy(Z).addScaledVector(oe,Ke),Ye*.68);let pt=Ke*.68;I(k.copy(C).addScaledVector(oe,-pt),Ye,.34),I(k.copy(C).addScaledVector(oe,pt),Ye,.34),I(R,Ye*.87,1),$.push(ke,ke+1,ke+2,ke+2,ke+1,ke+3,ke+2,ke+3,ke+4)}let le=new dt;le.setAttribute("position",new Ce(P,3)),le.setAttribute("normal",new Ce(U,3)),le.setAttribute("uv",new Ce(F,2)),le.setAttribute("color",new Ce(z,3)),le.setAttribute("skinIndex",new tr(H,4)),le.setAttribute("skinWeight",new Ce(W,4)),n&&le.setAttribute("strandBend",new Ce(B,3)),i&&le.setAttribute("strandFreedom",new Ce(O,1)),le.setIndex($);let j=n?{value:new fe}:null,ue=s?new wt({map:e,vertexColors:!0,side:Ni,roughness:.8,specularIntensity:.26,sheen:.55,sheenColor:new Se("#f7d8b5"),sheenRoughness:.55,envMapIntensity:.46}):Ru(new wt({map:e,vertexColors:!0,side:Ni,roughness:a?.78:n?.82:1,envMapIntensity:a?.52:n?.58:.4,specularIntensity:a?.16:n?.2:.11,sheen:a?.56:n?.55:0,sheenColor:new Se(a?"#5a606a":"#ffebd0"),sheenRoughness:a?.66:.62}),j,!1,i,a);s&&(ue.onBeforeCompile=se=>{se.fragmentShader=se.fragmentShader.replace("#include <normal_fragment_maps>",`normal *= faceDirection;
#include <normal_fragment_maps>`)},ue.customProgramCacheKey=()=>"shiba-guard-hair");let ee=new nr(le,ue);return ee.name="Coat strands",ee.frustumCulled=!1,ee.bind(r.skeleton,r.bindMatrix),r.add(ee),j}var{smoothstep:Ay,lerp:Ry}=Qe;var Cy=new Se("#bf5f22"),Py=new Se("#d98a3c"),Iy=new Se("#f4dfbc"),Ly=new Se("#8c4a26");function Os(r,e,t,n,i,s,a=0){let o=Math.cos(a),l=Math.sin(a),c=Math.min(n,i,s);return(h,d,u)=>{let p=d-e,f=u-t,g=(h-r)/n,m=(o*p+l*f)/i,v=(o*f-l*p)/s;return(Math.sqrt(g*g+m*m+v*v)-1)*c}}function Pa(r,e,t){let n=Math.max(t-Math.abs(r-e),0)/t;return Math.min(r,e)-n*n*t*.25}var g1=Os(0,30.32,10.44,7,5.3,5.95,-.18),v1=Os(3.7,27.9,12.3,4.7,3.9,4.7,.1),y1=Os(0,26.34,15.62,3.32,1.58,4.34,-.12),_1=Os(.84,27.58,17.62,2.4,1.97,3.46,-.19),x1=Os(0,29.35,15.92,2.06,2.58,3.79,-.32),M1=Os(4.9,26.6,10,2.8,2.5,4.3,.64);function b1(r,e,t){let n=Math.abs(r),i=Pa(g1(r,e,t),v1(n,e,t),1.35),s=Pa(i,M1(n,e,t),.92),a=Pa(_1(n,e,t),x1(r,e,t),1.18);return Pa(Pa(s,a,.87),y1(r,e,t),.86)}var sf=.44,Ny=Math.cos(sf),Uy=Math.sin(sf),S1=3.2,E1=30.92,w1=13.5;for(let r=13.5;r<18;r+=.024)b1(S1,E1,r)<0&&(w1=r);var Dr=Qe.smoothstep;function Cu(r,e){return .278+.004*Dr(e,.187,.211)+.001*(1-Dr(e,.15,.181))+.001*Dr(Math.abs(r+.083),.022,.054)-.005*(1-Dr(r,-.103,-.087))*(1-Dr(e,.195,.213))}function Pu(r,e){return Dr(e,.143,.178)*(1-Dr(Math.abs(r+.081),.04,.069))}function af(r,e=Cu,t=Pu){let{position:n,normal:i,uv:s}=r.attributes,a=Array.from(n.array),o=Array.from(i.array),l=[],c=new Float32Array(n.count),h=new Array(n.count).fill(0);for(let y=0;y<n.count;y++)l.push(s.getX(y),s.getY(y)),c[y]=n.getY(y)-e(n.getX(y),n.getZ(y));let d=new Map;function u(y,_){let x=Math.min(y,_)*n.count+Math.max(y,_),E=d.get(x);if(!E){let M=c[y]/(c[y]-c[_]),T=new S().fromBufferAttribute(n,y).lerp(new S().fromBufferAttribute(n,_),M),A=new S().fromBufferAttribute(i,y).lerp(new S().fromBufferAttribute(i,_),M).normalize();E={point:T,surfaceNormal:A,u:Qe.lerp(s.getX(y),s.getX(_),M),v:Qe.lerp(s.getY(y),s.getY(_),M),active:t(T.x,T.z)>.002},d.set(x,E)}return E}function p(y,_){let x=_+1;if(y.vertices??=[],y.vertices[x]!==void 0)return y.vertices[x];let E=y.point.clone();_===0&&E.addScaledVector(y.surfaceNormal,-.008);let M=a.length/3;return a.push(E.x,E.y,E.z),o.push(y.surfaceNormal.x,y.surfaceNormal.y,y.surfaceNormal.z),l.push(y.u,y.v),h.push(_===0?2:_),y.vertices[x]=M,M}let f=[],g=[],m=r.index.array;function v(y,_,x){let E=[];for(let M=0;M<3;M++){let T=y[M];c[T]>=0==(_===1)&&E.push(T),x[M]&&E.push(p(x[M],_))}for(let M=2;M<E.length;M++)f.push(E[0],E[M-1],E[M])}for(let y=0;y<m.length;y+=3){let _=m[y],x=m[y+1],E=m[y+2],M=c[_]>=0;if(M===c[x]>=0&&M===c[E]>=0){f.push(_,x,E);continue}let T=[_,x,E],A=T.map(($,te)=>{let ce=T[(te+1)%3];return c[$]>=0==c[ce]>=0?null:u($,ce)});if(!A.some($=>$?.active)){f.push(_,x,E);continue}v(T,1,A),v(T,-1,A);let[P,U]=A.filter(Boolean),F=p(P,1),z=p(U,1),B=p(P,0),O=p(U,0),H=p(P,-1),W=p(U,-1);g.push(F,z,O,F,O,B,B,O,W,B,W,H)}return r.setAttribute("position",new Ce(a,3)),r.setAttribute("normal",new Ce(o,3)),r.setAttribute("uv",new Ce(l,2)),r.setIndex(f.concat(g)),r.clearGroups(),r.addGroup(0,f.length,0),r.addGroup(f.length,g.length,1),{lipSides:h,exteriorCount:f.length}}var Ia=1.65,ci={contact:1.24,grip:1.45,lift:1.58,tuck:1.74,hide:1.95,duration:4200,chews:[{open:2,peak:2.12,close:2.18,end:2.31,weight:1},{open:2.4,peak:2.49,close:2.55,end:2.72,weight:.75},{open:2.85,peak:2.98,close:3.07,end:3.23,weight:.56}]},Tt=Qe.smoothstep;function Iu(r,e,t,{liftY:n=.012,forwardZ:i=.034,pawStepZ:s=.044,pawStepX:a=0}={}){let o=r.position.clone(),l=e.position.clone(),c=t.position.clone(),h=o.clone().add(l).add(c),d=new S,u=l.length(),p=c.length(),f=(u+p)*.992,g=l.clone().normalize(),m=c.clone().normalize(),v=h.clone().sub(o).normalize(),y=l.clone().addScaledVector(v,-l.dot(v)).normalize(),_=new S,x=new S,E=new S,M=new S,T=new Ot;return A=>{r.position.copy(o),r.position.x+=A*a*.35,r.position.y+=A*n,r.position.z+=A*i,d.copy(h),d.x+=A*a,d.z+=A*s;let P=_.subVectors(d,r.position).length(),U=Math.min(P,f);_.normalize(),x.copy(y).addScaledVector(_,-y.dot(_)).normalize();let F=(u**2-p**2+U**2)/(2*U),z=Math.sqrt(Math.max(0,u**2-F**2));E.copy(_).multiplyScalar(F).addScaledVector(x,z),r.quaternion.setFromUnitVectors(g,M.copy(E).normalize()),T.copy(r.quaternion).invert(),M.subVectors(d,r.position).sub(E).normalize().applyQuaternion(T),e.quaternion.setFromUnitVectors(m,M),t.quaternion.multiplyQuaternions(r.quaternion,e.quaternion).invert()}}function of(r,e){let t=r.attributes.position,n=-.08,i=.356;for(let s=0;s<t.count;s++){let a=t.getX(s),o=t.getY(s),l=t.getZ(s),c=Tt(o,.255,.308);if(c>0){let E=a-(n-.0013),M=o-i,T=.024*c,A=Math.cos(T),P=Math.sin(T),U=E*A-M*P,F=E*P+M*A,z=Tt(o,.348,.385)*Tt(l,.12,.165)*c;U*=U<0?1-.018*z:1+.018*z;let B=Tt(o,.298,.325)*(1-Tt(o,.342,.362))*Tt(l,.14,.185)*c;U*=U<0?1+.036*B:1-.036*B;let O=Tt(l,.162,.198)*Tt(o,.312,.338)*(1-Tt(o,.362,.382))*(1-Tt(Math.abs(U),.024,.048))*c;U+=.0024*O,F+=U*.045*O,a=n+U,o=i+F}let h=(1-Tt(o,.013,.041))*Tt(l,.089,.134),d=a>-.086?-.046:-.126,u=Math.abs(a-d),p=h*(1-Tt(u,.015,.029)),f=Tt(o,.032,.049)*(1-Tt(o,.064,.085))*Tt(l,.069,.102)*(1-Tt(u,.016,.034)),g=Math.abs(o-e(a,l)),v=9e-4*(Tt(l,.155,.182)*(1-Tt(l,.194,.209))*Tt(Math.abs(a+.08),.018,.03))*(1-Tt(g,7e-4,.004)),y=a<-.08?1:-1,_=Math.max(1-Tt(Math.abs(a-d-.008),.001,.0035),1-Tt(Math.abs(a-d+.007),.001,.0035)),x=Tt(a,.017,.078)*(1-Tt(l,-.128,-.081))*(1-Tt(o,.035,.069));t.setXYZ(s,a-.11*(a-d)*f+y*v,o-.0038*p*Tt(o,.003,.013)-.33*x*Math.max(0,o-.013),l-.0036*p*_+.23*x*(-.15-l))}t.needsUpdate=!0,r.computeVertexNormals()}var ne=Qe.smoothstep,Fs=Qe.lerp,Xn=1.16,cf=1.45,Bs=[["body",null,[0,0,0]],["chest","body",[-.095,.144,.017]],["neck","chest",[-.1,.227,.074]],["head","neck",[-.1,.301,.125]],["jaw","head",[-.086,.29,.155]],["earOutside","head",[-.16,.351,.109]],["earInside","head",[-.036,.354,.112]],["shoulder","body",[-.153,.178,.045]],["elbow","shoulder",[-.164,.109,.012]],["wrist","elbow",[-.171,.039,.004]],["tailBase","body",[.046,.042,-.166]],["tailTip","tailBase",[.113,.024,-.188]]],hf=[["nearShoulder","body",[-.042,.187,.089]],["nearElbow","nearShoulder",[-.044,.109,.077]],["nearWrist","nearElbow",[-.048,.034,.104]]],T1=[["pelvis","body",[-.084,.168,.045]],["hindLeg","pelvis",[-.084,.045,-.035]]],A1={pelvis:[-.08,.175,.048],hindLeg:[-.08,.048,-.035],neck:[-.08,.25,.077],head:[-.08,.327,.122],jaw:[-.08,.326,.15],earOutside:[-.122,.382,.107],earInside:[-.036,.382,.107],shoulder:[-.128,.18,.089],elbow:[-.126,.108,.076],wrist:[-.126,.035,.105],tailBase:[-.012,.037,-.124],tailTip:[.025,.016,-.153]},R1={pelvis:[-.086,.165,.045],hindLeg:[-.086,.045,-.035],chest:[-.086,.162,.032],neck:[-.086,.236,.074],head:[-.086,.295,.118],jaw:[-.086,.286,.162],earOutside:[-.125,.348,.135],earInside:[-.047,.348,.135],shoulder:[-.112,.172,.076],elbow:[-.109,.104,.064],wrist:[-.105,.026,.098],nearShoulder:[-.06,.172,.076],nearElbow:[-.063,.104,.064],nearWrist:[-.067,.026,.098],tailBase:[-.086,.048,-.088],tailTip:[-.095,.095,-.135]};function C1(r,e){return .282+.002*ne(e,.185,.205)}function P1(r,e){return ne(e,.162,.182)*(1-ne(Math.abs(r+.086),.02,.036))}function I1(r,e,t,n){let i=r+.086,s=Fs(.045,.048,ne(e,.045,.115)),a=ne(t,s,s+.02)*(1-ne(e,.125,.205)),o=(1-ne(t,-.105,-.072))*(1-ne(e,.13,.175)),l=ne(e,.342,.362)*(1-ne(t,.155,.185));return{frontLeg:a*(1-ne(i,-.004,.004)),nearLeg:a*ne(i,-.004,.004),chest:ne(e,.095,.205)*ne(t,-.055,.045),neck:ne(e,.2,.275)*ne(t,.015,.095),head:Math.max(ne(e,.258,.3)*ne(t,.045,.115),ne(t,.145,.175)*ne(e,.25,.275),n*ne(e,.252,.282)),tail:o,tailTip:1-ne(t,-.145,-.1),earOutside:(1-ne(i,-.034,-.018))*l,earInside:ne(i,.018,.034)*l}}function lf(r,e){return .323+.009*ne(e,.184,.21)-.001*ne(-r,.076,.104)}function L1(r,e){return ne(e,.148,.183)*(1-ne(Math.abs(r+.08),.032,.062))}function N1(r,e,t,n){let i=(1-ne(Math.abs(r+.128),.024,.049))*ne(t,.027,.07)*(1-ne(e,.155,.225)),s=(1-ne(Math.abs(r+.047),.018,.035))*ne(t,.028,.07)*(1-ne(e,.15,.23)),a=ne(r,.001,.032)*(1-ne(e,.03,.057))*(1-ne(t,-.135,-.08)),o=ne(e,.108,.256)*ne(t,-.109,.093),l=ne(e,.199,.327)*ne(t,-.015,.11),c=Math.max(ne(e,.301,.346)*ne(t,.003,.078),ne(t,.111,.161)*ne(e,.269,.309),n*ne(e,.27,.312)),h=ne(e,.277,.306)*(1-ne(e,.369,.395))*(1-ne(t,.132,.16));return{frontLeg:i,nearLeg:s,tail:a,chest:o,neck:l,head:c,tailTip:ne(r,.025,.067),earOutside:ne(-r,.112,.136)*h,earInside:(1-ne(-r,.027,.051))*h}}function U1(r,e,t,n){let i=Math.abs(r-Fs(-.173,-.15,ne(e,.014,.176))),s=Fs(-.064,-.028,ne(e,.115,.198)),a=(1-ne(i,.025,.06))*ne(t,s,s+.031)*(1-ne(e,.144,.214)),o=ne(r,.049,.094)*(1-ne(e,.031,.062))*(1-ne(t,-.089,-.018)),l=ne(e,.11,.224)*ne(t,-.079,.093),c=ne(e,.204,.283)*ne(t,.015,.1),h=Math.max(ne(e,.273,.321)*ne(t,.007,.085),ne(t,.127,.166)*ne(e,.231,.267),n*ne(e,.234,.262)),d=ne(e,.252,.285)*(1-ne(e,.345,.373))*(1-ne(t,.155,.185));return{frontLeg:a,tail:o,chest:l,neck:c,head:h,tailTip:ne(r,.104,.155),earOutside:ne(-r,.147,.174)*d,earInside:(1-ne(-r,.017,.05))*d}}function D1(r,e,t,n,i,s,a=!1){let o=r.attributes.position,l=new Uint16Array(o.count*4),c=new Float32Array(o.count*4),h=new Float32Array(s),d=[...h.keys()];for(let u=0;u<o.count;u++){let p=o.getX(u),f=o.getY(u),g=o.getZ(u),m=i(p,g),{frontLeg:v,nearLeg:y=0,tail:_,chest:x,neck:E,head:M,tailTip:T,earOutside:A,earInside:P}=t(p,f,g,m),U=1-ne(f,.028,.067),F=1-ne(f,.09,.138),z=Math.max(0,1-v-y-_),B=e[u],O=m*(B===-1?1:B===1?0:B===2?.5:1-ne(f-n(p,g),a?-.003:-.006,a?.003:.007)),H=!a&&s>Bs.length&&B===0?.13*ne(g,.126,.149)*(1-ne(g,.153,.183))*ne(f,.3,.316)*(1-ne(f,.326,.345))*ne(Math.abs(p+.08),.015,.035):0,W=Math.max(O,H),$=z*M,te=z*(1-M)*(1-E)*(1-x),ce=s>Bs.length+hf.length,Z=Math.abs(p-(a?-.086:-.08)),L=ce?ne(Z,.018,.036)*(1-ne(f,.058,.115))*(a?1:ne(g,-.11,-.075)):0;h[0]=ce?0:te,h[1]=z*(1-M)*(1-E)*x,h[2]=z*(1-M)*E,h[3]=$*(1-W-A-P),h[4]=$*W,h[5]=$*A,h[6]=$*P,h[7]=v*(1-F),h[8]=v*F*(1-U),h[9]=v*F*U,h[10]=_*(1-T),h[11]=_*T,s>Bs.length&&h.fill(0,Bs.length),y&&(h[12]=y*(1-F),h[13]=y*F*(1-U),h[14]=y*F*U),ce&&(h[15]=te*(1-L),h[16]=te*L),d.sort((pe,oe)=>h[oe]-h[pe]);let ae=h[d[0]]+h[d[1]]+h[d[2]]+h[d[3]];for(let pe=0;pe<4;pe++){let oe=u*4+pe;l[oe]=d[pe],c[oe]=h[d[pe]]/ae}}r.setAttribute("skinIndex",new tr(l,4)),r.setAttribute("skinWeight",new Ce(c,4))}function O1(r){let e=r.attributes.position,t=-.086;for(let n=0;n<e.count;n++){let i=e.getX(n),s=e.getY(n),a=e.getZ(n),o=i-t,l=Math.abs(o),c=o<0?-1:1,h=ne(s,.07,.14)*(1-ne(s,.195,.255)),d=ne(a,-.105,-.005),u=.175*h*d;i=t+o*(1-u);let p=ne(s,.19,.235)*(1-ne(s,.248,.282));i+=o*.085*p,a+=.0045*p*ne(a,.035,.115);let g=ne(s,.006,.035)*(1-ne(s,.095,.145))*ne(a,.035,.075)*ne(l,.003,.016)*(1-ne(l,.036,.058));i+=c*.0038*g;let m=(1-ne(a,-.035,.065))*(1-ne(l,.038,.08)),v=ne(s,.195,.24)*(1-ne(s,.258,.295))*m;a+=.011*v;let y=ne(s,.135,.18)*(1-ne(s,.195,.232))*(1-ne(a,-.075,.015));a-=.006*y;let _=ne(s,.105,.155)*(1-ne(s,.185,.232))*ne(a,.082,.135);a-=.014*_;let x=ne(s,.08,.112)*(1-ne(s,.128,.165))*ne(a,.025,.075)*(1-ne(a,.09,.125))*ne(l,.018,.045);a-=.008*x;let E=(1-ne(s,.018,.062))*ne(a,.055,.095)*(1-ne(l,.04,.062));a+=.005*E;let M=ne(s,.038,.078)*(1-ne(s,.105,.145))*ne(a,-.065,-.005)*(1-ne(a,.025,.065))*ne(l,.028,.058);a-=.01*M,s+=.005*M;let T=(1-ne(s,.028,.062))*ne(a,-.085,-.01)*(1-ne(a,.03,.068))*ne(l,.032,.056);a-=.013*T,e.setXYZ(n,i,Math.max(s,.001),a)}r.computeVertexNormals()}async function _l(r=!1,e=!1,t=!1,n=!1,i=!1,s=!1){let a=n?"shiba-scan.glb":r?"golden-retriever.glb":"puppy.glb",l=(await new vl().loadAsync(En(a))).scene.getObjectByProperty("isMesh",!0),c=l.geometry;n?(c.scale(.004304,.004304,.004304),c.translate(-.08569,.00199,-.04472),O1(c)):r&&(c.scale(.214,.214,.214),c.translate(-.058,.20441,.024),of(c,lf));let h=n?C1:r?lf:Cu,d=n?P1:r?L1:Pu,{lipSides:u,exteriorCount:p}=n?{lipSides:new Int8Array(c.attributes.position.count),exteriorCount:c.index.count}:af(c,h,d),f=r?Bs.concat(hf,T1):Bs;D1(c,u,n?I1:r?N1:U1,h,d,f.length,n);let g=n?R1:r?A1:{},m=new Map;for(let[re,Me,Ee]of f){let Ke=g[re]??Ee,Ye=new Rr;Ye.name=re,Ye.position.set(...Ke);let lt=r&&(re==="chest"||re==="tailBase")?"pelvis":Me;m.set(re,{joint:Ye,bindPosition:new S(...Ke),parentName:lt})}for(let{joint:re,parentName:Me}of m.values())if(Me){let Ee=m.get(Me);re.position.sub(Ee.bindPosition),Ee.joint.add(re)}let v=t&&!e&&!n?{contact:{value:new mt},stroke:{value:new S}}:null,y=n?e?new qt({color:"#b7b0a8",roughness:.86,side:l.material.side}):nf(new wt({map:l.material.map??l.material.emissiveMap,color:"#ffffff",roughness:.88,side:l.material.side,specularIntensity:.32,clearcoat:1,clearcoatRoughness:.05,sheen:.5,sheenColor:new Se("#f5d2ab"),sheenRoughness:.65,envMapIntensity:.65})):Ru(new wt({map:e?null:l.material.map??l.material.emissiveMap,color:e?"#b8b6b2":s?"#ffffff":r?"#f6ebd8":"#ffffff",roughness:s?.8:r?.84:.92,side:l.material.side,specularIntensity:s?.16:r?.28:.23,clearcoat:s?1:0,clearcoatRoughness:.05,sheen:r&&!e?s?.44:.54:0,sheenColor:new Se(s?"#525862":"#f7d8a8"),sheenRoughness:s?.72:.56,envMapIntensity:s?.54:r?.56:.48}),null,r&&!e,v,s);y.map&&(y.map.anisotropy=8);let _=n?null:new qt({color:e?"#353535":s?"#221515":r?"#41292a":"#28171a",side:Ni,roughness:.98,envMapIntensity:.23}),x=new nr(c,n?y:[y,_]);x.name="Puppy",x.castShadow=!0,x.receiveShadow=!1,x.frustumCulled=!1,x.add(m.get("body").joint),x.updateMatrixWorld(!0),x.bind(new As([...m.values()].map(re=>re.joint)));let E=e?null:rf(x,y.map,p,n?!1:r,v,n,s),M=re=>m.get(re).joint,T=null;if(r&&!e){let re=m.get("head").bindPosition,Me=n?"#d39a62":s?"#1f2126":"#e4c79a",Ee=s?"#0c0d10":"#4a3524",Ke=new qt({color:Me,roughness:.88,metalness:0,side:Ni}),Ye=new qt({color:Ee,roughness:.75,metalness:0}),lt=[],ke=new S(0,1,0);if(n){let pt=new Pt(.0083,18,12,0,Math.PI*2,0,Math.PI*.52);pt.scale(1.02,.94,.82);let V=new li(.0072,.001,8,16,Math.PI*.82);for(let[Ue,Ne,Ae,At]of[[-.1097,.323,.1764,-.28],[-.0623,.323,.1764,.28]]){let St=new Ze(pt,Ke);St.position.set(Ue-re.x,Ne-re.y,Ae-re.z+6e-4),St.rotation.set(Math.PI*.46,At,0);let ft=new Ze(V,Ye);ft.position.set(0,.0016,.0028),ft.rotation.set(Math.PI*.52,0,Math.PI*.09),St.add(ft),St.visible=!1,St.renderOrder=4,M("head").add(St),lt.push({mesh:St,baseY:St.position.y,isShiba:!0})}}else{let V=new Pt(.0128,20,14,0,Math.PI*2,0,Math.PI*.5),Ue=new li(.0128*.86,.0015,8,20,Math.PI*.88);for(let[Ne,Ae]of[[[-.1072,.3758,.1636],[-.625,-.05,.779]],[[-.0528,.3758,.1636],[.625,-.05,.779]]]){let At=new S(...Ne),St=new S(...Ae).normalize(),ft=new Ze(V,Ke);ft.position.copy(At).addScaledVector(St,-(.0128-.0034)).sub(re),ft.quaternion.setFromUnitVectors(ke,St);let We=new Ze(Ue,Ye);We.position.set(0,.0128*.24,.001),We.rotation.set(Math.PI*.52,0,Math.PI*.06),ft.add(We),ft.visible=!1,ft.renderOrder=4,M("head").add(ft),lt.push({mesh:ft,basePos:ft.position.clone(),isShiba:!1})}}T=pt=>{let V=Qe.clamp(pt,0,1),Ue=V>.04;for(let Ne of lt)Ne.mesh.visible=Ue,Ue&&(Ne.isShiba?(Ne.mesh.scale.set(1.02,.25+.75*V,.84),Ne.mesh.position.y=Ne.baseY+.0024*(1-V)):Ne.mesh.scale.set(1,.45+.55*V,.35+.65*V))}}if(s&&!e){let re=m.get("head").bindPosition,Me=.0068,Ee=new Pt(Me,20,12,0,Math.PI*2,0,Math.PI*.38),Ke=new wt({color:"#ffffff",transparent:!0,opacity:.16,roughness:.04,metalness:0,ior:1.45,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,envMapIntensity:3.8,depthWrite:!1}),Ye=new Pt(95e-5,10,8),lt=new Ht({color:"#ffffff",transparent:!0,opacity:.82,depthWrite:!1}),ke=new S(0,1,0);for(let[pt,V]of[[[-.1072,.3758,.1636],[-.625,-.05,.779]],[[-.0528,.3758,.1636],[.625,-.05,.779]]]){let Ue=new S(...pt),Ne=new S(...V).normalize(),Ae=new Ze(Ee,Ke);Ae.position.copy(Ue).addScaledVector(Ne,-(Me-6e-4)).sub(re),Ae.quaternion.setFromUnitVectors(ke,Ne),Ae.renderOrder=2,M("head").add(Ae);let At=new Ze(Ye,lt);At.position.copy(Ue).addScaledVector(Ne,.001).sub(re),At.position.x-=.0013,At.position.y+=.0015,At.position.z+=6e-4,At.renderOrder=3,M("head").add(At)}}if(n&&!e){let re=m.get("head").bindPosition,Me=new wt({color:"#ffffff",transparent:!0,opacity:.15,roughness:.02,metalness:0,ior:1.44,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,envMapIntensity:2.6,depthWrite:!1}),Ee=new Pt(.0076,20,14);Ee.scale(1,.92,.78);for(let[ke,pt,V,Ue]of[[-.1097,.323,.1764,-.28],[-.0623,.323,.1764,.28]]){let Ne=new Ze(Ee,Me);Ne.position.set(ke-re.x,pt-re.y,V-re.z),Ne.rotation.y=Ue,M("head").add(Ne)}let Ke=new qt({color:"#2a201a",roughness:.45,transparent:!0,opacity:.62}),Ye=new jt;Ye.name="Shiba whiskers";let lt=(ke,pt,V,Ue)=>{let Ne=new Cs(new S(...ke).sub(re),new S(...pt).sub(re),new S(...V).sub(re)),Ae=new Ri(Ne,6,Ue,4,!1);Ye.add(new Ze(Ae,Ke))};for(let ke of[-1,1]){for(let[Ue,Ne,Ae,At,St]of[[.294,.196,.034,-.004,-.008],[.291,.197,.038,-.009,-.011],[.289,.195,.035,-.013,-.013],[.293,.192,.031,-.006,-.016],[.287,.192,.028,-.014,-.015]]){let ft=-.086+ke*.014;lt([ft,Ue,Ne],[ft+ke*Ae*.55,Ue+At*.35,Ne+St*.45],[ft+ke*Ae,Ue+At,Ne+St],22e-5)}let V=-.086+ke*.016;lt([V,.331,.177],[V+ke*.009,.341,.175],[V+ke*.018,.347,.17],2e-4),lt([V+ke*.004,.332,.176],[V+ke*.013,.341,.173],[V+ke*.022,.345,.167],18e-5)}M("head").add(Ye)}let A=M("jaw"),P=M("head");n&&P.scale.setScalar(.93);let U=M("neck"),F=M("chest"),z=P.position.clone(),B=U.position.clone(),O=n?-.086:t?-.08:-.063,H=n?.201:t?.196:.19,W=h(O,H),$=new S(O,W,H).sub(m.get("head").bindPosition),te=new S(O,W,H).sub(m.get("jaw").bindPosition),ce=new Pt(1,20,14);ce.translate(0,0,1);let Q=n?.054:.058;ce.scale(n?.0088:.0102,.0036,Q*.5);let Z=ce.attributes.position;for(let re=0;re<Z.count;re++){let Me=Z.getZ(re),Ee=Qe.clamp(Me/Q,0,1),Ke=Z.getX(re),Ye=-.009*Ee*Ee,lt=-8e-4*(1-Math.min(1,Math.abs(Ke)/.005))*Ee;Z.setY(re,Z.getY(re)+Ye+lt)}ce.computeVertexNormals();let L=new qt({color:"#e68491",roughness:.36,metalness:0}),ae=new Ze(ce,L),pe=new S(0,te.y-.002,te.z-(n?.024:.026));ae.position.copy(pe),ae.visible=!1,A.add(ae);let oe=new jt;oe.position.copy($);let C=new qt({color:"#e8a84a",roughness:.82}),R=new Pt(.0042,10,8);for(let[re,Me,Ee,Ke]of[[.013,.003,-.002,1.05],[-.011,.001,-.004,.88],[.007,-.005,.004,.76]]){let Ye=new Ze(R,C);Ye.position.set(re,Me,Ee),Ye.scale.setScalar(Ke),oe.add(Ye)}oe.visible=!1,P.add(oe);function k(re,Me="#e8a84a"){oe.visible=!!re,re&&C.color.set(Me)}let N=new S,D=new S,G=new S,b=new Ot,I=m.get("pelvis")?.joint??null,X=I?I.position.clone():null,le=m.get("hindLeg")?.joint??null,j=m.get("hindLeg")?.bindPosition.clone()??null,ue=new S,ee=new He,se=r?[Iu(M("shoulder"),M("elbow"),M("wrist"),{liftY:n?.004:.005,forwardZ:.018,pawStepZ:.028,pawStepX:-.022}),Iu(M("nearShoulder"),M("nearElbow"),M("nearWrist"),{liftY:n?.004:.005,forwardZ:.018,pawStepZ:.028,pawStepX:.022})]:[],_e=new S(...r?[-.079,.324,.202]:[-.071,.272,.205]).sub(m.get("jaw").bindPosition);function de(re,Me,Ee,Ke,Ye){return ne(re,Me,Ee)*(1-ne(re,Ke,Ye))}let ye=F.position.clone(),me=new S,be=new S;function qe(re,Me,Ee){re.worldToLocal(ht(D)),re.worldToLocal(be.copy(me));let Ke=D,Ye=be,lt=Math.atan2(Ke.z*Ye.x-Ke.x*Ye.z,Ke.z*Ye.z+Ke.x*Ye.x),ke=Math.atan2(Ke.y*Ye.z-Ke.z*Ye.y,Ke.y*Ye.y+Ke.z*Ye.z);re.rotation.y=Qe.clamp(re.rotation.y+.65*lt,-Ee,Ee),re.rotation.x=Qe.clamp(re.rotation.x+.65*ke,-.055,Me)}function Ie(re,Me){me.copy(ht(D)).lerp(re,Me);for(let Ee=0;Ee<5;Ee++)qe(F,.22,.06),qe(U,.85,.24),qe(P,.6,.26)}function et(re,Me,Ee,Ke,Ye,lt=null,ke=null,pt=!1,V=null){let Ue=Ke?0:1,Ne=V?.sleep??0,Ae=1-Ne,At=Fs(3.7,1.35,Ne),St=Fs(.008,.015,Ne),ft=Math.sin(re*At)*St*Ue,We=Me??-1,{contact:Zt,grip:yt,lift:Bt}=ci,_n=r?Zt:Xn,Rt=1-ne(We,r?3.49:2.69,r?4.06:3.25),xn=1-.77*ne(We,r?Bt:Xn+.04,r?2.04:1.55),Cn=ne(We,.22,r?1.18:1.14)*xn*Rt,en=ne(We,.36,_n)*xn*Rt,J=ne(We,.48,_n)*xn*Rt,ve=de(We,0,.21,.31,.61),we=V?.foodStyle??null,ze=we==="veggie"?1.55:1,Re=de(We,.62,.77,.85,.98)*ze,w=r?Fs(.26*de(We,.99,1.19,1.27,yt),.116,ne(We,1.27,yt))*(1-ne(We,1.76,1.96)):de(We,Xn-.11,Xn-.01,Xn+.025,Xn+.115),q=r?ci.chews.reduce((gr,{open:Wr,peak:Ws,close:Xs,end:nm,weight:im})=>gr+de(We,Wr,Ws,Xs,nm)*im,0):de(We,cf,1.59,1.65,1.84)+de(We,1.93,2.035,2.075,2.23)*.92+de(We,2.32,2.43,2.46,2.6)*.69,K=r?de(We,1.74,2.13,3.22,4.04):de(We,1.23,1.55,2.6,3.22),ie=r?de(We,3.35,3.47,3.54,3.74):de(We,2.63,2.72,2.76,2.9),Y=r?ne(We,.54,1.31)*(1-ne(We,1.69,2.19)):J,he=Ee===null?0:ne(Ee,.12,.88)*(1-ne(Ee,2.47,3.19)),ge=he*Math.sin(Math.max(0,(Ee??0)-.65)*10.8)*Ue,xe=Ee===null?0:ne(Ee,0,.48),Le=Ue&&t&&lt!==null?(1-ne(We,0,.24))*Ae:0,Oe=lt??0,Xe=V?.reactionStyle??null,Fe=Xe==="meat"?1.42:1,st=Xe==="tangy"?1.55:1,gt=Le*de(Oe,0,.18,1.1,Ia),_t=Le*de(Oe,0,.23,.53,1.39)*(Xe==="meat"?1.28:1),Ut=Le*de(Oe,.14,.31,.76,1.34)*st,xt=(Oe-.14)*Math.PI*(Xe==="tangy"?4.4:3.2),at=Ut*Math.sin(xt),tn=Ut*Math.sin(xt-.7),Gt=we==="crisp"?q*.16*Ue:0,nt=Xe==="tangy"?Le*de(Oe,.08,.2,.62,.95):0,Je=Xe==="soft"?Le*de(Oe,.1,.35,.95,1.5)*.14:0,Kt=V?.sneeze??null,zi=Kt===null?0:de(Kt,0,.18,.24,.3),Zn=Kt===null?0:de(Kt,.25,.31,.39,.54),ui=(Kt===null?0:de(Kt,.42,.52,.74,1.02)*Ue)*Math.sin((Kt??0)*Math.PI*11),Hi=V?.burp??null,di=Hi===null?0:de(Hi,0,.14,.24,.58),ti=Hi===null?0:de(Hi,.08,.17,.25,.42),ks=V?.earFlick??null,zr=ks===null?0:de(ks,0,.1,.42,.72),Vs=zr*Math.sin((ks??0)*Math.PI*12)*Ue,Va=V?.yawn??null,tt=Va===null?0:de(Va,0,.48,1.15,2.05),Gs=V?.sleepTap??null,Mn=Gs===null?0:de(Gs,0,.12,.25,.62)*Math.sin((Gs??0)*Math.PI*8),Pn=V?.drink??null,Hr=Pn===null?0:de(Pn,0,.42,2.25,2.85)*Ae,pi=Pn===null?0:de(Pn,.42,.56,2.15,2.35)*Ae,ki=pi*(.5+.5*Math.sin((Pn??0)*16)),It=V?.wipe??null,bn=It===null?0:de(It,0,.18,.78,1.22)*Ae,kr=bn*Math.sin((It??0)*14),In=V?.comb??null,Ft=In===null?0:de(In,0,.25,1.65,2.18)*Ae,Sn=Ue&&t&&Me===null&&Ee===null?.016*Math.sin(re*1.2)*Ae:0,fi=t&&!pt&&Ee===null?(1-ne(We,.15,.67)+ne(We,3.48,4.06))*Ae:0,ut=Me===null&&Ee===null?(ke?.strength??0)*Ue*Ae:0,Vr=ke?.zone==="head"?ut:0,Zu=ke?.zone==="body"?ut:0,Qf=n&&!pt?.13*(1-ne(We,.12,.83)*Rt)*Ae:0,Gr=r&&Ee===null?Math.max(Le*de(Oe,.15,.42,1.22,Ia),.82*ut)*Ae:0,mi=n&&pt==="smile"?1:0,Pl=n&&pt==="chew"?1:0,Vi=pt==="pant"?.91:pt==="smile"?.24:Gr,Il=0;I&&(I.position.copy(X),I.rotation.set(0,0,0),le&&(le.position.copy(j).sub(X),le.rotation.set(0,0,0))),F.position.set(ye.x,ye.y-(r?0:.053)*Cn+(n?.006*Vi:0)-.014*Ne,ye.z+(r?0:.052)*Cn+(n?.005*Vi:0)+.008*Ne),F.rotation.set((r?.16:.48)*Cn+ft*(1-en)-.039*xe-(n?.055*Vi:0)+.1*Ne-.04*tt+.06*Zn-.03*di+.14*Hr-.03*Ft,0,.077*he);let Ku=n?-.12*(1-en)*Ae:0;if(M("neck").rotation.set(Ku+(n?.56:r?.54:.34)*en-.034*ie-.035*xe-.05*mi+.04*Vi+.34*Ne-.09*tt-.12*zi+.24*Zn-.08*di-.06*Vr+.48*Hr-.08*bn-.07*Ft,(-.095*ve+.05*he+.045*at+.06*mi-.04*Pl+.09*ui+.08*kr)*Ae+.07*Ne,(-.013*Ue*Math.sin(re*1.7)*(1-en)+.04*mi)*Ae+.08*Ne),M("head").rotation.set(-Ku*.96+(n?.22:r?.24:.206)*J+.086*ve+.027*Re+.004*q-.06*xe+(n?.075:.15)*fi-.13*_t-.065*ut-.08*Vr-.08*mi+.05*Vi+.06*Pl+.18*Ne-.12*tt-.16*zi+.28*Zn-.12*di+.26*Hr+.05*ki-.11*bn-.09*Ft,(.105*K+.035*Math.sin(re*1.34)*(1-en)*Ue+.25*at+.075*ut+Qf+.05*mi+.22*ui+.11*zr+.12*kr+(n?.14*ge:0))*Ae+.14*Ne,(-.085*xe+(n?.22:.04)*ge+Sn-.065*at+.2*ut+.12*mi-.07*Pl+Je+.15*zr-.08*ui+.14*Ft)*Ae+.18*Ne),A.rotation.x=(n?w*.42+.18*q+(.22+.022*Math.sin(re*12))*Vi+.04*mi:(r?w:.155*w)+(r?.28:.332)*q+.014*xe+.185*Gr)+.3*tt+.16*Zn+.14*ti+(.22+.09*ki)*pi+.08*Ft,A.rotation.y=-.012*q,ae.visible=pi>.04,ae.visible&&(ae.position.copy(pe),ae.scale.set(1,1,.56+.44*ki),ae.rotation.x=.2+.34*ki),T){let gr=(re+.46)%4.63,Wr=Math.max(de(gr,.19,.28,.3,.43),.72*de(gr,.62,.68,.7,.81)),Ws=Math.max(Ue*Wr*Ae,Ne,nt,.92*tt,Math.max(zi,Zn),.88*Vr,.78*bn,.9*Ft),Xs=pt==="smile"?1:Math.max(gt,.62*ut,Ft);T(Ws,Xs,A.rotation.x)}let Ju=(n?.22*Vi-.08*mi:0)+.18*en+.14*Ne+.12*zi,$u=(n?.18*Vi-.05*mi:0)+.12*en+.08*Ne;if(M("earOutside").rotation.set(-.084*Y-.024*Re+.032*Gr-Ju-Gt-.1*di,0,.036*ge+.021*Y+.095*tn-.052*Gr+$u+.18*Vs+.14*ui+.14*Mn),M("earInside").rotation.set(-.098*Y-.019*Re+.028*Gr-Ju-Gt-.1*di,0,-.036*ge-.018*Y+.083*tn+.044*Gr-$u-.18*Vs+.12*ui-.1*Mn),r){if(se[0]?.(Il),n||he<.005)se[1]?.(Il);else{let Wr=M("nearShoulder"),Ws=M("nearElbow"),Xs=M("nearWrist");Wr.position.y=.187+.022*he,Wr.rotation.set(-.86*he,-.16*he,.18*he),Ws.rotation.set(-1.05*he-.28*ge,0,-.12*ge),Xs.rotation.set(.52*he+.28*ge,0,-.26*ge)}P.position.copy(z),U.position.copy(B);let gr=Ye?de(We,.89,Zt,Bt,n?1.8:1.88):0;gr&&Ie(Ye,gr),U.position.y+=.0042*ie,U.position.z-=.0035*ie}else M("shoulder").position.y=.178+.012*he,M("shoulder").rotation.set(-.58*he,.13*he,-.14*he),M("elbow").rotation.set(-1.16*he-.25*ge,0,.1*ge),M("wrist").rotation.set(.58*he+.25*ge,0,.21*ge);let em=Xe==="meat"?7.2:5.2,Ga=Oe*Math.PI*em,tm=(.17+.045*en+.27*ut+.22*Zu+.28*Ft+.18*bn)*Math.sin(re*(6.5+2.4*Zu+2.2*Ft))*Ue*Ae,Wa=n?.61:1;return M("tailBase").rotation.set(0,Wa*(tm*(1-gt)+.62*Fe*gt*Math.sin(Ga)),Wa*(.077*xe+gt*(.24+.13*Math.sin(Ga-.32))*Fe+.1*ut)*Ae),M("tailTip").rotation.set(0,Wa*(.14*(1-gt)*Math.sin(re*6.3-.65)*Ue*Ae+.4*Fe*gt*Math.sin(Ga-.85)),Wa*gt*(.08+.1*Math.sin(Ga-.97))*Fe*Ae),E?.value.set(re,Ue*(.19+.57*Y+.72*gt)*Ae),v&&ke&&(v.contact.value.set(ke.point.x,ke.point.y,ke.point.z,ke.strength*(Ke?.4:1)*Ae),v.stroke.value.copy(ke.stroke)),Il}function $e(re){return A.localToWorld(re.copy(_e))}function ht(re){return P.localToWorld(re.copy($)),A.localToWorld(N.copy(te)),re.lerp(N,.52)}return{mesh:x,pose:et,mouthPosition:$e,gripPosition:ht,skull:P,setMouthCrumbs:k}}var mf=[["carrot","\u80E1\u841D\u535C"],["chicken","\u9E21\u8089"],["blueberry","\u84DD\u8393"],["radish","\u767D\u841D\u535C"],["broccoli","\u897F\u5170\u82B1"],["strawberry","\u8349\u8393"],["cherry","\u8F66\u5398\u5B50"],["pork","\u732A\u8089"],["steak","\u725B\u6392"],["shrimp","\u867E"],["lamb","\u7F8A\u6392"],["kibble","\u72D7\u7CAE"],["pumpkin","\u719F\u5357\u74DC"],["sweetpotato","\u719F\u7EA2\u85AF"],["rice","\u767D\u7C73\u996D"],["apple","\u53BB\u6838\u82F9\u679C"],["cucumber","\u9EC4\u74DC"],["greenbean","\u719F\u56DB\u5B63\u8C46"]],gf={carrot:.052,chicken:.061,blueberry:.034,radish:.06,broccoli:.057,strawberry:.051,cherry:.031,pork:.059,steak:.064,shrimp:.062,lamb:.06,kibble:.042,pumpkin:.052,sweetpotato:.048,rice:.044,apple:.052,cucumber:.046,greenbean:.052},{sin:je,cos:sn,PI:xl,abs:La,sqrt:vf,atan2:Fi,hypot:cr}=Math,un=Qe.clamp,De=Qe.smoothstep,Be=r=>new Se(r),Na=2.399963,B1=Be("#ffffff"),uf={meat:{key:"meat",freq:[28,18,9],bump:.0042,speck:.075,wet:.24,sss:[.42,.12,.06],sssAmp:.08},juicy:{key:"juicy",freq:[24,24,24],bump:.0026,speck:.055,wet:.32,sss:[.85,.28,.16],sssAmp:.16},crisp:{key:"crisp",freq:[32,22,32],bump:.0022,speck:.045,wet:.28,sss:[.75,.82,.52],sssAmp:.14},root:{key:"root",freq:[26,20,26],bump:.0028,speck:.06,wet:.22,sss:[.92,.45,.14],sssAmp:.14},starchy:{key:"starchy",freq:[34,34,34],bump:.0038,speck:.065,wet:.1,sss:[.95,.58,.18],sssAmp:.1},bloom:{key:"bloom",freq:[16,16,16],bump:.0016,speck:.085,wet:.08,sss:[.22,.25,.48],sssAmp:.05},berry:{key:"berry",freq:[22,22,22],bump:.001,speck:.03,wet:.36,sss:[.72,.08,.12],sssAmp:.15},floret:{key:"floret",freq:[48,48,48],bump:.0055,speck:.09,wet:.06,sss:[.35,.58,.16],sssAmp:.08},baked:{key:"baked",freq:[52,52,52],bump:.0065,speck:.105,wet:.08,sss:[.28,.16,.08],sssAmp:.02},starch:{key:"starch",freq:[22,22,22],bump:.0012,speck:.028,wet:.34,sss:[.96,.92,.8],sssAmp:.14},shell:{key:"shell",freq:[24,24,24],bump:.002,speck:.048,wet:.3,sss:[.95,.48,.32],sssAmp:.18},pod:{key:"pod",freq:[18,36,18],bump:.0022,speck:.05,wet:.24,sss:[.42,.72,.2],sssAmp:.12},leaf:{key:"leaf",freq:[26,26,26],bump:.0024,speck:.055,wet:.1,sss:[.32,.62,.16],sssAmp:.1}};function F1(r,e="crisp"){let t=uf[e]??uf.crisp;return r.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},r.customProgramCacheKey=()=>"food-pbr-"+t.key,r}function jn(r,e){let t=r.attributes.position,n=new Float32Array(t.count*3);for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));n[i*3]=s.r,n[i*3+1]=s.g,n[i*3+2]=s.b}return r.setAttribute("color",new Dt(n,3)),r}function Bi(r){return r.attributes.uv&&r.deleteAttribute("uv"),r.index||r.setIndex(Array.from({length:r.attributes.position.count},(e,t)=>t)),r.attributes.normal||r.computeVertexNormals(),r}function vn(r,e){return je(37*r+17*e)*je(41*e-12*r)*.57+je(95*r-121*e)*.19}function yf(r){let e=new Is;for(let t=0;t<r.length;t++){let[n,i]=r[t],[s,a]=r[(t+1)%r.length],o=[(n+s)/2,(i+a)/2];t===0?e.moveTo(...o):e.quadraticCurveTo(n,i,...o)}return e.quadraticCurveTo(...r[0],(r[0][0]+r[1][0])/2,(r[0][1]+r[1][1])/2),e}function hr(r,e,t,n=(s,a)=>vn(s,a)*.007,i=72){let s=yf(r).getSpacedPoints(i).slice(0,-1);ri.isClockWise(s)||s.reverse();let a=[],o=[],l=[],c=s.length,h=[...Array.from({length:24},(u,p)=>[.003+p*.0405,"cut"]),[.975,"cut"],[.996,"bevel"],[1,"side"],[.978,"lowSide"],[.945,"base"],[.003,"base"]];for(let[u,p]of h)for(let f of s){let g=f.x*u,m=f.y*u,v=e(g,m,u)/2,y=p==="cut"?n(g,m):vn(g,m)*.003,_=p==="cut"?v+y:p==="bevel"?v*.78+y:p==="side"?v*.2+y:p==="lowSide"?-v*.58+y:-v+y,x=t(g,m,u,p);a.push(g,_,m),o.push(x.r,x.g,x.b)}for(let u=1;u<h.length;u++)for(let p=0;p<c;p++){let f=(u-1)*c+p,g=(u-1)*c+(p+1)%c;l.push(f,g+c,g,f,f+c,g+c)}for(let u=1;u<c-1;u++){l.push(0,u,u+1);let p=(h.length-1)*c;l.push(p,p+u+1,p+u)}let d=new dt;return d.setAttribute("position",new Ce(a,3)),d.setAttribute("color",new Ce(o,3)),d.setIndex(l),d.computeVertexNormals(),d}var _f={carrot:{points:[[-.9,-.12],[-.7,-.56],[-.25,-.74],[.24,-.76],[.68,-.48],[.86,-.08],[.78,.34],[.38,.66],[-.14,.74],[-.64,.5],[-.82,.22]],body:"#df5c16",core:"#f69b3a",cambium:"#c24610",skin:"#9d390e",thickness:(r,e)=>.28+.08*r+.06*e},radish:{points:[[-.9,-.24],[-.62,-.76],[-.06,-.88],[.52,-.75],[.86,-.36],[.88,.18],[.76,.64],[.24,.84],[-.34,.82],[-.78,.5],[-.92,.12]],body:"#ebe6d6",core:"#f8f6ef",cambium:"#ded9c8",skin:"#b4c29c",thickness:r=>.24+.04*r}};function z1(r,e){let{points:t,body:n,core:i,cambium:s,skin:a,thickness:o}=_f[e],l=Be(n),c=Be(i),h=Be(s),d=Be(a),u=e==="radish";r(hr(t,o,(p,f,g,m)=>{let v=cr(p+.04,f*.92),y=Fi(f,p),_=1-De(v,.34,.44),x=Math.exp(-(((v-.42)/.055)**2)),E=je(y*(u?22:18)+v*7)*.045,M=je(v*32+.4*je(y*5))*.03,T=m!=="cut"?De(je(p*16+f*24),.65,.95)*.16:0,A=De(g,.89,1)*(u?.75:.55);return l.clone().lerp(c,_*.84+.06).lerp(h,x*(u?.32:.55)).lerp(d,m==="cut"?A:.92).multiplyScalar(1+E+M-T+vn(p,f)*.06)},(p,f)=>vn(p,f)*.006+je(cr(p,f)*34)*.0025),{roughness:u?.36:.48,clearcoat:u?.38:.22,clearcoatRoughness:.22},[1,1,1],[0,0,0],u?"crisp":"root")}var xf={chicken:{points:[[-.96,-.08],[-.88,-.35],[-.62,-.52],[-.3,-.54],[-.06,-.48],[.18,-.58],[.44,-.42],[.62,-.34],[.88,-.1],[.82,.18],[.58,.3],[.42,.46],[.18,.54],[-.12,.48],[-.44,.54],[-.74,.4],[-.9,.24]],lean:"#d9b594",light:"#f4e0c6",edge:"#b67d52",fat:"#f6e7cf",thickness:(r,e)=>.32-.12*r+.045*je(6*e+2*r)+.012*je(17*r+9*e)},pork:{points:[[-.88,-.36],[-.58,-.58],[-.18,-.5],[.36,-.54],[.78,-.26],[.88,.06],[.68,.44],[.4,.54],[.02,.48],[-.38,.58],[-.72,.36],[-.82,.08]],lean:"#c28b74",light:"#e0b39d",edge:"#7a422b",fat:"#efe0c6",thickness:(r,e)=>.36+.04*r+.048*sn(4*r-6*e)},steak:{points:[[-1,-.18],[-.86,-.48],[-.5,-.58],[-.22,-.48],[-.02,-.4],[.22,-.52],[.6,-.46],[.9,-.22],[.98,.04],[.84,.32],[.62,.52],[.18,.48],[-.16,.38],[-.5,.56],[-.74,.44],[-.92,.22]],lean:"#8f3f38",light:"#b85b4c",edge:"#3e2116",fat:"#e8d4b7",thickness:(r,e,t)=>(.38+.05*r+.065*e+.035*je(7*r+4*e))*(1-.14*De(t,.76,1))},lamb:{points:[[-.96,-.22],[-.78,-.52],[-.42,-.6],[-.08,-.46],[.34,-.34],[.76,-.04],[.96,.2],[.56,.42],[.22,.48],[-.04,.3],[-.34,.5],[-.66,.36],[-.86,.14]],lean:"#9a4f40",light:"#c47964",edge:"#4a2719",fat:"#efe1c9",thickness:(r,e)=>.4-.06*r+.046*je(8*e-5*r)}};function H1(r,e){let{points:t,lean:n,light:i,edge:s,fat:a,thickness:o}=xf[e],l=Be(n),c=Be(i),h=Be(s),d=Be(a),u=e==="chicken",p=e==="steak";function f(g,m){let v=m+.06*je(2.8*g)+.028*je(5.4*g+.7),y=v*42+1.3*je(v*12)+.28*je(g*9+m*7);return(.42+.58*De(je(v*16+g*1.3),-.55,.65))*(je(y)+.28*je(y*2.3))}r(hr(t,o,(g,m,v,y)=>{let _=f(g,m)*(u?.32:.18),x=m-(.14+.12*je(4.2*g+.5)+.04*je(14*g)),E=m+(.22+.09*sn(5.5*g-.4)),M=1-De(La(x),.008,.052),T=(1-De(La(E),.006,.036))*.65,A=u?0:De(v,.78,.95)*De(m,.1,.38)*.72,P=un((M+T)*(u?.08:.42)+A,0,.88),U=u?0:De(je((g*.85+m*.55)*14),.72,.96)*De(v,.15,.55)*.32,F=.48+.38*De(je(7*g+6*m)+.4*sn(13*m),-.6,.8),z=y==="cut"?De(v,.84,1)*F*.85:un(F*1.05,0,1),B=p?(1-De(v,.2,.78))*.22:0;return l.clone().lerp(c,un(.52+_+.05*je(4*g+3*m)-B,0,1)).lerp(d,P).lerp(h,un(z*(u?.52:1)+U,0,.94))},(g,m)=>f(g,m)*(u?.012:.0085)),{roughness:u?.48:.52,clearcoat:u?.26:.24,clearcoatRoughness:.3},[1,1,1],[0,0,0],"meat")}var df=[[-.76,-.36],[-.56,-.7],[-.22,-.74],[.02,-.62],[.3,-.72],[.64,-.58],[.78,-.3],[.66,.04],[.48,.34],[.22,.64],[.02,.84],[-.18,.68],[-.44,.42],[-.66,.1]],pf=(r,e,t)=>(.22-.055*e+.016*je(5*r))*(1-.32*De(t,.7,1));function k1(r){let e=Be("#d62431"),t=Be("#ec444a"),n=Be("#fae0d6"),i=Be("#9e1422");r(hr(df,pf,(h,d,u,p)=>{let f=(1-De(La(h-.01+.03*je(8*d)),.02,.42))*(1-De(La(d+.06),.08,.58)),g=Math.exp(-(((cr(h*1.3,d+.05)-.32)/.08)**2))*.35,m=je(Fi(d+.16,h)*24+8*u)*.045;return e.clone().lerp(t,De(u,.45,.82)*.45).lerp(n,un(f*.88+g,0,.95)).lerp(i,p==="cut"?De(u,.76,1)*.55:.82).multiplyScalar(1+vn(h,d)*.08+m)},(h,d)=>vn(h,d)*.005),{roughness:.34,clearcoat:.52,clearcoatRoughness:.16},[1,1,1],[0,0,0],"juicy");let s=[];for(let[h,d]of yf(df).getSpacedPoints(24).slice(0,-1).entries()){let u=.9-.05*je(h*Na),p=d.x*u,f=d.y*u;if(f<-.58)continue;let g=jn(new Pt(1,8,6),()=>Be(h%3?"#c99c48":"#edd07c"));g.scale(.016,.009,.026).rotateY(Fi(p,f)).translate(p,pf(p,f,u)/2+.004,f),s.push(Bi(g))}r(or(s),{roughness:.72,clearcoat:.12},[1,1,1],[0,0,0],"baked");let a=[],o=Be("#2d6124"),l=Be("#578e38");for(let[h,d,u]of[[-1.05,.36,.14],[-.52,.42,.16],[0,.44,.17],[.52,.42,.16],[1.05,.36,.14]]){let p=jn(new Pt(1,10,6),(f,g,m)=>o.clone().lerp(l,un(.45+m*.35+g*.4,0,1)));p.scale(u,.036,d).translate(0,0,-d*.45).rotateX(.18).rotateY(h).translate(.02,.055,-.64),a.push(Bi(p))}let c=jn(new Rn(.032,.048,.22,8),(h,d)=>o.clone().lerp(l,.4+d*2));c.rotateX(1.38).translate(.02,.08,-.76),a.push(Bi(c)),r(or(a),{roughness:.76,sheen:.22,sheenColor:Be("#8db860")},[1,1,1],[0,0,0],"leaf")}function V1(){let r=[[0,-.48],[.28,-.46],[.48,-.36],[.62,-.22],[.68,-.02],[.65,.18],[.52,.34],[.34,.43],[.2,.44],[.14,.36],[.06,.31],[0,.31]],e=new oi(r.map(([a,o])=>new fe(a,o)),32),t=e.attributes.position;for(let a=0;a<t.count;a++){let o=t.getX(a),l=t.getY(a),c=t.getZ(a),h=Fi(c,o),d=1+.035*je(3*h)+.022*je(5*h+2*l),u=(1-De(cr(o,c),.14,.28))*De(l,.26,.42);t.setXYZ(a,o*d,l+.075*u*sn(h*5),c*d*.95)}e.computeVertexNormals();let n=Be("#1e254a"),i=Be("#7c8eb8"),s=Be("#2e2d48");return jn(e,(a,o,l)=>{let c=cr(a,l),h=je(16*a+9*o)*je(18*l-11*o)*.16+je(31*a+23*l)*.07,d=(1-De(c,.12,.24))*De(o,.24,.36),u=De(c,.18,.48);return n.clone().lerp(i,un((.48+o*.26+h)*u,.08,.82)).lerp(s,d*.75)})}function G1(r,e){if(e){let h=[];for(let[d,u,p]of[[[-.42,-.02,.22],[.22,.4,-.18],.64],[[.44,-.04,.18],[-.18,2.1,.26],.6],[[.02,0,-.44],[.32,-1.2,.12],.62]]){let f=V1();f.scale(p,p,p).rotateX(u[0]).rotateY(u[1]).rotateZ(u[2]).translate(...d),h.push(Bi(f))}r(or(h),{roughness:.78,clearcoat:.06,sheen:.45,sheenColor:Be("#a5b8de"),sheenRoughness:.72},[1,1,1],[0,0,0],"bloom");return}let t=[[0,-.42],[.3,-.4],[.52,-.32],[.7,-.12],[.75,.1],[.65,.28],[.46,.34],[.24,.3],[.12,.19],[.05,.16],[0,.16]],n=new oi(t.map(([h,d])=>new fe(h,d)),40),i=n.attributes.position;for(let h=0;h<i.count;h++){let d=i.getX(h),u=i.getY(h),p=i.getZ(h),f=-.04*Math.exp(-((d*4)**2))*De(p,.1,.7);i.setXYZ(h,d*1.04,u,p*.94+f)}n.computeVertexNormals();let s=Be("#4e0916"),a=Be("#9e1428"),o=Be("#c42a3b");r(jn(n,(h,d,u)=>s.clone().lerp(a,un(.48+d*.45+u*.22,0,1)).lerp(o,De(d,.05,.32)*.35)),{roughness:.16,clearcoat:.95,clearcoatRoughness:.06},[1,1,1],[0,0,0],"berry");let l=new ir([new S(0,.17,0),new S(.06,.52,-.04),new S(.22,.86,-.1)]),c=jn(new Ri(l,12,.036,8,!1),(h,d)=>Be("#4f732c").lerp(Be("#6b8f38"),un(d,0,1)));r(c,{roughness:.72},[1,1,1],[0,0,0],"leaf")}function ff(r,e,t,n,i){let s=new S(...e),a=new S(...t),o=new Rn(i,n,s.distanceTo(a),10,4),l=o.attributes.position;for(let d=0;d<l.count;d++){let u=l.getX(d),p=l.getY(d),f=l.getZ(d),g=1+.07*sn(Fi(f,u)*6);l.setXYZ(d,u*g,p,f*g)}o.computeVertexNormals();let c=Be("#b5c982"),h=Be("#62843a");jn(o,(d,u,p)=>c.clone().lerp(h,un(.22+je(Fi(p,d)*6)*.12+u*.42,0,1))),o.applyQuaternion(new Ot().setFromUnitVectors(new S(0,1,0),a.clone().sub(s).normalize())),o.translate(...s.add(a).multiplyScalar(.5).toArray()),r(Bi(o))}function W1(r){let e=[],t=o=>e.push(Bi(o));ff(t,[.06,-.14,-.94],[.02,0,-.22],.175,.135);let n=[{at:[-.4,.04,.12],size:[.36,.32,.35],buds:28},{at:[.08,.17,.34],size:[.44,.39,.4],buds:42},{at:[.48,.02,.02],size:[.31,.27,.32],buds:22},{at:[-.1,-.04,.48],size:[.26,.23,.26],buds:18}],i=Be("#3a612a"),s=Be("#1c361a"),a=Be("#719442");for(let{at:o,size:l,buds:c}of n){ff(t,[.02,-.01,-.3],[o[0],o[1]-.09,o[2]],.102,.054);let h=new Pt(1,36,20),d=h.attributes.position;for(let u=0;u<d.count;u++){let p=d.getX(u),f=d.getY(u),g=d.getZ(u),m=.95+.072*je(7*p+3*f)*je(7*g-2*p)+.036*sn(18*p+9*g)*je(16*f-11*g)+.018*je(42*p)*sn(34*g+15*f);d.setXYZ(u,p*m,f*m,g*m)}h.computeVertexNormals(),jn(h,(u,p,f)=>i.clone().lerp(s,un((.68-p)*.48,0,.72)).lerp(a,un((p+.18)*.36+.16*je(u*15+f*9)*sn(p*11-f*8),0,.68))),h.scale(...l).translate(...o),t(h);for(let u=0;u<c;u++){let p=.06+.9*(u+.5)/c,f=vf(Math.max(0,1-p*p)),g=f*sn(u*Na),m=f*je(u*Na),v=.046+.02*sn(u*2.7+o[0]),y=new Ai(v,1);jn(y,(_,x)=>i.clone().lerp(a,un(.28+p*.38+.14*sn(u*2)+x*.35,0,1))),t(y.scale(1,.76,1).translate(o[0]+g*l[0]*.95,o[1]+p*l[1]*.97,o[2]+m*l[2]*.94))}}r(or(e).rotateY(-2.26),{roughness:.88,sheen:.25,sheenColor:Be("#8db35c")},[1,1,1],[0,0,0],"floret")}function X1(r){let e=new ir([new S(-.62,-.01,-.27),new S(-.48,.05,.29),new S(-.05,.07,.55),new S(.4,.03,.36),new S(.54,-.04,-.16)]),t=96,n=new Ri(e,t,.265,20,!1),i=n.attributes.position,s=Be("#f7dfd0"),a=Be("#e26f48"),o=Be("#c43f26"),l=[];for(let g=0;g<i.count;g++){let m=Math.floor(g/21)/t,v=e.getPointAt(m),y=new S().fromBufferAttribute(i,g).sub(v),_=6.28*m+.32*m*m+.07*sn(y.y*12),x=_-Math.floor(_),E=De(x,.04,.16)*(1-De(x,.2,.92)),M=De(x,.12,.32)*(1-De(x,.45,.72)),T=1-De(x,.02,.14)+De(x,.92,1),A=(1-.62*m)*(.9+.14*E)*(.22+.78*De(m,0,.06)),P=De(y.y,-.08,.18),U=s.clone().lerp(a,un(.22+P*.68+E*.18,0,1)).lerp(o,un(M*P*.68+T*.25+De(m,.82,1)*.28,0,.82));l.push(U.r,U.g,U.b),y.multiplyScalar(A).add(v),i.setXYZ(g,y.x,y.y,y.z)}n.computeVertexNormals(),n.setAttribute("color",new Ce(l,3)),r(n,{roughness:.34,clearcoat:.52,clearcoatRoughness:.16},[1,1,1],[0,0,0],"shell");let c=e.getPointAt(1),h=e.getTangentAt(1),d=Fi(-h.x,-h.z),u=Be("#b83824"),p=Be("#ee8052"),f=[[-.04,.051],[-.11,-.08],[-.16,-.238],[-.088,-.37],[.031,-.4],[.132,-.3],[.12,-.145],[.052,.046]];for(let g of[-.72,0,.69]){let m=hr(f,(v,y)=>.03+.034*De(y,-.32,.03),(v,y,_)=>u.clone().lerp(p,.16+.5*_+.14*sn(v*26)),void 0,36);m.rotateX(.24).rotateY(d+g).translate(c.x,c.y+(g===0?.013:0),c.z),r(m,{roughness:.36,clearcoat:.42},[1,1,1],[0,0,0],"shell")}}function j1(r){let e=[[-.76,-.38],[-.4,-.72],[.18,-.78],[.7,-.52],[.82,-.02],[.66,.44],[.18,.68],[-.4,.64],[-.78,.28]],t=Be("#265222"),n=Be("#c6e39b"),i=Be("#e9f5c8"),s=Be("#f7f4dc");r(hr(e,(a,o,l)=>(.22+.03*a)*(1-.14*De(l,.82,1)),(a,o,l,c)=>{let h=cr(a,o*1.06),d=Fi(o,a),u=.46+.08*sn(d*3+.4),p=1-De(h,u-.1,u+.06),f=(d+xl)%(2*xl/3)-xl/3,g=Math.exp(-(((h-.26)/.085)**2)-(f/.26)**2)*De(h,.08,.18),m=c!=="cut"?.08*sn(d*14):0,v=c==="cut"?De(l,.86,1)*.92:.95;return n.clone().lerp(i,p*.78).lerp(s,g*.75).lerp(t,v).multiplyScalar(1+m+vn(a,o)*.04)},(a,o)=>vn(a,o)*.004-.004*(1-De(cr(a,o),.35,.52))),{roughness:.28,clearcoat:.56,clearcoatRoughness:.14},[1,1,1],[0,0,0],"crisp")}function q1(r){let e=[[-.94,.06],[-.56,-.42],[-.02,-.64],[.56,-.54],[.88,-.16],[.58,.16],[.06,.34],[-.54,.26]],t=Be("#f6e6bc"),n=Be("#fff7dc"),i=Be("#b82528"),s=Be("#d96842");r(hr(e,(a,o)=>.14+.32*(1-De(o,-.55,.32)),(a,o,l,c)=>{let h=De(-o,.12,.48)*De(l,.84,1),d=i.clone().lerp(s,.32+.28*je(a*7+o*5)),p=c!=="cut"&&o<.12?.94:h*.88;return t.clone().lerp(n,(1-De(l,.15,.78))*.68).lerp(d,p).multiplyScalar(1+vn(a,o)*.04)},(a,o)=>vn(a,o)*.004),{roughness:.32,clearcoat:.48,clearcoatRoughness:.16},[1,1,1],[0,0,0],"crisp")}function Y1(r){let e=[[-.82,-.46],[-.1,-.64],[.68,-.34],[.62,.12],[.44,.58],[-.42,.64],[-.66,.22]],t=Be("#e87f1e"),n=Be("#f9b446"),i=Be("#294524"),s=Be("#58753e");r(hr(e,(a,o,l)=>.38*(1+.14*a-.14*De(l,.78,1)),(a,o,l,c)=>{let h=c!=="cut"&&o<-.1||c==="cut"&&De(l,.86,1)*De(-o,.15,.48)>.25,d=i.clone().lerp(s,De(je(a*14+o*9),.2,.8)*.55),u=h?c==="cut"?De(l,.86,1)*De(-o,.15,.48)*.9:.92:0;return t.clone().lerp(n,(1-De(l,.15,.75))*.62).lerp(d,u).multiplyScalar(1+vn(a,o)*.07)},(a,o)=>vn(a,o)*.009),{roughness:.64,clearcoat:.14,clearcoatRoughness:.35},[1,1,1],[0,0,0],"starchy")}function Z1(r){let e=[[-.82,-.22],[-.48,-.54],[.2,-.58],[.74,-.26],[.68,.3],[.24,.54],[-.38,.48],[-.8,.24]],t=Be("#e58d2e"),n=Be("#f8c262"),i=Be("#782d38"),s=Be("#c46822");r(hr(e,(a,o,l)=>.42*(1+.1*a-.15*De(l,.78,1)),(a,o,l,c)=>{let h=c==="cut"?De(l,.87,1)*.82:.94,d=De(l,.55,.88)*.28;return t.clone().lerp(n,(1-De(l,.12,.7))*.68).lerp(s,d).lerp(i,h).multiplyScalar(1+vn(a,o)*.07)},(a,o)=>vn(a,o)*.008),{roughness:.56,clearcoat:.2,clearcoatRoughness:.3},[1,1,1],[0,0,0],"starchy")}function K1(r){let e=["#7b4b2f","#663d26","#8a5534","#72442a"],t=[],n=[[-.52,-.08,.2,.3],[.48,-.09,.18,.29],[.12,-.1,-.46,.31],[-.34,-.09,-.36,.28],[.54,-.08,-.28,.27],[-.06,-.08,.48,.29],[-.2,.13,-.06,.3],[.22,.12,.16,.28],[.04,.14,-.28,.26]];for(let[i,[s,a,o,l]]of n.entries()){let c=new Pt(l,14,10),h=c.attributes.position;for(let u=0;u<h.count;u++){let p=h.getX(u),f=h.getY(u),g=h.getZ(u),m=Fi(g,p),v=cr(p,g)/l,y=1+.1*sn(m*3+i)+.04*je(m*5),_=1-.22*Math.exp(-((v*2.4)**2)),x=1+.05*je(p*38+g*29);h.setXYZ(u,p*y*x,f*.54*_,g*y*x)}c.computeVertexNormals();let d=Be(e[i%e.length]);jn(c,(u,p,f)=>d.clone().multiplyScalar(.92+.18*De(p,-.12,.12)+.1*vn(u*3,f*3))),c.rotateY(i*Na).rotateX(.15*je(i*2.1)).translate(s,a,o),t.push(Bi(c))}r(or(t),{roughness:.88,clearcoat:.06,clearcoatRoughness:.55},[1,1,1],[0,0,0],"baked")}function J1(r){let e=[];for(let n=0;n<72;n++){let i=(n+.5)/72,s=.76*vf(i),a=n*Na,o=.24*(1-i*.88)+.05*je(n*4.7),l=jn(new Pt(1,8,6),(c,h)=>Be(n%5===0?"#ede4d0":"#fcf8ee").multiplyScalar(.95+.07*h));l.scale(.19,.085,.078).rotateZ(.35*je(n*3.1)).rotateX(.28*sn(n*2.3)).rotateY(a*.85+n).translate(s*sn(a),o-.1,s*je(a)*.88),e.push(Bi(l))}r(or(e),{roughness:.28,clearcoat:.58,clearcoatRoughness:.16},[1,1,1],[0,0,0],"starch")}function $1(r){let e=[],t=Be("#3e6e24"),n=Be("#6fa33c"),i=Be("#8bb854");for(let[s,[a,o,l,c,h,d]]of[[-.34,-.06,-.08,.28,.06,.14],[-.04,.05,.04,.62,-.08,-.12],[.24,-.07,-.04,.95,.05,.11],[.12,-.05,.28,-.35,.04,-.1]].entries()){let u=new ir([new S(0,0,-.52),new S(d,.03,-.16),new S(d*.8,.02,.18),new S(0,-.01,.52)]),p=new Ri(u,18,.125,10,!1),f=p.attributes.position;for(let g=0;g<f.count;g++){let m=Math.floor(g/11)/18,v=u.getPointAt(m),y=new S().fromBufferAttribute(f,g).sub(v),_=De(m,0,.14)*(1-De(m,.86,1))*.75+.25,x=1+.14*je(m*xl*3.5);y.x*=.86*_*x,y.y*=1.05*_*x,f.setXYZ(g,v.x+y.x,v.y+y.y,v.z+y.z)}p.computeVertexNormals(),jn(p,(g,m,v)=>t.clone().lerp(n,un(.45+m*2.5+.12*je(v*11),0,1)).lerp(i,De(La(g),.08,.12)*.35)),p.rotateX(h).rotateY(c).translate(a,o,l),e.push(Bi(p))}r(or(e),{roughness:.42,clearcoat:.34,clearcoatRoughness:.22},[1,1,1],[0,0,0],"pod")}function Mf(r,e){function t(n,i,s=[1,1,1],a=[0,0,0],o="crisp"){let l=F1(new wt({color:B1,vertexColors:!!n.attributes.color,...i}),o),c=new Ze(n,l);return c.scale.set(...s),c.position.set(...a),c.castShadow=!0,c.receiveShadow=!0,e.add(c),c}_f[r]?z1(t,r):xf[r]?H1(t,r):r==="blueberry"||r==="cherry"?G1(t,r==="blueberry"):r==="strawberry"?k1(t):r==="broccoli"?W1(t):r==="shrimp"?X1(t):r==="cucumber"?j1(t):r==="apple"?q1(t):r==="pumpkin"?Y1(t):r==="sweetpotato"?Z1(t):r==="kibble"?K1(t):r==="rice"?J1(t):r==="greenbean"&&$1(t)}var qn=.004,Q1=.04,Lu=[[0,0],[2,-2],[-2,2],[3,1],[-3,-1],[1,3],[-3,-2],[3,-2],[-2,3],[0,-3],[0,3],[4,0],[-4,0]],Nu=[[0,0,0],[-.14,.31,.11],[.12,-.25,-.1]],Ua=320,Da=(r,e)=>r*128+e,ev=8;function tv(r,e){let t=new Map,n=new He().makeRotationFromEuler(e);n.scale(new S().setScalar(r.scale));let i=new He,s=new S;for(let a of r.shape.children){a.updateMatrix(),i.multiplyMatrices(n,a.matrix);let o=a.geometry.attributes.position,l=Array.from({length:o.count},(d,u)=>s.fromBufferAttribute(o,u).applyMatrix4(i).toArray()),c=a.geometry.index?.array,h=c?.length??l.length;for(let d=0;d<h;d+=3){let[u,p,f]=l[c?c[d]:d],[g,m,v]=l[c?c[d+1]:d+1],[y,_,x]=l[c?c[d+2]:d+2],E=g-u,M=v-f,T=y-u,A=x-f,P=E*A-M*T;if(Math.abs(P)<1e-10)continue;let U=Math.ceil(Math.min(u,g,y)/qn),F=Math.floor(Math.max(u,g,y)/qn),z=Math.ceil(Math.min(f,v,x)/qn),B=Math.floor(Math.max(f,v,x)/qn);for(let O=U;O<=F;O++)for(let H=z;H<=B;H++){let W=O*qn-u,$=H*qn-f,te=(W*A-$*T)/P,ce=(E*$-M*W)/P;if(te<-1e-4||ce<-1e-4||te+ce>1.0001)continue;let Q=p+te*(m-p)+ce*(_-p),Z=Da(O,H),L=t.get(Z);L?(L.low=Math.min(L.low,Q),L.high=Math.max(L.high,Q)):t.set(Z,{x:O,z:H,low:Q,high:Q})}}}return[...t.values()]}function nv(r,e){let t=[],n=[],i=[],s=new Map,{x:a,z:o,height:l,contacts:c}=r;for(let{sample:u,contactHeight:p,height:f}of c){let g=l-p;g>=.011||(s.set(Da(u.x,u.z),{index:t.length/3,receiver:f}),t.push(e.x+(a+u.x)*qn,f+6e-4,e.z+(o+u.z)*qn),n.push(.19,.15,.11,.24*(1-Qe.smoothstep(g,5e-4,.011))))}for(let{sample:u,ceramic:p}of c){let f=[[0,0],[0,1],[1,1],[1,0]].map(([x,E])=>s.get(Da(u.x+x,u.z+E)));if(f.some(x=>!x))continue;let g=f.map(x=>x.receiver);if(Math.max(...g)-Math.min(...g)>(p?.005:.003))continue;let[m,v,y,_]=f.map(x=>x.index);i.push(m,v,y,m,y,_)}let h=new dt;h.setAttribute("position",new Ce(t,3)),h.setAttribute("color",new Ce(n,4)),h.setIndex(i);let d=new Ht({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1});return new Ze(h,d)}function bf(r,e,t,n,i){let s=i,a=[],o=new Map;function l(u,p){if(a.length>=ev)return!1;let f=e(u);if(!f)return!1;let g=new Map,m=new Set;for(let E of a)for(let M of E.profile){let T=Da(E.x+M.x,E.z+M.z);g.set(T,Math.max(g.get(T)??-1/0,E.position.y+M.high)),E.name==="blueberry"&&Math.hypot(M.x,M.z)<=2.5&&m.add(T)}let v;for(let E=0;E<Nu.length;E++){let M=(a.length+E)%Nu.length,[T,A,P]=Nu[M],U=new hn(n.x+T,n.y+A,n.z+P),F=u+M;o.has(F)||o.set(F,tv(f,U));let z=o.get(F),B=Math.min(...z.map(O=>O.low));for(let O=0;O<Lu.length;O++){let[H,W]=Lu[(a.length+O)%Lu.length],$=-1/0,te=[],ce=!1;for(let k of z){let N=qn*Math.hypot(H+k.x,W+k.z);if(N>Q1){$=1/0;break}let D=Da(H+k.x,W+k.z),G=s+Math.max(0,N-.033)*1.45,b=Math.max(G,g.get(D)??-1/0),I=b-k.low;$=Math.max($,I),te.push({sample:k,contactHeight:I,height:b,ceramic:b===G}),ce||=m.has(D)}if(!Number.isFinite($))continue;let Q=te.filter(k=>$-k.contactHeight<.0027),Z=Q.reduce((k,{sample:N})=>k+N.x,0)/Q.length,L=Q.reduce((k,{sample:N})=>k+N.z,0)/Q.length,ae=qn*Math.hypot(Z,L),pe=Q.filter(k=>k.ceramic).length/Q.length,oe=u==="blueberry"&&H+W>9,C=(1-pe)*(u==="shrimp"?.011:.005),R=$+B+ae*.24+(ce?.024:0)+C-(oe?.006:0);if((!v||R<v.score-8e-4)&&(v={x:H,z:W,height:$,score:R,profile:z,restingRotation:U,contacts:te}),!a.length&&pe===1&&(u!=="blueberry"||oe)&&ae<.007)break}}if(!v)return!1;let y=new S(t.x+v.x*qn,v.height,t.z+v.z*qn),_=f.shape.clone(!0);_.visible=!0,_.scale.setScalar(f.scale),_.rotation.copy(v.restingRotation),_.position.copy(y),_.position.y+=.064;let x=nv(v,t);return x.visible=!1,r.add(_,x),a.push({name:u,mesh:_,shadow:x,position:y,profile:v.profile,x:v.x,z:v.z,droppedAt:p,baseScale:f.scale,eating:!1}),!0}function c(u,p){for(let f of a){if(f.shadow.visible=f.mesh.visible,!f.mesh.visible)continue;let g=u-f.droppedAt,m=p?1:Qe.clamp(g/Ua,0,1);if(f.mesh.position.y=f.position.y+.064*(1-m**2),f.shadow.material.opacity=Qe.smoothstep(m,.88,1),!p&&g>=Ua&&g<Ua+220){let v=(g-Ua)/220,y=Math.sin(v*Math.PI*2)*(1-v)*.12;f.mesh.scale.set(f.baseScale*(1+y*.65),f.baseScale*(1-y),f.baseScale*(1+y*.65))}else f.mesh.scale.setScalar(f.baseScale)}}let h=t.z;function d(u,p=h){let f=u-s,g=p-h;if(!(Math.abs(f)<1e-6&&Math.abs(g)<1e-6)){s=u,h=p;for(let m of a)m.position.y+=f,m.position.z+=g,m.mesh.position.y+=f,m.mesh.position.z+=g,m.shadow.position.y+=f,m.shadow.position.z+=g}}return{add:l,draw:c,setFloorY:d,size:()=>a.length,next:()=>{for(let u=a.length-1;u>=0;u--)if(!a[u].eating)return a[u];return null},remove(u){let p=a.indexOf(u);p!==-1&&(r.remove(u.mesh,u.shadow),u.shadow.geometry.dispose(),u.shadow.material.dispose(),a.splice(p,1))},settledAt:(u=a.at(-1))=>(u?.droppedAt??0)+Ua}}var Oa=[{id:"carrot",zh:"\u80E1\u841D\u535C",en:"Carrot",category:"crisp",sound:"crisp",heart:"#e3883e"},{id:"chicken",zh:"\u719F\u9E21\u8089",en:"Chicken",category:"meat",sound:"soft",heart:"#d9635f"},{id:"blueberry",zh:"\u84DD\u8393",en:"Blueberry",category:"tangy",sound:"soft",heart:"#6f7cc4"},{id:"broccoli",zh:"\u897F\u5170\u82B1",en:"Broccoli",category:"veggie",sound:"crisp",heart:"#6ca058"},{id:"kibble",zh:"\u72D7\u7CAE",en:"Kibble",category:"crisp",sound:"crisp",heart:"#c8834b"},{id:"pumpkin",zh:"\u719F\u5357\u74DC",en:"Pumpkin",category:"soft",sound:"soft",heart:"#e39638"},{id:"strawberry",zh:"\u8349\u8393",en:"Strawberry",category:"tangy",sound:"soft",heart:"#de5b6d"},{id:"cucumber",zh:"\u9EC4\u74DC",en:"Cucumber",category:"crisp",sound:"crisp",heart:"#6da86b"},{id:"apple",zh:"\u53BB\u6838\u82F9\u679C",en:"Apple",category:"crisp",sound:"crisp",heart:"#d95f5b"},{id:"steak",zh:"\u53BB\u9AA8\u719F\u725B\u8089",en:"Beef",category:"meat",sound:"soft",heart:"#cf5353"},{id:"sweetpotato",zh:"\u719F\u7EA2\u85AF",en:"Sweet Potato",category:"soft",sound:"soft",heart:"#d68249"},{id:"greenbean",zh:"\u719F\u56DB\u5B63\u8C46",en:"Green Bean",category:"veggie",sound:"crisp",heart:"#6fa25a"},{id:"radish",zh:"\u767D\u841D\u535C",en:"Radish",category:"crisp",sound:"crisp",heart:"#c48f6e"},{id:"pork",zh:"\u53BB\u9AA8\u719F\u732A\u8089",en:"Pork",category:"meat",sound:"soft",heart:"#d46662"},{id:"rice",zh:"\u767D\u7C73\u996D",en:"Rice",category:"soft",sound:"soft",heart:"#cf9b5a"},{id:"lamb",zh:"\u53BB\u9AA8\u719F\u7F8A\u8089",en:"Lamb",category:"meat",sound:"soft",heart:"#cf5b58"}],Uu=new Map(Oa.map(r=>[r.id,r]));function Sf(r){return Uu.get(r)??Oa[0]}function Du(r){return Uu.get(r)?.category??"soft"}function Ef(r){return Uu.get(r)?.sound==="crisp"}var iv=3390,ur=Qe.smoothstep,wf={pumpkin(r,e){e(r,new Pt(1,32,20,0,Math.PI*1.45),"#345324",[1.04,.6,.79],[0,-.1,-.015]),e(r,new Pt(1,32,20,0,Math.PI*1.45),"#e89121",[.95,.57,.77])},carrot(r,e){let t=e(r,new Rn(.83,.82,.27,36),"#ed6718",[1,1,1]);t.rotation.x=.93,e(r,new Rn(.31,.31,.015,28),"#ffa13b",[1,1,1],[0,.08,.112]).rotation.copy(t.rotation)},chicken(r,e){let t=e(r,new Pt(1,28,20),"#e6bd8e",[.95,.49,.7]);t.rotation.z=.23,e(r,new Pt(1,24,14),"#f2dabe",[.77,.33,.68],[.1,-.06,.1])},broccoli(r,e){let t=e(r,new Rn(.23,.19,1.08,12),"#86a94b",[1,1,1],[.02,-.27,0]);t.rotation.z=-.14;for(let n=0;n<37;n++){let i=n*2.39996,s=Math.sqrt(n/37);e(r,new Ai(.22,1),["#367129","#4a8128","#275223"][n%3],[1,1,1],[Math.cos(i)*s*.6,.18+(1-s*s)*.4,Math.sin(i)*s*.48])}},sweetpotato(r,e){let t=e(r,new Ai(1,1),"#985747",[1.02,.65,.72],[-.08,-.03,0]);t.rotation.z=-.26;let n=e(r,new Ai(1,1),"#eeb044",[.66,.58,.55],[.34,.05,.23]);n.rotation.z=-.26},blueberry(r,e){for(let[t,n,i,s]of[[-.4,-.08,.1,.49],[.45,-.1,.12,.48],[.02,.37,-.19,.5]]){e(r,new Pt(s,24,18),"#334760",[1,.9,1],[t,n,i]);let a=e(r,new li(s*.25,.027,7,18),"#172b3d",[1,1,1],[t,n+.18,i+s*.86]);a.rotation.x=-.42}}};function rv(r,e,t,n,i,s,a){let o=n==="retriever",l=new Ho({canvas:r,alpha:!0,antialias:!0});l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65)),l.outputColorSpace=Et,l.toneMapping=wp,l.toneMappingExposure=1.02,l.shadowMap.enabled=!0,l.shadowMap.type=o?Sp:Ep;let c=new ko,h=new Jt(35,1,.04,10);s?h.position.set(.918,.425,.556):t?h.position.set(.7,.365,.86):h.position.set(.182,.456,1.046);let d=new S(-.052,.184,.09),u=h.position.clone().sub(d);h.lookAt(d);function p(J){h.position.copy(u).applyAxisAngle(h.up,Qe.degToRad(J)).add(d),h.lookAt(d),h.updateMatrixWorld()}let f=Zp(c,t||s?.26:void 0,o,s),{bowl:g}=f,m={retriever:{elevation:.152,z:.228},black:{elevation:.152,z:.228},shiba:{elevation:.13,z:.216}};s&&f.setElevation(m.retriever.elevation,m.retriever.z);let v=new S,y=new S,_=new ol,x=new fe,E=new S;function M(J,ve){return ve==="shiba"?J.z>.176&&J.y>.255&&J.y<.338&&Math.abs(J.x+.086)<.034?"nose":J.y>.322&&J.z>.085&&J.z<.175&&Math.abs(J.x+.086)>.026?"ear":J.y>.268&&J.z>.075?"head":"body":J.z>.174&&J.y>.285&&J.y<.388&&Math.abs(J.x+.08)<.038?"nose":J.y>.275&&J.z>.052&&J.z<.162&&Math.abs(J.x+.08)>.046?"ear":J.y>.312&&J.z>.072?"head":"body"}function T(J,ve,we,ze="retriever"){let Re=r.getBoundingClientRect();if(!Re.width||!Re.height||ve<Re.left||ve>Re.right||we<Re.top||we>Re.bottom)return null;x.set((ve-Re.left)/Re.width*2-1,1-(we-Re.top)/Re.height*2),_.setFromCamera(x,h);let w=_.intersectObject(J,!1)[0];if(!w?.barycoord)return null;let q=_.intersectObject(f.bowlMesh,!1)[0];if(q&&q.distance<w.distance)return null;let{face:K,barycoord:ie}=w,Y=J.geometry.attributes.position,he=new S().fromBufferAttribute(Y,K.a).multiplyScalar(ie.x).addScaledVector(E.fromBufferAttribute(Y,K.b),ie.y).addScaledVector(E.fromBufferAttribute(Y,K.c),ie.z);return{point:he,zone:M(he,ze)}}function A(J,ve){let we=r.getBoundingClientRect();return!we.width||!we.height||J<we.left||J>we.right||ve<we.top||ve>we.bottom?null:(x.set((J-we.left)/we.width*2-1,1-(ve-we.top)/we.height*2),_.setFromCamera(x,h),_.intersectObject(f.bowlMesh,!1).length>0?"bowl":_.ray.direction.y<-.08?"floor":null)}function P(){let J=r.getBoundingClientRect();return!J.width||!J.height?null:(v.copy(g).project(h),y.setFromMatrixColumn(h.matrixWorld,0).multiplyScalar(f.bowlRadius).add(g).project(h),{x:J.left+(v.x+1)*J.width/2,y:J.top+(1-v.y)*J.height/2,radius:Math.abs(y.x-v.x)*J.width/2})}let U={room:null,floor:null},F=s&&!i?sv(c,U):t||s?Promise.resolve():av(e),z=new il(s?"#fffaf4":"#e9eff9",s?"#dfd2c0":"#9f978e",s?1.28:1.17);c.add(z);let B=new Li("#fff8ed",s?.85:1.71);s&&!i?B.position.set(.12,1.19,-.79):B.position.set(-.8,1.19,.42),B.target.position.set(-.04,.01,.1),B.castShadow=!0,B.shadow.mapSize.set(1024,1024),o&&(B.shadow.radius=3.5),B.shadow.camera.left=-.59,B.shadow.camera.right=.59,B.shadow.camera.top=.6,B.shadow.camera.bottom=-.62,B.shadow.camera.near=.1,B.shadow.camera.far=3,B.shadow.normalBias=.003,B.shadow.bias=-13e-5,c.add(B,B.target);let O=new Li(s?"#fff5e6":"#f4f6ff",s?.7:.44);s?O.position.set(.83,.64,.87):O.position.set(.68,.65,.93),c.add(O);let H=s?new Li("#fff4e4",.4):null;H&&(H.castShadow=!1,H.position.set(-1.15,.52,.95),c.add(H));let W=s?new Li("#c49664",0):null;W&&(W.castShadow=!1,W.position.set(-.18,-.42,1.15),c.add(W));let $=s?.45:.49,te=-1.28,ce="retriever",Q=0,Z=new Se("#ffffff"),L=new Se("#ffcca3"),ae=new Se("#6a6c8e"),pe=new Se("#dacbb3"),oe=new Se("#c29f7e"),C=new Se("#686375"),R=new Se("#fff8ed"),k=new Se("#ffb978"),N=new Se("#ffd3a6"),D=new Se("#8e96b8"),G=new Se("#5a4b3f"),b=new Se;function I(){if(!s)return;let J=ce==="black",ve=Qe.clamp(Q,0,1),we=Math.min(1,ve*1.6),ze=Math.max(0,(ve-.35)/.65),Re=b.set(J?"#f6f7fa":"#fffaf4");z.color.copy(Re).lerp(D,ze*.72),z.groundColor.set(J?"#a67d52":"#dfd2c0").lerp(G,ve*.65),z.intensity=(J?1.9:1.28)*(1-.42*ve),B.color.copy(R).lerp(k,we*.85).lerp(N,ze*.5),B.intensity=(J?.92:.85)*(1-.48*ve),O.color.set("#fff5e6").lerp(k,ve*.45),O.intensity=(J?.88:.7)*(1-.36*ve),H&&(H.intensity=(J?1.55:.4)*(1-.45*ve)),W&&(W.intensity=(J?.58:0)*(1-.35*ve)),$=(J?.68:.45)*(1-.52*ve),te=J?-.55:-1.28,c.environment&&(c.environmentIntensity=$),c.environmentRotation.y=te,l.toneMappingExposure=1.02-.18*ve,U.room&&U.room.material.color.copy(Z).lerp(L,we*.65).lerp(ae,ze*.75),U.floor&&U.floor.material.color.copy(pe).lerp(oe,we*.55).lerp(C,ze*.7)}function X(J){ce=J,I()}function le(J){let ve=Qe.clamp(J,0,1);Math.abs(ve-Q)<.002||(Q=ve,I())}function j(J){J.mapping=ua,c.environment=J,c.environmentIntensity=$,c.environmentRotation.y=te}let ue=new ml().loadAsync(En(s?"blinds-512.hdr":"blinds.hdr")).then(J=>{let ve=J.image.data,{fromHalfFloat:we,toHalfFloat:ze}=Ui;for(let Re=0;Re<ve.length;Re+=4){let w=we(ve[Re]),q=we(ve[Re+1]),K=we(ve[Re+2]),ie=.2126*w+.7152*q+.0722*K;ve[Re]=ze(Qe.lerp(w,ie,.73)),ve[Re+1]=ze(Qe.lerp(q,ie,.73)),ve[Re+2]=ze(Qe.lerp(K,ie,.73))}j(J)}).catch(()=>new fl().loadAsync(En("royal_esplanade.hdr.jpg")).then(j).catch(()=>{})),ee=new jt;c.add(ee);function se(J,ve,we,ze,Re=[0,0,0]){let w=new Ze(ve,new qt({color:we,roughness:.63}));return w.scale.set(...ze),w.position.set(...Re),w.castShadow=!0,w.receiveShadow=!0,J.add(w),w}let _e=new Map,de=new cn,ye=new S,me=s?new hn(.08,.35,-.08):o?new hn(1.06,.06,-.04):new hn(.28,.42,-.11),be=new Set(o?mf.map(([J])=>J):t?[t]:Object.keys(wf));function qe(J){if(!be.has(J))return null;if(_e.has(J))return _e.get(J);let ve=new jt;o?Mf(J,ve):wf[J](ve,se),de.setFromObject(ve,!0).getSize(ye);let we=s?gf[J]*.74/Math.max(ye.x,ye.z):o?Math.min(.0165,.0065/ye.y):.018;ve.rotation.copy(me),de.setFromObject(ve,!0);let ze={shape:ve,scale:we,baseMinY:de.min.y*we};return ve.rotation.set(0,0,0),_e.set(J,ze),ze}ee.visible=!1;function Ie(){let{width:J,height:ve}=e.getBoundingClientRect();!J||!ve||(l.setSize(J,ve,!1),h.aspect=J/ve,h.fov=t||s?Math.min(58,(n==="retriever"?34.8:37.5)/Math.min(h.aspect,1.24)):Qe.clamp(31.5/Math.sqrt(h.aspect),25,43),h.updateProjectionMatrix(),h.updateMatrixWorld(),a())}let et=new S,$e=new S,ht=new S,re=g.clone().add(new S(.022,0,-.023)),Me=new S,Ee=new Ot,Ke=new Ot,Ye=new S,lt=new S,ke=s?bf(c,qe,g,me,f.bowlFloor):null;function pt(J){if(!s)return;let ve=m[J]??m.retriever;f.setElevation(ve.elevation,ve.z),ke?.setFloorY(f.bowlFloor,ve.z)}function V(J){let ve=e.getBoundingClientRect(),we=(J.left+J.width/2-ve.left)/ve.width*2-1,ze=(J.top+J.height/3-ve.top)/ve.height*2-1;et.set(we,-Math.min(ze,1.1),-.2).unproject(h),$e.set(we,-Math.min(ze,1.1),1).unproject(h);let Re=(.73-et.z)/($e.z-et.z);ht.copy(et).lerp($e,Re)}function Ue(J){return!J||!o?null:J.piece?J.piece.position:(re.y=f.bowlFloor-qe(J.name).baseMinY,re)}let Ne=null,Ae=t;function At(J,ve,we,ze){let Re=o?ci.hide:Xn+.13;J&&!J.piece&&(Ae=o&&ve>=Re&&!J.gripped?J.name:null);let w=J?.piece;if(ee.visible=w?!!J.gripped&&ve<Re:!!Ae||!!J&&ve<Re,!ee.visible&&!(w&&ve>=ci.grip&&ve<Re))return;let q=J?.name??Ae,K=qe(q);Ne!==K.shape&&(Ne&&ee.remove(Ne),Ne=K.shape,ee.add(Ne));let Y=t||w?1:Qe.clamp((ve-.045)/(.5-.045),0,1),he=w?.position??re;w||(re.y=f.bowlFloor-K.baseMinY),ee.position.copy(ht).lerp(he,Y),ee.rotation.copy(w?w.mesh.rotation:me);let ge=K.scale;if(o&&t&&J&&ve<.28&&!we){let xe=Qe.clamp(ve/.28,0,1);ee.position.y+=.055*(1-xe**2)}if(!we&&Y<1&&(ee.position.y+=.085*4*Y*(1-Y),ee.rotation.x-=.65*(1-Y),ee.rotation.z+=.38*(1-Y)),o&&J&&ve>=ci.grip){let{grip:xe,lift:Le,tuck:Oe,hide:Xe}=ci;if(!J.gripped&&ve<=Le+.034&&ve>=xe&&(ze.gripPosition(lt),lt.distanceToSquared(he)<.024**2&&(ze.skull.worldToLocal(Me.copy(he)),ze.skull.getWorldQuaternion(Ke).invert(),Ee.multiplyQuaternions(Ke,ee.quaternion),J.gripped=!0,w&&(w.mesh.visible=!1,w.shadow.visible=!1,ee.visible=!0))),J.gripped){let Fe=ur(ve,w?Oe-.035:Oe,Xe);Ye.copy(Me),w&&(Ye.x-=.012*Fe,ge*=1-ur(ve,Oe-.01,Xe-.025)*.8),Ye.z-=(w?.032:.027)*Fe,Ye.y+=.003*Fe,ee.position.copy(ze.skull.localToWorld(Ye)),ee.quaternion.multiplyQuaternions(ze.skull.getWorldQuaternion(Ke),Ee)}}else if(!o&&ve>=Xn){let xe=ur(ve,Xn,Xn+.07);ze.mouthPosition(lt),ee.position.lerp(lt,xe),ee.position.y+=.004*Math.sin(Math.PI*xe),ge*=1-ur(ve,Xn+.045,Re)}ee.scale.setScalar(ge)}let St=Promise.all([_l(o,i,s),F,ue]).then(([J])=>(J.mesh.position.y=.01,c.add(J.mesh),I(),J)),ft,We;function Zt(J){return J==="retriever"?St:J==="black"?(We??=_l(!0,i,s,!1,!1,!0).catch(ve=>{throw We=null,ve}),We):(ft??=_l(!0,i,s,!0).catch(ve=>{throw ft=null,ve}),ft)}let yt=new jt;c.add(yt);let Bt={};function _n(J){if(Bt[J])return Bt[J];let ve=document.createElement("canvas");ve.width=ve.height=64;let we=ve.getContext("2d");if(we.clearRect(0,0,64,64),J==="crumb")we.fillStyle="#f2d39c",we.beginPath(),we.arc(32,32,18,0,Math.PI*2),we.fill();else if(J==="water"){let Re=we.createRadialGradient(26,24,4,32,32,22);Re.addColorStop(0,"rgba(255,255,255,.95)"),Re.addColorStop(.55,"rgba(164,224,248,.85)"),Re.addColorStop(1,"rgba(130,206,242,0)"),we.fillStyle=Re,we.beginPath(),we.arc(32,32,22,0,Math.PI*2),we.fill()}else if(J==="sparkle"){we.fillStyle="#fff3b8",we.beginPath();for(let Re=0;Re<8;Re++){let w=Re%2===0?26:9,q=Re*Math.PI/4,K=32+Math.cos(q)*w,ie=32+Math.sin(q)*w;Re===0?we.moveTo(K,ie):we.lineTo(K,ie)}we.closePath(),we.fill()}else we.fillStyle="#ffffff",we.beginPath(),we.moveTo(32,50),we.bezierCurveTo(10,36,10,14,24,14),we.bezierCurveTo(30,14,32,20,32,22),we.bezierCurveTo(32,20,34,14,40,14),we.bezierCurveTo(54,14,54,36,32,50),we.fill();let ze=new Ir(ve);return ze.colorSpace=Et,Bt[J]=ze,ze}let Rt=[];function xn(J,ve,we="#e3883e",ze=6){let Re=_n(J),w=performance.now();for(let q=0;q<ze;q++){if(Rt.length>=24){let xe=Rt.shift();yt.remove(xe.sprite),xe.sprite.material.dispose()}let K=new ya({map:Re,color:we,transparent:!0,opacity:.92,depthWrite:!1}),ie=new Vo(K),Y=J==="crumb"?.012+Math.random()*.009:J==="water"?.016+Math.random()*.011:J==="heart"?.034+Math.random()*.014:.022+Math.random()*.014;ie.scale.setScalar(Y),ie.position.copy(ve),ie.position.x+=(Math.random()-.5)*.045,ie.position.y+=(Math.random()-.5)*.025,ie.position.z+=(Math.random()-.5)*.045,yt.add(ie);let he=J==="crumb"||J==="water"?.1+Math.random()*.1:.14+Math.random()*.09,ge=J==="crumb"||J==="water"?-.52:-.04;Rt.push({sprite:ie,vx:(Math.random()-.5)*(J==="crumb"||J==="water"?.16:.08),vy:he,vz:(Math.random()-.5)*(J==="crumb"||J==="water"?.16:.08),gravity:ge,baseSize:Y,born:w,life:J==="crumb"||J==="water"?560:1050})}}function Cn(J,ve){for(let we=Rt.length-1;we>=0;we--){let ze=Rt[we],Re=(J-ze.born)/ze.life;if(Re>=1){yt.remove(ze.sprite),ze.sprite.material.dispose(),Rt.splice(we,1);continue}ze.vy+=ze.gravity*ve,ze.sprite.position.x+=ze.vx*ve,ze.sprite.position.y+=ze.vy*ve,ze.sprite.position.z+=ze.vz*ve;let w=Re<.18?Re/.18:1-(Re-.18)/.82;ze.sprite.material.opacity=Math.max(0,w*.92),ze.sprite.scale.setScalar(ze.baseSize*(1-Re*.35))}}function en(){let J=r.getBoundingClientRect();return!J.width||!J.height?null:(v.set(-.08,.31,.16).project(h),{x:J.left+(v.x+1)*J.width/2,y:J.top+(1-v.y)*J.height/2})}return new ResizeObserver(Ie).observe(e),Ie(),{renderer:l,world:c,camera:h,puppy:St,loadBreed:Zt,setBreedLighting:X,setDaylight:le,setBreedBowl:pt,itemPosition:V,foodTarget:Ue,animateFood:At,kitchen:f,pile:ke,setViewYaw:p,bowlScreenPosition:P,dogScreenPosition:en,pickCoat:T,hitBowlOrFloor:A,spawnParticles:xn,updateParticles:Cn,activeParticles:Rt}}async function sv(r,e){let t=new Ls,[n,i]=await Promise.all([t.loadAsync(En("lebombo-room.webp")).catch(()=>null),t.loadAsync(En("wood-floor.webp")).catch(()=>null)]);if(n){n.colorSpace=Et,n.anisotropy=4;let s=1.36,a=new gl(n,s,6.8,112);a.position.y=s,a.rotation.y=-3.03,a.material.toneMapped=!1,a.renderOrder=-1,r.add(a),e&&(e.room=a)}if(i){i.colorSpace=Et,i.wrapS=i.wrapT=Un,i.anisotropy=8,i.repeat.set(3.8/1.7,3.8/1.7);let s=new Ze(new ai(3.8,3.8),new Ht({map:i,color:"#dacbb3",transparent:!0,depthWrite:!1,toneMapped:!1}));s.material.onBeforeCompile=a=>{a.vertexShader=`varying vec2 floorPosition;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
floorPosition = position.xy;`),a.fragmentShader=`varying vec2 floorPosition;
`+a.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
diffuseColor.a *= 1.0 - smoothstep(0.63, 1.72, length(floorPosition));`)},s.rotation.x=-Math.PI/2,s.position.y=.002,s.renderOrder=-1,r.add(s),e&&(e.floor=s)}}function av(r){let e=new Image;return e.src=En("kitchen.webp"),e.decode().then(()=>{r.style.backgroundImage='url("'+e.src+'")'}).catch(()=>{})}function Tf(r,{presetFood:e=null,dog:t="bernese",clay:n=!1,meal:i=!1,onBiteSound:s}={}){let a=t==="retriever"?ci.duration:iv,o=r.querySelector("canvas"),l=r.querySelector(".plate"),c=matchMedia("(prefers-reduced-motion: reduce)"),h=null,d=null,u=!1,p=0,f=0,g=null,m=null,v=null,y=null,_=null,x=null,E=null,M=null,T=-1,A=null,P=null,U=-1,F=!1,z="retriever",B,O=!1,H,W=null,$=-1/0,te=0,ce=!1,Q=!1,Z=null,L={point:new S,target:new S,stroke:new S,strength:0,held:!1,startedAt:-1/0,releasedAt:-1/0,zone:"body"},ae=new S,pe=new S(.08,-1,-.4).normalize(),oe=new S;function C(){o.hidden=!0,l&&(l.hidden=!1),r.dataset.renderer="still",ce=!0}function R(b){W=null;let I=te?Math.min(.05,(b-te)/1e3):.016,X=g===null?null:(b-g)/1e3,le=v===null?null:(b-v)/1e3,j=y===null?null:(b-y)/1e3,ue=_===null?null:(b-_)/1e3,ee=x===null?null:(b-x)/1e3,se=E===null?null:(b-E)/1e3,_e=M===null?null:(b-M)/1e3,de=A===null?null:(b-A)/1e3,ye=P===null?null:(b-P)/1e3;if(le!==null&&le>1.1&&(v=null),j!==null&&j>1&&(y=null),ue!==null&&ue>.8&&(_=null),ee!==null&&ee>2.2&&(x=null),se!==null&&se>.7&&(E=null),_e!==null){if(_e>2.95)M=null,H.kitchen.setWater(0);else if(H.kitchen.setWater(_e<2.25?1:0),_e>=.48&&_e<=2.15){let Me=Math.floor((_e-.48)/.38);Me!==T&&(T=Me,c.matches||(oe.copy(H.kitchen.bowl),oe.y=H.kitchen.bowlFloor+.018,H.spawnParticles("water",oe,"#d6f1ff",4)))}}if(de!==null&&de>1.3&&(A=null),ye!==null)if(ye>2.25)P=null;else{let Me=Math.sin(ye*3.1);L.point.set(-.08+Me*.018,.28-Me*.025,.04+Me*.065),L.target.copy(L.point),L.stroke.set(0,-.35,-.94).normalize(),L.zone="head";let Ee=Math.floor(ye/.52);Ee!==U&&!c.matches&&(U=Ee,oe.set(-.08,.35,.06),H.spawnParticles("sparkle",oe,"#fff2ba",3))}let me=d===null?null:(b-d)/1e3;if(me!==null&&me>=3.25&&u&&(p=1,d=null,u=!1),Math.abs(p-f)>.001){let Me=p>f?1.65:2.2;f+=Math.sign(p-f)*Math.min(Math.abs(p-f),I*Me)}let be=L.held||b-L.releasedAt<720||P!==null,qe=v!==null||y!==null||_!==null||x!==null||E!==null||M!==null||A!==null||P!==null||Math.abs(p-f)>.001||(H?.activeParticles?.length??0)>0,Ie=!!h||be||qe||X!==null&&X<Ia||d!==null&&b-d<3400,et=!i||!c.matches;if(!Ie&&et&&b-$<30){k();return}te=b,$=b;let $e=h?(b-h.start)/1e3:null;L.point.lerp(L.target,.48),L.strength=P!==null?ur(b-P,0,220)*(1-ur(b-P,1750,2220)):ur(b-L.startedAt,0,135)*(L.held?1:1-ur(b-L.releasedAt,70,720));let ht={foodStyle:h?Du(h.name):null,reactionStyle:m,sneeze:le,burp:j,earFlick:ue,yawn:ee,sleep:f,sleepTap:se,drink:_e,wipe:de,comb:ye},re=B.pose(b/1e3,$e,me,c.matches,H.foodTarget(h),X,L,!1,ht)??0;if(H.kitchen.animate(me,re,c.matches),H.pile?.draw(b,c.matches),H.animateFood(h,$e,c.matches,B),H.updateParticles(b,I),s&&h?.piece&&h.gripped){for(let[Me,{close:Ee}]of ci.chews.entries()){let Ke=Ee+.04;h.lastSoundTime<Ke&&$e>=Ke&&$e-Ke<.16&&(s(h.name,Me),Du(h.name)==="crisp"&&!c.matches&&(B.mouthPosition(oe),H.spawnParticles("crumb",oe,"#f2d39c",5)))}h.lastSoundTime=$e}if(H.renderer.render(H.world,H.camera),$e!==null&&$e*1e3>=a){let Me=h;h=null,Me.piece&&(Me.gripped?H.pile.remove(Me.piece):Me.piece.eating=!1,Me.resolve(!!Me.gripped))}(Ie||et)&&k()}function k(){W===null&&B&&!Q&&!document.hidden&&(W=requestAnimationFrame(R))}function N(){$=-1/0,k()}function D(){W!==null&&cancelAnimationFrame(W),W=null}let G;try{H=rv(o,r,e,t,n,i,N),G=H.puppy.then(b=>{B=b,!Q&&(ce=!0,o.hidden=!1,l&&(l.hidden=!0),r.dataset.renderer="three",N())}).catch(C),o.addEventListener("webglcontextlost",b=>{b.preventDefault(),Q=!0,h?.piece&&(h.piece.mesh.visible=!0,h.resolve(!1),h=null),D(),C()}),o.addEventListener("webglcontextrestored",()=>{Q=!1,B&&(o.hidden=!1,l&&(l.hidden=!0),r.dataset.renderer="three",N())})}catch{C(),G=Promise.resolve()}return document.addEventListener("visibilitychange",()=>{if(i){let b=performance.now();document.hidden?Z=b:Z!==null&&(h?.piece&&(h.start+=b-Z),Z=null)}document.hidden?D():N()}),c.addEventListener("change",N),{ready:G,duration:a,isReady:()=>ce,async selectDog(b){if(b!=="retriever"&&b!=="shiba"&&b!=="black"||!i||!B||h||Q||O)return!1;O=!0;try{let I=await H.loadBreed(b);return Q?!1:(z=b,I.mesh.position.y=.01,H.world.remove(B.mesh),H.world.add(I.mesh),H.setBreedLighting(b),H.setBreedBowl(b),B=I,B.setMouthCrumbs?.(F),g=null,v=y=_=x=M=A=P=null,H.kitchen.setWater(0),L.held=!1,L.startedAt=L.releasedAt=-1/0,N(),!0)}catch{return!1}finally{O=!1}},bowlScreenPosition:()=>H?.bowlScreenPosition(),dogScreenPosition:()=>H?.dogScreenPosition(),setMouthCrumbs(b,I="#e8a84a"){F=!!b,B?.setMouthCrumbs?.(F,I),N()},hasMouthCrumbs:()=>F,startDrink(){return!B||Q||p>.5||d!==null||h||M!==null?!1:(M=performance.now(),T=-1,H.kitchen.setWater(1),H.kitchen.nudgeBowl(.55),N(),!0)},wipeMouth(){return!B||Q||p>.5||d!==null||h?!1:(A=performance.now(),F=!1,B.setMouthCrumbs?.(!1),c.matches||(B.mouthPosition(oe),oe.z+=.015,H.spawnParticles("sparkle",oe,"#fff6c4",8)),N(),!0)},startComb(){return!B||Q||p>.5||d!==null||h?!1:(P=performance.now(),U=-1,N(),!0)},touchDog(b,I){if(!i||!B||Q)return null;let X=H.pickCoat(B.mesh,b,I,z);return X?(L.held?(ae.subVectors(X.point,L.target),ae.lengthSq()>8e-6&&L.stroke.lerp(ae.normalize(),.65)):(L.startedAt=performance.now(),L.held=!0,L.point.copy(X.point),L.stroke.copy(pe)),L.zone=X.zone,L.target.copy(X.point),N(),X.zone):null},releaseDog(){L.held&&(L.held=!1,L.releasedAt=performance.now(),N())},tapStage(b,I){return!i||!H||Q?null:H.hitBowlOrFloor(b,I)},nudgeBowl(b=1){!H||Q||(H.kitchen.nudgeBowl(b),N())},cheer(b="soft",I="#d9635f"){g=performance.now(),m=b,B&&!c.matches&&(B.mouthPosition(oe),oe.y+=.065,b==="meat"?H.spawnParticles("heart",oe,I,5):b==="tangy"?H.spawnParticles("sparkle",oe,"#ffe694",5):H.spawnParticles("heart",oe,I,2)),N()},triggerSneeze(){return!B||Q||p>.5||h?!1:(v=performance.now(),c.matches||(B.mouthPosition(oe),oe.z+=.02,H.spawnParticles("sparkle",oe,"#fff2ba",6)),N(),!0)},triggerBurp(){return!B||Q||p>.5?!1:(y=performance.now(),c.matches||(B.mouthPosition(oe),oe.y+=.04,H.spawnParticles("sparkle",oe,"#ffd9a8",4)),N(),!0)},triggerEarFlick(){return!B||Q||p>.5||h?!1:(_=performance.now(),N(),!0)},triggerYawn(){return!B||Q||p>.5||h?!1:(x=performance.now(),N(),!0)},triggerSleepTap(){return!B||Q?!1:(E=performance.now(),N(),!0)},setDaylight(b){!H||Q||(H.setDaylight(b),N())},startBedtime(){Q||(h=null,d=performance.now(),u=!0,N())},setSleeping(b,I=!1){u=!1,d=null,p=b?1:0,I&&(f=p),b&&(h=null,L.held=!1),N()},wakeUp(){u=!1,d=null,p=0,v=y=_=x=E=null,H?.setDaylight(0),N()},setViewYaw(b){!i||!H||Q||(H.setViewYaw(b),N())},addFood(b){return Q||p>.5||d!==null||!H?.pile?.add(b,performance.now())?!1:(H.kitchen.nudgeBowl(.65),N(),!0)},undoFood(){let b=H?.pile,I=b?.next();return!I||Q?null:(b.remove(I),N(),I.name)},bowlSize:()=>H?.pile?.size()??0,nextFood:()=>H?.pile?.next()?.name??null,eatNext(){let b=H?.pile?.next();return!b||h||Q||p>.5||d!==null?Promise.resolve(!1):(b.eating=!0,new Promise(I=>{let X=Math.max(performance.now(),H.pile.settledAt(b));h={name:b.name,piece:b,start:X,resolve:I,lastSoundTime:-1/0},N()}))},feed(b,I){e||H?.itemPosition(I),h={name:b,start:performance.now()},N()},goodbye(){h=null,d=performance.now(),N()},reset(){h=null,d=null,N()}}}var Af="golden-retriever-muted",ov=9,lv=.32,cv=.27,hv=[1,.73,.48];function Rf(){let r=window.AudioContext||window.webkitAudioContext,e=!1,t,n,i,s=null,a=new Map;try{e=localStorage.getItem(Af)==="1"}catch{}if(r)for(let[u,p]of[["crisp","dog-chew-crisp.mp3"],["soft","dog-chew-soft.mp3"],["bark","dog-bark.mp3"],["goodbye","goodbye.mp3"]]){let f=fetch(En(p)).then(g=>g.ok?g.arrayBuffer():null).catch(()=>null);a.set(u,{encoded:f,buffer:null,next:0})}function o(){n&&(n.gain.value=e||document.hidden?0:.72)}function l(){if(!t||s)return s;let u=Math.floor(t.sampleRate*.6),p=t.createBuffer(1,u,t.sampleRate),f=p.getChannelData(0);for(let g=0;g<u;g++)f[g]=Math.random()*2-1;return s=p,p}function c(){if(!(!r||e))try{if(!t){t=new r,n=t.createGain(),n.connect(t.destination),i=t.createGain(),i.gain.value=.65,i.connect(n),o();for(let u of a.values())u.encoded.then(p=>p&&t.decodeAudioData(p)).then(p=>{u.buffer=p}).catch(()=>{})}t.state!=="running"&&t.resume().catch(()=>{})}catch{}}function h(){return!e&&!document.hidden&&t&&t.state==="running"&&n}function d(u){return u==="shiba"?1.16:u==="black"?.92:1}return document.addEventListener("visibilitychange",o),{isMuted:()=>e,getContext:()=>t,getBgmBus:()=>i,toggle(){e=!e,o();try{localStorage.setItem(Af,e?"1":"0")}catch{}c()},unlock:c,play(u,p){let f=a.get(Ef(u)?"crisp":"soft");if(!h()||!f?.buffer)return;let g=t.createBufferSource(),m=t.createGain();g.buffer=f.buffer,m.gain.value=hv[p]??.6,g.connect(m).connect(n),g.start(0,f.next*lv,cv),f.next=(f.next+1)%ov},bark(u="retriever"){let p=a.get("bark");if(!h()||!p?.buffer)return;let f=t.createBufferSource(),g=t.createGain();f.buffer=p.buffer;let m=u==="shiba"?1.18:u==="black"?.9:.96;f.playbackRate.value=m*(.96+Math.random()*.08),g.gain.value=.54,f.connect(g).connect(n),f.start(0)},goodbye(){let u=a.get("goodbye");if(!h()||!u?.buffer)return;let p=t.createBufferSource(),f=t.createGain();p.buffer=u.buffer,f.gain.value=.88,p.connect(f).connect(n),p.start(0)},bowlTap(u=!1){if(!h())return;let p=t.currentTime,f=t.createOscillator(),g=t.createOscillator(),m=t.createGain();f.type="sine",g.type="triangle";let v=u?620+Math.random()*55:790+Math.random()*60;f.frequency.setValueAtTime(v,p),f.frequency.exponentialRampToValueAtTime(v*.86,p+.11),g.frequency.setValueAtTime(v*2.15,p),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(u?.1:.15,p+.006),m.gain.exponentialRampToValueAtTime(1e-4,p+.14),f.connect(m),g.connect(m),m.connect(n),f.start(p),g.start(p),f.stop(p+.15),g.stop(p+.15)},floorTap(){if(!h())return;let u=t.currentTime,p=t.createOscillator(),f=t.createGain();p.type="triangle",p.frequency.setValueAtTime(175+Math.random()*20,u),p.frequency.exponentialRampToValueAtTime(78,u+.09),f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(.14,u+.005),f.gain.exponentialRampToValueAtTime(1e-4,u+.1),p.connect(f).connect(n),p.start(u),p.stop(u+.11)},sneeze(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createOscillator(),m=t.createGain();g.type="sine",g.frequency.setValueAtTime(360*f,p),g.frequency.exponentialRampToValueAtTime(580*f,p+.14),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(.06,p+.05),m.gain.exponentialRampToValueAtTime(1e-4,p+.16),g.connect(m).connect(n),g.start(p),g.stop(p+.17);let v=p+.23,y=t.createBufferSource();y.buffer=l();let _=t.createBiquadFilter();_.type="bandpass",_.frequency.setValueAtTime(2400*f,v),_.frequency.exponentialRampToValueAtTime(950*f,v+.16),_.Q.value=2.2;let x=t.createGain();x.gain.setValueAtTime(1e-4,v),x.gain.linearRampToValueAtTime(.24,v+.018),x.gain.exponentialRampToValueAtTime(1e-4,v+.18),y.connect(_).connect(x).connect(n),y.start(v,0,.2);let E=t.createOscillator(),M=t.createGain();E.type="sine",E.frequency.setValueAtTime(640*f,v),E.frequency.exponentialRampToValueAtTime(280*f,v+.12),M.gain.setValueAtTime(1e-4,v),M.gain.linearRampToValueAtTime(.09,v+.015),M.gain.exponentialRampToValueAtTime(1e-4,v+.13),E.connect(M).connect(n),E.start(v),E.stop(v+.14)},burp(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createOscillator(),m=t.createGain();g.type="sine",g.frequency.setValueAtTime(210*f,p),g.frequency.exponentialRampToValueAtTime(410*f,p+.075),g.frequency.exponentialRampToValueAtTime(260*f,p+.15),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(.14,p+.022),m.gain.exponentialRampToValueAtTime(1e-4,p+.17),g.connect(m).connect(n),g.start(p),g.stop(p+.18)},purr(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createOscillator(),m=t.createGain();g.type="sine",g.frequency.setValueAtTime(260*f,p),g.frequency.exponentialRampToValueAtTime(340*f,p+.12),g.frequency.exponentialRampToValueAtTime(240*f,p+.34),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(.065,p+.06),m.gain.exponentialRampToValueAtTime(1e-4,p+.36),g.connect(m).connect(n),g.start(p),g.stop(p+.38)},yawn(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createOscillator(),m=t.createGain();g.type="sine",g.frequency.setValueAtTime(380*f,p),g.frequency.exponentialRampToValueAtTime(460*f,p+.22),g.frequency.exponentialRampToValueAtTime(210*f,p+.85),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(.075,p+.16),m.gain.exponentialRampToValueAtTime(1e-4,p+.9),g.connect(m).connect(n),g.start(p),g.stop(p+.92)},snore(u="retriever"){if(!h())return;let p=t.currentTime,f=d(u),g=t.createBufferSource();g.buffer=l();let m=t.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(380*f,p);let v=t.createGain();v.gain.setValueAtTime(1e-4,p),v.gain.linearRampToValueAtTime(.065,p+.2),v.gain.exponentialRampToValueAtTime(1e-4,p+.55),g.connect(m).connect(v).connect(n),g.start(p,0,.58)},lapWater(){if(!h())return;let u=t.currentTime,p=t.createOscillator(),f=t.createGain();p.type="sine";let g=360+Math.random()*110;p.frequency.setValueAtTime(g,u),p.frequency.exponentialRampToValueAtTime(g*1.65,u+.075),f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(.11,u+.018),f.gain.exponentialRampToValueAtTime(1e-4,u+.11),p.connect(f).connect(n),p.start(u),p.stop(u+.12)},wipe(){if(!h())return;let u=t.currentTime,p=t.createBufferSource();p.buffer=l();let f=t.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(1100,u),f.frequency.exponentialRampToValueAtTime(1850,u+.18),f.Q.value=1.6;let g=t.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.linearRampToValueAtTime(.09,u+.04),g.gain.exponentialRampToValueAtTime(1e-4,u+.22),p.connect(f).connect(g).connect(n),p.start(u,0,.24);let m=t.createOscillator(),v=t.createGain();m.type="sine",m.frequency.setValueAtTime(880,u+.08),m.frequency.exponentialRampToValueAtTime(1174.66,u+.22),v.gain.setValueAtTime(1e-4,u+.08),v.gain.linearRampToValueAtTime(.06,u+.11),v.gain.exponentialRampToValueAtTime(1e-4,u+.3),m.connect(v).connect(n),m.start(u+.08),m.stop(u+.32)},brush(){if(!h())return;let u=t.currentTime,p=t.createBufferSource();p.buffer=l();let f=t.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(1400,u),f.frequency.exponentialRampToValueAtTime(780,u+.24),f.Q.value=1.3;let g=t.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.linearRampToValueAtTime(.085,u+.05),g.gain.exponentialRampToValueAtTime(1e-4,u+.26),p.connect(f).connect(g).connect(n),p.start(u,0,.28)}}}var Cf="doggy-feed-session-v1",uv={mode:"unlimited",minutes:5,bitesLimit:5,startedAt:0,endsAt:0,bitesEaten:0,sleeping:!1};function Ba(r,e,t){return Math.max(e,Math.min(t,r))}function Pf(){let r={...uv};function e(){try{let l=localStorage.getItem(Cf);if(!l)return;let c=JSON.parse(l);c&&typeof c=="object"&&(r={mode:c.mode==="time"||c.mode==="bites"?c.mode:"unlimited",minutes:Ba(Number(c.minutes)||5,1,60),bitesLimit:Ba(Number(c.bitesLimit)||5,1,20),startedAt:Number(c.startedAt)||0,endsAt:Number(c.endsAt)||0,bitesEaten:Math.max(0,Number(c.bitesEaten)||0),sleeping:!!c.sleeping})}catch{}}function t(){try{localStorage.setItem(Cf,JSON.stringify(r))}catch{}}e();function n({mode:l,minutes:c,bitesLimit:h}={}){let d=l==="time"||l==="bites"?l:"unlimited",u=Ba(Number(c??r.minutes)||5,1,60),p=Ba(Number(h??r.bitesLimit)||5,1,20),f=Date.now();return r={mode:d,minutes:u,bitesLimit:p,startedAt:f,endsAt:d==="time"?f+u*6e4:0,bitesEaten:0,sleeping:!1},t(),o(f)}function i(){let l=Date.now();return r.sleeping=!1,r.bitesEaten=0,r.startedAt=l,r.endsAt=r.mode==="time"?l+r.minutes*6e4:0,t(),o(l)}function s(){return r.sleeping=!0,t(),o()}function a(){return r.bitesEaten+=1,t(),o()}function o(l=Date.now()){if(r.sleeping)return{...r,remainingMs:0,bitesLeft:0,dusk:1,due:!0,sleepyWarning:!1};if(r.mode==="time"){let c=Math.max(6e4,r.minutes*6e4),h=r.endsAt||l+c,d=Math.max(0,h-l),u=Math.min(6e4,c*.45),p=d>=u?0:Ba(1-d/u,0,1)*.78;return{...r,remainingMs:d,bitesLeft:1/0,dusk:p,due:d<=0,sleepyWarning:d>0&&d<=Math.min(45e3,u)}}if(r.mode==="bites"){let c=Math.max(0,r.bitesLimit-r.bitesEaten),h=0;return c<=0?h=.78:c===1?h=.52:c===2&&r.bitesLimit>=3&&(h=.24),{...r,remainingMs:1/0,bitesLeft:c,dusk:h,due:c<=0,sleepyWarning:c===1}}return{...r,remainingMs:1/0,bitesLeft:1/0,dusk:0,due:!1,sleepyWarning:!1}}return{snapshot:o,configure:n,wakeUp:i,markSleeping:s,recordBite:a}}var Uf="doggy-feed-lang-v1",If="doggy-feed-voice-v1",Ou=[{id:"zh",label:"\u4E2D\u6587",speechLang:"zh-CN"},{id:"en",label:"English",speechLang:"en-US"},{id:"ja",label:"\u65E5\u672C\u8A9E",speechLang:"ja-JP"}],Lf={carrot:{zh:"\u80E1\u841D\u535C",en:"Carrot",ja:"\u306B\u3093\u3058\u3093"},chicken:{zh:"\u719F\u9E21\u8089",en:"Chicken",ja:"\u3068\u308A\u306B\u304F"},blueberry:{zh:"\u84DD\u8393",en:"Blueberry",ja:"\u30D6\u30EB\u30FC\u30D9\u30EA\u30FC"},broccoli:{zh:"\u897F\u5170\u82B1",en:"Broccoli",ja:"\u30D6\u30ED\u30C3\u30B3\u30EA\u30FC"},kibble:{zh:"\u72D7\u7CAE",en:"Kibble",ja:"\u30C9\u30C3\u30B0\u30D5\u30FC\u30C9"},pumpkin:{zh:"\u719F\u5357\u74DC",en:"Pumpkin",ja:"\u304B\u307C\u3061\u3083"},strawberry:{zh:"\u8349\u8393",en:"Strawberry",ja:"\u3044\u3061\u3054"},cucumber:{zh:"\u9EC4\u74DC",en:"Cucumber",ja:"\u304D\u3085\u3046\u308A"},apple:{zh:"\u53BB\u6838\u82F9\u679C",en:"Apple",ja:"\u308A\u3093\u3054"},steak:{zh:"\u53BB\u9AA8\u719F\u725B\u8089",en:"Beef",ja:"\u304E\u3085\u3046\u306B\u304F"},sweetpotato:{zh:"\u719F\u7EA2\u85AF",en:"Sweet Potato",ja:"\u3055\u3064\u307E\u3044\u3082"},greenbean:{zh:"\u719F\u56DB\u5B63\u8C46",en:"Green Bean",ja:"\u3044\u3093\u3052\u3093"},radish:{zh:"\u767D\u841D\u535C",en:"Radish",ja:"\u3060\u3044\u3053\u3093"},pork:{zh:"\u53BB\u9AA8\u719F\u732A\u8089",en:"Pork",ja:"\u3076\u305F\u306B\u304F"},rice:{zh:"\u767D\u7C73\u996D",en:"Rice",ja:"\u3054\u306F\u3093"},lamb:{zh:"\u53BB\u9AA8\u719F\u7F8A\u8089",en:"Lamb",ja:"\u30E9\u30E0\u306B\u304F"}},Nf={water:{zh:"\u559D\u6C34\u5566",en:"Water",ja:"\u304A\u307F\u305A"},towel:{zh:"\u64E6\u64E6\u5634",en:"Wipe clean",ja:"\u304D\u308C\u3044\u306B\u3075\u3053\u3046"},comb:{zh:"\u68B3\u68B3\u6BDB",en:"Brush fur",ja:"\u30D6\u30E9\u30C3\u30B7\u30F3\u30B0"},goodbye:{zh:"\u6211\u5403\u9971\u5566\uFF0C\u5929\u9ED1\u8981\u53BB\u7761\u89C9\u89C9\u54AF\uFF0C\u62DC\u62DC\uFF01",en:"All full! Time for sleepy time. Bye-bye!",ja:"\u304A\u306A\u304B\u3044\u3063\u3071\u3044\u3002\u3082\u3046\u306D\u308B\u3058\u304B\u3093\u3060\u3088\u3001\u30D0\u30A4\u30D0\u30A4\uFF01"}},Ml={zh:{appTitle:"\u72D7\u72D7\u7684\u5C0F\u9910\u5385",parentTitle:"\u5BB6\u957F\u8BBE\u7F6E",parentClose:"\u5173\u95ED\u5BB6\u957F\u8BBE\u7F6E",timerHeading:"\u665A\u5B89\u5B9A\u65F6\uFF08\u5230\u70B9\u72D7\u72D7\u6325\u624B\u7761\u89C9\uFF09",audioHeading:"\u58F0\u97F3\u3001\u97F3\u4E50\u4E0E\u89C6\u89D2",langHeading:"\u8BED\u8A00\u4E0E\u98DF\u7269\u8BED\u97F3\u542F\u8499",voiceOn:"\u{1F5E3}\uFE0F \u98DF\u7269\u8BFB\u97F3\uFF1A\u5F00\u542F",voiceOff:"\u{1F5E3}\uFE0F \u98DF\u7269\u8BFB\u97F3\uFF1A\u5173\u95ED",bgmOn:"\u{1F3B5} \u8F7B\u67D4\u80CC\u666F\u97F3\u4E50\uFF1A\u5F00\u542F",bgmOff:"\u{1F3B5} \u8F7B\u67D4\u80CC\u666F\u97F3\u4E50\uFF1A\u5173\u95ED",soundOn:"\u{1F50A} \u97F3\u6548\u5F00\u542F",soundOff:"\u{1F507} \u5DF2\u9759\u97F3",resetView:"\u21B6 \u8F6C\u56DE\u521D\u59CB\u89C6\u89D2",wakeDog:"\u2600\uFE0F \u53EB\u9192\u72D7\u72D7\uFF08\u5F00\u59CB\u65B0\u4E00\u8F6E\uFF09",restartTimer:"\u{1F504} \u91CD\u65B0\u5F00\u59CB\u672C\u8F6E\u8BA1\u65F6",demoGoodbye:"\u{1F319} \u7ACB\u5373\u6F14\u793A\u665A\u5B89\u544A\u522B",safetyNote:"\u771F\u72D7\u72D7\u5403\u4EC0\u4E48\uFF0C\u5148\u95EE\u95EE\u5927\u4EBA\u3002",presets:{unlimited:"\u4E0D\u9650\u65F6","time-1":"1 \u5206\u949F\u4F53\u9A8C","time-3":"3 \u5206\u949F","time-5":"5 \u5206\u949F","time-10":"10 \u5206\u949F","time-15":"15 \u5206\u949F","bites-5":"\u5403 5 \u53E3\u544A\u522B"},statusSleeping:"\u72D7\u72D7\u5DF2\u7ECF\u76D6\u88AB\u7761\u7740\u5566\uFF0C\u70B9\u4E0B\u65B9\u6309\u94AE\u53EF\u53EB\u9192\u5F00\u59CB\u65B0\u4E00\u8F6E\u3002",statusUnlimited:"\u5F53\u524D\u4E0D\u9650\u65F6\uFF0C\u5B9D\u5B9D\u53EF\u4EE5\u81EA\u7531\u63A2\u7D22\u5582\u98DF",statusTime:(r,e)=>`\u8DDD\u79BB\u665A\u5B89\u544A\u522B\u8FD8\u6709 ${r} \u5206 ${e} \u79D2`,statusBites:r=>`\u518D\u5403 ${r} \u53E3\u540E\uFF0C\u72D7\u72D7\u4F1A\u6325\u624B\u665A\u5B89\u7761\u89C9`},en:{appTitle:"Puppy Kitchen",parentTitle:"Parent Settings",parentClose:"Close Parent Settings",timerHeading:"Bedtime Timer (Wave & Sleep)",audioHeading:"Sound, Music & Camera",langHeading:"Language & Spoken Food Names",voiceOn:"\u{1F5E3}\uFE0F Food Voice: On",voiceOff:"\u{1F5E3}\uFE0F Food Voice: Off",bgmOn:"\u{1F3B5} Gentle Music: On",bgmOff:"\u{1F3B5} Gentle Music: Off",soundOn:"\u{1F50A} Sound On",soundOff:"\u{1F507} Muted",resetView:"\u21B6 Reset View",wakeDog:"\u2600\uFE0F Wake Puppy (New Round)",restartTimer:"\u{1F504} Restart Timer",demoGoodbye:"\u{1F319} Preview Bedtime Wave",safetyNote:"Always ask a grown-up before feeding real dogs.",presets:{unlimited:"No Limit","time-1":"1 min Demo","time-3":"3 min","time-5":"5 min","time-10":"10 min","time-15":"15 min","bites-5":"5 Bites"},statusSleeping:"Puppy is fast asleep. Tap below to wake up for a new session.",statusUnlimited:"No timer set. Free open-ended play.",statusTime:(r,e)=>`Bedtime wave in ${r}:${e}`,statusBites:r=>`${r} more bite${r===1?"":"s"} until bedtime wave`},ja:{appTitle:"\u308F\u3093\u3061\u3083\u3093\u306E\u30EC\u30B9\u30C8\u30E9\u30F3",parentTitle:"\u4FDD\u8B77\u8005\u8A2D\u5B9A",parentClose:"\u4FDD\u8B77\u8005\u8A2D\u5B9A\u3092\u9589\u3058\u308B",timerHeading:"\u304A\u3084\u3059\u307F\u30BF\u30A4\u30DE\u30FC\uFF08\u30D0\u30A4\u30D0\u30A4\u3057\u3066\u306D\u3093\u306D\uFF09",audioHeading:"\u97F3\u30FBBGM\u30FB\u30AB\u30E1\u30E9",langHeading:"\u8A00\u8A9E\u3068\u305F\u3079\u3082\u306E\u8AAD\u307F\u4E0A\u3052",voiceOn:"\u{1F5E3}\uFE0F \u305F\u3079\u3082\u306E\u97F3\u58F0\uFF1A\u30AA\u30F3",voiceOff:"\u{1F5E3}\uFE0F \u305F\u3079\u3082\u306E\u97F3\u58F0\uFF1A\u30AA\u30D5",bgmOn:"\u{1F3B5} \u3084\u3055\u3057\u3044BGM\uFF1A\u30AA\u30F3",bgmOff:"\u{1F3B5} \u3084\u3055\u3057\u3044BGM\uFF1A\u30AA\u30D5",soundOn:"\u{1F50A} \u52B9\u679C\u97F3\u30AA\u30F3",soundOff:"\u{1F507} \u30DF\u30E5\u30FC\u30C8\u4E2D",resetView:"\u21B6 \u8996\u70B9\u3092\u30EA\u30BB\u30C3\u30C8",wakeDog:"\u2600\uFE0F \u308F\u3093\u3061\u3083\u3093\u3092\u8D77\u3053\u3059",restartTimer:"\u{1F504} \u30BF\u30A4\u30DE\u30FC\u3092\u3084\u308A\u76F4\u3059",demoGoodbye:"\u{1F319} \u304A\u3084\u3059\u307F\u6F14\u51FA\u3092\u8A66\u3059",safetyNote:"\u672C\u7269\u306E\u72AC\u306B\u3042\u3052\u308B\u98DF\u3079\u7269\u306F\u3001\u5FC5\u305A\u5927\u4EBA\u306B\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002",presets:{unlimited:"\u5236\u9650\u306A\u3057","time-1":"1\u5206\u30C6\u30B9\u30C8","time-3":"3\u5206","time-5":"5\u5206","time-10":"10\u5206","time-15":"15\u5206","bites-5":"5\u53E3\u3067\u304A\u3084\u3059\u307F"},statusSleeping:"\u308F\u3093\u3061\u3083\u3093\u306F\u3050\u3063\u3059\u308A\u7720\u3063\u3066\u3044\u307E\u3059\u3002\u4E0B\u306E\u30DC\u30BF\u30F3\u3067\u8D77\u3053\u305B\u307E\u3059\u3002",statusUnlimited:"\u30BF\u30A4\u30DE\u30FC\u306A\u3057\u30FB\u81EA\u7531\u306B\u904A\u3079\u307E\u3059",statusTime:(r,e)=>`\u304A\u3084\u3059\u307F\u307E\u3067 \u3042\u3068 ${r}\u5206${e}\u79D2`,statusBites:r=>`\u3042\u3068 ${r}\u53E3 \u3067\u304A\u3084\u3059\u307F\u30D0\u30A4\u30D0\u30A4\u3057\u307E\u3059`}};function dv(){try{let e=localStorage.getItem(Uf);if(e&&Ml[e])return e}catch{}let r=(navigator.language||"zh").toLowerCase();return r.startsWith("ja")?"ja":r.startsWith("en")?"en":"zh"}function Df(){let r=dv(),e=!0;try{localStorage.getItem(If)==="0"&&(e=!1)}catch{}let t=new Set;function n(){for(let a of t)a(r,e)}function i(a=r){return Ou.find(o=>o.id===a)?.speechLang??"zh-CN"}function s(a){if(!(!e||!a||typeof speechSynthesis>"u"))try{speechSynthesis.cancel();let o=new SpeechSynthesisUtterance(a),l=i(r);o.lang=l,o.rate=r==="zh"?.92:.9,o.pitch=1.08,o.volume=.88;let c=speechSynthesis.getVoices?.()??[],h=l.slice(0,2).toLowerCase(),d=c.find(u=>u.lang?.toLowerCase().startsWith(h)&&!u.name?.toLowerCase().includes("compact"))??c.find(u=>u.lang?.toLowerCase().startsWith(h));d&&(o.voice=d),speechSynthesis.speak(o)}catch{}}return{getLang:()=>r,setLang(a){if(!(!Ml[a]||a===r)){r=a;try{localStorage.setItem(Uf,r)}catch{}document.documentElement.lang=r==="zh"?"zh-Hans":r,document.title=Ml[r].appTitle,n()}},isVoiceEnabled:()=>e,toggleVoice(){e=!e;try{localStorage.setItem(If,e?"1":"0")}catch{}if(!e)try{speechSynthesis?.cancel()}catch{}n()},strings:()=>Ml[r],foodName:a=>Lf[a]?.[r]??a,speakFood(a){s(Lf[a]?.[r])},speakCare(a){s(Nf[a]?.[r])},speakGoodbye(){s(Nf.goodbye[r])},onChange(a){return t.add(a),()=>t.delete(a)}}}var Of=2500,Bu=2*Math.PI*19,pv=[{id:"unlimited",mode:"unlimited"},{id:"time-1",mode:"time",minutes:1},{id:"time-3",mode:"time",minutes:3},{id:"time-5",mode:"time",minutes:5},{id:"time-10",mode:"time",minutes:10},{id:"time-15",mode:"time",minutes:15},{id:"bites-5",mode:"bites",bitesLimit:5}];function fv(r){return r.mode==="time"?`time-${r.minutes}`:r.mode==="bites"?`bites-${r.bitesLimit}`:"unlimited"}function mv(r,e){if(r.sleeping)return e.statusSleeping;if(r.mode==="time"){let t=Math.ceil(r.remainingMs/1e3),n=Math.floor(t/60),i=String(t%60).padStart(2,"0");return e.statusTime(n,i)}return r.mode==="bites"?e.statusBites(r.bitesLeft):e.statusUnlimited}function Bf({trigger:r,modal:e,timer:t,sound:n,bgm:i,i18n:s,onResetView:a,onWakeUp:o,onDemoGoodbye:l,onConfigChange:c}){let h=r.querySelector(".hold-ring-progress"),d=e.querySelector("#parent-modal-title"),u=e.querySelector("#parent-close"),p=e.querySelector("#parent-timer-heading"),f=e.querySelector("#parent-audio-heading"),g=e.querySelector("#parent-lang-heading"),m=e.querySelector("#parent-safety-note"),v=e.querySelector("#timer-presets"),y=e.querySelector("#lang-picker"),_=e.querySelector("#parent-timer-status"),x=e.querySelector("#parent-wake-dog"),E=e.querySelector("#parent-demo-goodbye"),M=e.querySelector("#toggle-sound"),T=e.querySelector("#toggle-bgm"),A=e.querySelector("#toggle-voice"),P=e.querySelector("#reset-view");h&&(h.style.strokeDasharray=String(Bu),h.style.strokeDashoffset=String(Bu));let U=null,F=null,z=0,B=null,O=[],H=[];for(let L of pv){let ae=document.createElement("button");ae.type="button",ae.className="preset-btn",ae.dataset.preset=L.id,ae.addEventListener("click",()=>{let pe=t.configure(L);W(),c?.(pe)}),v.append(ae),O.push(ae)}for(let L of Ou){let ae=document.createElement("button");ae.type="button",ae.className="preset-btn",ae.dataset.lang=L.id,ae.textContent=L.label,ae.addEventListener("click",()=>{s.setLang(L.id),W()}),y.append(ae),H.push(ae)}function W(){let L=s.strings(),ae=t.snapshot(),pe=fv(ae),oe=s.getLang();d&&(d.textContent=L.parentTitle),u.setAttribute("aria-label",L.parentClose),p&&(p.textContent=L.timerHeading),f&&(f.textContent=L.audioHeading),g&&(g.textContent=L.langHeading),m&&(m.textContent=L.safetyNote);for(let N of O)N.textContent=L.presets[N.dataset.preset]??N.dataset.preset,N.setAttribute("aria-pressed",String(N.dataset.preset===pe));for(let N of H)N.setAttribute("aria-pressed",String(N.dataset.lang===oe));_.textContent=mv(ae,L),x.hidden=!ae.sleeping&&ae.mode==="unlimited",x.textContent=ae.sleeping?L.wakeDog:L.restartTimer,E.hidden=ae.sleeping,E.textContent=L.demoGoodbye,P.textContent=L.resetView;let C=n.isMuted();M.setAttribute("aria-pressed",String(C)),M.textContent=C?L.soundOff:L.soundOn;let R=i.isEnabled();T.setAttribute("aria-pressed",String(R)),T.textContent=R?L.bgmOn:L.bgmOff;let k=s.isVoiceEnabled();A.setAttribute("aria-pressed",String(k)),A.textContent=k?L.voiceOn:L.voiceOff}function $(L){if(!h)return;let ae=Math.max(0,Math.min(1,L));h.style.strokeDashoffset=String(Bu*(1-ae))}function te(L=!1){F!==null&&cancelAnimationFrame(F),F=null;let ae=U!==null;U=null,r.classList.remove("holding"),$(0),L&&ae&&(r.classList.remove("nudge"),r.offsetWidth,r.classList.add("nudge"))}function ce(){te(!1),W(),e.hidden=!1,clearInterval(B),B=setInterval(W,1e3),u.focus()}function Q(){e.hidden=!0,clearInterval(B),B=null}function Z(L){if(U===null)return;let ae=(L-z)/Of;if($(ae),ae>=1){ce();return}F=requestAnimationFrame(Z)}r.addEventListener("pointerdown",L=>{!L.isPrimary||L.button!==0||!e.hidden||(L.preventDefault(),L.stopPropagation(),U=L.pointerId,z=performance.now(),r.setPointerCapture(L.pointerId),r.classList.add("holding"),F=requestAnimationFrame(Z))});for(let L of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(L,ae=>{if(U!==ae.pointerId)return;let pe=performance.now()-z;te(pe<Of&&pe>40)});return r.addEventListener("contextmenu",L=>L.preventDefault()),r.addEventListener("keydown",L=>{(L.key==="Enter"||L.key===" ")&&!L.repeat&&e.hidden&&(L.preventDefault(),U="key",z=performance.now(),r.classList.add("holding"),F=requestAnimationFrame(Z))}),r.addEventListener("keyup",L=>{U==="key"&&(L.key==="Enter"||L.key===" ")&&te(!0)}),u.addEventListener("click",Q),e.addEventListener("click",L=>{L.target===e&&Q()}),document.addEventListener("keydown",L=>{L.key==="Escape"&&!e.hidden&&Q()}),M.addEventListener("click",()=>{n.toggle(),W()}),T.addEventListener("click",()=>{n.unlock(),i.toggle(),W()}),A.addEventListener("click",()=>{s.toggleVoice(),W()}),P.addEventListener("click",()=>{a?.(),Q()}),x.addEventListener("click",()=>{let L=t.wakeUp();W(),o?.(L),Q()}),E.addEventListener("click",()=>{Q(),l?.()}),s.onChange(W),W(),{isOpen:()=>!e.hidden,refresh:W,setResetViewVisible(L){P.hidden=!L}}}var Ff="doggy-feed-bgm-v1",gv=[[261.63,329.63,392,523.25,392,329.63],[220,261.63,329.63,440,329.63,261.63],[174.61,220,261.63,349.23,261.63,220],[196,246.94,293.66,392,293.66,246.94]],vv=[[261.63,329.63,392,329.63],[220,261.63,329.63,261.63],[174.61,220,261.63,220],[196,293.66,329.63,261.63]];function zf(r){let e=!0;try{localStorage.getItem(Ff)==="0"&&(e=!1)}catch{}let t=0,n=!1,i=0,s=null,a=!1;function o(){if(clearTimeout(s),!a||!e)return;let c=t>.35||n;s=setTimeout(()=>{l(),o()},n?1150:c?780:540)}function l(){if(!e||document.hidden||r.isMuted())return;let c=r.getContext?.(),h=r.getBgmBus?.();if(!c||!h||c.state!=="running")return;let d=t>.35||n,u=d?vv:gv,p=u[0].length,f=Math.floor(i/p)%u.length,g=i%p;i+=1;let m=u[f][g],v=c.currentTime,y=c.createOscillator(),_=c.createOscillator(),x=c.createBiquadFilter(),E=c.createGain();y.type=d?"sine":"triangle",_.type="sine",y.frequency.setValueAtTime(m,v),_.frequency.setValueAtTime(m*2,v),x.type="lowpass",x.frequency.setValueAtTime(d?900:1450,v),x.frequency.exponentialRampToValueAtTime(480,v+(d?1.4:.85));let M=n?.042:d?.068:.085,T=g===0?1.15:.88,A=d?1.55:.95;E.gain.setValueAtTime(1e-4,v),E.gain.linearRampToValueAtTime(M*T,v+.028),E.gain.exponentialRampToValueAtTime(1e-4,v+A);let P=c.createGain();P.gain.value=d?.14:.22,y.connect(x),_.connect(P).connect(x),x.connect(E).connect(h),y.start(v),_.start(v),y.stop(v+A+.04),_.stop(v+A+.04)}return document.addEventListener("visibilitychange",()=>{document.hidden?clearTimeout(s):a&&e&&o()}),{isEnabled:()=>e,start(){a||(a=!0,e&&o())},toggle(){e=!e;try{localStorage.setItem(Ff,e?"1":"0")}catch{}return e?(a=!0,o()):clearTimeout(s),e},setMoodState(c,h){t=c,n=h}}}var Wf=4,Hf={pumpkin:"#e39638",sweetpotato:"#e3a544",rice:"#f4efe6"},Yn=document.getElementById("demo-stage"),Dn=Yn.querySelector("canvas"),Xf=document.getElementById("parent-gate-trigger"),yv=document.getElementById("parent-modal"),jf=document.getElementById("dog-picker"),zu=[...jf.querySelectorAll("button")],Wu=document.getElementById("care-bar"),qf=[...Wu.querySelectorAll("button")],_v=Wu.querySelector('[data-care="towel"]'),Hu=document.getElementById("food-menu"),Br=document.getElementById("dog-message"),xv=document.getElementById("tap-cue"),dr=document.getElementById("bowl-target"),Fa=document.getElementById("meal-hearts"),Mv=document.getElementById("sleep-zzz"),za=matchMedia("(prefers-reduced-motion: reduce)"),bt=Rf(),fr=Df(),Al=zf(bt),pr=Pf(),Ge=Tf(Yn,{meal:!0,dog:"retriever",clay:new URLSearchParams(location.search).has("clay"),onBiteSound:bt.play}),Xu=[],Ve="loading",On="retriever",Yf=!0,Vt=null,an=null,kt=null,Or=0,Sl,Zf,Kf,hi=!1,yn=!1,ku=0,El=0,kf=0,Vu=0,Ha=null,Gu="\u6478\u6478\u6211\uFF0C\u597D\u8212\u670D\u5440\uFF01";function Hs(){bt.unlock(),Al.start()}function Fr(r){Yn.style.setProperty("--dusk",String(r)),Ge.setDaylight(r),Al.setMoodState(r,Ve==="sleeping")}function ei(){let r=Yn.dataset.renderer==="three",t=r&&(Ve==="hungry"||Ve==="happy"||Ve==="eating")&&!yn&&Ge.bowlSize()<Wf;for(let s of Xu)s.disabled=!t;let n=r&&(Ve==="hungry"||Ve==="happy")&&!hi&&!yn&&Ge.bowlSize()===0;for(let s of zu)s.disabled=!n;let i=r&&(Ve==="hungry"||Ve==="happy")&&!hi&&!yn;for(let s of qf)s.disabled=!i;_v?.classList.toggle("needs-care",i&&Ge.hasMouthCrumbs()),Mv.hidden=Ve!=="sleeping",qu()}function Bn(r,e){Ve=r,Yn.dataset.mood=r,e&&(Br.textContent=e),Al.setMoodState(pr.snapshot().dusk,Ve==="sleeping"),ei()}function ka(r){Or=r%360,Ge.setViewYaw(Or),ju.setResetViewVisible(Math.min(Math.abs(Or),360-Math.abs(Or))>=1)}function Jf(){for(;Ge.bowlSize()&&Ge.undoFood(););}function Rl(){Ve==="goodbye"||Ve==="sleeping"||(clearTimeout(Sl),clearTimeout(Ha),Fa.hidden=!0,Jf(),Ge.setMouthCrumbs(!1),Bn("goodbye","\u6211\u5403\u9971\u5566\uFF0C\u5929\u9ED1\u8981\u53BB\u7761\u89C9\u89C9\u54AF\uFF0C\u62DC\u62DC\uFF01"),Fr(.86),Hs(),fr.getLang()==="zh"?bt.goodbye():bt.isMuted()||fr.speakGoodbye(),Ge.startBedtime(),Ha=setTimeout(()=>{Ha=null,Ve==="goodbye"&&(pr.markSleeping(),Fr(1),Bn("sleeping","\u72D7\u72D7\u5DF2\u7ECF\u547C\u547C\u7761\u7740\u5566\uFF0C\u660E\u5929\u518D\u89C1\u54E6\u3002"),bt.snore(On))},3850))}function Vf(r){clearTimeout(Ha),Ha=null,ku=0,Vu=0,yn=!1,Ge.wakeUp(),Fr(r?.dusk??0),Yn.dataset.renderer==="three"&&Bn("hungry","\u6C6A\u6C6A\uFF01\u65B0\u7684\u4E00\u5929\u5F00\u59CB\u5566\uFF01")}var ju=Bf({trigger:Xf,modal:yv,timer:pr,sound:bt,bgm:Al,i18n:fr,onResetView:()=>ka(0),onWakeUp:Vf,onDemoGoodbye:()=>{hi?(pr.configure({mode:"bites",bitesLimit:1}),pr.recordBite()):Rl()},onConfigChange:r=>{!r.sleeping&&Ve==="sleeping"?Vf(r):Fr(r.dusk)}});Dn.addEventListener("pointerdown",r=>{if(an||kt||Vt||Ve==="switching"||ju.isOpen()||!r.isPrimary||r.button!==0)return;if(Hs(),Ve==="sleeping"){Vt={id:r.pointerId,x:r.clientX,y:r.clientY,startX:r.clientX,startY:r.clientY,moved:!1,scale:360/Dn.clientWidth,petting:!1,zone:null,lastSample:performance.now()},Dn.setPointerCapture(r.pointerId);return}let e=Ge.touchDog(r.clientX,r.clientY),t=!!e;Vt={id:r.pointerId,x:r.clientX,y:r.clientY,startX:r.clientX,startY:r.clientY,moved:!1,scale:360/Dn.clientWidth,petting:t,zone:e,lastSample:performance.now()},Dn.setPointerCapture(r.pointerId),Dn.classList.add(t?"petting":"dragging"),t&&Ve!=="eating"&&(clearTimeout(Zf),Br.textContent!==Gu&&(Kf=Br.textContent),Br.textContent=Gu)});Dn.addEventListener("pointermove",r=>{if(!(an||kt||Vt?.id!==r.pointerId))if(!Vt.moved&&Math.hypot(r.clientX-Vt.startX,r.clientY-Vt.startY)>10&&(Vt.moved=!0),Vt.petting){let e=performance.now();if(e-Vt.lastSample<65)return;Vt.lastSample=e;let t=Ge.touchDog(r.clientX,r.clientY);t?t==="head"&&Vt.moved&&e-El>1450&&(El=e,bt.purr(On)):Ge.releaseDog()}else ka(Or-(r.clientX-Vt.x)*Vt.scale),Vt.x=r.clientX});for(let r of["pointerup","pointercancel","lostpointercapture"])Dn.addEventListener(r,e=>{if(Vt?.id!==e.pointerId)return;let{petting:t,zone:n,moved:i}=Vt;if(Vt=null,Dn.classList.remove("dragging","petting"),t&&(Ge.releaseDog(),Zf=setTimeout(()=>{Br.textContent===Gu&&(Br.textContent=Kf)},1150)),r==="pointerup"&&!i){if(Ve==="sleeping"){Ge.triggerSleepTap(),bt.snore(On);return}if(t&&Ve!=="eating"&&Ve!=="goodbye"){if(n==="nose")Ge.triggerSneeze()&&bt.sneeze(On);else if(n==="ear")Ge.triggerEarFlick()&&bt.purr(On);else if(n==="head"){let s=performance.now();s-El>900&&(El=s,bt.purr(On))}}else if(!t){let s=Ge.tapStage(e.clientX,e.clientY);s==="bowl"?(Ge.nudgeBowl(1.15),bt.bowlTap(!1)):s==="floor"&&bt.floorTap()}}});Dn.addEventListener("keydown",r=>{if(!(an||kt||ju.isOpen())){if(r.key==="ArrowLeft")ka(Or+20);else if(r.key==="ArrowRight")ka(Or-20);else if(r.key==="Home")ka(0);else return;r.preventDefault()}});function wl(r){let{left:e,top:t,width:n,height:i}=r.getBoundingClientRect();return{x:e+n/2,y:t+i/2}}function $f(r,e){let t=new Image;return t.src=En("menu-"+r+".webp"),t.alt="",t.className="food-ghost",t.setAttribute("aria-hidden","true"),document.body.append(t),Cl(t,e),t}function bl(r,e){let t=document.createElement("div");t.className="care-ghost",t.setAttribute("aria-hidden","true");let n=r.querySelector("svg");return n&&t.append(n.cloneNode(!0)),document.body.append(t),Cl(t,e),t}function Cl(r,{x:e,y:t}){r.style.left=e+"px",r.style.top=t+"px"}function zs(r,e,t,n){if(za.matches||!t){r.remove();return}r.animate([{left:e.x+"px",top:e.y+"px",opacity:1},{left:t.x+"px",top:t.y+"px",opacity:0,transform:"translate(-50%, -50%) scale(.55)"}],{duration:n?230:160,easing:"ease-out"}).finished.then(()=>r.remove(),()=>r.remove())}function bv(r,e){let t=Yn.getBoundingClientRect();dr.style.left=r.x-t.left+"px",dr.style.top=r.y-t.top+r.radius*.2+"px",dr.style.width=Math.max(70,r.radius*2.2)+"px",dr.style.height=Math.max(32,r.radius*.95)+"px",dr.dataset.mode=e,dr.hidden=!1}function qu(){let r=Yf&&Ve==="hungry"&&!an&&!kt;Hu.classList.toggle("show-cue",r),!an&&!kt&&(dr.hidden=!0)}function Tl(r){let e=Ge.bowlScreenPosition();if(!e)return!1;let t=Math.max(82,e.radius*1.32+38),n=Math.max(72,e.radius*.92+36),i=((r.x-e.x)/t)**2+((r.y-e.y)/n)**2<=1;return bv(e,i?"hot":"drag"),i}function Fu(r,e,t,n){if(yn||hi||Ve!=="hungry"&&Ve!=="happy"){n?.remove();return}if(Hs(),bt.isMuted()||fr.speakCare(r),r==="water"){if(!Ge.startDrink()){n?.remove();return}yn=!0,Ge.setMouthCrumbs(!1),ei();let i=Ge.bowlScreenPosition();(n||!za.matches)&&zs(n??bl(e,t),t,i,!0);for(let s of[520,900,1280,1660,2040])setTimeout(()=>{Ve!=="sleeping"&&Ve!=="goodbye"&&bt.lapWater()},s);setTimeout(()=>{yn=!1,Ve!=="sleeping"&&Ve!=="goodbye"&&(Ge.cheer("soft","#6ac4ec"),ei())},2850);return}if(r==="towel"){if(!Ge.wipeMouth()){n?.remove();return}yn=!0,ei();let i=Ge.dogScreenPosition();(n||!za.matches)&&zs(n??bl(e,t),t,i,!0),bt.wipe(),setTimeout(()=>{yn=!1,Ve!=="sleeping"&&Ve!=="goodbye"&&(Ge.cheer("soft","#e6a66c"),ei())},1250);return}if(r==="comb"){if(!Ge.startComb()){n?.remove();return}yn=!0,ei();let i=Ge.dogScreenPosition();(n||!za.matches)&&zs(n??bl(e,t),t,i,!0),bt.brush(),setTimeout(()=>{Ve!=="sleeping"&&Ve!=="goodbye"&&bt.brush()},650),setTimeout(()=>{Ve!=="sleeping"&&Ve!=="goodbye"&&bt.purr(On)},1150),setTimeout(()=>{yn=!1,Ve!=="sleeping"&&Ve!=="goodbye"&&ei()},2200)}}for(let r of qf){let n=function(i){if(kt?.id!==i.pointerId)return;let{ghost:s,brushed:a,wiped:o}=kt;if(kt=null,r.classList.remove("dragging"),Ge.releaseDog(),dr.hidden=!0,s){t=!0;let l={x:i.clientX,y:i.clientY};i.type==="pointerup"?e==="water"&&Tl(l)?Fu("water",r,l,s):e==="towel"&&!o&&Ge.touchDog(l.x,l.y)?(Ge.releaseDog(),Fu("towel",r,l,s)):e==="comb"&&a?(s.remove(),bt.purr(On),Ge.cheer("soft","#ffe694")):zs(s,l,wl(r),!1):s.remove()}qu()},e=r.dataset.care,t=!1;r.addEventListener("click",i=>{if(i.detail&&t){t=!1;return}Fu(e,r,wl(r))}),r.addEventListener("pointerdown",i=>{!i.isPrimary||i.button!==0||Vt||an||kt||r.disabled||(Hs(),t=!1,kt={id:i.pointerId,kind:e,start:{x:i.clientX,y:i.clientY},ghost:null,brushed:!1,wiped:!1},r.setPointerCapture(i.pointerId))}),r.addEventListener("pointermove",i=>{if(kt?.id!==i.pointerId)return;let s={x:i.clientX,y:i.clientY};if(!(!kt.ghost&&Math.hypot(s.x-kt.start.x,s.y-kt.start.y)<8))if(kt.ghost??=bl(r,s),r.classList.add("dragging"),Cl(kt.ghost,s),e==="water")Tl(s);else if(e==="comb")if(Ge.touchDog(s.x,s.y)){kt.brushed=!0;let o=performance.now();o-kf>420&&(kf=o,bt.brush())}else Ge.releaseDog();else e==="towel"&&Ge.touchDog(s.x,s.y)&&!kt.wiped&&(kt.wiped=!0,Ge.wipeMouth(),bt.wipe(),ei())});for(let i of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(i,n)}async function Sv(){if(!hi){hi=!0;try{for(;Ge.nextFood()&&Ve!=="goodbye"&&Ve!=="sleeping"&&Ve!=="switching";){let r=Ge.nextFood(),e=Sf(r);if(Bn("eating","\u597D\u9999\u5440\uFF01"),!await Ge.eatNext()){Ge.undoFood(),Yn.dataset.renderer==="three"&&Ve==="eating"&&Bn("hungry","\u518D\u5582\u6211\u4E00\u6B21\u5427\uFF01");break}ku+=1;let n=pr.recordBite();if(Fr(n.dusk),e.category==="soft"&&Hf[e.id]&&Ge.setMouthCrumbs(!0,Hf[e.id]),Ge.cheer(e.category,e.heart),Fa.style.color=e.heart,Fa.hidden=!1,clearTimeout(Sl),Sl=setTimeout(()=>{Fa.hidden=!0},1420),ku%4===0?(Ge.triggerBurp(),bt.burp(On)):bt.bark(On),n.due){await new Promise(i=>setTimeout(i,750)),Rl();return}!Ge.nextFood()&&Yn.dataset.renderer==="three"?Bn("happy","\u597D\u5403\uFF01\u8C22\u8C22\u4F60\uFF01"):ei()}}finally{hi=!1,ei()}}}function Gf(r,e,t,n){if(!(Ve==="hungry"||Ve==="happy"||Ve==="eating")||yn||Ge.bowlSize()>=Wf||!Ge.addFood(r)){n?.remove();return}Yf=!1,Hs(),bt.bowlTap(!0),bt.isMuted()||fr.speakFood(r),(n||!za.matches)&&zs(n??$f(r,t),t,Ge.bowlScreenPosition(),!0),e.classList.add("feeding"),setTimeout(()=>e.classList.remove("feeding"),320),ei(),Sv()}for(let r of Oa){let s=function(a){if(an?.id!==a.pointerId)return;let{ghost:o}=an;if(an=null,t.classList.remove("dragging"),o){i=!0;let l={x:a.clientX,y:a.clientY};a.type==="pointerup"&&Tl(l)?Gf(e,t,l,o):a.type==="pointerup"?(zs(o,l,wl(n),!1),Br.textContent="\u628A\u98DF\u6750\u653E\u8FDB\u4EAE\u4EAE\u7684\u98DF\u76C6\u5427\uFF01"):o.remove()}qu()},{id:e}=r,t=document.createElement("button");t.type="button",t.className="food-card",t.dataset.food=e,t.setAttribute("aria-label",fr.foodName(e)),t.disabled=!0;let n=new Image;n.alt="",n.src=En("menu-"+e+".webp"),n.draggable=!1,t.append(n),e===Oa[0].id&&t.append(xv.content.cloneNode(!0));let i=!1;t.addEventListener("click",a=>{if(a.detail&&i){i=!1;return}Gf(e,t,wl(n))}),t.addEventListener("pointerdown",a=>{!a.isPrimary||a.button!==0||Vt||an||kt||t.disabled||(i=!1,an={id:a.pointerId,start:{x:a.clientX,y:a.clientY},ghost:null},t.setPointerCapture(a.pointerId))}),t.addEventListener("pointermove",a=>{if(an?.id!==a.pointerId)return;let o={x:a.clientX,y:a.clientY};!an.ghost&&Math.hypot(o.x-an.start.x,o.y-an.start.y)<8||(an.ghost??=$f(e,o),Hu.classList.remove("show-cue"),t.classList.add("dragging"),Cl(an.ghost,o),Tl(o))});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,s);Xu.push(t),Hu.append(t)}fr.onChange(()=>{for(let r of Xu)r.setAttribute("aria-label",fr.foodName(r.dataset.food))});for(let r of zu){let e=r.dataset.breed,t=new Image;t.src=En("dog-"+e+".webp"),t.alt="",t.draggable=!1,r.append(t),r.addEventListener("click",async()=>{if(!(e===On||Vt||an||kt||hi||yn||Ve==="goodbye"||Ve==="sleeping"))if(Hs(),clearTimeout(Sl),Fa.hidden=!0,Bn("switching","\u72D7\u72D7\u9A6C\u4E0A\u5C31\u6765\u2026"),await Ge.selectDog(e)){On=e,Dn.setAttribute("aria-label",r.getAttribute("aria-label")+"\u548C\u5B83\u7684\u98DF\u76C6");for(let n of zu)n.setAttribute("aria-pressed",String(n===r));Bn("hungry","\u6C6A\u6C6A\uFF01\u6211\u997F\u5566\uFF01")}else Yn.dataset.renderer==="three"&&Bn("hungry","\u8FD9\u53EA\u72D7\u72D7\u6682\u65F6\u6CA1\u80FD\u51FA\u73B0\u3002")})}setInterval(()=>{if(Yn.dataset.renderer!=="three"||Ve==="loading"||Ve==="switching")return;let r=pr.snapshot();if(Ve!=="goodbye"&&Fr(r.dusk),r.sleeping&&Ve!=="sleeping"){Ge.setSleeping(!0,!1),Bn("sleeping","\u72D7\u72D7\u5DF2\u7ECF\u547C\u547C\u7761\u7740\u5566\uFF0C\u660E\u5929\u518D\u89C1\u54E6\u3002");return}if(r.sleepyWarning&&!hi&&!yn&&(Ve==="hungry"||Ve==="happy")){let e=performance.now();e-Vu>16e3&&(Vu=e,Ge.triggerYawn()&&bt.yawn(On))}r.due&&!hi&&!yn&&Ve!=="goodbye"&&Ve!=="sleeping"&&Rl()},1e3);function Yu(){let r=Yn.dataset.renderer==="three";if(Xf.hidden=!r,jf.hidden=!r,Wu.hidden=!r,!r)Bn("unavailable","\u8FD9\u53F0\u8BBE\u5907\u6682\u65F6\u770B\u4E0D\u5230\u72D7\u72D7\u3002");else{Jf();let e=pr.snapshot();Fr(e.dusk),e.sleeping?(Ge.setSleeping(!0,!0),Bn("sleeping","\u72D7\u72D7\u5DF2\u7ECF\u547C\u547C\u7761\u7740\u5566\uFF0C\u660E\u5929\u518D\u89C1\u54E6\u3002")):e.due?Rl():Bn("hungry","\u6C6A\u6C6A\uFF01\u6211\u997F\u5566\uFF01")}}Ge.ready.then(Yu);Dn.addEventListener("webglcontextlost",Yu);Dn.addEventListener("webglcontextrestored",Yu);"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
