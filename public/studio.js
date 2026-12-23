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
(()=>{var Yl=1,Ja=2,Ht=3,ai=0,ot=1;var xi=100;var Ws=204,qs=205;var Zl=0,Cc=1,Ic=2,ri=0,Pc=1,Uc=2,Lc=3,Dc=4,Oc=5,Nc=6;var Kl=300,Yi=301,Zi=302,Xs=303,js=304,Kr=306,Js=1e3,Wt=1001,Mn=1002,ct=1003,bo=1004;var os=1005;var Tt=1006,Bc=1007;var yr=1008;var Mi=1009;var Ya=1012,Ql=1013,ii=1014,ni=1015,bn=1016,$l=1017,ec=1018,bi=1020;var Pt=1023;var Ei=1026,Ki=1027;var tc=1029;var ic=1031,nc=1033,ls=33776,cs=33777,hs=33778,us=33779,Eo=35840,wo=35841,_o=35842,To=35843,rc=36196,Ro=37492,Co=37496,Io=37808,Po=37809,Uo=37810,Lo=37811,Do=37812,Oo=37813,No=37814,Bo=37815,Vo=37816,Fo=37817,zo=37818,ko=37819,Ho=37820,Go=37821,ds=36492,Wo=36494,qo=36495;var Xo=36284,jo=36285,Jo=36286;var Ar=2300,Sr=2301,ps=2302,Yo=2400,Zo=2401,Ko=2402;var sc=3e3,wi=3001;var Ut="",Je="srgb",Xt="srgb-linear",Za="display-p3",Qr="display-p3-linear",Mr="linear",Fe="srgb",br="rec709",Er="p3";var Ii=7680;var Qo=35044;var $o="300 es",Ys=1035,Qi=2e3,wr=2001,oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xr=Math.PI/180,Zs=180/Math.PI;function sn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(rt[255&r]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]+"-"+rt[255&e]+rt[e>>8&255]+"-"+rt[e>>16&15|64]+rt[e>>24&255]+"-"+rt[63&t|128]+rt[t>>8&255]+"-"+rt[t>>16&255]+rt[t>>24&255]+rt[255&i]+rt[i>>8&255]+rt[i>>16&255]+rt[i>>24&255]).toLowerCase()}function et(r,e,t){return Math.max(e,Math.min(t,r))}function Vc(r,e){return(r%e+e)%e}function ms(r,e,t){return(1-t)*r+t*e}function el(r){return(r&r-1)==0&&r!==0}function Ks(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function hn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function dt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var oe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Te=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],v=n[0],m=n[3],y=n[6],g=n[1],x=n[4],T=n[7],U=n[2],_=n[5],C=n[8];return s[0]=a*v+o*g+l*U,s[3]=a*m+o*x+l*_,s[6]=a*y+o*T+l*C,s[1]=c*v+h*g+d*U,s[4]=c*m+h*x+d*_,s[7]=c*y+h*T+d*C,s[2]=u*v+p*g+f*U,s[5]=u*m+p*x+f*_,s[8]=u*y+p*T+f*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+i*u+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=u*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fs.makeScale(e,t)),this}rotate(e){return this.premultiply(fs.makeRotation(-e)),this}translate(e,t){return this.premultiply(fs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fs=new Te;function ac(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function En(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fc(){let r=En("canvas");return r.style.display="block",r}var tl={};function vn(r){r in tl||(tl[r]=!0,console.warn(r))}var il=new Te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nl=new Te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Gn={[Xt]:{transfer:Mr,primaries:br,toReference:r=>r,fromReference:r=>r},[Je]:{transfer:Fe,primaries:br,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Qr]:{transfer:Mr,primaries:Er,toReference:r=>r.applyMatrix3(nl),fromReference:r=>r.applyMatrix3(il)},[Za]:{transfer:Fe,primaries:Er,toReference:r=>r.convertSRGBToLinear().applyMatrix3(nl),fromReference:r=>r.applyMatrix3(il).convertLinearToSRGB()}},zc=new Set([Xt,Qr]),Ne={enabled:!0,_workingColorSpace:Xt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!zc.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=Gn[e].toReference;return(0,Gn[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Gn[r].primaries},getTransfer:function(r){return r===Ut?Mr:Gn[r].transfer}};function ji(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function gs(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Pi,_r=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=En("canvas")),Pi.width=e.width,Pi.height=e.height;let i=Pi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=En("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*ji(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ji(t[i]/255)):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kc=0,Tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=sn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(vs(n[a].image)):s.push(vs(n[a]))}else s=vs(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function vs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_r.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hc=0,xt=class r extends oi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=sn(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(vn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===wi?Je:Ut),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Js:e.x=e.x-Math.floor(e.x);break;case Wt:e.x=e.x<0?0:1;break;case Mn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Js:e.y=e.y-Math.floor(e.y);break;case Wt:e.y=e.y<0?0:1;break;case Mn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return vn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Je?wi:sc}set encoding(e){vn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===wi?Je:Ut}};xt.DEFAULT_IMAGE=null,xt.DEFAULT_MAPPING=Kl,xt.DEFAULT_ANISOTROPY=1;var Ve=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],v=l[2],m=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,T=(p+1)/2,U=(y+1)/2,_=(h+u)/4,C=(d+v)/4,H=(f+m)/4;return x>T&&x>U?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=_/i,s=C/i):T>U?T<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(T),i=_/n,s=H/n):U<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(U),i=C/s,n=H/s),this.set(i,n,s,t),this}let g=Math.sqrt((m-f)*(m-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(d-v)/g,this.z=(u-h)/g,this.w=Math.acos((c+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qs=class extends oi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(vn("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===wi?Je:Ut),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new xt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Tr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends Qs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rr=class extends xt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ct,this.minFilter=ct,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=class extends xt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ct,this.minFilter=ct,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(d!==v||l!==u||c!==p||h!==f){let m=1-o,y=l*u+c*p+h*f+d*v,g=y>=0?1:-1,x=1-y*y;if(x>Number.EPSILON){let U=Math.sqrt(x),_=Math.atan2(U,y*g);m=Math.sin(m*_)/U,o=Math.sin(o*_)/U}let T=o*g;if(l=l*m+u*T,c=c*m+p*T,h=h*m+f*T,d=d*m+v*T,m===1-o){let U=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=U,c*=U,h*=U,d*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),p=l(n/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(s),i*Math.cos(s),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xs.copy(this).projectOnVector(e),this.sub(xs)}reflect(e){return this.sub(xs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xs=new R,rl=new Lt,Dt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Et.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Et.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Et.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Et):Et.fromBufferAttribute(s,a),Et.applyMatrix4(e.matrixWorld),this.expandByPoint(Et);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wn.copy(i.boundingBox)),Wn.applyMatrix4(e.matrixWorld),this.union(Wn)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Et),Et.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(un),qn.subVectors(this.max,un),Ui.subVectors(e.a,un),Li.subVectors(e.b,un),Di.subVectors(e.c,un),Kt.subVectors(Li,Ui),Qt.subVectors(Di,Li),pi.subVectors(Ui,Di);let t=[0,-Kt.z,Kt.y,0,-Qt.z,Qt.y,0,-pi.z,pi.y,Kt.z,0,-Kt.x,Qt.z,0,-Qt.x,pi.z,0,-pi.x,-Kt.y,Kt.x,0,-Qt.y,Qt.x,0,-pi.y,pi.x,0];return!!ys(t,Ui,Li,Di,qn)&&(t=[1,0,0,0,1,0,0,0,1],!!ys(t,Ui,Li,Di,qn)&&(Xn.crossVectors(Kt,Qt),t=[Xn.x,Xn.y,Xn.z],ys(t,Ui,Li,Di,qn)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Et).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Et).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Bt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bt=[new R,new R,new R,new R,new R,new R,new R,new R],Et=new R,Wn=new Dt,Ui=new R,Li=new R,Di=new R,Kt=new R,Qt=new R,pi=new R,un=new R,qn=new R,Xn=new R,mi=new R;function ys(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){mi.fromArray(r,s);let o=n.x*Math.abs(mi.x)+n.y*Math.abs(mi.y)+n.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=i.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gc=new Dt,dn=new R,As=new R,Ot=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gc.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dn.subVectors(e,this.center);let t=dn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(dn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(As.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dn.copy(e.center).add(As)),this.expandByPoint(dn.copy(e.center).sub(As))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vt=new R,Ss=new R,jn=new R,$t=new R,Ms=new R,Jn=new R,bs=new R,_i=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vt.copy(this.origin).addScaledVector(this.direction,t),Vt.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ss.copy(e).add(t).multiplyScalar(.5),jn.copy(t).sub(e).normalize(),$t.copy(this.origin).sub(Ss);let s=.5*e.distanceTo(t),a=-this.direction.dot(jn),o=$t.dot(this.direction),l=-$t.dot(jn),c=$t.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ss).addScaledVector(jn,u),p}intersectSphere(e,t){Vt.subVectors(e.center,this.origin);let i=Vt.dot(this.direction),n=Vt.dot(Vt)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Vt)!==null}intersectTriangle(e,t,i,n,s){Ms.subVectors(t,e),Jn.subVectors(i,e),bs.crossVectors(Ms,Jn);let a,o=this.direction.dot(bs);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}$t.subVectors(this.origin,e);let l=a*this.direction.dot(Jn.crossVectors($t,Jn));if(l<0)return null;let c=a*this.direction.dot(Ms.cross($t));if(c<0||l+c>o)return null;let h=-a*$t.dot(bs);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class r{constructor(e,t,i,n,s,a,o,l,c,h,d,u,p,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,d,u,p,f,v,m)}set(e,t,i,n,s,a,o,l,c,h,d,u,p,f,v,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=n,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=d,y[14]=u,y[3]=p,y[7]=f,y[11]=v,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Oi.setFromMatrixColumn(e,0).length(),s=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u+v*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,v=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wc,e,qc)}lookAt(e,t,i){let n=this.elements;return pt.subVectors(e,t),pt.lengthSq()===0&&(pt.z=1),pt.normalize(),ei.crossVectors(i,pt),ei.lengthSq()===0&&(Math.abs(i.z)===1?pt.x+=1e-4:pt.z+=1e-4,pt.normalize(),ei.crossVectors(i,pt)),ei.normalize(),Yn.crossVectors(pt,ei),n[0]=ei.x,n[4]=Yn.x,n[8]=pt.x,n[1]=ei.y,n[5]=Yn.y,n[9]=pt.y,n[2]=ei.z,n[6]=Yn.z,n[10]=pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],v=i[6],m=i[10],y=i[14],g=i[3],x=i[7],T=i[11],U=i[15],_=n[0],C=n[4],H=n[8],V=n[12],G=n[1],$=n[5],L=n[9],X=n[13],q=n[2],se=n[6],ge=n[10],ie=n[14],J=n[3],te=n[7],W=n[11],Z=n[15];return s[0]=a*_+o*G+l*q+c*J,s[4]=a*C+o*$+l*se+c*te,s[8]=a*H+o*L+l*ge+c*W,s[12]=a*V+o*X+l*ie+c*Z,s[1]=h*_+d*G+u*q+p*J,s[5]=h*C+d*$+u*se+p*te,s[9]=h*H+d*L+u*ge+p*W,s[13]=h*V+d*X+u*ie+p*Z,s[2]=f*_+v*G+m*q+y*J,s[6]=f*C+v*$+m*se+y*te,s[10]=f*H+v*L+m*ge+y*W,s[14]=f*V+v*X+m*ie+y*Z,s[3]=g*_+x*G+T*q+U*J,s[7]=g*C+x*$+T*se+U*te,s[11]=g*H+x*L+T*ge+U*W,s[15]=g*V+x*X+T*ie+U*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-n*a*p+n*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*d+t*o*u+n*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],v=e[13],m=e[14],y=e[15],g=d*m*c-v*u*c+v*l*p-o*m*p-d*l*y+o*u*y,x=f*u*c-h*m*c-f*l*p+a*m*p+h*l*y-a*u*y,T=h*v*c-f*d*c+f*o*p-a*v*p-h*o*y+a*d*y,U=f*d*l-h*v*l-f*o*u+a*v*u+h*o*m-a*d*m,_=t*g+i*x+n*T+s*U;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/_;return e[0]=g*C,e[1]=(v*u*s-d*m*s-v*n*p+i*m*p+d*n*y-i*u*y)*C,e[2]=(o*m*s-v*l*s+v*n*c-i*m*c-o*n*y+i*l*y)*C,e[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*p-i*l*p)*C,e[4]=x*C,e[5]=(h*m*s-f*u*s+f*n*p-t*m*p-h*n*y+t*u*y)*C,e[6]=(f*l*s-a*m*s-f*n*c+t*m*c+a*n*y-t*l*y)*C,e[7]=(a*u*s-h*l*s+h*n*c-t*u*c-a*n*p+t*l*p)*C,e[8]=T*C,e[9]=(f*d*s-h*v*s-f*i*p+t*v*p+h*i*y-t*d*y)*C,e[10]=(a*v*s-f*o*s+f*i*c-t*v*c-a*i*y+t*o*y)*C,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*C,e[12]=U*C,e[13]=(h*v*n-f*d*n+f*i*u-t*v*u-h*i*m+t*d*m)*C,e[14]=(f*o*n-a*v*n-f*i*l+t*v*l+a*i*m-t*o*m)*C,e[15]=(a*d*n-h*o*n+h*i*l-t*d*l-a*i*u+t*o*u)*C,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,v=a*h,m=a*d,y=o*d,g=l*c,x=l*h,T=l*d,U=i.x,_=i.y,C=i.z;return n[0]=(1-(v+y))*U,n[1]=(p+T)*U,n[2]=(f-x)*U,n[3]=0,n[4]=(p-T)*_,n[5]=(1-(u+y))*_,n[6]=(m+g)*_,n[7]=0,n[8]=(f+x)*C,n[9]=(m-g)*C,n[10]=(1-(u+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=Oi.set(n[0],n[1],n[2]).length(),a=Oi.set(n[4],n[5],n[6]).length(),o=Oi.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],wt.copy(this);let l=1/s,c=1/a,h=1/o;return wt.elements[0]*=l,wt.elements[1]*=l,wt.elements[2]*=l,wt.elements[4]*=c,wt.elements[5]*=c,wt.elements[6]*=c,wt.elements[8]*=h,wt.elements[9]*=h,wt.elements[10]*=h,t.setFromRotationMatrix(wt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,f;if(o===Qi)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==wr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(a-s),u=(t+e)*c,p=(i+n)*h,f,v;if(o===Qi)f=(a+s)*d,v=-2*d;else{if(o!==wr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,v=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Oi=new R,wt=new we,Wc=new R(0,0,0),qc=new R(1,1,1),ei=new R,Yn=new R,pt=new R,sl=new we,al=new Lt,Cr=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return al.setFromEuler(this),this.setFromQuaternion(al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER="XYZ";var wn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Xc=0,ol=new R,Ni=new Lt,Ft=new we,Zn=new R,pn=new R,jc=new R,Jc=new Lt,ll=new R(1,0,0),cl=new R(0,1,0),hl=new R(0,0,1),Yc={type:"added"},Zc={type:"removed"},ht=class r extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new Cr,i=new Lt,n=new R(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new we},normalMatrix:{value:new Te}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(ll,e)}rotateY(e){return this.rotateOnAxis(cl,e)}rotateZ(e){return this.rotateOnAxis(hl,e)}translateOnAxis(e,t){return ol.copy(e).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ll,e)}translateY(e){return this.translateOnAxis(cl,e)}translateZ(e){return this.translateOnAxis(hl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ft.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zn.copy(e):Zn.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),pn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ft.lookAt(pn,Zn,this.up):Ft.lookAt(Zn,pn,this.up),this.quaternion.setFromRotationMatrix(Ft),n&&(Ft.extractRotation(n.matrixWorld),Ni.setFromRotationMatrix(Ft),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Yc)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zc)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ft.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ft.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ft),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pn,e,jc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pn,Jc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++){let o=n[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};ht.DEFAULT_UP=new R(0,1,0),ht.DEFAULT_MATRIX_AUTO_UPDATE=!0,ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _t=new R,zt=new R,Es=new R,kt=new R,Bi=new R,Vi=new R,ul=new R,ws=new R,_s=new R,Ts=new R,Kn=!1,Si=class r{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),_t.subVectors(e,t),n.cross(_t);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){_t.subVectors(n,t),zt.subVectors(i,t),Es.subVectors(e,t);let a=_t.dot(_t),o=_t.dot(zt),l=_t.dot(Es),c=zt.dot(zt),h=zt.dot(Es),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,kt)!==null&&kt.x>=0&&kt.y>=0&&kt.x+kt.y<=1}static getUV(e,t,i,n,s,a,o,l){return Kn===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Kn=!0),this.getInterpolation(e,t,i,n,s,a,o,l)}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,kt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,kt.x),l.addScaledVector(a,kt.y),l.addScaledVector(o,kt.z),l)}static isFrontFacing(e,t,i,n){return _t.subVectors(i,t),zt.subVectors(e,t),_t.cross(zt).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _t.subVectors(this.c,this.b),zt.subVectors(this.a,this.b),.5*_t.cross(zt).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,s){return Kn===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Kn=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Bi.subVectors(n,i),Vi.subVectors(s,i),ws.subVectors(e,i);let l=Bi.dot(ws),c=Vi.dot(ws);if(l<=0&&c<=0)return t.copy(i);_s.subVectors(e,n);let h=Bi.dot(_s),d=Vi.dot(_s);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Bi,a);Ts.subVectors(e,s);let p=Bi.dot(Ts),f=Vi.dot(Ts);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Vi,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return ul.subVectors(s,n),o=(d-h)/(d-h+(p-f)),t.copy(n).addScaledVector(ul,o);let y=1/(m+v+u);return a=v*y,o=u*y,t.copy(i).addScaledVector(Bi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function Rs(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ne.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ne.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ne.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ne.workingColorSpace){if(e=Vc(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Rs(a,s,e+1/3),this.g=Rs(a,s,e),this.b=Rs(a,s,e-1/3)}return Ne.toWorkingColorSpace(this,n),this}setStyle(e,t=Je){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let i=oc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return Ne.fromWorkingColorSpace(st.copy(this),e),65536*Math.round(et(255*st.r,0,255))+256*Math.round(et(255*st.g,0,255))+Math.round(et(255*st.b,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ne.workingColorSpace){Ne.fromWorkingColorSpace(st.copy(this),t);let i=st.r,n=st.g,s=st.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(st.copy(this),t),e.r=st.r,e.g=st.g,e.b=st.b,e}getStyle(e=Je){Ne.fromWorkingColorSpace(st.copy(this),e);let t=st.r,i=st.g,n=st.b;return e!==Je?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Qn);let i=ms(ti.h,Qn.h,t),n=ms(ti.s,Qn.s,t),s=ms(ti.l,Qn.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},st=new Ie;Ie.NAMES=oc;var Kc=0,Ti=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=sn(),this.name="",this.type="Material",this.blending=1,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ws,this.blendDst=qs,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ws&&(i.blendSrc=this.blendSrc),this.blendDst!==qs&&(i.blendDst=this.blendDst),this.blendEquation!==xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ir=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nd=Qc();function Qc(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var qe=new R,$n=new oe,yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qe.fromBufferAttribute(this,t),qe.applyMatrix3(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qe.fromBufferAttribute(this,t),qe.applyMatrix4(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qe.fromBufferAttribute(this,t),qe.applyNormalMatrix(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qe.fromBufferAttribute(this,t),qe.transformDirection(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=hn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qo&&(e.usage=this.usage),e}};var Pr=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ur=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var be=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var $c=0,vt=new we,Cs=new ht,Fi=new R,mt=new Dt,mn=new Dt,Ke=new R,Xe=class r extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ac(e)?Ur:Pr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Te().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vt.makeRotationFromQuaternion(e),this.applyMatrix4(vt),this}rotateX(e){return vt.makeRotationX(e),this.applyMatrix4(vt),this}rotateY(e){return vt.makeRotationY(e),this.applyMatrix4(vt),this}rotateZ(e){return vt.makeRotationZ(e),this.applyMatrix4(vt),this}translate(e,t,i){return vt.makeTranslation(e,t,i),this.applyMatrix4(vt),this}scale(e,t,i){return vt.makeScale(e,t,i),this.applyMatrix4(vt),this}lookAt(e){return Cs.lookAt(e),Cs.updateMatrix(),this.applyMatrix4(Cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new be(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];mt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,mt.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,mt.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(mt.min),this.boundingBox.expandByPoint(mt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new R,1/0);if(e){let i=this.boundingSphere.center;if(mt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];mn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(mt.min,mn.min),mt.expandByPoint(Ke),Ke.addVectors(mt.max,mn.max),mt.expandByPoint(Ke)):(mt.expandByPoint(mn.min),mt.expandByPoint(mn.max))}mt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Ke.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Ke));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(Fi.fromBufferAttribute(e,c),Ke.add(Fi)),n=Math.max(n,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,s=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let G=0;G<o;G++)c[G]=new R,h[G]=new R;let d=new R,u=new R,p=new R,f=new oe,v=new oe,m=new oe,y=new R,g=new R;function x(G,$,L){d.fromArray(n,3*G),u.fromArray(n,3*$),p.fromArray(n,3*L),f.fromArray(a,2*G),v.fromArray(a,2*$),m.fromArray(a,2*L),u.sub(d),p.sub(d),v.sub(f),m.sub(f);let X=1/(v.x*m.y-m.x*v.y);isFinite(X)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(p,-v.y).multiplyScalar(X),g.copy(p).multiplyScalar(v.x).addScaledVector(u,-m.x).multiplyScalar(X),c[G].add(y),c[$].add(y),c[L].add(y),h[G].add(g),h[$].add(g),h[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let G=0,$=T.length;G<$;++G){let L=T[G],X=L.start;for(let q=X,se=X+L.count;q<se;q+=3)x(i[q+0],i[q+1],i[q+2])}let U=new R,_=new R,C=new R,H=new R;function V(G){C.fromArray(s,3*G),H.copy(C);let $=c[G];U.copy($),U.sub(C.multiplyScalar(C.dot($))).normalize(),_.crossVectors(H,$);let L=_.dot(h[G])<0?-1:1;l[4*G]=U.x,l[4*G+1]=U.y,l[4*G+2]=U.z,l[4*G+3]=L}for(let G=0,$=T.length;G<$;++G){let L=T[G],X=L.start;for(let q=X,se=X+L.count;q<se;q+=3)V(i[q+0]),V(i[q+1]),V(i[q+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ke.fromBufferAttribute(e,t),Ke.normalize(),e.setXYZ(t,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let y=0;y<h;y++)u[f++]=c[p++]}return new yt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dl=new we,fi=new _i,er=new Ot,pl=new R,zi=new R,ki=new R,Hi=new R,Is=new R,tr=new R,ir=new oe,nr=new oe,rr=new oe,ml=new R,fl=new R,gl=new R,sr=new R,ar=new R,tt=class extends ht{constructor(e=new Xe,t=new Ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){tr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Is.fromBufferAttribute(d,e),a?tr.addScaledVector(Is,h):tr.addScaledVector(Is.sub(t),h))}t.add(tr)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),er.copy(i.boundingSphere),er.applyMatrix4(s),fi.copy(e.ray).recast(e.near),er.containsPoint(fi.origin)===!1&&(fi.intersectSphere(er,pl)===null||fi.origin.distanceToSquared(pl)>(e.far-e.near)**2))return;dl.copy(s).invert(),fi.copy(e.ray).applyMatrix4(dl),i.boundingBox!==null&&fi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,fi)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let m=u[f],y=a[m.materialIndex];for(let g=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));g<x;g+=3)n=or(this,y,e,i,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)n=or(this,a,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let m=u[f],y=a[m.materialIndex];for(let g=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));g<x;g+=3)n=or(this,y,e,i,c,h,d,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)n=or(this,a,e,i,c,h,d,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function or(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,zi),r.getVertexPosition(l,ki),r.getVertexPosition(c,Hi);let h=(function(d,u,p,f,v,m,y,g){let x;if(x=u.side===ot?f.intersectTriangle(y,m,v,!0,g):f.intersectTriangle(v,m,y,u.side===ai,g),x===null)return null;ar.copy(g),ar.applyMatrix4(d.matrixWorld);let T=p.ray.origin.distanceTo(ar);return T<p.near||T>p.far?null:{distance:T,point:ar.clone(),object:d}})(r,e,t,i,zi,ki,Hi,sr);if(h){n&&(ir.fromBufferAttribute(n,o),nr.fromBufferAttribute(n,l),rr.fromBufferAttribute(n,c),h.uv=Si.getInterpolation(sr,zi,ki,Hi,ir,nr,rr,new oe)),s&&(ir.fromBufferAttribute(s,o),nr.fromBufferAttribute(s,l),rr.fromBufferAttribute(s,c),h.uv1=Si.getInterpolation(sr,zi,ki,Hi,ir,nr,rr,new oe),h.uv2=h.uv1),a&&(ml.fromBufferAttribute(a,o),fl.fromBufferAttribute(a,l),gl.fromBufferAttribute(a,c),h.normal=Si.getInterpolation(sr,zi,ki,Hi,ml,fl,gl,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Si.getNormal(zi,ki,Hi,d.normal),h.face=d}return h}var li=class r extends Xe{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(v,m,y,g,x,T,U,_,C,H,V){let G=T/C,$=U/H,L=T/2,X=U/2,q=_/2,se=C+1,ge=H+1,ie=0,J=0,te=new R;for(let W=0;W<ge;W++){let Z=W*$-X;for(let de=0;de<se;de++){let E=de*G-L;te[v]=E*g,te[m]=Z*x,te[y]=q,c.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[y]=_>0?1:-1,h.push(te.x,te.y,te.z),d.push(de/C),d.push(1-W/H),ie+=1}}for(let W=0;W<H;W++)for(let Z=0;Z<C;Z++){let de=u+Z+se*W,E=u+Z+se*(W+1),w=u+(Z+1)+se*(W+1),F=u+(Z+1)+se*W;l.push(de,E,F),l.push(E,w,F),J+=6}o.addGroup(p,J,V),p+=J,u+=ie}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $i(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function lt(r){let e={};for(let t=0;t<r.length;t++){let i=$i(r[t]);for(let n in i)e[n]=i[n]}return e}function lc(r){return r.getRenderTarget()===null?r.outputColorSpace:Ne.workingColorSpace}var eh={clone:$i,merge:lt},Jt=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_n=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},at=class extends _n{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Zs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*xr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Zs*Math.atan(Math.tan(.5*xr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*xr*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gi=-90,ea=class extends ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new at(Gi,1,e,t);n.layers=this.layers,this.add(n);let s=new at(Gi,1,e,t);s.layers=this.layers,this.add(s);let a=new at(Gi,1,e,t);a.layers=this.layers,this.add(a);let o=new at(Gi,1,e,t);o.layers=this.layers,this.add(o);let l=new at(Gi,1,e,t);l.layers=this.layers,this.add(l);let c=new at(Gi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==wr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Lr=class extends xt{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Yi,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ta=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(vn("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===wi?Je:Ut),this.texture=new Lr(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new li(5,5,5),s=new Jt({name:"CubemapFromEquirect",uniforms:$i(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ot,blending:0});s.uniforms.tEquirect.value=t;let a=new tt(n,s),o=t.minFilter;return t.minFilter===yr&&(t.minFilter=Tt),new ea(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Ps=new R,th=new R,ih=new Te,Gt=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Ps.subVectors(i,t).cross(th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ps),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ih.getNormalMatrix(e),n=this.coplanarPoint(Ps).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Ot,lr=new R,en=class{constructor(e=new Gt,t=new Gt,i=new Gt,n=new Gt,s=new Gt,a=new Gt){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],f=n[9],v=n[10],m=n[11],y=n[12],g=n[13],x=n[14],T=n[15];if(i[0].setComponents(l-s,u-c,m-p,T-y).normalize(),i[1].setComponents(l+s,u+c,m+p,T+y).normalize(),i[2].setComponents(l+a,u+h,m+f,T+g).normalize(),i[3].setComponents(l-a,u-h,m-f,T-g).normalize(),i[4].setComponents(l-o,u-d,m-v,T-x).normalize(),t===Qi)i[5].setComponents(l+o,u+d,m+v,T+x).normalize();else{if(t!==wr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(lr.x=n.normal.x>0?e.max.x:e.min.x,lr.y=n.normal.y>0?e.max.y:e.min.y,lr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cc(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function nh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);s&&(r.deleteBuffer(s.buffer),i.delete(n))},update:function(n,s){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer(),p;if(r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(n,s));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,u=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&u.length===0&&r.bufferSubData(c,0,h),u.length!==0){for(let p=0,f=u.length;p<f;p++){let v=u[p];t?r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count):r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h.subarray(v.start,v.start+v.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,n,s),a.version=n.version}}}}var Dr=class r extends Xe{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],v=[],m=[];for(let y=0;y<h;y++){let g=y*u-a;for(let x=0;x<c;x++){let T=x*d-s;f.push(T,-g,0),v.push(0,0,1),m.push(x/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let g=0;g<o;g++){let x=g+c*y,T=g+c*(y+1),U=g+1+c*(y+1),_=g+1+c*y;p.push(x,T,_),p.push(T,U,_)}this.setIndex(p),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ee={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},pe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},It={basic:{uniforms:lt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:lt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:lt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:lt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:lt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:lt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:lt([pe.points,pe.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:lt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:lt([pe.common,pe.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:lt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:lt([pe.sprite,pe.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distanceRGBA:{uniforms:lt([pe.common,pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distanceRGBA_vert,fragmentShader:Ee.distanceRGBA_frag},shadow:{uniforms:lt([pe.lights,pe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};It.physical={uniforms:lt([It.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var cr={r:0,b:0,g:0};function rh(r,e,t,i,n,s,a){let o=new Ie(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(v,m){v.getRGB(cr,lc(r)),i.buffers.color.setClear(cr.r,cr.g,cr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,f(o,h)},render:function(v,m){let y=!1,g=m.isScene===!0?m.background:null;g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g===null?f(o,h):g&&g.isColor&&(f(g,1),y=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Kr)?(c===void 0&&(c=new tt(new li(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:$i(It.backgroundCube.uniforms),vertexShader:It.backgroundCube.vertexShader,fragmentShader:It.backgroundCube.fragmentShader,side:ot,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,U,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ne.getTransfer(g.colorSpace)!==Fe,d===g&&u===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new tt(new Dr(2,2),new Jt({name:"BackgroundMaterial",uniforms:$i(It.background.uniforms),vertexShader:It.background.vertexShader,fragmentShader:It.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(g.colorSpace)!==Fe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,p=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}}}function sh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function d(U){return i.isWebGL2?r.bindVertexArray(U):s.bindVertexArrayOES(U)}function u(U){return i.isWebGL2?r.deleteVertexArray(U):s.deleteVertexArrayOES(U)}function p(U){let _=[],C=[],H=[];for(let V=0;V<n;V++)_[V]=0,C[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:C,attributeDivisors:H,object:U,attributes:{},index:null}}function f(){let U=c.newAttributes;for(let _=0,C=U.length;_<C;_++)U[_]=0}function v(U){m(U,0)}function m(U,_){let C=c.newAttributes,H=c.enabledAttributes,V=c.attributeDivisors;C[U]=1,H[U]===0&&(r.enableVertexAttribArray(U),H[U]=1),V[U]!==_&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,_),V[U]=_)}function y(){let U=c.newAttributes,_=c.enabledAttributes;for(let C=0,H=_.length;C<H;C++)_[C]!==U[C]&&(r.disableVertexAttribArray(C),_[C]=0)}function g(U,_,C,H,V,G,$){$===!0?r.vertexAttribIPointer(U,_,C,V,G):r.vertexAttribPointer(U,_,C,H,V,G)}function x(){T(),h=!0,c!==l&&(c=l,d(c.object))}function T(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(U,_,C,H,V){let G=!1;if(a){let $=(function(L,X,q){let se=q.wireframe===!0,ge=o[L.id];ge===void 0&&(ge={},o[L.id]=ge);let ie=ge[X.id];ie===void 0&&(ie={},ge[X.id]=ie);let J=ie[se];return J===void 0&&(J=p(i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),ie[se]=J),J})(H,C,_);c!==$&&(c=$,d(c.object)),G=(function(L,X,q,se){let ge=c.attributes,ie=X.attributes,J=0,te=q.getAttributes();for(let W in te)if(te[W].location>=0){let Z=ge[W],de=ie[W];if(de===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),Z===void 0||Z.attribute!==de||de&&Z.data!==de.data)return!0;J++}return c.attributesNum!==J||c.index!==se})(U,H,C,V),G&&(function(L,X,q,se){let ge={},ie=X.attributes,J=0,te=q.getAttributes();for(let W in te)if(te[W].location>=0){let Z=ie[W];Z===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let de={};de.attribute=Z,Z&&Z.data&&(de.data=Z.data),ge[W]=de,J++}c.attributes=ge,c.attributesNum=J,c.index=se})(U,H,C,V)}else{let $=_.wireframe===!0;c.geometry===H.id&&c.program===C.id&&c.wireframe===$||(c.geometry=H.id,c.program=C.id,c.wireframe=$,G=!0)}V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,(function($,L,X,q){if(i.isWebGL2===!1&&($.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let se=q.attributes,ge=X.getAttributes(),ie=L.defaultAttributeValues;for(let J in ge){let te=ge[J];if(te.location>=0){let W=se[J];if(W===void 0&&(J==="instanceMatrix"&&$.instanceMatrix&&(W=$.instanceMatrix),J==="instanceColor"&&$.instanceColor&&(W=$.instanceColor)),W!==void 0){let Z=W.normalized,de=W.itemSize,E=t.get(W);if(E===void 0)continue;let w=E.buffer,F=E.type,Q=E.bytesPerElement,b=i.isWebGL2===!0&&(F===r.INT||F===r.UNSIGNED_INT||W.gpuType===Ql);if(W.isInterleavedBufferAttribute){let k=W.data,D=k.stride,A=W.offset;if(k.isInstancedInterleavedBuffer){for(let M=0;M<te.locationSize;M++)m(te.location+M,k.meshPerAttribute);$.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let M=0;M<te.locationSize;M++)v(te.location+M);r.bindBuffer(r.ARRAY_BUFFER,w);for(let M=0;M<te.locationSize;M++)g(te.location+M,de/te.locationSize,F,Z,D*Q,(A+de/te.locationSize*M)*Q,b)}else{if(W.isInstancedBufferAttribute){for(let k=0;k<te.locationSize;k++)m(te.location+k,W.meshPerAttribute);$.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let k=0;k<te.locationSize;k++)v(te.location+k);r.bindBuffer(r.ARRAY_BUFFER,w);for(let k=0;k<te.locationSize;k++)g(te.location+k,de/te.locationSize,F,Z,de*Q,de/te.locationSize*k*Q,b)}}else if(ie!==void 0){let Z=ie[J];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(te.location,Z);break;case 3:r.vertexAttrib3fv(te.location,Z);break;case 4:r.vertexAttrib4fv(te.location,Z);break;default:r.vertexAttrib1fv(te.location,Z)}}}}y()})(U,_,C,H),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))},reset:x,resetDefaultState:T,dispose:function(){x();for(let U in o){let _=o[U];for(let C in _){let H=_[C];for(let V in H)u(H[V].object),delete H[V];delete _[C]}delete o[U]}},releaseStatesOfGeometry:function(U){if(o[U.id]===void 0)return;let _=o[U.id];for(let C in _){let H=_[C];for(let V in H)u(H[V].object),delete H[V];delete _[C]}delete o[U.id]},releaseStatesOfProgram:function(U){for(let _ in o){let C=o[_];if(C[U.id]===void 0)continue;let H=C[U.id];for(let V in H)u(H[V].object),delete H[V];delete C[U.id]}},initAttributes:f,enableAttribute:v,disableUnusedAttributes:y}}function ah(r,e,t,i){let n=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function oh(r,e,t){let i;function n(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,x=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:g,floatFragmentTextures:x,floatVertexTextures:g&&x,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function lh(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Gt,o=new Te,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=u+4*f,y=d.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<m)&&(v=new Float32Array(m));for(let g=0,x=u;g!==f;++g,x+=4)a.copy(h[g]).applyMatrix4(y,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,g=4*y,x=m.clippingState||null;l.value=x,x=c(p,d,g,u);for(let T=0;T!==g;++T)x[T]=t[T];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function ch(r){let e=new WeakMap;function t(n,s){return s===Xs?n.mapping=Yi:s===js&&(n.mapping=Zi),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Xs||s===js){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new ta(a.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Or=class extends _n{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vl=[.125,.215,.35,.446,.526,.582],fn=20,Us=new Or,xl=new Ie,Ls=null,Ds=0,Os=0,vi=(1+Math.sqrt(5))/2,Wi=1/vi,yl=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,vi,Wi),new R(0,vi,-Wi),new R(Wi,0,vi),new R(-Wi,0,vi),new R(vi,Wi,0),new R(-vi,Wi,0)],Nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Ls=this._renderer.getRenderTarget(),Ds=this._renderer.getActiveCubeFace(),Os=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ls,Ds,Os),e.scissorTest=!1,hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ls=this._renderer.getRenderTarget(),Ds=this._renderer.getActiveCubeFace(),Os=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:bn,format:Pt,colorSpace:Xt,depthBuffer:!1},n=Al(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Al(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+vl.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=vl[u-a+4-1]:u===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,y=1+v,g=[m,m,y,m,y,y,m,m,y,y,m,y],x=6,T=6,U=3,_=2,C=1,H=new Float32Array(U*T*x),V=new Float32Array(_*T*x),G=new Float32Array(C*T*x);for(let L=0;L<x;L++){let X=L%3*2/3-1,q=L>2?0:-1,se=[X,q,0,X+2/3,q,0,X+2/3,q+1,0,X,q,0,X+2/3,q+1,0,X,q+1,0];H.set(se,U*T*L),V.set(g,_*T*L);let ge=[L,L,L,L,L,L];G.set(ge,C*T*L)}let $=new Xe;$.setAttribute("position",new yt(H,U)),$.setAttribute("uv",new yt(V,_)),$.setAttribute("faceIndex",new yt(G,C)),o.push($),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(fn),h=new R(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:fn,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Us)}_sceneToCubeUV(e,t,i,n){let s=new at(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(xl),l.toneMapping=ri,l.autoClear=!1;let d=new Ir({name:"PMREM.Background",side:ot,depthWrite:!1,depthTest:!1}),u=new tt(new li,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(xl),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let y=this._cubeSize;hr(n,m*y,v>2?y:0,y,y),l.setRenderTarget(n),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Yi||e.mapping===Zi;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;hr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Us)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let s=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=yl[(n-1)%yl.length];this._blur(e,n-1,n,s,a)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new tt(this._lodPlanes[n],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):fn;v>fn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],y=0;for(let T=0;T<fn;++T){let U=T/f,_=Math.exp(-U*U/2);m.push(_),T===0?y+=_:T<v&&(y+=2*_)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-i;let x=this._sizeLods[n];hr(t,3*x*(n>g-4?n-g+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Us)}};function Al(r,e,t){let i=new jt(r,e,t);return i.texture.mapping=Kr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Sl(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ml(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function hh(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Xs||s===js,o=s===Yi||s===Zi;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new Nr(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let u=0;u<d;u++)c[u]!==void 0&&h++;return h===d})(l)){t===null&&(t=new Nr(r));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function uh(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function dh(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let m=0,y=v.length;m<y;m+=3){let g=v[m+0],x=v[m+1],T=v[m+2];c.push(g,x,x,T,T,g)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let m=0,y=v.length/3-1;m<y;m+=3){let g=m+0,x=m+1,T=m+2;c.push(g,x,x,T,T,g)}}}let p=new(ac(c)?Ur:Pr)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function ph(r,e,t,i){let n=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,u;if(n)d=r,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}}}function mh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function fh(r,e){return r[0]-e[0]}function gh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function vh(r,e,t){let i={},n=new Float32Array(8),s=new WeakMap,a=new Ve,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,f=s.get(c);if(f===void 0||f.count!==p){let X=function(){$.dispose(),s.delete(c),c.removeEventListener("dispose",X)};f!==void 0&&f.texture.dispose();let y=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,T=c.morphAttributes.position||[],U=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],C=0;y===!0&&(C=1),g===!0&&(C=2),x===!0&&(C=3);let H=c.attributes.position.count*C,V=1;H>e.maxTextureSize&&(V=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);let G=new Float32Array(H*V*4*p),$=new Rr(G,H,V,p);$.type=ni,$.needsUpdate=!0;let L=4*C;for(let q=0;q<p;q++){let se=T[q],ge=U[q],ie=_[q],J=H*V*4*q;for(let te=0;te<se.count;te++){let W=te*L;y===!0&&(a.fromBufferAttribute(se,te),G[J+W+0]=a.x,G[J+W+1]=a.y,G[J+W+2]=a.z,G[J+W+3]=0),g===!0&&(a.fromBufferAttribute(ge,te),G[J+W+4]=a.x,G[J+W+5]=a.y,G[J+W+6]=a.z,G[J+W+7]=0),x===!0&&(a.fromBufferAttribute(ie,te),G[J+W+8]=a.x,G[J+W+9]=a.y,G[J+W+10]=a.z,G[J+W+11]=ie.itemSize===4?a.w:1)}}f={count:p,texture:$,size:new oe(H,V)},s.set(c,f),c.addEventListener("dispose",X)}let v=0;for(let y=0;y<d.length;y++)v+=d[y];let m=c.morphTargetsRelative?1:1-v;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let u=d===void 0?0:d.length,p=i[c.id];if(p===void 0||p.length!==u){p=[];for(let g=0;g<u;g++)p[g]=[g,0];i[c.id]=p}for(let g=0;g<u;g++){let x=p[g];x[0]=g,x[1]=d[g]}p.sort(gh);for(let g=0;g<8;g++)g<u&&p[g][1]?(o[g][0]=p[g][0],o[g][1]=p[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(fh);let f=c.morphAttributes.position,v=c.morphAttributes.normal,m=0;for(let g=0;g<8;g++){let x=o[g],T=x[0],U=x[1];T!==Number.MAX_SAFE_INTEGER&&U?(f&&c.getAttribute("morphTarget"+g)!==f[T]&&c.setAttribute("morphTarget"+g,f[T]),v&&c.getAttribute("morphNormal"+g)!==v[T]&&c.setAttribute("morphNormal"+g,v[T]),n[g]=U,m+=U):(f&&c.hasAttribute("morphTarget"+g)===!0&&c.deleteAttribute("morphTarget"+g),v&&c.hasAttribute("morphNormal"+g)===!0&&c.deleteAttribute("morphNormal"+g),n[g]=0)}let y=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function xh(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var Br=class extends xt{constructor(e,t,i,n,s,a,o,l,c,h){if((h=h!==void 0?h:Ei)!==Ei&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ei&&(i=ii),i===void 0&&h===Ki&&(i=bi),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ct,this.minFilter=l!==void 0?l:ct,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hc=new xt,uc=new Br(1,1);uc.compareFunction=515;var dc=new Rr,pc=new $s,mc=new Lr,bl=[],El=[],wl=new Float32Array(16),_l=new Float32Array(9),Tl=new Float32Array(4);function an(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=bl[n];if(s===void 0&&(s=new Float32Array(n),bl[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Ye(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Ze(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function $r(r,e){let t=El[e];t===void 0&&(t=new Int32Array(e),El[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function yh(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ah(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ye(t,e))return;r.uniform2fv(this.addr,e),Ze(t,e)}}function Sh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ye(t,e))return;r.uniform3fv(this.addr,e),Ze(t,e)}}function Mh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ye(t,e))return;r.uniform4fv(this.addr,e),Ze(t,e)}}function bh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ye(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ze(t,e)}else{if(Ye(t,i))return;Tl.set(i),r.uniformMatrix2fv(this.addr,!1,Tl),Ze(t,i)}}function Eh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ye(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ze(t,e)}else{if(Ye(t,i))return;_l.set(i),r.uniformMatrix3fv(this.addr,!1,_l),Ze(t,i)}}function wh(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ye(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ze(t,e)}else{if(Ye(t,i))return;wl.set(i),r.uniformMatrix4fv(this.addr,!1,wl),Ze(t,i)}}function _h(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Th(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ye(t,e))return;r.uniform2iv(this.addr,e),Ze(t,e)}}function Rh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ye(t,e))return;r.uniform3iv(this.addr,e),Ze(t,e)}}function Ch(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ye(t,e))return;r.uniform4iv(this.addr,e),Ze(t,e)}}function Ih(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ph(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ye(t,e))return;r.uniform2uiv(this.addr,e),Ze(t,e)}}function Uh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ye(t,e))return;r.uniform3uiv(this.addr,e),Ze(t,e)}}function Lh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ye(t,e))return;r.uniform4uiv(this.addr,e),Ze(t,e)}}function Dh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s=this.type===r.SAMPLER_2D_SHADOW?uc:hc;t.setTexture2D(e||s,n)}function Oh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||pc,n)}function Nh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||mc,n)}function Bh(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||dc,n)}function Vh(r,e){r.uniform1fv(this.addr,e)}function Fh(r,e){let t=an(e,this.size,2);r.uniform2fv(this.addr,t)}function zh(r,e){let t=an(e,this.size,3);r.uniform3fv(this.addr,t)}function kh(r,e){let t=an(e,this.size,4);r.uniform4fv(this.addr,t)}function Hh(r,e){let t=an(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Gh(r,e){let t=an(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Wh(r,e){let t=an(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function qh(r,e){r.uniform1iv(this.addr,e)}function Xh(r,e){r.uniform2iv(this.addr,e)}function jh(r,e){r.uniform3iv(this.addr,e)}function Jh(r,e){r.uniform4iv(this.addr,e)}function Yh(r,e){r.uniform1uiv(this.addr,e)}function Zh(r,e){r.uniform2uiv(this.addr,e)}function Kh(r,e){r.uniform3uiv(this.addr,e)}function Qh(r,e){r.uniform4uiv(this.addr,e)}function $h(r,e,t){let i=this.cache,n=e.length,s=$r(t,n);Ye(i,s)||(r.uniform1iv(this.addr,s),Ze(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||hc,s[a])}function eu(r,e,t){let i=this.cache,n=e.length,s=$r(t,n);Ye(i,s)||(r.uniform1iv(this.addr,s),Ze(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||pc,s[a])}function tu(r,e,t){let i=this.cache,n=e.length,s=$r(t,n);Ye(i,s)||(r.uniform1iv(this.addr,s),Ze(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||mc,s[a])}function iu(r,e,t){let i=this.cache,n=e.length,s=$r(t,n);Ye(i,s)||(r.uniform1iv(this.addr,s),Ze(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||dc,s[a])}var ia=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return yh;case 35664:return Ah;case 35665:return Sh;case 35666:return Mh;case 35674:return bh;case 35675:return Eh;case 35676:return wh;case 5124:case 35670:return _h;case 35667:case 35671:return Th;case 35668:case 35672:return Rh;case 35669:case 35673:return Ch;case 5125:return Ih;case 36294:return Ph;case 36295:return Uh;case 36296:return Lh;case 35678:case 36198:case 36298:case 36306:case 35682:return Dh;case 35679:case 36299:case 36307:return Oh;case 35680:case 36300:case 36308:case 36293:return Nh;case 36289:case 36303:case 36311:case 36292:return Bh}})(t.type)}},na=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Vh;case 35664:return Fh;case 35665:return zh;case 35666:return kh;case 35674:return Hh;case 35675:return Gh;case 35676:return Wh;case 5124:case 35670:return qh;case 35667:case 35671:return Xh;case 35668:case 35672:return jh;case 35669:case 35673:return Jh;case 5125:return Yh;case 36294:return Zh;case 36295:return Kh;case 36296:return Qh;case 35678:case 36198:case 36298:case 36306:case 35682:return $h;case 35679:case 36299:case 36307:return eu;case 35680:case 36300:case 36308:case 36293:return tu;case 36289:case 36303:case 36311:case 36292:return iu}})(t.type)}},ra=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Ns=/(\w+)(\])?(\[|\.)?/g;function Rl(r,e){r.seq.push(e),r.map[e.id]=e}function nu(r,e,t){let i=r.name,n=i.length;for(Ns.lastIndex=0;;){let s=Ns.exec(i),a=Ns.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){Rl(t,c===void 0?new ia(o,r,e):new na(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ra(o),Rl(t,h)),t=h}}}var Ji=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);nu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Cl(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var ru=37297,su=0;function Il(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function au(r,e){let t=(function(i){let n=Ne.getPrimaries(Ne.workingColorSpace),s=Ne.getPrimaries(i),a;switch(n===s?a="":n===Er&&s===br?a="LinearDisplayP3ToLinearSRGB":n===br&&s===Er&&(a="LinearSRGBToLinearDisplayP3"),i){case Xt:case Qr:return[a,"LinearTransferOETF"];case Je:case Za:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ou(r,e){let t;switch(e){case Pc:t="Linear";break;case Uc:t="Reinhard";break;case Lc:t="OptimizedCineon";break;case Dc:t="ACESFilmic";break;case Nc:t="AgX";break;case Oc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function qi(r){return r!==""}function Pl(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ul(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lu=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(r){return r.replace(lu,hu)}var cu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hu(r,e){let t=Ee[e];if(t===void 0){let i=cu.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return sa(t)}var uu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ll(r){return r.replace(uu,du)}function du(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Dl(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pu(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(L){let X="SHADOWMAP_TYPE_BASIC";return L.shadowMapType===Yl?X="SHADOWMAP_TYPE_PCF":L.shadowMapType===Ja?X="SHADOWMAP_TYPE_PCF_SOFT":L.shadowMapType===Ht&&(X="SHADOWMAP_TYPE_VSM"),X})(t),c=(function(L){let X="ENVMAP_TYPE_CUBE";if(L.envMap)switch(L.envMapMode){case Yi:case Zi:X="ENVMAP_TYPE_CUBE";break;case Kr:X="ENVMAP_TYPE_CUBE_UV"}return X})(t),h=(function(L){let X="ENVMAP_MODE_REFLECTION";return L.envMap&&L.envMapMode===Zi&&(X="ENVMAP_MODE_REFRACTION"),X})(t),d=(function(L){let X="ENVMAP_BLENDING_NONE";if(L.envMap)switch(L.combine){case Zl:X="ENVMAP_BLENDING_MULTIPLY";break;case Cc:X="ENVMAP_BLENDING_MIX";break;case Ic:X="ENVMAP_BLENDING_ADD"}return X})(t),u=(function(L){let X=L.envMapCubeUVHeight;if(X===null)return null;let q=Math.log2(X)-2,se=1/X;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:se,maxMip:q}})(t),p=t.isWebGL2?"":(function(L){return[L.extensionDerivatives||L.envMapCubeUVHeight||L.bumpMap||L.normalMapTangentSpace||L.clearcoatNormalMap||L.flatShading||L.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(L.extensionFragDepth||L.logarithmicDepthBuffer)&&L.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",L.extensionDrawBuffers&&L.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(L.extensionShaderTextureLOD||L.envMap||L.transmission)&&L.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qi).join(`
`)})(t),f=(function(L){return[L.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qi).join(`
`)})(t),v=(function(L){let X=[];for(let q in L){let se=L[q];se!==!1&&X.push("#define "+q+" "+se)}return X.join(`
`)})(s),m=n.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qi).join(`
`),y.length>0&&(y+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qi).join(`
`),g.length>0&&(g+=`
`)):(y=[Dl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qi).join(`
`),g=[p,Dl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ee.tonemapping_pars_fragment:"",t.toneMapping!==ri?ou("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,au("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qi).join(`
`)),a=sa(a),a=Pl(a,t),a=Ul(a,t),o=sa(o),o=Pl(o,t),o=Ul(o,t),a=Ll(a),o=Ll(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===$o?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+y+a,U=x+g+o,_=Cl(n,n.VERTEX_SHADER,T),C=Cl(n,n.FRAGMENT_SHADER,U);function H(L){if(r.debug.checkShaderErrors){let X=n.getProgramInfoLog(m).trim(),q=n.getShaderInfoLog(_).trim(),se=n.getShaderInfoLog(C).trim(),ge=!0,ie=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(ge=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,_,C);else{let J=Il(n,_,"vertex"),te=Il(n,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+X+`
`+J+`
`+te)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):q!==""&&se!==""||(ie=!1);ie&&(L.diagnostics={runnable:ge,programLog:X,vertexShader:{log:q,prefix:y},fragmentShader:{log:se,prefix:g}})}n.deleteShader(_),n.deleteShader(C),V=new Ji(n,m),G=(function(X,q){let se={},ge=X.getProgramParameter(q,X.ACTIVE_ATTRIBUTES);for(let ie=0;ie<ge;ie++){let J=X.getActiveAttrib(q,ie),te=J.name,W=1;J.type===X.FLOAT_MAT2&&(W=2),J.type===X.FLOAT_MAT3&&(W=3),J.type===X.FLOAT_MAT4&&(W=4),se[te]={type:J.type,location:X.getAttribLocation(q,te),locationSize:W}}return se})(n,m)}let V,G;n.attachShader(m,_),n.attachShader(m,C),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return V===void 0&&H(this),V},this.getAttributes=function(){return G===void 0&&H(this),G};let $=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=n.getProgramParameter(m,ru)),$},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=su++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=C,this}var mu=0,aa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new oa(e),t.set(e,i)),i}},oa=class{constructor(e){this.id=mu++,this.code=e,this.usedTimes=0}};function fu(r,e,t,i,n,s,a){let o=new wn,l=new aa,c=[],h=n.isWebGL2,d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,y,g,x,T){let U=x.fog,_=T.geometry,C=m.isMeshStandardMaterial?x.environment:null,H=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),V=H&&H.mapping===Kr?H.image.height:null,G=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let $=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,L=$!==void 0?$.length:0,X,q,se,ge,ie=0;if(_.morphAttributes.position!==void 0&&(ie=1),_.morphAttributes.normal!==void 0&&(ie=2),_.morphAttributes.color!==void 0&&(ie=3),G){let it=It[G];X=it.vertexShader,q=it.fragmentShader}else X=m.vertexShader,q=m.fragmentShader,l.update(m),se=l.getVertexShaderID(m),ge=l.getFragmentShaderID(m);let J=r.getRenderTarget(),te=T.isInstancedMesh===!0,W=T.isBatchedMesh===!0,Z=!!m.map,de=!!m.matcap,E=!!H,w=!!m.aoMap,F=!!m.lightMap,Q=!!m.bumpMap,b=!!m.normalMap,k=!!m.displacementMap,D=!!m.emissiveMap,A=!!m.metalnessMap,M=!!m.roughnessMap,P=m.anisotropy>0,O=m.clearcoat>0,S=m.iridescence>0,z=m.sheen>0,B=m.transmission>0,N=P&&!!m.anisotropyMap,Y=O&&!!m.clearcoatMap,he=O&&!!m.clearcoatNormalMap,re=O&&!!m.clearcoatRoughnessMap,le=S&&!!m.iridescenceMap,me=S&&!!m.iridescenceThicknessMap,ue=z&&!!m.sheenColorMap,ce=z&&!!m.sheenRoughnessMap,Ae=!!m.specularMap,Oe=!!m.specularColorMap,ve=!!m.specularIntensityMap,xe=B&&!!m.transmissionMap,ye=B&&!!m.thicknessMap,Be=!!m.gradientMap,We=!!m.alphaMap,Yt=m.alphaTest>0,Qe=!!m.alphaHash,$e=!!m.extensions,Zt=!!_.attributes.uv1,K=!!_.attributes.uv2,Fn=!!_.attributes.uv3,on=ri;return m.toneMapped&&(J!==null&&J.isXRRenderTarget!==!0||(on=r.toneMapping)),{isWebGL2:h,shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:q,defines:m.defines,customVertexShaderID:se,customFragmentShaderID:ge,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:W,instancing:te,instancingColor:te&&T.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Xt,map:Z,matcap:de,envMap:E,envMapMode:E&&H.mapping,envMapCubeUVHeight:V,aoMap:w,lightMap:F,bumpMap:Q,normalMap:b,displacementMap:u&&k,emissiveMap:D,normalMapObjectSpace:b&&m.normalMapType===1,normalMapTangentSpace:b&&m.normalMapType===0,metalnessMap:A,roughnessMap:M,anisotropy:P,anisotropyMap:N,clearcoat:O,clearcoatMap:Y,clearcoatNormalMap:he,clearcoatRoughnessMap:re,iridescence:S,iridescenceMap:le,iridescenceThicknessMap:me,sheen:z,sheenColorMap:ue,sheenRoughnessMap:ce,specularMap:Ae,specularColorMap:Oe,specularIntensityMap:ve,transmission:B,transmissionMap:xe,thicknessMap:ye,gradientMap:Be,opaque:m.transparent===!1&&m.blending===1,alphaMap:We,alphaTest:Yt,alphaHash:Qe,combine:m.combine,mapUv:Z&&v(m.map.channel),aoMapUv:w&&v(m.aoMap.channel),lightMapUv:F&&v(m.lightMap.channel),bumpMapUv:Q&&v(m.bumpMap.channel),normalMapUv:b&&v(m.normalMap.channel),displacementMapUv:k&&v(m.displacementMap.channel),emissiveMapUv:D&&v(m.emissiveMap.channel),metalnessMapUv:A&&v(m.metalnessMap.channel),roughnessMapUv:M&&v(m.roughnessMap.channel),anisotropyMapUv:N&&v(m.anisotropyMap.channel),clearcoatMapUv:Y&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ce&&v(m.sheenRoughnessMap.channel),specularMapUv:Ae&&v(m.specularMap.channel),specularColorMapUv:Oe&&v(m.specularColorMap.channel),specularIntensityMapUv:ve&&v(m.specularIntensityMap.channel),transmissionMapUv:xe&&v(m.transmissionMap.channel),thicknessMapUv:ye&&v(m.thicknessMap.channel),alphaMapUv:We&&v(m.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(b||P),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,vertexUv1s:Zt,vertexUv2s:K,vertexUv3s:Fn,pointsUvs:T.isPoints===!0&&!!_.attributes.uv&&(Z||We),fog:!!U,useFog:m.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:T.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:on,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Z&&m.map.isVideoTexture===!0&&Ne.getTransfer(m.map.colorSpace)===Fe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===ot,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:$e&&m.extensions.derivatives===!0,extensionFragDepth:$e&&m.extensions.fragDepth===!0,extensionDrawBuffers:$e&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:$e&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:$e&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)y.push(g),y.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)})(y,m),(function(g,x){o.disableAll(),x.isWebGL2&&o.enable(0),x.supportsVertexTextures&&o.enable(1),x.instancing&&o.enable(2),x.instancingColor&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.skinning&&o.enable(4),x.morphTargets&&o.enable(5),x.morphNormals&&o.enable(6),x.morphColors&&o.enable(7),x.premultipliedAlpha&&o.enable(8),x.shadowMapEnabled&&o.enable(9),x.useLegacyLights&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),g.push(o.mask)})(y,m),y.push(r.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=f[m.type],g;if(y){let x=It[y];g=eh.clone(x.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,y){let g;for(let x=0,T=c.length;x<T;x++){let U=c[x];if(U.cacheKey===y){g=U,++g.usedTimes;break}}return g===void 0&&(g=new pu(r,y,m,s),c.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function gu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function vu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ol(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Nl(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||vu),i.length>1&&i.sort(o||Ol),n.length>1&&n.sort(o||Ol)}}}function xu(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new Nl,r.set(e,[n])):t>=i.length?(n=new Nl,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function yu(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ie};break;case"SpotLight":t={position:new R,direction:new R,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new R,halfWidth:new R,halfHeight:new R}}return r[e.id]=t,t}}}var Au=0;function Su(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Mu(r,e){let t=new yu,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,a=new we,o=new we;return{setup:function(l,c){let h=0,d=0,u=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let p=0,f=0,v=0,m=0,y=0,g=0,x=0,T=0,U=0,_=0,C=0;l.sort(Su);let H=c===!0?Math.PI:1;for(let G=0,$=l.length;G<$;G++){let L=l[G],X=L.color,q=L.intensity,se=L.distance,ge=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=X.r*q*H,d+=X.g*q*H,u+=X.b*q*H;else if(L.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(L.sh.coefficients[ie],q);C++}else if(L.isDirectionalLight){let ie=t.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity*H),L.castShadow){let J=L.shadow,te=i.get(L);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=ge,n.directionalShadowMatrix[p]=L.shadow.matrix,g++}n.directional[p]=ie,p++}else if(L.isSpotLight){let ie=t.get(L);ie.position.setFromMatrixPosition(L.matrixWorld),ie.color.copy(X).multiplyScalar(q*H),ie.distance=se,ie.coneCos=Math.cos(L.angle),ie.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ie.decay=L.decay,n.spot[v]=ie;let J=L.shadow;if(L.map&&(n.spotLightMap[U]=L.map,U++,J.updateMatrices(L),L.castShadow&&_++),n.spotLightMatrix[v]=J.matrix,L.castShadow){let te=i.get(L);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=ge,T++}v++}else if(L.isRectAreaLight){let ie=t.get(L);ie.color.copy(X).multiplyScalar(q),ie.halfWidth.set(.5*L.width,0,0),ie.halfHeight.set(0,.5*L.height,0),n.rectArea[m]=ie,m++}else if(L.isPointLight){let ie=t.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity*H),ie.distance=L.distance,ie.decay=L.decay,L.castShadow){let J=L.shadow,te=i.get(L);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,n.pointShadow[f]=te,n.pointShadowMap[f]=ge,n.pointShadowMatrix[f]=L.shadow.matrix,x++}n.point[f]=ie,f++}else if(L.isHemisphereLight){let ie=t.get(L);ie.skyColor.copy(L.color).multiplyScalar(q*H),ie.groundColor.copy(L.groundColor).multiplyScalar(q*H),n.hemi[y]=ie,y++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let V=n.hash;V.directionalLength===p&&V.pointLength===f&&V.spotLength===v&&V.rectAreaLength===m&&V.hemiLength===y&&V.numDirectionalShadows===g&&V.numPointShadows===x&&V.numSpotShadows===T&&V.numSpotMaps===U&&V.numLightProbes===C||(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=f,n.hemi.length=y,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=T+U-_,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,V.directionalLength=p,V.pointLength=f,V.spotLength=v,V.rectAreaLength=m,V.hemiLength=y,V.numDirectionalShadows=g,V.numPointShadows=x,V.numSpotShadows=T,V.numSpotMaps=U,V.numLightProbes=C,n.version=Au++)},setupView:function(l,c){let h=0,d=0,u=0,p=0,f=0,v=c.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let g=l[m];if(g.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),h++}else if(g.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),u++}else if(g.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(v),o.identity(),a.copy(g.matrixWorld),a.premultiply(v),o.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(g.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(v),d++}else if(g.isHemisphereLight){let x=n.hemi[f];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(v),f++}}},state:n}}function Bl(r,e){let t=new Mu(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){n.push(s)}}}function bu(r,e){let t=new WeakMap;return{get:function(i,n=0){let s=t.get(i),a;return s===void 0?(a=new Bl(r,e),t.set(i,[a])):n>=s.length?(a=new Bl(r,e),s.push(a)):a=s[n],a},dispose:function(){t=new WeakMap}}}var la=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eu(r,e,t){let i=new en,n=new oe,s=new oe,a=new Ve,o=new la({depthPacking:3201}),l=new ca,c={},h=t.maxTextureSize,d={[ai]:ot,[ot]:ai,2:2},u=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Xe;f.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let y=this.type;function g(_,C){let H=e.update(v);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new jt(n.x,n.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,r.setRenderTarget(_.mapPass),r.clear(),r.renderBufferDirect(C,null,H,u,v,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,r.setRenderTarget(_.map),r.clear(),r.renderBufferDirect(C,null,H,p,v,null)}function x(_,C,H,V){let G=null,$=H.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if($!==void 0)G=$;else if(G=H.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let L=G.uuid,X=C.uuid,q=c[L];q===void 0&&(q={},c[L]=q);let se=q[X];se===void 0&&(se=G.clone(),q[X]=se,C.addEventListener("dispose",U)),G=se}return G.visible=C.visible,G.wireframe=C.wireframe,G.side=V===Ht?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:d[C.side],G.alphaMap=C.alphaMap,G.alphaTest=C.alphaTest,G.map=C.map,G.clipShadows=C.clipShadows,G.clippingPlanes=C.clippingPlanes,G.clipIntersection=C.clipIntersection,G.displacementMap=C.displacementMap,G.displacementScale=C.displacementScale,G.displacementBias=C.displacementBias,G.wireframeLinewidth=C.wireframeLinewidth,G.linewidth=C.linewidth,H.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(r.properties.get(G).light=H),G}function T(_,C,H,V,G){if(_.visible===!1)return;if(_.layers.test(C.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&G===Ht)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld);let L=e.update(_),X=_.material;if(Array.isArray(X)){let q=L.groups;for(let se=0,ge=q.length;se<ge;se++){let ie=q[se],J=X[ie.materialIndex];if(J&&J.visible){let te=x(_,J,V,G);_.onBeforeShadow(r,_,C,H,L,te,ie),r.renderBufferDirect(H,null,L,te,_,ie),_.onAfterShadow(r,_,C,H,L,te,ie)}}}else if(X.visible){let q=x(_,X,V,G);_.onBeforeShadow(r,_,C,H,L,q,null),r.renderBufferDirect(H,null,L,q,_,null),_.onAfterShadow(r,_,C,H,L,q,null)}}let $=_.children;for(let L=0,X=$.length;L<X;L++)T($[L],C,H,V,G)}function U(_){_.target.removeEventListener("dispose",U);for(let C in c){let H=c[C],V=_.target.uuid;V in H&&(H[V].dispose(),delete H[V])}}this.render=function(_,C,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let V=r.getRenderTarget(),G=r.getActiveCubeFace(),$=r.getActiveMipmapLevel(),L=r.state;L.setBlending(0),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let X=y!==Ht&&this.type===Ht,q=y===Ht&&this.type!==Ht;for(let se=0,ge=_.length;se<ge;se++){let ie=_[se],J=ie.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;n.copy(J.mapSize);let te=J.getFrameExtents();if(n.multiply(te),s.copy(J.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/te.x),n.x=s.x*te.x,J.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/te.y),n.y=s.y*te.y,J.mapSize.y=s.y)),J.map===null||X===!0||q===!0){let Z=this.type!==Ht?{minFilter:ct,magFilter:ct}:{};J.map!==null&&J.map.dispose(),J.map=new jt(n.x,n.y,Z),J.map.texture.name=ie.name+".shadowMap",J.camera.updateProjectionMatrix()}r.setRenderTarget(J.map),r.clear();let W=J.getViewportCount();for(let Z=0;Z<W;Z++){let de=J.getViewport(Z);a.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),L.viewport(a),J.updateMatrices(ie,Z),i=J.getFrustum(),T(C,H,J.camera,ie,this.type)}J.isPointLightShadow!==!0&&this.type===Ht&&g(J,H),J.needsUpdate=!1}y=this.type,m.needsUpdate=!1,r.setRenderTarget(V,G,$)}}function wu(r,e,t){let i=t.isWebGL2,n=new function(){let S=!1,z=new Ve,B=null,N=new Ve(0,0,0,0);return{setMask:function(Y){B===Y||S||(r.colorMask(Y,Y,Y,Y),B=Y)},setLocked:function(Y){S=Y},setClear:function(Y,he,re,le,me){me===!0&&(Y*=le,he*=le,re*=le),z.set(Y,he,re,le),N.equals(z)===!1&&(r.clearColor(Y,he,re,le),N.copy(z))},reset:function(){S=!1,B=null,N.set(-1,0,0,0)}}},s=new function(){let S=!1,z=null,B=null,N=null;return{setTest:function(Y){Y?Q(r.DEPTH_TEST):b(r.DEPTH_TEST)},setMask:function(Y){z===Y||S||(r.depthMask(Y),z=Y)},setFunc:function(Y){if(B!==Y){switch(Y){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}B=Y}},setLocked:function(Y){S=Y},setClear:function(Y){N!==Y&&(r.clearDepth(Y),N=Y)},reset:function(){S=!1,z=null,B=null,N=null}}},a=new function(){let S=!1,z=null,B=null,N=null,Y=null,he=null,re=null,le=null,me=null;return{setTest:function(ue){S||(ue?Q(r.STENCIL_TEST):b(r.STENCIL_TEST))},setMask:function(ue){z===ue||S||(r.stencilMask(ue),z=ue)},setFunc:function(ue,ce,Ae){B===ue&&N===ce&&Y===Ae||(r.stencilFunc(ue,ce,Ae),B=ue,N=ce,Y=Ae)},setOp:function(ue,ce,Ae){he===ue&&re===ce&&le===Ae||(r.stencilOp(ue,ce,Ae),he=ue,re=ce,le=Ae)},setLocked:function(ue){S=ue},setClear:function(ue){me!==ue&&(r.clearStencil(ue),me=ue)},reset:function(){S=!1,z=null,B=null,N=null,Y=null,he=null,re=null,le=null,me=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,u=[],p=null,f=!1,v=null,m=null,y=null,g=null,x=null,T=null,U=null,_=new Ie(0,0,0),C=0,H=!1,V=null,G=null,$=null,L=null,X=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,ge=0,ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(ie)[1]),se=ge>=1):ie.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),se=ge>=2);let J=null,te={},W=r.getParameter(r.SCISSOR_BOX),Z=r.getParameter(r.VIEWPORT),de=new Ve().fromArray(W),E=new Ve().fromArray(Z);function w(S,z,B,N){let Y=new Uint8Array(4),he=r.createTexture();r.bindTexture(S,he),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let re=0;re<B;re++)!i||S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY?r.texImage2D(z+re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Y):r.texImage3D(z,0,r.RGBA,1,1,N,0,r.RGBA,r.UNSIGNED_BYTE,Y);return he}let F={};function Q(S){c[S]!==!0&&(r.enable(S),c[S]=!0)}function b(S){c[S]!==!1&&(r.disable(S),c[S]=!1)}F[r.TEXTURE_2D]=w(r.TEXTURE_2D,r.TEXTURE_2D,1),F[r.TEXTURE_CUBE_MAP]=w(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(F[r.TEXTURE_2D_ARRAY]=w(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),F[r.TEXTURE_3D]=w(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Q(r.DEPTH_TEST),s.setFunc(3),M(!1),P(1),Q(r.CULL_FACE),A(0);let k={[xi]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)k[103]=r.MIN,k[104]=r.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(k[103]=S.MIN_EXT,k[104]=S.MAX_EXT)}let D={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ws]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[qs]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function A(S,z,B,N,Y,he,re,le,me,ue){if(S!==0){if(f===!1&&(Q(r.BLEND),f=!0),S===5)Y=Y||z,he=he||B,re=re||N,z===m&&Y===x||(r.blendEquationSeparate(k[z],k[Y]),m=z,x=Y),B===y&&N===g&&he===T&&re===U||(r.blendFuncSeparate(D[B],D[N],D[he],D[re]),y=B,g=N,T=he,U=re),le.equals(_)!==!1&&me===C||(r.blendColor(le.r,le.g,le.b,me),_.copy(le),C=me),v=S,H=!1;else if(S!==v||ue!==H){if(m===xi&&x===xi||(r.blendEquation(r.FUNC_ADD),m=xi,x=xi),ue)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}y=null,g=null,T=null,U=null,_.set(0,0,0),C=0,v=S,H=ue}}else f===!0&&(b(r.BLEND),f=!1)}function M(S){V!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),V=S)}function P(S){S!==0?(Q(r.CULL_FACE),S!==G&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):b(r.CULL_FACE),G=S}function O(S,z,B){S?(Q(r.POLYGON_OFFSET_FILL),L===z&&X===B||(r.polygonOffset(z,B),L=z,X=B)):b(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:s,stencil:a},enable:Q,disable:b,bindFramebuffer:function(S,z){return h[S]!==z&&(r.bindFramebuffer(S,z),h[S]=z,i&&(S===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=z),S===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=z)),!0)},drawBuffers:function(S,z){let B=u,N=!1;if(S)if(B=d.get(z),B===void 0&&(B=[],d.set(z,B)),S.isWebGLMultipleRenderTargets){let Y=S.texture;if(B.length!==Y.length||B[0]!==r.COLOR_ATTACHMENT0){for(let he=0,re=Y.length;he<re;he++)B[he]=r.COLOR_ATTACHMENT0+he;B.length=Y.length,N=!0}}else B[0]!==r.COLOR_ATTACHMENT0&&(B[0]=r.COLOR_ATTACHMENT0,N=!0);else B[0]!==r.BACK&&(B[0]=r.BACK,N=!0);N&&(t.isWebGL2?r.drawBuffers(B):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(B))},useProgram:function(S){return p!==S&&(r.useProgram(S),p=S,!0)},setBlending:A,setMaterial:function(S,z){S.side===2?b(r.CULL_FACE):Q(r.CULL_FACE);let B=S.side===ot;z&&(B=!B),M(B),S.blending===1&&S.transparent===!1?A(0):A(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),s.setFunc(S.depthFunc),s.setTest(S.depthTest),s.setMask(S.depthWrite),n.setMask(S.colorWrite);let N=S.stencilWrite;a.setTest(N),N&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),O(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):b(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:M,setCullFace:P,setLineWidth:function(S){S!==$&&(se&&r.lineWidth(S),$=S)},setPolygonOffset:O,setScissorTest:function(S){S?Q(r.SCISSOR_TEST):b(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+q-1),J!==S&&(r.activeTexture(S),J=S)},bindTexture:function(S,z,B){B===void 0&&(B=J===null?r.TEXTURE0+q-1:J);let N=te[B];N===void 0&&(N={type:void 0,texture:void 0},te[B]=N),N.type===S&&N.texture===z||(J!==B&&(r.activeTexture(B),J=B),r.bindTexture(S,z||F[S]),N.type=S,N.texture=z)},unbindTexture:function(){let S=te[J];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,z){let B=l.get(z);B===void 0&&(B=new WeakMap,l.set(z,B));let N=B.get(S);N===void 0&&(N=r.getUniformBlockIndex(z,S.name),B.set(S,N))},uniformBlockBinding:function(S,z){let B=l.get(z).get(S);o.get(z)!==B&&(r.uniformBlockBinding(z,B,S.__bindingPointIndex),o.set(z,B))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){de.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),de.copy(S))},viewport:function(S){E.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),E.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},J=null,te={},h={},d=new WeakMap,u=[],p=null,f=!1,v=null,m=null,y=null,g=null,x=null,T=null,U=null,_=new Ie(0,0,0),C=0,H=!1,V=null,G=null,$=null,L=null,X=null,de.set(0,0,r.canvas.width,r.canvas.height),E.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}}}function _u(r,e,t,i,n,s,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,w){return p?new OffscreenCanvas(E,w):En("canvas")}function v(E,w,F,Q){let b=1;if((E.width>Q||E.height>Q)&&(b=Q/Math.max(E.width,E.height)),b<1||w===!0){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let k=w?Ks:Math.floor,D=k(b*E.width),A=k(b*E.height);d===void 0&&(d=f(D,A));let M=F?f(D,A):d;return M.width=D,M.height=A,M.getContext("2d").drawImage(E,0,0,D,A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+D+"x"+A+")."),M}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E}return E}function m(E){return el(E.width)&&el(E.height)}function y(E,w){return E.generateMipmaps&&w&&E.minFilter!==ct&&E.minFilter!==Tt}function g(E){r.generateMipmap(E)}function x(E,w,F,Q,b=!1){if(o===!1)return w;if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let k=w;if(w===r.RED&&(F===r.FLOAT&&(k=r.R32F),F===r.HALF_FLOAT&&(k=r.R16F),F===r.UNSIGNED_BYTE&&(k=r.R8)),w===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(k=r.R8UI),F===r.UNSIGNED_SHORT&&(k=r.R16UI),F===r.UNSIGNED_INT&&(k=r.R32UI),F===r.BYTE&&(k=r.R8I),F===r.SHORT&&(k=r.R16I),F===r.INT&&(k=r.R32I)),w===r.RG&&(F===r.FLOAT&&(k=r.RG32F),F===r.HALF_FLOAT&&(k=r.RG16F),F===r.UNSIGNED_BYTE&&(k=r.RG8)),w===r.RGBA){let D=b?Mr:Ne.getTransfer(Q);F===r.FLOAT&&(k=r.RGBA32F),F===r.HALF_FLOAT&&(k=r.RGBA16F),F===r.UNSIGNED_BYTE&&(k=D===Fe?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(k=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(k=r.RGB5_A1)}return k!==r.R16F&&k!==r.R32F&&k!==r.RG16F&&k!==r.RG32F&&k!==r.RGBA16F&&k!==r.RGBA32F||e.get("EXT_color_buffer_float"),k}function T(E,w,F){return y(E,F)===!0||E.isFramebufferTexture&&E.minFilter!==ct&&E.minFilter!==Tt?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function U(E){return E===ct||E===bo||E===os?r.NEAREST:r.LINEAR}function _(E){let w=E.target;w.removeEventListener("dispose",_),(function(F){let Q=i.get(F);if(Q.__webglInit===void 0)return;let b=F.source,k=u.get(b);if(k){let D=k[Q.__cacheKey];D.usedTimes--,D.usedTimes===0&&H(F),Object.keys(k).length===0&&u.delete(b)}i.remove(F)})(w),w.isVideoTexture&&h.delete(w)}function C(E){let w=E.target;w.removeEventListener("dispose",C),(function(F){let Q=F.texture,b=i.get(F),k=i.get(Q);if(k.__webglTexture!==void 0&&(r.deleteTexture(k.__webglTexture),a.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(b.__webglFramebuffer[D]))for(let A=0;A<b.__webglFramebuffer[D].length;A++)r.deleteFramebuffer(b.__webglFramebuffer[D][A]);else r.deleteFramebuffer(b.__webglFramebuffer[D]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[D])}else{if(Array.isArray(b.__webglFramebuffer))for(let D=0;D<b.__webglFramebuffer.length;D++)r.deleteFramebuffer(b.__webglFramebuffer[D]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let D=0;D<b.__webglColorRenderbuffer.length;D++)b.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[D]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let D=0,A=Q.length;D<A;D++){let M=i.get(Q[D]);M.__webglTexture&&(r.deleteTexture(M.__webglTexture),a.memory.textures--),i.remove(Q[D])}i.remove(Q),i.remove(F)})(w)}function H(E){let w=i.get(E);r.deleteTexture(w.__webglTexture);let F=E.source;delete u.get(F)[w.__cacheKey],a.memory.textures--}let V=0;function G(E,w){let F=i.get(E);if(E.isVideoTexture&&(function(Q){let b=a.render.frame;h.get(Q)!==b&&(h.set(Q,b),Q.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){let Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(Q.complete!==!1)return void ge(F,E,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+w)}let $={[Js]:r.REPEAT,[Wt]:r.CLAMP_TO_EDGE,[Mn]:r.MIRRORED_REPEAT},L={[ct]:r.NEAREST,[bo]:r.NEAREST_MIPMAP_NEAREST,[os]:r.NEAREST_MIPMAP_LINEAR,[Tt]:r.LINEAR,[Bc]:r.LINEAR_MIPMAP_NEAREST,[yr]:r.LINEAR_MIPMAP_LINEAR},X={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function q(E,w,F){if(F?(r.texParameteri(E,r.TEXTURE_WRAP_S,$[w.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,$[w.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,$[w.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,L[w.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,L[w.minFilter])):(r.texParameteri(E,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(E,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),w.wrapS===Wt&&w.wrapT===Wt||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(E,r.TEXTURE_MAG_FILTER,U(w.magFilter)),r.texParameteri(E,r.TEXTURE_MIN_FILTER,U(w.minFilter)),w.minFilter!==ct&&w.minFilter!==Tt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===ct||w.minFilter!==os&&w.minFilter!==yr||w.type===ni&&e.has("OES_texture_float_linear")===!1||o===!1&&w.type===bn&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(r.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function se(E,w){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",_));let Q=w.source,b=u.get(Q);b===void 0&&(b={},u.set(Q,b));let k=(function(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()})(w);if(k!==E.__cacheKey){b[k]===void 0&&(b[k]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,F=!0),b[k].usedTimes++;let D=b[E.__cacheKey];D!==void 0&&(b[E.__cacheKey].usedTimes--,D.usedTimes===0&&H(w)),E.__cacheKey=k,E.__webglTexture=b[k].texture}return F}function ge(E,w,F){let Q=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=r.TEXTURE_3D);let b=se(E,w),k=w.source;t.bindTexture(Q,E.__webglTexture,r.TEXTURE0+F);let D=i.get(k);if(k.version!==D.__version||b===!0){t.activeTexture(r.TEXTURE0+F);let A=Ne.getPrimaries(Ne.workingColorSpace),M=w.colorSpace===Ut?null:Ne.getPrimaries(w.colorSpace),P=w.colorSpace===Ut||A===M?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let O=(function(ce){return!o&&(ce.wrapS!==Wt||ce.wrapT!==Wt||ce.minFilter!==ct&&ce.minFilter!==Tt)})(w)&&m(w.image)===!1,S=v(w.image,O,!1,n.maxTextureSize);S=de(w,S);let z=m(S)||o,B=s.convert(w.format,w.colorSpace),N,Y=s.convert(w.type),he=x(w.internalFormat,B,Y,w.colorSpace,w.isVideoTexture);q(Q,w,z);let re=w.mipmaps,le=o&&w.isVideoTexture!==!0&&he!==rc,me=D.__version===void 0||b===!0,ue=T(w,S,z);if(w.isDepthTexture)he=r.DEPTH_COMPONENT,o?he=w.type===ni?r.DEPTH_COMPONENT32F:w.type===ii?r.DEPTH_COMPONENT24:w.type===bi?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:w.type===ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Ei&&he===r.DEPTH_COMPONENT&&w.type!==Ya&&w.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=ii,Y=s.convert(w.type)),w.format===Ki&&he===r.DEPTH_COMPONENT&&(he=r.DEPTH_STENCIL,w.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=bi,Y=s.convert(w.type))),me&&(le?t.texStorage2D(r.TEXTURE_2D,1,he,S.width,S.height):t.texImage2D(r.TEXTURE_2D,0,he,S.width,S.height,0,B,Y,null));else if(w.isDataTexture)if(re.length>0&&z){le&&me&&t.texStorage2D(r.TEXTURE_2D,ue,he,re[0].width,re[0].height);for(let ce=0,Ae=re.length;ce<Ae;ce++)N=re[ce],le?t.texSubImage2D(r.TEXTURE_2D,ce,0,0,N.width,N.height,B,Y,N.data):t.texImage2D(r.TEXTURE_2D,ce,he,N.width,N.height,0,B,Y,N.data);w.generateMipmaps=!1}else le?(me&&t.texStorage2D(r.TEXTURE_2D,ue,he,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,B,Y,S.data)):t.texImage2D(r.TEXTURE_2D,0,he,S.width,S.height,0,B,Y,S.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,he,re[0].width,re[0].height,S.depth);for(let ce=0,Ae=re.length;ce<Ae;ce++)N=re[ce],w.format!==Pt?B!==null?le?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,N.width,N.height,S.depth,B,N.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,he,N.width,N.height,S.depth,0,N.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,N.width,N.height,S.depth,B,Y,N.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,he,N.width,N.height,S.depth,0,B,Y,N.data)}else{le&&me&&t.texStorage2D(r.TEXTURE_2D,ue,he,re[0].width,re[0].height);for(let ce=0,Ae=re.length;ce<Ae;ce++)N=re[ce],w.format!==Pt?B!==null?le?t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,N.width,N.height,B,N.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,he,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?t.texSubImage2D(r.TEXTURE_2D,ce,0,0,N.width,N.height,B,Y,N.data):t.texImage2D(r.TEXTURE_2D,ce,he,N.width,N.height,0,B,Y,N.data)}else if(w.isDataArrayTexture)le?(me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,he,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,B,Y,S.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,he,S.width,S.height,S.depth,0,B,Y,S.data);else if(w.isData3DTexture)le?(me&&t.texStorage3D(r.TEXTURE_3D,ue,he,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,B,Y,S.data)):t.texImage3D(r.TEXTURE_3D,0,he,S.width,S.height,S.depth,0,B,Y,S.data);else if(w.isFramebufferTexture){if(me)if(le)t.texStorage2D(r.TEXTURE_2D,ue,he,S.width,S.height);else{let ce=S.width,Ae=S.height;for(let Oe=0;Oe<ue;Oe++)t.texImage2D(r.TEXTURE_2D,Oe,he,ce,Ae,0,B,Y,null),ce>>=1,Ae>>=1}}else if(re.length>0&&z){le&&me&&t.texStorage2D(r.TEXTURE_2D,ue,he,re[0].width,re[0].height);for(let ce=0,Ae=re.length;ce<Ae;ce++)N=re[ce],le?t.texSubImage2D(r.TEXTURE_2D,ce,0,0,B,Y,N):t.texImage2D(r.TEXTURE_2D,ce,he,B,Y,N);w.generateMipmaps=!1}else le?(me&&t.texStorage2D(r.TEXTURE_2D,ue,he,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,B,Y,S)):t.texImage2D(r.TEXTURE_2D,0,he,B,Y,S);y(w,z)&&g(Q),D.__version=k.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function ie(E,w,F,Q,b,k){let D=s.convert(F.format,F.colorSpace),A=s.convert(F.type),M=x(F.internalFormat,D,A,F.colorSpace);if(!i.get(w).__hasExternalTextures){let P=Math.max(1,w.width>>k),O=Math.max(1,w.height>>k);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?t.texImage3D(b,k,M,P,O,w.depth,0,D,A,null):t.texImage2D(b,k,M,P,O,0,D,A,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),Z(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,b,i.get(F).__webglTexture,0,W(w)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,b,i.get(F).__webglTexture,k),t.bindFramebuffer(r.FRAMEBUFFER,null)}function J(E,w,F){if(r.bindRenderbuffer(r.RENDERBUFFER,E),w.depthBuffer&&!w.stencilBuffer){let Q=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(F||Z(w)){let b=w.depthTexture;b&&b.isDepthTexture&&(b.type===ni?Q=r.DEPTH_COMPONENT32F:b.type===ii&&(Q=r.DEPTH_COMPONENT24));let k=W(w);Z(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,k,Q,w.width,w.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,k,Q,w.width,w.height)}else r.renderbufferStorage(r.RENDERBUFFER,Q,w.width,w.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,E)}else if(w.depthBuffer&&w.stencilBuffer){let Q=W(w);F&&Z(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,r.DEPTH24_STENCIL8,w.width,w.height):Z(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,r.DEPTH24_STENCIL8,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,E)}else{let Q=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let b=0;b<Q.length;b++){let k=Q[b],D=s.convert(k.format,k.colorSpace),A=s.convert(k.type),M=x(k.internalFormat,D,A,k.colorSpace),P=W(w);F&&Z(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,P,M,w.width,w.height):Z(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,P,M,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,M,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function te(E){let w=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(Q,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,Q),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(b.depthTexture).__webglTexture&&b.depthTexture.image.width===b.width&&b.depthTexture.image.height===b.height||(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let k=i.get(b.depthTexture).__webglTexture,D=W(b);if(b.depthTexture.format===Ei)Z(b)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,k,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,k,0);else{if(b.depthTexture.format!==Ki)throw new Error("Unknown depthTexture format");Z(b)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,k,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,k,0)}})(w.__webglFramebuffer,E)}else if(F){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]=r.createRenderbuffer(),J(w.__webglDepthbuffer[Q],E,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=r.createRenderbuffer(),J(w.__webglDepthbuffer,E,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(E){return Math.min(n.maxSamples,E.samples)}function Z(E){let w=i.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function de(E,w){let F=E.colorSpace,Q=E.format,b=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Ys||F!==Xt&&F!==Ut&&(Ne.getTransfer(F)===Fe?o===!1?e.has("EXT_sRGB")===!0&&Q===Pt?(E.format=Ys,E.minFilter=Tt,E.generateMipmaps=!1):w=_r.sRGBToLinear(w):Q===Pt&&b===Mi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),w}this.allocateTextureUnit=function(){let E=V;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),V+=1,E},this.resetTextureUnits=function(){V=0},this.setTexture2D=G,this.setTexture2DArray=function(E,w){let F=i.get(E);E.version>0&&F.__version!==E.version?ge(F,E,w):t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(E,w){let F=i.get(E);E.version>0&&F.__version!==E.version?ge(F,E,w):t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(E,w){let F=i.get(E);E.version>0&&F.__version!==E.version?(function(Q,b,k){if(b.image.length!==6)return;let D=se(Q,b),A=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture,r.TEXTURE0+k);let M=i.get(A);if(A.version!==M.__version||D===!0){t.activeTexture(r.TEXTURE0+k);let P=Ne.getPrimaries(Ne.workingColorSpace),O=b.colorSpace===Ut?null:Ne.getPrimaries(b.colorSpace),S=b.colorSpace===Ut||P===O?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let z=b.isCompressedTexture||b.image[0].isCompressedTexture,B=b.image[0]&&b.image[0].isDataTexture,N=[];for(let ve=0;ve<6;ve++)N[ve]=z||B?B?b.image[ve].image:b.image[ve]:v(b.image[ve],!1,!0,n.maxCubemapSize),N[ve]=de(b,N[ve]);let Y=N[0],he=m(Y)||o,re=s.convert(b.format,b.colorSpace),le=s.convert(b.type),me=x(b.internalFormat,re,le,b.colorSpace),ue=o&&b.isVideoTexture!==!0,ce=M.__version===void 0||D===!0,Ae,Oe=T(b,Y,he);if(q(r.TEXTURE_CUBE_MAP,b,he),z){ue&&ce&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,me,Y.width,Y.height);for(let ve=0;ve<6;ve++){Ae=N[ve].mipmaps;for(let xe=0;xe<Ae.length;xe++){let ye=Ae[xe];b.format!==Pt?re!==null?ue?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe,0,0,ye.width,ye.height,re,ye.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe,me,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe,0,0,ye.width,ye.height,re,le,ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe,me,ye.width,ye.height,0,re,le,ye.data)}}}else{Ae=b.mipmaps,ue&&ce&&(Ae.length>0&&Oe++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,me,N[0].width,N[0].height));for(let ve=0;ve<6;ve++)if(B){ue?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,N[ve].width,N[ve].height,re,le,N[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,N[ve].width,N[ve].height,0,re,le,N[ve].data);for(let xe=0;xe<Ae.length;xe++){let ye=Ae[xe].image[ve].image;ue?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe+1,0,0,ye.width,ye.height,re,le,ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe+1,me,ye.width,ye.height,0,re,le,ye.data)}}else{ue?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,re,le,N[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,re,le,N[ve]);for(let xe=0;xe<Ae.length;xe++){let ye=Ae[xe];ue?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe+1,0,0,re,le,ye.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe+1,me,re,le,ye.image[ve])}}}y(b,he)&&g(r.TEXTURE_CUBE_MAP),M.__version=A.version,b.onUpdate&&b.onUpdate(b)}Q.__version=b.version})(F,E,w):t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(E,w,F){let Q=i.get(E);w!==void 0&&ie(Q.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&te(E)},this.setupRenderTarget=function(E){let w=E.texture,F=i.get(E),Q=i.get(w);E.addEventListener("dispose",C),E.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=w.version,a.memory.textures++);let b=E.isWebGLCubeRenderTarget===!0,k=E.isWebGLMultipleRenderTargets===!0,D=m(E)||o;if(b){F.__webglFramebuffer=[];for(let A=0;A<6;A++)if(o&&w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[A]=[];for(let M=0;M<w.mipmaps.length;M++)F.__webglFramebuffer[A][M]=r.createFramebuffer()}else F.__webglFramebuffer[A]=r.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let A=0;A<w.mipmaps.length;A++)F.__webglFramebuffer[A]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(k)if(n.drawBuffers){let A=E.texture;for(let M=0,P=A.length;M<P;M++){let O=i.get(A[M]);O.__webglTexture===void 0&&(O.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&Z(E)===!1){let A=k?w:[w];F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let M=0;M<A.length;M++){let P=A[M];F.__webglColorRenderbuffer[M]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[M]);let O=s.convert(P.format,P.colorSpace),S=s.convert(P.type),z=x(P.internalFormat,O,S,P.colorSpace,E.isXRRenderTarget===!0),B=W(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,B,z,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+M,r.RENDERBUFFER,F.__webglColorRenderbuffer[M])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),J(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(b){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),q(r.TEXTURE_CUBE_MAP,w,D);for(let A=0;A<6;A++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let M=0;M<w.mipmaps.length;M++)ie(F.__webglFramebuffer[A][M],E,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+A,M);else ie(F.__webglFramebuffer[A],E,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+A,0);y(w,D)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(k){let A=E.texture;for(let M=0,P=A.length;M<P;M++){let O=A[M],S=i.get(O);t.bindTexture(r.TEXTURE_2D,S.__webglTexture),q(r.TEXTURE_2D,O,D),ie(F.__webglFramebuffer,E,O,r.COLOR_ATTACHMENT0+M,r.TEXTURE_2D,0),y(O,D)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let A=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?A=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(A,Q.__webglTexture),q(A,w,D),o&&w.mipmaps&&w.mipmaps.length>0)for(let M=0;M<w.mipmaps.length;M++)ie(F.__webglFramebuffer[M],E,w,r.COLOR_ATTACHMENT0,A,M);else ie(F.__webglFramebuffer,E,w,r.COLOR_ATTACHMENT0,A,0);y(w,D)&&g(A),t.unbindTexture()}E.depthBuffer&&te(E)},this.updateRenderTargetMipmap=function(E){let w=m(E)||o,F=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let Q=0,b=F.length;Q<b;Q++){let k=F[Q];if(y(k,w)){let D=E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,A=i.get(k).__webglTexture;t.bindTexture(D,A),g(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(o&&E.samples>0&&Z(E)===!1){let w=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],F=E.width,Q=E.height,b=r.COLOR_BUFFER_BIT,k=[],D=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=i.get(E),M=E.isWebGLMultipleRenderTargets===!0;if(M)for(let P=0;P<w.length;P++)t.bindFramebuffer(r.FRAMEBUFFER,A.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+P,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+P,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let P=0;P<w.length;P++){k.push(r.COLOR_ATTACHMENT0+P),E.depthBuffer&&k.push(D);let O=A.__ignoreDepthValues!==void 0&&A.__ignoreDepthValues;if(O===!1&&(E.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),M&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,A.__webglColorRenderbuffer[P]),O===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[D]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[D])),M){let S=i.get(w[P]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,S,0)}r.blitFramebuffer(0,0,F,Q,0,0,F,Q,b,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,k)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),M)for(let P=0;P<w.length;P++){t.bindFramebuffer(r.FRAMEBUFFER,A.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+P,r.RENDERBUFFER,A.__webglColorRenderbuffer[P]);let O=i.get(w[P]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+P,r.TEXTURE_2D,O,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Z}function Tu(r,e,t){let i=t.isWebGL2;return{convert:function(n,s=""){let a,o=Ne.getTransfer(s);if(n===Mi)return r.UNSIGNED_BYTE;if(n===$l)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===Ya)return r.UNSIGNED_SHORT;if(n===Ql)return r.INT;if(n===ii)return r.UNSIGNED_INT;if(n===ni)return r.FLOAT;if(n===bn)return i?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===Pt)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===Ei)return r.DEPTH_COMPONENT;if(n===Ki)return r.DEPTH_STENCIL;if(n===Ys)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===tc)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===ic)return r.RG_INTEGER;if(n===nc)return r.RGBA_INTEGER;if(n===ls||n===cs||n===hs||n===us)if(o===Fe){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===ls)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===us)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===ls)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===us)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Eo||n===wo||n===_o||n===To){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===Eo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===rc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===Ro||n===Co){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===Ro)return o===Fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Co)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===Io||n===Po||n===Uo||n===Lo||n===Do||n===Oo||n===No||n===Bo||n===Vo||n===Fo||n===zo||n===ko||n===Ho||n===Go){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===Io)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return o===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===ds||n===Wo||n===qo){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===ds)return o===Fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===Xo||n===jo||n===Jo){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===ds)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===bi?i?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var ha=class extends at{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ru={type:"move"},xn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),y=this._getHandJoint(c,v);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ru)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ua=class extends oi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,v=t.getContextAttributes(),m=null,y=null,g=[],x=[],T=new oe,U=null,_=new at;_.layers.enable(1),_.viewport=new Ve;let C=new at;C.layers.enable(2),C.viewport=new Ve;let H=[_,C],V=new ha;V.layers.enable(1),V.layers.enable(2);let G=null,$=null;function L(W){let Z=x.indexOf(W.inputSource);if(Z===-1)return;let de=g[Z];de!==void 0&&(de.update(W.inputSource,W.frame,c||a),de.dispatchEvent({type:W.type,data:W.inputSource}))}function X(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",q);for(let W=0;W<g.length;W++){let Z=x[W];Z!==null&&(x[W]=null,g[W].disconnect(Z))}G=null,$=null,e.setRenderTarget(m),p=null,u=null,d=null,n=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}function q(W){for(let Z=0;Z<W.removed.length;Z++){let de=W.removed[Z],E=x.indexOf(de);E>=0&&(x[E]=null,g[E].disconnect(de))}for(let Z=0;Z<W.added.length;Z++){let de=W.added[Z],E=x.indexOf(de);if(E===-1){for(let F=0;F<g.length;F++){if(F>=x.length){x.push(de),E=F;break}if(x[F]===null){x[F]=de,E=F;break}}if(E===-1)break}let w=g[E];w&&w.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=g[W];return Z===void 0&&(Z=new xn,g[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=g[W];return Z===void 0&&(Z=new xn,g[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=g[W];return Z===void 0&&(Z=new xn,g[W]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",X),n.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(T),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:n.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,Z),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new jt(p.framebufferWidth,p.framebufferHeight,{format:Pt,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Z=null,de=null,E=null;v.depth&&(E=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=v.stencil?Ki:Ei,de=v.stencil?bi:ii);let w={colorFormat:t.RGBA8,depthFormat:E,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(w),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new jt(u.textureWidth,u.textureHeight,{format:Pt,type:Mi,depthTexture:new Br(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),te.setContext(n),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let se=new R,ge=new R;function ie(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;V.near=C.near=_.near=W.near,V.far=C.far=_.far=W.far,G===V.near&&$===V.far||(n.updateRenderState({depthNear:V.near,depthFar:V.far}),G=V.near,$=V.far);let Z=W.parent,de=V.cameras;ie(V,Z);for(let E=0;E<de.length;E++)ie(de[E],Z);de.length===2?(function(E,w,F){se.setFromMatrixPosition(w.matrixWorld),ge.setFromMatrixPosition(F.matrixWorld);let Q=se.distanceTo(ge),b=w.projectionMatrix.elements,k=F.projectionMatrix.elements,D=b[14]/(b[10]-1),A=b[14]/(b[10]+1),M=(b[9]+1)/b[5],P=(b[9]-1)/b[5],O=(b[8]-1)/b[0],S=(k[8]+1)/k[0],z=D*O,B=D*S,N=Q/(-O+S),Y=N*-O;w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Y),E.translateZ(N),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert();let he=D+N,re=A+N,le=z-Y,me=B+(Q-Y),ue=M*A/re*he,ce=P*A/re*he;E.projectionMatrix.makePerspective(le,me,ue,ce,he,re),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()})(V,_,C):V.projectionMatrix.copy(_.projectionMatrix),(function(E,w,F){F===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(F.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Zs*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(W,V,Z)},this.getCamera=function(){return V},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)};let J=null,te=new cc;te.setAnimationLoop((function(W,Z){if(h=Z.getViewerPose(c||a),f=Z,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let E=!1;de.length!==V.cameras.length&&(V.cameras.length=0,E=!0);for(let w=0;w<de.length;w++){let F=de[w],Q=null;if(p!==null)Q=p.getViewport(F);else{let k=d.getViewSubImage(u,F);Q=k.viewport,w===0&&(e.setRenderTargetTextures(y,k.colorTexture,u.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(y))}let b=H[w];b===void 0&&(b=new at,b.layers.enable(w),b.viewport=new Ve,H[w]=b),b.matrix.fromArray(F.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.projectionMatrix.fromArray(F.projectionMatrix),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.viewport.set(Q.x,Q.y,Q.width,Q.height),w===0&&(V.matrix.copy(b.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),E===!0&&V.cameras.push(b)}}for(let de=0;de<g.length;de++){let E=x[de],w=g[de];E!==null&&w!==void 0&&w.update(E,Z,c||a)}J&&J(W,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),f=null})),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}};function Cu(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===ot&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===ot&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap){n.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,n.lightMapTransform)}s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,lc(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ot&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Iu(r,e,t,i){let n={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,u,p,f){let v=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=f[m];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return f[m]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&((function(m){let y=m.uniforms,g=0,x=16;for(let U=0,_=y.length;U<_;U++){let C=Array.isArray(y[U])?y[U]:[y[U]];for(let H=0,V=C.length;H<V;H++){let G=C[H],$=Array.isArray(G.value)?G.value:[G.value];for(let L=0,X=$.length;L<X;L++){let q=c($[L]),se=g%x;se!==0&&x-se<q.boundary&&(g+=x-se),G.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=g,g+=q.storage}}}let T=g%x;T>0&&(g+=x-T),m.__size=g,m.__cache={}})(d),p=(function(m){let y=(function(){for(let U=0;U<o;U++)if(a.indexOf(U)===-1)return a.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let g=r.createBuffer(),x=m.__size,T=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,x,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,g),g})(d),n[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let v=e.render.frame;s[d.id]!==v&&((function(m){let y=n[m.id],g=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,U=g.length;T<U;T++){let _=Array.isArray(g[T])?g[T]:[g[T]];for(let C=0,H=_.length;C<H;C++){let V=_[C];if(l(V,T,C,x)===!0){let G=V.__offset,$=Array.isArray(V.value)?V.value:[V.value],L=0;for(let X=0;X<$.length;X++){let q=$[X],se=c(q);typeof q=="number"||typeof q=="boolean"?(V.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,G+L,V.__data)):q.isMatrix3?(V.__data[0]=q.elements[0],V.__data[1]=q.elements[1],V.__data[2]=q.elements[2],V.__data[3]=0,V.__data[4]=q.elements[3],V.__data[5]=q.elements[4],V.__data[6]=q.elements[5],V.__data[7]=0,V.__data[8]=q.elements[6],V.__data[9]=q.elements[7],V.__data[10]=q.elements[8],V.__data[11]=0):(q.toArray(V.__data,L),L+=se.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,G,V.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=v)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);a=[],n={},s={}}}}var Tn=class{constructor(e={}){let{canvas:t=Fc(),context:i=null,depth:n=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),v=null,m=null,y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this._useLegacyLights=!1,this.toneMapping=ri,this.toneMappingExposure=1;let x=this,T=!1,U=0,_=0,C=null,H=-1,V=null,G=new Ve,$=new Ve,L=null,X=new Ie(0),q=0,se=t.width,ge=t.height,ie=1,J=null,te=null,W=new Ve(0,0,se,ge),Z=new Ve(0,0,se,ge),de=!1,E=new en,w=!1,F=!1,Q=null,b=new we,k=new oe,D=new R,A={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function M(){return C===null?ie:1}let P,O,S,z,B,N,Y,he,re,le,me,ue,ce,Ae,Oe,ve,xe,ye,Be,We,Yt,Qe,$e,Zt,K=i;function Fn(I,j){for(let ee=0;ee<I.length;ee++){let ae=I[ee],ne=t.getContext(ae,j);if(ne!==null)return ne}return null}try{let I={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ao,!1),t.addEventListener("webglcontextrestored",oo,!1),t.addEventListener("webglcontextcreationerror",lo,!1),K===null){let j=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&j.shift(),K=Fn(j,I),K===null)throw Fn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),K.getShaderPrecisionFormat===void 0&&(K.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function on(){P=new uh(K),O=new oh(K,P,e),P.init(O),Qe=new Tu(K,P,O),S=new wu(K,P,O),z=new mh(K),B=new gu,N=new _u(K,P,S,B,O,Qe,z),Y=new ch(x),he=new hh(x),re=new nh(K,O),$e=new sh(K,P,re,O),le=new dh(K,re,z,$e),me=new xh(K,le,re,z),Be=new vh(K,O,N),ve=new lh(B),ue=new fu(x,Y,he,P,O,$e,ve),ce=new Cu(x,B),Ae=new xu,Oe=new bu(P,O),ye=new rh(x,Y,he,S,me,u,l),xe=new Eu(x,me,O),Zt=new Iu(K,z,O,S),We=new ah(K,P,z,O),Yt=new ph(K,P,z,O),z.programs=ue.programs,x.capabilities=O,x.extensions=P,x.properties=B,x.renderLists=Ae,x.shadowMap=xe,x.state=S,x.info=z}on();let it=new ua(x,K);function ao(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function oo(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=z.autoReset,j=xe.enabled,ee=xe.autoUpdate,ae=xe.needsUpdate,ne=xe.type;on(),z.autoReset=I,xe.enabled=j,xe.autoUpdate=ee,xe.needsUpdate=ae,xe.type=ne}function lo(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function co(I){let j=I.target;j.removeEventListener("dispose",co),(function(ee){(function(ae){let ne=B.get(ae).programs;ne!==void 0&&(ne.forEach((function(fe){ue.releaseProgram(fe)})),ae.isShaderMaterial&&ue.releaseShaderCache(ae))})(ee),B.remove(ee)})(j)}function ho(I,j,ee){I.transparent===!0&&I.side===2&&I.forceSinglePass===!1?(I.side=ot,I.needsUpdate=!0,kn(I,j,ee),I.side=ai,I.needsUpdate=!0,kn(I,j,ee),I.side=2):kn(I,j,ee)}this.xr=it,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let I=P.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=P.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(I){I!==void 0&&(ie=I,this.setSize(se,ge,!1))},this.getSize=function(I){return I.set(se,ge)},this.setSize=function(I,j,ee=!0){it.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(se=I,ge=j,t.width=Math.floor(I*ie),t.height=Math.floor(j*ie),ee===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j))},this.getDrawingBufferSize=function(I){return I.set(se*ie,ge*ie).floor()},this.setDrawingBufferSize=function(I,j,ee){se=I,ge=j,ie=ee,t.width=Math.floor(I*ee),t.height=Math.floor(j*ee),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(G)},this.getViewport=function(I){return I.copy(W)},this.setViewport=function(I,j,ee,ae){I.isVector4?W.set(I.x,I.y,I.z,I.w):W.set(I,j,ee,ae),S.viewport(G.copy(W).multiplyScalar(ie).floor())},this.getScissor=function(I){return I.copy(Z)},this.setScissor=function(I,j,ee,ae){I.isVector4?Z.set(I.x,I.y,I.z,I.w):Z.set(I,j,ee,ae),S.scissor($.copy(Z).multiplyScalar(ie).floor())},this.getScissorTest=function(){return de},this.setScissorTest=function(I){S.setScissorTest(de=I)},this.setOpaqueSort=function(I){J=I},this.setTransparentSort=function(I){te=I},this.getClearColor=function(I){return I.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor.apply(ye,arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha.apply(ye,arguments)},this.clear=function(I=!0,j=!0,ee=!0){let ae=0;if(I){let ne=!1;if(C!==null){let fe=C.texture.format;ne=fe===nc||fe===ic||fe===tc}if(ne){let fe=C.texture.type,Se=fe===Mi||fe===ii||fe===Ya||fe===bi||fe===$l||fe===ec,Me=ye.getClearColor(),_e=ye.getClearAlpha(),Re=Me.r,Ce=Me.g,Pe=Me.b;Se?(p[0]=Re,p[1]=Ce,p[2]=Pe,p[3]=_e,K.clearBufferuiv(K.COLOR,0,p)):(f[0]=Re,f[1]=Ce,f[2]=Pe,f[3]=_e,K.clearBufferiv(K.COLOR,0,f))}else ae|=K.COLOR_BUFFER_BIT}j&&(ae|=K.DEPTH_BUFFER_BIT),ee&&(ae|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ao,!1),t.removeEventListener("webglcontextrestored",oo,!1),t.removeEventListener("webglcontextcreationerror",lo,!1),Ae.dispose(),Oe.dispose(),B.dispose(),Y.dispose(),he.dispose(),me.dispose(),$e.dispose(),Zt.dispose(),ue.dispose(),it.dispose(),it.removeEventListener("sessionstart",uo),it.removeEventListener("sessionend",po),Q&&(Q.dispose(),Q=null),ci.stop()},this.renderBufferDirect=function(I,j,ee,ae,ne,fe){j===null&&(j=A);let Se=ne.isMesh&&ne.matrixWorld.determinant()<0,Me=(function(je,ft,ut,Ue,Le){ft.isScene!==!0&&(ft=A),N.resetTextureUnits();let ln=ft.fog,ns=Ue.isMeshStandardMaterial?ft.environment:null,Ac=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xt,Hn=(Ue.isMeshStandardMaterial?he:Y).get(Ue.envMap||ns),Sc=Ue.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Mc=!!ut.attributes.tangent&&(!!Ue.normalMap||Ue.anisotropy>0),bc=!!ut.morphAttributes.position,Ec=!!ut.morphAttributes.normal,wc=!!ut.morphAttributes.color,yo=ri;Ue.toneMapped&&(C!==null&&C.isXRRenderTarget!==!0||(yo=x.toneMapping));let Ao=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,_c=Ao!==void 0?Ao.length:0,De=B.get(Ue),Tc=m.state.lights;if(w===!0&&(F===!0||je!==V)){let gt=je===V&&Ue.id===H;ve.setState(Ue,je,gt)}let Mt=!1;Ue.version===De.__version?De.needsLights&&De.lightsStateVersion!==Tc.state.version||De.outputColorSpace!==Ac||Le.isBatchedMesh&&De.batching===!1?Mt=!0:Le.isBatchedMesh||De.batching!==!0?Le.isInstancedMesh&&De.instancing===!1?Mt=!0:Le.isInstancedMesh||De.instancing!==!0?Le.isSkinnedMesh&&De.skinning===!1?Mt=!0:Le.isSkinnedMesh||De.skinning!==!0?Le.isInstancedMesh&&De.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&De.instancingColor===!1&&Le.instanceColor!==null||De.envMap!==Hn||Ue.fog===!0&&De.fog!==ln?Mt=!0:De.numClippingPlanes===void 0||De.numClippingPlanes===ve.numPlanes&&De.numIntersection===ve.numIntersection?(De.vertexAlphas!==Sc||De.vertexTangents!==Mc||De.morphTargets!==bc||De.morphNormals!==Ec||De.morphColors!==wc||De.toneMapping!==yo||O.isWebGL2===!0&&De.morphTargetsCount!==_c)&&(Mt=!0):Mt=!0:Mt=!0:Mt=!0:Mt=!0:(Mt=!0,De.__version=Ue.version);let ui=De.currentProgram;Mt===!0&&(ui=kn(Ue,ft,Le));let So=!1,cn=!1,rs=!1,nt=ui.getUniforms(),di=De.uniforms;if(S.useProgram(ui.program)&&(So=!0,cn=!0,rs=!0),Ue.id!==H&&(H=Ue.id,cn=!0),So||V!==je){nt.setValue(K,"projectionMatrix",je.projectionMatrix),nt.setValue(K,"viewMatrix",je.matrixWorldInverse);let gt=nt.map.cameraPosition;gt!==void 0&&gt.setValue(K,D.setFromMatrixPosition(je.matrixWorld)),O.logarithmicDepthBuffer&&nt.setValue(K,"logDepthBufFC",2/(Math.log(je.far+1)/Math.LN2)),(Ue.isMeshPhongMaterial||Ue.isMeshToonMaterial||Ue.isMeshLambertMaterial||Ue.isMeshBasicMaterial||Ue.isMeshStandardMaterial||Ue.isShaderMaterial)&&nt.setValue(K,"isOrthographic",je.isOrthographicCamera===!0),V!==je&&(V=je,cn=!0,rs=!0)}if(Le.isSkinnedMesh){nt.setOptional(K,Le,"bindMatrix"),nt.setOptional(K,Le,"bindMatrixInverse");let gt=Le.skeleton;gt&&(O.floatVertexTextures?(gt.boneTexture===null&&gt.computeBoneTexture(),nt.setValue(K,"boneTexture",gt.boneTexture,N)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Le.isBatchedMesh&&(nt.setOptional(K,Le,"batchingTexture"),nt.setValue(K,"batchingTexture",Le._matricesTexture,N));let ss=ut.morphAttributes;(ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0&&O.isWebGL2===!0)&&Be.update(Le,ut,ui),(cn||De.receiveShadow!==Le.receiveShadow)&&(De.receiveShadow=Le.receiveShadow,nt.setValue(K,"receiveShadow",Le.receiveShadow)),Ue.isMeshGouraudMaterial&&Ue.envMap!==null&&(di.envMap.value=Hn,di.flipEnvMap.value=Hn.isCubeTexture&&Hn.isRenderTargetTexture===!1?-1:1),cn&&(nt.setValue(K,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&(bt=rs,(Ct=di).ambientLightColor.needsUpdate=bt,Ct.lightProbe.needsUpdate=bt,Ct.directionalLights.needsUpdate=bt,Ct.directionalLightShadows.needsUpdate=bt,Ct.pointLights.needsUpdate=bt,Ct.pointLightShadows.needsUpdate=bt,Ct.spotLights.needsUpdate=bt,Ct.spotLightShadows.needsUpdate=bt,Ct.rectAreaLights.needsUpdate=bt,Ct.hemisphereLights.needsUpdate=bt),ln&&Ue.fog===!0&&ce.refreshFogUniforms(di,ln),ce.refreshMaterialUniforms(di,Ue,ie,ge,Q),Ji.upload(K,vo(De),di,N));var Ct,bt;if(Ue.isShaderMaterial&&Ue.uniformsNeedUpdate===!0&&(Ji.upload(K,vo(De),di,N),Ue.uniformsNeedUpdate=!1),Ue.isSpriteMaterial&&nt.setValue(K,"center",Le.center),nt.setValue(K,"modelViewMatrix",Le.modelViewMatrix),nt.setValue(K,"normalMatrix",Le.normalMatrix),nt.setValue(K,"modelMatrix",Le.matrixWorld),Ue.isShaderMaterial||Ue.isRawShaderMaterial){let gt=Ue.uniformsGroups;for(let as=0,Rc=gt.length;as<Rc;as++)if(O.isWebGL2){let Mo=gt[as];Zt.update(Mo,ui),Zt.bind(Mo,ui)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ui})(I,j,ee,ae,ne);S.setMaterial(ae,Se);let _e=ee.index,Re=1;if(ae.wireframe===!0){if(_e=le.getWireframeAttribute(ee),_e===void 0)return;Re=2}let Ce=ee.drawRange,Pe=ee.attributes.position,ke=Ce.start*Re,St=(Ce.start+Ce.count)*Re;fe!==null&&(ke=Math.max(ke,fe.start*Re),St=Math.min(St,(fe.start+fe.count)*Re)),_e!==null?(ke=Math.max(ke,0),St=Math.min(St,_e.count)):Pe!=null&&(ke=Math.max(ke,0),St=Math.min(St,Pe.count));let Nt=St-ke;if(Nt<0||Nt===1/0)return;let hi;$e.setup(ne,ae,Me,ee,_e);let He=We;if(_e!==null&&(hi=re.get(_e),He=Yt,He.setIndex(hi)),ne.isMesh)ae.wireframe===!0?(S.setLineWidth(ae.wireframeLinewidth*M()),He.setMode(K.LINES)):He.setMode(K.TRIANGLES);else if(ne.isLine){let je=ae.linewidth;je===void 0&&(je=1),S.setLineWidth(je*M()),ne.isLineSegments?He.setMode(K.LINES):ne.isLineLoop?He.setMode(K.LINE_LOOP):He.setMode(K.LINE_STRIP)}else ne.isPoints?He.setMode(K.POINTS):ne.isSprite&&He.setMode(K.TRIANGLES);if(ne.isBatchedMesh)He.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else if(ne.isInstancedMesh)He.renderInstances(ke,Nt,ne.count);else if(ee.isInstancedBufferGeometry){let je=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ft=Math.min(ee.instanceCount,je);He.renderInstances(ke,Nt,ft)}else He.render(ke,Nt)},this.compile=function(I,j,ee=null){ee===null&&(ee=I),m=Oe.get(ee),m.init(),g.push(m),ee.traverseVisible((function(ne){ne.isLight&&ne.layers.test(j.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))})),I!==ee&&I.traverseVisible((function(ne){ne.isLight&&ne.layers.test(j.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))})),m.setupLights(x._useLegacyLights);let ae=new Set;return I.traverse((function(ne){let fe=ne.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let Me=fe[Se];ho(Me,ee,ne),ae.add(Me)}else ho(fe,ee,ne),ae.add(fe)})),g.pop(),m=null,ae},this.compileAsync=function(I,j,ee=null){let ae=this.compile(I,j,ee);return new Promise((ne=>{function fe(){ae.forEach((function(Se){B.get(Se).currentProgram.isReady()&&ae.delete(Se)})),ae.size!==0?setTimeout(fe,10):ne(I)}P.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)}))};let is=null;function uo(){ci.stop()}function po(){ci.start()}let ci=new cc;function mo(I,j,ee,ae){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ee=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||E.intersectsSprite(I)){ae&&D.setFromMatrixPosition(I.matrixWorld).applyMatrix4(b);let fe=me.update(I),Se=I.material;Se.visible&&v.push(I,fe,Se,ee,D.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||E.intersectsObject(I))){let fe=me.update(I),Se=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),D.copy(I.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),D.copy(fe.boundingSphere.center)),D.applyMatrix4(I.matrixWorld).applyMatrix4(b)),Array.isArray(Se)){let Me=fe.groups;for(let _e=0,Re=Me.length;_e<Re;_e++){let Ce=Me[_e],Pe=Se[Ce.materialIndex];Pe&&Pe.visible&&v.push(I,fe,Pe,ee,D.z,Ce)}}else Se.visible&&v.push(I,fe,Se,ee,D.z,null)}}let ne=I.children;for(let fe=0,Se=ne.length;fe<Se;fe++)mo(ne[fe],j,ee,ae)}function fo(I,j,ee,ae){let ne=I.opaque,fe=I.transmissive,Se=I.transparent;m.setupLightsView(ee),w===!0&&ve.setGlobalState(x.clippingPlanes,ee),fe.length>0&&(function(Me,_e,Re,Ce){if((Re.isScene===!0?Re.overrideMaterial:null)!==null)return;let ke=O.isWebGL2;Q===null&&(Q=new jt(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")?bn:Mi,minFilter:yr,samples:ke?4:0})),x.getDrawingBufferSize(k),ke?Q.setSize(k.x,k.y):Q.setSize(Ks(k.x),Ks(k.y));let St=x.getRenderTarget();x.setRenderTarget(Q),x.getClearColor(X),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear();let Nt=x.toneMapping;x.toneMapping=ri,zn(Me,Re,Ce),N.updateMultisampleRenderTarget(Q),N.updateRenderTargetMipmap(Q);let hi=!1;for(let He=0,je=_e.length;He<je;He++){let ft=_e[He],ut=ft.object,Ue=ft.geometry,Le=ft.material,ln=ft.group;if(Le.side===2&&ut.layers.test(Ce.layers)){let ns=Le.side;Le.side=ot,Le.needsUpdate=!0,go(ut,Re,Ce,Ue,Le,ln),Le.side=ns,Le.needsUpdate=!0,hi=!0}}hi===!0&&(N.updateMultisampleRenderTarget(Q),N.updateRenderTargetMipmap(Q)),x.setRenderTarget(St),x.setClearColor(X,q),x.toneMapping=Nt})(ne,fe,j,ee),ae&&S.viewport(G.copy(ae)),ne.length>0&&zn(ne,j,ee),fe.length>0&&zn(fe,j,ee),Se.length>0&&zn(Se,j,ee),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function zn(I,j,ee){let ae=j.isScene===!0?j.overrideMaterial:null;for(let ne=0,fe=I.length;ne<fe;ne++){let Se=I[ne],Me=Se.object,_e=Se.geometry,Re=ae===null?Se.material:ae,Ce=Se.group;Me.layers.test(ee.layers)&&go(Me,j,ee,_e,Re,Ce)}}function go(I,j,ee,ae,ne,fe){I.onBeforeRender(x,j,ee,ae,ne,fe),I.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ne.onBeforeRender(x,j,ee,ae,I,fe),ne.transparent===!0&&ne.side===2&&ne.forceSinglePass===!1?(ne.side=ot,ne.needsUpdate=!0,x.renderBufferDirect(ee,j,ae,ne,I,fe),ne.side=ai,ne.needsUpdate=!0,x.renderBufferDirect(ee,j,ae,ne,I,fe),ne.side=2):x.renderBufferDirect(ee,j,ae,ne,I,fe),I.onAfterRender(x,j,ee,ae,ne,fe)}function kn(I,j,ee){j.isScene!==!0&&(j=A);let ae=B.get(I),ne=m.state.lights,fe=m.state.shadowsArray,Se=ne.state.version,Me=ue.getParameters(I,ne.state,fe,j,ee),_e=ue.getProgramCacheKey(Me),Re=ae.programs;ae.environment=I.isMeshStandardMaterial?j.environment:null,ae.fog=j.fog,ae.envMap=(I.isMeshStandardMaterial?he:Y).get(I.envMap||ae.environment),Re===void 0&&(I.addEventListener("dispose",co),Re=new Map,ae.programs=Re);let Ce=Re.get(_e);if(Ce!==void 0){if(ae.currentProgram===Ce&&ae.lightsStateVersion===Se)return xo(I,Me),Ce}else Me.uniforms=ue.getUniforms(I),I.onBuild(ee,Me,x),I.onBeforeCompile(Me,x),Ce=ue.acquireProgram(Me,_e),Re.set(_e,Ce),ae.uniforms=Me.uniforms;let Pe=ae.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Pe.clippingPlanes=ve.uniform),xo(I,Me),ae.needsLights=(function(ke){return ke.isMeshLambertMaterial||ke.isMeshToonMaterial||ke.isMeshPhongMaterial||ke.isMeshStandardMaterial||ke.isShadowMaterial||ke.isShaderMaterial&&ke.lights===!0})(I),ae.lightsStateVersion=Se,ae.needsLights&&(Pe.ambientLightColor.value=ne.state.ambient,Pe.lightProbe.value=ne.state.probe,Pe.directionalLights.value=ne.state.directional,Pe.directionalLightShadows.value=ne.state.directionalShadow,Pe.spotLights.value=ne.state.spot,Pe.spotLightShadows.value=ne.state.spotShadow,Pe.rectAreaLights.value=ne.state.rectArea,Pe.ltc_1.value=ne.state.rectAreaLTC1,Pe.ltc_2.value=ne.state.rectAreaLTC2,Pe.pointLights.value=ne.state.point,Pe.pointLightShadows.value=ne.state.pointShadow,Pe.hemisphereLights.value=ne.state.hemi,Pe.directionalShadowMap.value=ne.state.directionalShadowMap,Pe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Pe.spotShadowMap.value=ne.state.spotShadowMap,Pe.spotLightMatrix.value=ne.state.spotLightMatrix,Pe.spotLightMap.value=ne.state.spotLightMap,Pe.pointShadowMap.value=ne.state.pointShadowMap,Pe.pointShadowMatrix.value=ne.state.pointShadowMatrix),ae.currentProgram=Ce,ae.uniformsList=null,Ce}function vo(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Ji.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function xo(I,j){let ee=B.get(I);ee.outputColorSpace=j.outputColorSpace,ee.batching=j.batching,ee.instancing=j.instancing,ee.instancingColor=j.instancingColor,ee.skinning=j.skinning,ee.morphTargets=j.morphTargets,ee.morphNormals=j.morphNormals,ee.morphColors=j.morphColors,ee.morphTargetsCount=j.morphTargetsCount,ee.numClippingPlanes=j.numClippingPlanes,ee.numIntersection=j.numClipIntersection,ee.vertexAlphas=j.vertexAlphas,ee.vertexTangents=j.vertexTangents,ee.toneMapping=j.toneMapping}ci.setAnimationLoop((function(I){is&&is(I)})),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(I){is=I,it.setAnimationLoop(I),I===null?ci.stop():ci.start()},it.addEventListener("sessionstart",uo),it.addEventListener("sessionend",po),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(j),j=it.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,j,C),m=Oe.get(I,g.length),m.init(),g.push(m),b.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),E.setFromProjectionMatrix(b),F=this.localClippingEnabled,w=ve.init(this.clippingPlanes,F),v=Ae.get(I,y.length),v.init(),y.push(v),mo(I,j,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(J,te),this.info.render.frame++,w===!0&&ve.beginShadows();let ee=m.state.shadowsArray;if(xe.render(ee,I,j),w===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),ye.render(v,I),m.setupLights(x._useLegacyLights),j.isArrayCamera){let ae=j.cameras;for(let ne=0,fe=ae.length;ne<fe;ne++){let Se=ae[ne];fo(v,I,Se,Se.viewport)}}else fo(v,I,j);C!==null&&(N.updateMultisampleRenderTarget(C),N.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(x,I,j),$e.resetDefaultState(),H=-1,V=null,g.pop(),m=g.length>0?g[g.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,j,ee){B.get(I.texture).__webglTexture=j,B.get(I.depthTexture).__webglTexture=ee;let ae=B.get(I);ae.__hasExternalTextures=!0,ae.__hasExternalTextures&&(ae.__autoAllocateDepthBuffer=ee===void 0,ae.__autoAllocateDepthBuffer||P.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,j){let ee=B.get(I);ee.__webglFramebuffer=j,ee.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ee=0){C=I,U=j,_=ee;let ae=!0,ne=null,fe=!1,Se=!1;if(I){let Me=B.get(I);Me.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(K.FRAMEBUFFER,null),ae=!1):Me.__webglFramebuffer===void 0?N.setupRenderTarget(I):Me.__hasExternalTextures&&N.rebindTextures(I,B.get(I.texture).__webglTexture,B.get(I.depthTexture).__webglTexture);let _e=I.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(Se=!0);let Re=B.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ne=Array.isArray(Re[j])?Re[j][ee]:Re[j],fe=!0):ne=O.isWebGL2&&I.samples>0&&N.useMultisampledRTT(I)===!1?B.get(I).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[ee]:Re,G.copy(I.viewport),$.copy(I.scissor),L=I.scissorTest}else G.copy(W).multiplyScalar(ie).floor(),$.copy(Z).multiplyScalar(ie).floor(),L=de;if(S.bindFramebuffer(K.FRAMEBUFFER,ne)&&O.drawBuffers&&ae&&S.drawBuffers(I,ne),S.viewport(G),S.scissor($),S.setScissorTest(L),fe){let Me=B.get(I.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me.__webglTexture,ee)}else if(Se){let Me=B.get(I.texture),_e=j||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Me.__webglTexture,ee||0,_e)}H=-1},this.readRenderTargetPixels=function(I,j,ee,ae,ne,fe,Se){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=B.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Me=Me[Se]),Me){S.bindFramebuffer(K.FRAMEBUFFER,Me);try{let _e=I.texture,Re=_e.format,Ce=_e.type;if(Re!==Pt&&Qe.convert(Re)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Pe=Ce===bn&&(P.has("EXT_color_buffer_half_float")||O.isWebGL2&&P.has("EXT_color_buffer_float"));if(!(Ce===Mi||Qe.convert(Ce)===K.getParameter(K.IMPLEMENTATION_COLOR_READ_TYPE)||Ce===ni&&(O.isWebGL2||P.has("OES_texture_float")||P.has("WEBGL_color_buffer_float"))||Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=I.width-ae&&ee>=0&&ee<=I.height-ne&&K.readPixels(j,ee,ae,ne,Qe.convert(Re),Qe.convert(Ce),fe)}finally{let _e=C!==null?B.get(C).__webglFramebuffer:null;S.bindFramebuffer(K.FRAMEBUFFER,_e)}}},this.copyFramebufferToTexture=function(I,j,ee=0){let ae=Math.pow(2,-ee),ne=Math.floor(j.image.width*ae),fe=Math.floor(j.image.height*ae);N.setTexture2D(j,0),K.copyTexSubImage2D(K.TEXTURE_2D,ee,0,0,I.x,I.y,ne,fe),S.unbindTexture()},this.copyTextureToTexture=function(I,j,ee,ae=0){let ne=j.image.width,fe=j.image.height,Se=Qe.convert(ee.format),Me=Qe.convert(ee.type);N.setTexture2D(ee,0),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,ee.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,ee.unpackAlignment),j.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,ae,I.x,I.y,ne,fe,Se,Me,j.image.data):j.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,ae,I.x,I.y,j.mipmaps[0].width,j.mipmaps[0].height,Se,j.mipmaps[0].data):K.texSubImage2D(K.TEXTURE_2D,ae,I.x,I.y,Se,Me,j.image),ae===0&&ee.generateMipmaps&&K.generateMipmap(K.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(I,j,ee,ae,ne=0){if(x.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let fe=I.max.x-I.min.x+1,Se=I.max.y-I.min.y+1,Me=I.max.z-I.min.z+1,_e=Qe.convert(ae.format),Re=Qe.convert(ae.type),Ce;if(ae.isData3DTexture)N.setTexture3D(ae,0),Ce=K.TEXTURE_3D;else{if(!ae.isDataArrayTexture&&!ae.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");N.setTexture2DArray(ae,0),Ce=K.TEXTURE_2D_ARRAY}K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,ae.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,ae.unpackAlignment);let Pe=K.getParameter(K.UNPACK_ROW_LENGTH),ke=K.getParameter(K.UNPACK_IMAGE_HEIGHT),St=K.getParameter(K.UNPACK_SKIP_PIXELS),Nt=K.getParameter(K.UNPACK_SKIP_ROWS),hi=K.getParameter(K.UNPACK_SKIP_IMAGES),He=ee.isCompressedTexture?ee.mipmaps[ne]:ee.image;K.pixelStorei(K.UNPACK_ROW_LENGTH,He.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,He.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,I.min.x),K.pixelStorei(K.UNPACK_SKIP_ROWS,I.min.y),K.pixelStorei(K.UNPACK_SKIP_IMAGES,I.min.z),ee.isDataTexture||ee.isData3DTexture?K.texSubImage3D(Ce,ne,j.x,j.y,j.z,fe,Se,Me,_e,Re,He.data):ee.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),K.compressedTexSubImage3D(Ce,ne,j.x,j.y,j.z,fe,Se,Me,_e,He.data)):K.texSubImage3D(Ce,ne,j.x,j.y,j.z,fe,Se,Me,_e,Re,He),K.pixelStorei(K.UNPACK_ROW_LENGTH,Pe),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ke),K.pixelStorei(K.UNPACK_SKIP_PIXELS,St),K.pixelStorei(K.UNPACK_SKIP_ROWS,Nt),K.pixelStorei(K.UNPACK_SKIP_IMAGES,hi),ne===0&&ae.generateMipmaps&&K.generateMipmap(Ce),S.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),S.unbindTexture()},this.resetState=function(){U=0,_=0,C=null,S.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Za?"display-p3":"srgb",t.unpackColorSpace=Ne.workingColorSpace===Qr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Je?wi:sc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===wi?Je:Xt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},da=class extends Tn{};da.prototype.isWebGL1Renderer=!0;var Vr=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var rd=new R;var sd=new R,ad=new R,od=new R,ld=new oe,cd=new oe,hd=new we,ud=new R,dd=new R,pd=new R,md=new oe,fd=new oe,gd=new oe;var vd=new R,xd=new R;var yd=new R,Ad=new Ve,Sd=new Ve,Md=new R,bd=new we,Ed=new R,wd=new Ot,_d=new we,Td=new _i;var Rd=new we,Cd=new we;var Id=new we,Pd=new we;var Ud=new Dt,Ld=new we,Dd=new tt,Od=new Ot;var pa=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];n.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Nd=new we,Bd=new we,Vd=new we,Fd=new we,zd=new en,kd=new Dt,Hd=new Ot,Gd=new R,Wd=new pa,qd=new tt;var Xd=new R,jd=new R,Jd=new we,Yd=new _i,Zd=new Ot;var Kd=new R,Qd=new R;var $d=new we,ep=new _i,tp=new Ot,ip=new R;var At=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new oe:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new R,n=[],s=[],a=[],o=new R,l=new we;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(et(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(et(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rn=class extends At{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new oe,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ma=class extends Rn{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qa(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,n(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var ur=new R,Bs=new Qa,Vs=new Qa,Fs=new Qa,fa=class extends At{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new R){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(ur.subVectors(n[0],n[1]).add(n[0]),o=ur);let d=n[c%s],u=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(ur.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=ur),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Bs.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,v,m),Vs.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,v,m),Fs.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Bs.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),Vs.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),Fs.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(Bs.calc(h),Vs.calc(h),Fs.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vl(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function yn(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function An(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var Fr=class extends At{constructor(e=new oe,t=new oe,i=new oe,n=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new oe){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(An(e,n.x,s.x,a.x,o.x),An(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends At{constructor(e=new R,t=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new R){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(An(e,n.x,s.x,a.x,o.x),An(e,n.y,s.y,a.y,o.y),An(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zr=class extends At{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends At{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends At{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(yn(e,n.x,s.x,a.x),yn(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends At{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(yn(e,n.x,s.x,a.x),yn(e,n.y,s.y,a.y),yn(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends At{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Vl(o,l.x,c.x,h.x,d.x),Vl(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new oe().fromArray(n))}return this}},Wr=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:fa,CubicBezierCurve:Fr,CubicBezierCurve3:ga,EllipseCurve:Rn,LineCurve:zr,LineCurve3:va,QuadraticBezierCurve:kr,QuadraticBezierCurve3:Hr,SplineCurve:Gr}),xa=class extends At{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wr[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Wr[n.type]().fromJSON(n))}return this}},Cn=class extends xa{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zr(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new kr(this.currentPoint.clone(),new oe(e,t),new oe(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new Fr(this.currentPoint.clone(),new oe(e,t),new oe(i,n),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Gr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new Rn(e,t,i,n,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qr=class r extends Xe{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=et(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new R,u=new oe,p=new R,f=new R,v=new R,m=0,y=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,y=e[g+1].y-e[g].y,p.x=1*y,p.y=-m,p.z=0*y,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[g+1].x-e[g].x,y=e[g+1].y-e[g].y,p.x=1*y,p.y=-m,p.z=0*y,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let g=0;g<=t;g++){let x=i+g*h*n,T=Math.sin(x),U=Math.cos(x);for(let _=0;_<=e.length-1;_++){d.x=e[_].x*T,d.y=e[_].y,d.z=e[_].x*U,a.push(d.x,d.y,d.z),u.x=g/t,u.y=_/(e.length-1),o.push(u.x,u.y);let C=l[3*_+0]*T,H=l[3*_+1],V=l[3*_+0]*U;c.push(C,H,V)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){let T=x+g*e.length,U=T,_=T+e.length,C=T+e.length+1,H=T+1;s.push(U,_,H),s.push(C,H,_)}this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ya=class r extends qr{constructor(e=1,t=1,i=4,n=8){let s=new Cn;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Aa=class r extends Xe{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new R,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class r extends Xe{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,v=[],m=i/2,y=0;function g(x){let T=f,U=new oe,_=new R,C=0,H=x===!0?e:t,V=x===!0?1:-1;for(let $=1;$<=n;$++)d.push(0,m*V,0),u.push(0,V,0),p.push(.5,.5),f++;let G=f;for(let $=0;$<=n;$++){let L=$/n*l+o,X=Math.cos(L),q=Math.sin(L);_.x=H*q,_.y=m*V,_.z=H*X,d.push(_.x,_.y,_.z),u.push(0,V,0),U.x=.5*X+.5,U.y=.5*q*V+.5,p.push(U.x,U.y),f++}for(let $=0;$<n;$++){let L=T+$,X=G+$;x===!0?h.push(X,X+1,L):h.push(X+1,X,L),C+=3}c.addGroup(y,C,x===!0?1:2),y+=C}(function(){let x=new R,T=new R,U=0,_=(t-e)/i;for(let C=0;C<=s;C++){let H=[],V=C/s,G=V*(t-e)+e;for(let $=0;$<=n;$++){let L=$/n,X=L*l+o,q=Math.sin(X),se=Math.cos(X);T.x=G*q,T.y=-V*i+m,T.z=G*se,d.push(T.x,T.y,T.z),x.set(q,_,se).normalize(),u.push(x.x,x.y,x.z),p.push(L,1-V),H.push(f++)}v.push(H)}for(let C=0;C<n;C++)for(let H=0;H<s;H++){let V=v[H][C],G=v[H+1][C],$=v[H+1][C+1],L=v[H][C+1];h.push(V,G,L),h.push(G,$,L),U+=6}c.addGroup(y,U,0),y+=U})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class r extends tn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ri=class r extends Xe{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(u,p,f,v){let m=v+1,y=[];for(let g=0;g<=m;g++){y[g]=[];let x=u.clone().lerp(f,g/m),T=p.clone().lerp(f,g/m),U=m-g;for(let _=0;_<=U;_++)y[g][_]=_===0&&g===m?x:x.clone().lerp(T,_/U)}for(let g=0;g<m;g++)for(let x=0;x<2*(m-g)-1;x++){let T=Math.floor(x/2);x%2==0?(l(y[g][T+1]),l(y[g+1][T]),l(y[g][T])):(l(y[g][T+1]),l(y[g+1][T+1]),l(y[g+1][T]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,v){v<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new R,f=new R,v=new R;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,u)})(n),(function(u){let p=new R;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let u=new R;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let v=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-m)}var p;(function(){let f=new R,v=new R,m=new R,y=new R,g=new oe,x=new oe,T=new oe;for(let U=0,_=0;U<s.length;U+=9,_+=6){f.set(s[U+0],s[U+1],s[U+2]),v.set(s[U+3],s[U+4],s[U+5]),m.set(s[U+6],s[U+7],s[U+8]),g.set(a[_+0],a[_+1]),x.set(a[_+2],a[_+3]),T.set(a[_+4],a[_+5]),y.copy(f).add(v).add(m).divideScalar(3);let C=d(y);h(g,_+0,f,C),h(x,_+2,v,C),h(T,_+4,m,C)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],y=a[f+4],g=Math.max(v,m,y),x=Math.min(v,m,y);g>.9&&x<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),y<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ma=class r extends Ri{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dr=new R,pr=new R,zs=new R,mr=new Si,ba=class extends Xe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(xr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:y}=mr;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),mr.getNormal(zs),d[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let x=(g+1)%3,T=d[g],U=d[x],_=mr[h[g]],C=mr[h[x]],H=`${T}_${U}`,V=`${U}_${T}`;V in u&&u[V]?(zs.dot(u[V].normal)<=s&&(p.push(_.x,_.y,_.z),p.push(C.x,C.y,C.z)),u[V]=null):H in u||(u[H]={index0:c[g],index1:c[x],normal:zs.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:m}=u[f];dr.fromBufferAttribute(o,v),pr.fromBufferAttribute(o,m),p.push(dr.x,dr.y,dr.z),p.push(pr.x,pr.y,pr.z)}this.setAttribute("position",new be(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},nn=class extends Cn{constructor(e){super(e),this.uuid=sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Cn().fromJSON(n))}return this}},Pu=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Fl(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(f,v,m,y){let g=[],x,T,U,_,C;for(x=0,T=v.length;x<T;x++)U=v[x]*y,_=x<T-1?v[x+1]*y:f.length,C=Fl(f,U,_,y,!1),C===C.next&&(C.steiner=!0),g.push(Fu(C));for(g.sort(Nu),x=0;x<g.length;x++)m=Bu(g[x],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<n;f+=t)d=r[f],u=r[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return In(s,a,t,o,l,p,0),a};function Fl(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=zl(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=zl(s,r[s],r[s+1],a);return a&&es(a,a.next)&&(Un(a),a=a.next),a}function Ci(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!es(i,i.next)&&Ge(i.prev,i,i.next)!==0)i=i.next;else{if(Un(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function In(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=Ea(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,y,g,x,T,U,_,C,H=1;do{for(y=v,v=null,T=null,U=0;y;){for(U++,g=y,_=0,m=0;m<H&&(_++,g=g.nextZ,g);m++);for(C=H;_>0||C>0&&g;)_!==0&&(C===0||!g||y.z<=g.z)?(x=y,y=y.nextZ,_--):(x=g,g=g.nextZ,C--),T?T.nextZ=x:v=x,x.prevZ=T,T=x;y=g}T.nextZ=null,H*=2}while(U>1)})(f)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Lu(r,i,n,s):Uu(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Un(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?In(r=Du(Ci(r),e,t),e,t,i,n,s,2):a===2&&Ou(r,e,t,i,n,s):In(Ci(r),e,t,i,n,s,1);break}}function Uu(r){let e=r.prev,t=r,i=r.next;if(Ge(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=n>s?n>a?n:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Xi(n,o,s,l,a,c,f.x,f.y)&&Ge(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Lu(r,e,t,i){let n=r.prev,s=r,a=r.next;if(Ge(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,y=Ea(p,f,e,t,i),g=Ea(v,m,e,t,i),x=r.prevZ,T=r.nextZ;for(;x&&x.z>=y&&T&&T.z<=g;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&Xi(o,h,l,d,c,u,x.x,x.y)&&Ge(x.prev,x,x.next)>=0||(x=x.prevZ,T.x>=p&&T.x<=v&&T.y>=f&&T.y<=m&&T!==n&&T!==a&&Xi(o,h,l,d,c,u,T.x,T.y)&&Ge(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;x&&x.z>=y;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&Xi(o,h,l,d,c,u,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;T&&T.z<=g;){if(T.x>=p&&T.x<=v&&T.y>=f&&T.y<=m&&T!==n&&T!==a&&Xi(o,h,l,d,c,u,T.x,T.y)&&Ge(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Du(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!es(n,s)&&fc(n,i,i.next,s)&&Pn(n,s)&&Pn(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Un(i),Un(i.next),i=r=s),i=i.next}while(i!==r);return Ci(i)}function Ou(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zu(a,o)){let l=gc(a,o);return a=Ci(a,a.next),l=Ci(l,l.next),In(a,e,t,i,n,s,0),void In(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function Nu(r,e){return r.x-e.x}function Bu(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&Xi(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Pn(o,n)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&Vu(a,o)))&&(a=o,v=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let i=gc(t,r);return Ci(i,i.next),Ci(t,t.next)}function Vu(r,e){return Ge(r.prev,r,e.prev)<0&&Ge(e.next,r,r.next)<0}function Ea(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Fu(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Xi(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function zu(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&fc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(Pn(r,e)&&Pn(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(Ge(r.prev,r,e.prev)||Ge(r,e.prev,e))||es(r,e)&&Ge(r.prev,r,r.next)>0&&Ge(e.prev,e,e.next)>0)}function Ge(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function es(r,e){return r.x===e.x&&r.y===e.y}function fc(r,e,t,i){let n=gr(Ge(r,e,t)),s=gr(Ge(r,e,i)),a=gr(Ge(t,i,r)),o=gr(Ge(t,i,e));return n!==s&&a!==o||!(n!==0||!fr(r,t,e))||!(s!==0||!fr(r,i,e))||!(a!==0||!fr(t,r,i))||!(o!==0||!fr(t,e,i))}function fr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function gr(r){return r>0?1:r<0?-1:0}function Pn(r,e){return Ge(r.prev,r,r.next)<0?Ge(r,e,r.next)>=0&&Ge(r,r.prev,e)>=0:Ge(r,e,r.prev)<0||Ge(r,r.next,e)<0}function gc(r,e){let t=new wa(r.i,r.x,r.y),i=new wa(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function zl(r,e,t,i){let n=new wa(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Un(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function wa(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var si=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];kl(e),Hl(i,e);let a=e.length;t.forEach(kl);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Hl(i,t[l]);let o=Pu(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function kl(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Hl(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var _a=class r extends Xe{constructor(e=new nn([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:ku,x,T,U,_,C,H=!1;y&&(x=y.getSpacedPoints(h),H=!0,u=!1,T=y.computeFrenetFrames(h,!1),U=new R,_=new R,C=new R),u||(m=0,p=0,f=0,v=0);let V=o.extractPoints(c),G=V.shape,$=V.holes;if(!si.isClockWise(G)){G=G.reverse();for(let D=0,A=$.length;D<A;D++){let M=$[D];si.isClockWise(M)&&($[D]=M.reverse())}}let L=si.triangulateShape(G,$),X=G;for(let D=0,A=$.length;D<A;D++){let M=$[D];G=G.concat(M)}function q(D,A,M){return A||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(A,M)}let se=G.length,ge=L.length;function ie(D,A,M){let P,O,S,z=D.x-A.x,B=D.y-A.y,N=M.x-D.x,Y=M.y-D.y,he=z*z+B*B,re=z*Y-B*N;if(Math.abs(re)>Number.EPSILON){let le=Math.sqrt(he),me=Math.sqrt(N*N+Y*Y),ue=A.x-B/le,ce=A.y+z/le,Ae=((M.x-Y/me-ue)*Y-(M.y+N/me-ce)*N)/(z*Y-B*N);P=ue+z*Ae-D.x,O=ce+B*Ae-D.y;let Oe=P*P+O*O;if(Oe<=2)return new oe(P,O);S=Math.sqrt(Oe/2)}else{let le=!1;z>Number.EPSILON?N>Number.EPSILON&&(le=!0):z<-Number.EPSILON?N<-Number.EPSILON&&(le=!0):Math.sign(B)===Math.sign(Y)&&(le=!0),le?(P=-B,O=z,S=Math.sqrt(he)):(P=z,O=B,S=Math.sqrt(he/2))}return new oe(P/S,O/S)}let J=[];for(let D=0,A=X.length,M=A-1,P=D+1;D<A;D++,M++,P++)M===A&&(M=0),P===A&&(P=0),J[D]=ie(X[D],X[M],X[P]);let te=[],W,Z=J.concat();for(let D=0,A=$.length;D<A;D++){let M=$[D];W=[];for(let P=0,O=M.length,S=O-1,z=P+1;P<O;P++,S++,z++)S===O&&(S=0),z===O&&(z=0),W[P]=ie(M[P],M[S],M[z]);te.push(W),Z=Z.concat(W)}for(let D=0;D<m;D++){let A=D/m,M=p*Math.cos(A*Math.PI/2),P=f*Math.sin(A*Math.PI/2)+v;for(let O=0,S=X.length;O<S;O++){let z=q(X[O],J[O],P);w(z.x,z.y,-M)}for(let O=0,S=$.length;O<S;O++){let z=$[O];W=te[O];for(let B=0,N=z.length;B<N;B++){let Y=q(z[B],W[B],P);w(Y.x,Y.y,-M)}}}let de=f+v;for(let D=0;D<se;D++){let A=u?q(G[D],Z[D],de):G[D];H?(_.copy(T.normals[0]).multiplyScalar(A.x),U.copy(T.binormals[0]).multiplyScalar(A.y),C.copy(x[0]).add(_).add(U),w(C.x,C.y,C.z)):w(A.x,A.y,0)}for(let D=1;D<=h;D++)for(let A=0;A<se;A++){let M=u?q(G[A],Z[A],de):G[A];H?(_.copy(T.normals[D]).multiplyScalar(M.x),U.copy(T.binormals[D]).multiplyScalar(M.y),C.copy(x[D]).add(_).add(U),w(C.x,C.y,C.z)):w(M.x,M.y,d/h*D)}for(let D=m-1;D>=0;D--){let A=D/m,M=p*Math.cos(A*Math.PI/2),P=f*Math.sin(A*Math.PI/2)+v;for(let O=0,S=X.length;O<S;O++){let z=q(X[O],J[O],P);w(z.x,z.y,d+M)}for(let O=0,S=$.length;O<S;O++){let z=$[O];W=te[O];for(let B=0,N=z.length;B<N;B++){let Y=q(z[B],W[B],P);H?w(Y.x,Y.y+x[h-1].y,x[h-1].x+M):w(Y.x,Y.y,d+M)}}}function E(D,A){let M=D.length;for(;--M>=0;){let P=M,O=M-1;O<0&&(O=D.length-1);for(let S=0,z=h+2*m;S<z;S++){let B=se*S,N=se*(S+1);Q(A+P+B,A+O+B,A+O+N,A+P+N)}}}function w(D,A,M){l.push(D),l.push(A),l.push(M)}function F(D,A,M){b(D),b(A),b(M);let P=n.length/3,O=g.generateTopUV(i,n,P-3,P-2,P-1);k(O[0]),k(O[1]),k(O[2])}function Q(D,A,M,P){b(D),b(A),b(P),b(A),b(M),b(P);let O=n.length/3,S=g.generateSideWallUV(i,n,O-6,O-3,O-2,O-1);k(S[0]),k(S[1]),k(S[3]),k(S[1]),k(S[2]),k(S[3])}function b(D){n.push(l[3*D+0]),n.push(l[3*D+1]),n.push(l[3*D+2])}function k(D){s.push(D.x),s.push(D.y)}(function(){let D=n.length/3;if(u){let A=0,M=se*A;for(let P=0;P<ge;P++){let O=L[P];F(O[2]+M,O[1]+M,O[0]+M)}A=h+2*m,M=se*A;for(let P=0;P<ge;P++){let O=L[P];F(O[0]+M,O[1]+M,O[2]+M)}}else{for(let A=0;A<ge;A++){let M=L[A];F(M[2],M[1],M[0])}for(let A=0;A<ge;A++){let M=L[A];F(M[0]+se*h,M[1]+se*h,M[2]+se*h)}}i.addGroup(D,n.length/3-D,0)})(),(function(){let D=n.length/3,A=0;E(X,A),A+=X.length;for(let M=0,P=$.length;M<P;M++){let O=$[M];E(O,A),A+=O.length}i.addGroup(D,n.length/3-D,1)})()}this.setAttribute("position",new be(n,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Wr[n.type]().fromJSON(n)),new r(i,e.options)}},ku={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new oe(s,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*n],p=e[3*n+1],f=e[3*n+2],v=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-d),new oe(u,1-f),new oe(v,1-y)]:[new oe(o,1-l),new oe(h,1-d),new oe(p,1-f),new oe(m,1-y)]}},Ta=class r extends Ri{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ra=class r extends Ri{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ca=class r extends Xe{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new R,f=new oe;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let y=s+m/i*a;p.x=d*Math.cos(y),p.y=d*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let v=0;v<n;v++){let m=v*(i+1);for(let y=0;y<i;y++){let g=y+m,x=g,T=g+i+1,U=g+i+2,_=g+1;o.push(x,T,_),o.push(T,U,_)}}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ln=class r extends Xe{constructor(e=new nn([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;si.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=f.length;m<y;m++){let g=f[m];si.isClockWise(g)===!0&&(f[m]=g.reverse())}let v=si.triangulateShape(p,f);for(let m=0,y=f.length;m<y;m++){let g=f[m];p=p.concat(g)}for(let m=0,y=p.length;m<y;m++){let g=p[m];n.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let m=0,y=v.length;m<y;m++){let g=v[m],x=g[0]+d,T=g[1]+d,U=g[2]+d;i.push(x,T,U),l+=3}}this.setIndex(i),this.setAttribute("position",new be(n,3)),this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},Ia=class r extends Xe{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new R,u=new R,p=[],f=[],v=[],m=[];for(let y=0;y<=i;y++){let g=[],x=y/i,T=0;y===0&&a===0?T=.5/t:y===i&&l===Math.PI&&(T=-.5/t);for(let U=0;U<=t;U++){let _=U/t;d.x=-e*Math.cos(n+_*s)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(n+_*s)*Math.sin(a+x*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(_+T,1-x),g.push(c++)}h.push(g)}for(let y=0;y<i;y++)for(let g=0;g<t;g++){let x=h[y][g+1],T=h[y][g],U=h[y+1][g],_=h[y+1][g+1];(y!==0||a>0)&&p.push(x,T,_),(y!==i-1||l<Math.PI)&&p.push(T,U,_)}this.setIndex(p),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Pa=class r extends Ri{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ua=class r extends Xe{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new R,d=new R,u=new R;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let v=f/n*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let v=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,y=(n+1)*(p-1)+f,g=(n+1)*p+f;a.push(v,m,g),a.push(m,y,g)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},La=class r extends Xe{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new R,u=new R,p=new R,f=new R,v=new R,m=new R,y=new R;for(let x=0;x<=i;++x){let T=x/i*s*Math.PI*2;g(T,s,a,e,p),g(T+.01,s,a,e,f),m.subVectors(f,p),y.addVectors(f,p),v.crossVectors(m,y),y.crossVectors(v,m),v.normalize(),y.normalize();for(let U=0;U<=n;++U){let _=U/n*Math.PI*2,C=-t*Math.cos(_),H=t*Math.sin(_);d.x=p.x+(C*y.x+H*v.x),d.y=p.y+(C*y.y+H*v.y),d.z=p.z+(C*y.z+H*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(x/i),h.push(U/n)}}for(let x=1;x<=i;x++)for(let T=1;T<=n;T++){let U=(n+1)*(x-1)+(T-1),_=(n+1)*x+(T-1),C=(n+1)*x+T,H=(n+1)*(x-1)+T;o.push(U,_,H),o.push(_,C,H)}function g(x,T,U,_,C){let H=Math.cos(x),V=Math.sin(x),G=U/T*x,$=Math.cos(G);C.x=_*(2+$)*.5*H,C.y=_*(2+$)*V*.5,C.z=_*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Da=class r extends Xe{constructor(e=new Hr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new oe,h=new R,d=[],u=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let y=a.normals[m],g=a.binormals[m];for(let x=0;x<=n;x++){let T=x/n*Math.PI*2,U=Math.sin(T),_=-Math.cos(T);l.x=_*y.x+U*g.x,l.y=_*y.y+U*g.y,l.z=_*y.z+U*g.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=n;y++)c.x=m/t,c.y=y/n,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=n;y++){let g=(n+1)*(m-1)+(y-1),x=(n+1)*m+(y-1),T=(n+1)*m+y,U=(n+1)*(m-1)+y;f.push(g,x,U),f.push(x,T,U)}})()})(),this.setIndex(f),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Wr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Oa=class extends Xe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),y=o.getX(p+(v+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),Gl(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Gl(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Gl(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var np=Object.freeze({__proto__:null,BoxGeometry:li,CapsuleGeometry:ya,CircleGeometry:Aa,ConeGeometry:Sa,CylinderGeometry:tn,DodecahedronGeometry:Ma,EdgesGeometry:ba,ExtrudeGeometry:_a,IcosahedronGeometry:Ta,LatheGeometry:qr,OctahedronGeometry:Ra,PlaneGeometry:Dr,PolyhedronGeometry:Ri,RingGeometry:Ca,ShapeGeometry:Ln,SphereGeometry:Ia,TetrahedronGeometry:Pa,TorusGeometry:Ua,TorusKnotGeometry:La,TubeGeometry:Da,WireframeGeometry:Oa});var Dn=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function vr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Hu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var rn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Na=class extends rn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zo:s=e,o=2*t-i;break;case Ko:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zo:a=e,l=2*i-t;break;case Ko:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),v=f*f,m=v*f,y=-u*m+2*u*v-u*f,g=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*f+1,x=(-1-p)*m+(1.5+p)*v+.5*f,T=p*m-p*v;for(let U=0;U!==o;++U)s[U]=y*a[h+U]+g*a[c+U]+x*a[l+U]+T*a[d+U];return s}},Ba=class extends rn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Va=class extends rn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Rt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case Sr:t=this.InterpolantFactoryMethodLinear;break;case ps:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return ps}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Hu(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ps,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Rt.prototype.TimeBufferType=Float32Array,Rt.prototype.ValueBufferType=Float32Array,Rt.prototype.DefaultInterpolation=Sr;var yi=class extends Rt{};yi.prototype.ValueTypeName="bool",yi.prototype.ValueBufferType=Array,yi.prototype.DefaultInterpolation=Ar,yi.prototype.InterpolantFactoryMethodLinear=void 0,yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Rt{};Fa.prototype.ValueTypeName="color";var za=class extends Rt{};za.prototype.ValueTypeName="number";var ka=class extends rn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Lt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Sn=class extends Rt{InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};Sn.prototype.ValueTypeName="quaternion",Sn.prototype.DefaultInterpolation=Sr,Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Rt{};Ai.prototype.ValueTypeName="string",Ai.prototype.ValueBufferType=Array,Ai.prototype.DefaultInterpolation=Ar,Ai.prototype.InterpolantFactoryMethodLinear=void 0,Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Rt{};Ha.prototype.ValueTypeName="vector";var Wl={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ga=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Gu=new Ga,On=class{constructor(e){this.manager=e!==void 0?e:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};On.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends On{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Wl.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=En("img");function l(){h(),Wl.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),n&&n(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Xr=class extends On{constructor(e){super(e)}load(e,t,i,n){let s=new xt,a=new Wa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,n),s}},Nn=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},jr=class extends Nn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ks=new we,ql=new R,Xl=new R,Jr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new en,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),Xl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xl),t.updateMatrixWorld(),ks.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ks),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ks)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var jl=new we,gn=new R,Hs=new R,qa=class extends Jr{constructor(){super(new at(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),gn.setFromMatrixPosition(e.matrixWorld),i.position.copy(gn),Hs.copy(i.position),Hs.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Hs),i.updateMatrixWorld(),n.makeTranslation(-gn.x,-gn.y,-gn.z),jl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl)}},Bn=class extends Nn{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new qa}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xa=class extends Jr{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Nn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Xa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rp=new we,sp=new we,ap=new we;var op=new R,lp=new Lt,cp=new R,hp=new R;var up=new R,dp=new Lt,pp=new R,mp=new R;var $a="\\[\\]\\.:\\/",Wu=new RegExp("["+$a+"]","g"),Gs="[^"+$a+"]",qu="[^"+$a.replace("\\.","")+"]",Xu=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Gs)+/(WCOD+)?/.source.replace("WCOD",qu)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gs)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gs)+"$"),ju=["material","materials","bones","map"],ze=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wu,"")}static parseTrackName(e){let t=Xu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ju.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=class{constructor(r,e,t){let i=t||ze.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray],ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fp=new Float32Array(1);var Zr=class{constructor(e,t,i=0,n=1/0){this.ray=new _i(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new wn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return ja(e,this,i,t),i.sort(Jl),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)ja(e[n],this,i,t);return i.sort(Jl),i}};function Jl(r,e){return r.distance-e.distance}function ja(r,e,t,i){if(r.layers.test(e.layers)&&r.raycast(e,t),i===!0){let n=r.children;for(let s=0,a=n.length;s<a;s++)ja(n[s],e,t,!0)}}var gp=new oe;var vp=new R,xp=new R;var yp=new R;var Ap=new R,Sp=new we,Mp=new we;var bp=new R,Ep=new Ie,wp=new Ie;var _p=new R,Tp=new R,Rp=new R;var Cp=new R,Ip=new _n;var Pp=new Dt;var Up=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Yu=`:host{all:initial;position:fixed;inset:0;z-index:999999;display:block;background:#f7f8f4;color:#173d33;color-scheme:light;font:14px/1.4 system-ui,sans-serif;--pine:#15483b;--line:#dce3dd}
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
#player{position:absolute;bottom:20px;left:4%;right:4%;padding:12px 15px;background:#10251fee;color:#fff;border-radius:15px;box-shadow:0 5px 18px #0002}
#player button{color:#fff;background:transparent;border-color:#ffffff44}
#scrub{flex:1;min-width:36px;accent-color:#ebc88d;padding:0}
.walk main{display:block;height:100dvh}.walk .stage{height:100%}.walk .tools,.walk .controls,.walk aside,.walk header{display:none}
.walk #label{position:absolute;top:18px;left:18px;background:#122c24df;color:white;border-radius:11px;padding:12px 18px;font-size:17px}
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
 #player{left:6px;right:6px;gap:4px;padding:7px;bottom:12px}#player button{font-size:12px;padding:5px 8px}
 .subrow{flex-wrap:wrap}dialog{padding:13px}td,th{font-size:12px}#status{display:none}
}
@media(max-width:490px){header strong{display:none}#room{max-width:108px}.tools button{padding:6px}.tools .push{margin-left:0}#player{flex-wrap:wrap}#scrub{order:-1;flex:1 0 100%}}

@media(max-width:490px){aside h2{display:none}#summary{margin:4px 0;font-size:11px}aside{padding-top:8px}#swatches{margin-top:5px}#swatches button{padding:4px}#swatches i{height:34px}}
@media(max-height:540px) and (min-width:540px){main{grid-template-columns:minmax(0,1fr) 270px;grid-template-rows:1fr}#fold{display:none}.fold main{grid-template-columns:1fr}.fold #fold{display:block}}
`,Zu=`<div class="app">
<header><button id="exit">\u2039 2D plan</button><strong>Design Studio</strong><small id="project"></small><span class="push" id="status" role="status"></span><button id="cost">Materials list</button><button id="tour">\u25B6 Walkthrough</button></header>
<main>
<section class="stage">
 <div class="tools"><select id="room" aria-label="Room"></select><button id="day" class="push">Daylight</button><button id="lights">Lights</button><button id="full">Full walls</button><button id="undo">Undo</button></div>
 <div id="view"></div>
 <div class="controls"><button id="minus" aria-label="Zoom out">\u2212</button><button id="plus" aria-label="Zoom in">+</button><button id="reset">Reset view</button><span>Drag to orbit \xB7 Select furniture to edit</span><button id="fold">Hide panel</button></div>
 <div id="label" hidden></div>
 <div class="player" id="player" hidden><button id="play">Pause</button><button id="prev" aria-label="Previous room">\u2039</button><input id="scrub" type="range" aria-label="Tour progress" min="0" step=".01"><button id="next" aria-label="Next room">\u203A</button><button id="fullscreen">Full screen</button><button id="stop">Exit tour</button></div>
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
`,to={warm:"data:image/jpeg;base64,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",dark:"data:image/jpeg;base64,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"},vc=[{brand:"CenturyLaminates",kind:"Laminate",url:"https://www.centuryply.com/centurylaminates/"},{brand:"Virgo",kind:"Laminate",url:"https://www.virgolam.com/catalogue"},{brand:"Advance",kind:"Laminate",url:"https://advancelam.com/view-download-folder/"},{brand:"Asian Paints \xB7 Royale",kind:"Paint",url:"https://www.asianpaints.com/products/paints-and-textures/interior-walls/royale.html"},{brand:"Berger \xB7 Silk",kind:"Paint",url:"https://www.bergerpaints.com/products/interior-wall-coatings/silk-glamor-soft-sheen"},{brand:"Birla Opus \xB7 Style",kind:"Paint",url:"https://www.birlaopus.com/shop-wall-paint/interiors/style-color-smart"},{brand:"Dulux \xB7 Velvet Touch",kind:"Paint",url:"https://www.dulux.in/en/velvet-touch"},{brand:"Nerolac",kind:"Paint",url:"https://www.nerolac.com/sites/default/files/interior-color-guide.pdf#page=100"}],Ku=[["Warm white","Paint","#f3eee2","matte"],["Ivory","Paint","#e8dec8","matte"],["Sage green","Paint","#a6b49a","matte"],["Slate blue","Paint","#7c96ab","matte"],["Clay","Paint","#c58c76","matte"],["Soft charcoal","Paint","#555c60","matte"],["Pearl white","Paint","#f1eee9","gloss"],["Natural oak","Laminate","#bc986c","wood"],["Walnut","Laminate","#765236","wood"],["Teak","Laminate","#a67546","wood"],["White ash","Laminate","#d8c8ad","wood"],["Ivory matte","Laminate","#e8dcc4","matte"],["Graphite","Laminate","#515556","matte"],["High gloss white","Laminate","#f3f3f1","gloss"],["Marble look","Flooring","#e4e2dd","gloss"],["Sandstone tile","Flooring","#d3bca4","matte"],["Light oak floor","Flooring","#c5a47c","wood"],["Grey vitrified tile","Flooring","#aeb0ac","gloss"],["Cream upholstery","Fabric","#d8cbb9","fabric"],["Olive upholstery","Fabric","#7f8b67","fabric"],["Blue upholstery","Fabric","#66839a","fabric"],["Stone grey","Countertop","#9da09c","matte"],["Black granite","Countertop","#434747","gloss"],["White quartz","Countertop","#eceae4","gloss"]].map(([r,e,t,i])=>({label:r,kind:e,color:t,finish:i}));function Qu(r,e){let t=new Tn({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.3:1.45)),t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=Ja;let i=t.domElement;r.append(i);let n=new at(40,1,12,8e4),s=new Vr,a=new Zr,o=[],l=new Map,c=new Map,h=new Map,d,u,p,f,v,m=.48,y=.61,g=1,x=!1,T=!1,U=!0,_=!0,C=!1,H=null,V=()=>{!C&&u&&t.render(s,n)};function G(b,k,D){typeof b=="string"&&(b={color:b});let A=JSON.stringify([b,b.texture||b.photo?k:0,b.texture||b.photo?D:0]);if(c.has(A))return c.get(A);let M=null,P=b.photo||to[b.texture]||b.finish==="wood"&&to.dark;if(P){if(!l.has(P)){if(l.size>=64){let B=l.keys().next().value;l.get(B).dispose(),l.delete(B)}let z=new Xr().load(P,()=>{C||(c.forEach(B=>{B.map&&(B.map.needsUpdate=!0)}),V())});z.colorSpace=Je,z.wrapS=z.wrapT=Mn,l.set(P,z)}M=l.get(P).clone();let S=b.grain==="horizontal";M.repeat.set(Math.max(.12,k/1250),Math.max(.12,D/2450)),M.center.set(.5,.5),M.rotation=S?Math.PI/2:0,M.needsUpdate=!0}let O=new Dn({color:b.photo?"#ffffff":b.color||"#d3c4ab",map:M,roughness:b.finish==="gloss"?.21:.79,metalness:.02});return b.finish==="glass"&&(O.transparent=!0,O.opacity=.52,O.depthWrite=!1),b.glow&&O.emissive.set(b.color).multiplyScalar(1.5),c.set(A,O),O}function $(b,k,D,A){let M=[b,k,D,A].join(":");if(h.has(M))return h.get(M);let P=A?3:1,O=new li(b,k,D,P,P,P);if(A){let S=O.attributes.position,z=Math.min(A,b*.45,k*.45,D*.45),B=new R(b/2-z,k/2-z,D/2-z);for(let N=0;N<S.count;N++){let Y=new R().fromBufferAttribute(S,N),he=Y.clone().clamp(B.clone().negate(),B);Y.sub(he).normalize().multiplyScalar(z).add(he),S.setXYZ(N,Y.x,Y.y,Y.z)}O.computeVertexNormals()}return h.set(M,O),O}function L(b,k,D,A,M,P,O,S,z=0){if(Math.min(M,P,O)<=0)return;let B=new tt($(M,P,O,z),G(S,M,P));return B.position.set(k,D,A),B.receiveShadow=!0,B.castShadow=!0,B.userData=b.userData,b.add(B),B}let X="#ad8550",q="#272727",se="#faf5eb",ge="#e2dacb",ie="#949b9b";function J(b){let k=new qt;k.userData={id:b.id},s.add(k);let D=b.facing||0,A=D%2?b.d:b.w,M=D%2?b.w:b.d,P=b.h,O=b.type,S=b.mountHeight??(O==="wallTv"?1200:O==="mirror"?1100:O==="ledStrip"?1350:O==="wall"||O==="glassWall"?1450:/panelLight|pendantLight|surfaceLight|coveLight/.test(O)?v-P:0);k.position.set(b.x+b.w/2,S,b.y+b.d/2),k.rotation.y=D*Math.PI/2;let z=b.materialRef||{color:b.color||"#b59874",finish:b.finish||"matte"},B=b.parts||{},N=(...re)=>L(k,...re);function Y(re,le=45,me=M){for(let ue of[-1,1])for(let ce of[-1,1])N(ue*A*.39,re/2,ce*me*.37,le,re,le,q,8)}function he(re,le,me){if(s.children.filter(ce=>ce.isPointLight).length>=4)return;let ue=new Bn(le,me,3800,2);ue.position.copy(k.position),ue.position.y+=re,s.add(ue)}if(["sofa","armchair","chair"].includes(O)){let re=O==="chair",le=P*.47,me=O==="sofa"?3:1,ue=re?0:A*(me===1?.14:.062);if(Y(re?le*.91:125),!re){N(0,le*.47,0,A-50,le*.58,M*.94,z,65);for(let ce of[-1,1])N(ce*(A-ue)/2,P*.42,0,ue,P*.61,M,z,57)}for(let ce=0;ce<me;ce++){let Ae=(A-2*ue)/me,Oe=(ce-(me-1)/2)*Ae;N(Oe,le,0,Ae-8,P*.19,M*.96,z,65),N(Oe,P*.73,-M*.39,Ae-6,P*.55,M*.22,z,74).rotation.x=-.12}if(me===3)for(let ce of[-1,1])N(ce*A*.33,P*.77,-M*.16,405,410,180,ce===1?"#a8ab83":"#eadfcb",79).rotation.z=ce*.22}else if(["queen","single"].includes(O)){N(0,P*.22,0,A,P*.36,M,z,50);for(let re=0;re<6;re++)N((re-2.5)*A/6,P*.54,-M*.475,A/6-5,P*.93,M*.07,z,42);N(0,P*.44,30,A*.99,P*.24,M*.92,"#faf6ed",80),N(0,P*.56,M*.15,A*1.015,P*.12,M*.72,"#e8e2d2",65),N(0,P*.62,M*.31,A*1.025,P*.06,M*.22,"#818c75",28);for(let re of[-1,1])N(re*A*.235,P*.645,-M*.29,A*.45,167,M*.22,"#f7f5ee",78).rotation.x=.19}else if(["coffee","dining","diningSet","desk","wfh"].includes(O)){let re=O==="diningSet";if(Y(P-48,62,re?M*.55:M),N(0,P-24,0,A,48,re?M*.55:M,z,24),re)for(let le of[-1,1])for(let me of[-1,0,1]){N(A*.32*me,420,M*le*.39,400,85,395,z,30),N(A*.32*me,622,M*le*.48,400,415,50,z,20);for(let ue of[-1,1])N(A*.32*me+ue*155,192,M*le*.39,42,385,330,q)}O==="coffee"&&(N(60,P+24,0,390,45,285,"#eee7ce"),N(26,P+64,0,340,35,260,"#55564a"))}else if(O==="lamp"||O==="pendantLight"){let re=O==="pendantLight";N(0,P/2,0,19,P,19,X),re||N(0,20,0,A*.67,40,A*.67,X);let le=new tt(new tn(A*.29,A*.49,P*.34,36),G(re?"#31332c":{color:"#f9e6bf",glow:U},A,P));le.position.y=re?P*.19:P*.79,le.userData=k.userData,k.add(le),U&&(N(0,re?10:P*.61,0,A*.6,12,A*.6,{color:"#ffdda4",glow:!0}),he(re?-45:P*.58,16763781,295e3))}else if(/Light$|ledStrip/.test(O))N(0,P/2,0,A,P,M,{color:U?"#ffebbf":"#dedcd1",glow:U}),U&&he(-50,16769200,69e4);else if(["wallTv","television","mirror","shower"].includes(O))N(0,P/2,0,A,P,M,q),N(0,P/2,M*.51,A*.97,P*.95,12,O==="mirror"||O==="shower"?"#afc8c9":"#19222c");else if(O==="hob"){N(0,P/2,0,A,P,M,q);for(let re of[-1,1])N(re*A*.25,P,0,155,15,155,ie,7)}else if(["fridge","washer","microwave","oven","dishwasher","ovenTower","microTall","rangeHood"].includes(O)){N(0,P/2,0,A-6,P,M-8,ie,12);let re=O==="fridge";N(0,P*.54,M*.5,A-20,re?14:P*.57,17,q),N(0,P*.79,M*.52,A*.8,24,45,"#585957"),O==="oven"&&N(0,P*.5,M*.52,A*.79,P*.34,12,"#393c3b")}else if(O==="wc")N(0,P*.3,0,A,P*.6,M,se,115),N(0,P*.73,-M*.4,A,P*.53,M*.2,se,35);else{let ve=function(ye,Be,We,Yt){for(let Qe=0;Qe<We;Qe++){let $e=(Qe+.5)*A/We-A/2;if(N($e,ye+Be/2,M/2-12,A/We-7,Be-7,23,Yt,3),O==="glassWall")for(let Zt of[-1,1])N($e+Zt*(A/We/2-16),ye+Be/2,M/2,22,Be,22,X);b.doors!==0&&N($e+(Qe%2?-1:1)*(A/We/2-40),ye+Be*.49,M/2+14,13,Math.min(Be*.43,265),20,X,6)}},re=O==="vanityMirror"||O==="mirrorDresser",le=["sink","base","drawers","island","vanity","vanityMirror","mirrorDresser"].includes(O),me=re?P*.46:P,ue=ro(b)?me*.22:0,ce=S?0:Math.min(me*.12,80),Ae=le?35:0;N(0,ce/2,0,A*.94,ce,M*.83,"#48413a"),N(0,(me+ce-Ae)/2,-13,A-5,me-ce-Ae,M-26,B.side||z,5);let Oe=Math.max(1,b.doors??(O==="pantry"?1:O==="wardrobe"?4:2)),xe=B.front||(O==="glassWall"?{color:"#718581",finish:"glass"}:z);if(O==="drawers")for(let ye=0;ye<3;ye++){let Be=(me-ce-Ae)/3;N(0,ce+(ye+.5)*Be,M/2-12,A-7,Be-8,22,xe),N(0,ce+(ye+.74)*Be,M/2+12,A*.35,12,21,X)}else ve(ce,me-ce-Ae-ue,Oe,xe);ue&&ve(me-ue,ue,Oe,B.loft||z),le&&N(0,me-17,6,A+3,34,M+35,B.top||ge,5),O==="sink"&&(N(0,me,0,A*.74,14,M*.62,ie,6),N(0,me+155,-M*.36,27,310,27,ie),N(0,me+310,-M*.25,27,27,M*.24,ie)),re&&N(0,me+(P-me)/2,-M*.45,A*.88,(P-me)*.94,25,"#b8cccc",9),S>1e3&&U&&N(0,-5,M*.33,A*.96,11,20,{color:"#ffe0ab",glow:!0})}}function te(){s.traverse(b=>{b.isMesh&&b.geometry.dispose(),b.isLight&&b.dispose?.()}),d?.material.dispose(),s.clear(),o.length=0,h.clear(),c.forEach(b=>{b.map?.dispose(),b.dispose()}),c.clear(),C&&(l.forEach(b=>b.dispose()),l.clear())}function W(b,k){te(),t.shadowMap.needsUpdate=!0,u=b,p=u.width,f=u.depth,v=u.height||2700,U=k.lights,_=k.day,x=k.full;let D=u.outline||[{x:0,y:0},{x:p,y:0},{x:p,y:f},{x:0,y:f}],A=new nn(D.map(Y=>new oe(Y.x,-Y.y))),M=new Ln(A),P=M.attributes.uv;for(let Y=0;Y<P.count;Y++)P.setXY(Y,P.getX(Y)/p,P.getY(Y)/f);d=new tt(M,new Dn({side:ot,color:"#fcfaf6",roughness:.94})),d.rotation.x=-Math.PI/2,d.position.y=v,d.visible=T,s.add(d);let O=new tt(M,G(u.surfaces?.floor||{texture:"warm",color:"#d6bc99",grain:"horizontal"},p,f));O.rotation.x=-Math.PI/2,O.receiveShadow=!0,s.add(O);let S=Math.sign(D.reduce((Y,he,re)=>{let le=D[(re+1)%D.length];return Y+he.x*le.y-le.x*he.y},0))||1;D.forEach((Y,he)=>{let re=D[(he+1)%D.length],le=re.x-Y.x,me=re.y-Y.y,ue=Math.hypot(le,me),ce=new qt;ce.position.set(Y.x,0,Y.y),ce.rotation.y=-Math.atan2(me,le),s.add(ce),o.push({group:ce,x:me*S/ue,z:-le*S/ue});let Ae=u.surfaces?.wall||"#f3ecdf",Oe=(xe,ye,Be,We)=>{ye>0&&L(ce,xe+ye/2,(Be+We)/2,-44*S,ye,We-Be,88,Ae)},ve=0;for(let xe of(u.openings||[]).filter(ye=>ye.edge===he).sort((ye,Be)=>ye.offset-Be.offset)){if(xe.offset<ve||xe.offset+xe.width>ue)continue;Oe(ve,xe.offset-ve,0,v);let ye=xe.kind==="window",Be=ye?850:0,We=Math.min(2220,v);if(Oe(xe.offset,xe.width,We,v),ye){Oe(xe.offset,xe.width,0,Be),L(ce,xe.offset+xe.width/2,(We+Be)/2,-60*S,xe.width,We-Be,10,{glow:_,color:_?"#c7e5f6":"#324056"}).castShadow=!1;for(let Yt of[0,.5,1])L(ce,xe.offset+Yt*xe.width,(Be+We)/2,0,35,We-Be,52,q);L(ce,xe.offset+xe.width/2,Be,0,xe.width+50,44,200,se)}ve=xe.offset+xe.width}Oe(ve,ue-ve,0,v)}),s.background=null;let z=new jr(_?16776439:13030911,16050911,_?1.87:.22);s.add(z);let B=new Yr(16772556,_?1.65:.06);B.position.set(p*.16,v*2.1,f*.92),B.target.position.set(p*.6,0,f*.3),s.add(B,B.target),B.castShadow=_,B.shadow.mapSize.set(1024,1024);let N=Math.max(p,f,v)*.85;if(Object.assign(B.shadow.camera,{left:-N,right:N,top:N,bottom:-N,near:10,far:5e4}),B.shadow.normalBias=6,B.shadow.bias=-35e-5,B.shadow.camera.updateProjectionMatrix(),U){let Y=new Bn(16770760,3e6,9500,2);Y.position.set(p/2,v-130,f/2),s.add(Y)}for(let Y of u.items)J(Y);r.style.background=_?"radial-gradient(ellipse at center,#fcfaf5,#e4e6de)":"radial-gradient(#474845,#202625)",de()}function Z(){if(!u)return;d.visible=!1;let b=n.aspect,D=Math.hypot(p,f,v)*.52/Math.sin(Math.atan(Math.tan(n.fov*Math.PI/360)*Math.min(1,b)))*g,A=new R(p/2,v*.39,f/2);n.position.set(Math.sin(m)*Math.cos(y),Math.sin(y),Math.cos(m)*Math.cos(y)).multiplyScalar(D).add(A),n.lookAt(A),o.forEach(M=>M.group.visible=x||M.x*Math.sin(m)+M.z*Math.cos(m)<-.01),V()}function de(){!u||!r.clientWidth||!r.clientHeight||((i.width!==Math.floor(r.clientWidth*t.getPixelRatio())||i.height!==Math.floor(r.clientHeight*t.getPixelRatio()))&&t.setSize(r.clientWidth,r.clientHeight,!1),n.aspect=r.clientWidth/r.clientHeight,n.updateProjectionMatrix(),T?(n.fov=n.aspect<1?88:67,n.updateProjectionMatrix(),V()):Z())}function E(b){T=!0,d.visible=!0,o.forEach(A=>A.group.visible=!0),n.fov=n.aspect<1?88:67,n.updateProjectionMatrix();let k=b*b*(3-2*b),D=H;n.position.lerpVectors(D.from,D.to,k),n.lookAt(D.look.x+(k-.5)*p*.23,D.look.y,D.look.z),V()}function w(){let b=u.outline;function k(z,B){if(b){let N=!1;for(let Y=0,he=b.length-1;Y<b.length;he=Y++){let re=b[Y],le=b[he];re.y>B!=le.y>B&&z<(le.x-re.x)*(B-re.y)/(le.y-re.y)+re.x&&(N=!N)}if(!N)return!1}return!u.items.some(N=>(N.mountHeight||0)<1850&&z>N.x-180&&z<N.x+N.w+180&&B>N.y-180&&B<N.y+N.d+180)}let D=[];for(let z=1;z<16;z++)for(let B=1;B<16;B++)k(p*z/16,f*B/16)&&D.push(new R(p*z/16,Math.min(1580,v*.64),f*B/16));let A=u.items.reduce((z,B)=>z.add(new R(B.x+B.w/2,0,B.y+B.d/2)),new R).divideScalar(u.items.length||1),M=new R(u.items.length?A.x:p/2,v*.4,u.items.length?A.z:f*.4),P=z=>z.z*.85-Math.abs(z.x-p*.68)*.6;D.sort((z,B)=>P(B)-P(z));let O=D[0]||new R(p/2,v*.83,f*.8),S=D.filter(z=>z.distanceTo(O)<p*.35&&Array.from({length:16},(B,N)=>O.clone().lerp(z,N/15)).every(B=>k(B.x,B.z))).sort((z,B)=>B.distanceTo(O)-z.distanceTo(O))[0]||O;H={from:O,to:S,look:M}}let F;i.onpointerdown=b=>{T||(F=[b.clientX,b.clientY,m,y],i.setPointerCapture(b.pointerId))},i.onpointermove=b=>{F&&(m=F[2]-(b.clientX-F[0])*.008,y=Math.max(.1,Math.min(1.52,F[3]+(b.clientY-F[1])*.006)),Z())},i.onpointercancel=()=>F=null,i.onpointerup=b=>{if(F){if(Math.hypot(b.clientX-F[0],b.clientY-F[1])<6){let k=i.getBoundingClientRect();a.setFromCamera({x:(b.clientX-k.left)/k.width*2-1,y:1-(b.clientY-k.top)/k.height*2},n);let D=a.intersectObjects(s.children,!0).find(A=>A.object.userData.id!=null);D&&e(D.object.userData.id)}F=null}};let Q=new ResizeObserver(de);return Q.observe(r),{build:W,route:w,tour:E,orbit(){T=!1,n.fov=40,de()},reset(){m=.48,y=.61,g=1,Z()},zoom(b){g=Math.max(.48,Math.min(2,g*b)),Z()},dispose(){C=!0,Q.disconnect(),te(),t.dispose(),t.forceContextLoss(),i.remove()}}}var ro=r=>["wardrobe","pantry"].includes(r.type)&&r.h>=1860,ts=r=>["wardrobe","pantry","wall","glassWall","sink","drawers","base","island","tv","vanity","vanityMirror","mirrorDresser","crockery","shoes","custom","mandir","nightstand","dressing"].includes(r.type),io=r=>ts(r)||["sofa","armchair","chair","queen","single","coffee","dining","diningSet","desk","wfh"].includes(r.type),xc=r=>["sink","drawers","base","island","vanity","vanityMirror","mirrorDresser"].includes(r.type),no=r=>r?ts(r)?["all","front","side",...ro(r)?["loft"]:[],...xc(r)?["top"]:[]]:["all"]:["all"],$u={all:"Whole item",front:"Shutters",loft:"Loft",side:"Sides",top:"Countertop"},so=(r,e)=>e==="front"&&r?.type==="drawers"?"Drawer fronts":$u[e],Vn=(r,e)=>e==="all"?r.materialRef:r.parts?.[e]||(e!=="top"?r.materialRef:null);function ed(r){let e=[];for(let t of no(r)){let i=t==="all"?r.materialRef:r.parts?.[t];i&&e.push([so(r,t),i.brand,i.label,i.code,i.grain,i.rate?"\u20B9"+i.rate+"/sq ft":""].filter(Boolean).join(" "))}return e.join(" \xB7 ")}function yc(r,e){let t=[],i=(n,s,a,o)=>{if(!o||a<=0)return;let l=t.find(c=>c.room===n.name&&c.part===s&&c.signature===JSON.stringify(o));l?l.area+=a/92903.04:t.push({room:n.name,part:s,area:a/92903.04,ref:o,signature:JSON.stringify(o)})};for(let n of r){let s=n.outline||[{x:0,y:0},{x:n.width,y:0},{x:n.width,y:n.depth},{x:0,y:n.depth}],a=0,o=0;s.forEach((l,c)=>{let h=s[(c+1)%s.length];a+=l.x*h.y-h.x*l.y,o+=Math.hypot(h.x-l.x,h.y-l.y)}),i(n,"Floor",Math.abs(a)/2,n.surfaces?.floor),i(n,"Walls",o*(n.height||2700)-(n.openings||[]).reduce((l,c)=>l+c.width*(c.kind==="window"?1370:2100),0),n.surfaces?.wall);for(let l of n.items){if(!io(l))continue;let c=e[l.type]||l.type,h=l.facing%2?l.d:l.w,d=l.facing%2?l.w:l.d,u=["vanityMirror","mirrorDresser"].includes(l.type)?l.h*.46:l.h;if(ts(l)){let p=ro(l)?u*.22:0;i(n,c+" \xB7 "+so(l,"front"),h*(u-p),Vn(l,"front")),i(n,c+" \xB7 Loft",h*p,Vn(l,"loft")),i(n,c+" \xB7 2 sides",2*u*d,Vn(l,"side")),xc(l)&&i(n,c+" \xB7 Countertop",h*d,Vn(l,"top"))}else l.materialRef&&i(n,c+" \xB7 footprint only",h*d,{...l.materialRef,rate:void 0})}}return t.map(n=>({...n,area:Math.max(.01,Number(n.area.toFixed(2)))}))}var eo=[{label:"Smoked walnut",kind:"Laminate",finish:"wood",color:"#966446",texture:"dark"},{label:"Leping Walnut \xB7 indicative",kind:"Laminate",finish:"wood",color:"#b68059",texture:"warm",brand:"CenturyLaminates",code:"4527 N"},{label:"Sage mist",kind:"Laminate",finish:"matte",color:"#80917b"},...Ku.map(r=>({...r,...r.finish==="wood"?{texture:r.label==="Walnut"?"dark":"warm"}:{}}))],td=r=>r.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});function id(r){let e=document.createElement("div");document.body.append(e);let t=e.attachShadow({mode:"open"});t.innerHTML="<style>"+Yu+"</style>"+Zu;let i=A=>t.getElementById(A),n=t.querySelector(".app"),s=(A,M)=>i(A).textContent=M,a=(A,M,P)=>{let O=i(A);O.replaceChildren(...M.map(([S,z])=>new Option(z,S))),M.some(([S])=>String(S)===String(P))&&(O.value=P)},o=(A,M)=>i(A).setAttribute("aria-pressed",String(M)),l=structuredClone(r.rooms),c=r.names||{},h=[],d={lights:!0,day:!0,full:!1},u=Math.max(0,l.findIndex(A=>A.id===r.room)),p=l[u],f,v,m=!1,y=[],g,x=!1;try{y=JSON.parse(localStorage.getItem("studio-favourites-v1")||"[]")}catch{}let T=document.body.style.overflow;function U(){cancelAnimationFrame(_),document.removeEventListener("keydown",D,!0),g?.dispose(),e.remove(),document.body.style.overflow=T}let _=0;try{g=Qu(i("view"),A=>{if(!p.items.some(M=>M.id===A&&io(M))){s("feedback","Select furniture, walls or floor to apply a finish.");return}x&&!confirm("Discard the unapplied finish?")||(i("item").value=A,G(),n.classList.remove("fold"),s("fold","Hide panel"),t.querySelector("aside").scrollTop=0)})}catch(A){e.remove(),r.fallback?.(A);return}document.body.style.overflow="hidden";function C(){g.build(p,d);for(let A of Object.keys(d))o(A,d[A]);i("undo").disabled=!h.length}function H(A){return c[A.type]||A.type.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/^./,M=>M.toUpperCase())}function V(A,M){u=A,p=l[u],i("room").value=u,a("item",[...p.items.flatMap((P,O)=>io(P)?[[P.id,H(P)+" \xB7 "+(O+1)]]:[]),["wall","Room walls"],["floor","Floor"]],M),G(),C()}function G(){f=p.items.find(A=>String(A.id)===i("item").value),a("part",no(f).map(A=>[A,so(f,A)]),ts(f||{})?"front":"all"),i("part").hidden=!f||no(f).length===1,$()}function $(){let A=i("part").value,M=f?Vn(f,A):p.surfaces?.[i("item").value],P=f?["Laminate","Countertop","Fabric","Paint"]:[i("item").value==="wall"?"Paint":"Flooring"];a("type",P.map(O=>[O,O]),M?.kind||(A==="top"?"Countertop":f&&["sofa","armchair","chair","queen","single"].includes(f.type)?"Fabric":P[0])),s("summary",M?[M.label,M.brand,M.code,M.grain].filter(Boolean).join(" \xB7 "):"No catalogue finish applied"),i("find").value="",s("feedback",""),X(M||eo.find(O=>O.kind===i("type").value),!1)}function L(){for(let A of["name","brand","code","color","finish"])v[A==="name"?"label":A]=i(A).value.trim();i("rate").value!==""?v.rate=Number(i("rate").value):delete v.rate,v.kind=i("type").value}function X(A,M=!0){v={...A},x=M;for(let P of["brand","code","rate","color","finish"])i(P).value=v[P]??"";i("name").value=v.label||"",(v.finish==="wood"||v.photo)&&(v.grain=v.grain||"vertical"),i("grain").hidden=!v.grain,i("color").disabled=!!v.photo;for(let P of["horizontal","vertical"])o(P,v.grain===P);se(),s("feedback",M?v.label+" selected. Apply to preview.":"")}let q=A=>[A.kind,A.label,A.brand,A.code,A.color,A.grain||"vertical",A.photo].join("|");function se(){let A=i("find").value.trim().toLowerCase(),M=(m?y:eo).filter(P=>P.kind===i("type").value&&[P.label,P.brand,P.code].join(" ").toLowerCase().includes(A));s("star",y.some(P=>q(P)===q(v))?"\u2605 Saved":"\u2606 Favourite"),i("swatches").replaceChildren(...M.map(P=>{let O=document.createElement("button"),S=document.createElement("i"),z=document.createElement("span");return S.style.backgroundColor=P.color,(P.photo||P.texture)&&(S.style.backgroundImage='url("'+(P.photo||to[P.texture])+'")',S.style.backgroundBlendMode=P.photo?"normal":"multiply"),O.setAttribute("aria-pressed",String(P.label===v.label&&P.color===v.color)),z.textContent=P.label+(P.code?" "+P.code:""),O.append(S,z),O.onclick=()=>X(P),O})),M.length||s("swatches",m?"No favourites in this category yet.":"No matching finish.")}function ge(A,M){let P=r.changed?.(structuredClone(l[A]),M);s("status",P||"Draft changed"),s("feedback",P||"Finish applied")}i("apply").onclick=()=>{if(L(),!v.label||!i("rate").checkValidity()){s("feedback","Enter a finish name and a valid rate."),i("details").open=!0;return}let A=i("part").value,M=i("item").value;h.push([u,structuredClone(p),M]),h.length>25&&h.shift();let P={...v};f?A==="all"?(f.materialRef=P,f.color=P.color,f.finish=P.finish,delete f.parts):f.parts={...f.parts,[A]:P}:p.surfaces={...p.surfaces,[M]:P},C(),$(),ge(u,M)},i("undo").onclick=()=>{if(!h.length)return;let[A,M,P]=h.pop();l[A]=M,V(A,P),ge(A,P)},i("find").oninput=se,i("type").onchange=()=>{i("find").value="",X(eo.find(A=>A.kind===i("type").value))},i("item").onchange=G,i("part").onchange=$,i("room").onchange=()=>{V(Number(i("room").value)),g.reset()},i("details").oninput=()=>{x=!0,L()},i("favs").onclick=()=>{m=!m,o("favs",m),se()},i("star").onclick=()=>{L();let A=q(v);y=y.some(M=>q(M)===A)?y.filter(M=>q(M)!==A):[{...v},...y].slice(0,50);try{localStorage.setItem("studio-favourites-v1",JSON.stringify(y))}catch{s("feedback","Favourite kept in this tab only.")}se()};for(let A of["vertical","horizontal"])i(A).onclick=()=>{L(),X({...v,grain:A})};i("import").onclick=()=>i("upload").click(),i("upload").onchange=async()=>{let A=i("upload").files[0];if(A)try{if(!["image/jpeg","image/png","image/webp"].includes(A.type)||A.size>12e6)throw Error();let M=await createImageBitmap(A),P=document.createElement("canvas"),O=Math.min(M.width,M.height);P.width=P.height=192,P.getContext("2d").drawImage(M,(M.width-O)/2,(M.height-O)/2,O,O,0,0,192,192),M.close();let S=P.toDataURL("image/jpeg",.68);if(S.length>48e3)throw Error();X({kind:i("type").value,label:A.name.replace(/\.[^.]+$/,"").slice(0,80),grain:"vertical",photo:S,color:"#ffffff",finish:"matte"}),i("details").open=!0}catch{s("feedback","Use a smaller JPG, PNG or WebP, under 12 MB.")}finally{i("upload").value=""}};for(let A of Object.keys(d))i(A).onclick=()=>{d[A]=!d[A],C()};i("plus").onclick=()=>g.zoom(.84),i("minus").onclick=()=>g.zoom(1.18),i("reset").onclick=()=>g.reset(),i("fold").onclick=()=>s("fold",n.classList.toggle("fold")?"Show panel":"Hide panel");function ie(){let A=yc(l,c),M=[["Room","Surface","Supplier","Material","Code","Grain","Approx sq ft","INR/sq ft","Amount (INR)"],...A.map(({room:O,part:S,ref:z,area:B})=>[O,S,z.brand||"",z.label,z.code||"",z.grain||"",B.toFixed(2),z.rate??"",z.rate!=null?(Math.round(z.rate*B*100)/100).toFixed(2):""])],P=document.createElement("table");for(let O of M){let S=P.insertRow();for(let z of[O[0]+" \xB7 "+O[1],O.slice(2,6).filter(Boolean).join(" \xB7 "),O[6],O[8]||"Unpriced"])S.insertCell().textContent=z}i("lines").replaceChildren(P),s("total",A.length?"Priced subtotal "+td(A.reduce((O,S)=>O+Math.round(S.area*(S.ref.rate||0)*100)/100,0))+" \xB7 "+A.filter(O=>O.ref.rate==null).length+" unpriced lines":"Apply a finish to start your list."),i("csv").disabled=!A.length,i("csv").onclick=()=>{let O=M.map(z=>z.map(B=>'"'+String(B).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(",")).join(`\r
`),S=document.createElement("a");S.download="material-list.csv",S.href=URL.createObjectURL(new Blob(["\uFEFF"+O],{type:"text/csv"})),S.click(),setTimeout(()=>URL.revokeObjectURL(S.href),3e3)},i("bill").showModal()}i("cost").onclick=ie,i("closeBill").onclick=()=>i("bill").close(),i("quote").hidden=!r.quote,i("quote").onclick=()=>{i("bill").close(),U(),r.quote(u,f?.id)};let J=9,te=!1,W=0,Z=0,de=-1;function E(A){Z=Math.max(0,Math.min(l.length*J,A)),i("scrub").value=Z;let M=Math.min(l.length-1,Math.floor(Z/J));M!==de&&(de=M,g.build(l[M],d),g.route(),s("label",l[M].name+" \xB7 "+(M+1)+" / "+l.length)),g.tour(Z/J-M)}function w(A){te&&(W?A-W>=32&&(E(Z+Math.min(500,A-W)/1e3),W=A):W=A,Z>=l.length*J?(F(),s("play","Replay")):_=requestAnimationFrame(w))}function F(){te=!1,cancelAnimationFrame(_),s("play","Play")}function Q(){Z>=l.length*J&&E(0),te=!0,s("play","Pause"),W=0,_=requestAnimationFrame(w)}function b(){n.classList.add("walk"),i("label").hidden=i("player").hidden=!1,de=-1,i("scrub").max=J*l.length,E(u*J),matchMedia("(prefers-reduced-motion:reduce)").matches?F():Q()}function k(){F(),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),n.classList.remove("walk"),i("label").hidden=i("player").hidden=!0,C(),g.orbit()}i("tour").onclick=b,i("stop").onclick=k,i("play").onclick=()=>te?F():Q(),i("prev").onclick=()=>E(Math.max(0,de-1)*J),i("next").onclick=()=>E((de+1)%l.length*J),i("scrub").oninput=()=>E(+i("scrub").value),i("fullscreen").hidden=!e.requestFullscreen,i("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{s("fullscreen","Unavailable")}};function D(A){if(i("bill").open){A.stopPropagation();return}A.key==="Escape"&&n.classList.contains("walk")&&(A.preventDefault(),k()),A.code==="Space"&&n.classList.contains("walk")&&A.composedPath()[0].tagName!=="BUTTON"&&(A.preventDefault(),i("play").click()),A.stopPropagation()}document.addEventListener("keydown",D,!0),i("exit").hidden=!r.exit,i("exit").onclick=()=>{(!x||confirm("Discard the unapplied finish?"))&&(U(),r.exit(u,f?.id))},s("project",r.name),s("status",r.status||""),a("room",l.map((A,M)=>[M,A.name]),u),a("finish",["matte","wood","gloss","laminate","fabric","glass"].map(A=>[A,A])),a("vendors",vc.map(A=>[A.brand,A.brand]));for(let A of vc){let M=document.createElement("a");M.href=A.url,M.target="_blank",M.rel="noopener noreferrer",M.textContent=A.brand+" \u2197",i("suppliers").append(M,document.createElement("br"))}V(u,r.id),r.tour&&b()}window.InteriorStudio={open:id,itemSpec:ed,quantities:yc};})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
