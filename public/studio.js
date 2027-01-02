/*!
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

Textures: Poly Haven Dark Wood and Wood Table 001, CC0. */
(()=>{var mc=1,wo=2,Si=3,Bi=0,Rt=1,Ir=2;var gc=2;var Ki=100;var Ta=204,_a=205;var xc=0,qc=1,Xc=2,Oi=0,jc=1,Jc=2,Yc=3,Zc=4,Kc=5,Qc=6;var yc=300,Ln=301,Dn=302,Ra=303,Ca=304,Ds=306,On=1e3,bi=1001,hr=1002,Bt=1003,Go=1004;var Gs=1005;var si=1006,$c=1007;var us=1008;var tn=1009;var Eo=1012,vc=1013,Li=1014,Di=1015,ur=1016,Mc=1017,Sc=1018,nn=1020;var ui=1023;var rn=1026,Nn=1027;var Ac=1029;var bc=1031,wc=1033,Ws=33776,qs=33777,Xs=33778,js=33779,Wo=35840,qo=35841,Xo=35842,jo=35843,Ec=36196,Jo=37492,Yo=37496,Zo=37808,Ko=37809,Qo=37810,$o=37811,el=37812,tl=37813,il=37814,nl=37815,rl=37816,sl=37817,al=37818,ol=37819,ll=37820,cl=37821,Js=36492,hl=36494,ul=36495;var dl=36284,pl=36285,fl=36286;var ds=2300,ps=2301,Ys=2302,ml=2400,gl=2401,xl=2402;var Tc=3e3,sn=3001;var di="",gt="srgb",wi="srgb-linear",To="display-p3",Os="display-p3-linear",fs="linear",ut="srgb",ms="rec709",gs="p3";var fn=7680;var yl=35044;var vl="300 es",Ia=1035,Bn=2e3,xs=2001,ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hs=Math.PI/180,Pa=180/Math.PI;function jn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Lt[255&r]+Lt[r>>8&255]+Lt[r>>16&255]+Lt[r>>24&255]+"-"+Lt[255&e]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[63&t|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[255&i]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function Tt(r,e,t){return Math.max(e,Math.min(t,r))}function eh(r,e){return(r%e+e)%e}function Zs(r,e,t){return(1-t)*r+t*e}function Ml(r){return(r&r-1)==0&&r!==0}function Ua(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Qn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function zt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Se=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],y=n[0],f=n[3],v=n[6],g=n[1],x=n[4],M=n[7],b=n[2],S=n[5],w=n[8];return s[0]=a*y+o*g+l*b,s[3]=a*f+o*x+l*S,s[6]=a*v+o*M+l*w,s[1]=c*y+h*g+u*b,s[4]=c*f+h*x+u*S,s[7]=c*v+h*M+u*w,s[2]=d*y+p*g+m*b,s[5]=d*f+p*x+m*S,s[8]=d*v+p*M+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,m=t*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(n*c-h*i)*y,e[2]=(o*i-n*a)*y,e[3]=d*y,e[4]=(h*t-n*l)*y,e[5]=(n*s-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ks.makeScale(e,t)),this}rotate(e){return this.premultiply(Ks.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ks.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ks=new rt;function _c(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function dr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function th(){let r=dr("canvas");return r.style.display="block",r}var Sl={};function sr(r){r in Sl||(Sl[r]=!0,console.warn(r))}var Al=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bl=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Or={[wi]:{transfer:fs,primaries:ms,toReference:r=>r,fromReference:r=>r},[gt]:{transfer:ut,primaries:ms,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Os]:{transfer:fs,primaries:gs,toReference:r=>r.applyMatrix3(bl),fromReference:r=>r.applyMatrix3(Al)},[To]:{transfer:ut,primaries:gs,toReference:r=>r.convertSRGBToLinear().applyMatrix3(bl),fromReference:r=>r.applyMatrix3(Al).convertLinearToSRGB()}},ih=new Set([wi,Os]),lt={enabled:!0,_workingColorSpace:wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!ih.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=Or[e].toReference;return(0,Or[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Or[r].primaries},getTransfer:function(r){return r===di?fs:Or[r].transfer}};function Pn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Qs(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var mn,ys=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mn===void 0&&(mn=dr("canvas")),mn.width=e.width,mn.height=e.height;let i=mn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=mn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Pn(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Pn(t[i]/255)):t[i]=Pn(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nh=0,vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=jn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push($s(n[a].image)):s.push($s(n[a]))}else s=$s(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function $s(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ys.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rh=0,Wt=class r extends ki{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=jn(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===sn?gt:di),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===gt?sn:Tc}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===sn?gt:di}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=yc,Wt.DEFAULT_ANISOTROPY=1;var ct=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],y=l[2],f=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(p+1)/2,b=(v+1)/2,S=(h+d)/4,w=(u+y)/4,D=(m+f)/4;return x>M&&x>b?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=S/i,s=w/i):M>b?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=S/n,s=D/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=w/s,n=D/s),this.set(i,n,s,t),this}let g=Math.sqrt((f-m)*(f-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(u-y)/g,this.z=(d-h)/g,this.w=Math.acos((c+p+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===sn?gt:di),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Wt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends La{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ms=class extends Wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends Wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],m=s[a+2],y=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=y);if(u!==y||l!==d||c!==p||h!==m){let f=1-o,v=l*d+c*p+h*m+u*y,g=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let b=Math.sqrt(x),S=Math.atan2(b,v*g);f=Math.sin(f*S)/b,o=Math.sin(o*S)/b}let M=o*g;if(l=l*f+d*M,c=c*f+p*M,h=h*f+m*M,u=u*f+y*M,f===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(s),i*Math.cos(s),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new U,wl=new pi,fi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(s,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nr.copy(i.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($n),Br.subVectors(this.max,$n),gn.subVectors(e.a,$n),xn.subVectors(e.b,$n),yn.subVectors(e.c,$n),Ri.subVectors(xn,gn),Ci.subVectors(yn,xn),Xi.subVectors(gn,yn);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return!!ta(t,gn,xn,yn,Br)&&(t=[1,0,0,0,1,0,0,0,1],!!ta(t,gn,xn,yn,Br)&&(kr.crossVectors(Ri,Ci),t=[kr.x,kr.y,kr.z],ta(t,gn,xn,yn,Br)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ii).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new U,new U,new U,new U,new U,new U,new U,new U],ii=new U,Nr=new fi,gn=new U,xn=new U,yn=new U,Ri=new U,Ci=new U,Xi=new U,$n=new U,Br=new U,kr=new U,ji=new U;function ta(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ji.fromArray(r,s);let o=n.x*Math.abs(ji.x)+n.y*Math.abs(ji.y)+n.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),h=i.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sh=new fi,er=new U,ia=new U,mi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sh.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(er,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(ia)),this.expandByPoint(er.copy(e.center).sub(ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new U,na=new U,Vr=new U,Ii=new U,ra=new U,zr=new U,sa=new U,an=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){na.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(na);let s=.5*e.distanceTo(t),a=-this.direction.dot(Vr),o=Ii.dot(this.direction),l=-Ii.dot(Vr),c=Ii.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(na).addScaledVector(Vr,d),p}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),n=xi.dot(xi)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,n,s){ra.subVectors(t,e),zr.subVectors(i,e),sa.crossVectors(ra,zr);let a,o=this.direction.dot(sa);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ii.subVectors(this.origin,e);let l=a*this.direction.dot(zr.crossVectors(Ii,zr));if(l<0)return null;let c=a*this.direction.dot(ra.cross(Ii));if(c<0||l+c>o)return null;let h=-a*Ii.dot(sa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class r{constructor(e,t,i,n,s,a,o,l,c,h,u,d,p,m,y,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,p,m,y,f)}set(e,t,i,n,s,a,o,l,c,h,u,d,p,m,y,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=n,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=m,v[11]=y,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/vn.setFromMatrixColumn(e,0).length(),s=1/vn.setFromMatrixColumn(e,1).length(),a=1/vn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,y=c*u;t[0]=d+y*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ah,e,oh)}lookAt(e,t,i){let n=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Pi.crossVectors(i,Ht),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Pi.crossVectors(i,Ht)),Pi.normalize(),Fr.crossVectors(Ht,Pi),n[0]=Pi.x,n[4]=Fr.x,n[8]=Ht.x,n[1]=Pi.y,n[5]=Fr.y,n[9]=Ht.y,n[2]=Pi.z,n[6]=Fr.z,n[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],y=i[6],f=i[10],v=i[14],g=i[3],x=i[7],M=i[11],b=i[15],S=n[0],w=n[4],D=n[8],O=n[12],R=n[1],N=n[5],A=n[9],B=n[13],k=n[2],ie=n[6],he=n[10],ae=n[14],F=n[3],L=n[7],I=n[11],H=n[15];return s[0]=a*S+o*R+l*k+c*F,s[4]=a*w+o*N+l*ie+c*L,s[8]=a*D+o*A+l*he+c*I,s[12]=a*O+o*B+l*ae+c*H,s[1]=h*S+u*R+d*k+p*F,s[5]=h*w+u*N+d*ie+p*L,s[9]=h*D+u*A+d*he+p*I,s[13]=h*O+u*B+d*ae+p*H,s[2]=m*S+y*R+f*k+v*F,s[6]=m*w+y*N+f*ie+v*L,s[10]=m*D+y*A+f*he+v*I,s[14]=m*O+y*B+f*ae+v*H,s[3]=g*S+x*R+M*k+b*F,s[7]=g*w+x*N+M*ie+b*L,s[11]=g*D+x*A+M*he+b*I,s[15]=g*O+x*B+M*ae+b*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-n*c*u-s*o*d+i*c*d+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-n*a*p+n*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+i*a*p+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],y=e[13],f=e[14],v=e[15],g=u*f*c-y*d*c+y*l*p-o*f*p-u*l*v+o*d*v,x=m*d*c-h*f*c-m*l*p+a*f*p+h*l*v-a*d*v,M=h*y*c-m*u*c+m*o*p-a*y*p-h*o*v+a*u*v,b=m*u*l-h*y*l-m*o*d+a*y*d+h*o*f-a*u*f,S=t*g+i*x+n*M+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=g*w,e[1]=(y*d*s-u*f*s-y*n*p+i*f*p+u*n*v-i*d*v)*w,e[2]=(o*f*s-y*l*s+y*n*c-i*f*c-o*n*v+i*l*v)*w,e[3]=(u*l*s-o*d*s-u*n*c+i*d*c+o*n*p-i*l*p)*w,e[4]=x*w,e[5]=(h*f*s-m*d*s+m*n*p-t*f*p-h*n*v+t*d*v)*w,e[6]=(m*l*s-a*f*s-m*n*c+t*f*c+a*n*v-t*l*v)*w,e[7]=(a*d*s-h*l*s+h*n*c-t*d*c-a*n*p+t*l*p)*w,e[8]=M*w,e[9]=(m*u*s-h*y*s-m*i*p+t*y*p+h*i*v-t*u*v)*w,e[10]=(a*y*s-m*o*s+m*i*c-t*y*c-a*i*v+t*o*v)*w,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*p-t*o*p)*w,e[12]=b*w,e[13]=(h*y*n-m*u*n+m*i*d-t*y*d-h*i*f+t*u*f)*w,e[14]=(m*o*n-a*y*n-m*i*l+t*y*l+a*i*f-t*o*f)*w,e[15]=(a*u*n-h*o*n+h*i*l-t*u*l-a*i*d+t*o*d)*w,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,m=s*u,y=a*h,f=a*u,v=o*u,g=l*c,x=l*h,M=l*u,b=i.x,S=i.y,w=i.z;return n[0]=(1-(y+v))*b,n[1]=(p+M)*b,n[2]=(m-x)*b,n[3]=0,n[4]=(p-M)*S,n[5]=(1-(d+v))*S,n[6]=(f+g)*S,n[7]=0,n[8]=(m+x)*w,n[9]=(f-g)*w,n[10]=(1-(d+y))*w,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=vn.set(n[0],n[1],n[2]).length(),a=vn.set(n[4],n[5],n[6]).length(),o=vn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ni.copy(this);let l=1/s,c=1/a,h=1/o;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,m;if(o===Bn)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==xs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),d=(t+e)*c,p=(i+n)*h,m,y;if(o===Bn)m=(a+s)*u,y=-2*u;else{if(o!==xs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*u,y=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vn=new U,ni=new Qe,ah=new U(0,0,0),oh=new U(1,1,1),Pi=new U,Fr=new U,Ht=new U,El=new Qe,Tl=new pi,Ss=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return El.makeRotationFromQuaternion(e),this.setFromRotationMatrix(El,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ss.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},lh=0,_l=new U,Mn=new pi,yi=new Qe,Hr=new U,tr=new U,ch=new U,hh=new pi,Rl=new U(1,0,0),Cl=new U(0,1,0),Il=new U(0,0,1),uh={type:"added"},dh={type:"removed"},kt=class r extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new Ss,i=new pi,n=new U(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Qe},normalMatrix:{value:new rt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.premultiply(Mn),this}rotateX(e){return this.rotateOnAxis(Rl,e)}rotateY(e){return this.rotateOnAxis(Cl,e)}rotateZ(e){return this.rotateOnAxis(Il,e)}translateOnAxis(e,t){return _l.copy(e).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rl,e)}translateY(e){return this.translateOnAxis(Cl,e)}translateZ(e){return this.translateOnAxis(Il,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hr.copy(e):Hr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(tr,Hr,this.up):yi.lookAt(Hr,tr,this.up),this.quaternion.setFromRotationMatrix(yi),n&&(yi.extractRotation(n.matrixWorld),Mn.setFromRotationMatrix(yi),this.quaternion.premultiply(Mn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(uh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,ch),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,hh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++){let o=n[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};kt.DEFAULT_UP=new U(0,1,0),kt.DEFAULT_MATRIX_AUTO_UPDATE=!0,kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new U,vi=new U,aa=new U,Mi=new U,Sn=new U,An=new U,Pl=new U,oa=new U,la=new U,ca=new U,Gr=!1,en=class r{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ri.subVectors(e,t),n.cross(ri);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ri.subVectors(n,t),vi.subVectors(i,t),aa.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(vi),l=ri.dot(aa),c=vi.dot(vi),h=vi.dot(aa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Mi)!==null&&Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getUV(e,t,i,n,s,a,o,l){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),this.getInterpolation(e,t,i,n,s,a,o,l)}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static isFrontFacing(e,t,i,n){return ri.subVectors(i,t),vi.subVectors(e,t),ri.cross(vi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),.5*ri.cross(vi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,s){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Sn.subVectors(n,i),An.subVectors(s,i),oa.subVectors(e,i);let l=Sn.dot(oa),c=An.dot(oa);if(l<=0&&c<=0)return t.copy(i);la.subVectors(e,n);let h=Sn.dot(la),u=An.dot(la);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Sn,a);ca.subVectors(e,s);let p=Sn.dot(ca),m=An.dot(ca);if(m>=0&&p<=m)return t.copy(s);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(An,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Pl.subVectors(s,n),o=(u-h)/(u-h+(p-m)),t.copy(n).addScaledVector(Pl,o);let v=1/(f+y+d);return a=y*v,o=d*v,t.copy(i).addScaledVector(Sn,a).addScaledVector(An,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function ha(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=lt.workingColorSpace){if(e=eh(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ha(a,s,e+1/3),this.g=ha(a,s,e),this.b=ha(a,s,e-1/3)}return lt.toWorkingColorSpace(this,n),this}setStyle(e,t=gt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let i=Rc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return lt.fromWorkingColorSpace(Dt.copy(this),e),65536*Math.round(Tt(255*Dt.r,0,255))+256*Math.round(Tt(255*Dt.g,0,255))+Math.round(Tt(255*Dt.b,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Dt.copy(this),t);let i=Dt.r,n=Dt.g,s=Dt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=gt){lt.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,i=Dt.g,n=Dt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Wr);let i=Zs(Ui.h,Wr.h,t),n=Zs(Ui.s,Wr.s,t),s=Zs(Ui.l,Wr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new st;st.NAMES=Rc;var ph=0,on=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=1,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=_a,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fn,this.stencilZFail=fn,this.stencilZPass=fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ta&&(i.blendSrc=this.blendSrc),this.blendDst!==_a&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rd=fh();function fh(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var yt=new U,qr=new Se,jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yl&&(e.usage=this.usage),e}};var As=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bs=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var mh=0,Xt=new Qe,ua=new kt,bn=new U,Gt=new fi,ir=new fi,Et=new U,vt=class r extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_c(e)?bs:As)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,i){return Xt.makeTranslation(e,t,i),this.applyMatrix4(Xt),this}scale(e,t,i){return Xt.makeScale(e,t,i),this.applyMatrix4(Xt),this}lookAt(e){return ua.lookAt(e),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bn).negate(),this.translate(bn.x,bn.y,bn.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new U,1/0);if(e){let i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Gt.min,ir.min),Gt.expandByPoint(Et),Et.addVectors(Gt.max,ir.max),Gt.expandByPoint(Et)):(Gt.expandByPoint(ir.min),Gt.expandByPoint(ir.max))}Gt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Et.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Et));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Et.fromBufferAttribute(o,c),l&&(bn.fromBufferAttribute(e,c),Et.add(bn)),n=Math.max(n,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,s=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let R=0;R<o;R++)c[R]=new U,h[R]=new U;let u=new U,d=new U,p=new U,m=new Se,y=new Se,f=new Se,v=new U,g=new U;function x(R,N,A){u.fromArray(n,3*R),d.fromArray(n,3*N),p.fromArray(n,3*A),m.fromArray(a,2*R),y.fromArray(a,2*N),f.fromArray(a,2*A),d.sub(u),p.sub(u),y.sub(m),f.sub(m);let B=1/(y.x*f.y-f.x*y.y);isFinite(B)&&(v.copy(d).multiplyScalar(f.y).addScaledVector(p,-y.y).multiplyScalar(B),g.copy(p).multiplyScalar(y.x).addScaledVector(d,-f.x).multiplyScalar(B),c[R].add(v),c[N].add(v),c[A].add(v),h[R].add(g),h[N].add(g),h[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let R=0,N=M.length;R<N;++R){let A=M[R],B=A.start;for(let k=B,ie=B+A.count;k<ie;k+=3)x(i[k+0],i[k+1],i[k+2])}let b=new U,S=new U,w=new U,D=new U;function O(R){w.fromArray(s,3*R),D.copy(w);let N=c[R];b.copy(N),b.sub(w.multiplyScalar(w.dot(N))).normalize(),S.crossVectors(D,N);let A=S.dot(h[R])<0?-1:1;l[4*R]=b.x,l[4*R+1]=b.y,l[4*R+2]=b.z,l[4*R+3]=A}for(let R=0,N=M.length;R<N;++R){let A=M[R],B=A.start;for(let k=B,ie=B+A.count;k<ie;k+=3)O(i[k+0]),O(i[k+1]),O(i[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let y=0,f=l.length;y<f;y++){p=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*h;for(let v=0;v<h;v++)d[m++]=c[p++]}return new jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ul=new Qe,Ji=new an,Xr=new mi,Ll=new U,wn=new U,En=new U,Tn=new U,da=new U,jr=new U,Jr=new Se,Yr=new Se,Zr=new Se,Dl=new U,Ol=new U,Nl=new U,Kr=new U,Qr=new U,at=class extends kt{constructor(e=new vt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){jr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(da.fromBufferAttribute(u,e),a?jr.addScaledVector(da,h):jr.addScaledVector(da.sub(t),h))}t.add(jr)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),Xr.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Xr,Ll)===null||Ji.origin.distanceToSquared(Ll)>(e.far-e.near)**2))return;Ul.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(Ul),i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ji)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let f=d[m],v=a[f.materialIndex];for(let g=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<x;g+=3)n=$r(this,v,e,i,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);m<y;m+=3)n=$r(this,a,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let f=d[m],v=a[f.materialIndex];for(let g=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));g<x;g+=3)n=$r(this,v,e,i,c,h,u,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);m<y;m+=3)n=$r(this,a,e,i,c,h,u,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function $r(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,wn),r.getVertexPosition(l,En),r.getVertexPosition(c,Tn);let h=(function(u,d,p,m,y,f,v,g){let x;if(x=d.side===Rt?m.intersectTriangle(v,f,y,!0,g):m.intersectTriangle(y,f,v,d.side===Bi,g),x===null)return null;Qr.copy(g),Qr.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(Qr);return M<p.near||M>p.far?null:{distance:M,point:Qr.clone(),object:u}})(r,e,t,i,wn,En,Tn,Kr);if(h){n&&(Jr.fromBufferAttribute(n,o),Yr.fromBufferAttribute(n,l),Zr.fromBufferAttribute(n,c),h.uv=en.getInterpolation(Kr,wn,En,Tn,Jr,Yr,Zr,new Se)),s&&(Jr.fromBufferAttribute(s,o),Yr.fromBufferAttribute(s,l),Zr.fromBufferAttribute(s,c),h.uv1=en.getInterpolation(Kr,wn,En,Tn,Jr,Yr,Zr,new Se),h.uv2=h.uv1),a&&(Dl.fromBufferAttribute(a,o),Ol.fromBufferAttribute(a,l),Nl.fromBufferAttribute(a,c),h.normal=en.getInterpolation(Kr,wn,En,Tn,Dl,Ol,Nl,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};en.getNormal(wn,En,Tn,u.normal),h.face=u}return h}var Vi=class r extends vt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function m(y,f,v,g,x,M,b,S,w,D,O){let R=M/w,N=b/D,A=M/2,B=b/2,k=S/2,ie=w+1,he=D+1,ae=0,F=0,L=new U;for(let I=0;I<he;I++){let H=I*N-B;for(let oe=0;oe<ie;oe++){let T=oe*R-A;L[y]=T*g,L[f]=H*x,L[v]=k,c.push(L.x,L.y,L.z),L[y]=0,L[f]=0,L[v]=S>0?1:-1,h.push(L.x,L.y,L.z),u.push(oe/w),u.push(1-I/D),ae+=1}}for(let I=0;I<D;I++)for(let H=0;H<w;H++){let oe=d+H+ie*I,T=d+H+ie*(I+1),_=d+(H+1)+ie*(I+1),Y=d+(H+1)+ie*I;l.push(oe,T,Y),l.push(T,_,Y),F+=6}o.addGroup(p,F,O),p+=F,d+=ae}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function kn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Nt(r){let e={};for(let t=0;t<r.length;t++){let i=kn(r[t]);for(let n in i)e[n]=i[n]}return e}function Cc(r){return r.getRenderTarget()===null?r.outputColorSpace:lt.workingColorSpace}var gh={clone:kn,merge:Nt},oi=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},fr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_t=class extends fr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Pa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*hs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Pa*Math.atan(Math.tan(.5*hs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*hs*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_n=-90,Oa=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new _t(_n,1,e,t);n.layers=this.layers,this.add(n);let s=new _t(_n,1,e,t);s.layers=this.layers,this.add(s);let a=new _t(_n,1,e,t);a.layers=this.layers,this.add(a);let o=new _t(_n,1,e,t);o.layers=this.layers,this.add(o);let l=new _t(_n,1,e,t);l.layers=this.layers,this.add(l);let c=new _t(_n,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==xs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ws=class extends Wt{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ln,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Na=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===sn?gt:di),this.texture=new ws(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Vi(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rt,blending:0});s.uniforms.tEquirect.value=t;let a=new at(n,s),o=t.minFilter;return t.minFilter===us&&(t.minFilter=si),new Oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},pa=new U,xh=new U,yh=new rt,Ai=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=pa.subVectors(i,t).cross(xh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(pa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yh.getNormalMatrix(e),n=this.coplanarPoint(pa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new mi,es=new U,zi=class{constructor(e=new Ai,t=new Ai,i=new Ai,n=new Ai,s=new Ai,a=new Ai){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],m=n[9],y=n[10],f=n[11],v=n[12],g=n[13],x=n[14],M=n[15];if(i[0].setComponents(l-s,d-c,f-p,M-v).normalize(),i[1].setComponents(l+s,d+c,f+p,M+v).normalize(),i[2].setComponents(l+a,d+h,f+m,M+g).normalize(),i[3].setComponents(l-a,d-h,f-m,M-g).normalize(),i[4].setComponents(l-o,d-u,f-y,M-x).normalize(),t===Bn)i[5].setComponents(l+o,d+u,f+y,M+x).normalize();else{if(t!==xs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,y,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(es.x=n.normal.x>0?e.max.x:e.min.x,es.y=n.normal.y>0?e.max.y:e.min.y,es.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ic(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function vh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);s&&(r.deleteBuffer(s.buffer),i.delete(n))},update:function(n,s){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}})(n,s));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,u=l._updateRange,d=l.updateRanges;if(r.bindBuffer(c,o),u.count===-1&&d.length===0&&r.bufferSubData(c,0,h),d.length!==0){for(let p=0,m=d.length;p<m;p++){let y=d[p];t?r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}l.clearUpdateRanges()}u.count!==-1&&(t?r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),l.onUploadCallback()})(a.buffer,n,s),a.version=n.version}}}}var Ft=class r extends vt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],y=[],f=[];for(let v=0;v<h;v++){let g=v*d-a;for(let x=0;x<c;x++){let M=x*u-s;m.push(M,-g,0),y.push(0,0,1),f.push(x/o),f.push(1-v/l)}}for(let v=0;v<l;v++)for(let g=0;g<o;g++){let x=g+c*v,M=g+c*(v+1),b=g+1+c*(v+1),S=g+1+c*v;p.push(x,M,S),p.push(M,b,S)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},et={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	if ( diffuseColor.a < alphaTest ) discard;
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
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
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
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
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
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},Le={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},hi={basic:{uniforms:Nt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Nt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new st(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Nt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Nt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Nt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new st(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Nt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Nt([Le.points,Le.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Nt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Nt([Le.common,Le.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Nt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Nt([Le.sprite,Le.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Nt([Le.common,Le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Nt([Le.lights,Le.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};hi.physical={uniforms:Nt([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ts={r:0,b:0,g:0};function Mh(r,e,t,i,n,s,a){let o=new st(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function m(y,f){y.getRGB(ts,Cc(r)),i.buffers.color.setClear(ts.r,ts.g,ts.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(y,f=1){o.set(y),h=f,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,m(o,h)},render:function(y,f){let v=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g===null?m(o,h):g&&g.isColor&&(m(g,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Ds)?(c===void 0&&(c=new at(new Vi(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:kn(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=lt.getTransfer(g.colorSpace)!==ut,u===g&&d===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new at(new Ft(2,2),new oi({name:"BackgroundMaterial",uniforms:kn(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=lt.getTransfer(g.colorSpace)!==ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}}}function Sh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function u(b){return i.isWebGL2?r.bindVertexArray(b):s.bindVertexArrayOES(b)}function d(b){return i.isWebGL2?r.deleteVertexArray(b):s.deleteVertexArrayOES(b)}function p(b){let S=[],w=[],D=[];for(let O=0;O<n;O++)S[O]=0,w[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:w,attributeDivisors:D,object:b,attributes:{},index:null}}function m(){let b=c.newAttributes;for(let S=0,w=b.length;S<w;S++)b[S]=0}function y(b){f(b,0)}function f(b,S){let w=c.newAttributes,D=c.enabledAttributes,O=c.attributeDivisors;w[b]=1,D[b]===0&&(r.enableVertexAttribArray(b),D[b]=1),O[b]!==S&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](b,S),O[b]=S)}function v(){let b=c.newAttributes,S=c.enabledAttributes;for(let w=0,D=S.length;w<D;w++)S[w]!==b[w]&&(r.disableVertexAttribArray(w),S[w]=0)}function g(b,S,w,D,O,R,N){N===!0?r.vertexAttribIPointer(b,S,w,O,R):r.vertexAttribPointer(b,S,w,D,O,R)}function x(){M(),h=!0,c!==l&&(c=l,u(c.object))}function M(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(b,S,w,D,O){let R=!1;if(a){let N=(function(A,B,k){let ie=k.wireframe===!0,he=o[A.id];he===void 0&&(he={},o[A.id]=he);let ae=he[B.id];ae===void 0&&(ae={},he[B.id]=ae);let F=ae[ie];return F===void 0&&(F=p(i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),ae[ie]=F),F})(D,w,S);c!==N&&(c=N,u(c.object)),R=(function(A,B,k,ie){let he=c.attributes,ae=B.attributes,F=0,L=k.getAttributes();for(let I in L)if(L[I].location>=0){let H=he[I],oe=ae[I];if(oe===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor)),H===void 0||H.attribute!==oe||oe&&H.data!==oe.data)return!0;F++}return c.attributesNum!==F||c.index!==ie})(b,D,w,O),R&&(function(A,B,k,ie){let he={},ae=B.attributes,F=0,L=k.getAttributes();for(let I in L)if(L[I].location>=0){let H=ae[I];H===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(H=A.instanceColor));let oe={};oe.attribute=H,H&&H.data&&(oe.data=H.data),he[I]=oe,F++}c.attributes=he,c.attributesNum=F,c.index=ie})(b,D,w,O)}else{let N=S.wireframe===!0;c.geometry===D.id&&c.program===w.id&&c.wireframe===N||(c.geometry=D.id,c.program=w.id,c.wireframe=N,R=!0)}O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(R||h)&&(h=!1,(function(N,A,B,k){if(i.isWebGL2===!1&&(N.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let ie=k.attributes,he=B.getAttributes(),ae=A.defaultAttributeValues;for(let F in he){let L=he[F];if(L.location>=0){let I=ie[F];if(I===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(I=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(I=N.instanceColor)),I!==void 0){let H=I.normalized,oe=I.itemSize,T=t.get(I);if(T===void 0)continue;let _=T.buffer,Y=T.type,G=T.bytesPerElement,P=i.isWebGL2===!0&&(Y===r.INT||Y===r.UNSIGNED_INT||I.gpuType===vc);if(I.isInterleavedBufferAttribute){let K=I.data,z=K.stride,W=I.offset;if(K.isInstancedInterleavedBuffer){for(let V=0;V<L.locationSize;V++)f(L.location+V,K.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let V=0;V<L.locationSize;V++)y(L.location+V);r.bindBuffer(r.ARRAY_BUFFER,_);for(let V=0;V<L.locationSize;V++)g(L.location+V,oe/L.locationSize,Y,H,z*G,(W+oe/L.locationSize*V)*G,P)}else{if(I.isInstancedBufferAttribute){for(let K=0;K<L.locationSize;K++)f(L.location+K,I.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let K=0;K<L.locationSize;K++)y(L.location+K);r.bindBuffer(r.ARRAY_BUFFER,_);for(let K=0;K<L.locationSize;K++)g(L.location+K,oe/L.locationSize,Y,H,oe*G,oe/L.locationSize*K*G,P)}}else if(ae!==void 0){let H=ae[F];if(H!==void 0)switch(H.length){case 2:r.vertexAttrib2fv(L.location,H);break;case 3:r.vertexAttrib3fv(L.location,H);break;case 4:r.vertexAttrib4fv(L.location,H);break;default:r.vertexAttrib1fv(L.location,H)}}}}v()})(b,S,w,D),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))},reset:x,resetDefaultState:M,dispose:function(){x();for(let b in o){let S=o[b];for(let w in S){let D=S[w];for(let O in D)d(D[O].object),delete D[O];delete S[w]}delete o[b]}},releaseStatesOfGeometry:function(b){if(o[b.id]===void 0)return;let S=o[b.id];for(let w in S){let D=S[w];for(let O in D)d(D[O].object),delete D[O];delete S[w]}delete o[b.id]},releaseStatesOfProgram:function(b){for(let S in o){let w=o[S];if(w[b.id]===void 0)continue;let D=w[b.id];for(let O in D)d(D[O].object),delete D[O];delete w[b.id]}},initAttributes:m,enableAttribute:y,disableUnusedAttributes:v}}function Ah(r,e,t,i){let n=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,s,1)}}}function bh(r,e,t){let i;function n(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),g=u>0,x=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:f,maxFragmentUniforms:v,vertexTextures:g,floatFragmentTextures:x,floatVertexTextures:g&&x,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function wh(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Ai,o=new rt,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,y=null;if(m!==0){if(y=l.value,p!==!0||y===null){let f=d+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(y===null||y.length<f)&&(y=new Float32Array(f));for(let g=0,x=d;g!==m;++g,x+=4)a.copy(h[g]).applyMatrix4(v,o),a.normal.toArray(y,x),y[x+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,y=h.clipShadows,f=r.get(h);if(!n||p===null||p.length===0||s&&!y)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,g=4*v,x=f.clippingState||null;l.value=x,x=c(p,u,g,d);for(let M=0;M!==g;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function Eh(r){let e=new WeakMap;function t(n,s){return s===Ra?n.mapping=Ln:s===Ca&&(n.mapping=Dn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Ra||s===Ca){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Na(a.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Vn=class extends fr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bl=[.125,.215,.35,.446,.526,.582],nr=20,fa=new Vn,kl=new st,ma=null,ga=0,xa=0,Zi=(1+Math.sqrt(5))/2,Rn=1/Zi,Vl=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Zi,Rn),new U(0,Zi,-Rn),new U(Rn,0,Zi),new U(-Rn,0,Zi),new U(Zi,Rn,0),new U(-Zi,Rn,0)],Es=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ma,ga,xa),e.scissorTest=!1,is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ln||e.mapping===Dn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:ur,format:ui,colorSpace:wi,depthBuffer:!1},n=zl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zl(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Bl.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>a-4?m=Bl[d-a+4-1]:d===0&&(m=0),c.push(m);let y=1/(p-2),f=-y,v=1+y,g=[f,f,v,f,v,v,f,f,v,v,f,v],x=6,M=6,b=3,S=2,w=1,D=new Float32Array(b*M*x),O=new Float32Array(S*M*x),R=new Float32Array(w*M*x);for(let A=0;A<x;A++){let B=A%3*2/3-1,k=A>2?0:-1,ie=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];D.set(ie,b*M*A),O.set(g,S*M*A);let he=[A,A,A,A,A,A];R.set(he,w*M*A)}let N=new vt;N.setAttribute("position",new jt(D,b)),N.setAttribute("uv",new jt(O,S)),N.setAttribute("faceIndex",new jt(R,w)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(nr),h=new U(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:_o(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,i,n){let s=new _t(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(kl),l.toneMapping=Oi,l.autoClear=!1;let u=new Yt({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),d=new at(new Vi,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(kl),p=!0);for(let y=0;y<6;y++){let f=y%3;f===0?(s.up.set(0,a[y],0),s.lookAt(o[y],0,0)):f===1?(s.up.set(0,0,a[y]),s.lookAt(0,o[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,o[y]));let v=this._cubeSize;is(n,f*v,y>2?v:0,v,v),l.setRenderTarget(n),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ln||e.mapping===Dn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fl());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;is(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,fa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let s=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Vl[(n-1)%Vl.length];this._blur(e,n-1,n,s,a)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new at(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,y=isFinite(s)?1+Math.floor(3*m):nr;y>nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],v=0;for(let M=0;M<nr;++M){let b=M/m,S=Math.exp(-b*b/2);f.push(S),M===0?v+=S:M<y&&(v+=2*S)}for(let M=0;M<f.length;M++)f[M]=f[M]/v;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-i;let x=this._sizeLods[n];is(t,3*x*(n>g-4?n-g+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,fa)}};function zl(r,e,t){let i=new Jt(r,e,t);return i.texture.mapping=Ds,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function is(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Fl(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_o(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hl(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _o(){return`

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
	`}function Th(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Ra||s===Ca,o=s===Ln||s===Dn;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new Es(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,u=6;for(let d=0;d<u;d++)c[d]!==void 0&&h++;return h===u})(l)){t===null&&(t=new Es(r));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function _h(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Rh(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let y=h.array;d=h.version;for(let f=0,v=y.length;f<v;f+=3){let g=y[f+0],x=y[f+1],M=y[f+2];c.push(g,x,x,M,M,g)}}else{if(u===void 0)return;{let y=u.array;d=u.version;for(let f=0,v=y.length/3-1;f<v;f+=3){let g=f+0,x=f+1,M=f+2;c.push(g,x,x,M,M,g)}}}let p=new(_c(c)?bs:As)(c,1);p.version=d;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,m=d.length;p<m;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Ch(r,e,t,i){let n=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let u,d;if(n)u=r,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{u.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,s,1)}}}function Ih(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Ph(r,e){return r[0]-e[0]}function Uh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Lh(r,e,t){let i={},n=new Float32Array(8),s=new WeakMap,a=new ct,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,m=s.get(c);if(m===void 0||m.count!==p){let B=function(){N.dispose(),s.delete(c),c.removeEventListener("dispose",B)};m!==void 0&&m.texture.dispose();let v=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],S=c.morphAttributes.color||[],w=0;v===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let D=c.attributes.position.count*w,O=1;D>e.maxTextureSize&&(O=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let R=new Float32Array(D*O*4*p),N=new Ms(R,D,O,p);N.type=Di,N.needsUpdate=!0;let A=4*w;for(let k=0;k<p;k++){let ie=M[k],he=b[k],ae=S[k],F=D*O*4*k;for(let L=0;L<ie.count;L++){let I=L*A;v===!0&&(a.fromBufferAttribute(ie,L),R[F+I+0]=a.x,R[F+I+1]=a.y,R[F+I+2]=a.z,R[F+I+3]=0),g===!0&&(a.fromBufferAttribute(he,L),R[F+I+4]=a.x,R[F+I+5]=a.y,R[F+I+6]=a.z,R[F+I+7]=0),x===!0&&(a.fromBufferAttribute(ae,L),R[F+I+8]=a.x,R[F+I+9]=a.y,R[F+I+10]=a.z,R[F+I+11]=ae.itemSize===4?a.w:1)}}m={count:p,texture:N,size:new Se(D,O)},s.set(c,m),c.addEventListener("dispose",B)}let y=0;for(let v=0;v<u.length;v++)y+=u[v];let f=c.morphTargetsRelative?1:1-y;h.getUniforms().setValue(r,"morphTargetBaseInfluence",f),h.getUniforms().setValue(r,"morphTargetInfluences",u),h.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}else{let d=u===void 0?0:u.length,p=i[c.id];if(p===void 0||p.length!==d){p=[];for(let g=0;g<d;g++)p[g]=[g,0];i[c.id]=p}for(let g=0;g<d;g++){let x=p[g];x[0]=g,x[1]=u[g]}p.sort(Uh);for(let g=0;g<8;g++)g<d&&p[g][1]?(o[g][0]=p[g][0],o[g][1]=p[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(Ph);let m=c.morphAttributes.position,y=c.morphAttributes.normal,f=0;for(let g=0;g<8;g++){let x=o[g],M=x[0],b=x[1];M!==Number.MAX_SAFE_INTEGER&&b?(m&&c.getAttribute("morphTarget"+g)!==m[M]&&c.setAttribute("morphTarget"+g,m[M]),y&&c.getAttribute("morphNormal"+g)!==y[M]&&c.setAttribute("morphNormal"+g,y[M]),n[g]=b,f+=b):(m&&c.hasAttribute("morphTarget"+g)===!0&&c.deleteAttribute("morphTarget"+g),y&&c.hasAttribute("morphNormal"+g)===!0&&c.deleteAttribute("morphNormal"+g),n[g]=0)}let v=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",v),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function Dh(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var zn=class extends Wt{constructor(e,t,i,n,s,a,o,l,c,h){if((h=h!==void 0?h:rn)!==rn&&h!==Nn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===rn&&(i=Li),i===void 0&&h===Nn&&(i=nn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pc=new Wt,Uc=new zn(1,1);Uc.compareFunction=515;var Lc=new Ms,Dc=new Da,Oc=new ws,Gl=[],Wl=[],ql=new Float32Array(16),Xl=new Float32Array(9),jl=new Float32Array(4);function Jn(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Gl[n];if(s===void 0&&(s=new Float32Array(n),Gl[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function St(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function At(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ns(r,e){let t=Wl[e];t===void 0&&(t=new Int32Array(e),Wl[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Oh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Nh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2fv(this.addr,e),At(t,e)}}function Bh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;r.uniform3fv(this.addr,e),At(t,e)}}function kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4fv(this.addr,e),At(t,e)}}function Vh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(St(t,i))return;jl.set(i),r.uniformMatrix2fv(this.addr,!1,jl),At(t,i)}}function zh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(St(t,i))return;Xl.set(i),r.uniformMatrix3fv(this.addr,!1,Xl),At(t,i)}}function Fh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(St(t,i))return;ql.set(i),r.uniformMatrix4fv(this.addr,!1,ql),At(t,i)}}function Hh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Gh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2iv(this.addr,e),At(t,e)}}function Wh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;r.uniform3iv(this.addr,e),At(t,e)}}function qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4iv(this.addr,e),At(t,e)}}function Xh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2uiv(this.addr,e),At(t,e)}}function Jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;r.uniform3uiv(this.addr,e),At(t,e)}}function Yh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4uiv(this.addr,e),At(t,e)}}function Zh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s=this.type===r.SAMPLER_2D_SHADOW?Uc:Pc;t.setTexture2D(e||s,n)}function Kh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Dc,n)}function Qh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Oc,n)}function $h(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Lc,n)}function eu(r,e){r.uniform1fv(this.addr,e)}function tu(r,e){let t=Jn(e,this.size,2);r.uniform2fv(this.addr,t)}function iu(r,e){let t=Jn(e,this.size,3);r.uniform3fv(this.addr,t)}function nu(r,e){let t=Jn(e,this.size,4);r.uniform4fv(this.addr,t)}function ru(r,e){let t=Jn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function su(r,e){let t=Jn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function au(r,e){let t=Jn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ou(r,e){r.uniform1iv(this.addr,e)}function lu(r,e){r.uniform2iv(this.addr,e)}function cu(r,e){r.uniform3iv(this.addr,e)}function hu(r,e){r.uniform4iv(this.addr,e)}function uu(r,e){r.uniform1uiv(this.addr,e)}function du(r,e){r.uniform2uiv(this.addr,e)}function pu(r,e){r.uniform3uiv(this.addr,e)}function fu(r,e){r.uniform4uiv(this.addr,e)}function mu(r,e,t){let i=this.cache,n=e.length,s=Ns(t,n);St(i,s)||(r.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Pc,s[a])}function gu(r,e,t){let i=this.cache,n=e.length,s=Ns(t,n);St(i,s)||(r.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Dc,s[a])}function xu(r,e,t){let i=this.cache,n=e.length,s=Ns(t,n);St(i,s)||(r.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Oc,s[a])}function yu(r,e,t){let i=this.cache,n=e.length,s=Ns(t,n);St(i,s)||(r.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Lc,s[a])}var Ba=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Oh;case 35664:return Nh;case 35665:return Bh;case 35666:return kh;case 35674:return Vh;case 35675:return zh;case 35676:return Fh;case 5124:case 35670:return Hh;case 35667:case 35671:return Gh;case 35668:case 35672:return Wh;case 35669:case 35673:return qh;case 5125:return Xh;case 36294:return jh;case 36295:return Jh;case 36296:return Yh;case 35678:case 36198:case 36298:case 36306:case 35682:return Zh;case 35679:case 36299:case 36307:return Kh;case 35680:case 36300:case 36308:case 36293:return Qh;case 36289:case 36303:case 36311:case 36292:return $h}})(t.type)}},ka=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return eu;case 35664:return tu;case 35665:return iu;case 35666:return nu;case 35674:return ru;case 35675:return su;case 35676:return au;case 5124:case 35670:return ou;case 35667:case 35671:return lu;case 35668:case 35672:return cu;case 35669:case 35673:return hu;case 5125:return uu;case 36294:return du;case 36295:return pu;case 36296:return fu;case 35678:case 36198:case 36298:case 36306:case 35682:return mu;case 35679:case 36299:case 36307:return gu;case 35680:case 36300:case 36308:case 36293:return xu;case 36289:case 36303:case 36311:case 36292:return yu}})(t.type)}},Va=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},ya=/(\w+)(\])?(\[|\.)?/g;function Jl(r,e){r.seq.push(e),r.map[e.id]=e}function vu(r,e,t){let i=r.name,n=i.length;for(ya.lastIndex=0;;){let s=ya.exec(i),a=ya.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){Jl(t,c===void 0?new Ba(o,r,e):new ka(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Va(o),Jl(t,h)),t=h}}}var Un=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);vu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Yl(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Mu=37297,Su=0;function Zl(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Au(r,e){let t=(function(i){let n=lt.getPrimaries(lt.workingColorSpace),s=lt.getPrimaries(i),a;switch(n===s?a="":n===gs&&s===ms?a="LinearDisplayP3ToLinearSRGB":n===ms&&s===gs&&(a="LinearSRGBToLinearDisplayP3"),i){case wi:case Os:return[a,"LinearTransferOETF"];case gt:case To:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function bu(r,e){let t;switch(e){case jc:t="Linear";break;case Jc:t="Reinhard";break;case Yc:t="OptimizedCineon";break;case Zc:t="ACESFilmic";break;case Qc:t="AgX";break;case Kc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Cn(r){return r!==""}function Kl(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ql(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wu=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(r){return r.replace(wu,Tu)}var Eu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Tu(r,e){let t=et[e];if(t===void 0){let i=Eu.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return za(t)}var _u=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(r){return r.replace(_u,Ru)}function Ru(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ec(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cu(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(A){let B="SHADOWMAP_TYPE_BASIC";return A.shadowMapType===mc?B="SHADOWMAP_TYPE_PCF":A.shadowMapType===wo?B="SHADOWMAP_TYPE_PCF_SOFT":A.shadowMapType===Si&&(B="SHADOWMAP_TYPE_VSM"),B})(t),c=(function(A){let B="ENVMAP_TYPE_CUBE";if(A.envMap)switch(A.envMapMode){case Ln:case Dn:B="ENVMAP_TYPE_CUBE";break;case Ds:B="ENVMAP_TYPE_CUBE_UV"}return B})(t),h=(function(A){let B="ENVMAP_MODE_REFLECTION";return A.envMap&&A.envMapMode===Dn&&(B="ENVMAP_MODE_REFRACTION"),B})(t),u=(function(A){let B="ENVMAP_BLENDING_NONE";if(A.envMap)switch(A.combine){case xc:B="ENVMAP_BLENDING_MULTIPLY";break;case qc:B="ENVMAP_BLENDING_MIX";break;case Xc:B="ENVMAP_BLENDING_ADD"}return B})(t),d=(function(A){let B=A.envMapCubeUVHeight;if(B===null)return null;let k=Math.log2(B)-2,ie=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,k),112)),texelHeight:ie,maxMip:k}})(t),p=t.isWebGL2?"":(function(A){return[A.extensionDerivatives||A.envMapCubeUVHeight||A.bumpMap||A.normalMapTangentSpace||A.clearcoatNormalMap||A.flatShading||A.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(A.extensionFragDepth||A.logarithmicDepthBuffer)&&A.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",A.extensionDrawBuffers&&A.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(A.extensionShaderTextureLOD||A.envMap||A.transmission)&&A.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cn).join(`
`)})(t),m=(function(A){return[A.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cn).join(`
`)})(t),y=(function(A){let B=[];for(let k in A){let ie=A[k];ie!==!1&&B.push("#define "+k+" "+ie)}return B.join(`
`)})(s),f=n.createProgram(),v,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Cn).join(`
`),v.length>0&&(v+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Cn).join(`
`),g.length>0&&(g+=`
`)):(v=[ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cn).join(`
`),g=[p,ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?et.tonemapping_pars_fragment:"",t.toneMapping!==Oi?bu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Au("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cn).join(`
`)),a=za(a),a=Kl(a,t),a=Ql(a,t),o=za(o),o=Kl(o,t),o=Ql(o,t),a=$l(a),o=$l(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+v+a,b=x+g+o,S=Yl(n,n.VERTEX_SHADER,M),w=Yl(n,n.FRAGMENT_SHADER,b);function D(A){if(r.debug.checkShaderErrors){let B=n.getProgramInfoLog(f).trim(),k=n.getShaderInfoLog(S).trim(),ie=n.getShaderInfoLog(w).trim(),he=!0,ae=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(he=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,f,S,w);else{let F=Zl(n,S,"vertex"),L=Zl(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+F+`
`+L)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):k!==""&&ie!==""||(ae=!1);ae&&(A.diagnostics={runnable:he,programLog:B,vertexShader:{log:k,prefix:v},fragmentShader:{log:ie,prefix:g}})}n.deleteShader(S),n.deleteShader(w),O=new Un(n,f),R=(function(B,k){let ie={},he=B.getProgramParameter(k,B.ACTIVE_ATTRIBUTES);for(let ae=0;ae<he;ae++){let F=B.getActiveAttrib(k,ae),L=F.name,I=1;F.type===B.FLOAT_MAT2&&(I=2),F.type===B.FLOAT_MAT3&&(I=3),F.type===B.FLOAT_MAT4&&(I=4),ie[L]={type:F.type,location:B.getAttribLocation(k,L),locationSize:I}}return ie})(n,f)}let O,R;n.attachShader(f,S),n.attachShader(f,w),t.index0AttributeName!==void 0?n.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f),this.getUniforms=function(){return O===void 0&&D(this),O},this.getAttributes=function(){return R===void 0&&D(this),R};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=n.getProgramParameter(f,Mu)),N},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Su++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=w,this}var Iu=0,Fa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ha(e),t.set(e,i)),i}},Ha=class{constructor(e){this.id=Iu++,this.code=e,this.usedTimes=0}};function Pu(r,e,t,i,n,s,a){let o=new pr,l=new Fa,c=[],h=n.isWebGL2,u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,v,g,x,M){let b=x.fog,S=M.geometry,w=f.isMeshStandardMaterial?x.environment:null,D=(f.isMeshStandardMaterial?t:e).get(f.envMap||w),O=D&&D.mapping===Ds?D.image.height:null,R=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let N=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,A=N!==void 0?N.length:0,B,k,ie,he,ae=0;if(S.morphAttributes.position!==void 0&&(ae=1),S.morphAttributes.normal!==void 0&&(ae=2),S.morphAttributes.color!==void 0&&(ae=3),R){let bt=hi[R];B=bt.vertexShader,k=bt.fragmentShader}else B=f.vertexShader,k=f.fragmentShader,l.update(f),ie=l.getVertexShaderID(f),he=l.getFragmentShaderID(f);let F=r.getRenderTarget(),L=M.isInstancedMesh===!0,I=M.isBatchedMesh===!0,H=!!f.map,oe=!!f.matcap,T=!!D,_=!!f.aoMap,Y=!!f.lightMap,G=!!f.bumpMap,P=!!f.normalMap,K=!!f.displacementMap,z=!!f.emissiveMap,W=!!f.metalnessMap,V=!!f.roughnessMap,te=f.anisotropy>0,Z=f.clearcoat>0,E=f.iridescence>0,fe=f.sheen>0,re=f.transmission>0,se=te&&!!f.anisotropyMap,ce=Z&&!!f.clearcoatMap,Re=Z&&!!f.clearcoatNormalMap,De=Z&&!!f.clearcoatRoughnessMap,ke=E&&!!f.iridescenceMap,Xe=E&&!!f.iridescenceThicknessMap,Ne=fe&&!!f.sheenColorMap,He=fe&&!!f.sheenRoughnessMap,Ze=!!f.specularMap,mt=!!f.specularColorMap,We=!!f.specularIntensityMap,tt=re&&!!f.transmissionMap,Ke=re&&!!f.thicknessMap,Ei=!!f.gradientMap,Kt=!!f.alphaMap,Qt=f.alphaTest>0,Ct=!!f.alphaHash,Ot=!!f.extensions,Ti=!!S.attributes.uv1,ue=!!S.attributes.uv2,pn=!!S.attributes.uv3,_i=Oi;return f.toneMapped&&(F!==null&&F.isXRRenderTarget!==!0||(_i=r.toneMapping)),{isWebGL2:h,shaderID:R,shaderType:f.type,shaderName:f.name,vertexShader:B,fragmentShader:k,defines:f.defines,customVertexShaderID:ie,customFragmentShaderID:he,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:I,instancing:L,instancingColor:L&&M.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:F===null?r.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:wi,map:H,matcap:oe,envMap:T,envMapMode:T&&D.mapping,envMapCubeUVHeight:O,aoMap:_,lightMap:Y,bumpMap:G,normalMap:P,displacementMap:d&&K,emissiveMap:z,normalMapObjectSpace:P&&f.normalMapType===1,normalMapTangentSpace:P&&f.normalMapType===0,metalnessMap:W,roughnessMap:V,anisotropy:te,anisotropyMap:se,clearcoat:Z,clearcoatMap:ce,clearcoatNormalMap:Re,clearcoatRoughnessMap:De,iridescence:E,iridescenceMap:ke,iridescenceThicknessMap:Xe,sheen:fe,sheenColorMap:Ne,sheenRoughnessMap:He,specularMap:Ze,specularColorMap:mt,specularIntensityMap:We,transmission:re,transmissionMap:tt,thicknessMap:Ke,gradientMap:Ei,opaque:f.transparent===!1&&f.blending===1,alphaMap:Kt,alphaTest:Qt,alphaHash:Ct,combine:f.combine,mapUv:H&&y(f.map.channel),aoMapUv:_&&y(f.aoMap.channel),lightMapUv:Y&&y(f.lightMap.channel),bumpMapUv:G&&y(f.bumpMap.channel),normalMapUv:P&&y(f.normalMap.channel),displacementMapUv:K&&y(f.displacementMap.channel),emissiveMapUv:z&&y(f.emissiveMap.channel),metalnessMapUv:W&&y(f.metalnessMap.channel),roughnessMapUv:V&&y(f.roughnessMap.channel),anisotropyMapUv:se&&y(f.anisotropyMap.channel),clearcoatMapUv:ce&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:Re&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:He&&y(f.sheenRoughnessMap.channel),specularMapUv:Ze&&y(f.specularMap.channel),specularColorMapUv:mt&&y(f.specularColorMap.channel),specularIntensityMapUv:We&&y(f.specularIntensityMap.channel),transmissionMapUv:tt&&y(f.transmissionMap.channel),thicknessMapUv:Ke&&y(f.thicknessMap.channel),alphaMapUv:Kt&&y(f.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(P||te),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,vertexUv1s:Ti,vertexUv2s:ue,vertexUv3s:pn,pointsUvs:M.isPoints===!0&&!!S.attributes.uv&&(H||Kt),fog:!!b,useFog:f.fog===!0,fogExp2:b&&b.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:M.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:A,morphTextureStride:ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:_i,useLegacyLights:r._useLegacyLights,decodeVideoTexture:H&&f.map.isVideoTexture===!0&&lt.getTransfer(f.map.colorSpace)===ut,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Rt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Ot&&f.extensions.derivatives===!0,extensionFragDepth:Ot&&f.extensions.fragDepth===!0,extensionDrawBuffers:Ot&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ot&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ot&&f.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)v.push(g),v.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)})(v,f),(function(g,x){o.disableAll(),x.isWebGL2&&o.enable(0),x.supportsVertexTextures&&o.enable(1),x.instancing&&o.enable(2),x.instancingColor&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.skinning&&o.enable(4),x.morphTargets&&o.enable(5),x.morphNormals&&o.enable(6),x.morphColors&&o.enable(7),x.premultipliedAlpha&&o.enable(8),x.shadowMapEnabled&&o.enable(9),x.useLegacyLights&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),g.push(o.mask)})(v,f),v.push(r.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],g;if(v){let x=hi[v];g=gh.clone(x.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,v){let g;for(let x=0,M=c.length;x<M;x++){let b=c[x];if(b.cacheKey===v){g=b,++g.usedTimes;break}}return g===void 0&&(g=new Cu(r,v,f,s),c.push(g)),g},releaseProgram:function(f){if(--f.usedTimes==0){let v=c.indexOf(f);c[v]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function Uu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Lu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function tc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ic(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Lu),i.length>1&&i.sort(o||tc),n.length>1&&n.sort(o||tc)}}}function Du(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new ic,r.set(e,[n])):t>=i.length?(n=new ic,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Ou(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new st};break;case"SpotLight":t={position:new U,direction:new U,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new U,halfWidth:new U,halfHeight:new U}}return r[e.id]=t,t}}}var Nu=0;function Bu(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ku(r,e){let t=new Ou,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,a=new Qe,o=new Qe;return{setup:function(l,c){let h=0,u=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let p=0,m=0,y=0,f=0,v=0,g=0,x=0,M=0,b=0,S=0,w=0;l.sort(Bu);let D=c===!0?Math.PI:1;for(let R=0,N=l.length;R<N;R++){let A=l[R],B=A.color,k=A.intensity,ie=A.distance,he=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=B.r*k*D,u+=B.g*k*D,d+=B.b*k*D;else if(A.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(A.sh.coefficients[ae],k);w++}else if(A.isDirectionalLight){let ae=t.get(A);if(ae.color.copy(A.color).multiplyScalar(A.intensity*D),A.castShadow){let F=A.shadow,L=i.get(A);L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.directionalShadow[p]=L,n.directionalShadowMap[p]=he,n.directionalShadowMatrix[p]=A.shadow.matrix,g++}n.directional[p]=ae,p++}else if(A.isSpotLight){let ae=t.get(A);ae.position.setFromMatrixPosition(A.matrixWorld),ae.color.copy(B).multiplyScalar(k*D),ae.distance=ie,ae.coneCos=Math.cos(A.angle),ae.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),ae.decay=A.decay,n.spot[y]=ae;let F=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,F.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[y]=F.matrix,A.castShadow){let L=i.get(A);L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.spotShadow[y]=L,n.spotShadowMap[y]=he,M++}y++}else if(A.isRectAreaLight){let ae=t.get(A);ae.color.copy(B).multiplyScalar(k),ae.halfWidth.set(.5*A.width,0,0),ae.halfHeight.set(0,.5*A.height,0),n.rectArea[f]=ae,f++}else if(A.isPointLight){let ae=t.get(A);if(ae.color.copy(A.color).multiplyScalar(A.intensity*D),ae.distance=A.distance,ae.decay=A.decay,A.castShadow){let F=A.shadow,L=i.get(A);L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,L.shadowCameraNear=F.camera.near,L.shadowCameraFar=F.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=he,n.pointShadowMatrix[m]=A.shadow.matrix,x++}n.point[m]=ae,m++}else if(A.isHemisphereLight){let ae=t.get(A);ae.skyColor.copy(A.color).multiplyScalar(k*D),ae.groundColor.copy(A.groundColor).multiplyScalar(k*D),n.hemi[v]=ae,v++}}f>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let O=n.hash;O.directionalLength===p&&O.pointLength===m&&O.spotLength===y&&O.rectAreaLength===f&&O.hemiLength===v&&O.numDirectionalShadows===g&&O.numPointShadows===x&&O.numSpotShadows===M&&O.numSpotMaps===b&&O.numLightProbes===w||(n.directional.length=p,n.spot.length=y,n.rectArea.length=f,n.point.length=m,n.hemi.length=v,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,O.directionalLength=p,O.pointLength=m,O.spotLength=y,O.rectAreaLength=f,O.hemiLength=v,O.numDirectionalShadows=g,O.numPointShadows=x,O.numSpotShadows=M,O.numSpotMaps=b,O.numLightProbes=w,n.version=Nu++)},setupView:function(l,c){let h=0,u=0,d=0,p=0,m=0,y=c.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let g=l[f];if(g.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),h++}else if(g.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),d++}else if(g.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),o.identity(),a.copy(g.matrixWorld),a.premultiply(y),o.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(g.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),u++}else if(g.isHemisphereLight){let x=n.hemi[m];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(y),m++}}},state:n}}function nc(r,e){let t=new ku(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){n.push(s)}}}function Vu(r,e){let t=new WeakMap;return{get:function(i,n=0){let s=t.get(i),a;return s===void 0?(a=new nc(r,e),t.set(i,[a])):n>=s.length?(a=new nc(r,e),s.push(a)):a=s[n],a},dispose:function(){t=new WeakMap}}}var Ga=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zu(r,e,t){let i=new zi,n=new Se,s=new Se,a=new ct,o=new Ga({depthPacking:3201}),l=new Wa,c={},h=t.maxTextureSize,u={[Bi]:Rt,[Rt]:Bi,2:2},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new at(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let v=this.type;function g(S,w){let D=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Jt(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(w,null,D,d,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(w,null,D,p,y,null)}function x(S,w,D,O){let R=null,N=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=D.isPointLight===!0?l:o,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let A=R.uuid,B=w.uuid,k=c[A];k===void 0&&(k={},c[A]=k);let ie=k[B];ie===void 0&&(ie=R.clone(),k[B]=ie,w.addEventListener("dispose",b)),R=ie}return R.visible=w.visible,R.wireframe=w.wireframe,R.side=O===Si?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:u[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,D.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(r.properties.get(R).light=D),R}function M(S,w,D,O,R){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Si)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let A=e.update(S),B=S.material;if(Array.isArray(B)){let k=A.groups;for(let ie=0,he=k.length;ie<he;ie++){let ae=k[ie],F=B[ae.materialIndex];if(F&&F.visible){let L=x(S,F,O,R);S.onBeforeShadow(r,S,w,D,A,L,ae),r.renderBufferDirect(D,null,A,L,S,ae),S.onAfterShadow(r,S,w,D,A,L,ae)}}}else if(B.visible){let k=x(S,B,O,R);S.onBeforeShadow(r,S,w,D,A,k,null),r.renderBufferDirect(D,null,A,k,S,null),S.onAfterShadow(r,S,w,D,A,k,null)}}let N=S.children;for(let A=0,B=N.length;A<B;A++)M(N[A],w,D,O,R)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let D=c[w],O=S.target.uuid;O in D&&(D[O].dispose(),delete D[O])}}this.render=function(S,w,D){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let O=r.getRenderTarget(),R=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),A=r.state;A.setBlending(0),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let B=v!==Si&&this.type===Si,k=v===Si&&this.type!==Si;for(let ie=0,he=S.length;ie<he;ie++){let ae=S[ie],F=ae.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let L=F.getFrameExtents();if(n.multiply(L),s.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/L.x),n.x=s.x*L.x,F.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/L.y),n.y=s.y*L.y,F.mapSize.y=s.y)),F.map===null||B===!0||k===!0){let H=this.type!==Si?{minFilter:Bt,magFilter:Bt}:{};F.map!==null&&F.map.dispose(),F.map=new Jt(n.x,n.y,H),F.map.texture.name=ae.name+".shadowMap",F.camera.updateProjectionMatrix()}r.setRenderTarget(F.map),r.clear();let I=F.getViewportCount();for(let H=0;H<I;H++){let oe=F.getViewport(H);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),A.viewport(a),F.updateMatrices(ae,H),i=F.getFrustum(),M(w,D,F.camera,ae,this.type)}F.isPointLightShadow!==!0&&this.type===Si&&g(F,D),F.needsUpdate=!1}v=this.type,f.needsUpdate=!1,r.setRenderTarget(O,R,N)}}function Fu(r,e,t){let i=t.isWebGL2,n=new function(){let E=!1,fe=new ct,re=null,se=new ct(0,0,0,0);return{setMask:function(ce){re===ce||E||(r.colorMask(ce,ce,ce,ce),re=ce)},setLocked:function(ce){E=ce},setClear:function(ce,Re,De,ke,Xe){Xe===!0&&(ce*=ke,Re*=ke,De*=ke),fe.set(ce,Re,De,ke),se.equals(fe)===!1&&(r.clearColor(ce,Re,De,ke),se.copy(fe))},reset:function(){E=!1,re=null,se.set(-1,0,0,0)}}},s=new function(){let E=!1,fe=null,re=null,se=null;return{setTest:function(ce){ce?G(r.DEPTH_TEST):P(r.DEPTH_TEST)},setMask:function(ce){fe===ce||E||(r.depthMask(ce),fe=ce)},setFunc:function(ce){if(re!==ce){switch(ce){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}re=ce}},setLocked:function(ce){E=ce},setClear:function(ce){se!==ce&&(r.clearDepth(ce),se=ce)},reset:function(){E=!1,fe=null,re=null,se=null}}},a=new function(){let E=!1,fe=null,re=null,se=null,ce=null,Re=null,De=null,ke=null,Xe=null;return{setTest:function(Ne){E||(Ne?G(r.STENCIL_TEST):P(r.STENCIL_TEST))},setMask:function(Ne){fe===Ne||E||(r.stencilMask(Ne),fe=Ne)},setFunc:function(Ne,He,Ze){re===Ne&&se===He&&ce===Ze||(r.stencilFunc(Ne,He,Ze),re=Ne,se=He,ce=Ze)},setOp:function(Ne,He,Ze){Re===Ne&&De===He&&ke===Ze||(r.stencilOp(Ne,He,Ze),Re=Ne,De=He,ke=Ze)},setLocked:function(Ne){E=Ne},setClear:function(Ne){Xe!==Ne&&(r.clearStencil(Ne),Xe=Ne)},reset:function(){E=!1,fe=null,re=null,se=null,ce=null,Re=null,De=null,ke=null,Xe=null}}},o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,m=!1,y=null,f=null,v=null,g=null,x=null,M=null,b=null,S=new st(0,0,0),w=0,D=!1,O=null,R=null,N=null,A=null,B=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,he=0,ae=r.getParameter(r.VERSION);ae.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(ae)[1]),ie=he>=1):ae.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),ie=he>=2);let F=null,L={},I=r.getParameter(r.SCISSOR_BOX),H=r.getParameter(r.VIEWPORT),oe=new ct().fromArray(I),T=new ct().fromArray(H);function _(E,fe,re,se){let ce=new Uint8Array(4),Re=r.createTexture();r.bindTexture(E,Re),r.texParameteri(E,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(E,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let De=0;De<re;De++)!i||E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY?r.texImage2D(fe+De,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ce):r.texImage3D(fe,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,ce);return Re}let Y={};function G(E){c[E]!==!0&&(r.enable(E),c[E]=!0)}function P(E){c[E]!==!1&&(r.disable(E),c[E]=!1)}Y[r.TEXTURE_2D]=_(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=_(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Y[r.TEXTURE_2D_ARRAY]=_(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=_(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),G(r.DEPTH_TEST),s.setFunc(3),V(!1),te(1),G(r.CULL_FACE),W(0);let K={[Ki]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)K[103]=r.MIN,K[104]=r.MAX;else{let E=e.get("EXT_blend_minmax");E!==null&&(K[103]=E.MIN_EXT,K[104]=E.MAX_EXT)}let z={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ta]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[_a]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function W(E,fe,re,se,ce,Re,De,ke,Xe,Ne){if(E!==0){if(m===!1&&(G(r.BLEND),m=!0),E===5)ce=ce||fe,Re=Re||re,De=De||se,fe===f&&ce===x||(r.blendEquationSeparate(K[fe],K[ce]),f=fe,x=ce),re===v&&se===g&&Re===M&&De===b||(r.blendFuncSeparate(z[re],z[se],z[Re],z[De]),v=re,g=se,M=Re,b=De),ke.equals(S)!==!1&&Xe===w||(r.blendColor(ke.r,ke.g,ke.b,Xe),S.copy(ke),w=Xe),y=E,D=!1;else if(E!==y||Ne!==D){if(f===Ki&&x===Ki||(r.blendEquation(r.FUNC_ADD),f=Ki,x=Ki),Ne)switch(E){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}v=null,g=null,M=null,b=null,S.set(0,0,0),w=0,y=E,D=Ne}}else m===!0&&(P(r.BLEND),m=!1)}function V(E){O!==E&&(E?r.frontFace(r.CW):r.frontFace(r.CCW),O=E)}function te(E){E!==0?(G(r.CULL_FACE),E!==R&&(E===1?r.cullFace(r.BACK):E===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):P(r.CULL_FACE),R=E}function Z(E,fe,re){E?(G(r.POLYGON_OFFSET_FILL),A===fe&&B===re||(r.polygonOffset(fe,re),A=fe,B=re)):P(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:s,stencil:a},enable:G,disable:P,bindFramebuffer:function(E,fe){return h[E]!==fe&&(r.bindFramebuffer(E,fe),h[E]=fe,i&&(E===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=fe),E===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=fe)),!0)},drawBuffers:function(E,fe){let re=d,se=!1;if(E)if(re=u.get(fe),re===void 0&&(re=[],u.set(fe,re)),E.isWebGLMultipleRenderTargets){let ce=E.texture;if(re.length!==ce.length||re[0]!==r.COLOR_ATTACHMENT0){for(let Re=0,De=ce.length;Re<De;Re++)re[Re]=r.COLOR_ATTACHMENT0+Re;re.length=ce.length,se=!0}}else re[0]!==r.COLOR_ATTACHMENT0&&(re[0]=r.COLOR_ATTACHMENT0,se=!0);else re[0]!==r.BACK&&(re[0]=r.BACK,se=!0);se&&(t.isWebGL2?r.drawBuffers(re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(re))},useProgram:function(E){return p!==E&&(r.useProgram(E),p=E,!0)},setBlending:W,setMaterial:function(E,fe){E.side===2?P(r.CULL_FACE):G(r.CULL_FACE);let re=E.side===Rt;fe&&(re=!re),V(re),E.blending===1&&E.transparent===!1?W(0):W(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),s.setFunc(E.depthFunc),s.setTest(E.depthTest),s.setMask(E.depthWrite),n.setMask(E.colorWrite);let se=E.stencilWrite;a.setTest(se),se&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Z(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?G(r.SAMPLE_ALPHA_TO_COVERAGE):P(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:te,setLineWidth:function(E){E!==N&&(ie&&r.lineWidth(E),N=E)},setPolygonOffset:Z,setScissorTest:function(E){E?G(r.SCISSOR_TEST):P(r.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=r.TEXTURE0+k-1),F!==E&&(r.activeTexture(E),F=E)},bindTexture:function(E,fe,re){re===void 0&&(re=F===null?r.TEXTURE0+k-1:F);let se=L[re];se===void 0&&(se={type:void 0,texture:void 0},L[re]=se),se.type===E&&se.texture===fe||(F!==re&&(r.activeTexture(re),F=re),r.bindTexture(E,fe||Y[E]),se.type=E,se.texture=fe)},unbindTexture:function(){let E=L[F];E!==void 0&&E.type!==void 0&&(r.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,fe){let re=l.get(fe);re===void 0&&(re=new WeakMap,l.set(fe,re));let se=re.get(E);se===void 0&&(se=r.getUniformBlockIndex(fe,E.name),re.set(E,se))},uniformBlockBinding:function(E,fe){let re=l.get(fe).get(E);o.get(fe)!==re&&(r.uniformBlockBinding(fe,re,E.__bindingPointIndex),o.set(fe,re))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){oe.equals(E)===!1&&(r.scissor(E.x,E.y,E.z,E.w),oe.copy(E))},viewport:function(E){T.equals(E)===!1&&(r.viewport(E.x,E.y,E.z,E.w),T.copy(E))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},F=null,L={},h={},u=new WeakMap,d=[],p=null,m=!1,y=null,f=null,v=null,g=null,x=null,M=null,b=null,S=new st(0,0,0),w=0,D=!1,O=null,R=null,N=null,A=null,B=null,oe.set(0,0,r.canvas.width,r.canvas.height),T.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}}}function Hu(r,e,t,i,n,s,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return p?new OffscreenCanvas(T,_):dr("canvas")}function y(T,_,Y,G){let P=1;if((T.width>G||T.height>G)&&(P=G/Math.max(T.width,T.height)),P<1||_===!0){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let K=_?Ua:Math.floor,z=K(P*T.width),W=K(P*T.height);u===void 0&&(u=m(z,W));let V=Y?m(z,W):u;return V.width=z,V.height=W,V.getContext("2d").drawImage(T,0,0,z,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+z+"x"+W+")."),V}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T}return T}function f(T){return Ml(T.width)&&Ml(T.height)}function v(T,_){return T.generateMipmaps&&_&&T.minFilter!==Bt&&T.minFilter!==si}function g(T){r.generateMipmap(T)}function x(T,_,Y,G,P=!1){if(o===!1)return _;if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=_;if(_===r.RED&&(Y===r.FLOAT&&(K=r.R32F),Y===r.HALF_FLOAT&&(K=r.R16F),Y===r.UNSIGNED_BYTE&&(K=r.R8)),_===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(K=r.R8UI),Y===r.UNSIGNED_SHORT&&(K=r.R16UI),Y===r.UNSIGNED_INT&&(K=r.R32UI),Y===r.BYTE&&(K=r.R8I),Y===r.SHORT&&(K=r.R16I),Y===r.INT&&(K=r.R32I)),_===r.RG&&(Y===r.FLOAT&&(K=r.RG32F),Y===r.HALF_FLOAT&&(K=r.RG16F),Y===r.UNSIGNED_BYTE&&(K=r.RG8)),_===r.RGBA){let z=P?fs:lt.getTransfer(G);Y===r.FLOAT&&(K=r.RGBA32F),Y===r.HALF_FLOAT&&(K=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(K=z===ut?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return K!==r.R16F&&K!==r.R32F&&K!==r.RG16F&&K!==r.RG32F&&K!==r.RGBA16F&&K!==r.RGBA32F||e.get("EXT_color_buffer_float"),K}function M(T,_,Y){return v(T,Y)===!0||T.isFramebufferTexture&&T.minFilter!==Bt&&T.minFilter!==si?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function b(T){return T===Bt||T===Go||T===Gs?r.NEAREST:r.LINEAR}function S(T){let _=T.target;_.removeEventListener("dispose",S),(function(Y){let G=i.get(Y);if(G.__webglInit===void 0)return;let P=Y.source,K=d.get(P);if(K){let z=K[G.__cacheKey];z.usedTimes--,z.usedTimes===0&&D(Y),Object.keys(K).length===0&&d.delete(P)}i.remove(Y)})(_),_.isVideoTexture&&h.delete(_)}function w(T){let _=T.target;_.removeEventListener("dispose",w),(function(Y){let G=Y.texture,P=i.get(Y),K=i.get(G);if(K.__webglTexture!==void 0&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),Y.depthTexture&&Y.depthTexture.dispose(),Y.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(P.__webglFramebuffer[z]))for(let W=0;W<P.__webglFramebuffer[z].length;W++)r.deleteFramebuffer(P.__webglFramebuffer[z][W]);else r.deleteFramebuffer(P.__webglFramebuffer[z]);P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer[z])}else{if(Array.isArray(P.__webglFramebuffer))for(let z=0;z<P.__webglFramebuffer.length;z++)r.deleteFramebuffer(P.__webglFramebuffer[z]);else r.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&r.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let z=0;z<P.__webglColorRenderbuffer.length;z++)P.__webglColorRenderbuffer[z]&&r.deleteRenderbuffer(P.__webglColorRenderbuffer[z]);P.__webglDepthRenderbuffer&&r.deleteRenderbuffer(P.__webglDepthRenderbuffer)}if(Y.isWebGLMultipleRenderTargets)for(let z=0,W=G.length;z<W;z++){let V=i.get(G[z]);V.__webglTexture&&(r.deleteTexture(V.__webglTexture),a.memory.textures--),i.remove(G[z])}i.remove(G),i.remove(Y)})(_)}function D(T){let _=i.get(T);r.deleteTexture(_.__webglTexture);let Y=T.source;delete d.get(Y)[_.__cacheKey],a.memory.textures--}let O=0;function R(T,_){let Y=i.get(T);if(T.isVideoTexture&&(function(G){let P=a.render.frame;h.get(G)!==P&&(h.set(G,P),G.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){let G=T.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void he(Y,T,_);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+_)}let N={[On]:r.REPEAT,[bi]:r.CLAMP_TO_EDGE,[hr]:r.MIRRORED_REPEAT},A={[Bt]:r.NEAREST,[Go]:r.NEAREST_MIPMAP_NEAREST,[Gs]:r.NEAREST_MIPMAP_LINEAR,[si]:r.LINEAR,[$c]:r.LINEAR_MIPMAP_NEAREST,[us]:r.LINEAR_MIPMAP_LINEAR},B={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function k(T,_,Y){if(Y?(r.texParameteri(T,r.TEXTURE_WRAP_S,N[_.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,N[_.wrapT]),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,N[_.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,A[_.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,A[_.minFilter])):(r.texParameteri(T,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(T,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),_.wrapS===bi&&_.wrapT===bi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(T,r.TEXTURE_MAG_FILTER,b(_.magFilter)),r.texParameteri(T,r.TEXTURE_MIN_FILTER,b(_.minFilter)),_.minFilter!==Bt&&_.minFilter!==si&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,B[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let G=e.get("EXT_texture_filter_anisotropic");if(_.magFilter===Bt||_.minFilter!==Gs&&_.minFilter!==us||_.type===Di&&e.has("OES_texture_float_linear")===!1||o===!1&&_.type===ur&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||i.get(_).__currentAnisotropy)&&(r.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy)}}function ie(T,_){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",S));let G=_.source,P=d.get(G);P===void 0&&(P={},d.set(G,P));let K=(function(z){let W=[];return W.push(z.wrapS),W.push(z.wrapT),W.push(z.wrapR||0),W.push(z.magFilter),W.push(z.minFilter),W.push(z.anisotropy),W.push(z.internalFormat),W.push(z.format),W.push(z.type),W.push(z.generateMipmaps),W.push(z.premultiplyAlpha),W.push(z.flipY),W.push(z.unpackAlignment),W.push(z.colorSpace),W.join()})(_);if(K!==T.__cacheKey){P[K]===void 0&&(P[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),P[K].usedTimes++;let z=P[T.__cacheKey];z!==void 0&&(P[T.__cacheKey].usedTimes--,z.usedTimes===0&&D(_)),T.__cacheKey=K,T.__webglTexture=P[K].texture}return Y}function he(T,_,Y){let G=r.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=r.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=r.TEXTURE_3D);let P=ie(T,_),K=_.source;t.bindTexture(G,T.__webglTexture,r.TEXTURE0+Y);let z=i.get(K);if(K.version!==z.__version||P===!0){t.activeTexture(r.TEXTURE0+Y);let W=lt.getPrimaries(lt.workingColorSpace),V=_.colorSpace===di?null:lt.getPrimaries(_.colorSpace),te=_.colorSpace===di||W===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,_.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,_.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Z=(function(He){return!o&&(He.wrapS!==bi||He.wrapT!==bi||He.minFilter!==Bt&&He.minFilter!==si)})(_)&&f(_.image)===!1,E=y(_.image,Z,!1,n.maxTextureSize);E=oe(_,E);let fe=f(E)||o,re=s.convert(_.format,_.colorSpace),se,ce=s.convert(_.type),Re=x(_.internalFormat,re,ce,_.colorSpace,_.isVideoTexture);k(G,_,fe);let De=_.mipmaps,ke=o&&_.isVideoTexture!==!0&&Re!==Ec,Xe=z.__version===void 0||P===!0,Ne=M(_,E,fe);if(_.isDepthTexture)Re=r.DEPTH_COMPONENT,o?Re=_.type===Di?r.DEPTH_COMPONENT32F:_.type===Li?r.DEPTH_COMPONENT24:_.type===nn?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:_.type===Di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===rn&&Re===r.DEPTH_COMPONENT&&_.type!==Eo&&_.type!==Li&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=Li,ce=s.convert(_.type)),_.format===Nn&&Re===r.DEPTH_COMPONENT&&(Re=r.DEPTH_STENCIL,_.type!==nn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=nn,ce=s.convert(_.type))),Xe&&(ke?t.texStorage2D(r.TEXTURE_2D,1,Re,E.width,E.height):t.texImage2D(r.TEXTURE_2D,0,Re,E.width,E.height,0,re,ce,null));else if(_.isDataTexture)if(De.length>0&&fe){ke&&Xe&&t.texStorage2D(r.TEXTURE_2D,Ne,Re,De[0].width,De[0].height);for(let He=0,Ze=De.length;He<Ze;He++)se=De[He],ke?t.texSubImage2D(r.TEXTURE_2D,He,0,0,se.width,se.height,re,ce,se.data):t.texImage2D(r.TEXTURE_2D,He,Re,se.width,se.height,0,re,ce,se.data);_.generateMipmaps=!1}else ke?(Xe&&t.texStorage2D(r.TEXTURE_2D,Ne,Re,E.width,E.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,re,ce,E.data)):t.texImage2D(r.TEXTURE_2D,0,Re,E.width,E.height,0,re,ce,E.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ke&&Xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,Re,De[0].width,De[0].height,E.depth);for(let He=0,Ze=De.length;He<Ze;He++)se=De[He],_.format!==ui?re!==null?ke?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,He,0,0,0,se.width,se.height,E.depth,re,se.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,He,Re,se.width,se.height,E.depth,0,se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?t.texSubImage3D(r.TEXTURE_2D_ARRAY,He,0,0,0,se.width,se.height,E.depth,re,ce,se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,He,Re,se.width,se.height,E.depth,0,re,ce,se.data)}else{ke&&Xe&&t.texStorage2D(r.TEXTURE_2D,Ne,Re,De[0].width,De[0].height);for(let He=0,Ze=De.length;He<Ze;He++)se=De[He],_.format!==ui?re!==null?ke?t.compressedTexSubImage2D(r.TEXTURE_2D,He,0,0,se.width,se.height,re,se.data):t.compressedTexImage2D(r.TEXTURE_2D,He,Re,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?t.texSubImage2D(r.TEXTURE_2D,He,0,0,se.width,se.height,re,ce,se.data):t.texImage2D(r.TEXTURE_2D,He,Re,se.width,se.height,0,re,ce,se.data)}else if(_.isDataArrayTexture)ke?(Xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,Re,E.width,E.height,E.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,E.width,E.height,E.depth,re,ce,E.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,Re,E.width,E.height,E.depth,0,re,ce,E.data);else if(_.isData3DTexture)ke?(Xe&&t.texStorage3D(r.TEXTURE_3D,Ne,Re,E.width,E.height,E.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,E.width,E.height,E.depth,re,ce,E.data)):t.texImage3D(r.TEXTURE_3D,0,Re,E.width,E.height,E.depth,0,re,ce,E.data);else if(_.isFramebufferTexture){if(Xe)if(ke)t.texStorage2D(r.TEXTURE_2D,Ne,Re,E.width,E.height);else{let He=E.width,Ze=E.height;for(let mt=0;mt<Ne;mt++)t.texImage2D(r.TEXTURE_2D,mt,Re,He,Ze,0,re,ce,null),He>>=1,Ze>>=1}}else if(De.length>0&&fe){ke&&Xe&&t.texStorage2D(r.TEXTURE_2D,Ne,Re,De[0].width,De[0].height);for(let He=0,Ze=De.length;He<Ze;He++)se=De[He],ke?t.texSubImage2D(r.TEXTURE_2D,He,0,0,re,ce,se):t.texImage2D(r.TEXTURE_2D,He,Re,re,ce,se);_.generateMipmaps=!1}else ke?(Xe&&t.texStorage2D(r.TEXTURE_2D,Ne,Re,E.width,E.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,re,ce,E)):t.texImage2D(r.TEXTURE_2D,0,Re,re,ce,E);v(_,fe)&&g(G),z.__version=K.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ae(T,_,Y,G,P,K){let z=s.convert(Y.format,Y.colorSpace),W=s.convert(Y.type),V=x(Y.internalFormat,z,W,Y.colorSpace);if(!i.get(_).__hasExternalTextures){let te=Math.max(1,_.width>>K),Z=Math.max(1,_.height>>K);P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?t.texImage3D(P,K,V,te,Z,_.depth,0,z,W,null):t.texImage2D(P,K,V,te,Z,0,z,W,null)}t.bindFramebuffer(r.FRAMEBUFFER,T),H(_)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,G,P,i.get(Y).__webglTexture,0,I(_)):(P===r.TEXTURE_2D||P>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,G,P,i.get(Y).__webglTexture,K),t.bindFramebuffer(r.FRAMEBUFFER,null)}function F(T,_,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,T),_.depthBuffer&&!_.stencilBuffer){let G=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(Y||H(_)){let P=_.depthTexture;P&&P.isDepthTexture&&(P.type===Di?G=r.DEPTH_COMPONENT32F:P.type===Li&&(G=r.DEPTH_COMPONENT24));let K=I(_);H(_)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,K,G,_.width,_.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,K,G,_.width,_.height)}else r.renderbufferStorage(r.RENDERBUFFER,G,_.width,_.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,T)}else if(_.depthBuffer&&_.stencilBuffer){let G=I(_);Y&&H(_)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,G,r.DEPTH24_STENCIL8,_.width,_.height):H(_)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,G,r.DEPTH24_STENCIL8,_.width,_.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,_.width,_.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,T)}else{let G=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let P=0;P<G.length;P++){let K=G[P],z=s.convert(K.format,K.colorSpace),W=s.convert(K.type),V=x(K.internalFormat,z,W,K.colorSpace),te=I(_);Y&&H(_)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,te,V,_.width,_.height):H(_)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,V,_.width,_.height):r.renderbufferStorage(r.RENDERBUFFER,V,_.width,_.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function L(T){let _=i.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");(function(G,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,G),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(P.depthTexture).__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),R(P.depthTexture,0);let K=i.get(P.depthTexture).__webglTexture,z=I(P);if(P.depthTexture.format===rn)H(P)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0);else{if(P.depthTexture.format!==Nn)throw new Error("Unknown depthTexture format");H(P)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0)}})(_.__webglFramebuffer,T)}else if(Y){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)t.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]=r.createRenderbuffer(),F(_.__webglDepthbuffer[G],T,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=r.createRenderbuffer(),F(_.__webglDepthbuffer,T,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function I(T){return Math.min(n.maxSamples,T.samples)}function H(T){let _=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function oe(T,_){let Y=T.colorSpace,G=T.format,P=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Ia||Y!==wi&&Y!==di&&(lt.getTransfer(Y)===ut?o===!1?e.has("EXT_sRGB")===!0&&G===ui?(T.format=Ia,T.minFilter=si,T.generateMipmaps=!1):_=ys.sRGBToLinear(_):G===ui&&P===tn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),_}this.allocateTextureUnit=function(){let T=O;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),O+=1,T},this.resetTextureUnits=function(){O=0},this.setTexture2D=R,this.setTexture2DArray=function(T,_){let Y=i.get(T);T.version>0&&Y.__version!==T.version?he(Y,T,_):t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+_)},this.setTexture3D=function(T,_){let Y=i.get(T);T.version>0&&Y.__version!==T.version?he(Y,T,_):t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+_)},this.setTextureCube=function(T,_){let Y=i.get(T);T.version>0&&Y.__version!==T.version?(function(G,P,K){if(P.image.length!==6)return;let z=ie(G,P),W=P.source;t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+K);let V=i.get(W);if(W.version!==V.__version||z===!0){t.activeTexture(r.TEXTURE0+K);let te=lt.getPrimaries(lt.workingColorSpace),Z=P.colorSpace===di?null:lt.getPrimaries(P.colorSpace),E=P.colorSpace===di||te===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let fe=P.isCompressedTexture||P.image[0].isCompressedTexture,re=P.image[0]&&P.image[0].isDataTexture,se=[];for(let We=0;We<6;We++)se[We]=fe||re?re?P.image[We].image:P.image[We]:y(P.image[We],!1,!0,n.maxCubemapSize),se[We]=oe(P,se[We]);let ce=se[0],Re=f(ce)||o,De=s.convert(P.format,P.colorSpace),ke=s.convert(P.type),Xe=x(P.internalFormat,De,ke,P.colorSpace),Ne=o&&P.isVideoTexture!==!0,He=V.__version===void 0||z===!0,Ze,mt=M(P,ce,Re);if(k(r.TEXTURE_CUBE_MAP,P,Re),fe){Ne&&He&&t.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Xe,ce.width,ce.height);for(let We=0;We<6;We++){Ze=se[We].mipmaps;for(let tt=0;tt<Ze.length;tt++){let Ke=Ze[tt];P.format!==ui?De!==null?Ne?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt,0,0,Ke.width,Ke.height,De,Ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt,Xe,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt,0,0,Ke.width,Ke.height,De,ke,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt,Xe,Ke.width,Ke.height,0,De,ke,Ke.data)}}}else{Ze=P.mipmaps,Ne&&He&&(Ze.length>0&&mt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Xe,se[0].width,se[0].height));for(let We=0;We<6;We++)if(re){Ne?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,se[We].width,se[We].height,De,ke,se[We].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Xe,se[We].width,se[We].height,0,De,ke,se[We].data);for(let tt=0;tt<Ze.length;tt++){let Ke=Ze[tt].image[We].image;Ne?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt+1,0,0,Ke.width,Ke.height,De,ke,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt+1,Xe,Ke.width,Ke.height,0,De,ke,Ke.data)}}else{Ne?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,De,ke,se[We]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Xe,De,ke,se[We]);for(let tt=0;tt<Ze.length;tt++){let Ke=Ze[tt];Ne?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt+1,0,0,De,ke,Ke.image[We]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt+1,Xe,De,ke,Ke.image[We])}}}v(P,Re)&&g(r.TEXTURE_CUBE_MAP),V.__version=W.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version})(Y,T,_):t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+_)},this.rebindTextures=function(T,_,Y){let G=i.get(T);_!==void 0&&ae(G.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&L(T)},this.setupRenderTarget=function(T){let _=T.texture,Y=i.get(T),G=i.get(_);T.addEventListener("dispose",w),T.isWebGLMultipleRenderTargets!==!0&&(G.__webglTexture===void 0&&(G.__webglTexture=r.createTexture()),G.__version=_.version,a.memory.textures++);let P=T.isWebGLCubeRenderTarget===!0,K=T.isWebGLMultipleRenderTargets===!0,z=f(T)||o;if(P){Y.__webglFramebuffer=[];for(let W=0;W<6;W++)if(o&&_.mipmaps&&_.mipmaps.length>0){Y.__webglFramebuffer[W]=[];for(let V=0;V<_.mipmaps.length;V++)Y.__webglFramebuffer[W][V]=r.createFramebuffer()}else Y.__webglFramebuffer[W]=r.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){Y.__webglFramebuffer=[];for(let W=0;W<_.mipmaps.length;W++)Y.__webglFramebuffer[W]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(K)if(n.drawBuffers){let W=T.texture;for(let V=0,te=W.length;V<te;V++){let Z=i.get(W[V]);Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&H(T)===!1){let W=K?_:[_];Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let V=0;V<W.length;V++){let te=W[V];Y.__webglColorRenderbuffer[V]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[V]);let Z=s.convert(te.format,te.colorSpace),E=s.convert(te.type),fe=x(te.internalFormat,Z,E,te.colorSpace,T.isXRRenderTarget===!0),re=I(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,fe,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,Y.__webglColorRenderbuffer[V])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),F(Y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(P){t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture),k(r.TEXTURE_CUBE_MAP,_,z);for(let W=0;W<6;W++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)ae(Y.__webglFramebuffer[W][V],T,_,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,V);else ae(Y.__webglFramebuffer[W],T,_,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);v(_,z)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){let W=T.texture;for(let V=0,te=W.length;V<te;V++){let Z=W[V],E=i.get(Z);t.bindTexture(r.TEXTURE_2D,E.__webglTexture),k(r.TEXTURE_2D,Z,z),ae(Y.__webglFramebuffer,T,Z,r.COLOR_ATTACHMENT0+V,r.TEXTURE_2D,0),v(Z,z)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let W=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?W=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(W,G.__webglTexture),k(W,_,z),o&&_.mipmaps&&_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)ae(Y.__webglFramebuffer[V],T,_,r.COLOR_ATTACHMENT0,W,V);else ae(Y.__webglFramebuffer,T,_,r.COLOR_ATTACHMENT0,W,0);v(_,z)&&g(W),t.unbindTexture()}T.depthBuffer&&L(T)},this.updateRenderTargetMipmap=function(T){let _=f(T)||o,Y=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let G=0,P=Y.length;G<P;G++){let K=Y[G];if(v(K,_)){let z=T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,W=i.get(K).__webglTexture;t.bindTexture(z,W),g(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(o&&T.samples>0&&H(T)===!1){let _=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],Y=T.width,G=T.height,P=r.COLOR_BUFFER_BIT,K=[],z=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=i.get(T),V=T.isWebGLMultipleRenderTargets===!0;if(V)for(let te=0;te<_.length;te++)t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,W.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let te=0;te<_.length;te++){K.push(r.COLOR_ATTACHMENT0+te),T.depthBuffer&&K.push(z);let Z=W.__ignoreDepthValues!==void 0&&W.__ignoreDepthValues;if(Z===!1&&(T.depthBuffer&&(P|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&(P|=r.STENCIL_BUFFER_BIT)),V&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,W.__webglColorRenderbuffer[te]),Z===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[z]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[z])),V){let E=i.get(_[te]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,E,0)}r.blitFramebuffer(0,0,Y,G,0,0,Y,G,P,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,K)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),V)for(let te=0;te<_.length;te++){t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let Z=i.get(_[te]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,W.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.TEXTURE_2D,Z,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=H}function Gu(r,e,t){let i=t.isWebGL2;return{convert:function(n,s=""){let a,o=lt.getTransfer(s);if(n===tn)return r.UNSIGNED_BYTE;if(n===Mc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===Eo)return r.UNSIGNED_SHORT;if(n===vc)return r.INT;if(n===Li)return r.UNSIGNED_INT;if(n===Di)return r.FLOAT;if(n===ur)return i?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===ui)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===rn)return r.DEPTH_COMPONENT;if(n===Nn)return r.DEPTH_STENCIL;if(n===Ia)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===Ac)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===bc)return r.RG_INTEGER;if(n===wc)return r.RGBA_INTEGER;if(n===Ws||n===qs||n===Xs||n===js)if(o===ut){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===Ws)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===Ws)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Wo||n===qo||n===Xo||n===jo){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===Wo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Ec)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===Jo||n===Yo){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===Jo)return o===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===Zo||n===Ko||n===Qo||n===$o||n===el||n===tl||n===il||n===nl||n===rl||n===sl||n===al||n===ol||n===ll||n===cl){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===Zo)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===Js||n===hl||n===ul){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===Js)return o===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===dl||n===pl||n===fl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===Js)return a.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===nn?i?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var qa=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wu={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),v=this._getHandJoint(c,y);f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wu)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xa=class extends ki{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,y=t.getContextAttributes(),f=null,v=null,g=[],x=[],M=new Se,b=null,S=new _t;S.layers.enable(1),S.viewport=new ct;let w=new _t;w.layers.enable(2),w.viewport=new ct;let D=[S,w],O=new qa;O.layers.enable(1),O.layers.enable(2);let R=null,N=null;function A(I){let H=x.indexOf(I.inputSource);if(H===-1)return;let oe=g[H];oe!==void 0&&(oe.update(I.inputSource,I.frame,c||a),oe.dispatchEvent({type:I.type,data:I.inputSource}))}function B(){n.removeEventListener("select",A),n.removeEventListener("selectstart",A),n.removeEventListener("selectend",A),n.removeEventListener("squeeze",A),n.removeEventListener("squeezestart",A),n.removeEventListener("squeezeend",A),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",k);for(let I=0;I<g.length;I++){let H=x[I];H!==null&&(x[I]=null,g[I].disconnect(H))}R=null,N=null,e.setRenderTarget(f),p=null,d=null,u=null,n=null,v=null,L.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}function k(I){for(let H=0;H<I.removed.length;H++){let oe=I.removed[H],T=x.indexOf(oe);T>=0&&(x[T]=null,g[T].disconnect(oe))}for(let H=0;H<I.added.length;H++){let oe=I.added[H],T=x.indexOf(oe);if(T===-1){for(let Y=0;Y<g.length;Y++){if(Y>=x.length){x.push(oe),T=Y;break}if(x[Y]===null){x[Y]=oe,T=Y;break}}if(T===-1)break}let _=g[T];_&&_.connect(oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let H=g[I];return H===void 0&&(H=new ar,g[I]=H),H.getTargetRaySpace()},this.getControllerGrip=function(I){let H=g[I];return H===void 0&&(H=new ar,g[I]=H),H.getGripSpace()},this.getHand=function(I){let H=g[I];return H===void 0&&(H=new ar,g[I]=H),H.getHandSpace()},this.setFramebufferScaleFactor=function(I){s=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(I){if(n=I,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",A),n.addEventListener("selectstart",A),n.addEventListener("selectend",A),n.addEventListener("squeeze",A),n.addEventListener("squeezestart",A),n.addEventListener("squeezeend",A),n.addEventListener("end",B),n.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let H={antialias:n.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,H),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Jt(p.framebufferWidth,p.framebufferHeight,{format:ui,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let H=null,oe=null,T=null;y.depth&&(T=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=y.stencil?Nn:rn,oe=y.stencil?nn:Li);let _={colorFormat:t.RGBA8,depthFormat:T,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(_),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Jt(d.textureWidth,d.textureHeight,{format:ui,type:tn,depthTexture:new zn(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(v).__ignoreDepthValues=d.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),L.setContext(n),L.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let ie=new U,he=new U;function ae(I,H){H===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(H.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(n===null)return;O.near=w.near=S.near=I.near,O.far=w.far=S.far=I.far,R===O.near&&N===O.far||(n.updateRenderState({depthNear:O.near,depthFar:O.far}),R=O.near,N=O.far);let H=I.parent,oe=O.cameras;ae(O,H);for(let T=0;T<oe.length;T++)ae(oe[T],H);oe.length===2?(function(T,_,Y){ie.setFromMatrixPosition(_.matrixWorld),he.setFromMatrixPosition(Y.matrixWorld);let G=ie.distanceTo(he),P=_.projectionMatrix.elements,K=Y.projectionMatrix.elements,z=P[14]/(P[10]-1),W=P[14]/(P[10]+1),V=(P[9]+1)/P[5],te=(P[9]-1)/P[5],Z=(P[8]-1)/P[0],E=(K[8]+1)/K[0],fe=z*Z,re=z*E,se=G/(-Z+E),ce=se*-Z;_.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(ce),T.translateZ(se),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert();let Re=z+se,De=W+se,ke=fe-ce,Xe=re+(G-ce),Ne=V*W/De*Re,He=te*W/De*Re;T.projectionMatrix.makePerspective(ke,Xe,Ne,He,Re,De),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()})(O,S,w):O.projectionMatrix.copy(S.projectionMatrix),(function(T,_,Y){Y===null?T.matrix.copy(_.matrixWorld):(T.matrix.copy(Y.matrixWorld),T.matrix.invert(),T.matrix.multiply(_.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(_.projectionMatrix),T.projectionMatrixInverse.copy(_.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Pa*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(I,O,H)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)};let F=null,L=new Ic;L.setAnimationLoop((function(I,H){if(h=H.getViewerPose(c||a),m=H,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let T=!1;oe.length!==O.cameras.length&&(O.cameras.length=0,T=!0);for(let _=0;_<oe.length;_++){let Y=oe[_],G=null;if(p!==null)G=p.getViewport(Y);else{let K=u.getViewSubImage(d,Y);G=K.viewport,_===0&&(e.setRenderTargetTextures(v,K.colorTexture,d.ignoreDepthValues?void 0:K.depthStencilTexture),e.setRenderTarget(v))}let P=D[_];P===void 0&&(P=new _t,P.layers.enable(_),P.viewport=new ct,D[_]=P),P.matrix.fromArray(Y.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Y.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(G.x,G.y,G.width,G.height),_===0&&(O.matrix.copy(P.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),T===!0&&O.cameras.push(P)}}for(let oe=0;oe<g.length;oe++){let T=x[oe],_=g[oe];T!==null&&_!==void 0&&_.update(T,H,c||a)}F&&F(I,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),m=null})),this.setAnimationLoop=function(I){F=I},this.dispose=function(){}}};function qu(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===Rt&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===Rt&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap){n.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,n.lightMapTransform)}s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,Cc(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Rt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Xu(r,e,t,i){let n={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(u,d,p,m){let y=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let v=m[f];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return m[f]=y,!0}else if(v.equals(y)===!1)return v.copy(y),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(f){let v=f.uniforms,g=0,x=16;for(let b=0,S=v.length;b<S;b++){let w=Array.isArray(v[b])?v[b]:[v[b]];for(let D=0,O=w.length;D<O;D++){let R=w[D],N=Array.isArray(R.value)?R.value:[R.value];for(let A=0,B=N.length;A<B;A++){let k=c(N[A]),ie=g%x;ie!==0&&x-ie<k.boundary&&(g+=x-ie),R.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=g,g+=k.storage}}}let M=g%x;M>0&&(g+=x-M),f.__size=g,f.__cache={}})(u),p=(function(f){let v=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let g=r.createBuffer(),x=f.__size,M=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,x,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,g),g})(u),n[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let y=e.render.frame;s[u.id]!==y&&((function(f){let v=n[f.id],g=f.uniforms,x=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let M=0,b=g.length;M<b;M++){let S=Array.isArray(g[M])?g[M]:[g[M]];for(let w=0,D=S.length;w<D;w++){let O=S[w];if(l(O,M,w,x)===!0){let R=O.__offset,N=Array.isArray(O.value)?O.value:[O.value],A=0;for(let B=0;B<N.length;B++){let k=N[B],ie=c(k);typeof k=="number"||typeof k=="boolean"?(O.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,R+A,O.__data)):k.isMatrix3?(O.__data[0]=k.elements[0],O.__data[1]=k.elements[1],O.__data[2]=k.elements[2],O.__data[3]=0,O.__data[4]=k.elements[3],O.__data[5]=k.elements[4],O.__data[6]=k.elements[5],O.__data[7]=0,O.__data[8]=k.elements[6],O.__data[9]=k.elements[7],O.__data[10]=k.elements[8],O.__data[11]=0):(k.toArray(O.__data,A),A+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,R,O.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=y)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var mr=class{constructor(e={}){let{canvas:t=th(),context:i=null,depth:n=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:a;let p=new Uint32Array(4),m=new Int32Array(4),y=null,f=null,v=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this._useLegacyLights=!1,this.toneMapping=Oi,this.toneMappingExposure=1;let x=this,M=!1,b=0,S=0,w=null,D=-1,O=null,R=new ct,N=new ct,A=null,B=new st(0),k=0,ie=t.width,he=t.height,ae=1,F=null,L=null,I=new ct(0,0,ie,he),H=new ct(0,0,ie,he),oe=!1,T=new zi,_=!1,Y=!1,G=null,P=new Qe,K=new Se,z=new U,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function V(){return w===null?ae:1}let te,Z,E,fe,re,se,ce,Re,De,ke,Xe,Ne,He,Ze,mt,We,tt,Ke,Ei,Kt,Qt,Ct,Ot,Ti,ue=i;function pn(C,ee){for(let q=0;q<C.length;q++){let ne=C[q],Q=t.getContext(ne,ee);if(Q!==null)return Q}return null}try{let C={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Dr,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",Yn,!1),ue===null){let ee=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&ee.shift(),ue=pn(ee,C),ue===null)throw pn(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ue instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ue.getShaderPrecisionFormat===void 0&&(ue.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function _i(){te=new _h(ue),Z=new bh(ue,te,e),te.init(Z),Ct=new Gu(ue,te,Z),E=new Fu(ue,te,Z),fe=new Ih(ue),re=new Uu,se=new Hu(ue,te,E,re,Z,Ct,fe),ce=new Eh(x),Re=new Th(x),De=new vh(ue,Z),Ot=new Sh(ue,te,De,Z),ke=new Rh(ue,De,fe,Ot),Xe=new Dh(ue,ke,De,fe),Ei=new Lh(ue,Z,se),We=new wh(re),Ne=new Pu(x,ce,Re,te,Z,Ot,We),He=new qu(x,re),Ze=new Du,mt=new Vu(te,Z),Ke=new Mh(x,ce,Re,E,Xe,d,l),tt=new zu(x,Xe,Z),Ti=new Xu(ue,fe,Z,E),Kt=new Ah(ue,te,fe,Z),Qt=new Ch(ue,te,fe,Z),fe.programs=Ne.programs,x.capabilities=Z,x.extensions=te,x.properties=re,x.renderLists=Ze,x.shadowMap=tt,x.state=E,x.info=fe}_i();let bt=new Xa(x,ue);function Dr(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=fe.autoReset,ee=tt.enabled,q=tt.autoUpdate,ne=tt.needsUpdate,Q=tt.type;_i(),fe.autoReset=C,tt.enabled=ee,tt.autoUpdate=q,tt.needsUpdate=ne,tt.type=Q}function Yn(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $(C){let ee=C.target;ee.removeEventListener("dispose",$),(function(q){(function(ne){let Q=re.get(ne).programs;Q!==void 0&&(Q.forEach((function(xe){Ne.releaseProgram(xe)})),ne.isShaderMaterial&&Ne.releaseShaderCache(ne))})(q),re.remove(q)})(ee)}function ye(C,ee,q){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=Rt,C.needsUpdate=!0,Ge(C,ee,q),C.side=Bi,C.needsUpdate=!0,Ge(C,ee,q),C.side=2):Ge(C,ee,q)}this.xr=bt,this.getContext=function(){return ue},this.getContextAttributes=function(){return ue.getContextAttributes()},this.forceContextLoss=function(){let C=te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(C){C!==void 0&&(ae=C,this.setSize(ie,he,!1))},this.getSize=function(C){return C.set(ie,he)},this.setSize=function(C,ee,q=!0){bt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ie=C,he=ee,t.width=Math.floor(C*ae),t.height=Math.floor(ee*ae),q===!0&&(t.style.width=C+"px",t.style.height=ee+"px"),this.setViewport(0,0,C,ee))},this.getDrawingBufferSize=function(C){return C.set(ie*ae,he*ae).floor()},this.setDrawingBufferSize=function(C,ee,q){ie=C,he=ee,ae=q,t.width=Math.floor(C*q),t.height=Math.floor(ee*q),this.setViewport(0,0,C,ee)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(I)},this.setViewport=function(C,ee,q,ne){C.isVector4?I.set(C.x,C.y,C.z,C.w):I.set(C,ee,q,ne),E.viewport(R.copy(I).multiplyScalar(ae).floor())},this.getScissor=function(C){return C.copy(H)},this.setScissor=function(C,ee,q,ne){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,ee,q,ne),E.scissor(N.copy(H).multiplyScalar(ae).floor())},this.getScissorTest=function(){return oe},this.setScissorTest=function(C){E.setScissorTest(oe=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){L=C},this.getClearColor=function(C){return C.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(C=!0,ee=!0,q=!0){let ne=0;if(C){let Q=!1;if(w!==null){let xe=w.texture.format;Q=xe===wc||xe===bc||xe===Ac}if(Q){let xe=w.texture.type,Ie=xe===tn||xe===Li||xe===Eo||xe===nn||xe===Mc||xe===Sc,Ee=Ke.getClearColor(),Ue=Ke.getClearAlpha(),Be=Ee.r,Ve=Ee.g,de=Ee.b;Ie?(p[0]=Be,p[1]=Ve,p[2]=de,p[3]=Ue,ue.clearBufferuiv(ue.COLOR,0,p)):(m[0]=Be,m[1]=Ve,m[2]=de,m[3]=Ue,ue.clearBufferiv(ue.COLOR,0,m))}else ne|=ue.COLOR_BUFFER_BIT}ee&&(ne|=ue.DEPTH_BUFFER_BIT),q&&(ne|=ue.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Dr,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",Yn,!1),Ze.dispose(),mt.dispose(),re.dispose(),ce.dispose(),Re.dispose(),Xe.dispose(),Ot.dispose(),Ti.dispose(),Ne.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Ae),bt.removeEventListener("sessionend",X),G&&(G.dispose(),G=null),j.stop()},this.renderBufferDirect=function(C,ee,q,ne,Q,xe){ee===null&&(ee=W);let Ie=Q.isMesh&&Q.matrixWorld.determinant()<0,Ee=(function(Fe,$e,it,_e,me){$e.isScene!==!0&&($e=W),se.resetTextureUnits();let Pe=$e.fog,qe=_e.isMeshStandardMaterial?$e.environment:null,je=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:wi,nt=(_e.isMeshStandardMaterial?Re:ce).get(_e.envMap||qe),ht=_e.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ft=!!it.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),$t=!!it.morphAttributes.position,ot=!!it.morphAttributes.normal,wt=!!it.morphAttributes.color,li=Oi;_e.toneMapped&&(w!==null&&w.isXRRenderTarget!==!0||(li=x.toneMapping));let Pt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Vt=Pt!==void 0?Pt.length:0,Ye=re.get(_e),Zn=f.state.lights;if(_===!0&&(Y===!0||Fe!==O)){let qt=Fe===O&&_e.id===D;We.setState(_e,Fe,qt)}let ei=!1;_e.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Zn.state.version||Ye.outputColorSpace!==je||me.isBatchedMesh&&Ye.batching===!1?ei=!0:me.isBatchedMesh||Ye.batching!==!0?me.isInstancedMesh&&Ye.instancing===!1?ei=!0:me.isInstancedMesh||Ye.instancing!==!0?me.isSkinnedMesh&&Ye.skinning===!1?ei=!0:me.isSkinnedMesh||Ye.skinning!==!0?me.isInstancedMesh&&Ye.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&Ye.instancingColor===!1&&me.instanceColor!==null||Ye.envMap!==nt||_e.fog===!0&&Ye.fog!==Pe?ei=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===We.numPlanes&&Ye.numIntersection===We.numIntersection?(Ye.vertexAlphas!==ht||Ye.vertexTangents!==ft||Ye.morphTargets!==$t||Ye.morphNormals!==ot||Ye.morphColors!==wt||Ye.toneMapping!==li||Z.isWebGL2===!0&&Ye.morphTargetsCount!==Vt)&&(ei=!0):ei=!0:ei=!0:ei=!0:ei=!0:(ei=!0,Ye.__version=_e.version);let Wi=Ye.currentProgram;ei===!0&&(Wi=Ge(_e,$e,me));let Fo=!1,Kn=!1,zs=!1,Ut=Wi.getUniforms(),qi=Ye.uniforms;if(E.useProgram(Wi.program)&&(Fo=!0,Kn=!0,zs=!0),_e.id!==D&&(D=_e.id,Kn=!0),Fo||O!==Fe){Ut.setValue(ue,"projectionMatrix",Fe.projectionMatrix),Ut.setValue(ue,"viewMatrix",Fe.matrixWorldInverse);let qt=Ut.map.cameraPosition;qt!==void 0&&qt.setValue(ue,z.setFromMatrixPosition(Fe.matrixWorld)),Z.logarithmicDepthBuffer&&Ut.setValue(ue,"logDepthBufFC",2/(Math.log(Fe.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Ut.setValue(ue,"isOrthographic",Fe.isOrthographicCamera===!0),O!==Fe&&(O=Fe,Kn=!0,zs=!0)}if(me.isSkinnedMesh){Ut.setOptional(ue,me,"bindMatrix"),Ut.setOptional(ue,me,"bindMatrixInverse");let qt=me.skeleton;qt&&(Z.floatVertexTextures?(qt.boneTexture===null&&qt.computeBoneTexture(),Ut.setValue(ue,"boneTexture",qt.boneTexture,se)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}me.isBatchedMesh&&(Ut.setOptional(ue,me,"batchingTexture"),Ut.setValue(ue,"batchingTexture",me._matricesTexture,se));let Fs=it.morphAttributes;(Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0&&Z.isWebGL2===!0)&&Ei.update(me,it,Wi),(Kn||Ye.receiveShadow!==me.receiveShadow)&&(Ye.receiveShadow=me.receiveShadow,Ut.setValue(ue,"receiveShadow",me.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(qi.envMap.value=nt,qi.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),Kn&&(Ut.setValue(ue,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&(ti=zs,(ci=qi).ambientLightColor.needsUpdate=ti,ci.lightProbe.needsUpdate=ti,ci.directionalLights.needsUpdate=ti,ci.directionalLightShadows.needsUpdate=ti,ci.pointLights.needsUpdate=ti,ci.pointLightShadows.needsUpdate=ti,ci.spotLights.needsUpdate=ti,ci.spotLightShadows.needsUpdate=ti,ci.rectAreaLights.needsUpdate=ti,ci.hemisphereLights.needsUpdate=ti),Pe&&_e.fog===!0&&He.refreshFogUniforms(qi,Pe),He.refreshMaterialUniforms(qi,_e,ae,he,G),Un.upload(ue,pe(Ye),qi,se));var ci,ti;if(_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(Un.upload(ue,pe(Ye),qi,se),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Ut.setValue(ue,"center",me.center),Ut.setValue(ue,"modelViewMatrix",me.modelViewMatrix),Ut.setValue(ue,"normalMatrix",me.normalMatrix),Ut.setValue(ue,"modelMatrix",me.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let qt=_e.uniformsGroups;for(let Hs=0,Wc=qt.length;Hs<Wc;Hs++)if(Z.isWebGL2){let Ho=qt[Hs];Ti.update(Ho,Wi),Ti.bind(Ho,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi})(C,ee,q,ne,Q);E.setMaterial(ne,Ie);let Ue=q.index,Be=1;if(ne.wireframe===!0){if(Ue=ke.getWireframeAttribute(q),Ue===void 0)return;Be=2}let Ve=q.drawRange,de=q.attributes.position,Me=Ve.start*Be,le=(Ve.start+Ve.count)*Be;xe!==null&&(Me=Math.max(Me,xe.start*Be),le=Math.min(le,(xe.start+xe.count)*Be)),Ue!==null?(Me=Math.max(Me,0),le=Math.min(le,Ue.count)):de!=null&&(Me=Math.max(Me,0),le=Math.min(le,de.count));let Oe=le-Me;if(Oe<0||Oe===1/0)return;let Te;Ot.setup(Q,ne,Ee,q,Ue);let Ce=Kt;if(Ue!==null&&(Te=De.get(Ue),Ce=Qt,Ce.setIndex(Te)),Q.isMesh)ne.wireframe===!0?(E.setLineWidth(ne.wireframeLinewidth*V()),Ce.setMode(ue.LINES)):Ce.setMode(ue.TRIANGLES);else if(Q.isLine){let Fe=ne.linewidth;Fe===void 0&&(Fe=1),E.setLineWidth(Fe*V()),Q.isLineSegments?Ce.setMode(ue.LINES):Q.isLineLoop?Ce.setMode(ue.LINE_LOOP):Ce.setMode(ue.LINE_STRIP)}else Q.isPoints?Ce.setMode(ue.POINTS):Q.isSprite&&Ce.setMode(ue.TRIANGLES);if(Q.isBatchedMesh)Ce.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)Ce.renderInstances(Me,Oe,Q.count);else if(q.isInstancedBufferGeometry){let Fe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,$e=Math.min(q.instanceCount,Fe);Ce.renderInstances(Me,Oe,$e)}else Ce.render(Me,Oe)},this.compile=function(C,ee,q=null){q===null&&(q=C),f=mt.get(q),f.init(),g.push(f),q.traverseVisible((function(Q){Q.isLight&&Q.layers.test(ee.layers)&&(f.pushLight(Q),Q.castShadow&&f.pushShadow(Q))})),C!==q&&C.traverseVisible((function(Q){Q.isLight&&Q.layers.test(ee.layers)&&(f.pushLight(Q),Q.castShadow&&f.pushShadow(Q))})),f.setupLights(x._useLegacyLights);let ne=new Set;return C.traverse((function(Q){let xe=Q.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){let Ee=xe[Ie];ye(Ee,q,Q),ne.add(Ee)}else ye(xe,q,Q),ne.add(xe)})),g.pop(),f=null,ne},this.compileAsync=function(C,ee,q=null){let ne=this.compile(C,ee,q);return new Promise((Q=>{function xe(){ne.forEach((function(Ie){re.get(Ie).currentProgram.isReady()&&ne.delete(Ie)})),ne.size!==0?setTimeout(xe,10):Q(C)}te.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)}))};let ve=null;function Ae(){j.stop()}function X(){j.start()}let j=new Ic;function J(C,ee,q,ne){if(C.visible===!1)return;if(C.layers.test(ee.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(ee);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||T.intersectsSprite(C)){ne&&z.setFromMatrixPosition(C.matrixWorld).applyMatrix4(P);let xe=Xe.update(C),Ie=C.material;Ie.visible&&y.push(C,xe,Ie,q,z.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||T.intersectsObject(C))){let xe=Xe.update(C),Ie=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),z.copy(C.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),z.copy(xe.boundingSphere.center)),z.applyMatrix4(C.matrixWorld).applyMatrix4(P)),Array.isArray(Ie)){let Ee=xe.groups;for(let Ue=0,Be=Ee.length;Ue<Be;Ue++){let Ve=Ee[Ue],de=Ie[Ve.materialIndex];de&&de.visible&&y.push(C,xe,de,q,z.z,Ve)}}else Ie.visible&&y.push(C,xe,Ie,q,z.z,null)}}let Q=C.children;for(let xe=0,Ie=Q.length;xe<Ie;xe++)J(Q[xe],ee,q,ne)}function ge(C,ee,q,ne){let Q=C.opaque,xe=C.transmissive,Ie=C.transparent;f.setupLightsView(q),_===!0&&We.setGlobalState(x.clippingPlanes,q),xe.length>0&&(function(Ee,Ue,Be,Ve){if((Be.isScene===!0?Be.overrideMaterial:null)!==null)return;let Me=Z.isWebGL2;G===null&&(G=new Jt(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?ur:tn,minFilter:us,samples:Me?4:0})),x.getDrawingBufferSize(K),Me?G.setSize(K.x,K.y):G.setSize(Ua(K.x),Ua(K.y));let le=x.getRenderTarget();x.setRenderTarget(G),x.getClearColor(B),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear();let Oe=x.toneMapping;x.toneMapping=Oi,ze(Ee,Be,Ve),se.updateMultisampleRenderTarget(G),se.updateRenderTargetMipmap(G);let Te=!1;for(let Ce=0,Fe=Ue.length;Ce<Fe;Ce++){let $e=Ue[Ce],it=$e.object,_e=$e.geometry,me=$e.material,Pe=$e.group;if(me.side===2&&it.layers.test(Ve.layers)){let qe=me.side;me.side=Rt,me.needsUpdate=!0,we(it,Be,Ve,_e,me,Pe),me.side=qe,me.needsUpdate=!0,Te=!0}}Te===!0&&(se.updateMultisampleRenderTarget(G),se.updateRenderTargetMipmap(G)),x.setRenderTarget(le),x.setClearColor(B,k),x.toneMapping=Oe})(Q,xe,ee,q),ne&&E.viewport(R.copy(ne)),Q.length>0&&ze(Q,ee,q),xe.length>0&&ze(xe,ee,q),Ie.length>0&&ze(Ie,ee,q),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ze(C,ee,q){let ne=ee.isScene===!0?ee.overrideMaterial:null;for(let Q=0,xe=C.length;Q<xe;Q++){let Ie=C[Q],Ee=Ie.object,Ue=Ie.geometry,Be=ne===null?Ie.material:ne,Ve=Ie.group;Ee.layers.test(q.layers)&&we(Ee,ee,q,Ue,Be,Ve)}}function we(C,ee,q,ne,Q,xe){C.onBeforeRender(x,ee,q,ne,Q,xe),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(x,ee,q,ne,C,xe),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=Rt,Q.needsUpdate=!0,x.renderBufferDirect(q,ee,ne,Q,C,xe),Q.side=Bi,Q.needsUpdate=!0,x.renderBufferDirect(q,ee,ne,Q,C,xe),Q.side=2):x.renderBufferDirect(q,ee,ne,Q,C,xe),C.onAfterRender(x,ee,q,ne,Q,xe)}function Ge(C,ee,q){ee.isScene!==!0&&(ee=W);let ne=re.get(C),Q=f.state.lights,xe=f.state.shadowsArray,Ie=Q.state.version,Ee=Ne.getParameters(C,Q.state,xe,ee,q),Ue=Ne.getProgramCacheKey(Ee),Be=ne.programs;ne.environment=C.isMeshStandardMaterial?ee.environment:null,ne.fog=ee.fog,ne.envMap=(C.isMeshStandardMaterial?Re:ce).get(C.envMap||ne.environment),Be===void 0&&(C.addEventListener("dispose",$),Be=new Map,ne.programs=Be);let Ve=Be.get(Ue);if(Ve!==void 0){if(ne.currentProgram===Ve&&ne.lightsStateVersion===Ie)return be(C,Ee),Ve}else Ee.uniforms=Ne.getUniforms(C),C.onBuild(q,Ee,x),C.onBeforeCompile(Ee,x),Ve=Ne.acquireProgram(Ee,Ue),Be.set(Ue,Ve),ne.uniforms=Ee.uniforms;let de=ne.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(de.clippingPlanes=We.uniform),be(C,Ee),ne.needsLights=(function(Me){return Me.isMeshLambertMaterial||Me.isMeshToonMaterial||Me.isMeshPhongMaterial||Me.isMeshStandardMaterial||Me.isShadowMaterial||Me.isShaderMaterial&&Me.lights===!0})(C),ne.lightsStateVersion=Ie,ne.needsLights&&(de.ambientLightColor.value=Q.state.ambient,de.lightProbe.value=Q.state.probe,de.directionalLights.value=Q.state.directional,de.directionalLightShadows.value=Q.state.directionalShadow,de.spotLights.value=Q.state.spot,de.spotLightShadows.value=Q.state.spotShadow,de.rectAreaLights.value=Q.state.rectArea,de.ltc_1.value=Q.state.rectAreaLTC1,de.ltc_2.value=Q.state.rectAreaLTC2,de.pointLights.value=Q.state.point,de.pointLightShadows.value=Q.state.pointShadow,de.hemisphereLights.value=Q.state.hemi,de.directionalShadowMap.value=Q.state.directionalShadowMap,de.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,de.spotShadowMap.value=Q.state.spotShadowMap,de.spotLightMatrix.value=Q.state.spotLightMatrix,de.spotLightMap.value=Q.state.spotLightMap,de.pointShadowMap.value=Q.state.pointShadowMap,de.pointShadowMatrix.value=Q.state.pointShadowMatrix),ne.currentProgram=Ve,ne.uniformsList=null,Ve}function pe(C){if(C.uniformsList===null){let ee=C.currentProgram.getUniforms();C.uniformsList=Un.seqWithValue(ee.seq,C.uniforms)}return C.uniformsList}function be(C,ee){let q=re.get(C);q.outputColorSpace=ee.outputColorSpace,q.batching=ee.batching,q.instancing=ee.instancing,q.instancingColor=ee.instancingColor,q.skinning=ee.skinning,q.morphTargets=ee.morphTargets,q.morphNormals=ee.morphNormals,q.morphColors=ee.morphColors,q.morphTargetsCount=ee.morphTargetsCount,q.numClippingPlanes=ee.numClippingPlanes,q.numIntersection=ee.numClipIntersection,q.vertexAlphas=ee.vertexAlphas,q.vertexTangents=ee.vertexTangents,q.toneMapping=ee.toneMapping}j.setAnimationLoop((function(C){ve&&ve(C)})),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(C){ve=C,bt.setAnimationLoop(C),C===null?j.stop():j.start()},bt.addEventListener("sessionstart",Ae),bt.addEventListener("sessionend",X),this.render=function(C,ee){if(ee!==void 0&&ee.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(ee),ee=bt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,ee,w),f=mt.get(C,g.length),f.init(),g.push(f),P.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),T.setFromProjectionMatrix(P),Y=this.localClippingEnabled,_=We.init(this.clippingPlanes,Y),y=Ze.get(C,v.length),y.init(),v.push(y),J(C,ee,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(F,L),this.info.render.frame++,_===!0&&We.beginShadows();let q=f.state.shadowsArray;if(tt.render(q,C,ee),_===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ke.render(y,C),f.setupLights(x._useLegacyLights),ee.isArrayCamera){let ne=ee.cameras;for(let Q=0,xe=ne.length;Q<xe;Q++){let Ie=ne[Q];ge(y,C,Ie,Ie.viewport)}}else ge(y,C,ee);w!==null&&(se.updateMultisampleRenderTarget(w),se.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,ee),Ot.resetDefaultState(),D=-1,O=null,g.pop(),f=g.length>0?g[g.length-1]:null,v.pop(),y=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,ee,q){re.get(C.texture).__webglTexture=ee,re.get(C.depthTexture).__webglTexture=q;let ne=re.get(C);ne.__hasExternalTextures=!0,ne.__hasExternalTextures&&(ne.__autoAllocateDepthBuffer=q===void 0,ne.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,ee){let q=re.get(C);q.__webglFramebuffer=ee,q.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(C,ee=0,q=0){w=C,b=ee,S=q;let ne=!0,Q=null,xe=!1,Ie=!1;if(C){let Ee=re.get(C);Ee.__useDefaultFramebuffer!==void 0?(E.bindFramebuffer(ue.FRAMEBUFFER,null),ne=!1):Ee.__webglFramebuffer===void 0?se.setupRenderTarget(C):Ee.__hasExternalTextures&&se.rebindTextures(C,re.get(C.texture).__webglTexture,re.get(C.depthTexture).__webglTexture);let Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ie=!0);let Be=re.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Q=Array.isArray(Be[ee])?Be[ee][q]:Be[ee],xe=!0):Q=Z.isWebGL2&&C.samples>0&&se.useMultisampledRTT(C)===!1?re.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[q]:Be,R.copy(C.viewport),N.copy(C.scissor),A=C.scissorTest}else R.copy(I).multiplyScalar(ae).floor(),N.copy(H).multiplyScalar(ae).floor(),A=oe;if(E.bindFramebuffer(ue.FRAMEBUFFER,Q)&&Z.drawBuffers&&ne&&E.drawBuffers(C,Q),E.viewport(R),E.scissor(N),E.setScissorTest(A),xe){let Ee=re.get(C.texture);ue.framebufferTexture2D(ue.FRAMEBUFFER,ue.COLOR_ATTACHMENT0,ue.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee.__webglTexture,q)}else if(Ie){let Ee=re.get(C.texture),Ue=ee||0;ue.framebufferTextureLayer(ue.FRAMEBUFFER,ue.COLOR_ATTACHMENT0,Ee.__webglTexture,q||0,Ue)}D=-1},this.readRenderTargetPixels=function(C,ee,q,ne,Q,xe,Ie){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Ee){E.bindFramebuffer(ue.FRAMEBUFFER,Ee);try{let Ue=C.texture,Be=Ue.format,Ve=Ue.type;if(Be!==ui&&Ct.convert(Be)!==ue.getParameter(ue.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let de=Ve===ur&&(te.has("EXT_color_buffer_half_float")||Z.isWebGL2&&te.has("EXT_color_buffer_float"));if(!(Ve===tn||Ct.convert(Ve)===ue.getParameter(ue.IMPLEMENTATION_COLOR_READ_TYPE)||Ve===Di&&(Z.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float"))||de))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ee>=0&&ee<=C.width-ne&&q>=0&&q<=C.height-Q&&ue.readPixels(ee,q,ne,Q,Ct.convert(Be),Ct.convert(Ve),xe)}finally{let Ue=w!==null?re.get(w).__webglFramebuffer:null;E.bindFramebuffer(ue.FRAMEBUFFER,Ue)}}},this.copyFramebufferToTexture=function(C,ee,q=0){let ne=Math.pow(2,-q),Q=Math.floor(ee.image.width*ne),xe=Math.floor(ee.image.height*ne);se.setTexture2D(ee,0),ue.copyTexSubImage2D(ue.TEXTURE_2D,q,0,0,C.x,C.y,Q,xe),E.unbindTexture()},this.copyTextureToTexture=function(C,ee,q,ne=0){let Q=ee.image.width,xe=ee.image.height,Ie=Ct.convert(q.format),Ee=Ct.convert(q.type);se.setTexture2D(q,0),ue.pixelStorei(ue.UNPACK_FLIP_Y_WEBGL,q.flipY),ue.pixelStorei(ue.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ue.pixelStorei(ue.UNPACK_ALIGNMENT,q.unpackAlignment),ee.isDataTexture?ue.texSubImage2D(ue.TEXTURE_2D,ne,C.x,C.y,Q,xe,Ie,Ee,ee.image.data):ee.isCompressedTexture?ue.compressedTexSubImage2D(ue.TEXTURE_2D,ne,C.x,C.y,ee.mipmaps[0].width,ee.mipmaps[0].height,Ie,ee.mipmaps[0].data):ue.texSubImage2D(ue.TEXTURE_2D,ne,C.x,C.y,Ie,Ee,ee.image),ne===0&&q.generateMipmaps&&ue.generateMipmap(ue.TEXTURE_2D),E.unbindTexture()},this.copyTextureToTexture3D=function(C,ee,q,ne,Q=0){if(x.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let xe=C.max.x-C.min.x+1,Ie=C.max.y-C.min.y+1,Ee=C.max.z-C.min.z+1,Ue=Ct.convert(ne.format),Be=Ct.convert(ne.type),Ve;if(ne.isData3DTexture)se.setTexture3D(ne,0),Ve=ue.TEXTURE_3D;else{if(!ne.isDataArrayTexture&&!ne.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");se.setTexture2DArray(ne,0),Ve=ue.TEXTURE_2D_ARRAY}ue.pixelStorei(ue.UNPACK_FLIP_Y_WEBGL,ne.flipY),ue.pixelStorei(ue.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),ue.pixelStorei(ue.UNPACK_ALIGNMENT,ne.unpackAlignment);let de=ue.getParameter(ue.UNPACK_ROW_LENGTH),Me=ue.getParameter(ue.UNPACK_IMAGE_HEIGHT),le=ue.getParameter(ue.UNPACK_SKIP_PIXELS),Oe=ue.getParameter(ue.UNPACK_SKIP_ROWS),Te=ue.getParameter(ue.UNPACK_SKIP_IMAGES),Ce=q.isCompressedTexture?q.mipmaps[Q]:q.image;ue.pixelStorei(ue.UNPACK_ROW_LENGTH,Ce.width),ue.pixelStorei(ue.UNPACK_IMAGE_HEIGHT,Ce.height),ue.pixelStorei(ue.UNPACK_SKIP_PIXELS,C.min.x),ue.pixelStorei(ue.UNPACK_SKIP_ROWS,C.min.y),ue.pixelStorei(ue.UNPACK_SKIP_IMAGES,C.min.z),q.isDataTexture||q.isData3DTexture?ue.texSubImage3D(Ve,Q,ee.x,ee.y,ee.z,xe,Ie,Ee,Ue,Be,Ce.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ue.compressedTexSubImage3D(Ve,Q,ee.x,ee.y,ee.z,xe,Ie,Ee,Ue,Ce.data)):ue.texSubImage3D(Ve,Q,ee.x,ee.y,ee.z,xe,Ie,Ee,Ue,Be,Ce),ue.pixelStorei(ue.UNPACK_ROW_LENGTH,de),ue.pixelStorei(ue.UNPACK_IMAGE_HEIGHT,Me),ue.pixelStorei(ue.UNPACK_SKIP_PIXELS,le),ue.pixelStorei(ue.UNPACK_SKIP_ROWS,Oe),ue.pixelStorei(ue.UNPACK_SKIP_IMAGES,Te),Q===0&&ne.generateMipmaps&&ue.generateMipmap(Ve),E.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?se.setTextureCube(C,0):C.isData3DTexture?se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?se.setTexture2DArray(C,0):se.setTexture2D(C,0),E.unbindTexture()},this.resetState=function(){b=0,S=0,w=null,E.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===To?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===Os?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===gt?sn:Tc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===sn?gt:wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ja=class extends mr{};ja.prototype.isWebGL1Renderer=!0;var gr=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Cd=new U;var Id=new U,Pd=new U,Ud=new U,Ld=new Se,Dd=new Se,Od=new Qe,Nd=new U,Bd=new U,kd=new U,Vd=new Se,zd=new Se,Fd=new Se;var Hd=new U,Gd=new U;var Wd=new U,qd=new ct,Xd=new ct,jd=new U,Jd=new Qe,Yd=new U,Zd=new mi,Kd=new Qe,Qd=new an;var $d=new Qe,ep=new Qe;var tp=new Qe,ip=new Qe;var np=new fi,rp=new Qe,sp=new at,ap=new mi;var Ja=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];n.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var op=new Qe,lp=new Qe,cp=new Qe,hp=new Qe,up=new zi,dp=new fi,pp=new mi,fp=new U,mp=new Ja,gp=new at;var xp=new U,yp=new U,vp=new Qe,Mp=new an,Sp=new mi;var Ap=new U,bp=new U;var wp=new Qe,Ep=new an,Tp=new mi,_p=new U;var xr=class extends Wt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new Se:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,n=[],s=[],a=[],o=new U,l=new Qe;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Tt(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(Tt(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends Zt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new Se,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ya=class extends yr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ro(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var ns=new U,va=new Ro,Ma=new Ro,Sa=new Ro,vr=class extends Zt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new U){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(ns.subVectors(n[0],n[1]).add(n[0]),o=ns);let u=n[c%s],d=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(ns.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=ns),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),va.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,y,f),Ma.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,y,f),Sa.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,y,f)}else this.curveType==="catmullrom"&&(va.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ma.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Sa.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(va.calc(h),Ma.calc(h),Sa.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rc(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function or(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function lr(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var Ts=class extends Zt{constructor(e=new Se,t=new Se,i=new Se,n=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new Se){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(lr(e,n.x,s.x,a.x,o.x),lr(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends Zt{constructor(e=new U,t=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new U){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(lr(e,n.x,s.x,a.x,o.x),lr(e,n.y,s.y,a.y,o.y),lr(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_s=class extends Zt{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Zt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends Zt{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(or(e,n.x,s.x,a.x),or(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fn=class extends Zt{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(or(e,n.x,s.x,a.x),or(e,n.y,s.y,a.y),or(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends Zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(rc(o,l.x,c.x,h.x,u.x),rc(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Se().fromArray(n))}return this}},Is=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:vr,CubicBezierCurve:Ts,CubicBezierCurve3:Za,EllipseCurve:yr,LineCurve:_s,LineCurve3:Ka,QuadraticBezierCurve:Rs,QuadraticBezierCurve3:Fn,SplineCurve:Cs}),Qa=class extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Is[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Is[n.type]().fromJSON(n))}return this}},Mr=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new _s(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Rs(this.currentPoint.clone(),new Se(e,t),new Se(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new Ts(this.currentPoint.clone(),new Se(e,t),new Se(i,n),new Se(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Cs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new yr(e,t,i,n,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ln=class r extends vt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Tt(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new Se,p=new U,m=new U,y=new U,f=0,v=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,p.x=1*v,p.y=-f,p.z=0*v,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:f=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,p.x=1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let g=0;g<=t;g++){let x=i+g*h*n,M=Math.sin(x),b=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*b,a.push(u.x,u.y,u.z),d.x=g/t,d.y=S/(e.length-1),o.push(d.x,d.y);let w=l[3*S+0]*M,D=l[3*S+1],O=l[3*S+0]*b;c.push(w,D,O)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){let M=x+g*e.length,b=M,S=M+e.length,w=M+e.length+1,D=M+1;s.push(b,S,D),s.push(w,D,S)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},$a=class r extends ln{constructor(e=1,t=1,i=4,n=8){let s=new Mr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Sr=class r extends vt{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new U,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fi=class r extends vt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,y=[],f=i/2,v=0;function g(x){let M=m,b=new Se,S=new U,w=0,D=x===!0?e:t,O=x===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,f*O,0),d.push(0,O,0),p.push(.5,.5),m++;let R=m;for(let N=0;N<=n;N++){let A=N/n*l+o,B=Math.cos(A),k=Math.sin(A);S.x=D*k,S.y=f*O,S.z=D*B,u.push(S.x,S.y,S.z),d.push(0,O,0),b.x=.5*B+.5,b.y=.5*k*O+.5,p.push(b.x,b.y),m++}for(let N=0;N<n;N++){let A=M+N,B=R+N;x===!0?h.push(B,B+1,A):h.push(B+1,B,A),w+=3}c.addGroup(v,w,x===!0?1:2),v+=w}(function(){let x=new U,M=new U,b=0,S=(t-e)/i;for(let w=0;w<=s;w++){let D=[],O=w/s,R=O*(t-e)+e;for(let N=0;N<=n;N++){let A=N/n,B=A*l+o,k=Math.sin(B),ie=Math.cos(B);M.x=R*k,M.y=-O*i+f,M.z=R*ie,u.push(M.x,M.y,M.z),x.set(k,S,ie).normalize(),d.push(x.x,x.y,x.z),p.push(A,1-O),D.push(m++)}y.push(D)}for(let w=0;w<n;w++)for(let D=0;D<s;D++){let O=y[D][w],R=y[D+1][w],N=y[D+1][w+1],A=y[D][w+1];h.push(O,R,A),h.push(R,N,A),b+=6}c.addGroup(v,b,0),v+=b})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class r extends Fi{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cn=class r extends vt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(d,p,m,y){let f=y+1,v=[];for(let g=0;g<=f;g++){v[g]=[];let x=d.clone().lerp(m,g/f),M=p.clone().lerp(m,g/f),b=f-g;for(let S=0;S<=b;S++)v[g][S]=S===0&&g===f?x:x.clone().lerp(M,S/b)}for(let g=0;g<f;g++)for(let x=0;x<2*(f-g)-1;x++){let M=Math.floor(x/2);x%2==0?(l(v[g][M+1]),l(v[g+1][M]),l(v[g][M])):(l(v[g][M+1]),l(v[g+1][M+1]),l(v[g+1][M]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,y){y<0&&d.x===1&&(a[p]=d.x-1),m.x===0&&m.z===0&&(a[p]=y/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new U,m=new U,y=new U;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],y),o(p,m,y,d)})(n),(function(d){let p=new U;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(d),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(i),(function(){let d=new U;for(let m=0;m<s.length;m+=3){d.x=s[m+0],d.y=s[m+1],d.z=s[m+2];let y=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(y,1-f)}var p;(function(){let m=new U,y=new U,f=new U,v=new U,g=new Se,x=new Se,M=new Se;for(let b=0,S=0;b<s.length;b+=9,S+=6){m.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),f.set(s[b+6],s[b+7],s[b+8]),g.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),v.copy(m).add(y).add(f).divideScalar(3);let w=u(v);h(g,S+0,m,w),h(x,S+2,y,w),h(M,S+4,f,w)}})(),(function(){for(let m=0;m<a.length;m+=6){let y=a[m+0],f=a[m+2],v=a[m+4],g=Math.max(y,f,v),x=Math.min(y,f,v);g>.9&&x<.1&&(y<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),v<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},to=class r extends cn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},rs=new U,ss=new U,Aa=new U,as=new en,io=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(hs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:y,b:f,c:v}=as;if(y.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),as.getNormal(Aa),u[0]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,u[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,u[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let x=(g+1)%3,M=u[g],b=u[x],S=as[h[g]],w=as[h[x]],D=`${M}_${b}`,O=`${b}_${M}`;O in d&&d[O]?(Aa.dot(d[O].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(w.x,w.y,w.z)),d[O]=null):D in d||(d[D]={index0:c[g],index1:c[x],normal:Aa.clone()})}}for(let m in d)if(d[m]){let{index0:y,index1:f}=d[m];rs.fromBufferAttribute(o,y),ss.fromBufferAttribute(o,f),p.push(rs.x,rs.y,rs.z),p.push(ss.x,ss.y,ss.z)}this.setAttribute("position",new Je(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hi=class extends Mr{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Mr().fromJSON(n))}return this}},ju=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=sc(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=(function(m,y,f,v){let g=[],x,M,b,S,w;for(x=0,M=y.length;x<M;x++)b=y[x]*v,S=x<M-1?y[x+1]*v:m.length,w=sc(m,b,S,v,!1),w===w.next&&(w.steiner=!0),g.push(td(w));for(g.sort(Qu),x=0;x<g.length;x++)f=$u(g[x],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let m=t;m<n;m+=t)u=r[m],d=r[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ar(s,a,t,o,l,p,0),a};function sc(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=ac(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=ac(s,r[s],r[s+1],a);return a&&Bs(a,a.next)&&(wr(a),a=a.next),a}function hn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Bs(i,i.next)&&pt(i.prev,i,i.next)!==0)i=i.next;else{if(wr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ar(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=no(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(y){let f,v,g,x,M,b,S,w,D=1;do{for(v=y,y=null,M=null,b=0;v;){for(b++,g=v,S=0,f=0;f<D&&(S++,g=g.nextZ,g);f++);for(w=D;S>0||w>0&&g;)S!==0&&(w===0||!g||v.z<=g.z)?(x=v,v=v.nextZ,S--):(x=g,g=g.nextZ,w--),M?M.nextZ=x:y=x,x.prevZ=M,M=x;v=g}M.nextZ=null,D*=2}while(b>1)})(m)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Yu(r,i,n,s):Ju(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),wr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Ar(r=Zu(hn(r),e,t),e,t,i,n,s,2):a===2&&Ku(r,e,t,i,n,s):Ar(hn(r),e,t,i,n,s,1);break}}function Ju(r){let e=r.prev,t=r,i=r.next;if(pt(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=n>s?n>a?n:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&In(n,o,s,l,a,c,m.x,m.y)&&pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yu(r,e,t,i){let n=r.prev,s=r,a=r.next;if(pt(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,y=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,v=no(p,m,e,t,i),g=no(y,f,e,t,i),x=r.prevZ,M=r.nextZ;for(;x&&x.z>=v&&M&&M.z<=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&In(o,h,l,u,c,d,x.x,x.y)&&pt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&In(o,h,l,u,c,d,M.x,M.y)&&pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&In(o,h,l,u,c,d,x.x,x.y)&&pt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=g;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&In(o,h,l,u,c,d,M.x,M.y)&&pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Zu(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Bs(n,s)&&Nc(n,i,i.next,s)&&br(n,s)&&br(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),wr(i),wr(i.next),i=r=s),i=i.next}while(i!==r);return hn(i)}function Ku(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&id(a,o)){let l=Bc(a,o);return a=hn(a,a.next),l=hn(l,l.next),Ar(a,e,t,i,n,s,0),void Ar(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function Qu(r,e){return r.x-e.x}function $u(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,m,y=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&In(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),br(o,n)&&(m<y||m===y&&(o.x>a.x||o.x===a.x&&ed(a,o)))&&(a=o,y=m)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let i=Bc(t,r);return hn(i,i.next),hn(t,t.next)}function ed(r,e){return pt(r.prev,r,e.prev)<0&&pt(e.next,r,r.next)<0}function no(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function td(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function In(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function id(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Nc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(br(r,e)&&br(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(pt(r.prev,r,e.prev)||pt(r,e.prev,e))||Bs(r,e)&&pt(r.prev,r,r.next)>0&&pt(e.prev,e,e.next)>0)}function pt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Bs(r,e){return r.x===e.x&&r.y===e.y}function Nc(r,e,t,i){let n=ls(pt(r,e,t)),s=ls(pt(r,e,i)),a=ls(pt(t,i,r)),o=ls(pt(t,i,e));return n!==s&&a!==o||!(n!==0||!os(r,t,e))||!(s!==0||!os(r,i,e))||!(a!==0||!os(t,r,i))||!(o!==0||!os(t,e,i))}function os(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ls(r){return r>0?1:r<0?-1:0}function br(r,e){return pt(r.prev,r,r.next)<0?pt(r,e,r.next)>=0&&pt(r,r.prev,e)>=0:pt(r,e,r.prev)<0||pt(r,r.next,e)<0}function Bc(r,e){let t=new ro(r.i,r.x,r.y),i=new ro(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ac(r,e,t,i){let n=new ro(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function wr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ro(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ni=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];oc(e),lc(i,e);let a=e.length;t.forEach(oc);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,lc(i,t[l]);let o=ju(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function oc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function lc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Er=class r extends vt{constructor(e=new Hi([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:nd,x,M,b,S,w,D=!1;v&&(x=v.getSpacedPoints(h),D=!0,d=!1,M=v.computeFrenetFrames(h,!1),b=new U,S=new U,w=new U),d||(f=0,p=0,m=0,y=0);let O=o.extractPoints(c),R=O.shape,N=O.holes;if(!Ni.isClockWise(R)){R=R.reverse();for(let z=0,W=N.length;z<W;z++){let V=N[z];Ni.isClockWise(V)&&(N[z]=V.reverse())}}let A=Ni.triangulateShape(R,N),B=R;for(let z=0,W=N.length;z<W;z++){let V=N[z];R=R.concat(V)}function k(z,W,V){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(W,V)}let ie=R.length,he=A.length;function ae(z,W,V){let te,Z,E,fe=z.x-W.x,re=z.y-W.y,se=V.x-z.x,ce=V.y-z.y,Re=fe*fe+re*re,De=fe*ce-re*se;if(Math.abs(De)>Number.EPSILON){let ke=Math.sqrt(Re),Xe=Math.sqrt(se*se+ce*ce),Ne=W.x-re/ke,He=W.y+fe/ke,Ze=((V.x-ce/Xe-Ne)*ce-(V.y+se/Xe-He)*se)/(fe*ce-re*se);te=Ne+fe*Ze-z.x,Z=He+re*Ze-z.y;let mt=te*te+Z*Z;if(mt<=2)return new Se(te,Z);E=Math.sqrt(mt/2)}else{let ke=!1;fe>Number.EPSILON?se>Number.EPSILON&&(ke=!0):fe<-Number.EPSILON?se<-Number.EPSILON&&(ke=!0):Math.sign(re)===Math.sign(ce)&&(ke=!0),ke?(te=-re,Z=fe,E=Math.sqrt(Re)):(te=fe,Z=re,E=Math.sqrt(Re/2))}return new Se(te/E,Z/E)}let F=[];for(let z=0,W=B.length,V=W-1,te=z+1;z<W;z++,V++,te++)V===W&&(V=0),te===W&&(te=0),F[z]=ae(B[z],B[V],B[te]);let L=[],I,H=F.concat();for(let z=0,W=N.length;z<W;z++){let V=N[z];I=[];for(let te=0,Z=V.length,E=Z-1,fe=te+1;te<Z;te++,E++,fe++)E===Z&&(E=0),fe===Z&&(fe=0),I[te]=ae(V[te],V[E],V[fe]);L.push(I),H=H.concat(I)}for(let z=0;z<f;z++){let W=z/f,V=p*Math.cos(W*Math.PI/2),te=m*Math.sin(W*Math.PI/2)+y;for(let Z=0,E=B.length;Z<E;Z++){let fe=k(B[Z],F[Z],te);_(fe.x,fe.y,-V)}for(let Z=0,E=N.length;Z<E;Z++){let fe=N[Z];I=L[Z];for(let re=0,se=fe.length;re<se;re++){let ce=k(fe[re],I[re],te);_(ce.x,ce.y,-V)}}}let oe=m+y;for(let z=0;z<ie;z++){let W=d?k(R[z],H[z],oe):R[z];D?(S.copy(M.normals[0]).multiplyScalar(W.x),b.copy(M.binormals[0]).multiplyScalar(W.y),w.copy(x[0]).add(S).add(b),_(w.x,w.y,w.z)):_(W.x,W.y,0)}for(let z=1;z<=h;z++)for(let W=0;W<ie;W++){let V=d?k(R[W],H[W],oe):R[W];D?(S.copy(M.normals[z]).multiplyScalar(V.x),b.copy(M.binormals[z]).multiplyScalar(V.y),w.copy(x[z]).add(S).add(b),_(w.x,w.y,w.z)):_(V.x,V.y,u/h*z)}for(let z=f-1;z>=0;z--){let W=z/f,V=p*Math.cos(W*Math.PI/2),te=m*Math.sin(W*Math.PI/2)+y;for(let Z=0,E=B.length;Z<E;Z++){let fe=k(B[Z],F[Z],te);_(fe.x,fe.y,u+V)}for(let Z=0,E=N.length;Z<E;Z++){let fe=N[Z];I=L[Z];for(let re=0,se=fe.length;re<se;re++){let ce=k(fe[re],I[re],te);D?_(ce.x,ce.y+x[h-1].y,x[h-1].x+V):_(ce.x,ce.y,u+V)}}}function T(z,W){let V=z.length;for(;--V>=0;){let te=V,Z=V-1;Z<0&&(Z=z.length-1);for(let E=0,fe=h+2*f;E<fe;E++){let re=ie*E,se=ie*(E+1);G(W+te+re,W+Z+re,W+Z+se,W+te+se)}}}function _(z,W,V){l.push(z),l.push(W),l.push(V)}function Y(z,W,V){P(z),P(W),P(V);let te=n.length/3,Z=g.generateTopUV(i,n,te-3,te-2,te-1);K(Z[0]),K(Z[1]),K(Z[2])}function G(z,W,V,te){P(z),P(W),P(te),P(W),P(V),P(te);let Z=n.length/3,E=g.generateSideWallUV(i,n,Z-6,Z-3,Z-2,Z-1);K(E[0]),K(E[1]),K(E[3]),K(E[1]),K(E[2]),K(E[3])}function P(z){n.push(l[3*z+0]),n.push(l[3*z+1]),n.push(l[3*z+2])}function K(z){s.push(z.x),s.push(z.y)}(function(){let z=n.length/3;if(d){let W=0,V=ie*W;for(let te=0;te<he;te++){let Z=A[te];Y(Z[2]+V,Z[1]+V,Z[0]+V)}W=h+2*f,V=ie*W;for(let te=0;te<he;te++){let Z=A[te];Y(Z[0]+V,Z[1]+V,Z[2]+V)}}else{for(let W=0;W<he;W++){let V=A[W];Y(V[2],V[1],V[0])}for(let W=0;W<he;W++){let V=A[W];Y(V[0]+ie*h,V[1]+ie*h,V[2]+ie*h)}}i.addGroup(z,n.length/3-z,0)})(),(function(){let z=n.length/3,W=0;T(B,W),W+=B.length;for(let V=0,te=N.length;V<te;V++){let Z=N[V];T(Z,W),W+=Z.length}i.addGroup(z,n.length/3-z,1)})()}this.setAttribute("position",new Je(n,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Is[n.type]().fromJSON(n)),new r(i,e.options)}},nd={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new Se(s,a),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],m=e[3*n+2],y=e[3*s],f=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-u),new Se(d,1-m),new Se(y,1-v)]:[new Se(o,1-l),new Se(h,1-u),new Se(p,1-m),new Se(f,1-v)]}},so=class r extends cn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ao=class r extends cn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},oo=class r extends vt{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new U,m=new Se;for(let y=0;y<=n;y++){for(let f=0;f<=i;f++){let v=s+f/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<n;y++){let f=y*(i+1);for(let v=0;v<i;v++){let g=v+f,x=g,M=g+i+1,b=g+i+2,S=g+1;o.push(x,M,S),o.push(M,b,S)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hn=class r extends vt{constructor(e=new Hi([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Ni.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let g=m[f];Ni.isClockWise(g)===!0&&(m[f]=g.reverse())}let y=Ni.triangulateShape(p,m);for(let f=0,v=m.length;f<v;f++){let g=m[f];p=p.concat(g)}for(let f=0,v=p.length;f<v;f++){let g=p[f];n.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let f=0,v=y.length;f<v;f++){let g=y[f],x=g[0]+u,M=g[1]+u,b=g[2]+u;i.push(x,M,b),l+=3}}this.setIndex(i),this.setAttribute("position",new Je(n,3)),this.setAttribute("normal",new Je(s,3)),this.setAttribute("uv",new Je(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},un=class r extends vt{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],m=[],y=[],f=[];for(let v=0;v<=i;v++){let g=[],x=v/i,M=0;v===0&&a===0?M=.5/t:v===i&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(n+S*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(n+S*s)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),f.push(S+M,1-x),g.push(c++)}h.push(g)}for(let v=0;v<i;v++)for(let g=0;g<t;g++){let x=h[v][g+1],M=h[v][g],b=h[v+1][g],S=h[v+1][g+1];(v!==0||a>0)&&p.push(x,M,S),(v!==i-1||l<Math.PI)&&p.push(M,b,S)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},lo=class r extends cn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Tr=class r extends vt{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let y=m/n*s,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(y),u.y=(e+t*Math.cos(f))*Math.sin(y),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let y=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,v=(n+1)*(p-1)+m,g=(n+1)*p+m;a.push(y,f,g),a.push(f,v,g)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},co=class r extends vt{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new U,d=new U,p=new U,m=new U,y=new U,f=new U,v=new U;for(let x=0;x<=i;++x){let M=x/i*s*Math.PI*2;g(M,s,a,e,p),g(M+.01,s,a,e,m),f.subVectors(m,p),v.addVectors(m,p),y.crossVectors(f,v),v.crossVectors(y,f),y.normalize(),v.normalize();for(let b=0;b<=n;++b){let S=b/n*Math.PI*2,w=-t*Math.cos(S),D=t*Math.sin(S);u.x=p.x+(w*v.x+D*y.x),u.y=p.y+(w*v.y+D*y.y),u.z=p.z+(w*v.z+D*y.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(b/n)}}for(let x=1;x<=i;x++)for(let M=1;M<=n;M++){let b=(n+1)*(x-1)+(M-1),S=(n+1)*x+(M-1),w=(n+1)*x+M,D=(n+1)*(x-1)+M;o.push(b,S,D),o.push(S,w,D)}function g(x,M,b,S,w){let D=Math.cos(x),O=Math.sin(x),R=b/M*x,N=Math.cos(R);w.x=S*(2+N)*.5*D,w.y=S*(2+N)*O*.5,w.z=S*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gn=class r extends vt{constructor(e=new Fn(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Se,h=new U,u=[],d=[],p=[],m=[];function y(f){h=e.getPointAt(f/t,h);let v=a.normals[f],g=a.binormals[f];for(let x=0;x<=n;x++){let M=x/n*Math.PI*2,b=Math.sin(M),S=-Math.cos(M);l.x=S*v.x+b*g.x,l.y=S*v.y+b*g.y,l.z=S*v.z+b*g.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)y(f);y(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=n;v++)c.x=f/t,c.y=v/n,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=n;v++){let g=(n+1)*(f-1)+(v-1),x=(n+1)*f+(v-1),M=(n+1)*f+v,b=(n+1)*(f-1)+v;m.push(g,x,b),m.push(x,M,b)}})()})(),this.setIndex(m),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Is[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ho=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new U,s=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let y=0;y<3;y++){let f=o.getX(p+y),v=o.getX(p+(y+1)%3);n.fromBufferAttribute(a,f),s.fromBufferAttribute(a,v),cc(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),cc(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Je(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function cc(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Rp=Object.freeze({__proto__:null,BoxGeometry:Vi,CapsuleGeometry:$a,CircleGeometry:Sr,ConeGeometry:eo,CylinderGeometry:Fi,DodecahedronGeometry:to,EdgesGeometry:io,ExtrudeGeometry:Er,IcosahedronGeometry:so,LatheGeometry:ln,OctahedronGeometry:ao,PlaneGeometry:Ft,PolyhedronGeometry:cn,RingGeometry:oo,ShapeGeometry:Hn,SphereGeometry:un,TetrahedronGeometry:lo,TorusGeometry:Tr,TorusKnotGeometry:co,TubeGeometry:Gn,WireframeGeometry:ho});var _r=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function cs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function rd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Wn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uo=class extends Wn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case gl:s=e,o=2*t-i;break;case xl:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gl:a=e,l=2*i-t;break;case xl:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),y=m*m,f=y*m,v=-d*f+2*d*y-d*m,g=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*y+.5*m,M=p*f-p*y;for(let b=0;b!==o;++b)s[b]=v*a[h+b]+g*a[c+b]+x*a[l+b]+M*a[u+b];return s}},po=class extends Wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},fo=class extends Wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case ps:t=this.InterpolantFactoryMethodLinear;break;case Ys:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return ps;case this.InterpolantFactoryMethodSmooth:return Ys}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&rd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ys,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ai.prototype.TimeBufferType=Float32Array,ai.prototype.ValueBufferType=Float32Array,ai.prototype.DefaultInterpolation=ps;var Qi=class extends ai{};Qi.prototype.ValueTypeName="bool",Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=ds,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends ai{};mo.prototype.ValueTypeName="color";var go=class extends ai{};go.prototype.ValueTypeName="number";var xo=class extends Wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)pi.slerpFlat(s,0,a,c-o,a,c,l);return s}},cr=class extends ai{InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};cr.prototype.ValueTypeName="quaternion",cr.prototype.DefaultInterpolation=ps,cr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends ai{};$i.prototype.ValueTypeName="string",$i.prototype.ValueBufferType=Array,$i.prototype.DefaultInterpolation=ds,$i.prototype.InterpolantFactoryMethodLinear=void 0,$i.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends ai{};yo.prototype.ValueTypeName="vector";var hc={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},vo=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},sd=new vo,Rr=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends Rr{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=hc.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=dr("img");function l(){h(),hc.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),n&&n(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Ps=class extends Rr{constructor(e){super(e)}load(e,t,i,n){let s=new Wt,a=new Mo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,n),s}},Cr=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},qn=class extends Cr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ba=new Qe,uc=new U,dc=new U,Us=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(uc),dc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dc),t.updateMatrixWorld(),ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pc=new Qe,rr=new U,wa=new U,So=class extends Us{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),rr.setFromMatrixPosition(e.matrixWorld),i.position.copy(rr),wa.copy(i.position),wa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wa),i.updateMatrixWorld(),n.makeTranslation(-rr.x,-rr.y,-rr.z),pc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc)}},dn=class extends Cr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new So}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ao=class extends Us{constructor(){super(new Vn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xn=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Ao}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Cp=new Qe,Ip=new Qe,Pp=new Qe;var Up=new U,Lp=new pi,Dp=new U,Op=new U;var Np=new U,Bp=new pi,kp=new U,Vp=new U;var Co="\\[\\]\\.:\\/",ad=new RegExp("["+Co+"]","g"),Ea="[^"+Co+"]",od="[^"+Co.replace("\\.","")+"]",ld=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ea)+/(WCOD+)?/.source.replace("WCOD",od)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ea)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ea)+"$"),cd=["material","materials","bones","map"],dt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ad,"")}static parseTrackName(e){let t=ld.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);cd.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=class{constructor(r,e,t){let i=t||dt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zp=new Float32Array(1);var Ls=class{constructor(e,t,i=0,n=1/0){this.ray=new an(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return bo(e,this,i,t),i.sort(fc),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)bo(e[n],this,i,t);return i.sort(fc),i}};function fc(r,e){return r.distance-e.distance}function bo(r,e,t,i){if(r.layers.test(e.layers)&&r.raycast(e,t),i===!0){let n=r.children;for(let s=0,a=n.length;s<a;s++)bo(n[s],e,t,!0)}}var Fp=new Se;var Hp=new U,Gp=new U;var Wp=new U;var qp=new U,Xp=new Qe,jp=new Qe;var Jp=new U,Yp=new st,Zp=new st;var Kp=new U,Qp=new U,$p=new U;var ef=new U,tf=new fr;var nf=new fi;var rf=new U;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ud=`:host{all:initial;position:fixed;inset:0;z-index:999999;display:block;background:#f7f8f4;color:#173d33;color-scheme:light;font:14px/1.4 system-ui,sans-serif;--pine:#15483b;--line:#dce3dd}
*{box-sizing:border-box}button,input,select{font:inherit;color:inherit;border:1px solid #ced8d0;background:#fff;border-radius:9px;padding:9px 11px;min-height:40px;min-width:0;cursor:pointer}button{font-weight:600}button:hover{background:#eef3ee}button:disabled{opacity:.45;cursor:default}button[aria-pressed=true],button.primary{color:white;background:var(--pine);border-color:var(--pine)}button:focus-visible,select:focus-visible{outline:3px solid #c19545}
[hidden]{display:none!important}.app{height:100dvh;display:grid;grid-template-rows:auto 1fr;overflow:hidden}
header{display:flex;gap:10px;align-items:center;background:#103a31;color:white;padding:13px 19px}
header strong{font:25px Georgia,serif;white-space:nowrap}header small{border-left:1px solid #618079;padding-left:16px;margin-left:10px;font-size:13px;color:#d4e4db;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
header button{background:#ffffff0b;border-color:#b2cfc350;white-space:nowrap}header button:hover{background:#ffffff20}
#tour{color:#15392f;background:#f5d59c;border-color:transparent}
.push{margin-left:auto}
main{display:grid;grid-template-columns:minmax(0,1fr) 326px;min-height:0}
.stage{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative;background:#efefe7}
#view{flex:1;min-height:0;position:relative}canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}
.tools,.controls,.row,.player,.subrow{display:flex;align-items:center;gap:7px}
.tools{padding:11px 16px;background:#fff;border-bottom:1px solid var(--line);overflow:auto;flex:none}
.tools>*{white-space:nowrap;font-size:13px;flex:none}
#room{font-weight:650;max-width:205px}
.controls{position:absolute;left:18px;bottom:18px;right:18px;pointer-events:none}
.controls button{pointer-events:auto;box-shadow:0 3px 12px #1425170a}
.controls span{margin-left:auto;font-size:12px;background:#ffffffc9;padding:7px 10px;border-radius:8px}
aside{border-left:1px solid var(--line);overflow:auto;background:#fff;min-height:0;padding:18px}
h2{font:26px Georgia,serif;letter-spacing:-.03em;margin:0 0 14px}
h3{font-size:14px;margin:14px 0 6px}p{margin:6px 0}
label{display:block;font-size:12px;font-weight:600;color:#4d655c;margin:10px 0 4px}
aside select,aside input{display:block;width:100%;font-size:14px}aside button{font-size:13px}
.row>*{flex:1;min-width:0}.row>label{margin:0}.row input{margin-top:5px}
#summary,.hint{font-size:12px;color:#63756e;overflow-wrap:anywhere}
#summary{background:#eff4ef;border-radius:8px;padding:10px;margin-top:12px}
#swatches{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px}
#swatches button{padding:5px;border-radius:9px;text-align:left;font-size:12px;background:white;color:#173d33}
#swatches button[aria-pressed=true]{outline:2px solid var(--pine);outline-offset:-2px}
#swatches i{display:block;border-radius:5px;height:59px;margin-bottom:4px;background-size:cover;box-shadow:inset 0 0 0 1px #0001}
#swatches span{display:block;padding:2px;overflow-wrap:anywhere}
#savebar{position:sticky;bottom:-18px;margin:12px -18px -18px;padding:10px 16px 16px;background:white;box-shadow:0 -6px 13px #152b1b09}
#savebar button{width:100%}
details{margin:10px 0}summary{cursor:pointer;font-weight:600;font-size:13px;padding:7px 0}
#upload{max-width:100%;font-size:12px}
#grain{margin:10px 0}#grain button{padding:7px}
#status{font-size:12px;max-width:320px;overflow-wrap:anywhere}
.walk main{display:block;height:100dvh}.walk .stage{height:100%}.walk .tools,.walk .controls,.walk aside,.walk header{display:none}
#fold{display:none}dialog{margin:auto;width:min(860px,94vw);max-height:87dvh;overflow:auto;padding:24px;border-radius:16px;color:inherit;border:0}
dialog::backdrop{background:#081c16a8}table{border-collapse:collapse;width:100%;font-size:13px}td,th{text-align:left;border-bottom:1px solid var(--line);padding:10px 5px;overflow-wrap:anywhere}td small{display:block;color:#4c675a}th{font-size:12px}
#lines{overflow-x:auto}
@media(max-width:800px){
 header{gap:5px;padding:7px}header strong{font-size:19px}header small,header #status,.controls span{display:none}
 header button{font-size:12px;padding:7px}main{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) min(43dvh,398px)}
 .tools{padding:5px 8px;gap:5px}.tools>*{font-size:12px;padding:7px}
 #room{max-width:124px}.controls{left:8px;right:8px;bottom:7px;gap:4px}.controls button{font-size:12px;padding:6px 10px}
 #fold{display:block;margin-left:auto}.fold main{grid-template-rows:1fr}.fold aside{display:none}
 aside{padding:12px 14px;scroll-padding:10px 0 72px}aside h2{font-size:21px;margin-bottom:7px}
 #swatches{grid-template-columns:repeat(3,minmax(0,1fr))}
 #swatches i{height:39px}#savebar{bottom:-12px;margin:10px -14px -12px;padding:9px 13px max(9px,env(safe-area-inset-bottom))}
 .subrow{flex-wrap:wrap}dialog{padding:13px}td,th{font-size:12px}#status{display:none}
}
@media(max-width:490px){header strong{display:none}#room{max-width:108px}.tools button{padding:6px}.tools .push{margin-left:0}}

@media(max-width:490px){aside h2{display:none}#summary{margin:4px 0;font-size:11px}aside{padding-top:8px}#swatches{margin-top:5px}#swatches button{padding:4px}#swatches i{height:34px}}
@media(max-height:540px) and (min-width:540px){main{grid-template-columns:minmax(0,1fr) 270px;grid-template-rows:1fr}#fold{display:none}.fold main{grid-template-columns:1fr}.fold #fold{display:block}}
.walk .stage{background:#121c19}
.walk #view{cursor:default}
.walk canvas{cursor:default}
.presentation{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;color:white;padding:max(19px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));background:linear-gradient(#0b231c21,transparent 24%,transparent 74%,#0b231c5c)}
.film-top,.film-actions,.transport,.capture{display:flex;align-items:center;gap:9px}
.film-top{justify-content:space-between;align-items:flex-start}
.chapter,.film-actions,.transport,.capture{pointer-events:auto}
.chapter{display:grid;border-radius:14px;padding:11px 15px;background:#102e27e8;max-width:min(55%,450px);min-width:0;box-shadow:0 3px 20px #0001}
.chapter small{color:#f4d598;font-weight:650;letter-spacing:.14em;font-size:10px;text-transform:uppercase}
.chapter select{background:transparent;border:0;color:white;font-size:20px;min-height:32px;font-weight:600;padding:0 16px 0 0;max-width:100%;text-overflow:ellipsis}
.chapter option{color:#133c34;background:white;font-size:16px}
.presentation button,.presentation a{background:#102e27e8;color:white;padding:8px 13px;border:1px solid #ffffff40;border-radius:10px;white-space:nowrap;min-height:44px;cursor:pointer}
.presentation button:hover{background:#28574a}
.presentation #play,.presentation #record,.presentation a{background:#ffdfa6;color:#102e27;font-weight:680;text-decoration:none}
.film-bottom{width:min(100%,920px);margin-inline:auto;display:grid;gap:8px}
.transport,.capture{border-radius:16px;box-shadow:0 6px 32px #0002;background:#0c2924f0;padding:11px 13px}
.transport #play{min-width:82px}
.transport #prev,.transport #next{font-size:23px;line-height:1;min-width:44px}
.transport output{font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap}
#scrub{background:transparent;flex:1 1 80px;min-width:38px;accent-color:#ffdfa6;padding:0}
#notice{flex:1;line-height:1.35;font-size:13px;overflow-wrap:anywhere}
@media(max-width:680px){
 .presentation{padding:max(10px,env(safe-area-inset-top)) 9px max(10px,env(safe-area-inset-bottom))}
 .chapter{padding:8px 10px;flex:1}.chapter small{font-size:9px}.chapter select{font-size:15px;min-height:27px;padding-right:5px}
 .film-top,.film-actions,.transport,.capture{gap:5px}
 .presentation button,.presentation a{font-size:12px;padding:6px 8px}
 .film-bottom{min-width:0}.transport,.capture{padding:8px;border-radius:14px}
 .transport{flex-wrap:wrap;justify-content:space-between}
 #scrub{order:-2;flex:1 0 51%;min-height:28px;margin:0}
 #clock{order:-1;font-size:12px}.transport #play{min-width:66px}
 .transport #fullscreen{margin-left:auto}#notice{font-size:12px}
}
@media(max-width:515px){#scrub{flex-basis:calc(100% - 110px)}#clock{min-width:99px;text-align:center}}
@media(min-width:516px) and (max-width:680px){.transport{flex-wrap:nowrap}#scrub{order:0;flex:1 1 50px}#clock{order:0}}
@media(max-height:430px){.presentation{padding-top:8px;padding-bottom:8px}.chapter{padding:5px 12px}.chapter select{font-size:16px;min-height:25px}.transport,.capture{padding:6px 9px}}

.film-options{display:flex;gap:6px;flex-wrap:wrap}
.presentation .film-options button{pointer-events:auto;font-size:13px;min-height:38px}
.presentation .film-options button[aria-pressed=true]{background:#ffdfa6;color:#102e27}

.walk #view canvas{cursor:grab}
.walk #view canvas:active{cursor:grabbing}
#view{touch-action:none}
.chapter{margin:0;grid-template-columns:minmax(0,1fr);color:#fff}
.chapter optgroup{color:#103c34;background:white}
.film-options{align-items:center}
#roam{display:inline-flex;align-items:center;gap:6px}
#move-hint,#walk-message{color:#fff;font-size:12px;background:#102e27e8;padding:8px 12px;border-radius:12px}
#move-hint span+span{display:none}
#walk-message{position:absolute;top:22%;left:50%;transform:translateX(-50%);text-align:center;max-width:84vw;width:max-content}
#map{position:absolute;right:22px;top:82px;pointer-events:auto;width:min(18vw,180px);padding:8px;box-shadow:0 8px 30px #0d211b38;background:#10342eeb;border-radius:16px}
#mini{display:block;width:100%;height:auto;aspect-ratio:1;cursor:zoom-in;touch-action:manipulation}
#map-label{display:block;font-size:12px;font-weight:600;line-height:1.6}
#map[aria-expanded=true]{z-index:2;top:48%;left:50%;width:min(78vw,60dvh,480px);transform:translate(-50%,-50%);background:#10342efa;box-shadow:0 0 0 100vmax #08161255}
#map[aria-expanded=true] canvas{cursor:pointer}
#joystick{position:absolute;pointer-events:auto;display:none;bottom:max(145px,calc(125px + env(safe-area-inset-bottom)));left:24px;touch-action:none;width:98px;height:98px;background:#102e2770;border:1px solid #fff9;border-radius:50%;box-shadow:inset 0 0 15px #102e2760}
#knob{position:absolute;inset:29%;border-radius:50%;background:#fff7e5e6;box-shadow:0 3px 15px #09201870}
#joystick::before{content:'\u2303';font-size:19px;position:absolute;top:2px;left:0;right:0;text-align:center}
.walk .film-bottom{pointer-events:none}
.walk .transport,.walk .capture{pointer-events:auto}
@media(pointer:coarse),(max-width:800px){
 #joystick{display:block}
 #move-hint span:first-child{display:none}
 #move-hint span+span{display:inline}
 #move-hint{font-size:11px;padding:6px 9px}
 #walk-message{top:215px}
 #map{width:108px;right:10px;top:79px;padding:5px}
 #map-label{font-size:11px}
 #joystick{bottom:calc(187px + env(safe-area-inset-bottom))}
}
@media(max-width:515px){
 #move-hint{position:absolute;top:79px;left:10px;max-width:calc(100% - 134px)}
 .film-actions{flex-shrink:0}
 .presentation #play{min-width:63px}
 .chapter{max-width:54%}
 .chapter select{width:100%}
}
@media(max-height:500px){
 #walk-message{top:42%}
 #map{width:94px;top:65px;right:10px;padding:3px}
 #joystick{bottom:115px;width:76px;height:76px}
 #move-hint{display:none}
 .presentation .film-options button{min-height:32px;padding-block:4px}
}
#renderer-note{color:#fff;background:#102e27e6;font-size:11px;padding:6px 9px;border-radius:9px;max-width:54%}

/* Shadow DOM inherits the shared tokens from the containing planner. */
:host{--pine:var(--in-brand-950,#104e43);--line:var(--in-color-border,#d7e0de);font-family:var(--in-font,system-ui);background:var(--in-color-surface,#f6f8f8)}
header{background:var(--pine)}
header strong,aside h2{font:700 20px/1.3 var(--in-font,system-ui);letter-spacing:-.03em}
:is(button,select,input){border-radius:var(--in-radius-button,10px)}
aside :is(input:not([type=range],[type=color],[type=checkbox]),select),.tools select{border-color:var(--in-input-border,#668970);font-size:16px;border-radius:6px}
:is(header,.tools,aside,.controls,.transport) :is(button,select):not([hidden]){min-height:44px}
:is(button,select,input):focus-visible{outline:3px solid var(--pine);box-shadow:0 0 0 3px white;outline-offset:3px}
@media(max-width:490px){.tools select{min-width:0;max-width:145px}.tools>*{flex-shrink:0}}
`,dd=`<div class="app">
<header><button id="exit">\u2039 2D plan</button><strong>Design Studio</strong><small id="project"></small><span class="push" id="status" role="status"></span><button id="cost">Materials list</button><button id="tour">\u25B6 Walkthrough</button></header>
<main>
<section class="stage">
 <div class="tools"><select id="room" aria-label="Room"></select><select id="enclosure" hidden aria-label="Balcony enclosure"><option value="open">Open balcony</option><option value="upvc">uPVC glazing</option></select><button id="day" class="push">Daylight</button><button id="lights">Lights</button><button id="decor" title="Preview styling only. No change to the materials list.">D\xE9cor</button><button id="full">Full walls</button><button id="undo">Undo</button></div>
 <div id="view"></div>
 <div class="controls"><button id="minus" aria-label="Zoom out">\u2212</button><button id="plus" aria-label="Zoom in">+</button><button id="reset">Reset view</button><span>Drag to orbit \xB7 Select furniture to edit</span><button id="fold">Hide panel</button></div>
 <div class="presentation" id="player" hidden>
  <div class="film-top">
   <label class="chapter"><small id="number"></small><select id="chapter" aria-label="Jump to shot or explore a room"></select></label>
   <div class="film-actions">
    <button id="record" type="button">Save 20s film</button>
    <button id="stop" type="button">Exit tour</button>
   </div>
  </div>
  <button id="map" type="button" aria-label="Expand floor plan" aria-expanded="false" hidden>
   <canvas id="mini" width="620" height="620"></canvas>
   <span id="map-label">Floor plan \u2197</span>
  </button>
  <div id="joystick" role="group" aria-label="Drag to walk" hidden><span id="knob"></span></div>
  <span id="walk-message" role="status" hidden></span>
  <div class="film-bottom">
   <div class="film-options">
    <button type="button" id="roam" aria-pressed="false"><svg width="16" height="18" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="3" r="1.7"/><path d="M4 12l2-4 5-2 3 5 4 1m-7-6-2 7 4 3 1 5m-5-8-2 5-4 2"/></svg><span id="walk-label">Walk freely</span></button>
    <button id="film-decor" type="button" title="Show or hide preview styling in the tour and saved video">D\xE9cor</button>

    <span id="renderer-note" hidden>Basic 3D \xB7 WebGL needed for export</span>
    <span id="move-hint" hidden><span>WASD to walk \xB7 Drag to look \xB7 Click floor to move</span><span>Swipe to look \xB7 Tap floor to walk</span></span>
   </div>
   <div class="capture" id="capture" hidden><span role="status" aria-live="polite" id="notice"></span><a id="download" hidden>Download video</a><button id="cancel" hidden>Cancel</button></div>
   <div class="transport">
    <button id="play" aria-label="Pause walkthrough">Pause</button>
    <button id="prev" aria-label="Previous shot">\u2039</button>
    <button id="next" aria-label="Next shot">\u203A</button>
    <input id="scrub" aria-label="Tour progress" type="range" min="0" step=".01">
    <output id="clock"></output>
    <button id="fullscreen" type="button" aria-label="Toggle full screen">Full screen</button>
   </div>
  </div>
 </div>
</section>
<aside>
<h2>Materials</h2>
<div class="row"><select id="item" aria-label="Furniture or room surface"></select><select id="part" aria-label="Part"></select></div>
<div id="summary"></div>
<div class="row"><select id="type" aria-label="Material category"></select><button id="favs" aria-pressed="false">\u2606 Favourites</button></div>
<label for="find">Find a finish</label><input type="search" id="find" placeholder="Name, supplier or shade code">
<div id="swatches"></div>
<div id="grain" class="row"><button id="vertical">\u2195 Vertical</button><button id="horizontal">\u2194 Horizontal</button></div>
<div class="row"><button id="star">\u2606 Favourite</button><button id="import">\uFF0B Sample photo</button></div>
<input id="upload" type="file" accept="image/jpeg,image/png,image/webp" hidden>
<details id="details"><summary>Supplier, product code &amp; price</summary>
<label for="name">Finish name</label><input id="name" maxlength="80">
<label for="brand">Brand or dealer</label><input id="brand" maxlength="80" list="vendors"><datalist id="vendors"></datalist>
<div class="row"><label>Product code<input id="code" maxlength="80"></label><label>\u20B9 / sq ft<input type="number" id="rate" min="0" max="100000" step=".01"></label></div>
<label for="finish">Surface finish</label><select id="finish"></select>
<label for="color">Colour tint</label><input type="color" id="color">
</details>
<details><summary>Manufacturer catalogues</summary><div id="suppliers"></div></details>
<p class="hint">Stock textures are illustrative. Match a physical sample before ordering. Upload only images you can share with the project.</p>
<div id="savebar"><button class="primary" id="apply">Apply finish</button><p role="status" id="feedback" class="hint"></p></div>
</aside>
</main>
<dialog id="bill"><div class="subrow"><h2>Material purchase list</h2><button class="push" id="closeBill">Close</button></div>
<p>Approximate areas in square feet. Furniture footprints are for reference and excluded from pricing. Check cutting sizes, wastage, sheet sizes, labour and taxes separately.</p><div id="lines"></div>
<h3 id="total"></h3><div class="subrow"><button id="csv">Export CSV</button><button class="primary" id="quote">Review furniture estimate</button></div></dialog>
</div>
`,Uo={warm:"data:image/jpeg;base64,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",dark:"data:image/jpeg;base64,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"},kc=[{brand:"CenturyLaminates",kind:"Laminate",url:"https://www.centuryply.com/centurylaminates/"},{brand:"Virgo",kind:"Laminate",url:"https://www.virgolam.com/catalogue"},{brand:"Advance",kind:"Laminate",url:"https://advancelam.com/view-download-folder/"},{brand:"Asian Paints \xB7 Royale",kind:"Paint",url:"https://www.asianpaints.com/products/paints-and-textures/interior-walls/royale.html"},{brand:"Berger \xB7 Silk",kind:"Paint",url:"https://www.bergerpaints.com/products/interior-wall-coatings/silk-glamor-soft-sheen"},{brand:"Birla Opus \xB7 Style",kind:"Paint",url:"https://www.birlaopus.com/shop-wall-paint/interiors/style-color-smart"},{brand:"Dulux \xB7 Velvet Touch",kind:"Paint",url:"https://www.dulux.in/en/velvet-touch"},{brand:"Nerolac",kind:"Paint",url:"https://www.nerolac.com/sites/default/files/interior-color-guide.pdf#page=100"}],pd=[["Warm white","Paint","#f3eee2","matte"],["Ivory","Paint","#e8dec8","matte"],["Sage green","Paint","#a6b49a","matte"],["Slate blue","Paint","#7c96ab","matte"],["Clay","Paint","#c58c76","matte"],["Soft charcoal","Paint","#555c60","matte"],["Pearl white","Paint","#f1eee9","gloss"],["Natural oak","Laminate","#bc986c","wood"],["Walnut","Laminate","#765236","wood"],["Teak","Laminate","#a67546","wood"],["White ash","Laminate","#d8c8ad","wood"],["Ivory matte","Laminate","#e8dcc4","matte"],["Graphite","Laminate","#515556","matte"],["High gloss white","Laminate","#f3f3f1","gloss"],["Marble look","Flooring","#e4e2dd","gloss"],["Sandstone tile","Flooring","#d3bca4","matte"],["Light oak floor","Flooring","#c5a47c","wood"],["Grey vitrified tile","Flooring","#aeb0ac","gloss"],["Cream upholstery","Fabric","#d8cbb9","fabric"],["Olive upholstery","Fabric","#7f8b67","fabric"],["Blue upholstery","Fabric","#66839a","fabric"],["Stone grey","Countertop","#9da09c","matte"],["Black granite","Countertop","#434747","gloss"],["White quartz","Countertop","#eceae4","gloss"]].map(([r,e,t,i])=>({label:r,kind:e,color:t,finish:i})),zc=(r,e)=>/^#[0-9a-fA-F]{6}$/.test(r||"")?r:e,Vc=(r,e)=>{let t=zc(r?.color,"");return t?r?.finish==="wood"?"repeating-linear-gradient(90deg,#0001 0 1px,transparent 1px 13px),"+t:r?.kind==="Flooring"||r?.kind==="Countertop"?"repeating-linear-gradient(90deg,#0001 0 1px,transparent 1px 42px),repeating-linear-gradient(0deg,#0001 0 1px,transparent 1px 42px),"+t:t:e};function xt(r){return r.kind==="balcony"||(!r.kind||r.kind==="other")&&/\b(?:balcony|balconies|verandah?)\b|बालकनी/i.test(r.name||"")}function Lo(r){let e=r.outline||[{x:0,y:0},{x:r.width,y:0},{x:r.width,y:r.depth},{x:0,y:r.depth}],t=Math.sign(e.reduce((i,n,s)=>{let a=e[(s+1)%e.length];return i+n.x*a.y-a.x*n.y},0))||1;return e.map((i,n)=>{let s=e[(n+1)%e.length],a=s.x-i.x,o=s.y-i.y,l=Math.hypot(a,o)||1;return{i:n,x:i.x,y:i.y,len:l,ux:a/l,uy:o/l,nx:t*o/l,ny:-t*a/l,sign:t}})}function Gi(r,e=[r]){let t=xt(r),i=Lo(r);for(let n of i){let s=[];for(let a of e)if(!(a===r||xt(a)===t))for(let o of Lo(a)){if(n.nx*o.nx+n.ny*o.ny>-.995)continue;let l=(a.x||0)+o.x-(r.x||0)-n.x,c=(a.y||0)+o.y-(r.y||0)-n.y,h=l*n.nx+c*n.ny;if(h<-40||h>330)continue;let u=l*n.ux+c*n.uy,d=n.ux*o.ux+n.uy*o.uy,p=u+d*o.len,m=Math.max(0,Math.min(u,p)),y=Math.min(n.len,Math.max(u,p));y-m>=170&&s.push({lo:m,hi:y,other:a,origin:u,dir:d,edge:o.i})}n.spans=s.sort((a,o)=>a.lo-o.lo),n.explicit=(r.openings||[]).filter(a=>a.edge===n.i&&a.offset>=0&&a.width>0&&a.offset+a.width<=n.len+1).sort((a,o)=>a.offset-o.offset)}for(let n of i)if(!n.explicit.length){for(let s of n.spans)for(let a of s.other.openings||[]){if(a.edge!==s.edge)continue;let o=s.origin+s.dir*a.offset,l=o+s.dir*a.width,c=Math.min(s.hi,Math.max(o,l)),h=Math.max(s.lo,Math.min(o,l));c-h>=300&&n.explicit.push({...a,edge:n.i,offset:h,width:c-h})}n.explicit.sort((s,a)=>s.offset-a.offset)}for(let n of i){let s=n.parts=[],a=(h,u,d="wall",p)=>{u-h>.5&&s.push({lo:h,hi:u,kind:d,other:p})},o=t?r.surfaces?.balcony==="upvc"?"upvc":"rail":"wall",l=(h,u)=>{let d=h;for(let p of n.spans){let m=Math.max(d,p.lo),y=Math.min(u,p.hi);if(y<=m)continue;a(d,m,o);let f=t?p.other:r,v=t?r:p.other,g=/\b(kitchen|utility|service)\b/i.test(v.name||"");if(y-m<820||n.explicit.length||["bath","dressing"].includes(f.kind)||g&&["bedroom","living"].includes(f.kind))a(m,y);else{let x=Math.min(2750,(y-m)*.86),M=(y+m-x)/2;a(m,M),a(M,M+x,"slider",p.other),a(M+x,y)}d=y}a(d,u,o)},c=0;for(let h of n.explicit){if(h.offset<c)continue;l(c,h.offset);let u=Math.min(h.offset+h.width,n.len);a(h.offset,u,h.kind,n.spans.find(d=>d.lo<u&&d.hi>h.offset)?.other),c=u}l(c,n.len)}return i}function Bo(r){let e=null;for(let t of r)for(let i of t.parts){if(!["rail","upvc","window","slider"].includes(i.kind))continue;let n=i.hi-i.lo,s=n*(["rail","upvc"].includes(i.kind)?10:1);(!e||e.score<s)&&(e={...t,score:s,size:n,cx:t.x+t.ux*(i.lo+i.hi)/2,cy:t.y+t.uy*(i.lo+i.hi)/2})}return e}function Do(r,e){let t=document.createElement("canvas");t.width=3072,t.height=1536;let i=t.getContext("2d"),n=i.createLinearGradient(0,0,0,1536);if(n.addColorStop(0,"#6791bd"),n.addColorStop(.48,"#f1e6d8"),n.addColorStop(.56,"#7a9052"),n.addColorStop(1,"#33432d"),i.fillStyle=n,i.fillRect(0,0,t.width,t.height),e?.naturalWidth){i.save(),i.translate(1536,0);for(let s=0;s<2;s++)i.scale(-1,1),i.drawImage(e,0,476,1536,512);i.restore();for(let[s,a,o]of[[476,80,"#7ea4cc"],[988,-112,"#485a34"]]){let l=i.createLinearGradient(0,s,0,s+a);l.addColorStop(0,o),l.addColorStop(1,o+"00"),i.fillStyle=l,i.fillRect(0,s,t.width,a),i.fillStyle=o,i.fillRect(0,s,t.width,a>0?-s:1536-s)}}return r||(i.fillStyle="#091832cc",i.fillRect(0,0,t.width,t.height)),t}function fd(r){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=(a,o,l,c,h)=>{t.fillStyle=h,t.fillRect(a,o,l,c)};if(r==="rug"){i(0,0,512,512,"#d5bea2");for(let a of[8,14,33,38,43])t.strokeStyle=a===33?"#f9e9cd":"#88745c",t.lineWidth=a===33?5:2,t.strokeRect(a,a,512-a*2,512-a*2);t.translate(256,256),t.rotate(Math.PI/4);for(let a=-4;a<=4;a++)for(let o=-4;o<=4;o++){if(Math.abs(a)+Math.abs(o)>4)continue;let l=a*54,c=o*54;t.strokeStyle="#af9172",t.lineWidth=2,t.strokeRect(l-23,c-23,46,46),i(l-6,c-6,12,12,(a+o)%2?"#a88967":"#fff0d5")}t.resetTransform()}else if(r==="tile"){i(0,0,512,512,"#dcd4c8");for(let a=0;a<70;a++){t.beginPath();for(let o=0;o<513;o+=3)t.lineTo(o,80+a*13-.57*o+10*Math.sin(o*.035+a)+3*Math.sin(.31*o));t.strokeStyle=a%11===0?"#fff9ee59":"#bfb6a934",t.lineWidth=a%3+1,t.stroke()}i(0,0,512,2,"#aea89e"),i(0,0,2,512,"#aea89e")}else{i(0,0,512,512,"#fffefa");for(let a=0;a<512;a+=4)i(a,0,1,512,"#59473a38"),i(0,a,512,1,"#50413725");for(let a of[21,29,47,462,474,488])i(0,a,512,a%3?4:10,"#eee1bbaf")}let n=t.getImageData(0,0,512,512),s=9;for(let a=0;a<n.data.length;a+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=(s/4294967296-.5)*(r==="tile"?11:29);for(let l=0;l<3;l++)n.data[a+l]+=o}return t.putImageData(n,0,0),e}function md(r,e){let t=document.createElement("canvas");t.width=400,t.height=540;let i=t.getContext("2d");i.fillStyle="#f5ebd9",i.fillRect(0,0,400,540),i.beginPath(),i.rect(26,26,348,488),i.clip();let n=(s,a,o,l)=>{i.fillStyle=l,i.beginPath(),i.arc(s,a,o,0,Math.PI*2),i.fill()};if(e){let s=parseInt(e,16)%3;i.fillStyle=["#bd8360","#ac7763","#415e59"][s],r&&i.fillRect(25,321,370,220),n(r?125:260,r?338:204,146,i.fillStyle),i.strokeStyle=r?"#d8b780":"#385044",i.lineWidth=5;for(let a=0;a<11;a++){let o=60+a*11;i.beginPath(),i.arc(r?279:104,r?184:324,o,Math.PI,Math.PI*2),i.lineTo((r?279:104)+o,580),i.moveTo((r?279:104)-o,r?184:324),i.lineTo((r?279:104)-o,580),i.stroke()}return t}n(r?134:257,165,79,r?"#e2b574":"#c4714a");for(let s=0;s<4;s++){i.fillStyle=["#e4c4a5","#b5917b","#758474","#354d48"][s],i.beginPath();for(let a=0;a<=400;a+=2)i.lineTo(a,250+s*62+45*Math.sin((a+r*348)/119+s*1.4)+7*Math.cos(a/22+s));i.lineTo(400,540),i.lineTo(0,540),i.fill()}return t}function Io(r,e,t,i,n,s){let a=(r.facing||0)*Math.PI/2,o=Math.sin(a),l=Math.cos(a),c=r.x+r.w/2,h=r.y+r.d/2,u=r.facing%2?r.w:r.d;for(let d of e){if(d.nx*o+d.ny*l>-.9999)continue;let p=(d.x-c)*d.nx+(d.y-h)*d.ny;if(Math.abs(p-u/2)>70)continue;let m=(c-d.x)*d.ux+(h-d.y)*d.uy;if(!d.parts.some(x=>x.kind==="wall"&&x.lo<=m-s/2&&x.hi>=m+s/2))continue;let y=c-o*(p-32),f=h-l*(p-32),v=Math.abs(o)*72+Math.abs(l)*s,g=Math.abs(l)*72+Math.abs(o)*s;return t.some(x=>x!==r&&(x.mountHeight||0)<n&&(x.mountHeight||0)+x.h>i&&x.x<y+v/2&&x.x+x.w>y-v/2&&x.y<f+g/2&&x.y+x.d>f-g/2)?void 0:{edge:d,gap:p}}}function ks(r,e,t,i,n){let s=!1;for(let a of r){let o=a.x+a.ux*a.len,l=a.y+a.uy*a.len;a.y>t!=l>t&&e<a.x+(t-a.y)*a.ux/a.uy&&(s=!s);let c=0,h=a.len;for(let[u,d,p]of[[a.x-e,a.ux,i/2],[a.y-t,a.uy,n/2]]){if(Math.abs(d)<1e-8){if(Math.abs(u)>=p){h=-1;break}continue}let m=(-p-u)/d,y=(p-u)/d;c=Math.max(c,Math.min(m,y)),h=Math.min(h,Math.max(m,y))}if(h>c)return!1}return s}function ko(r,e,t,i,n){let s=i-e,a=n-t;return!r.some(o=>{let l=s*o.uy-a*o.ux;if(Math.abs(l)<1e-6)return!1;let c=o.x-e,h=o.y-t,u=(c*o.uy-h*o.ux)/l,d=(c*a-h*s)/l;return u>0&&u<.999&&d>=-65&&d<=o.len+65})}var Lr=r=>r*r*(3-2*r);function gd(r){let e=r.find(m=>m.items.some(y=>y.type==="sofa"))||r.find(m=>m.kind==="living"),t=r.find(m=>m.kind==="kitchen"||m.items.some(y=>y.type==="sink")),i=r.filter(m=>m.kind==="bedroom"||m.items.some(y=>y.type==="queen")),n=m=>Gi(m,r).some(y=>y.parts.some(f=>f.kind==="slider"&&f.other)),s=i.find(m=>/master|primary/i.test(m.name)&&n(m))||i.find(n)||i[0],a=r.find(m=>xt(m)&&m.items.length)||r.find(xt),o=[],l=new Set;function c(m,y,f,v){!m||l.has(m)||(o.push({room:m,lens:y,weight:f,title:v||m.name}),l.add(m))}if(c(e,"living",4.6,e&&e.kind==="living"?"Living room":null),e?.items.some(m=>/^dining/.test(m.type))&&o.push({room:e,lens:"dining",weight:2.7,title:"Dining"}),c(t,"kitchen",3.1),c(s,"bedroom",3.4),o.length<3)for(let m of r){if(o.length>=3)break;!xt(m)&&m.items.length&&c(m,"room",3)}s&&n(s)&&o.at(-1)?.room===s?o.push({room:s,lens:"outlook",title:"Balcony view",weight:3.4}):c(a,"terrace",3.4),o.length||c(r[0],"room",5);let h=20,u=r.length>1&&r.every(m=>Number.isFinite(m.x)&&Number.isFinite(m.y))&&new Set(r.map(m=>m.x+","+m.y)).size===r.length,d=u?2.8:0,p=(h-d)/o.reduce((m,y)=>m+y.weight,0);for(let m of o)m.start=d,d+=p*m.weight,m.end=d;return o.at(-1).end=h,u&&o.unshift({room:o[0].room,lens:"plan",start:0,end:o[0].start,title:"Floor plan"}),o}function Fc(r,e,t){let i=h=>r.items.find(u=>u.type===h),n=i("sofa"),s=i("diningSet")||i("dining"),a=i("queen"),o;if(t==="living"&&n?.facing===1){let h=n.x+n.w*.5,u=n.y+n.d*.5;o=[[h+780,1460,u+2670,h+1190,1200,u-340,64],[h+1380,1420,u+1950,h+710,1070,u-220,62],[h+1870,1270,u+1030,h+300,940,u-230,59]]}else if(t==="dining"&&s&&!(s.facing%2)){let h=s.x+s.w/2,u=s.y+s.d/2;o=[[h-1450,1280,u+150,h+180,1170,u-30,60],[h-1390,1200,u+550,h+270,1140,u-30,58],[h-1220,1160,u+955,h+220,1100,u,57]]}else if(t==="kitchen"&&i("sink")&&!i("sink").facing){let h=i("sink").x+i("sink").w*.5,u=i("sink").y;o=[[h+1090,1330,u+2010,h-490,1210,u+530,68],[h+800,1310,u+1930,h-230,1220,u+430,66],[h+375,1290,u+1800,h+110,1210,u+260,61]]}else if(t==="bedroom"&&a?.facing===1){let h=a.x+a.w,u=a.y+a.d/2;o=[[h+1e3,1330,u+1230,h-1490,1040,u-450,61],[h+930,1290,u+600,h-1300,1030,u-580,59],[h+810,1260,u+120,h-1250,1040,u-810,58]]}else if(t==="outlook"){let h=e.flatMap(u=>u.parts.map(d=>({e:u,p:d}))).filter(({p:u})=>u.kind==="slider"&&u.other).sort((u,d)=>d.p.hi-d.p.lo-u.p.hi+u.p.lo)[0];if(h){let{e:u,p:d}=h,p=d.lo+(d.hi-d.lo)*.65,m=u.x+u.ux*p,y=u.y+u.uy*p,f=(v,g,x,M,b,S)=>[m-u.nx*v+u.ux*g,x,y-u.ny*v+u.uy*g,m+u.nx*2300+u.ux*b,M,y+u.ny*2300+u.uy*b,S];o=[f(1610,550,1360,1160,-620,64),f(885,270,1430,1160,-520,60),f(145,0,1520,1280,-190,55)],c(o)||(o=[f(850,190,1390,1160,-630,66),f(515,95,1450,1210,-440,60),f(140,0,1520,1300,-180,55)])}}function l(h,u){let[d,p,m]=h;return d.map((y,f)=>y*(1-u)**2+2*(1-u)*u*p[f]+m[f]*u*u)}function c(h){for(let u=0;u<=40;u++){let[d,p,m,y,,f]=l(h,u/40);if(!ks(e,d,m,160,160)||p>r.height-90||t!=="outlook"&&!ko(e,d,m,y,f)||r.items.some(v=>{let g=v.mountHeight||0;return g<p+170&&g+v.h>p-290&&d>v.x-100&&d<v.x+v.w+100&&m>v.y-100&&m<v.y+v.d+100}))return!1}return!0}return o&&c(o)?h=>l(o,h*.62+Lr(h)*.38):null}function xd(r,e,t,i,n){let s=Math.min(...e.map(A=>A.x)),a=Math.max(...e.map(A=>A.x+A.width)),o=Math.min(...e.map(A=>A.y)),l=Math.max(...e.map(A=>A.y+A.depth)),c=a-s,h=l-o,u=Math.max(c,h),d=(a+s)/2,p=(o+l)/2,m=new Mt,y=new Mt;r.add(y,m),r.background=new st("#eae3d8"),t(y,d,-260,p,u*12,190,u*12,"#d6d7d0").castShadow=!1;for(let A of e){let B=xt(A),k=A.height||2700,ie=Gi(A,e),he=new Hi(ie.map(I=>new Se(I.x,-I.y))),ae=new Er(he,{depth:110,bevelEnabled:!1}),F=new at(ae,i(A.surfaces?.floor||(B?"#b68d67":A.kind==="bath"?"#cfc4b5":"#f2e7ce"),A.width,A.depth));F.position.set(A.x,-110,A.y),F.rotation.x=-Math.PI/2,F.castShadow=F.receiveShadow=!0,y.add(F);let L=new Mt;L.position.set(A.x,0,A.y),m.add(L);for(let I of ie){let H=new Mt;L.add(H),H.position.set(I.x,0,I.y),H.rotation.y=-Math.atan2(I.uy,I.ux);for(let oe of I.parts){let T=oe.kind==="wall",_=oe.hi-oe.lo,Y=(oe.lo+oe.hi)/2,G=T?k:oe.kind==="rail"?1040:oe.kind==="window"?810:80,P=T?108:50;t(H,Y,G/2,0,_+4,G,P,T?A.surfaces?.wall||"#e6d6c1":"#b59b7c"),t(H,Y,G+10,0,_+6,22,P+1,"#644e39")}}for(let I of A.items){if(I.mountHeight>1100||/Light|Hood|wallTv/.test(I.type))continue;let H=new Mt,oe=I.facing%2,T=oe?I.d:I.w,_=oe?I.w:I.d;H.position.set(I.x+I.w/2,I.mountHeight||0,I.y+I.d/2),H.rotation.y=(I.facing||0)*Math.PI/2,L.add(H);let Y=(...P)=>t(H,...P),G=I.parts?.front||I.materialRef||I.color||"#907559";if(["queen","single"].includes(I.type)){Y(0,250,0,T,500,_,"#fcf5e8",55),Y(0,530,_*.14,T,100,_*.72,G,50),Y(0,530,-_*.46,T,870,115,G);for(let P of[-1,1])Y(P*T*.235,585,-_*.3,T*.44,155,_*.24,"#fff7ec",72)}else if(["sofa","armchair"].includes(I.type)){Y(0,247,0,T,493,_,G,68),Y(0,625,-_*.39,T,450,_*.21,G,68);for(let P of[-1,1])Y(P*T*.437,520,0,T*.125,280,_,G,40)}else if(I.type==="diningSet"){Y(0,652,0,T,200,_*.54,G,26);for(let P of[-1,1])for(let K of[-1,0,1])Y(T*.316*K,260,_*.4*P,T*.24,520,_*.19,"#957d5e",45)}else Y(0,I.h/2,0,T,I.h,_,I.parts?.top||G,14)}}let f=new qn(16775148,16045996,1.92),v=new Xn(16774111,1.96);v.target.position.set(d,0,p),v.position.set(d-u,u*1.65,p-u*.54),v.castShadow=!0,v.shadow.mapSize.set(1536,1536);let g=u*.87;Object.assign(v.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:10,far:u*5}),v.shadow.camera.updateProjectionMatrix(),v.shadow.bias=-19e-5,v.shadow.normalBias=5,r.add(v,v.target,f);let x=e.find(A=>A.kind==="living")||e[0],M=new U,b=new U,S=document.createElement("canvas");S.width=1024,S.height=512;let w=S.getContext("2d"),D=e.filter(A=>A.kind==="bedroom").length;w.fillStyle="#675239",w.fillRect(6,96,128,5),w.font="500 34px sans-serif",w.letterSpacing="7px",w.fillText("DESIGN STUDIO",4,180),w.letterSpacing="-3px",w.fillStyle="#231f1c",w.font="116px Georgia, serif";let O=n.name||"Floor plan";w.fillText(O,0,317,1010),w.letterSpacing="5px",w.fillStyle="#554334",w.font="500 35px sans-serif",w.fillText(D?D+" BHK    /    INTERIORS":"INTERIOR WALKTHROUGH",6,412);let R=new xr(S);R.colorSpace=gt;let N=new at(new Ft(2,1),new Yt({map:R,transparent:!0,depthWrite:!1,depthTest:!1}));return N.renderOrder=20,N.userData.title=!0,r.add(N),(A,B)=>{let k=Lr(Math.min(1,Math.max(0,(B-.09)/.52))),ie=Lr(Math.min(1,B*1.26)),he=Math.pow(Math.max(0,(B-.6)/.4),2.5),ae=.42*ie,F=.001+.63*ie-.08*he;m.scale.y=.032+.968*k;let L=A.aspect;A.fov=35,A.near=20,A.far=Math.max(u*15,8e4),A.updateProjectionMatrix();let I=Math.max(c/L,h)*(.6+.12*ie-.47*he)/Math.tan(A.fov*Math.PI/360);M.set(d+(x.x+x.width*.31-d)*he,650*k,p+(x.y+x.depth*.56-p)*he),b.set(Math.sin(ae)*Math.sin(F),Math.cos(F),Math.cos(ae)*Math.sin(F)),A.position.copy(M).addScaledVector(b,I),A.lookAt(M);let H=1-Lr(Math.max(0,Math.min(1,(B-.49)/.29))),oe=new U(1,0,0).applyQuaternion(A.quaternion),T=L>1.45,_=T?Math.min(1.8,L)*.09*I*H:0;A.position.addScaledVector(oe,-_);let Y=2*1e3*Math.tan(A.fov*Math.PI/360);N.position.set(-Y*L*.285,Y*.018,-1e3).applyQuaternion(A.quaternion).add(A.position),N.scale.setScalar(Y*Math.min(1.8,L)*.16),N.quaternion.copy(A.quaternion),N.material.opacity=H,N.visible=T&&H>0}}function yd(r){let e=new gr,t=new Vn(-1,1,1,-1,0,1),i=new Jt(1,1,{depthTexture:new zn(1,1),samples:r.capabilities.isWebGL2?2:0}),n={frame:{value:i.texture},depth:{value:i.depthTexture},texel:{value:new Se},clip:{value:new Se},strength:{value:1},dusk:{value:0},transition:{value:0}},s=new oi({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   varying vec2 uv0;
   uniform sampler2D frame,depth;
   uniform vec2 texel,clip;
   uniform float strength,dusk,transition;
   float rangeAt(vec2 p){
    float d=texture2D(depth,p).x;
    return clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
   }
   void main(){
    vec2 uv=uv0;
    vec3 col=texture2D(frame,uv).rgb;
    float z=rangeAt(uv);
    vec2 dir=vec2(.866,.5);
    float radius=clamp(76./z,.006,.061);
    vec2 stepUV=radius*vec2(texel.x/texel.y,1.);
    float sum=0.;
    vec3 halo=vec3(0.);
    for(int i=0;i<8;i++){
     float t=(float(i)+1.)*.125;
     vec2 delta=stepUV*dir*t;
     float a=z-rangeAt(uv+delta), b=z-rangeAt(uv-delta);
     // Opposing sample pairs suppress self-shadow on sloping planes.
     float gap=max(5.,z*.0016);
     float c=smoothstep(gap,4.*gap,a+b);
     sum+=c*(1.-smoothstep(42.,330.,max(a,b)));
     vec3 bright=texture2D(frame,uv+dir*t*.031*vec2(texel.x/texel.y,1.)).rgb;
     halo+=max(bright-.68,vec3(0.));
     dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    col*=1.-min(.57,sum*.085);
    col+=halo*.058*strength;
    vec2 v=uv-.5;
    col*=1.035-.54*dot(v,v)*strength;
    col*=mix(vec3(1.),vec3(1.08,.963,.835),dusk);
    col=mix(col, col*(1.23*col+.24)/(col*(1.24*col+.26)+.042),.29*strength);
    col=mix(col,vec3(dot(col,vec3(.25,.65,.1))),.038*strength);
    col+=vec3(.003,.004,.005);
    col=mix(col, max(vec3(0.),col*1.12-.023),strength);
    if(transition>.001){
     vec2 streak=transition*vec2(.071,.006);
     vec3 blur=vec3(0.);
     for(int j=-12;j<=12;j++)blur+=texture2D(frame,uv+streak*(float(j)/12.)).rgb;
     col=mix(col,blur/25.,min(.93,sqrt(transition)));
    }
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }
  `}),a=new at(new Ft(2,2),s);return e.add(a),{draw(o,l,c,h,u){let{width:d,height:p}=r.domElement;(i.width!==d||i.height!==p)&&i.setSize(d,p),n.texel.value.set(1/d,1/p),n.clip.value.set(l.near,l.far),n.strength.value=c?.18:1,n.dusk.value=h,n.transition.value=u,r.setRenderTarget(i);try{r.render(o,l)}finally{r.setRenderTarget(null)}r.render(e,t)},dispose(){i.dispose(),s.dispose(),a.geometry.dispose()}}}function Pr(r){let t=(M,b,S)=>Math.max(b,Math.min(S,M)),i=(M,b)=>Math.hypot(M.x-b.x,M.y-b.y),n=(M,b,S=0)=>({x:M.X+b*M.ux+S*M.nx,y:M.Y+b*M.uy+S*M.ny}),s=[],a=[],o=[],l=0;for(let[M,b]of r.entries()){let S=Number.isFinite(b.x)&&Number.isFinite(b.y),w=S?b.x:l,D=S?b.y:0,O=!S;s.some(A=>A.x===w&&A.y===D)&&(w=l,O=!0),l=Math.max(l,w+b.width+1e3);let R=Gi(b,r);for(let A of R){A.X=w+A.x,A.Y=D+A.y,A.cuts=[];for(let B of A.parts)B.kind==="slider"&&(B.kind="wall")}let N=b.items.filter(A=>(A.mountHeight??(/Light$|^ledStrip$/.test(A.type)?2e3:0))<1730&&A.h>45).map(A=>({x:w+A.x,y:D+A.y,w:A.w,h:A.d}));s.push({r:b,x:w,y:D,i:M,isolated:O,edges:R,blocks:N,doors:[],walls:[],group:M})}let c={l:Math.min(...s.map(M=>M.x)),t:Math.min(...s.map(M=>M.y)),r:Math.max(...s.map(M=>M.x+M.r.width)),b:Math.max(...s.map(M=>M.y+M.r.depth))};function h(M,b,S){if(b<M.x||b>M.x+M.r.width||S<M.y||S>M.y+M.r.depth)return!1;let w=!1;for(let D of M.edges)D.Y>S!=D.Y+D.uy*D.len>S&&b<D.X+(S-D.Y)*D.ux/D.uy&&(w=!w);return w}function u(M,b,S,w){return!M.blocks.some(D=>b>D.x-w&&b<D.x+D.w+w&&S>D.y-w&&S<D.y+D.h+w)}function d(M,b,S){for(let w of[12,205,363]){let D=n(b,S,-w);if(!h(M,D.x,D.y)||!u(M,D.x,D.y,163))return!1}return!0}function p(M,b,S,w){if(S.nx*w.nx+S.ny*w.ny>-.99999)return;let D=w.X-S.X,O=w.Y-S.Y,R=D*S.nx+O*S.ny;if(R<-1||R>330)return;let N=D*S.ux+O*S.uy,A=S.ux*w.ux+S.uy*w.uy,B=N+A*w.len,k=Math.max(0,Math.min(N,B)),ie=Math.min(S.len,Math.max(N,B));if(ie-k<440)return;let he=xt(M.r)||xt(b.r),ae=(P,K,z,W)=>{if(K-P<420)return;let V=(P+K)*.5,te=(P-N)/A,Z=(K-N)/A;o.push({a:M,b,e:S,f:w,lo:P,hi:K,otherLo:Math.min(te,Z),otherHi:Math.max(te,Z),outside:he,gap:Math.max(0,R),inferred:z,rank:W,center:n(S,V,R/2)})},F=(P,K,z)=>P.explicit.map(W=>{let V=K+W.offset*z,te=V+z*W.width;return{lo:Math.max(k,Math.min(V,te)),hi:Math.min(ie,Math.max(V,te)),kind:W.kind}}).filter(W=>W.hi>W.lo),L=F(S,0,1),I=F(w,N,A);if(L.length||I.length){let P=[{lo:k,hi:ie,kind:"door"}];for(let K of L.length?L:P)for(let z of I.length?I:P)K.kind==="door"&&z.kind==="door"&&ae(Math.max(K.lo,z.lo),Math.min(K.hi,z.hi),!1,0);return}if(ie-k<620)return;let H=[M.r.kind,b.r.kind],oe=P=>H.includes(P);if(he){let P=xt(M.r)?M.r:b.r;if(oe("bath")||oe("dressing")||/kitchen|service|utility/i.test(P.name)&&!oe("kitchen"))return}else if(oe("bath")&&(oe("kitchen")||H.every(P=>P==="bath"))||H.every(P=>P==="bedroom")||oe("bedroom")&&oe("kitchen"))return;let T=he?6:oe("dressing")&&!oe("bath")?1:oe("living")||oe("passage")?2:oe("bath")?4:3,_=Math.min(ie-k-50,he?2020:oe("kitchen")?1300:895),Y=null,G=Math.ceil((ie-k-520)/38);for(let P=0;P<=G;P++){let K=k+260+P*(ie-k-520)/G;if(!d(M,S,K)||!d(b,w,(K-N)/A))continue;let z=Math.min(_,2*Math.min(K-k-18,ie-K-18)),W=z-.26*Math.abs(K-(k+ie)*.5);(!Y||W>Y.score)&&(Y={score:W,u:K,w:z})}Y&&ae(Y.u-Y.w/2,Y.u+Y.w/2,!0,T+R/5e3-Y.w/1e4)}for(let M of s)for(let b of s)if(!(M.i>=b.i||M.isolated||b.isolated||xt(M.r)&&xt(b.r))&&!(M.x+M.r.width+330<b.x||b.x+b.r.width+330<M.x||M.y+M.r.depth+330<b.y||b.y+b.r.depth+330<M.y))for(let S of M.edges)for(let w of b.edges)p(M,b,S,w);for(let M of o.sort((b,S)=>b.rank-S.rank)){let{a:b,b:S,e:w,f:D,lo:O,hi:R,otherLo:N,otherHi:A,inferred:B,outside:k}=M;if(B&&(b.group===S.group&&!k||b.doors.some(he=>he.a===b&&he.b===S))||w.cuts.some(he=>he.hi>O&&he.lo<R)||D.cuts.some(he=>he.hi>N&&he.lo<A))continue;w.cuts.push({lo:O,hi:R,link:M}),D.cuts.push({lo:N,hi:A,link:M}),b.doors.push(M),S.doors.push(M),a.push(M);let ie=S.group;for(let he of s)he.group===ie&&(he.group=b.group)}for(let M of s)for(let b of M.edges){let w=function(O,R){for(let N of b.parts){let A=Math.max(O,N.lo),B=Math.min(R,N.hi);if(B-A<.1)continue;let k=N.kind==="door"?"closed":N.kind,ie=S.at(-1);ie&&ie.kind===k&&k==="wall"?ie.hi=B:S.push({lo:A,hi:B,kind:k})}R>O&&M.walls.push({e:b,lo:O,hi:R})},S=[],D=0;for(let O of b.cuts.sort((R,N)=>R.lo-N.lo))w(D,O.lo),S.push({...O,kind:"passage"}),D=O.hi;w(D,b.len),b.parts=S}let m=(M,b)=>s.find(S=>h(S,M,b));function y(M,b){let S=m(M,b);if(!S)for(let{a:w,b:D,e:O,lo:R,hi:N,gap:A}of a){let B=(M-O.X)*O.ux+(b-O.Y)*O.uy,k=(M-O.X)*O.nx+(b-O.Y)*O.ny;if(B>=R&&B<=N&&k>=-.01&&k<=A+.01){S=k<A/2?w:D;break}}if(!S)return null;for(let w of s)if(!(M<w.x-155||M>w.x+w.r.width+155||b<w.y-155||b>w.y+w.r.depth+155)){if(!u(w,M,b,155))return null;for(let{e:D,lo:O,hi:R}of w.walls){let N=M-D.X,A=b-D.Y,B=t(N*D.ux+A*D.uy,O,R);if((N-B*D.ux)**2+(A-B*D.uy)**2<155**2)return null}}return S}function f(M,b){let S=Math.max(1,Math.ceil(i(M,b)/39));for(let w=1;w<=S;w++)if(!y(M.x+(b.x-M.x)*w/S,M.y+(b.y-M.y)*w/S))return!1;return!0}function v(M,b,S){let w=Math.ceil(Math.hypot(b,S)/39);for(let D=0;D<w;D++){let O=M.x+b/w,R=M.y+S/w;y(O,R)?(M.x=O,M.y=R):y(O,M.y)?M.x=O:y(M.x,R)&&(M.y=R)}return y(M.x,M.y)}function g(M,b){if(b&&y(b.x,b.y)===M)return{...b};let S=M.r.items.find(N=>["sofa","queen","island","sink","vanityMirror","mirrorDresser"].includes(N.type)),w={x:M.x+(S?S.x+S.w/2:M.r.width/2),y:M.y+(S?S.y+S.d/2:M.r.depth/2)},D=xt(M.r)&&Bo(M.edges);D&&(w={x:M.x+D.cx+D.nx*1400,y:M.y+D.cy+D.ny*1400});let O=-1/0,R;for(let N=1;N<24;N++)for(let A=1;A<24;A++){let B=M.x+N*M.r.width/24,k=M.y+A*M.r.depth/24;if(y(B,k)!==M||!h(M,B,k))continue;let ie=Math.atan2(w.x-B,k-w.y),he=i({x:B,y:k},w),ae=ko(M.edges,B-M.x,k-M.y,w.x-M.x,w.y-M.y)||D,F=Math.min(M.r.width,M.r.depth)*.54,L=b?-i({x:B,y:k},b):(ae?1e4:0)-Math.abs(he-F)-Math.abs(B-M.x-M.r.width/2)*.25+(u(M,B,k,340)?250:0)+Math.min(N,A,24-N,24-A)*22;L>O&&(O=L,R={x:B,y:k,yaw:b?.yaw??ie,pitch:b?.pitch??-.14})}return R}function x(M,b){let S=y(M.x,M.y),w=y(b.x,b.y);if(!S||!w||S.group!==w.group)return null;if(f(M,b))return[b];let D=[{x:M.x,y:M.y,i:0,j:0}],O=new Set([0]);for(let R=0;R<D.length&&R<26e3;R++){let N=D[R];if(i(N,b)<170&&f(N,b)){let A=[b];for(let k=N;k;k=k.prev)A.push(k);let B=[];for(let k=A.length-1;k>0;){let ie=0;for(;ie<k-1&&!f(A[k],A[ie]);)ie++;B.push({x:A[ie].x,y:A[ie].y}),k=ie}return B}for(let[A,B]of[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){let k=N.i+A,ie=N.j+B,he=k*1e5+ie;if(O.has(he))continue;let ae={i:k,j:ie,x:M.x+k*85,y:M.y+ie*85,prev:N};if(!y(ae.x,ae.y)){O.add(he);continue}f(N,ae)&&(D.push(ae),O.add(he))}}return null}return{spaces:s,links:a,bounds:c,roomAt:m,valid:y,entry:g,step:v,path:x,straight:f,along:n}}function vd({$:r,view:e,settings:t,enabled:i,shot:n,pause:s,changed:a,play:o}){let l=r("view"),c=r("map"),h=r("mini"),u=h.getContext("2d"),d=r("joystick"),p=new Set,m=new AbortController,y={signal:m.signal},f=(G,P,K)=>Math.max(P,Math.min(K,G)),v,g,x,M=[],b=0,S=0,w,D,O=!1,R,N,A,B;function k(G){clearTimeout(R),r("walk-message").textContent=G,r("walk-message").hidden=!1,R=setTimeout(()=>r("walk-message").hidden=!0,3100)}function ie(){let G=v.bounds;N=574/Math.max(G.r-G.l,G.b-G.t),A=310-(G.r+G.l)*.5*N,B=310-(G.b+G.t)*.5*N,u.clearRect(0,0,620,620),u.save(),u.translate(A,B),u.scale(N,N);for(let P of v.spaces){u.beginPath();for(let K of P.edges)u.lineTo(K.X,K.Y);u.closePath(),u.fillStyle=P===x?"#ffd696":xt(P.r)?"#71a293":"#e6ede5",u.fill(),u.save(),u.clip(),u.fillStyle="#16372e38";for(let K of P.blocks)u.fillRect(K.x,K.y,K.w,K.h);u.restore(),u.lineWidth=(O?3:6)/N,u.strokeStyle="#102e27";for(let{e:K,lo:z,hi:W}of P.walls){let V=v.along(K,z),te=v.along(K,W);u.beginPath(),u.moveTo(V.x,V.y),u.lineTo(te.x,te.y),u.stroke()}}for(let{e:P,lo:K,hi:z,gap:W,inferred:V}of v.links){let te=v.along(P,(K+z)/2,-5/N),Z=v.along(P,(K+z)/2,W+5/N);u.lineWidth=z-K,u.strokeStyle=V?"#d8b47f":"#f3f3eb",u.beginPath(),u.moveTo(te.x,te.y),u.lineTo(Z.x,Z.y),u.stroke()}if(O){u.font="600 "+21/N+"px system-ui",u.textAlign="center",u.textBaseline="middle",u.fillStyle="#112d28";for(let P of v.spaces){let K=P.x+P.r.width/2,z=P.y+P.r.depth/2;v.roomAt(K,z)===P&&u.fillText(P.r.name.split(" / ")[0],K,z,P.r.width*.87)}}u.beginPath(),u.moveTo(g.x,g.y);for(let P of M)u.lineTo(P.x,P.y);u.strokeStyle="#117159",u.lineWidth=5/N,u.stroke(),u.translate(g.x,g.y),u.rotate(g.yaw),u.scale((O?1:1.75)/N,(O?1:1.75)/N),u.beginPath(),u.moveTo(0,-19),u.lineTo(13,13),u.lineTo(0,7),u.lineTo(-13,13),u.closePath(),u.lineWidth=4,u.strokeStyle="white",u.stroke(),u.fillStyle="#b83d1d",u.fill(),u.restore()}function he(G){O=G,c.setAttribute("aria-expanded",String(G)),c.setAttribute("aria-label",G?"Choose a room or close floor plan":"Expand floor plan"),r("map-label").textContent=G?"Tap a room to visit \xB7 Close \xD7":"Floor plan \u2197",g&&ie()}function ae(){if(!g)return;let G=v.valid(g.x,g.y);G&&(G!==x&&(x=G,r("number").textContent="Free walk",r("chapter").value=String(G.i),l.dataset.walkRoom=String(G.i)),g.eye=f(g.eye||1490,900,Math.min(1690,(G.r.height||2700)-110)),e.explore(v,t,g,x),ie())}function F(){D=null,r("knob").style.transform=""}function L(){p.clear(),w=null,M=[],F(),cancelAnimationFrame(b),S=b=0}function I(){L(),g=null,x=null,delete l.dataset.walkRoom,clearTimeout(R);for(let G of["walk-message","joystick","move-hint","map"])r(G).hidden=!0;r("roam").setAttribute("aria-pressed","false"),r("walk-label").textContent="Walk freely",he(!1)}function H(G=null,P=null){if(!i())return!1;if(g&&!G)return!0;v||(v=Pr(t.rooms));let K=n(),z=G||v.spaces.find(Z=>Z.r===K.room)||v.spaces[0],W=!G&&e.currentPose();W&&(P={...W,x:z.x+W.x,y:z.y+W.y});let V=v.entry(z,P);if(!V)return k("No clear standing space here. Choose another room."),!1;let te=!g;s(),L(),x=null,clearTimeout(R),r("walk-message").hidden=!0,g={eye:1490,fov:l.clientWidth<l.clientHeight?85:68,...V};for(let Z of["joystick","move-hint","map"])r(Z).hidden=!1;return r("roam").setAttribute("aria-pressed","true"),r("walk-label").textContent="Walking",he(!1),ae(),a(),te&&v.links.some(Z=>Z.inferred)&&k("Estimated doorways \xB7 Check positions on site"),!0}function oe(G){v||(v=Pr(t.rooms)),H(v.spaces[G])||(r("chapter").value=x?String(x.i):"shot-"+n().index)}c.onclick=G=>{if(!O||G.target!==h||!G.detail){he(!O);return}let P=h.getBoundingClientRect(),K=((G.clientX-P.left)*620/P.width-A)/N,z=((G.clientY-P.top)*620/P.height-B)/N,W=v.roomAt(K,z);W?H(W):he(!1)};function T(){b||(b=requestAnimationFrame(_))}function _(G){if(b=0,!g)return;let P=S?f((G-S)/1e3,.008,.115):.025;S=G;let K=(Z,E)=>Number(p.has(Z)||p.has(E)),z=K("KeyW","ArrowUp")-K("KeyS","ArrowDown")-(D?.dy||0),W=K("KeyD")-K("KeyA")+(D?.dx||0),V=K("ArrowRight")-K("ArrowLeft");g.yaw+=V*P*1.85;let te=(K("ShiftLeft","ShiftRight")?2350:1270)*P;if(z||W){let Z=te/Math.max(1,Math.hypot(W,z));v.step(g,(Math.sin(g.yaw)*z+Math.cos(g.yaw)*W)*Z,(-Math.cos(g.yaw)*z+Math.sin(g.yaw)*W)*Z)}else if(M.length){let Z=M[0],E=Z.x-g.x,fe=Z.y-g.y,re=Math.hypot(E,fe),se=Math.atan2(E,-fe)-g.yaw;g.yaw+=Math.atan2(Math.sin(se),Math.cos(se))*Math.min(1,P*5),re<=te?(g.x=Z.x,g.y=Z.y,M.shift()):(g.x+=E*te/re,g.y+=fe*te/re)}ae(),M.length||z||W||V?T():S=0}function Y(G){return!/^(Key[WASD]|Shift(Left|Right)|Arrow(Up|Down|Left|Right))$/.test(G.code)||!g&&/^(Arrow(Left|Right)|Shift)/.test(G.code)||!H()?!1:(G.preventDefault(),p.add(G.code),M=[],O&&he(!1),T(),!0)}return window.addEventListener("keyup",G=>p.delete(G.code),y),window.addEventListener("blur",L,y),r("roam").onclick=()=>g?o():H(),l.addEventListener("pointerdown",G=>{if(!(!i()||G.button!==0||w)){if(O){he(!1);return}l.setPointerCapture(G.pointerId),w={x:G.clientX,y:G.clientY,id:G.pointerId}}},y),l.addEventListener("pointermove",G=>{if(!w||w.id!==G.pointerId)return;let P=G.clientX-w.x,K=G.clientY-w.y;if(!w.looking){if(Math.hypot(P,K)<5)return;let z=w;if(!H())return;w=z,w.looking=!0,w.yaw=g.yaw,w.pitch=g.pitch,M=[]}g.yaw=w.yaw-P*.005,g.pitch=f(w.pitch+K*.0045,-1.16,1.05),T()},y),l.addEventListener("lostpointercapture",G=>{w?.id===G.pointerId&&(w=null)},y),l.addEventListener("pointerup",G=>{if(!w||w.id!==G.pointerId)return;let P=!w.looking;if(w=null,!P)return;let K=!g&&n().lens==="plan",z=e.cameraPoint(G.clientX,G.clientY);if(K&&z){v??=Pr(t.rooms);let W=v.roomAt(z.x,z.y);if(W){H(W);return}}if(!g&&z){v??=Pr(t.rooms);let W=v.spaces.find(V=>V.r===n().room)||v.spaces[0];z.x+=W.x,z.y+=W.y}if(!(!H()||K)){if(M=[],!z||!v.valid(z.x,z.y)){k("Tap a clear spot on the floor"),ae();return}M=v.path(g,z)||[],M.length?r("walk-message").hidden=!0:k("No clear path. Choose a room on the plan."),T()}},y),l.addEventListener("wheel",G=>{!i()||G.ctrlKey||!H()||(G.preventDefault(),g.fov=f(g.fov+f(G.deltaY*.055,-9,9),35,96),T())},{...y,passive:!1}),d.onpointerdown=G=>{!g||D||(d.setPointerCapture(G.pointerId),M=[],D={id:G.pointerId,dx:0,dy:0},d.onpointermove(G))},d.onpointermove=G=>{if(D?.id!==G.pointerId)return;let P=d.getBoundingClientRect(),K=G.clientX-P.left-P.width/2,z=G.clientY-P.top-P.height/2,W=P.width*.34,V=Math.max(W,Math.hypot(K,z));D.dx=K/V,D.dy=z/V,r("knob").style.transform="translate("+D.dx*W+"px,"+D.dy*W+"px)",T()},d.onlostpointercapture=d.onpointercancel=F,{active:()=>!!g,leave:I,jump:oe,key:Y,halt:L,paint:ae,reset(){I(),v=null},dispose(){I(),m.abort()}}}function Md(r,e){let t=Pr(e),i=document.createElement("div"),n=.14,s,a,o,l,c,h,u,d=new Map;r.style.overflow="hidden",i.style.cssText="position:absolute;left:50%;top:50%;transform-style:preserve-3d;pointer-events:none",r.append(i);function p(v){let g=document.createElement("div");g.style.cssText="position:absolute;transform-style:preserve-3d";let x={...v.r,x:v.x,y:v.y},M=x.height||2700;function b(R,N,A,B,k,ie,he,ae=!1){let F=document.createElement("i");return F.style.cssText="position:absolute;transform-origin:0 0;width:"+B*n+"px;height:"+k*n+"px;transform:translate3d("+R*n+"px,"+-A*n+"px,"+N*n+"px) rotateY("+-ie+"rad)"+(ae?" rotateX(90deg)":""),F.style.background=he,g.append(F),F}let S="polygon("+v.edges.map(R=>R.x/x.width*100+"% "+R.y/x.depth*100+"%").join()+")";b(v.x,v.y,0,x.width,x.depth,0,Vc(x.surfaces?.floor,"repeating-linear-gradient(#e4c8ac,#dcba95 20px,#af9079 21px)"),!0).style.clipPath=S;let w;(!xt(x)||x.surfaces?.balcony==="upvc")&&(w=b(v.x,v.y,M,x.width,x.depth,0,"#faf7ee",!0),w.style.clipPath=S);let D=Vc(x.surfaces?.wall,"linear-gradient(#d1bca1,#fff9ef 12%,#f4eadd 76%,#dfcec0 96%,#b39e85 96%)");for(let R of v.edges){let N=Math.atan2(R.uy,R.ux),A=(B,k,ie,he,ae)=>b(R.X+B*R.ux,R.Y+B*R.uy,he,k-B,he-ie,N,ae);for(let{lo:B,hi:k,kind:ie,link:he}of R.parts){if(ie==="wall"||ie==="closed"){A(B,k,0,M,D);continue}if(ie==="rail"||ie==="upvc"){A(B,k,0,132,"#af9b89"),A(B,k,132,1080,"#77a5b332"),A(B,k,1080,1125,"#45514f");for(let I=B;I<k;I+=1080)A(I,I+32,0,1125,"#45514f");if(ie==="rail")continue}let ae=ie==="upvc"?M:Math.min(M,2220),F=ie==="window"?850:0;ae<M&&A(B,k,ae,M,D),F&&A(B,k,0,F,D);let L=he?.outside?"#414847":"#77553e";for(let I of[B,k])A(I-24,I+24,F,ae,L);if(A(B,k,ae-45,ae,L),ie!=="passage")A(B,k,F,ae,"linear-gradient(100deg,#ffffff36,#6397ad44)");else if(he.a===v&&he.gap){let I=he.gap;for(let oe of[B,k])b(R.X+oe*R.ux,R.Y+oe*R.uy,ae,I,ae,Math.atan2(R.ny,R.nx),L);let H=R.sign>0?k:B;b(R.X+H*R.ux,R.Y+H*R.uy,0,k-B,I,N+(R.sign>0?Math.PI:0),"#bba286",!0),b(R.X+H*R.ux,R.Y+H*R.uy,ae,k-B,I,N+(R.sign>0?Math.PI:0),L,!0)}}}function O(R,N,A,B,k,ie,he){b(R,N,k+ie,A,B,0,"linear-gradient(122deg,#fff2,#0001),"+he,!0),k||(b(R,N,2,A,B,0,"#4427112e",!0).style.boxShadow="0 5px 18px #351d1359");for(let[ae,F,L,I]of[[R,N,A,0],[R,N+B,A,0],[R,N,B,Math.PI/2],[R+A,N,B,Math.PI/2]])b(ae,F,k+ie,L,ie,I,"linear-gradient(120deg,#fff2,#0003),repeating-linear-gradient(92deg,#0000 0 6px,#fff1 7px,#0000 9px),"+he)}for(let R of x.items){let N=x.x+R.x,A=x.y+R.y,B=R.w,k=R.d,ie=R.h,he=Number.isInteger(R.mountHeight)?R.mountHeight:R.type==="wall"?1450:0,ae=zc(R.parts?.front?.color||R.materialRef?.color||R.color,{sofa:"#879a88",fridge:"#b4bfc5",television:"#263545",lamp:"#edc07a",queen:"#ddd5cb",single:"#ddd5cb"}[R.type]||"#bf9872");if((R.type==="sofa"||R.type==="armchair")&&(b(N,A,1,B,k,0,"#443a3155",!0).style.boxShadow="0 9px 26px #36231266"),R.type==="wfh"){let F=ie;O(N,A,B,k,F*.94,F*.06,ae),O(N,A,B*.05,k,0,F,ae),O(N+B*.68,A,B*.32,k,0,F,ae)}else if(["diningSet","dining","desk","coffee"].includes(R.type)){let F=R.type==="diningSet",L=F&&R.facing%2,I=(oe,T,_,Y,G,P)=>L?O(N+T*B,A+oe*k,Y*B,_*k,G,P,ae):O(N+oe*B,A+T*k,_*B,Y*k,G,P,ae),H=F?.26:0;I(0,H,1,1-2*H,ie*.76,ie*.09);for(let oe of[.05,.89])for(let T of[H+.03,.91-H])I(oe,T,.06,.06,0,ie*.76);if(F)for(let oe of[.04,.37,.7])for(let T of[0,.76]){I(oe,T,.25,.24,.49*ie,ie*.1),I(oe,T?.96:0,.25,.04,ie*.49,ie*.59);for(let _ of[oe+.02,oe+.2])I(_,T+.04,.03,.16,0,ie*.49)}}else{let F=(L,I,H,oe,T,_,Y=ae)=>{let[G,P,K,z]=[[L,I,H,oe],[I,1-L-H,oe,H],[1-L-H,1-I-oe,H,oe],[1-I-oe,L,oe,H]][R.facing||0];O(N+G*B,A+P*k,K*B,z*k,he+T*ie,_*ie,Y)};if(["oven","ovenTower","microTall"].includes(R.type))F(0,0,1,.94,0,1),R.type!=="microTall"&&F(.04,.94,.92,.06,R.type==="oven"?.13:.27,R.type==="oven"?.74:.27,"#262b33"),R.type!=="oven"&&F(.04,.94,.92,.06,.56,.19,"#252933");else if(R.type==="sofa"||R.type==="armchair"){F(.04,.04,.92,.92,0,.1,"#493a30"),F(0,0,1,1,.1,.33);for(let I of[0,.88])F(I,.18,.12,.82,.43,.32);let L=R.type==="sofa"?3:1;for(let I=0;I<L;I++)F(.004+I/L,0,.98/L,.2,.43,.57);for(let I=0;I<L;I++)F(.125+I*.75/L,.2,.74/L,.78,.43,.11);L===3&&(F(.14,.21,.15,.13,.54,.32,"#e6d4b9"),F(.7,.21,.15,.13,.54,.32,"#c59766"))}else if(R.type==="queen"||R.type==="single"){F(0,0,1,1,0,.41,"#836149"),F(0,0,1,.06,.41,.59),F(.02,.06,.96,.94,.41,.17,"#f4ebe0");for(let L of[.07,.52])F(L,.09,.41,.22,.58,.17,"#fff9ed");F(.02,.64,.96,.32,.58,.05)}else if(R.type==="wc")F(.14,.09,.72,.69,0,.42,"#e9e7df"),F(.03,.03,.94,.22,.42,.58,"#faf8f4"),F(.05,.26,.9,.71,.42,.1,"#fcf9f1");else if(R.type==="shower"){F(0,0,1,1,0,.025,"#d9d4c9"),F(.47,.04,.025,.025,.46,.52,"#353740"),F(.47,.04,.025,.26,.97,.012,"#353740"),F(.34,.21,.28,.28,.94,.03,"#353740"),F(.01,.94,.98,.01,.02,.98,"#8bbac129"),F(.95,0,.01,.94,.02,.98,"#8bbac129");for(let L of[.01,.95])F(L,.94,.025,.025,.02,.98,"#353740")}else if(R.type==="hob"){F(0,0,1,1,0,.75,"#272626");for(let L of[.12,.62])for(let I of[.1,.6])F(L,I,.24,.25,.75,.24,"#55514c")}else if(R.type==="rangeHood")F(.32,0,.36,.48,0,1,"#a7a39b"),F(0,0,1,1,0,.18,"#363631");else if(R.type==="pendantLight")F(.48,.48,.04,.04,.27,.73,"#4d463b"),F(.07,.07,.86,.86,.03,.28,"#353326"),F(.12,.12,.76,.76,0,.03,"#ffe4aa");else if(R.type==="drawers"||R.type==="sink"){for(let L of[0,.32,.64])F(0,0,1,1,L,.31),F(.32,.99,.36,.025,L+.22,.016,"#b09770");F(0,0,1,1,.95,.05,"#eaddcd"),R.type==="sink"&&(F(.14,.21,.72,.6,1,.01,"#8c9794"),F(.48,.09,.035,.04,1,.32,"#98958d"),F(.48,.1,.035,.29,1.32,.02,"#98958d"))}else if(["wardrobe","custom","shoes","crockery","mandir"].includes(R.type)){F(0,0,1,.94,0,1);let L=R.doors??2;for(let I=0;I<L;I++)F(I/L,.94,1/L,.04,0,1),F((I+.85)/L,.98,.025,.02,.42,.13,"#4a4238")}else if(R.type==="lamp")F(0,0,1,1,0,.04,"#444"),F(.46,.46,.08,.08,.04,.72,"#444"),F(0,0,1,1,.76,.24);else if(R.type==="wallTv")F(0,0,1,1,0,1,"#20252c"),F(.04,.7,.92,.3,.05,.9,"#344a5b");else if(R.type==="mirror")F(0,0,1,1,0,1,"#bed8de");else if(["vanityMirror","mirrorDresser"].includes(R.type))F(0,0,1,1,0,.43),F(0,0,1,1,.43,.05,"#e9e4dc"),F(.07,0,.86,.08,.57,.43,"#c5dce3"),R.type==="vanityMirror"&&F(.21,.21,.58,.58,.48,.06,"#fcfaf5");else if(R.type==="television")F(.2,.1,.6,.8,0,.06),F(.46,.4,.08,.2,.06,.12),F(0,.45,1,.14,.18,.82),F(.026,.6,.948,.01,.22,.74,"#152833");else if(R.type==="fridge"){F(0,0,1,.96,0,.67),F(0,0,1,.96,.68,.32);for(let L of[.42,.72])F(.09,.96,.035,.04,L,.2,"#435150")}else O(N,A,B,k,he,ie,ae)}}i.append(g),d.set(v,{group:g,ceiling:w})}for(let v of t.spaces)p(v);function m(v,g=!1){if(s===v&&a===g)return;s=v,a=g,r.dataset.balcony=xt(v.r)?v.r.surfaces?.balcony||"open":"",r.style.background=a?"#e5dfd1":'center / auto 100% repeat-x url("/studio-garden.jpg"),linear-gradient(#acd3f0,#efdeca)';let x=new Set([v]);for(let M=0;M<2;M++)for(let b of[...x])for(let S of b.doors)x.add(S.a),x.add(S.b);for(let[M,b]of d)b.group.hidden=!g&&!x.has(M),b.ceiling&&(b.ceiling.hidden=g)}function y(v){v&&(h=v,u=r.clientHeight*.5/Math.tan(v.fov*Math.PI/360),r.style.perspective=u+"px",a||(r.style.backgroundPosition=50-v.yaw*25+"% 50%,center"),i.style.transform="translateZ("+u+"px) rotateX("+v.pitch+"rad) rotateY("+v.yaw+"rad) translate3d("+-v.x*n+"px,"+v.eye*n+"px,"+-v.y*n+"px)")}let f=new ResizeObserver(()=>y(h));return f.observe(r),{lite:!0,build(){},dispose(){f.disconnect(),i.remove()},stage(v){o=v;let g=t.spaces.find(x=>x.r===o.room);m(g,o.lens==="plan"),l=Fc(g.r,Gi(g.r,e),o.lens),c=t.entry(g)||{x:g.x+g.r.width/2,y:g.y+g.r.depth/2,yaw:0,pitch:-.12}},film(v,g){let x=r.clientWidth/r.clientHeight;if(a){let{l:M,r:b,t:S,b:w}=t.bounds,D=Math.max((b-M)/x,w-S);y({x:(M+b)/2,y:(w+S)/2+D*.29*g,eye:D*(1.29-.25*g)+2400,pitch:-1.57+.26*g,yaw:0,fov:48})}else if(l){let[M,b,S,w,D,O,R]=l(g);y({x:s.x+M,y:s.y+S,eye:b,yaw:Math.atan2(w-M,S-O),pitch:Math.atan2(D-b,Math.hypot(w-M,O-S)),fov:x<1?R+22:R})}else y({...c,yaw:c.yaw+.46*(g-.5),eye:1450,fov:x<1?85:68})},explore(v,g,x,M){m(t.spaces[M.i]),y(x)},currentPose(){return a?null:{...h,x:h.x-s.x,y:h.y-s.y}},cameraPoint(v,g){let x=r.getBoundingClientRect(),M=(v-x.left-x.width/2)/u,b=(g-x.top-x.height/2)/u,{pitch:S,yaw:w,eye:D}=h,O=b*Math.cos(S)-Math.sin(S);if(O<=.005)return null;let R=D/O,N=Math.cos(S)+b*Math.sin(S);return{x:h.x+R*(M*Math.cos(w)+N*Math.sin(w)),y:h.y+R*(M*Math.sin(w)-N*Math.cos(w))}}}}function Sd(r,e){let t=new mr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.3:1.45)),t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=wo;let i=t.domElement;r.append(i);let n=new _t(40,1,12,8e4),s=new gr,a=null,o=new Ls,l=[],c=new Map,h=new Map,u=new Map,d=!0,p,m,y,f,v=null,g,x,M,b,S,w=.48,D=.61,O=1,R=!1,N=!1,A=!0,B=!0,k=!1,ie=null,he=[],ae=new WeakMap,F=null,L=null,I=null,H=0,oe=0,T=null,_={value:0},Y={value:new U};function G($,ye){T=$?{width:$,height:ye}:null,Qt()}function P($,ye,ve,Ae,X,j,J){if(he.length>=2){te($,ye,ve,Ae,X,j,9,"#b8cccc");return}let ge=new Jt(256,Math.min(512,Math.round(256*j/X)));ge.texture.repeat.x=-1,ge.texture.offset.x=1;let ze=new Yt({map:ge.texture,color:"#edecea"}),we=new at(J?new Sr(X/2,48):new Ft(X,j),ze);we.position.set(ye,ve,Ae),we.userData=$.userData,$.add(we),he.push({pane:we,w:X,h:j,target:ge,camera:new _t})}function K($){for(let ye=$;ye;ye=ye.parent)if(!ye.visible)return!1;return!0}function z(){if(!(k||!x)){if(he.length){let $=new zi;n.updateMatrixWorld(),$.setFromProjectionMatrix(new Qe().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));for(let{pane:ye,w:ve,h:Ae,target:X,camera:j}of he){let J=ye.worldToLocal(n.position.clone());if(!(a&&!K(ye)||J.z<12||!$.intersectsObject(ye))){j.position.copy(ye.localToWorld(new U(J.x,J.y,-J.z))),ye.getWorldQuaternion(j.quaternion),j.rotateY(Math.PI),j.projectionMatrix.makePerspective(J.x-ve/2,J.x+ve/2,Ae/2-J.y,-Ae/2-J.y,J.z,8e4),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),ye.visible=!1,t.setRenderTarget(X);try{t.render(s,j)}finally{t.setRenderTarget(null),ye.visible=!0}}}}N&&t.capabilities.isWebGL2?(L||(L=yd(t)),L.draw(s,n,!!F,H,oe)):t.render(s,n)}}function W($,ye,ve){typeof $=="string"&&($={color:$});let Ae=JSON.stringify([$,$.texture||$.photo||$.pattern==="tile"?ye:0,$.texture||$.photo||$.pattern==="tile"?ve:0]);if(h.has(Ae))return h.get(Ae);let X=null,j=$.photo||Uo[$.texture]||$.finish==="wood"&&Uo.dark;if(j){if(!c.has(j)){if(c.size>=64){let pe=c.keys().next().value;c.get(pe).dispose(),c.delete(pe)}let ze,we=new Promise(pe=>{ze=pe}),Ge=new Ps().load(j,()=>{if(ze(),!k){for(let pe of h.values()){let be=pe.userData.pendingMap;be?.source===Ge.source&&(pe.map=be,pe.map.needsUpdate=!0,pe.needsUpdate=!0,delete pe.userData.pendingMap)}z()}},void 0,()=>ze());ae.set(Ge,we),Ge.colorSpace=gt,Ge.wrapS=Ge.wrapT=hr,c.set(j,Ge)}X=c.get(j).clone();let ge=$.grain==="horizontal";X.repeat.set(Math.max(.12,ye/1250),Math.max(.12,ve/2450)),X.center.set(.5,.5),X.rotation=ge?Math.PI/2:0,X.needsUpdate=!0}let J=new _r({color:$.photo?"#ffffff":$.color||"#d3c4ab",map:X?.image?X:null,roughness:$.finish==="gloss"?.21:.79,metalness:$.color===Z?.48:.02});if(X&&!X.image&&(J.userData.pendingMap=X),$.finish==="glass"&&(J.transparent=!0,J.opacity=$.alpha??.52,J.depthWrite=!1),$.finish==="fabric"&&!X&&(J.map=He("linen",Ze),J.map.repeat.set(3,3),J.roughness=.97),$.pattern&&!X){let ge=$.pattern,ze=He(ge,()=>ge.startsWith("print")?md(ge.startsWith("print1"),ge.slice(6)):fd(ge));J.map=ze,ge==="tile"&&(J.map=ze.clone(),J.map.repeat.set(ye/610,ve/610),J.map.needsUpdate=!0),J.roughness=ge==="tile"?.37:.95}return $.glow&&J.emissive.set($.color).multiplyScalar(.87),$.color===Z&&(J.roughness=.29,J.emissive.set("#301905")),$.finish==="fabric"&&(J.bumpMap=J.map,J.bumpScale=1.1),$.finish==="wood"&&J.map&&(J.bumpMap=J.map,J.bumpScale=.63,J.roughness=.49),h.set(Ae,J),J}function V($,ye,ve,Ae){let X=[$,ye,ve,Ae].join(":");if(u.has(X))return u.get(X);let j=Ae?7:1,J=new Vi($,ye,ve,j,j,j);if(Ae){let ge=J.attributes.position,ze=Math.min(Ae,$*.45,ye*.45,ve*.45),we=new U($/2-ze,ye/2-ze,ve/2-ze);for(let Ge=0;Ge<ge.count;Ge++){let pe=new U().fromBufferAttribute(ge,Ge),be=pe.clone().clamp(we.clone().negate(),we);for(let C of["x","y","z"]){let ee=we[C]+ze,q=pe[C]/ee;pe[C]=Math.sign(q)*(we[C]+Math.max(0,(Math.abs(q)*7-1)/6)*ze)}be.copy(pe).clamp(we.clone().negate(),we),pe.sub(be).normalize(),J.attributes.normal.setXYZ(Ge,pe.x,pe.y,pe.z),pe.multiplyScalar(ze).add(be),ge.setXYZ(Ge,pe.x,pe.y,pe.z)}J.attributes.normal.needsUpdate=!0}return u.set(X,J),J}function te($,ye,ve,Ae,X,j,J,ge,ze=0){if(Math.min(X,j,J)<=0)return;let we=new at(V(X,j,J,ze),W(ge,X,j));return we.position.set(ye,ve,Ae),we.receiveShadow=!0,we.castShadow=!0,we.userData=$.userData,$.add(we),we}let Z="#ad8550",E="#272727",fe="#faf5eb",re="#e2dacb",se="#949b9b";function ce($,ye,ve,Ae=1){let X=new Mt;$.add(X),X.position.set(ye,0,ve),X.scale.setScalar(Ae);function j(ge,ze){let we=new at(ge,W(ze,320,490));return we.castShadow=we.receiveShadow=!0,X.add(we),we}let J=[[0,0],[113,0],[118,12],[161,245],[157,270],[146,271],[137,241],[0,240]];j(new ln(J.map(ge=>new Se(...ge)),34),"#b99875"),j(new Fi(145,145,8,30),"#433b31").position.y=244;for(let ge=0;ge<22;ge++){let ze=ge*2.4,we=new U(Math.sin(ze),0,Math.cos(ze)),Ge=new U(we.z,0,-we.x),pe=ge/22,be=310+pe*810+55*Math.sin(ge*5.4),C=184-pe*75+28*Math.sin(ge*5),ee=we.clone().multiplyScalar(22+ge%4*10);ee.y=235;let q=we.clone().multiplyScalar(C);q.y=be;let ne=new Fn(ee,new U(ee.x,be*.83,ee.z),q);j(new Gn(ne,7,3.5,4,!1),"#4c592a");let Q=new Ft(1,1,4,14),xe=Q.attributes.position;for(let Ie=0;Ie<xe.count;Ie++){let Ee=xe.getX(Ie)*2,Ue=xe.getY(Ie)+.5,Be=Math.pow(Math.sin(Ue*Math.PI),.68)*(65+32*pe),Ve=q.clone().addScaledVector(we,Ue*(166+92*(1-pe))+Ee*Ee*14);Ve.addScaledVector(Ge,Ee*Be+Ue*Ue*34),Ve.y+=Ue*(50+325*pe)+Math.sin(Ue*Math.PI)*83+Math.abs(Ee)*Be*.25+Ee*16*Math.cos(ge),xe.setXYZ(Ie,Ve.x,Ve.y,Ve.z)}Q.computeVertexNormals(),j(Q,["#576a39","#718341","#405228","#809549","#4c6830"][ge%5]).material.side=Ir}return X}function Re($,ye,ve,Ae,X,j,J,ge){let ze=Math.ceil(X/43);te($,ye,ve,Ae,X,j,10,"#493225");for(let we=0;we<ze;we++)te($,ye+X*((we+.5)/ze-.5),ve,Ae+J*9,X/ze-7,j,12,ge)}function De($,ye,ve,Ae,X,j,J,ge="#ffbd6b"){if(!A)return;let ze=He("accent",()=>{let Ge=document.createElement("canvas");Ge.width=256,Ge.height=256;let pe=Ge.getContext("2d");for(let be=0;be<256;be++){let C=1-be/256,ee=46+107*C,q=pe.createLinearGradient(128-ee,0,128+ee,0);for(let[ne,Q]of[[0,0],[.16,.17],[.5,.75],[.84,.17],[1,0]])q.addColorStop(ne,"rgba(255,255,255,"+Q*(1-C)**1.74+")");pe.fillStyle=q,pe.fillRect(0,be,256,1)}return Ge}),we=new at(new Ft(X,j),new Yt({map:ze,color:ge,transparent:!0,opacity:.64,depthWrite:!1,blending:gc,side:Ir}));we.userData.contact=!0,we.position.set(ye,ve,Ae*J),$.add(we)}function ke($,ye=s){let ve=new Mt;ve.userData={id:$.id},ye.add(ve);let Ae=$.facing||0,X=Ae%2?$.d:$.w,j=Ae%2?$.w:$.d,J=$.h,ge=$.type,ze=$.mountHeight??(ge==="wallTv"?1200:ge==="mirror"?1100:ge==="ledStrip"?1350:ge==="wall"||ge==="glassWall"?1450:/panelLight|pendantLight|surfaceLight|coveLight/.test(ge)?S-J:0);ve.position.set($.x+$.w/2,ze,$.y+$.d/2),ve.rotation.y=Ae*Math.PI/2;let we=$.materialRef||{color:$.color||"#b59874",finish:$.finish||(["sofa","armchair","chair","queen","single"].includes(ge)?"fabric":"matte")},Ge=$.parts||{},pe=(...de)=>te(ve,...de);function be(de,Me=45,le=j){for(let Oe of[-1,1])for(let Te of[-1,1])pe(Oe*X*.39,de/2,Te*le*.37,Me,de,Me,E,8)}function C(de,Me,le){if(a||s.children.filter(Te=>Te.isPointLight).length>=4)return;let Oe=new dn(Me,le,3800,2);Oe.position.copy(ve.position),Oe.position.y+=de,s.add(Oe)}let ee=de=>({color:de,finish:"fabric"}),q={color:"#ad835c",finish:"wood"};function ne(de,Me,le,Oe,Te){let Ce=new at(de,W(Te,X,J));return Ce.position.set(Me,le,Oe),Ce.castShadow=Ce.receiveShadow=!0,Ce.userData=ve.userData,ve.add(Ce),Ce}function Q(de,Me,le,Oe,Te,Ce,Fe){return ne(new Fi(Oe,Te,Ce,32),de,Me,le,Fe)}function xe(de,Me,le,Oe,Te){return ne(new ln(Oe.map(Ce=>new Se(...Ce)),36),de,Me,le,Te)}function Ie(de,Me,le){return ne(new Gn(new vr(de.map(Oe=>new U(...Oe))),20,Me,8,!1),0,0,0,le)}function Ee(de,Me,le,Oe){xe(de,Me,le,[[0,0],[58,0],[72,23],[81,98],[75,127],[42,177],[34,190],[34,225],[27,225],[27,184]],"#a76246").scale.setScalar(Oe);for(let Ce=0;Ce<6;Ce++){let Fe=Ce*2.4,$e=Math.sin(Fe),it=Math.cos(Fe),_e=Ce%3*34+170,me=new U($e*(75+Ce*5),_e,it*(75+Ce*5)).multiplyScalar(Oe);Q(de+me.x/2,Me+Oe*171+me.y/2,le+me.z/2,2.4,3,me.length(),"#585538").quaternion.setFromUnitVectors(new U(0,1,0),me.clone().normalize());for(let qe=0;qe<2;qe++){let je=ne(new un(1,10,7),de+me.x*(1-qe*.38),Me+Oe*171+me.y*(1-qe*.42),le+me.z*(1-qe*.38),Ce%2?"#596844":"#8b945c");je.scale.set(30*Oe,76*Oe,8*Oe),je.rotation.order="YXZ",je.rotation.set(qe?-.94:.71,Fe,.23)}}}function Ue(de){if(!d||f||ze)return;let Me=Math.min(650,X*.38),le=Me*1.24,Oe=Math.min(S-le-240,Math.max(J+200,1290)),Te=Oe>J+90&&Io($,m,x.items,Oe,Oe+le,Me*2.17);if(Te){let me=l[m.indexOf(Te.edge)].group,Pe=Te.edge,qe=(ve.position.x-Pe.x)*Pe.ux+(ve.position.z-Pe.y)*Pe.uy,je=Math.min(X+(de?70:130),2*Math.min(qe,Pe.len-qe));if(!x.surfaces?.wall&&je>Me*2.15){let nt=Me*1.086,ht=je/2-nt,ft=S-130,$t={color:de?"#916140":"#b38963",finish:"wood",texture:"dark"};if(de)Re(me,qe,ft*.5,4*Pe.sign,je,ft,Pe.sign,$t);else{te(me,qe,ft*.5,3*Pe.sign,nt*2,ft,12,"#ab987b");for(let ot of[-1,1])Re(me,qe+ot*(nt+ht/2),ft*.5,3*Pe.sign,ht*2,ft,Pe.sign,$t)}for(let ot of[-1,1]){let wt=qe+ot*je*.375;te(me,wt,S-146,150*Pe.sign,69,32,72,Z),De(me,wt,ft-758,22,1180,1510,Pe.sign)}}for(let nt of[-1,1]){let ht=qe+Me*.55*nt;te(me,ht,Oe+le/2,42*Pe.sign,Me,le,36,"#61462e"),te(me,ht,Oe+le/2,61*Pe.sign,Me-32,le-32,4,{pattern:(nt===1?"print1":"print2")+(de?(we.color||"").slice(-2):""),color:"#ffffff"})}}let Ce=de?j*.76:Math.min(1640,j*1.77),Fe=de?X+670:X*.95,$e=de?j*.25:j*.87,it=Ae%2,_e=new U(0,0,$e).applyQuaternion(ve.quaternion).add(ve.position);if(ks(m,_e.x,_e.z,it?Ce:Fe,it?Fe:Ce)){let me=pe(0,4,$e,Fe,6,Ce,{pattern:"rug",color:"#fffbf5"});me.castShadow=!1,me.userData={}}}function Be(de,Me,le,Oe,Te,Ce,Fe,$e,it){let _e=new un(1,26,20),me=_e.attributes.position,Pe=je=>Math.sign(je)*Math.pow(Math.abs(je),.56);for(let je=0;je<me.count;je++){let nt=Pe(me.getX(je)),ht=Pe(me.getY(je)),ft=Pe(me.getZ(je)),$t=1-.12*Math.cos(nt*4)*Math.abs(ht)**5-.08*Math.cos(ht*4)*Math.abs(nt)**5;me.setXYZ(je,nt*Oe*.5*(.95+.05*ht*ht),ht*Te*.5,ft*Ce*.5*$t)}_e.computeVertexNormals();let qe=ne(_e,de,Me,le,Fe);return qe.rotation.set(it,0,$e),qe}function Ve(de,Me,le,Oe,Te,Ce){let Fe=new Ft(X,le,64,22),$e=Fe.attributes.position;for(let _e=0;_e<$e.count;_e++){let me=$e.getX(_e)/X,Pe=$e.getY(_e)/le,qe=Math.max(0,(Math.abs(me)-.435)/.065),je=Math.max(0,(-Pe-.39)/.11),nt=me*X-Math.sign(me)*qe**2*X*.047,ht=Me-Pe*le-je**2*le*.074+Math.sin(10*me)*8,ft=Math.sin(me*59+Pe*4)*7+Math.sin(me*21+Pe*5)*6+4*Math.cos(me*125-Pe*6),$t=Ce*Math.exp(-((Pe-.37)**2)*230);$e.setXYZ(_e,nt,de+$t+ft-Oe*Math.max(qe**2,je**2),ht)}Fe.computeVertexNormals();let it=ne(Fe,0,0,0,Te);it.material.side=Ir}if(["sofa","armchair","chair"].includes(ge)){let de=ge==="chair",Me=J*.46,le=ge==="sofa"?3:1,Oe=de?0:Math.min(165,X*.132);if(be(de?Me*.91:125),!de){pe(0,114,0,X-68,59,j*.92,q,15),pe(0,Me*.57,0,X-37,Me*.5,j*.96,we,48);for(let Te of[-1,1])pe(Te*(X-Oe)/2,J*.44,0,Oe,J*.6,j,we,65);pe(0,J*.59,-j*.435,X-32,J*.68,j*.12,we,45)}for(let Te=0;Te<le;Te++){let Ce=(X-2*Oe)/le,Fe=(Te-(le-1)/2)*Ce;pe(Fe,Me,j*.051,Ce-7,J*.185,j*.895,we,61),pe(Fe,J*.737,-j*(de?.396:.305),Ce-6,J*.53,j*.218,we,82).rotation.x=-.14}if(!de&&d){let Te=Math.min(435,J*.49,X*.38);for(let Ce of le===3?[-1,1]:[1]){let Fe=Ce*(X/2-Oe-Te*.52);Be(Fe,J*.76,-j*.015,Te,Te,180,ee(Ce===1?"#c17a4f":"#f0dab9"),Ce*-.17,-.26),le===3&&Be(Fe*.66,J*.69,j*.132,Te*.92,Te*.72,148,{color:Ce===1?"#efe5cd":"#4a6058",pattern:"weave"},Ce*-.13,-.3)}}le===3&&ye===s&&Ue(!1)}else if(["queen","single"].includes(ge)){let de=Math.min(J*.74,Math.max(330,Math.min(J*.51,555)));pe(0,de*.17,0,X*.92,de*.3,j*.96,q,25),pe(0,de*.44,0,X*.98,de*.46,j*.98,we,46);let Me=X>1200?8:5;for(let Te=0;Te<Me;Te++)pe((Te-(Me-1)/2)*X/Me,J*.5,-j*.465,X/Me-4,J,j*.07,we,45);pe(0,de*.79,20,X*.968,de*.43,j*.91,"#fff9f0",68),pe(0,de+18,j*.14,X*.934,90,j*.67,ee("#f8efe2"),40),Ve(de+74,j*.145,j*.76,180,ee("#f6f0e7"),42);let le=X>1150?[-1,1]:[0],Oe=le.length===2?X*.47:X*.82;for(let Te of le)Be(Te*X*.233,de+147,-j*.307,Oe,339,190,ee("#fff7ed"),-.031*Te,-.51),d&&Be(Te*X*.212,de+162,-j*.208,Oe*.91,303,165,ee("#e1d2c1"),.032*Te,-.32);if(d){let Te=we.finish==="fabric"&&!we.photo?we.color:"#60766c";Ve(de+105,j*.342,j*.321,212,{pattern:"weave",color:Te},21),Be(0,de+181,-j*.121,Math.min(614,X*.53),240,158,{pattern:"weave",color:Te},.025,-.19)}Ue(!0)}else if(["coffee","dining","diningSet","desk","wfh"].includes(ge)){let de=ge==="diningSet",Me=de?j*.54:j;if(be(J-46,56,Me),pe(0,J-23,0,X,46,Me,we,22),de)for(let le of[-1,1])for(let Oe of[-1,0,1]){let Te=X*.32*Oe,Ce=j*le*.384,Fe=Math.min(440,X*.3),$e=Math.min(398,j*.22),it=Math.min(452,J*.58);pe(Te,it-36,Ce,Fe,78,$e,ee("#cdbc9f"),38),pe(Te,it+145,le*j*.47,Fe,394,65,ee("#cdbc9f"),30).rotation.x=.09*le;for(let _e of[-1,1])for(let me of[-1,1]){let Pe=Q(Te+_e*Fe*.385,(it-56)/2,Ce+me*$e*.37,24,14,it-56,q);Pe.rotation.x=-.078*me,Pe.rotation.z=.085*_e}if(d&&Fe>310&&Me>=665){let _e=le*Me*.295,me=Te+126,Pe=_e-le*166,qe={color:"#e2f1eb",finish:"glass",alpha:.33};Q(me,J+5,Pe,29,30,5,se),Q(me,J+35,Pe,3,4,57,se),xe(me,J+62,Pe,[[1,0],[24,11],[38,45],[33,96],[31,96],[36,45],[22,13]],qe),Q(me,J+92,Pe,33,18,27,"#713225"),Q(Te,J+3,_e,158,158,6,"#92755c"),Q(Te,J+14,_e,129,99,20,fe),Q(Te,J+32,_e,87,57,23,"#8a9b8c");for(let je of[-1,1])pe(Te+je*169,J+6,_e,10,6,157,Z)}}if(d&&(ge==="dining"||de)&&Ee(0,J,0,Math.min(1,X/620,Me/540)),d&&ge==="coffee"){let le=Math.min(X,j,640);pe(-X*.18,J+16,0,le*.48,32,le*.38,"#f2ddbf"),pe(-X*.18,J+50,0,le*.44,36,le*.31,"#435449").rotation.y=.14,Ee(X*.25,J,0,le/1160)}}else if(ge==="lamp"||ge==="pendantLight"){let de=ge==="pendantLight";if(de&&d){let le=Math.min(X,j)*.46;Q(0,J*.98,0,78,78,J*.04,Z);for(let Oe of[-1,0,1]){let Te=le*(Oe===0?1:.77),Ce=(.24+Oe*.185)*J;Q(0,Ce,0,Te,Te,32,{color:"#ffe0ab",glow:A});for(let Fe of[-1,1]){let $e=new Tr(Te,9,8,64);ne($e,0,Ce+Fe*18,0,Z).rotation.x=Math.PI/2}for(let Fe=0;Fe<3;Fe++){let $e=Fe*2.094+Oe*.8,it=new U(Math.sin($e)*Te,Ce,Math.cos($e)*Te),_e=new U(0,J,0).sub(it);Q(it.x*.5,(Ce+J)*.5,it.z*.5,2,2,_e.length(),Z).quaternion.setFromUnitVectors(new U(0,1,0),_e.normalize())}}A&&C(-45,16760180,58e4);return}Q(0,J*.42,0,13,13,J*.84,Z),de||pe(0,20,0,X*.67,40,X*.67,Z);let Me=new at(new Fi(X*.29,X*.49,J*.34,36),W(de?"#31332c":{color:"#f9e6bf",glow:A},X,J));Me.position.y=de?J*.19:J*.79,Me.userData=ve.userData,ve.add(Me),A&&(Q(0,de?10:J*.61,0,X*.32,X*.32,13,{color:"#ffdda4",glow:!0}),C(de?-45:J*.58,16760171,168e3))}else if(/Light$|ledStrip/.test(ge))pe(0,J/2,0,X,J,j,{color:A?"#ffebbf":"#dedcd1",glow:A}),A&&C(-50,16769200,69e4);else if(ge==="shower"){let de={finish:"glass",color:"#bfdbda",alpha:.19};pe(0,18,0,X,36,j,re,12);let Me=X*.484;pe(Me,J*.5,0,12,J,j,de).castShadow=!1,pe(0,J*.5,j*.48,X*.98,J,12,de).castShadow=!1;for(let le of[-1,1])pe(le*Me,J*.5,j*.48,18,J,18,E);pe(0,J,j*.48,X,20,24,E),pe(Me,J,0,24,20,j,E),pe(X*.11,J*.49,j*.49,20,270,26,Z),Q(0,J*.684,-j*.43,12,12,J*.566,E),pe(0,J*.965,-j*.31,22,23,j*.26,E),Q(0,J*.951,-j*.18,119,119,32,E),pe(0,J*.46,-j*.43,202,48,85,E,12),Q(0,39,-j*.2,43,43,6,se)}else if(ge==="wc")pe(0,J*.662,-j*.37,X*.98,J*.675,j*.26,fe,42),pe(0,J-.5,-j*.37,X*.26,6,j*.09,se,2),xe(0,0,j*.07,[[0,0],[X*.29,0],[X*.315,J*.24],[X*.47,J*.39],[X*.48,J*.51],[0,J*.51]],fe).scale.z=j*.8/X,Q(0,J*.52,j*.07,X*.46,X*.46,11,"#b0aba2").scale.z=j*.81/X,Q(0,J*.55,j*.07,X*.49,X*.49,32,fe).scale.z=j*.81/X;else if(ge==="rangeHood")pe(0,J*.54,-j*.232,X*.39,J*.9,j*.5,se,10),pe(0,J*.087,0,X,J*.17,j,E,12),A&&pe(0,-1,0,X*.64,8,j*.096,{color:"#ffe0b1",glow:!0});else if(ge==="hob"){pe(0,J*.36,0,X,J*.72,j,E,14);let de=Math.min(X*.103,j*.165);for(let Me of[-1,1])for(let le of[-1,1]){let Oe=Me*X*.247,Te=le*j*.219;Q(Oe,J*.78,Te,de,de,J*.16,se),Q(Oe,J*.9,Te,de*.84,de*.84,J*.15,E);for(let Ce of[0,Math.PI/2])pe(Oe,J,Te,8,9,de*2.36,"#58504e").rotation.y=Ce}}else if(["wallTv","television","mirror"].includes(ge)){let de=Math.min(j,62);if(pe(0,J/2,-j/2+de/2,X,J,de,E,11),ge==="mirror")P(ve,0,J/2,-j/2+de+1,X*.98,J*.96,!1);else{if(d&&!x.surfaces?.wall&&ge==="wallTv"&&j>65&&Io($,m,x.items.filter(le=>le.type!=="tv"),0,S,X*1.36)){let le=S-128;if(Re(ve,0,le/2-ze,-j/2+1,X*1.36,le,1,{color:"#b18259",finish:"wood",texture:"dark"}),pe(0,J/2,-j/2+24,X*1.15,J*1.24,22,"#8f7969"),A)for(let Oe of[-1,1])pe(Oe*X*.58,J/2,-j/2+25,6,J*1.24,12,{color:"#ffcb7e",glow:!0})}let Me=pe(0,J/2,-j/2+de+1,X*.98,J*.96,7,"#15202d");d&&ge==="wallTv"&&he.length<2&&(P(ve,0,J/2,-j/2+de+6,X*.974,J*.955,!1),he.at(-1).pane.material.color.set("#5c5d5e"))}}else if(["fridge","washer","microwave","oven","dishwasher","ovenTower","microTall"].includes(ge)){pe(0,J/2,0,X-6,J,j-8,se,12);let de=ge==="fridge";pe(0,J*.54,j*.5,X-20,de?14:J*.57,17,E),pe(0,J*.79,j*.52,X*.8,24,45,"#585957"),ge==="oven"&&pe(0,J*.5,j*.52,X*.79,J*.34,12,"#393c3b")}else{let $e=function(me,Pe,qe,je){for(let nt=0;nt<qe;nt++){let ht=(nt+.5)*X/qe-X/2;if(pe(ht,me+Pe/2,j/2-12,X/qe-7,Pe-7,23,je,3),ge==="glassWall")for(let ft of[-1,1])pe(ht+ft*(X/qe/2-16),me+Pe/2,j/2,22,Pe,22,Z);$.doors!==0&&pe(ht+(nt%2?-1:1)*(X/qe/2-40),me+Pe*.49,j/2+14,13,Math.min(Pe*.43,265),20,Z,6)}},de=ge==="vanityMirror"||ge==="mirrorDresser",Me=["sink","base","drawers","island","vanity","vanityMirror","mirrorDresser"].includes(ge),le=de?J*.46:J,Oe=Vo($)?le*.22:0,Te=ze?0:Math.min(le*.12,80),Ce=Me?35:0;if(pe(0,Te/2,0,X*.94,Te,j*.83,"#48413a"),ge==="glassWall"&&j>80){pe(0,le/2,-j*.47,X,le,18,Ge.side||we);for(let me of[-1,1])pe(me*(X/2-12),le/2,-12,23,le,j-26,Ge.side||we);for(let me of[12,le/3,le*2/3,le-12])pe(0,me,-14,X,22,j-30,Ge.side||we);if(d)for(let me of[24,le/3+11])for(let Pe of[-.32,0,.32])Q(X*Pe,me+36,0,82,58,72,fe),Q(X*Pe,me+92,0,72,48,44,re)}else pe(0,(le+Te-Ce)/2,-13,X-5,le-Te-Ce,j-26,Ge.side||we,5);let Fe=Math.max(1,$.doors??(ge==="pantry"?1:ge==="wardrobe"?4:2));if(ge==="wall"||ge==="glassWall"){let me=x.items.find(Pe=>["sink","base","drawers"].includes(Pe.type)&&Pe.x===$.x&&Pe.y===$.y&&(Pe.facing||0)===Ae);if(d&&me&&ze>me.h&&!x.surfaces?.wall){let Pe=ze-me.h;pe(0,-Pe/2,-j/2+10,X-1,Pe,19,{color:"#e0d2bb",pattern:"tile"}),A&&pe(0,-6,-j/2+27,X-3,13,9,{color:"#ffdb95",glow:!0})}}let it=Ge.front||$.materialRef||(ge==="glassWall"?{color:"#718581",finish:"glass"}:we);if(ge==="drawers")for(let me=0;me<3;me++){let Pe=(le-Te-Ce)/3;pe(0,Te+(me+.5)*Pe,j/2-12,X-7,Pe-8,22,it),pe(0,Te+(me+.74)*Pe,j/2+12,X*.35,12,21,Z)}else $e(Te,le-Te-Ce-Oe,Fe,it);if(Oe&&$e(le-Oe,Oe,Fe,Ge.loft||we),Me&&pe(0,le-17,6,X+3,34,j+35,Ge.top||re,5),ge==="nightstand"&&d&&ze+le+460<S){let me=Math.min(144,X*.39,j*.39);xe(0,le,0,[[0,0],[64,0],[81,47],[83,111],[36,176],[26,215]],"#ede1c9"),Q(0,le+210,0,14,14,115,Z),Q(0,le+314,0,me*.74,me,179,{color:"#e9c99a",glow:A}),Q(0,le+413,0,12,12,20,Z),A&&C(le+345,16759145,107e3)}let _e=ge==="vanityMirror"||ge==="vanity";if(ge==="sink"&&A&&C(le+435,16767892,172e3),d&&ge==="wall"&&A&&C(-140,16765841,80800),d&&ge==="sink"){let me=qe=>x.items.some(je=>["drawers","base"].includes(je.type)&&je.h===le&&je.y===$.y&&je.x<=qe&&je.x+je.w>=qe);if(Ae===0&&me($.x-405)&&me($.x+$.w+799)){pe(-X*.52-185,le+173,-j*.435,257,345,27,q,27).rotation.z=-.085,pe(-X*.52-185,le+405,-j*.435,59,151,23,q,25).rotation.z=-.085,pe(-X*.52-290,le+134,-j*.38,208,268,32,{color:"#bd946b",finish:"wood"},29).rotation.z=.15;for(let qe of[0,1,2]){let je=207-41*qe,nt=X*.5+122+132*qe;Q(nt,le+je/2,-142,55,55,je,"#ddd5c2"),Q(nt,le+je,-142,57,57,20,q),Q(nt,le+je+17,-142,12,12,17,Z)}ce(ve,X*.5+694,-89,.31).position.y=le}}if(ge==="sink"||_e){if(_e){let qe=Math.min(X*.36,j*.369);xe(0,le,j*.06,[[0,0],[qe*.64,0],[qe,118],[qe,130],[qe-13,130],[qe*.64,24],[0,24]],fe).scale.x=Math.min(X*.395/qe,1.45)}else pe(0,le+3,0,X*.72,9,j*.62,se,4),pe(0,le+8,0,X*.68,4,j*.56,"#687374",2);let me=-j*.363,Pe=le+315;Ie([[0,le,me],[0,Pe-60,me],[0,Pe,me+40],[0,Pe+5,me+120],[0,Pe-58,me+156]],14,_e?Z:se),d&&X>560&&(Q(-X*.409,le+66,-j*.21,32,32,135,"#955c36"),Q(-X*.409,le+153,-j*.21,13,13,43,E),pe(-X*.409+14,le+176,-j*.21,55,7,10,E))}if(de){let me=Math.min((J-le)*.77,X*.79),Pe=J-me/2-62,qe=(je,nt,ht)=>{Q(0,Pe,je,nt,nt,16,ht).rotation.x=Math.PI/2};if(ge==="mirrorDresser"&&d){pe(0,(le+J)/2,-j*.48,X,J-le,12,"#765237");let je=Math.max(8,Math.ceil(X/39));for(let nt=0;nt<je;nt++)pe(X*((nt+.5)/je-.5),(le+J)/2,-j*.466,X/je-6,J-le,13,Ge.side||we,4)}qe(-j*.431,me*.5,Z),P(ve,0,Pe,-j*.431+10,me*.957,me*.957,!0),A&&qe(-j*.431-6,me*.51,{color:"#ffe0ab",glow:!0}),ge==="mirrorDresser"&&d&&Ee(-X*.354,le,0,.61)}ze>1e3&&A&&pe(0,-5,j*.33,X*.96,11,20,{color:"#ffe0ab",glow:!0})}}let Xe=new Map,Ne=new Image;Ne.onload=()=>{if(!k){for(let $ of["day","night"]){let ye=Xe.get($);ye&&(ye.image=Do($==="day",Ne),ye.needsUpdate=!0)}z()}},Ne.src="/studio-garden.jpg";function He($,ye){if(!Xe.has($)){let ve=new xr(ye());ve.colorSpace=gt,ve.wrapS=ve.wrapT=On,ve.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy()),Xe.set($,ve)}return Xe.get($)}function Ze(){let $=document.createElement("canvas");$.width=$.height=256;let ye=$.getContext("2d"),ve=ye.createImageData(256,256),Ae=120;for(let X=0;X<ve.data.length;X+=4){Ae=Math.imul(Ae,1664525)+1013904223>>>0;let j=226+Ae/4294967296*21+5*Math.sin(X*.5)+3*Math.sin((X>>10)*2.1);ve.data.set([j,j,j,255],X)}return ye.putImageData(ve,0,0),$}function mt($){if($.mountHeight||/Light|^wall|ledStrip|mirror$/.test($.type))return;let ye=He("shadow",()=>{let Ae=document.createElement("canvas");Ae.width=Ae.height=128;let X=Ae.getContext("2d");return X.filter="blur(10px)",X.fillStyle="#fff",X.fillRect(19,19,90,90),Ae}),ve=new at(new Ft($.w*1.32,$.d*1.32),new Yt({map:ye,color:2496528,transparent:!0,opacity:.4,depthWrite:!1}));ve.rotation.x=-Math.PI/2,ve.position.set($.x+$.w/2,9,$.y+$.d/2),ve.userData.contact=!0,s.add(ve)}function We($,ye,ve,Ae){let X=ve-ye,j=(ye+ve)/2,J=Math.max(1,Math.ceil(X/1120)),ge="#373c39",ze=(Ge,pe,be,C,ee,q)=>te($,Ge,pe,Ae,be,C,ee,q);ze(j,75,X,150,110,"#c8b8a5"),ze(j,1090,X+12,48,67,ge);for(let Ge=0;Ge<=J;Ge++)ze(ye+X*Ge/J,620,40,975,43,ge);let we=ze(j,618,X,881,12,{finish:"glass",color:"#98becc",alpha:.22});we.castShadow=!1,ze(j,189,X,20,29,ge)}function tt($,ye,ve,Ae){let X=Math.min(416,(ve-ye)*.185);for(let j of[ye,ve]){let J=new Ft(X,S-114,40,4),ge=J.attributes.position;for(let Ge=0;Ge<ge.count;Ge++){let pe=ge.getX(Ge),be=pe/X+.5;ge.setXYZ(Ge,pe*(1-.1*ge.getY(Ge)/S),ge.getY(Ge),31*Math.sin(be*25)+6*Math.cos(be*51))}J.computeVertexNormals();let ze=W({color:"#dfc7a9",finish:"fabric",sheer:!0},X,S);ze.side=Ir;let we=new at(J,ze);we.position.set(j+(j===ye?1:-1)*X*.28,S/2-40,Ae*95),we.receiveShadow=!0,we.castShadow=!0,$.add(we)}}function Ke(){for(let{pane:$,target:ye}of he)$.material.dispose(),ye.dispose();if(he.length=0,p&&(p.material.dispose(),p=null),s.traverse($=>{$.isMesh&&$.geometry.dispose(),$.userData.contact&&$.material.dispose(),$.userData.title&&($.material.map.dispose(),$.material.dispose()),$.isLight&&$.dispose?.()}),g?.material.dispose(),s.clear(),l.length=0,u.clear(),h.forEach($=>{$.map&&![...Xe.values()].includes($.map)&&$.map.dispose(),$.dispose()}),h.clear(),s.background=null,F=null,I=null,a=null,k){L?.dispose(),Ne.onload=null;for(let $ of Xe.values())$.dispose();c.forEach($=>$.dispose()),c.clear()}}function Ei($,ye,ve=!1,Ae=null){if(!a&&ve&&N&&!F&&x===$&&d===ye.decor&&A===ye.lights&&B===ye.day)return;d=ye.decor!==!1,r.dataset.decor=String(d),Ae||Ke(),t.shadowMap.needsUpdate=!0,x=$,M=x.width,b=x.depth,S=x.height||2700,A=ye.lights,B=ye.day,R=ye.full;let X=x.outline||[{x:0,y:0},{x:M,y:0},{x:M,y:b},{x:0,y:b}],j=new Hi(X.map(be=>new Se(be.x,-be.y))),J=new Hn(j),ge=J.attributes.uv;for(let be=0;be<ge.count;be++)ge.setXY(be,ge.getX(be)/M,ge.getY(be)/b);g=new at(J,new _r({side:Rt,color:"#fcfaf6",roughness:.94})),g.rotation.x=-Math.PI/2,g.position.y=S,g.visible=N,s.add(g),f=xt(x),m=Ae?.edges||Gi(x,ye.rooms),y=Bo(m),Ae&&(g.visible=!f||x.surfaces?.balcony==="upvc",g.userData.contact=!0);let ze=x.kind==="bath",we={color:"#fffaf2",pattern:"tile"},Ge=new at(J,W(x.surfaces?.floor||(ze?we:null)||(f?{texture:"dark",color:"#bb9372"}:null)||{texture:"warm",color:"#d6bc99",grain:"horizontal"},M,b));if(Ge.rotation.x=-Math.PI/2,Ge.receiveShadow=!0,s.add(Ge),!x.surfaces?.floor&&!ze){let be=He("boards",()=>{let ee=document.createElement("canvas");ee.width=ee.height=512;let q=ee.getContext("2d");q.fillStyle="#381e0b73";for(let ne=0;ne<8;ne++)q.fillRect(0,ne*64,512,1),q.fillRect(ne*211%512,ne*64,1,64);return ee});be.repeat.set(M/1550,b/1400),be.needsUpdate=!0;let C=new at(J,new Yt({map:be,transparent:!0,depthWrite:!1,opacity:.64}));C.rotation.x=-Math.PI/2,C.position.y=1,C.userData.contact=!0,s.add(C)}if(!Ae||!p){let be=He(B?"day":"night",()=>Do(B,Ne));be.wrapS=On,p=new at(new un(34500,64,40),new Yt({map:be,side:Rt,fog:!1,toneMapped:!1})),p.material.onBeforeCompile=C=>{C.uniforms.sunset=_,C.uniforms.sunVector=Y,C.vertexShader=`varying vec3 skyRay;
`+C.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    skyRay=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;`),C.fragmentShader=`varying vec3 skyRay; uniform float sunset; uniform vec3 sunVector;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 rd=normalize(skyRay);
    float sep=distance(rd,sunVector);
    float sky=smoothstep(.026,.083,rd.y);
    vec3 bronze=outgoingLight*vec3(1.21,.73,.46);
    vec3 sunsetCloud=mix(vec3(1.,.38,.112),vec3(.24,.31,.47),smoothstep(.07,.64,rd.y));
    bronze=mix(bronze,sunsetCloud*pow(max(vec3(.02),outgoingLight),vec3(.48)),sky*.81);
    outgoingLight=mix(outgoingLight,bronze,sunset);
    outgoingLight+=sunset*vec3(1.,.53,.18)*(.55*exp(-sep*4.5)+1.2*exp(-sep*23.));
    outgoingLight=mix(outgoingLight,vec3(1.,.95,.72),(1.-smoothstep(.019,.024,sep))*sunset*sky);
    #include <opaque_fragment>`)},p.rotation.y=1.18,p.position.set(M/2,1470,b/2),p.visible=!1,s.add(p)}let pe=new Set;for(let be of m){let{len:C,sign:ee}=be,q=new Mt;q.position.set(be.x,0,be.y),q.rotation.y=-Math.atan2(be.uy,be.ux),s.add(q),l.push({group:q,x:be.nx,z:be.ny,rail:be.parts.every(Ee=>Ee.kind==="rail")});let ne=x.surfaces?.wall||(ze?we:"#efe8dd"),Q="#3c4140",xe=(Ee,Ue,Be,Ve,de,Me,le,Oe)=>te(q,Ee,Ue,Be*ee,Ve,de,Me,le,Oe),Ie=(Ee,Ue,Be,Ve)=>{if(!(Ue<=0||Ve<=Be)){if(xe(Ee+Ue/2,(Be+Ve)/2,-44,Ue,Ve-Be,88,ne),!Be){xe(Ee+Ue/2,46,6,Ue,92,17,"#c6b8a8",3);let de=He("floor-contact",()=>{let le=document.createElement("canvas");le.width=le.height=64;let Oe=le.getContext("2d"),Te=Oe.createLinearGradient(0,0,0,64);return Te.addColorStop(0,"#fff0"),Te.addColorStop(.8,"#ffffff38"),Te.addColorStop(1,"#ffffffd0"),Oe.fillStyle=Te,Oe.fillRect(0,0,64,64),le}),Me=new at(new Ft(Ue,268),new Yt({color:"#452809",map:de,transparent:!0,opacity:.57,depthWrite:!1}));Me.rotation.x=-Math.PI/2,Me.rotation.z=ee===1?Math.PI:0,Me.position.set(Ee+Ue/2,3,134*ee),Me.userData.contact=!0,q.add(Me)}Ve===S&&!f&&(xe(Ee+Ue/2,S-63,49,Ue,126,104,"#f8f3e9"),xe(Ee+Ue/2,S-117,105,Ue,13,7,A?{glow:!0,color:"#ffdc99"}:"#a79078"))}};for(let{lo:Ee,hi:Ue,kind:Be,other:Ve,link:de}of be.parts){let Me=(Ee+Ue)/2,le=Ue-Ee;if(Be==="wall"||Be==="closed"){Ie(Ee,le,0,S),Be==="closed"&&xe(Me,1060,11,le,2120,28,{texture:"dark",color:"#93715b"});continue}if(Be==="passage"){let _e=Math.min(2220,S,de.a.r.height||2700,de.b.r.height||2700),me=de.outside?"#514e44":{texture:"dark",color:"#966747"};Ie(Ee,le,_e,S);for(let Pe of[Ee,Ue])xe(Pe,_e/2,12,55,_e,32,me);if(xe(Me,_e,12,le+58,62,32,me),Ae===de.a){let Pe=de.gap+3;for(let qe of[Ee,Ue])xe(qe,_e/2,-de.gap/2,48,_e,Pe,me);xe(Me,_e,-de.gap/2,le,48,Pe,me),xe(Me,-11,-de.gap/2,le,24,Pe+4,de.outside?re:"#bd9e7a")}de.outside&&!f&&d&&le>1250&&tt(q,Ee,Ue,ee);continue}if((Be==="rail"||Be==="upvc")&&(We(q,Ee,Ue,-12*ee),Be==="rail"))continue;let Oe=Be==="upvc",Te=Be==="window",Ce=Te?850:0,Fe=Oe?S:Math.min(2260,S),$e=Oe?"#f9f8f1":Q;Oe||Ie(Ee,le,Fe,S),Te&&Ie(Ee,le,0,Ce);let it=Be==="door"?1:Math.max(2,Math.ceil(le/1160));if(Be==="slider"&&le>1300&&!f){for(let me of[0,.29,1])xe(Ee+me*le,Fe/2,0,36,Fe,66,$e);for(let me of[17,Fe-17])xe(Me,me,0,le,34,78,$e);let _e=xe(Ee+le*.145,Fe/2,-20,le*.29,Fe,6,{finish:"glass",color:"#b1d5de",alpha:.08});_e.castShadow=!1,tt(q,Ee,Ue,ee)}else{for(let _e=0;_e<=it;_e++)xe(Ee+le*_e/it,(Fe+Ce)/2,0,Oe?53:34,Fe-Ce,60,$e);for(let _e of[Ce+15,Fe-16])xe(Me,_e,0,le,32,80,$e);if(Be!=="door"){let _e=xe(Me,(Ce+Fe)/2,-22,le,Fe-Ce,5,{finish:"glass",color:"#b4dfea",alpha:Oe?.17:.09});_e.castShadow=!1,!f&&le>850&&tt(q,Ee,Ue,ee),Te&&xe(Me,Ce,0,le+60,37,175,re)}}if(!Ae&&Ve&&!f&&xt(Ve)&&!pe.has(Ve)){pe.add(Ve);let _e=Ve.x-x.x,me=Ve.y-x.y,Pe=Lo(Ve),qe=new Hi(Pe.map(ot=>new Se(ot.x,-ot.y))),je=new Hn(qe),nt=je.attributes.uv;for(let ot=0;ot<nt.count;ot++)nt.setXY(ot,nt.getX(ot)/Ve.width,nt.getY(ot)/Ve.depth);let ht=new at(je,W(Ve.surfaces?.floor||{texture:"dark",color:"#bba38d"},Ve.width,Ve.depth));ht.rotation.x=-Math.PI/2,ht.receiveShadow=!0;let ft=new Mt;ft.position.set(_e,-24,me),s.add(ft),ft.add(ht);let $t=Math.max(35,Math.min(...Pe.map(ot=>(ot.x+_e-be.x)*be.nx+(ot.y+me-be.y)*be.ny)));xe(Me,-46,-$t*.5,le+4,42,$t+6,re);for(let ot of Gi(Ve,ye.rooms)){let wt=new Mt;wt.position.set(ot.x,0,ot.y),wt.rotation.y=-Math.atan2(ot.uy,ot.ux),ft.add(wt);for(let li of ot.parts){if(!["rail","upvc"].includes(li.kind))continue;let Pt=li.lo,Vt=li.hi;if(We(wt,Pt,Vt,0),li.kind==="upvc"){let Ye=Math.ceil((Vt-Pt)/1050);for(let Zn=0;Zn<=Ye;Zn++)te(wt,Pt+Zn*(Vt-Pt)/Ye,S/2,0,54,S,55,fe);te(wt,(Pt+Vt)/2,S-26,0,Vt-Pt,52,64,fe),te(wt,(Pt+Vt)/2,S/2,0,Vt-Pt,S,7,{finish:"glass",color:"#b1d5de",alpha:.14}).castShadow=!1}}}for(let ot of Ve.items){if(!["armchair","chair","coffee","sofa","diningSet"].includes(ot.type))continue;let wt=new Mt;ft.add(wt),ke(ot,wt),wt.traverse(li=>{li.userData={}})}if(d)for(let[ot,wt]of[[Ee+240,1],[Ue-260,.6]]){let Pt=be.x+ot*be.ux+550*be.nx-_e,Vt=be.y+ot*be.uy+550*be.ny-me;ks(Pe,Pt,Vt,398,398)&&!Ve.items.some(Ye=>Pt>Ye.x-250&&Pt<Ye.x+Ye.w+250&&Vt>Ye.y-250&&Vt<Ye.y+Ye.d+250)&&ce(ft,Pt,Vt,wt)}}}}if(s.background=null,!Ae){let be=new qn(B?16775663:9216222,16371621,B?f?1.78:.49:.23);s.add(be);let C=new Xn(16765081,B?y?3.87:1.28:.07),ee=y?.nx??-.4,q=y?.ny??.71;C.target.position.set(M*.5,0,b*.5),C.position.copy(C.target.position).add(new U(ee+.66*q,.475,q-.66*ee).multiplyScalar(8200)),s.add(C,C.target),C.castShadow=B,C.shadow.mapSize.set(1024,1024);let ne=Math.max(M,b,S)*.85;if(Object.assign(C.shadow.camera,{left:-ne,right:ne,top:ne,bottom:-ne,near:10,far:5e4}),C.shadow.normalBias=6,C.shadow.bias=-35e-5,C.shadow.camera.updateProjectionMatrix(),y&&B&&!f){let Q=new dn(15529727,235e4,7600,2);Q.position.set(y.cx-y.nx*100,1770,y.cy-y.ny*100),s.add(Q)}if(A&&!f){let Q=new dn(16766634,994e3,9500,2);Q.position.set(M*.51,S-705,b*.54),s.add(Q)}}for(let be of x.items)ke(be),mt(be);if(d&&!f&&x.kind==="living"){let be=x.items.find(C=>C.type==="diningSet");if(be){let C=!be.facing&&Io({...be,y:be.y-151,d:be.d+151},m,x.items,1160,2120,1650);if(C){let ee=C.edge,q=(be.x+be.w/2-ee.x)*ee.ux+(be.y+be.d/2-ee.y)*ee.uy,ne=l[m.indexOf(ee)].group;te(ne,q,1640,ee.sign*18,1490,828,33,"#69462d"),te(ne,q,1640,ee.sign*36,1460,797,6,{pattern:"print1",color:"#c1b4a2"}),te(ne,q,2155,ee.sign*102,620,30,37,Z,8),De(ne,q,1580,46,1980,1140,ee.sign)}if(!Ae)for(let[ee,q]of[[be.x+be.w+695,be.y+168],[be.x-452,be.y+340]])ks(m,ee,q,628,628)&&!x.items.some(ne=>ne.x<ee+325&&ee-325<ne.x+ne.w&&ne.y<q+325&&q-325<ne.y+ne.d)&&(ce(s,ee,q,ee<be.x?1.06:.75),mt({x:ee-199,y:q-199,w:398,d:398}))}}r.dataset.balcony=f?x.surfaces?.balcony||"open":"",r.dataset.outlook=y?"yes":"no",r.style.background=B?"radial-gradient(ellipse at center,#fcfaf5,#e4e6de)":"radial-gradient(#474845,#202625)",ve||(N=!1,v=null,_.value=0,n.near=12,n.far=8e4,Ct())}function Kt(){if(!x)return;g.visible=!1,p.visible=!1;let $=n.aspect,ve=Math.hypot(M,b,S)*.52/Math.sin(Math.atan(Math.tan(n.fov*Math.PI/360)*Math.min(1,$)))*O,Ae=new U(M/2,S*.39,b/2);n.position.set(Math.sin(w)*Math.cos(D),Math.sin(D),Math.cos(w)*Math.cos(D)).multiplyScalar(ve).add(Ae),n.lookAt(Ae),l.forEach(X=>X.group.visible=X.rail||R||X.x*Math.sin(w)+X.z*Math.cos(w)<-.01),z()}function Qt(){if(!x||!r.clientWidth||!r.clientHeight)return;let $=T?T.width/t.getPixelRatio():r.clientWidth,ye=T?T.height/t.getPixelRatio():r.clientHeight;(i.width!==Math.floor($*t.getPixelRatio())||i.height!==Math.floor(ye*t.getPixelRatio()))&&t.setSize($,ye,!1),n.aspect=$/ye,n.updateProjectionMatrix()}function Ct(){x&&(Qt(),a?z():N&&v?_i(v.part,v.t,v.moving):N||Kt())}function Ot($,ye,ve,Ae){if(!a||a.layout!==$||a.decor!==ye.decor||a.group!==Ae.group){Ke(),N=!0,v=null,oe=0,H=ye.day?.21:0,_.value=H,a={layout:$,group:Ae.group,decor:ye.decor,models:new Map};let X=s;for(let be of $.spaces){if(be.group!==Ae.group)continue;let C=new Mt;C.position.set(be.x,0,be.y),a.models.set(be,C),X.add(C),l.length=0,s=C;try{Ei(be.r,ye,!0,be)}finally{s=X}}p.visible=!0,s.add(p);let j=$.bounds,J=(j.l+j.r)/2,ge=(j.t+j.b)/2;p.position.set(J,1500,ge);let ze=new qn(B?16775405:9674949,16767927,B?1.28:.36),we=new Xn(16768944,B?3.25:.12);we.target.position.set(J,0,ge),we.position.set(J+5600,4750,ge-8200),Y.value.set(.5,.16,-1).normalize(),we.castShadow=B,we.shadow.mapSize.set(1536,1536);let Ge=Math.max(3900,Math.hypot(j.r-j.l,j.b-j.t)*.62);Object.assign(we.shadow.camera,{left:-Ge,right:Ge,top:Ge,bottom:-Ge,near:20,far:6e4}),we.shadow.camera.updateProjectionMatrix(),we.shadow.normalBias=8,we.shadow.bias=-32e-5;let pe=new dn(16769723,A?142e4:0,6600,2);a.fill=pe,s.add(ze,we,we.target,pe),n.near=20,n.far=8e4,Qt()}if(Ae!==a.here){a.here=Ae,r.dataset.balcony=xt(Ae.r)?Ae.r.surfaces?.balcony||"open":"";let X=new Set([Ae]);for(let j=0;j<2;j++)for(let J of[...X])for(let{a:ge,b:ze}of J.doors)X.add(ge),X.add(ze);for(let[j,J]of a.models)J.visible=X.has(j);t.shadowMap.needsUpdate=!0}n.fov=ve.fov,n.updateProjectionMatrix(),n.position.set(ve.x,ve.eye,ve.y),n.rotation.set(ve.pitch,-ve.yaw,0,"YXZ"),a.fill.position.set(ve.x,Math.min((Ae.r.height||2700)-230,ve.eye+790),ve.y),z()}function Ti($,ye){let ve=i.getBoundingClientRect();if(n.updateMatrixWorld(),o.setFromCamera({x:($-ve.left)*2/ve.width-1,y:1-(ye-ve.top)*2/ve.height},n),o.ray.direction.y>=-.005)return null;let Ae=o.ray.at(-n.position.y/o.ray.direction.y,new U);return{x:Ae.x,y:Ae.z}}function ue(){if(F||a||!v||n.position.y>S)return null;let $=n.getWorldDirection(new U);return{x:n.position.x,y:n.position.z,pitch:Math.asin($.y),yaw:Math.atan2($.x,-$.z),fov:n.fov,eye:n.position.y}}function pn($,ye){if(It=null,v=null,n.near=12,n.far=8e4,oe=0,H=0,_.value=0,$.lens==="plan"){Ke(),N=!0,x=$.room,d=ye.decor,B=ye.day,F=xd(s,ye.rooms,te,W,ye),t.shadowMap.needsUpdate=!0,Qt();return}Ei($.room,ye,!0),N=!0,Qt(),t.shadowMap.needsUpdate=!0,I=Fc(x,m,$.lens),I||Dr()}function _i($,ye,ve=!1){N=!0,v={part:$,t:ye,moving:ve};let Ae=$.end-$.start;oe=!ve||$.at!=null?0:Math.max($.start>0?1-ye*Ae/.14:0,$.end<20?1-(1-ye)*Ae/.14:0,0)**2;let X=$.lens==="outlook"||$.lens==="terrace";if(H=B?X?.48+.52*Lr(ye):$.lens==="bedroom"?.22+.26*ye:.11:0,_.value=H,y&&Y.value.set(y.nx+.405*y.ny,.143,y.ny-.405*y.nx).normalize(),F){F(n,ye),t.shadowMap.needsUpdate=!0,z();return}if(p&&(p.rotation.y=x.kind==="bedroom"?-1.12:1.18),I){let[j,J,ge,ze,we,Ge,pe]=I(ye);g.visible=!f||x.surfaces?.balcony==="upvc",p.visible=!0;for(let be of l)be.group.visible=!0;n.fov=n.aspect<1?Math.min(92,pe+25):pe,n.updateProjectionMatrix(),n.position.set(j,J,ge),n.lookAt(ze,we,Ge),z();return}bt(ye,!ie?.from)}function bt($,ye){let ve=$*$*(3-2*$),Ae=ie;if(ye||!Ae.from){g.visible=!1,p.visible=!1;let X=.72-.56*ve,j=.67-.12*ve;n.fov=40,n.updateProjectionMatrix();let J=new U(M/2,S*.43,b/2),ze=Math.hypot(M,b,S)*.52/Math.sin(Math.atan(Math.tan(Math.PI/9)*Math.min(1,n.aspect)))*(.99-.09*ve);n.position.set(Math.sin(X)*Math.cos(j),Math.sin(j),Math.cos(X)*Math.cos(j)).multiplyScalar(ze).add(J),n.lookAt(J),l.forEach(we=>we.group.visible=we.rail||we.x*Math.sin(X)+we.z*Math.cos(X)<-.01)}else g.visible=!f||x.surfaces?.balcony==="upvc",p.visible=!0,l.forEach(X=>X.group.visible=!0),n.fov=n.aspect<1?86:ie.tight?74:62,n.updateProjectionMatrix(),n.position.lerpVectors(Ae.from,Ae.to,ve),n.lookAt(Ae.look.x+(ve-.5)*Ae.panX,Ae.look.y,Ae.look.z+(ve-.5)*Ae.panZ);z()}function Dr(){It=null,Qt();let $=x.outline,ye=Math.max(M,b)<2600;function ve(q,ne){if(m.some(Q=>{let xe=Math.max(0,Math.min(Q.len,(q-Q.x)*Q.ux+(ne-Q.y)*Q.uy));return Math.hypot(q-Q.x-xe*Q.ux,ne-Q.y-xe*Q.uy)<110}))return!1;if($){let Q=!1;for(let xe=0,Ie=$.length-1;xe<$.length;Ie=xe++){let Ee=$[xe],Ue=$[Ie];Ee.y>ne!=Ue.y>ne&&q<(Ue.x-Ee.x)*(ne-Ee.y)/(Ue.y-Ee.y)+Ee.x&&(Q=!Q)}if(!Q)return!1}return!x.items.some(Q=>(Q.mountHeight||0)<1850&&q>Q.x-180&&q<Q.x+Q.w+180&&ne>Q.y-180&&ne<Q.y+Q.d+180)}let Ae=[];for(let q=1;q<16;q++)for(let ne=1;ne<16;ne++)ve(M*q/16,b*ne/16)&&Ae.push(new U(M*q/16,Math.min(ye?1360:1510,S*.64),b*ne/16));let X=x.items.reduce((q,ne)=>q.add(new U(ne.x+ne.w/2,0,ne.y+ne.d/2)),new U).divideScalar(x.items.length||1),j=new U(x.items.length?X.x:M/2,Math.min(1130,S*.4),x.items.length?X.z:b*.4);if(y){let q=y,ne=new U(q.cx,1300,q.cy);f&&ne.add(new U(q.nx*850,0,q.ny*850)),j.lerp(ne,f||!x.items.length?1:.24)}let J=x.items.find(q=>["queen","single","sofa","island"].includes(q.type));if(J&&!f){let q=J.type==="sofa";j.lerp(new U(J.x+J.w/2,q?910:820,J.y+J.d/2),q?.8:.79)}f&&x.items.length&&j.lerp(new U(X.x,730,X.z),.78),x.kind==="dressing"&&(j.y=1320);let ge=x.items.find(q=>q.type==="vanityMirror");x.kind==="bath"&&ge&&(j.y=1080);let ze=q=>f||ko(m,q.x,q.z,j.x,j.z);function we(q){if(!ze(q))return-1/0;let ne=q.distanceTo(j);if(ge&&x.kind==="bath"){let Q=(ge.facing||0)*Math.PI/2;ne+=1.1*((q.x-j.x)*Math.sin(Q)+(q.z-j.z)*Math.cos(Q)),ne-=1.23*Math.abs((q.x-j.x)*Math.cos(Q)-(q.z-j.z)*Math.sin(Q))}for(let Q=1;Q<12;Q++){let xe=q.clone().lerp(j,Q/12);m.some(Ie=>{let Ee=xe.x-Ie.x,Ue=xe.z-Ie.y,Be=Ee*Ie.ux+Ue*Ie.uy;return Be>=0&&Be<=Ie.len&&Math.abs(Ee*Ie.nx+Ue*Ie.ny)<65})&&(ne-=f?0:400),x.items.some(Ie=>Ie!==J&&Ie.h+(Ie.mountHeight||0)>xe.y-160&&xe.x>Ie.x&&xe.x<Ie.x+Ie.w&&xe.z>Ie.y&&xe.z<Ie.y+Ie.d)&&(ne-=1300)}if(J&&!f){let Q=(J.facing||0)*Math.PI/2;ne+=.78*((q.x-j.x)*Math.sin(Q)+(q.z-j.z)*Math.cos(Q))}else y||(ne+=q.z*.65);return ne-Math.abs(q.x-M*.61)*.15}let Ge=new Map(Ae.map(q=>[q,we(q)]));Ae.sort((q,ne)=>Ge.get(ne)-Ge.get(q));let pe=Ae[0];if(!pe||!ze(pe))return ie={from:null},!1;let be=Ae.filter(q=>q.distanceTo(pe)<Math.min(1450,pe.distanceTo(j)*(ye?.15:.3))&&q.distanceTo(j)>pe.distanceTo(j)*.69&&Array.from({length:16},(ne,Q)=>pe.clone().lerp(q,Q/15)).every(ne=>ve(ne.x,ne.z)&&ze(ne))).sort((q,ne)=>ne.distanceTo(pe)-q.distanceTo(pe))[0]||pe,C=j.clone().sub(pe);C.y=0,C.normalize();let ee=Math.min(1200,j.distanceTo(pe)*(ye?.17:.34));return ie={from:pe,to:be,look:j,tight:ye,panX:-C.z*ee,panZ:C.x*ee},!0}let It;i.onpointerdown=$=>{N||(It=[$.clientX,$.clientY,w,D],i.setPointerCapture($.pointerId))},i.onpointermove=$=>{It&&(w=It[2]-($.clientX-It[0])*.008,D=Math.max(.1,Math.min(1.52,It[3]+($.clientY-It[1])*.006)),Kt())},i.onpointercancel=()=>It=null,i.onpointerup=$=>{if(It){if(Math.hypot($.clientX-It[0],$.clientY-It[1])<6){let ye=i.getBoundingClientRect();o.setFromCamera({x:($.clientX-ye.left)/ye.width*2-1,y:1-($.clientY-ye.top)/ye.height*2},n);let ve=o.intersectObjects(s.children,!0).find(Ae=>Ae.object.userData.id!=null);ve&&e(ve.object.userData.id)}It=null}};let Yn=new ResizeObserver(Ct);return Yn.observe(r),{build:Ei,stage:pn,film:_i,explore:Ot,cameraPoint:Ti,currentPose:ue,setExportSize:G,async prepare($){let ye=[];for(let ve of $.flatMap(Ae=>[...Ae.items,Ae.surfaces||{}]))for(let Ae of[ve.materialRef,...Object.values(ve.parts||{}),ve.wall,ve.floor])(Ae?.texture||Ae?.photo)&&W(Ae,100,100);for(let ve of["warm","dark"])W({texture:ve},100,100);for(let ve of c.values())ve.image||ye.push(ae.get(ve));await Promise.all(ye),Ne.complete||await Ne.decode().catch(()=>{})},orbit(){N=!1,v=null,n.fov=40,Ct()},reset(){w=.48,D=.61,O=1,Kt()},zoom($){O=Math.max(.48,Math.min(2,O*$)),Kt()},dispose(){k=!0,Yn.disconnect(),Ke(),t.dispose(),t.forceContextLoss(),i.remove()}}}function Ad(r,e,t,i,n){if(!i||!n.length)throw Error("No AVC data");let s=(...R)=>new Uint8Array(R),a=R=>s(R>>>8,R),o=R=>s(R>>>24,R>>>16,R>>>8,R),l=R=>new Uint8Array(R),c=R=>new TextEncoder().encode(R),h=(R,...N)=>new Blob([o(8+N.reduce((A,B)=>A+(B.size??B.byteLength),0)),c(R),...N]),u=(R,N,...A)=>h(R,o(N),...A),d=(R,N)=>u(R,0,o(N.length),new Blob(N)),p=h("ftyp",c("isom"),o(512),c("isomiso2avc1mp41")),m=n.length,y=new Blob([o(65536),l(12),o(65536),l(12),o(1073741824)]),f=u("mvhd",0,l(8),o(t),o(m),o(65536),a(256),l(10),y,l(24),o(2)),v=u("tkhd",7,l(8),o(1),l(4),o(m),l(16),y,o(r*65536),o(e*65536)),g=u("mdhd",0,l(8),o(t),o(m),a(21956),a(0)),x=u("hdlr",0,o(0),c("vide"),l(12),c("VideoHandler"),s(0)),M=h("avc1",l(6),a(1),l(16),a(r),a(e),o(4718592),o(4718592),o(0),a(1),l(32),a(24),a(65535),h("avcC",i)),b=u("stsz",0,o(0),o(m),new Blob(n.map(R=>o(R.data.byteLength)))),S=d("stss",n.flatMap((R,N)=>R.key?[o(N+1)]:[])),w=h("stbl",d("stsd",[M]),u("stts",0,o(1),o(m),o(1)),S,u("stsc",0,o(1),o(1),o(m),o(1)),b,d("stco",[o(p.size+8)])),D=h("minf",u("vmhd",1,l(8)),h("dinf",d("dref",[u("url ",1)])),w),O=h("moov",f,h("trak",v,h("mdia",g,x,D)));return new Blob([p,h("mdat",new Blob(n.map(R=>R.data))),O],{type:"video/mp4"})}function bd({app:r,root:e,$:t,rooms:i,settings:n,view:s,close:a}){let o,l,c=vd({$:t,view:s,settings:n,enabled:()=>g&&!f,shot:()=>({...o[d],index:d}),pause:k,changed:N,play:ie}),h=t("view").querySelector("canvas"),u=0,d=-1,p=0,m=null,y=!1,f=null,v=null,g=!1,x=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp8","video/webm","video/mp4"],M=!s.lite&&window.VideoEncoder&&window.VideoFrame,b=!s.lite&&window.MediaRecorder?.isTypeSupported&&h.captureStream&&x.find(V=>MediaRecorder.isTypeSupported(V)),S=V=>Math.floor(V/60)+":"+String(Math.floor(V%60)).padStart(2,"0"),w=matchMedia("(prefers-reduced-motion: reduce)"),D=(V,te)=>{t(V).textContent!==te&&(t(V).textContent=te)};function O(){let V=document.createElement("optgroup"),te=document.createElement("optgroup");V.label="20 second film",te.label="Explore a room",o.forEach((Z,E)=>V.append(new Option(Z.title,"shot-"+E))),i.forEach((Z,E)=>te.append(new Option(Z.name,String(E)))),t("chapter").replaceChildren(V,te),t("scrub").max=l}t("film-decor").onclick=()=>{f||(n.decor=!n.decor,_(),t("capture").hidden=!0,c.active()?c.paint():(d=-1,A(u)),N())};let R=document.documentElement.dataset.film==="yes";t("record").hidden=!R||!b&&!M,t("fullscreen").hidden=!e.requestFullscreen||!document.fullscreenEnabled;function N(){let V=c.active()?"Resume film":y?"Pause":u>=l?"Replay":"Play";D("play",V),t("play").setAttribute("aria-label",V+" walkthrough"),t("film-decor").setAttribute("aria-pressed",String(n.decor)),D("film-decor",n.decor?"D\xE9cor on":"D\xE9cor off");for(let te of["roam","film-decor","play","prev","next","scrub","chapter","record","fullscreen"])t(te).disabled=!!f;t("prev").hidden=t("next").hidden=o.length===1}function A(V){u=Math.min(l,Math.max(V,0));let te=o.findLastIndex(E=>E.start<=u),Z=o[te];te!==d&&(d=te,s.stage(Z,n),t("chapter").value="shot-"+te,D("number","Film   \xB7   "+(te+1)+" / "+o.length)),s.film(Z,(u-Z.start)/(Z.end-Z.start),!!f||y&&!w.matches),t("scrub").value=String(u),D("clock",S(u)+" / "+S(l)),f&&Y(f)}function B(V){if(y){if(m===null&&(m=V),V-m>=31){let te=Math.min(V-m,650)/1e3;m=V,A(u+te)}if(u>=l){k(),f&&K();return}p=requestAnimationFrame(B)}}function k(){let V=y&&g&&!f&&u<l;y=!1,cancelAnimationFrame(p),m=null,N(),V&&A(u)}function ie(){y||(he(),u>=l&&A(0),y=!0,m=null,N(),p=requestAnimationFrame(B))}function he(){c.active()&&(c.leave(),d=-1,A(u))}function ae(V){f||(c.active()&&(c.leave(),d=-1),A(V),m=null,u>=l?k():N())}function F(){o=gd(i),l=o.at(-1).end,c.reset(),g=!0,r.classList.add("walk"),t("player").hidden=!1,O(),d=-1,A(0),N(),w.matches||ie()}function L(){c.dispose(),g=!1,P(),k(),_(),document.removeEventListener("visibilitychange",H),document.removeEventListener("fullscreenchange",oe)}function I(){c.reset(),g&&(g=!1,P(),k(),_(),document.fullscreenElement===e&&document.exitFullscreen().catch(()=>{}),t("view").style.opacity="",t("player").hidden=t("capture").hidden=!0,r.classList.remove("walk"),a())}function H(){!g||!document.hidden||(c.halt(),f&&P("Export stopped when the tab was hidden. Keep this tab open and try again."),k())}function oe(){D("fullscreen",document.fullscreenElement===e?"Window":"Full screen")}document.addEventListener("visibilitychange",H),document.addEventListener("fullscreenchange",oe),t("stop").onclick=I,t("play").onclick=()=>y?k():ie(),t("prev").onclick=()=>ae(o[Math.max(0,d-1)].start),t("next").onclick=()=>ae(o[(d+1)%o.length].start),t("chapter").onchange=()=>{let V=t("chapter").value;if(V.startsWith("shot-"))return ae(o[Number(V.slice(5))].start);c.jump(Number(V)),t("chapter").blur()},t("scrub").oninput=()=>ae(Number(t("scrub").value)),t("fullscreen").onclick=async()=>{try{document.fullscreenElement===e?await document.exitFullscreen():await e.requestFullscreen()}catch{D("fullscreen","Unavailable")}};function T(V){if(V.key==="Escape"){V.preventDefault(),I();return}if(f)return;let te=V.composedPath()[0]?.tagName;["INPUT","SELECT"].includes(te)&&!/^Key[WASD]$/.test(V.code)||V.metaKey||V.altKey||V.ctrlKey||c.key(V)||["BUTTON","A"].includes(te)||(V.code==="Space"&&(V.preventDefault(),t("play").click()),["ArrowRight","ArrowLeft"].includes(V.key)&&(V.preventDefault(),ae(u+(V.key==="ArrowRight"?3:-3))))}function _(){v&&URL.revokeObjectURL(v),v=null,t("download").removeAttribute("href"),t("download").hidden=!0}function Y(V){let{out:te,context:Z}=V,E=te.width,fe=te.height,re=Math.min(E/h.width,fe/h.height),se=h.width*re,ce=h.height*re;Z.fillStyle="#121c19",Z.fillRect(0,0,E,fe),Z.fillStyle=n.day?"#eeeee8":"#272e2b",Z.fillRect((E-se)/2,(fe-ce)/2,se,ce),Z.drawImage(h,(E-se)/2,(fe-ce)/2,se,ce),D("notice","Creating video \xB7 "+Math.floor(100*u/l)+"% \xB7 Keep this tab open")}function G(V){s.setExportSize(null),V.encoder&&V.encoder.state!=="closed"&&V.encoder.close(),V.rec&&V.rec.state!=="inactive"&&V.rec.stop(),V.stream?.getTracks().forEach(te=>te.stop())}function P(V){if(!f)return;let te=f;f=null,k(),G(te),g&&A(u),t("cancel").hidden=!0,t("capture").hidden=!V,V&&D("notice",V)}function K(){let V=f;V&&(D("notice","Finishing video\u2026"),V.rec.stop())}t("cancel").onclick=()=>P();function z(V,te,Z){if(f!==V)return;if(f=null,G(V),k(),t("cancel").hidden=!0,!te?.size){D("notice","No video was recorded. Please try again.");return}v=URL.createObjectURL(te);let E=t("download");E.href=v,E.download="Studio-walkthrough."+Z,E.hidden=!1,D("notice","Ready \xB7 "+Z.toUpperCase()+" \xB7 "+(te.size/1048576).toFixed(1)+" MB")}async function W(V,te){let Z=te.framerate,E=[],fe,re,se=V.encoder=new VideoEncoder({output(ce,Re){if(f!==V)return;Re.decoderConfig?.description&&(fe=Re.decoderConfig.description);let De=new Uint8Array(ce.byteLength);ce.copyTo(De),E.push({data:De,key:ce.type==="key",timestamp:ce.timestamp})},error:ce=>re=ce});se.configure(te);for(let ce=0;ce<Z*l;ce++){if(V!==f)return;if(re)throw re;A(ce/Z);let Re=Math.round(ce*1e6/Z),De=new VideoFrame(V.out,{timestamp:Re,duration:Math.round((ce+1)*1e6/Z)-Re});try{se.encode(De,{keyFrame:ce%(2*Z)===0||o.some(ke=>Math.round(ke.start*Z)===ce)})}finally{De.close()}se.encodeQueueSize>5&&await se.flush(),ce%2===0&&await new Promise(ke=>requestAnimationFrame(ke))}if(V===f&&(await se.flush(),V===f)){if(re||E.length!==l*Z||E.some((ce,Re)=>ce.timestamp!==Math.round(Re*1e6/Z)))throw Error("Unexpected video sequence");z(V,Ad(te.width,te.height,Z,fe,E),"mp4"),A(l),N()}}return t("record").onclick=async()=>{if(!R||f||!M&&!b)return;t("record").disabled=!0;let V=await fetch("/api/studio-assets/export",{cache:"no-store"}).catch(()=>null);if(t("record").disabled=!1,V?.status!==204){D("notice",V?.status===403?"Video export requires AI Studio.":"Could not check video access. Try again.");return}if(!g||f)return;k(),he(),_(),t("capture").hidden=!1,t("cancel").hidden=!1,D("notice","Preparing walkthrough\u2026");let te,Z;try{let E=document.createElement("canvas"),fe=E.getContext("2d",{alpha:!1});if(E.width=1280,E.height=720,f=Z={out:E,context:fe},N(),await s.prepare(i),Z!==f)return;if(s.setExportSize(E.width,E.height),M){let ce={codec:"avc1.42001f",width:E.width,height:E.height,framerate:30,bitrate:76e5,latencyMode:"quality",avc:{format:"avc"}},Re=await VideoEncoder.isConfigSupported(ce).catch(()=>null);if(Z!==f)return;if(Re?.supported)try{await W(Z,ce);return}catch(De){if(Z!==f)return;console.warn("Using live export",De?.message),G(Z)}}if(!b)throw Error("Unsupported encoder");s.setExportSize(E.width,E.height),te=E.captureStream(30);let re=new MediaRecorder(te,{mimeType:b,videoBitsPerSecond:45e5}),se=[];Object.assign(Z,{rec:re,stream:te}),re.ondataavailable=ce=>{ce.data.size&&se.push(ce.data)},re.onerror=()=>{f===Z&&P("Video export failed. Try a different browser.")},re.onstop=()=>{if(f!==Z)return;let ce=re.mimeType||b;z(Z,new Blob(se,{type:ce}),ce.includes("mp4")?"mp4":"webm"),A(l)},A(0),re.start(1e3),ie()}catch{if(f&&f!==Z)return;f&&P(),te?.getTracks().forEach(E=>E.stop()),t("capture").hidden=!1,t("cancel").hidden=!0,D("notice","This browser cannot save the video. You can still play the tour.")}},{start:F,key:T,dispose:L}}var Vo=r=>["wardrobe","pantry"].includes(r.type)&&r.h>=1860,Vs=r=>["wardrobe","pantry","wall","glassWall","sink","drawers","base","island","tv","vanity","vanityMirror","mirrorDresser","crockery","shoes","custom","mandir","nightstand","dressing"].includes(r.type),Oo=r=>Vs(r)||["sofa","armchair","chair","queen","single","coffee","dining","diningSet","desk","wfh"].includes(r.type),Hc=r=>["sink","drawers","base","island","vanity","vanityMirror","mirrorDresser"].includes(r.type),No=r=>r?Vs(r)?["all","front","side",...Vo(r)?["loft"]:[],...Hc(r)?["top"]:[]]:["all"]:["all"],wd={all:"Whole item",front:"Shutters",loft:"Loft",side:"Sides",top:"Countertop"},zo=(r,e)=>e==="front"&&r?.type==="drawers"?"Drawer fronts":wd[e],Ur=(r,e)=>e==="all"?r.materialRef:r.parts?.[e]||(e!=="top"?r.materialRef:null);function Ed(r){let e=[];for(let t of No(r)){let i=t==="all"?r.materialRef:r.parts?.[t];i&&e.push([zo(r,t),i.brand,i.label,i.code,i.grain,i.rate?"\u20B9"+i.rate+"/sq ft":""].filter(Boolean).join(" "))}return e.join(" \xB7 ")}function Gc(r,e){let t=[],i=(n,s,a,o)=>{if(!o||a<=0)return;let l=t.find(c=>c.room===n.name&&c.part===s&&c.signature===JSON.stringify(o));l?l.area+=a/92903.04:t.push({room:n.name,part:s,area:a/92903.04,ref:o,signature:JSON.stringify(o)})};for(let n of r){let s=n.outline||[{x:0,y:0},{x:n.width,y:0},{x:n.width,y:n.depth},{x:0,y:n.depth}],a=0,o=0;s.forEach((l,c)=>{let h=s[(c+1)%s.length];a+=l.x*h.y-h.x*l.y,o+=Math.hypot(h.x-l.x,h.y-l.y)}),i(n,"Floor",Math.abs(a)/2,n.surfaces?.floor),xt(n)&&(o=Gi(n,r).flatMap(l=>l.parts).reduce((l,c)=>l+(["rail","upvc"].includes(c.kind)?0:c.hi-c.lo),0)),i(n,"Walls",o*(n.height||2700)-(n.openings||[]).reduce((l,c)=>l+c.width*(c.kind==="window"?1370:2100),0),n.surfaces?.wall);for(let l of n.items){if(!Oo(l))continue;let c=e[l.type]||l.type,h=l.facing%2?l.d:l.w,u=l.facing%2?l.w:l.d,d=["vanityMirror","mirrorDresser"].includes(l.type)?l.h*.46:l.h;if(Vs(l)){let p=Vo(l)?d*.22:0;i(n,c+" \xB7 "+zo(l,"front"),h*(d-p),Ur(l,"front")),i(n,c+" \xB7 Loft",h*p,Ur(l,"loft")),i(n,c+" \xB7 2 sides",2*d*u,Ur(l,"side")),Hc(l)&&i(n,c+" \xB7 Countertop",h*u,Ur(l,"top"))}else l.materialRef&&i(n,c+" \xB7 footprint only",h*u,{...l.materialRef,rate:void 0})}}return t.map(n=>({...n,area:Math.max(.01,Number(n.area.toFixed(2)))}))}var Po=[{label:"Smoked walnut",kind:"Laminate",finish:"wood",color:"#966446",texture:"dark"},{label:"Leping Walnut \xB7 indicative",kind:"Laminate",finish:"wood",color:"#b68059",texture:"warm",brand:"CenturyLaminates",code:"4527 N"},{label:"Sage mist",kind:"Laminate",finish:"matte",color:"#80917b"},...pd.map(r=>({...r,...r.finish==="wood"?{texture:r.label==="Walnut"?"dark":"warm"}:{}}))],Td=r=>r.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});function _d(r){let e=document.createElement("div");document.body.append(e);let t=e.attachShadow({mode:"open"});t.innerHTML="<style>"+ud+"</style>"+dd;let i=L=>t.getElementById(L),n=t.querySelector(".app"),s=(L,I)=>i(L).textContent=I,a=(L,I,H)=>{let oe=i(L);oe.replaceChildren(...I.map(([T,_])=>new Option(_,T))),I.some(([T])=>String(T)===String(H))&&(oe.value=H)},o=(L,I)=>i(L).setAttribute("aria-pressed",String(I)),l=structuredClone(r.rooms),c=r.names||{},h=[],u={name:r.name,lights:!0,day:!0,full:!1,decor:!0,rooms:l},d=Math.max(0,l.findIndex(L=>L.id===r.room)),p=l[d],m,y,f=!1,v=[],g,x=!1;try{v=JSON.parse(localStorage.getItem("studio-favourites-v1")||"[]")}catch{}let M=document.body.style.overflow;function b(){S?.dispose(),document.removeEventListener("keydown",F,!0),g?.dispose(),e.remove(),document.body.style.overflow=M}let S;try{g=Sd(i("view"),L=>{if(!p.items.some(I=>I.id===L&&Oo(I))){s("feedback","Select furniture, walls or floor to apply a finish.");return}x&&!confirm("Discard the unapplied finish?")||(i("item").value=L,R(),n.classList.remove("fold"),s("fold","Hide panel"),t.querySelector("aside").scrollTop=0)})}catch(L){if(!r.tour){e.remove(),r.fallback?.(L);return}i("view").replaceChildren(),g=Md(i("view"),l),i("film-decor").hidden=!0,i("renderer-note").hidden=!1}document.body.style.overflow="hidden";function w(){i("enclosure").hidden=!xt(p),i("enclosure").value=p.surfaces?.balcony||"open",g.build(p,u);for(let L of["lights","day","full","decor"])o(L,u[L]);i("undo").disabled=!h.length}i("enclosure").onchange=()=>{let L=i("item").value;h.push([d,structuredClone(p),L]),h.length>25&&h.shift(),p.surfaces={...p.surfaces,balcony:i("enclosure").value},w(),he(d,L)};function D(L){return c[L.type]||L.type.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/^./,I=>I.toUpperCase())}function O(L,I){d=L,p=l[d],i("room").value=d,a("item",[...p.items.flatMap((H,oe)=>Oo(H)?[[H.id,D(H)+" \xB7 "+(oe+1)]]:[]),["wall","Room walls"],["floor","Floor"]],I),R(),w()}function R(){m=p.items.find(L=>String(L.id)===i("item").value),a("part",No(m).map(L=>[L,zo(m,L)]),Vs(m||{})?"front":"all"),i("part").hidden=!m||No(m).length===1,N()}function N(){let L=i("part").value,I=m?Ur(m,L):p.surfaces?.[i("item").value],H=m?["Laminate","Countertop","Fabric","Paint"]:[i("item").value==="wall"?"Paint":"Flooring"];a("type",H.map(oe=>[oe,oe]),I?.kind||(L==="top"?"Countertop":m&&["sofa","armchair","chair","queen","single"].includes(m.type)?"Fabric":H[0])),s("summary",I?[I.label,I.brand,I.code,I.grain].filter(Boolean).join(" \xB7 "):"No catalogue finish applied"),i("find").value="",s("feedback",""),B(I||Po.find(oe=>oe.kind===i("type").value),!1)}function A(){for(let L of["name","brand","code","color","finish"])y[L==="name"?"label":L]=i(L).value.trim();i("rate").value!==""?y.rate=Number(i("rate").value):delete y.rate,y.kind=i("type").value}function B(L,I=!0){y={...L},x=I;for(let H of["brand","code","rate","color","finish"])i(H).value=y[H]??"";i("name").value=y.label||"",(y.finish==="wood"||y.photo)&&(y.grain=y.grain||"vertical"),i("grain").hidden=!y.grain,i("color").disabled=!!y.photo;for(let H of["horizontal","vertical"])o(H,y.grain===H);ie(),s("feedback",I?y.label+" selected. Apply to preview.":"")}let k=L=>[L.kind,L.label,L.brand,L.code,L.color,L.grain||"vertical",L.photo].join("|");function ie(){let L=i("find").value.trim().toLowerCase(),I=(f?v:Po).filter(H=>H.kind===i("type").value&&[H.label,H.brand,H.code].join(" ").toLowerCase().includes(L));s("star",v.some(H=>k(H)===k(y))?"\u2605 Saved":"\u2606 Favourite"),i("swatches").replaceChildren(...I.map(H=>{let oe=document.createElement("button"),T=document.createElement("i"),_=document.createElement("span");return T.style.backgroundColor=H.color,(H.photo||H.texture)&&(T.style.backgroundImage='url("'+(H.photo||Uo[H.texture])+'")',T.style.backgroundBlendMode=H.photo?"normal":"multiply"),oe.setAttribute("aria-pressed",String(H.label===y.label&&H.color===y.color)),_.textContent=H.label+(H.code?" "+H.code:""),oe.append(T,_),oe.onclick=()=>B(H),oe})),I.length||s("swatches",f?"No favourites in this category yet.":"No matching finish.")}function he(L,I){let H=r.changed?.(structuredClone(l[L]),I);s("status",H||"Draft changed"),s("feedback",H||"Finish applied")}i("apply").onclick=()=>{if(A(),!y.label||!i("rate").checkValidity()){s("feedback","Enter a finish name and a valid rate."),i("details").open=!0;return}let L=i("part").value,I=i("item").value;h.push([d,structuredClone(p),I]),h.length>25&&h.shift();let H={...y};m?L==="all"?(m.materialRef=H,m.color=H.color,m.finish=H.finish,delete m.parts):m.parts={...m.parts,[L]:H}:p.surfaces={...p.surfaces,[I]:H},w(),N(),he(d,I)},i("undo").onclick=()=>{if(!h.length)return;let[L,I,H]=h.pop();l[L]=I,O(L,H),he(L,H)},i("find").oninput=ie,i("type").onchange=()=>{i("find").value="",B(Po.find(L=>L.kind===i("type").value))},i("item").onchange=R,i("part").onchange=N,i("room").onchange=()=>{O(Number(i("room").value)),g.reset()},i("details").oninput=()=>{x=!0,A()},i("favs").onclick=()=>{f=!f,o("favs",f),ie()},i("star").onclick=()=>{A();let L=k(y);v=v.some(I=>k(I)===L)?v.filter(I=>k(I)!==L):[{...y},...v].slice(0,50);try{localStorage.setItem("studio-favourites-v1",JSON.stringify(v))}catch{s("feedback","Favourite kept in this tab only.")}ie()};for(let L of["vertical","horizontal"])i(L).onclick=()=>{A(),B({...y,grain:L})};i("import").onclick=()=>i("upload").click(),i("upload").onchange=async()=>{let L=i("upload").files[0];if(L)try{if(!["image/jpeg","image/png","image/webp"].includes(L.type)||L.size>12e6)throw Error();let I=await createImageBitmap(L),H=document.createElement("canvas"),oe=Math.min(I.width,I.height);H.width=H.height=192,H.getContext("2d").drawImage(I,(I.width-oe)/2,(I.height-oe)/2,oe,oe,0,0,192,192),I.close();let T=H.toDataURL("image/jpeg",.68);if(T.length>48e3)throw Error();B({kind:i("type").value,label:L.name.replace(/\.[^.]+$/,"").slice(0,80),grain:"vertical",photo:T,color:"#ffffff",finish:"matte"}),i("details").open=!0}catch{s("feedback","Use a smaller JPG, PNG or WebP, under 12 MB.")}finally{i("upload").value=""}};for(let L of["lights","day","full","decor"])i(L).onclick=()=>{u[L]=!u[L],w()};i("plus").onclick=()=>g.zoom(.84),i("minus").onclick=()=>g.zoom(1.18),i("reset").onclick=()=>g.reset(),i("fold").onclick=()=>s("fold",n.classList.toggle("fold")?"Show panel":"Hide panel");function ae(){let L=Gc(l,c),I=[["Room","Surface","Supplier","Material","Code","Grain","Approx sq ft","INR/sq ft","Amount (INR)"],...L.map(({room:oe,part:T,ref:_,area:Y})=>[oe,T,_.brand||"",_.label,_.code||"",_.grain||"",Y.toFixed(2),_.rate??"",_.rate!=null?(Math.round(_.rate*Y*100)/100).toFixed(2):""])],H=document.createElement("table");for(let oe of I){let T=H.insertRow();for(let _ of[oe[0]+" \xB7 "+oe[1],oe.slice(2,6).filter(Boolean).join(" \xB7 "),oe[6],oe[8]||"Unpriced"])T.insertCell().textContent=_}i("lines").replaceChildren(H),s("total",L.length?"Priced subtotal "+Td(L.reduce((oe,T)=>oe+Math.round(T.area*(T.ref.rate||0)*100)/100,0))+" \xB7 "+L.filter(oe=>oe.ref.rate==null).length+" unpriced lines":"Apply a finish to start your list."),i("csv").disabled=!L.length,i("csv").onclick=()=>{let oe=I.map(_=>_.map(Y=>'"'+String(Y).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(",")).join(`\r
`),T=document.createElement("a");T.download="material-list.csv",T.href=URL.createObjectURL(new Blob(["\uFEFF"+oe],{type:"text/csv"})),T.click(),setTimeout(()=>URL.revokeObjectURL(T.href),3e3)},i("bill").showModal()}i("cost").onclick=ae,i("closeBill").onclick=()=>i("bill").close(),i("quote").hidden=!r.quote,i("quote").onclick=()=>{i("bill").close(),b(),r.quote(d,m?.id)},S=bd({app:n,root:e,$:i,rooms:l,settings:u,view:g,close(){if(r.presentationOnly||g.lite){b(),r.exit?.(d,m?.id);return}w(),g.orbit()}}),i("tour").onclick=()=>S.start();function F(L){if(i("bill").open){L.stopPropagation();return}n.classList.contains("walk")&&S.key(L),L.stopPropagation()}document.addEventListener("keydown",F,!0),i("exit").hidden=!r.exit,i("exit").onclick=()=>{(!x||confirm("Discard the unapplied finish?"))&&(b(),r.exit(d,m?.id))},s("project",r.name),s("status",r.status||""),a("room",l.map((L,I)=>[I,L.name]),d),a("finish",["matte","wood","gloss","laminate","fabric","glass"].map(L=>[L,L])),a("vendors",kc.map(L=>[L.brand,L.brand]));for(let L of kc){let I=document.createElement("a");I.href=L.url,I.target="_blank",I.rel="noopener noreferrer",I.textContent=L.brand+" \u2197",i("suppliers").append(I,document.createElement("br"))}O(d,r.id),r.tour&&S.start()}window.InteriorStudio={open:_d,itemSpec:Ed,quantities:Gc,isBalcony:xt,envelope:Gi,outlook:Bo,skyline:Do};window.InteriorStudio.example=()=>{let r=(a,o,l,c,h,u,d,p={})=>({id:a,type:o,x:l,y:c,w:h,d:u,h:d,...p}),e={kind:"Laminate",label:"Natural oak",finish:"wood",color:"#d2ae80",texture:"warm",grain:"vertical"},t={...e,label:"Smoked walnut",texture:"dark",color:"#966446"},i={kind:"Laminate",label:"Sage mist",finish:"matte",color:"#80917b"},n={...i,color:"#eee3cc",label:"Warm ivory"};return[{name:"Kitchen",id:"kitchen",width:5e3,depth:4200,height:2900,openings:[{edge:3,kind:"window",offset:1350,width:1750}],items:[...["drawers","sink","base","oven","drawers"].map((a,o)=>r(o+1,a,240+780*o,0,780,645,900,{materialRef:t})),...["wall","wall","wall","glassWall","wall"].map((a,o)=>r(o+6,a,240+780*o,0,780,365,1010,{mountHeight:1560,materialRef:o===3?t:n})),r(11,"pantry",4140,0,740,645,2570,{materialRef:t,doors:2}),r(12,"island",1240,1780,2320,945,920,{materialRef:i,doors:4}),r(13,"pendantLight",1540,2060,330,330,925,{mountHeight:1975}),r(14,"pendantLight",2900,2060,330,330,925,{mountHeight:1975}),r(15,"chair",1480,2830,520,495,840,{facing:2,materialRef:e}),r(16,"chair",2680,2830,520,495,840,{facing:2,materialRef:e}),r(17,"hob",2670,85,610,470,45,{mountHeight:900})]},{name:"Bedroom",id:"bedroom",width:5100,depth:4650,height:2900,openings:[{edge:1,kind:"window",offset:1050,width:2100}],items:[r(1,"wardrobe",80,0,2260,610,2680,{doors:4,materialRef:t,parts:{loft:n}}),r(2,"queen",2880,0,1700,2130,1100),r(3,"nightstand",2390,0,460,450,520,{materialRef:e}),r(4,"lamp",2440,42,310,310,560,{mountHeight:520}),r(5,"mirrorDresser",0,1290,490,1220,2050,{facing:1,materialRef:e}),r(6,"armchair",4060,2900,920,920,850,{facing:2,color:"#87927c"})]},{name:"Living room",id:"living",width:5600,depth:4900,height:3e3,openings:[{edge:3,kind:"window",offset:1550,width:2200}],items:[r(1,"sofa",1170,210,2930,1030,880,{color:"#b88252"}),r(2,"coffee",1730,1720,1650,750,410,{materialRef:t}),r(3,"armchair",280,1570,910,970,930,{facing:1,color:"#8c9c87"}),r(4,"lamp",4350,270,500,500,1790),r(5,"tv",5160,1490,440,2200,510,{facing:3,materialRef:e}),r(6,"wallTv",5510,1800,90,1580,910,{facing:3,mountHeight:1e3}),r(7,"crockery",0,4270,2200,570,1580,{facing:2,materialRef:t})]}]};})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
