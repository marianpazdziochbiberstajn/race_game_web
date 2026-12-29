var qd=Object.defineProperty;var Yd=(s,t,e)=>t in s?qd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var C=(s,t,e)=>Yd(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="170",$d=0,Rl=1,jd=2,ku=1,Gu=2,Hn=3,fi=0,Xe=1,Bt=2,jn=0,ps=1,Ge=2,Pl=3,Ll=4,Zd=5,Di=100,Kd=101,Jd=102,Qd=103,tf=104,ef=200,nf=201,sf=202,rf=203,Ba=204,ka=205,of=206,af=207,cf=208,lf=209,hf=210,uf=211,df=212,ff=213,pf=214,Ga=0,Va=1,Ha=2,ys=3,Wa=4,Xa=5,qa=6,Ya=7,Oc=0,mf=1,gf=2,hi=0,Bc=1,kc=2,Gc=3,Eo=4,vf=5,Vc=6,Hc=7,Vu=300,_s=301,Ms=302,$a=303,ja=304,Oo=306,me=1e3,zi=1001,Za=1002,rn=1003,xf=1004,_r=1005,sn=1006,Xo=1007,Ni=1008,Un=1009,Hu=1010,Wu=1011,lr=1012,Wc=1013,Fi=1014,Cn=1015,un=1016,Xc=1017,qc=1018,ws=1020,Xu=35902,qu=1021,Yu=1022,hn=1023,$u=1024,ju=1025,ms=1026,Ss=1027,Yc=1028,$c=1029,Zu=1030,jc=1031,Zc=1033,vo=33776,xo=33777,yo=33778,_o=33779,Ka=35840,Ja=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,vc=37821,Mo=36492,xc=36494,yc=36495,Ku=36283,_c=36284,Mc=36285,wc=36286,yf=3200,_f=3201,Kc=0,Mf=1,li="",Xt="srgb",As="srgb-linear",Bo="linear",le="srgb",Vi=7680,Il=519,wf=512,Sf=513,bf=514,Ju=515,Tf=516,Ef=517,Af=518,Cf=519,Sc=35044,ci=35048,Dl="300 es",Yn=2e3,Ao=2001;class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ul=1234567;const gs=Math.PI/180,hr=180/Math.PI;function Pn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Re(s,t,e){return Math.max(t,Math.min(e,s))}function Jc(s,t){return(s%t+t)%t}function Rf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Pf(s,t,e){return s!==t?(e-s)/(t-s):0}function sr(s,t,e){return(1-e)*s+e*t}function Lf(s,t,e,n){return sr(s,t,1-Math.exp(-e*n))}function If(s,t=1){return t-Math.abs(Jc(s,t*2)-t)}function Df(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Uf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function zf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Nf(s,t){return s+Math.random()*(t-s)}function Ff(s){return s*(.5-Math.random())}function Of(s){s!==void 0&&(Ul=s);let t=Ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bf(s){return s*gs}function kf(s){return s*hr}function Gf(s){return(s&s-1)===0&&s!==0}function Vf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Hf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Wf(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Lt={DEG2RAD:gs,RAD2DEG:hr,generateUUID:Pn,clamp:Re,euclideanModulo:Jc,mapLinear:Rf,inverseLerp:Pf,lerp:sr,damp:Lf,pingpong:If,smoothstep:Df,smootherstep:Uf,randInt:zf,randFloat:Nf,randFloatSpread:Ff,seededRandom:Of,degToRad:Bf,radToDeg:kf,isPowerOfTwo:Gf,ceilPowerOfTwo:Vf,floorPowerOfTwo:Hf,setQuaternionFromProperEuler:Wf,normalize:ue,denormalize:_n};class Q{constructor(t=0,e=0){Q.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,r,o,a,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],x=i[4],y=i[7],b=i[2],S=i[5],E=i[8];return r[0]=o*v+a*_+c*b,r[3]=o*g+a*x+c*S,r[6]=o*m+a*y+c*E,r[1]=l*v+h*_+u*b,r[4]=l*g+h*x+u*S,r[7]=l*m+h*y+u*E,r[2]=f*v+d*_+p*b,r[5]=f*g+d*x+p*S,r[8]=f*m+d*y+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qo.makeScale(t,e)),this}rotate(t){return this.premultiply(qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qo=new Kt;function Qu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Co(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xf(){const s=Co("canvas");return s.style.display="block",s}const zl={};function tr(s){s in zl||(zl[s]=!0,console.warn(s))}function qf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Yf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $f(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Nl=[.64,.33,.3,.6,.15,.06],Fl=[.2126,.7152,.0722],Ol=[.3127,.329],Bl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[As]:{primaries:Nl,whitePoint:Ol,transfer:Bo,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:Fl,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:Nl,whitePoint:Ol,transfer:le,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:Fl,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}});let Hi;class jf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=Co("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Co("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zf=0;class td{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yo(i[o].image)):r.push(Yo(i[o]))}else r=Yo(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kf=0;class Le extends Cs{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=zi,i=zi,r=sn,o=Ni,a=hn,c=Un,l=Le.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Pn(),this.name="",this.source=new td(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case me:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case me:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Vu;Le.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(d+1)/2,b=(m+1)/2,S=(h+f)/4,E=(u+v)/4,A=(p+g)/4;return x>y&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=E/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=E/r,i=A/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jf extends Cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new td(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ye extends Jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ed extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ne{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-a;const m=c*f+l*d+h*p+u*v,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const b=Math.sqrt(x),S=Math.atan2(b,m*_);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}const y=a*_;if(c=c*g+f*y,l=l*g+d*y,h=h*g+p*y,u=u*g+v*y,g===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $o=new T,Gl=new Ne;class Bi{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),wr.subVectors(this.max,Us),Wi.subVectors(t.a,Us),Xi.subVectors(t.b,Us),qi.subVectors(t.c,Us),ei.subVectors(Xi,Wi),ni.subVectors(qi,Xi),xi.subVectors(Wi,qi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-xi.y,xi.x,0];return!jo(e,Wi,Xi,qi,wr)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,Wi,Xi,qi,wr))?!1:(Sr.crossVectors(ei,ni),e=[Sr.x,Sr.y,Sr.z],jo(e,Wi,Xi,qi,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new T,new T,new T,new T,new T,new T,new T,new T],mn=new T,Mr=new Bi,Wi=new T,Xi=new T,qi=new T,ei=new T,ni=new T,xi=new T,Us=new T,wr=new T,Sr=new T,yi=new T;function jo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){yi.fromArray(s,r);const a=i.x*Math.abs(yi.x)+i.y*Math.abs(yi.y)+i.z*Math.abs(yi.z),c=t.dot(yi),l=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const tp=new Bi,zs=new T,Zo=new T;class mi{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Zo)),this.expandByPoint(zs.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new T,Ko=new T,br=new T,ii=new T,Jo=new T,Tr=new T,Qo=new T;class Qc{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ko.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Ko);const r=t.distanceTo(e)*.5,o=-this.direction.dot(br),a=ii.dot(this.direction),c=-ii.dot(br),l=ii.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ko).addScaledVector(br,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){Jo.subVectors(e,t),Tr.subVectors(n,t),Qo.crossVectors(Jo,Tr);let o=this.direction.dot(Qo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);const c=a*this.direction.dot(Tr.crossVectors(ii,Tr));if(c<0)return null;const l=a*this.direction.dot(Jo.cross(ii));if(l<0||c+l>o)return null;const h=-a*ii.dot(Qo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),si.crossVectors(n,je),si.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),si.crossVectors(n,je)),si.normalize(),Er.crossVectors(je,si),i[0]=si.x,i[4]=Er.x,i[8]=je.x,i[1]=si.y,i[5]=Er.y,i[9]=je.y,i[2]=si.z,i[6]=Er.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],x=n[7],y=n[11],b=n[15],S=i[0],E=i[4],A=i[8],M=i[12],w=i[1],L=i[5],U=i[9],z=i[13],F=i[2],V=i[6],G=i[10],j=i[14],X=i[3],ct=i[7],ut=i[11],gt=i[15];return r[0]=o*S+a*w+c*F+l*X,r[4]=o*E+a*L+c*V+l*ct,r[8]=o*A+a*U+c*G+l*ut,r[12]=o*M+a*z+c*j+l*gt,r[1]=h*S+u*w+f*F+d*X,r[5]=h*E+u*L+f*V+d*ct,r[9]=h*A+u*U+f*G+d*ut,r[13]=h*M+u*z+f*j+d*gt,r[2]=p*S+v*w+g*F+m*X,r[6]=p*E+v*L+g*V+m*ct,r[10]=p*A+v*U+g*G+m*ut,r[14]=p*M+v*z+g*j+m*gt,r[3]=_*S+x*w+y*F+b*X,r[7]=_*E+x*L+y*V+b*ct,r[11]=_*A+x*U+y*G+b*ut,r[15]=_*M+x*z+y*j+b*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=u*g*l-v*f*l+v*c*d-a*g*d-u*c*m+a*f*m,x=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,y=h*v*l-p*u*l+p*a*d-o*v*d-h*a*m+o*u*m,b=p*u*c-h*v*c-p*a*f+o*v*f+h*a*g-o*u*g,S=e*_+n*x+i*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=_*E,t[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*m-n*f*m)*E,t[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*m+n*c*m)*E,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*E,t[4]=x*E,t[5]=(h*g*r-p*f*r+p*i*d-e*g*d-h*i*m+e*f*m)*E,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*E,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*E,t[8]=y*E,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*m-e*u*m)*E,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=b*E,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*g+e*u*g)*E,t[14]=(p*a*i-o*v*i-p*n*c+e*v*c+o*n*g-e*a*g)*E,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,v=o*h,g=o*u,m=a*u,_=c*l,x=c*h,y=c*u,b=n.x,S=n.y,E=n.z;return i[0]=(1-(v+m))*b,i[1]=(d+y)*b,i[2]=(p-x)*b,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(f+m))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(p+x)*E,i[9]=(g-_)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Yi.set(i[0],i[1],i[2]).length();const o=Yi.set(i[4],i[5],i[6]).length(),a=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);const l=1/r,h=1/o,u=1/a;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Yn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,p;if(a===Yn)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ao)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Yn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,d=(n+i)*h;let p,v;if(a===Yn)p=(o+r)*u,v=-2*u;else if(a===Ao)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Yi=new T,gn=new re,ep=new T(0,0,0),np=new T(1,1,1),si=new T,Er=new T,je=new T,Vl=new re,Hl=new Ne;class dn{constructor(t=0,e=0,n=0,i=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class nd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ip=0;const Wl=new T,$i=new Ne,kn=new re,Ar=new T,Ns=new T,sp=new T,rp=new Ne,Xl=new T(1,0,0),ql=new T(0,1,0),Yl=new T(0,0,1),$l={type:"added"},op={type:"removed"},ji={type:"childadded",child:null},ta={type:"childremoved",child:null};class pe extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const t=new T,e=new dn,n=new Ne,i=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Xl,t)}rotateY(t){return this.rotateOnAxis(ql,t)}rotateZ(t){return this.rotateOnAxis(Yl,t)}translateOnAxis(t,e){return Wl.copy(t).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xl,t)}translateY(t){return this.translateOnAxis(ql,t)}translateZ(t){return this.translateOnAxis(Yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ns,Ar,this.up):kn.lookAt(Ar,Ns,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(kn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($l),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($l),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}pe.DEFAULT_UP=new T(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new T,Gn=new T,ea=new T,Vn=new T,Zi=new T,Ki=new T,jl=new T,na=new T,ia=new T,sa=new T,ra=new de,oa=new de,aa=new de;class nn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vn.subVectors(t,e),i.cross(vn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){vn.subVectors(i,e),Gn.subVectors(n,e),ea.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(Gn),c=vn.dot(ea),l=Gn.dot(Gn),h=Gn.dot(ea),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ra.setScalar(0),oa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ra,r.x),o.addScaledVector(oa,r.y),o.addScaledVector(aa,r.z),o}static isFrontFacing(t,e,n,i){return vn.subVectors(n,e),Gn.subVectors(t,e),vn.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),vn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Zi.subVectors(i,n),Ki.subVectors(r,n),na.subVectors(t,n);const c=Zi.dot(na),l=Ki.dot(na);if(c<=0&&l<=0)return e.copy(n);ia.subVectors(t,i);const h=Zi.dot(ia),u=Ki.dot(ia);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Zi,o);sa.subVectors(t,r);const d=Zi.dot(sa),p=Ki.dot(sa);if(p>=0&&d<=p)return e.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ki,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return jl.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(jl,a);const m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Zi,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function ca(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Jc(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xt){const n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xt){return ne.fromWorkingColorSpace(Be.copy(this),t),Math.round(Re(Be.r*255,0,255))*65536+Math.round(Re(Be.g*255,0,255))*256+Math.round(Re(Be.b*255,0,255))}getHexString(t=Xt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,r=Be.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Xt){ne.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==Xt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Cr);const n=sr(ri.h,Cr.h,e),i=sr(ri.s,Cr.s,e),r=sr(ri.l,Cr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new ft;ft.NAMES=id;let ap=0;class Jn extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Pn(),this.name="",this.blending=ps,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=ka,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ee extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new T,Rr=new Q;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sc&&(t.usage=this.usage),t}}class sd extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rd extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class rt extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cp=0;const an=new re,la=new pe,Ji=new T,Ze=new Bi,Fs=new Bi,Ue=new T;class Vt extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qu(t)?rd:sd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(Ze.min,Fs.min),Ze.expandByPoint(Ue),Ue.addVectors(Ze.max,Fs.max),Ze.expandByPoint(Ue)):(Ze.expandByPoint(Fs.min),Ze.expandByPoint(Fs.max))}Ze.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(Ji.fromBufferAttribute(t,l),Ue.add(Ji)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new T,c[A]=new T;const l=new T,h=new T,u=new T,f=new Q,d=new Q,p=new Q,v=new T,g=new T;function m(A,M,w){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(L),a[A].add(v),a[M].add(v),a[w].add(v),c[A].add(g),c[M].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,M=_.length;A<M;++A){const w=_[A],L=w.start,U=w.count;for(let z=L,F=L+U;z<F;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new T,y=new T,b=new T,S=new T;function E(A){b.fromBufferAttribute(i,A),S.copy(b);const M=a[A];x.copy(M),x.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(S,M);const L=y.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,L)}for(let A=0,M=_.length;A<M;++A){const w=_[A],L=w.start,U=w.count;for(let z=L,F=L+U;z<F;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Vt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new re,_i=new Qc,Pr=new mi,Kl=new T,Lr=new T,Ir=new T,Dr=new T,ha=new T,Ur=new T,Jl=new T,zr=new T;class nt extends pe{constructor(t=new Vt,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ha.fromBufferAttribute(u,t),o?Ur.addScaledVector(ha,h):Ur.addScaledVector(ha.sub(e),h))}e.add(Ur)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Pr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Pr,Kl)===null||_i.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(Zl.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=x;y<b;y+=3){const S=a.getX(y),E=a.getX(y+1),A=a.getX(y+2);i=Nr(this,m,t,n,l,h,u,S,E,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);i=Nr(this,o,t,n,l,h,u,_,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=x;y<b;y+=3){const S=y,E=y+1,A=y+2;i=Nr(this,m,t,n,l,h,u,S,E,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=g,x=g+1,y=g+2;i=Nr(this,o,t,n,l,h,u,_,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function lp(s,t,e,n,i,r,o,a){let c;if(t.side===Xe?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===fi,a),c===null)return null;zr.copy(a),zr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(zr);return l<e.near||l>e.far?null:{distance:l,point:zr.clone(),object:s}}function Nr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Lr),s.getVertexPosition(c,Ir),s.getVertexPosition(l,Dr);const h=lp(s,t,e,n,Lr,Ir,Dr,Jl);if(h){const u=new T;nn.getBarycoord(Jl,Lr,Ir,Dr,u),i&&(h.uv=nn.getInterpolatedAttribute(i,a,c,l,u,new Q)),r&&(h.uv1=nn.getInterpolatedAttribute(r,a,c,l,u,new Q)),o&&(h.normal=nn.getInterpolatedAttribute(o,a,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new T,materialIndex:0};nn.getNormal(Lr,Ir,Dr,f.normal),h.face=f,h.barycoord=u}return h}class te extends Vt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function p(v,g,m,_,x,y,b,S,E,A,M){const w=y/E,L=b/A,U=y/2,z=b/2,F=S/2,V=E+1,G=A+1;let j=0,X=0;const ct=new T;for(let ut=0;ut<G;ut++){const gt=ut*L-z;for(let Dt=0;Dt<V;Dt++){const Yt=Dt*w-U;ct[v]=Yt*_,ct[g]=gt*x,ct[m]=F,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[g]=0,ct[m]=S>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Dt/E),u.push(1-ut/A),j+=1}}for(let ut=0;ut<A;ut++)for(let gt=0;gt<E;gt++){const Dt=f+gt+V*ut,Yt=f+gt+V*(ut+1),Z=f+(gt+1)+V*(ut+1),ot=f+(gt+1)+V*ut;c.push(Dt,Yt,ot),c.push(Yt,Z,ot),X+=6}a.addGroup(d,X,M),d+=X,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){const t={};for(let e=0;e<s.length;e++){const n=bs(s[e]);for(const i in n)t[i]=n[i]}return t}function hp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function od(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const ur={clone:bs,merge:We};var up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ad extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new T,Ql=new Q,th=new Q;class Qe extends ad{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Ql,th),e.subVectors(th,Ql)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,ts=1;class cd extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Qe(Qi,ts,t,e);i.layers=this.layers,this.add(i);const r=new Qe(Qi,ts,t,e);r.layers=this.layers,this.add(r);const o=new Qe(Qi,ts,t,e);o.layers=this.layers,this.add(o);const a=new Qe(Qi,ts,t,e);a.layers=this.layers,this.add(a);const c=new Qe(Qi,ts,t,e);c.layers=this.layers,this.add(c);const l=new Qe(Qi,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ld extends Le{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hd extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ld(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:jn});r.uniforms.tEquirect.value=e;const o=new nt(i,r),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=sn),new cd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const ua=new T,fp=new T,pp=new Kt;class Ci{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ua.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pp.getNormalMatrix(t),i=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new mi,Fr=new T;class tl{constructor(t=new Ci,e=new Ci,n=new Ci,i=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],v=i[10],g=i[11],m=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-r,f-l,g-d,y-m).normalize(),n[1].setComponents(c+r,f+l,g+d,y+m).normalize(),n[2].setComponents(c+o,f+h,g+p,y+_).normalize(),n[3].setComponents(c-o,f-h,g-p,y-_).normalize(),n[4].setComponents(c-a,f-u,g-v,y-x).normalize(),e===Yn)n[5].setComponents(c+a,f+u,g+v,y+x).normalize();else if(e===Ao)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Fr.x=i.normal.x>0?t.max.x:t.min.x,Fr.y=i.normal.y>0?t.max.y:t.min.y,Fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ud(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mp(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class Me extends Vt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const _=m*f-o;for(let x=0;x<l;x++){const y=x*u-r;p.push(y,-_,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){const x=_+l*m,y=_+l*(m+1),b=_+1+l*(m+1),S=_+1+l*m;d.push(x,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.width,t.height,t.widthSegments,t.heightSegments)}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$p=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tm=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Sm=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Hm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:gp,alphahash_pars_fragment:vp,alphamap_fragment:xp,alphamap_pars_fragment:yp,alphatest_fragment:_p,alphatest_pars_fragment:Mp,aomap_fragment:wp,aomap_pars_fragment:Sp,batching_pars_vertex:bp,batching_vertex:Tp,begin_vertex:Ep,beginnormal_vertex:Ap,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Up,color_fragment:zp,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Hp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:$p,envmap_common_pars_fragment:jp,envmap_pars_fragment:Zp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:c0,envmap_vertex:Jp,fog_vertex:Qp,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:v0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:M0,map_fragment:w0,map_pars_fragment:S0,map_particle_fragment:b0,map_particle_pars_fragment:T0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:A0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:L0,morphtarget_vertex:I0,normal_fragment_begin:D0,normal_fragment_maps:U0,normal_pars_fragment:z0,normal_pars_vertex:N0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:H0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:$0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:J0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tm,skinbase_vertex:em,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:om,tonemapping_fragment:am,tonemapping_pars_fragment:cm,transmission_fragment:lm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:dm,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:vm,backgroundCube_frag:xm,cube_vert:ym,cube_frag:_m,depth_vert:Mm,depth_frag:wm,distanceRGBA_vert:Sm,distanceRGBA_frag:bm,equirect_vert:Tm,equirect_frag:Em,linedashed_vert:Am,linedashed_frag:Cm,meshbasic_vert:Rm,meshbasic_frag:Pm,meshlambert_vert:Lm,meshlambert_frag:Im,meshmatcap_vert:Dm,meshmatcap_frag:Um,meshnormal_vert:zm,meshnormal_frag:Nm,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:Bm,meshphysical_frag:km,meshtoon_vert:Gm,meshtoon_frag:Vm,points_vert:Hm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:$m},vt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Tn={basic:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:We([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:We([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:We([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:We([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:We([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:We([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:We([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:We([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:We([vt.common,vt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:We([vt.lights,vt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Tn.physical={uniforms:We([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Or={r:0,b:0,g:0},wi=new dn,jm=new re;function Zm(s,t,e,n,i,r,o){const a=new ft(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const y=p(_);y===null?m(a,c):y&&y.isColor&&(m(y,1),x=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,x){const y=p(x);y&&(y.isCubeTexture||y.mapping===Oo)?(h===void 0&&(h=new nt(new te(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:bs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),wi.copy(x.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(wi)),h.material.toneMapped=ne.getTransfer(y.colorSpace)!==le,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new nt(new Me(2,2),new Ae({name:"BackgroundMaterial",uniforms:bs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ne.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,x){_.getRGB(Or,od(s)),n.buffers.color.setClear(Or.r,Or.g,Or.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:v,addToRenderList:g}}function Km(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(w,L,U,z,F){let V=!1;const G=u(z,U,L);r!==G&&(r=G,l(r.object)),V=d(w,z,U,F),V&&p(w,z,U,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(w,L,U,z),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,L,U){const z=U.wireframe===!0;let F=n[w.id];F===void 0&&(F={},n[w.id]=F);let V=F[L.id];V===void 0&&(V={},F[L.id]=V);let G=V[z];return G===void 0&&(G=f(c()),V[z]=G),G}function f(w){const L=[],U=[],z=[];for(let F=0;F<e;F++)L[F]=0,U[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:z,object:w,attributes:{},index:null}}function d(w,L,U,z){const F=r.attributes,V=L.attributes;let G=0;const j=U.getAttributes();for(const X in j)if(j[X].location>=0){const ut=F[X];let gt=V[X];if(gt===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor)),ut===void 0||ut.attribute!==gt||gt&&ut.data!==gt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function p(w,L,U,z){const F={},V=L.attributes;let G=0;const j=U.getAttributes();for(const X in j)if(j[X].location>=0){let ut=V[X];ut===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor));const gt={};gt.attribute=ut,ut&&ut.data&&(gt.data=ut.data),F[X]=gt,G++}r.attributes=F,r.attributesNum=G,r.index=z}function v(){const w=r.newAttributes;for(let L=0,U=w.length;L<U;L++)w[L]=0}function g(w){m(w,0)}function m(w,L){const U=r.newAttributes,z=r.enabledAttributes,F=r.attributeDivisors;U[w]=1,z[w]===0&&(s.enableVertexAttribArray(w),z[w]=1),F[w]!==L&&(s.vertexAttribDivisor(w,L),F[w]=L)}function _(){const w=r.newAttributes,L=r.enabledAttributes;for(let U=0,z=L.length;U<z;U++)L[U]!==w[U]&&(s.disableVertexAttribArray(U),L[U]=0)}function x(w,L,U,z,F,V,G){G===!0?s.vertexAttribIPointer(w,L,U,F,V):s.vertexAttribPointer(w,L,U,z,F,V)}function y(w,L,U,z){v();const F=z.attributes,V=U.getAttributes(),G=L.defaultAttributeValues;for(const j in V){const X=V[j];if(X.location>=0){let ct=F[j];if(ct===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor)),ct!==void 0){const ut=ct.normalized,gt=ct.itemSize,Dt=t.get(ct);if(Dt===void 0)continue;const Yt=Dt.buffer,Z=Dt.type,ot=Dt.bytesPerElement,k=Z===s.INT||Z===s.UNSIGNED_INT||ct.gpuType===Wc;if(ct.isInterleavedBufferAttribute){const W=ct.data,it=W.stride,pt=ct.offset;if(W.isInstancedInterleavedBuffer){for(let bt=0;bt<X.locationSize;bt++)m(X.location+bt,W.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let bt=0;bt<X.locationSize;bt++)g(X.location+bt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let bt=0;bt<X.locationSize;bt++)x(X.location+bt,gt/X.locationSize,Z,ut,it*ot,(pt+gt/X.locationSize*bt)*ot,k)}else{if(ct.isInstancedBufferAttribute){for(let W=0;W<X.locationSize;W++)m(X.location+W,ct.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let W=0;W<X.locationSize;W++)g(X.location+W);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let W=0;W<X.locationSize;W++)x(X.location+W,gt/X.locationSize,Z,ut,gt*ot,gt/X.locationSize*W*ot,k)}}else if(G!==void 0){const ut=G[j];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(X.location,ut);break;case 3:s.vertexAttrib3fv(X.location,ut);break;case 4:s.vertexAttrib4fv(X.location,ut);break;default:s.vertexAttrib1fv(X.location,ut)}}}}_()}function b(){A();for(const w in n){const L=n[w];for(const U in L){const z=L[U];for(const F in z)h(z[F].object),delete z[F];delete L[U]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const U in L){const z=L[U];for(const F in z)h(z[F].object),delete z[F];delete L[U]}delete n[w.id]}function E(w){for(const L in n){const U=n[L];if(U[w.id]===void 0)continue;const z=U[w.id];for(const F in z)h(z[F].object),delete z[F];delete U[w.id]}}function A(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Jm(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==hn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Un&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Cn&&!A)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function tg(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Ci,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{const _=r?0:n,x=_*4;let y=m.clippingState||null;c.value=y,y=h(p,f,x,d);for(let b=0;b!==x;++b)y[b]=e[b];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function eg(s){let t=new WeakMap;function e(o,a){return a===$a?o.mapping=_s:a===ja&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$a||a===ja)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new hd(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class mr extends ad{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const us=4,eh=[.125,.215,.35,.446,.526,.582],Ui=20,da=new mr,nh=new ft;let fa=null,pa=0,ma=0,ga=!1;const Ri=(1+Math.sqrt(5))/2,es=1/Ri,ih=[new T(-Ri,es,0),new T(Ri,es,0),new T(-es,0,Ri),new T(es,0,Ri),new T(0,Ri,-es),new T(0,Ri,es),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Ro{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,pa,ma),this._renderer.xr.enabled=ga,t.scissorTest=!1,Br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:un,format:hn,colorSpace:As,depthBuffer:!1},i=sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return i}_compileMaterial(t){const e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,i){const a=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(nh),h.toneMapping=hi,h.autoClear=!1;const d=new Ee({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),p=new nt(new te,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(nh),v=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;Br(i,_*x,m>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===_s||t.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Br(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ih[(i-r-1)%ih.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new nt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Ui;g>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ui}`);const m=[];let _=0;for(let E=0;E<Ui;++E){const A=E/v,M=Math.exp(-A*A/2);m.push(M),E===0?_+=M:E<g&&(_+=2*M)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const y=this._sizeLods[i],b=3*y*(i>x-us?i-x+us:0),S=4*(this._cubeSize-y);Br(e,b,S,3*y,2*y),c.setRenderTarget(e),c.render(u,da)}}function ng(s){const t=[],e=[],n=[];let i=s;const r=s-us+1+eh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-us?c=eh[o-s+us-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),x=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,A=S>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];_.set(M,v*p*S),x.set(f,g*p*S);const w=[S,S,S,S,S,S];y.set(w,m*p*S)}const b=new Vt;b.setAttribute("position",new Te(_,v)),b.setAttribute("uv",new Te(x,g)),b.setAttribute("faceIndex",new Te(y,m)),t.push(b),i>us&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sh(s,t,e){const n=new Ye(s,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ig(s,t,e){const n=new Float32Array(Ui),i=new T(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:el(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function rh(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function oh(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function sg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===$a||c===ja,h=c===_s||c===Ms;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ro(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Ro(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function og(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){const b=_[x+0],S=_[x+1],E=_[x+2];f.push(b,S,S,E,E,b)}}else if(p!==void 0){const _=p.array;v=p.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const b=x+0,S=x+1,E=x+2;f.push(b,S,S,E,E,b)}}else return;const g=new(Qu(f)?rd:sd)(f,1);g.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ag(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*v[_];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lg(s,t,e){const n=new WeakMap,i=new de;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let b=a.attributes.position.count*y,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const E=new Float32Array(b*S*4*u),A=new ed(E,b,S,u);A.type=Cn,A.needsUpdate=!0;const M=y*4;for(let L=0;L<u;L++){const U=m[L],z=_[L],F=x[L],V=b*S*4*L;for(let G=0;G<U.count;G++){const j=G*M;p===!0&&(i.fromBufferAttribute(U,G),E[V+j+0]=i.x,E[V+j+1]=i.y,E[V+j+2]=i.z,E[V+j+3]=0),v===!0&&(i.fromBufferAttribute(z,G),E[V+j+4]=i.x,E[V+j+5]=i.y,E[V+j+6]=i.z,E[V+j+7]=0),g===!0&&(i.fromBufferAttribute(F,G),E[V+j+8]=i.x,E[V+j+9]=i.y,E[V+j+10]=i.z,E[V+j+11]=F.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new Q(b,S)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function hg(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class dd extends Le{constructor(t,e,n,i,r,o,a,c,l,h=ms){if(h!==ms&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ms&&(n=Fi),n===void 0&&h===Ss&&(n=ws),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const fd=new Le,ah=new dd(1,1),pd=new ed,md=new Qf,gd=new ld,ch=[],lh=[],hh=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function Rs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ch[i];if(r===void 0&&(r=new Float32Array(i),ch[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ko(s,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ug(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function fg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function mg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;dh.set(n),s.uniformMatrix2fv(this.addr,!1,dh),De(e,n)}}function gg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;uh.set(n),s.uniformMatrix3fv(this.addr,!1,uh),De(e,n)}}function vg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;hh.set(n),s.uniformMatrix4fv(this.addr,!1,hh),De(e,n)}}function xg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function _g(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function Mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function wg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function bg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function Tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function Eg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ah.compareFunction=Ju,r=ah):r=fd,e.setTexture2D(t||r,i)}function Ag(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||md,i)}function Cg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gd,i)}function Rg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pd,i)}function Pg(s){switch(s){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return wg;case 36294:return Sg;case 36295:return bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Lg(s,t){s.uniform1fv(this.addr,t)}function Ig(s,t){const e=Rs(t,this.size,2);s.uniform2fv(this.addr,e)}function Dg(s,t){const e=Rs(t,this.size,3);s.uniform3fv(this.addr,e)}function Ug(s,t){const e=Rs(t,this.size,4);s.uniform4fv(this.addr,e)}function zg(s,t){const e=Rs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ng(s,t){const e=Rs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Fg(s,t){const e=Rs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Og(s,t){s.uniform1iv(this.addr,t)}function Bg(s,t){s.uniform2iv(this.addr,t)}function kg(s,t){s.uniform3iv(this.addr,t)}function Gg(s,t){s.uniform4iv(this.addr,t)}function Vg(s,t){s.uniform1uiv(this.addr,t)}function Hg(s,t){s.uniform2uiv(this.addr,t)}function Wg(s,t){s.uniform3uiv(this.addr,t)}function Xg(s,t){s.uniform4uiv(this.addr,t)}function qg(s,t,e){const n=this.cache,i=t.length,r=ko(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||fd,r[o])}function Yg(s,t,e){const n=this.cache,i=t.length,r=ko(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||md,r[o])}function $g(s,t,e){const n=this.cache,i=t.length,r=ko(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||gd,r[o])}function jg(s,t,e){const n=this.cache,i=t.length,r=ko(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||pd,r[o])}function Zg(s){switch(s){case 5126:return Lg;case 35664:return Ig;case 35665:return Dg;case 35666:return Ug;case 35674:return zg;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return jg}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function fh(s,t){s.seq.push(t),s.map[t.id]=t}function t1(s,t,e){const n=s.name,i=n.length;for(va.lastIndex=0;;){const r=va.exec(n),o=va.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){fh(e,l===void 0?new Kg(a,s,t):new Jg(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Qg(a),fh(e,u)),e=u}}}class wo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);t1(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ph(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const e1=37297;let n1=0;function i1(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const mh=new Kt;function s1(s){ne._getMatrix(mh,ne.workingColorSpace,s);const t=`mat3( ${mh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Bo:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function gh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+i1(s.getShaderSource(t),o)}else return i}function r1(s,t){const e=s1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o1(s,t){let e;switch(t){case Bc:e="Linear";break;case kc:e="Reinhard";break;case Gc:e="Cineon";break;case Eo:e="ACESFilmic";break;case Vc:e="AgX";break;case Hc:e="Neutral";break;case vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kr=new T;function a1(){ne.getLuminanceCoefficients(kr);const s=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function l1(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h1(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function er(s){return s!==""}function vh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(s){return s.replace(u1,f1)}const d1=new Map;function f1(s,t){let e=Qt[t];if(e===void 0){const n=d1.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bc(e)}const p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(s){return s.replace(p1,m1)}function m1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _h(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function g1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ku?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Gu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function v1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case _s:case Ms:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function y1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case mf:t="ENVMAP_BLENDING_MIX";break;case gf:t="ENVMAP_BLENDING_ADD";break}return t}function _1(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function M1(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=g1(e),l=v1(e),h=x1(e),u=y1(e),f=_1(e),d=c1(e),p=l1(r),v=i.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(er).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(er).join(`
`),m.length>0&&(m+=`
`)):(g=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),m=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==hi?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,r1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),o=bc(o),o=vh(o,e),o=xh(o,e),a=bc(a),a=vh(a,e),a=xh(a,e),o=yh(o),a=yh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=_+g+o,y=_+m+a,b=ph(i,i.VERTEX_SHADER,x),S=ph(i,i.FRAGMENT_SHADER,y);i.attachShader(v,b),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(L){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(b).trim(),F=i.getShaderInfoLog(S).trim();let V=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,S);else{const j=gh(i,b,"vertex"),X=gh(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+j+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||F==="")&&(G=!1);G&&(L.diagnostics={runnable:V,programLog:U,vertexShader:{log:z,prefix:g},fragmentShader:{log:F,prefix:m}})}i.deleteShader(b),i.deleteShader(S),A=new wo(i,v),M=h1(i,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,e1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}let w1=0;class S1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new b1(t),e.set(t,n)),n}}class b1{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}}function T1(s,t,e,n,i,r,o){const a=new nd,c=new S1,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,L,U,z){const F=U.fog,V=z.geometry,G=M.isMeshStandardMaterial?U.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),X=j&&j.mapping===Oo?j.image.height:null,ct=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,gt=ut!==void 0?ut.length:0;let Dt=0;V.morphAttributes.position!==void 0&&(Dt=1),V.morphAttributes.normal!==void 0&&(Dt=2),V.morphAttributes.color!==void 0&&(Dt=3);let Yt,Z,ot,k;if(ct){const he=Tn[ct];Yt=he.vertexShader,Z=he.fragmentShader}else Yt=M.vertexShader,Z=M.fragmentShader,c.update(M),ot=c.getVertexShaderID(M),k=c.getFragmentShaderID(M);const W=s.getRenderTarget(),it=s.state.buffers.depth.getReversed(),pt=z.isInstancedMesh===!0,bt=z.isBatchedMesh===!0,$t=!!M.map,tt=!!M.matcap,lt=!!j,D=!!M.aoMap,Pt=!!M.lightMap,at=!!M.bumpMap,At=!!M.normalMap,mt=!!M.displacementMap,kt=!!M.emissiveMap,Tt=!!M.metalnessMap,I=!!M.roughnessMap,R=M.anisotropy>0,H=M.clearcoat>0,K=M.dispersion>0,st=M.iridescence>0,J=M.sheen>0,It=M.transmission>0,xt=R&&!!M.anisotropyMap,Et=H&&!!M.clearcoatMap,ee=H&&!!M.clearcoatNormalMap,ht=H&&!!M.clearcoatRoughnessMap,Ct=st&&!!M.iridescenceMap,Gt=st&&!!M.iridescenceThicknessMap,Ht=J&&!!M.sheenColorMap,Rt=J&&!!M.sheenRoughnessMap,se=!!M.specularMap,Jt=!!M.specularColorMap,ge=!!M.specularIntensityMap,N=It&&!!M.transmissionMap,yt=It&&!!M.thicknessMap,$=!!M.gradientMap,et=!!M.alphaMap,wt=M.alphaTest>0,_t=!!M.alphaHash,jt=!!M.extensions;let be=hi;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(be=s.toneMapping);const Fe={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:Z,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:bt,batchingColor:bt&&z._colorsTexture!==null,instancing:pt,instancingColor:pt&&z.instanceColor!==null,instancingMorph:pt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:As,alphaToCoverage:!!M.alphaToCoverage,map:$t,matcap:tt,envMap:lt,envMapMode:lt&&j.mapping,envMapCubeUVHeight:X,aoMap:D,lightMap:Pt,bumpMap:at,normalMap:At,displacementMap:f&&mt,emissiveMap:kt,normalMapObjectSpace:At&&M.normalMapType===Mf,normalMapTangentSpace:At&&M.normalMapType===Kc,metalnessMap:Tt,roughnessMap:I,anisotropy:R,anisotropyMap:xt,clearcoat:H,clearcoatMap:Et,clearcoatNormalMap:ee,clearcoatRoughnessMap:ht,dispersion:K,iridescence:st,iridescenceMap:Ct,iridescenceThicknessMap:Gt,sheen:J,sheenColorMap:Ht,sheenRoughnessMap:Rt,specularMap:se,specularColorMap:Jt,specularIntensityMap:ge,transmission:It,transmissionMap:N,thicknessMap:yt,gradientMap:$,opaque:M.transparent===!1&&M.blending===ps&&M.alphaToCoverage===!1,alphaMap:et,alphaTest:wt,alphaHash:_t,combine:M.combine,mapUv:$t&&v(M.map.channel),aoMapUv:D&&v(M.aoMap.channel),lightMapUv:Pt&&v(M.lightMap.channel),bumpMapUv:at&&v(M.bumpMap.channel),normalMapUv:At&&v(M.normalMap.channel),displacementMapUv:mt&&v(M.displacementMap.channel),emissiveMapUv:kt&&v(M.emissiveMap.channel),metalnessMapUv:Tt&&v(M.metalnessMap.channel),roughnessMapUv:I&&v(M.roughnessMap.channel),anisotropyMapUv:xt&&v(M.anisotropyMap.channel),clearcoatMapUv:Et&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(M.sheenRoughnessMap.channel),specularMapUv:se&&v(M.specularMap.channel),specularColorMapUv:Jt&&v(M.specularColorMap.channel),specularIntensityMapUv:ge&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:yt&&v(M.thicknessMap.channel),alphaMapUv:et&&v(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(At||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&($t||et),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:it,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Dt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:$t&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:kt&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Bt,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:jt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&M.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function m(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(_(w,M),x(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const w=p[M.type];let L;if(w){const U=Tn[w];L=ur.clone(U.uniforms)}else L=M.uniforms;return L}function b(M,w){let L;for(let U=0,z=h.length;U<z;U++){const F=h[U];if(F.cacheKey===w){L=F,++L.usedTimes;break}}return L===void 0&&(L=new M1(s,w,M,r),h.push(L)),L}function S(M){if(--M.usedTimes===0){const w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function E1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function A1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Mh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||A1),n.length>1&&n.sort(f||Mh),i.length>1&&i.sort(f||Mh)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function C1(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new wh,s.set(n,[o])):i>=r.length?(o=new wh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function R1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new ft};break;case"SpotLight":e={position:new T,direction:new T,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new T,halfWidth:new T,halfHeight:new T};break}return s[t.id]=e,e}}}function P1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let L1=0;function I1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function D1(s){const t=new R1,e=P1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const i=new T,r=new re,o=new re;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,_=0,x=0,y=0,b=0,S=0,E=0;l.sort(I1);for(let M=0,w=l.length;M<w;M++){const L=l[M],U=L.color,z=L.intensity,F=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*z,u+=U.g*z,f+=U.b*z;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],z);E++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,X=e.get(L);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=G,d++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(U).multiplyScalar(z),G.distance=F,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;const j=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,j.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[v]=j.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=V,y++}v++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(U).multiplyScalar(z),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=G,g++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const j=L.shadow,X=e.get(L);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=L.shadow.matrix,x++}n.point[p]=G,p++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(z),G.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[m]=G,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=d,A.pointLength=p,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=E,n.version=L1++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const x=l[m];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Sh(s){const t=new D1(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function U1(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Sh(s),t.set(i,[a])):r>=o.length?(a=new Sh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class z1 extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class N1 extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`;function B1(s,t,e){let n=new tl;const i=new Q,r=new Q,o=new de,a=new z1({depthPacking:_f}),c=new N1,l={},h=e.maxTextureSize,u={[fi]:Xe,[Xe]:fi,[Bt]:Bt},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:F1,fragmentShader:O1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Vt;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new nt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let m=this.type;this.render=function(S,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const M=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(jn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=m!==Hn&&this.type===Hn,F=m===Hn&&this.type!==Hn;for(let V=0,G=S.length;V<G;V++){const j=S[V],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ct=X.getFrameExtents();if(i.multiply(ct),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ct.x),i.x=r.x*ct.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ct.y),i.y=r.y*ct.y,X.mapSize.y=r.y)),X.map===null||z===!0||F===!0){const gt=this.type!==Hn?{minFilter:rn,magFilter:rn}:{};X.map!==null&&X.map.dispose(),X.map=new Ye(i.x,i.y,gt),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ut=X.getViewportCount();for(let gt=0;gt<ut;gt++){const Dt=X.getViewport(gt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),U.viewport(o),X.updateMatrices(j,gt),n=X.getFrustum(),y(E,A,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Hn&&_(X,A),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,w,L)};function _(S,E){const A=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ye(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(E,null,A,d,v,null)}function x(S,E,A,M){let w=null;const L=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)w=L;else if(w=A.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=w.uuid,z=E.uuid;let F=l[U];F===void 0&&(F={},l[U]=F);let V=F[z];V===void 0&&(V=w.clone(),F[z]=V,E.addEventListener("dispose",b)),w=V}if(w.visible=E.visible,w.wireframe=E.wireframe,M===Hn?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=s.properties.get(w);U.light=A}return w}function y(S,E,A,M,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Hn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const z=t.update(S),F=S.material;if(Array.isArray(F)){const V=z.groups;for(let G=0,j=V.length;G<j;G++){const X=V[G],ct=F[X.materialIndex];if(ct&&ct.visible){const ut=x(S,ct,M,w);S.onBeforeShadow(s,S,E,A,z,ut,X),s.renderBufferDirect(A,null,z,ut,S,X),S.onAfterShadow(s,S,E,A,z,ut,X)}}}else if(F.visible){const V=x(S,F,M,w);S.onBeforeShadow(s,S,E,A,z,V,null),s.renderBufferDirect(A,null,z,V,S,null),S.onAfterShadow(s,S,E,A,z,V,null)}}const U=S.children;for(let z=0,F=U.length;z<F;z++)y(U[z],E,A,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(const A in l){const M=l[A],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}const k1={[Ga]:Va,[Ha]:qa,[Wa]:Ya,[ys]:Xa,[Va]:Ga,[qa]:Ha,[Ya]:Wa,[Xa]:ys};function G1(s,t){function e(){let N=!1;const yt=new de;let $=null;const et=new de(0,0,0,0);return{setMask:function(wt){$!==wt&&!N&&(s.colorMask(wt,wt,wt,wt),$=wt)},setLocked:function(wt){N=wt},setClear:function(wt,_t,jt,be,Fe){Fe===!0&&(wt*=be,_t*=be,jt*=be),yt.set(wt,_t,jt,be),et.equals(yt)===!1&&(s.clearColor(wt,_t,jt,be),et.copy(yt))},reset:function(){N=!1,$=null,et.set(-1,0,0,0)}}}function n(){let N=!1,yt=!1,$=null,et=null,wt=null;return{setReversed:function(_t){if(yt!==_t){const jt=t.get("EXT_clip_control");yt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const be=wt;wt=null,this.setClear(be)}yt=_t},getReversed:function(){return yt},setTest:function(_t){_t?W(s.DEPTH_TEST):it(s.DEPTH_TEST)},setMask:function(_t){$!==_t&&!N&&(s.depthMask(_t),$=_t)},setFunc:function(_t){if(yt&&(_t=k1[_t]),et!==_t){switch(_t){case Ga:s.depthFunc(s.NEVER);break;case Va:s.depthFunc(s.ALWAYS);break;case Ha:s.depthFunc(s.LESS);break;case ys:s.depthFunc(s.LEQUAL);break;case Wa:s.depthFunc(s.EQUAL);break;case Xa:s.depthFunc(s.GEQUAL);break;case qa:s.depthFunc(s.GREATER);break;case Ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=_t}},setLocked:function(_t){N=_t},setClear:function(_t){wt!==_t&&(yt&&(_t=1-_t),s.clearDepth(_t),wt=_t)},reset:function(){N=!1,$=null,et=null,wt=null,yt=!1}}}function i(){let N=!1,yt=null,$=null,et=null,wt=null,_t=null,jt=null,be=null,Fe=null;return{setTest:function(he){N||(he?W(s.STENCIL_TEST):it(s.STENCIL_TEST))},setMask:function(he){yt!==he&&!N&&(s.stencilMask(he),yt=he)},setFunc:function(he,fn,Nn){($!==he||et!==fn||wt!==Nn)&&(s.stencilFunc(he,fn,Nn),$=he,et=fn,wt=Nn)},setOp:function(he,fn,Nn){(_t!==he||jt!==fn||be!==Nn)&&(s.stencilOp(he,fn,Nn),_t=he,jt=fn,be=Nn)},setLocked:function(he){N=he},setClear:function(he){Fe!==he&&(s.clearStencil(he),Fe=he)},reset:function(){N=!1,yt=null,$=null,et=null,wt=null,_t=null,jt=null,be=null,Fe=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,x=null,y=null,b=null,S=null,E=new ft(0,0,0),A=0,M=!1,w=null,L=null,U=null,z=null,F=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=j>=2);let ct=null,ut={};const gt=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),Yt=new de().fromArray(gt),Z=new de().fromArray(Dt);function ot(N,yt,$,et){const wt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(N,_t),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<$;jt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(yt+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return _t}const k={};k[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),k[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),k[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(s.DEPTH_TEST),o.setFunc(ys),at(!1),At(Rl),W(s.CULL_FACE),D(jn);function W(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function it(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function pt(N,yt){return u[N]!==yt?(s.bindFramebuffer(N,yt),u[N]=yt,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=yt),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function bt(N,yt){let $=d,et=!1;if(N){$=f.get(yt),$===void 0&&($=[],f.set(yt,$));const wt=N.textures;if($.length!==wt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,jt=wt.length;_t<jt;_t++)$[_t]=s.COLOR_ATTACHMENT0+_t;$.length=wt.length,et=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,et=!0);et&&s.drawBuffers($)}function $t(N){return p!==N?(s.useProgram(N),p=N,!0):!1}const tt={[Di]:s.FUNC_ADD,[Kd]:s.FUNC_SUBTRACT,[Jd]:s.FUNC_REVERSE_SUBTRACT};tt[Qd]=s.MIN,tt[tf]=s.MAX;const lt={[ef]:s.ZERO,[nf]:s.ONE,[sf]:s.SRC_COLOR,[Ba]:s.SRC_ALPHA,[hf]:s.SRC_ALPHA_SATURATE,[cf]:s.DST_COLOR,[of]:s.DST_ALPHA,[rf]:s.ONE_MINUS_SRC_COLOR,[ka]:s.ONE_MINUS_SRC_ALPHA,[lf]:s.ONE_MINUS_DST_COLOR,[af]:s.ONE_MINUS_DST_ALPHA,[uf]:s.CONSTANT_COLOR,[df]:s.ONE_MINUS_CONSTANT_COLOR,[ff]:s.CONSTANT_ALPHA,[pf]:s.ONE_MINUS_CONSTANT_ALPHA};function D(N,yt,$,et,wt,_t,jt,be,Fe,he){if(N===jn){v===!0&&(it(s.BLEND),v=!1);return}if(v===!1&&(W(s.BLEND),v=!0),N!==Zd){if(N!==g||he!==M){if((m!==Di||y!==Di)&&(s.blendEquation(s.FUNC_ADD),m=Di,y=Di),he)switch(N){case ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ge:s.blendFunc(s.ONE,s.ONE);break;case Pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ge:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,x=null,b=null,S=null,E.set(0,0,0),A=0,g=N,M=he}return}wt=wt||yt,_t=_t||$,jt=jt||et,(yt!==m||wt!==y)&&(s.blendEquationSeparate(tt[yt],tt[wt]),m=yt,y=wt),($!==_||et!==x||_t!==b||jt!==S)&&(s.blendFuncSeparate(lt[$],lt[et],lt[_t],lt[jt]),_=$,x=et,b=_t,S=jt),(be.equals(E)===!1||Fe!==A)&&(s.blendColor(be.r,be.g,be.b,Fe),E.copy(be),A=Fe),g=N,M=!1}function Pt(N,yt){N.side===Bt?it(s.CULL_FACE):W(s.CULL_FACE);let $=N.side===Xe;yt&&($=!$),at($),N.blending===ps&&N.transparent===!1?D(jn):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const et=N.stencilWrite;a.setTest(et),et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?W(s.SAMPLE_ALPHA_TO_COVERAGE):it(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(N){w!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),w=N)}function At(N){N!==$d?(W(s.CULL_FACE),N!==L&&(N===Rl?s.cullFace(s.BACK):N===jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):it(s.CULL_FACE),L=N}function mt(N){N!==U&&(G&&s.lineWidth(N),U=N)}function kt(N,yt,$){N?(W(s.POLYGON_OFFSET_FILL),(z!==yt||F!==$)&&(s.polygonOffset(yt,$),z=yt,F=$)):it(s.POLYGON_OFFSET_FILL)}function Tt(N){N?W(s.SCISSOR_TEST):it(s.SCISSOR_TEST)}function I(N){N===void 0&&(N=s.TEXTURE0+V-1),ct!==N&&(s.activeTexture(N),ct=N)}function R(N,yt,$){$===void 0&&(ct===null?$=s.TEXTURE0+V-1:$=ct);let et=ut[$];et===void 0&&(et={type:void 0,texture:void 0},ut[$]=et),(et.type!==N||et.texture!==yt)&&(ct!==$&&(s.activeTexture($),ct=$),s.bindTexture(N,yt||k[N]),et.type=N,et.texture=yt)}function H(){const N=ut[ct];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(N){Yt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Yt.copy(N))}function Rt(N){Z.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function se(N,yt){let $=l.get(yt);$===void 0&&($=new WeakMap,l.set(yt,$));let et=$.get(N);et===void 0&&(et=s.getUniformBlockIndex(yt,N.name),$.set(N,et))}function Jt(N,yt){const et=l.get(yt).get(N);c.get(yt)!==et&&(s.uniformBlockBinding(yt,et,N.__bindingPointIndex),c.set(yt,et))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,ut={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,x=null,y=null,b=null,S=null,E=new ft(0,0,0),A=0,M=!1,w=null,L=null,U=null,z=null,F=null,Yt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:it,bindFramebuffer:pt,drawBuffers:bt,useProgram:$t,setBlending:D,setMaterial:Pt,setFlipSided:at,setCullFace:At,setLineWidth:mt,setPolygonOffset:kt,setScissorTest:Tt,activeTexture:I,bindTexture:R,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:st,texImage2D:Ct,texImage3D:Gt,updateUBOMapping:se,uniformBlockBinding:Jt,texStorage2D:ee,texStorage3D:ht,texSubImage2D:J,texSubImage3D:It,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Ht,viewport:Rt,reset:ge}}function bh(s,t,e,n){const i=V1(n);switch(e){case qu:return s*t;case $u:return s*t;case ju:return s*t*2;case Yc:return s*t/i.components*i.byteLength;case $c:return s*t/i.components*i.byteLength;case Zu:return s*t*2/i.components*i.byteLength;case jc:return s*t*2/i.components*i.byteLength;case Yu:return s*t*3/i.components*i.byteLength;case hn:return s*t*4/i.components*i.byteLength;case Zc:return s*t*4/i.components*i.byteLength;case vo:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:case tc:return Math.max(s,16)*Math.max(t,8)/4;case Ka:case Qa:return Math.max(s,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Mo:case xc:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ku:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Mc:case wc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V1(s){switch(s){case Un:case Hu:return{byteLength:1,components:1};case lr:case Wu:case un:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Fi:case Wc:case Cn:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function H1(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Q,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,R){return d?new OffscreenCanvas(I,R):Co("canvas")}function v(I,R,H){let K=1;const st=Tt(I);if((st.width>H||st.height>H)&&(K=H/Math.max(st.width,st.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const J=Math.floor(K*st.width),It=Math.floor(K*st.height);u===void 0&&(u=p(J,It));const xt=R?p(J,It):u;return xt.width=J,xt.height=It,xt.getContext("2d").drawImage(I,0,0,J,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+It+")."),xt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(I,R,H,K,st=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=R;if(R===s.RED&&(H===s.FLOAT&&(J=s.R32F),H===s.HALF_FLOAT&&(J=s.R16F),H===s.UNSIGNED_BYTE&&(J=s.R8)),R===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.R8UI),H===s.UNSIGNED_SHORT&&(J=s.R16UI),H===s.UNSIGNED_INT&&(J=s.R32UI),H===s.BYTE&&(J=s.R8I),H===s.SHORT&&(J=s.R16I),H===s.INT&&(J=s.R32I)),R===s.RG&&(H===s.FLOAT&&(J=s.RG32F),H===s.HALF_FLOAT&&(J=s.RG16F),H===s.UNSIGNED_BYTE&&(J=s.RG8)),R===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RG8UI),H===s.UNSIGNED_SHORT&&(J=s.RG16UI),H===s.UNSIGNED_INT&&(J=s.RG32UI),H===s.BYTE&&(J=s.RG8I),H===s.SHORT&&(J=s.RG16I),H===s.INT&&(J=s.RG32I)),R===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGB8UI),H===s.UNSIGNED_SHORT&&(J=s.RGB16UI),H===s.UNSIGNED_INT&&(J=s.RGB32UI),H===s.BYTE&&(J=s.RGB8I),H===s.SHORT&&(J=s.RGB16I),H===s.INT&&(J=s.RGB32I)),R===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),H===s.UNSIGNED_INT&&(J=s.RGBA32UI),H===s.BYTE&&(J=s.RGBA8I),H===s.SHORT&&(J=s.RGBA16I),H===s.INT&&(J=s.RGBA32I)),R===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),R===s.RGBA){const It=st?Bo:ne.getTransfer(K);H===s.FLOAT&&(J=s.RGBA32F),H===s.HALF_FLOAT&&(J=s.RGBA16F),H===s.UNSIGNED_BYTE&&(J=It===le?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(I,R){let H;return I?R===null||R===Fi||R===ws?H=s.DEPTH24_STENCIL8:R===Cn?H=s.DEPTH32F_STENCIL8:R===lr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Fi||R===ws?H=s.DEPTH_COMPONENT24:R===Cn?H=s.DEPTH_COMPONENT32F:R===lr&&(H=s.DEPTH_COMPONENT16),H}function b(I,R){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==sn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function S(I){const R=I.target;R.removeEventListener("dispose",S),A(R),R.isVideoTexture&&h.delete(R)}function E(I){const R=I.target;R.removeEventListener("dispose",E),w(R)}function A(I){const R=n.get(I);if(R.__webglInit===void 0)return;const H=I.source,K=f.get(H);if(K){const st=K[R.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(I),Object.keys(K).length===0&&f.delete(H)}n.remove(I)}function M(I){const R=n.get(I);s.deleteTexture(R.__webglTexture);const H=I.source,K=f.get(H);delete K[R.__cacheKey],o.memory.textures--}function w(I){const R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(R.__webglFramebuffer[K]))for(let st=0;st<R.__webglFramebuffer[K].length;st++)s.deleteFramebuffer(R.__webglFramebuffer[K][st]);else s.deleteFramebuffer(R.__webglFramebuffer[K]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[K])}else{if(Array.isArray(R.__webglFramebuffer))for(let K=0;K<R.__webglFramebuffer.length;K++)s.deleteFramebuffer(R.__webglFramebuffer[K]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let K=0;K<R.__webglColorRenderbuffer.length;K++)R.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[K]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const H=I.textures;for(let K=0,st=H.length;K<st;K++){const J=n.get(H[K]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(I)}let L=0;function U(){L=0}function z(){const I=L;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),L+=1,I}function F(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function V(I,R){const H=n.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){const K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,I,R);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+R)}function G(I,R){const H=n.get(I);if(I.version>0&&H.__version!==I.version){Z(H,I,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+R)}function j(I,R){const H=n.get(I);if(I.version>0&&H.__version!==I.version){Z(H,I,R);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+R)}function X(I,R){const H=n.get(I);if(I.version>0&&H.__version!==I.version){ot(H,I,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+R)}const ct={[me]:s.REPEAT,[zi]:s.CLAMP_TO_EDGE,[Za]:s.MIRRORED_REPEAT},ut={[rn]:s.NEAREST,[xf]:s.NEAREST_MIPMAP_NEAREST,[_r]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Xo]:s.LINEAR_MIPMAP_NEAREST,[Ni]:s.LINEAR_MIPMAP_LINEAR},gt={[wf]:s.NEVER,[Cf]:s.ALWAYS,[Sf]:s.LESS,[Ju]:s.LEQUAL,[bf]:s.EQUAL,[Af]:s.GEQUAL,[Tf]:s.GREATER,[Ef]:s.NOTEQUAL};function Dt(I,R){if(R.type===Cn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===sn||R.magFilter===Xo||R.magFilter===_r||R.magFilter===Ni||R.minFilter===sn||R.minFilter===Xo||R.minFilter===_r||R.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ct[R.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ct[R.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ct[R.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ut[R.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ut[R.minFilter]),R.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,gt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===rn||R.minFilter!==_r&&R.minFilter!==Ni||R.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Yt(I,R){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",S));const K=R.source;let st=f.get(K);st===void 0&&(st={},f.set(K,st));const J=F(R);if(J!==I.__cacheKey){st[J]===void 0&&(st[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),st[J].usedTimes++;const It=st[I.__cacheKey];It!==void 0&&(st[I.__cacheKey].usedTimes--,It.usedTimes===0&&M(R)),I.__cacheKey=J,I.__webglTexture=st[J].texture}return H}function Z(I,R,H){let K=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(K=s.TEXTURE_3D);const st=Yt(I,R),J=R.source;e.bindTexture(K,I.__webglTexture,s.TEXTURE0+H);const It=n.get(J);if(J.version!==It.__version||st===!0){e.activeTexture(s.TEXTURE0+H);const xt=ne.getPrimaries(ne.workingColorSpace),Et=R.colorSpace===li?null:ne.getPrimaries(R.colorSpace),ee=R.colorSpace===li||xt===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ht=v(R.image,!1,i.maxTextureSize);ht=kt(R,ht);const Ct=r.convert(R.format,R.colorSpace),Gt=r.convert(R.type);let Ht=x(R.internalFormat,Ct,Gt,R.colorSpace,R.isVideoTexture);Dt(K,R);let Rt;const se=R.mipmaps,Jt=R.isVideoTexture!==!0,ge=It.__version===void 0||st===!0,N=J.dataReady,yt=b(R,ht);if(R.isDepthTexture)Ht=y(R.format===Ss,R.type),ge&&(Jt?e.texStorage2D(s.TEXTURE_2D,1,Ht,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Ht,ht.width,ht.height,0,Ct,Gt,null));else if(R.isDataTexture)if(se.length>0){Jt&&ge&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,se[0].width,se[0].height);for(let $=0,et=se.length;$<et;$++)Rt=se[$],Jt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Ct,Gt,Rt.data):e.texImage2D(s.TEXTURE_2D,$,Ht,Rt.width,Rt.height,0,Ct,Gt,Rt.data);R.generateMipmaps=!1}else Jt?(ge&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,ht.width,ht.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht.width,ht.height,Ct,Gt,ht.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,ht.width,ht.height,0,Ct,Gt,ht.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Jt&&ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Ht,se[0].width,se[0].height,ht.depth);for(let $=0,et=se.length;$<et;$++)if(Rt=se[$],R.format!==hn)if(Ct!==null)if(Jt){if(N)if(R.layerUpdates.size>0){const wt=bh(Rt.width,Rt.height,R.format,R.type);for(const _t of R.layerUpdates){const jt=Rt.data.subarray(_t*wt/Rt.data.BYTES_PER_ELEMENT,(_t+1)*wt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,_t,Rt.width,Rt.height,1,Ct,jt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Rt.width,Rt.height,ht.depth,Ct,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ht,Rt.width,Rt.height,ht.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Rt.width,Rt.height,ht.depth,Ct,Gt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ht,Rt.width,Rt.height,ht.depth,0,Ct,Gt,Rt.data)}else{Jt&&ge&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,se[0].width,se[0].height);for(let $=0,et=se.length;$<et;$++)Rt=se[$],R.format!==hn?Ct!==null?Jt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Ct,Gt,Rt.data):e.texImage2D(s.TEXTURE_2D,$,Ht,Rt.width,Rt.height,0,Ct,Gt,Rt.data)}else if(R.isDataArrayTexture)if(Jt){if(ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Ht,ht.width,ht.height,ht.depth),N)if(R.layerUpdates.size>0){const $=bh(ht.width,ht.height,R.format,R.type);for(const et of R.layerUpdates){const wt=ht.data.subarray(et*$/ht.data.BYTES_PER_ELEMENT,(et+1)*$/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,Ct,Gt,wt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,Gt,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,ht.width,ht.height,ht.depth,0,Ct,Gt,ht.data);else if(R.isData3DTexture)Jt?(ge&&e.texStorage3D(s.TEXTURE_3D,yt,Ht,ht.width,ht.height,ht.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,Gt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,ht.width,ht.height,ht.depth,0,Ct,Gt,ht.data);else if(R.isFramebufferTexture){if(ge)if(Jt)e.texStorage2D(s.TEXTURE_2D,yt,Ht,ht.width,ht.height);else{let $=ht.width,et=ht.height;for(let wt=0;wt<yt;wt++)e.texImage2D(s.TEXTURE_2D,wt,Ht,$,et,0,Ct,Gt,null),$>>=1,et>>=1}}else if(se.length>0){if(Jt&&ge){const $=Tt(se[0]);e.texStorage2D(s.TEXTURE_2D,yt,Ht,$.width,$.height)}for(let $=0,et=se.length;$<et;$++)Rt=se[$],Jt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Ct,Gt,Rt):e.texImage2D(s.TEXTURE_2D,$,Ht,Ct,Gt,Rt);R.generateMipmaps=!1}else if(Jt){if(ge){const $=Tt(ht);e.texStorage2D(s.TEXTURE_2D,yt,Ht,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Gt,ht)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Ct,Gt,ht);g(R)&&m(K),It.__version=J.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ot(I,R,H){if(R.image.length!==6)return;const K=Yt(I,R),st=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+H);const J=n.get(st);if(st.version!==J.__version||K===!0){e.activeTexture(s.TEXTURE0+H);const It=ne.getPrimaries(ne.workingColorSpace),xt=R.colorSpace===li?null:ne.getPrimaries(R.colorSpace),Et=R.colorSpace===li||It===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const ee=R.isCompressedTexture||R.image[0].isCompressedTexture,ht=R.image[0]&&R.image[0].isDataTexture,Ct=[];for(let et=0;et<6;et++)!ee&&!ht?Ct[et]=v(R.image[et],!0,i.maxCubemapSize):Ct[et]=ht?R.image[et].image:R.image[et],Ct[et]=kt(R,Ct[et]);const Gt=Ct[0],Ht=r.convert(R.format,R.colorSpace),Rt=r.convert(R.type),se=x(R.internalFormat,Ht,Rt,R.colorSpace),Jt=R.isVideoTexture!==!0,ge=J.__version===void 0||K===!0,N=st.dataReady;let yt=b(R,Gt);Dt(s.TEXTURE_CUBE_MAP,R);let $;if(ee){Jt&&ge&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,se,Gt.width,Gt.height);for(let et=0;et<6;et++){$=Ct[et].mipmaps;for(let wt=0;wt<$.length;wt++){const _t=$[wt];R.format!==hn?Ht!==null?Jt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,_t.width,_t.height,Ht,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,se,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,_t.width,_t.height,Ht,Rt,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,se,_t.width,_t.height,0,Ht,Rt,_t.data)}}}else{if($=R.mipmaps,Jt&&ge){$.length>0&&yt++;const et=Tt(Ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,se,et.width,et.height)}for(let et=0;et<6;et++)if(ht){Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct[et].width,Ct[et].height,Ht,Rt,Ct[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,se,Ct[et].width,Ct[et].height,0,Ht,Rt,Ct[et].data);for(let wt=0;wt<$.length;wt++){const jt=$[wt].image[et].image;Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,jt.width,jt.height,Ht,Rt,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,se,jt.width,jt.height,0,Ht,Rt,jt.data)}}else{Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ht,Rt,Ct[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,se,Ht,Rt,Ct[et]);for(let wt=0;wt<$.length;wt++){const _t=$[wt];Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,Ht,Rt,_t.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,se,Ht,Rt,_t.image[et])}}}g(R)&&m(s.TEXTURE_CUBE_MAP),J.__version=st.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function k(I,R,H,K,st,J){const It=r.convert(H.format,H.colorSpace),xt=r.convert(H.type),Et=x(H.internalFormat,It,xt,H.colorSpace),ee=n.get(R),ht=n.get(H);if(ht.__renderTarget=R,!ee.__hasExternalTextures){const Ct=Math.max(1,R.width>>J),Gt=Math.max(1,R.height>>J);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,J,Et,Ct,Gt,R.depth,0,It,xt,null):e.texImage2D(st,J,Et,Ct,Gt,0,It,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),At(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,st,ht.__webglTexture,0,at(R)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,st,ht.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function W(I,R,H){if(s.bindRenderbuffer(s.RENDERBUFFER,I),R.depthBuffer){const K=R.depthTexture,st=K&&K.isDepthTexture?K.type:null,J=y(R.stencilBuffer,st),It=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=at(R);At(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,J,R.width,R.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,J,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,J,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,I)}else{const K=R.textures;for(let st=0;st<K.length;st++){const J=K[st],It=r.convert(J.format,J.colorSpace),xt=r.convert(J.type),Et=x(J.internalFormat,It,xt,J.colorSpace),ee=at(R);H&&At(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Et,R.width,R.height):At(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,Et,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Et,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function it(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(R.depthTexture);K.__renderTarget=R,(!K.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),V(R.depthTexture,0);const st=K.__webglTexture,J=at(R);if(R.depthTexture.format===ms)At(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(R.depthTexture.format===Ss)At(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function pt(I){const R=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const K=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),K){const st=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,K.removeEventListener("dispose",st)};K.addEventListener("dispose",st),R.__depthDisposeCallback=st}R.__boundDepthTexture=K}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");it(R.__webglFramebuffer,I)}else if(H){R.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[K]),R.__webglDepthbuffer[K]===void 0)R.__webglDepthbuffer[K]=s.createRenderbuffer(),W(R.__webglDepthbuffer[K],I,!1);else{const st=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),W(R.__webglDepthbuffer,I,!1);else{const K=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(I,R,H){const K=n.get(I);R!==void 0&&k(K.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&pt(I)}function $t(I){const R=I.texture,H=n.get(I),K=n.get(R);I.addEventListener("dispose",E);const st=I.textures,J=I.isWebGLCubeRenderTarget===!0,It=st.length>1;if(It||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=R.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer[xt]=[];for(let Et=0;Et<R.mipmaps.length;Et++)H.__webglFramebuffer[xt][Et]=s.createFramebuffer()}else H.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer=[];for(let xt=0;xt<R.mipmaps.length;xt++)H.__webglFramebuffer[xt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(It)for(let xt=0,Et=st.length;xt<Et;xt++){const ee=n.get(st[xt]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&At(I)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let xt=0;xt<st.length;xt++){const Et=st[xt];H.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[xt]);const ee=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),Ct=x(Et.internalFormat,ee,ht,Et.colorSpace,I.isXRRenderTarget===!0),Gt=at(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Ct,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,H.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),W(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,R);for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)k(H.__webglFramebuffer[xt][Et],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else k(H.__webglFramebuffer[xt],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(R)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let xt=0,Et=st.length;xt<Et;xt++){const ee=st[xt],ht=n.get(ee);e.bindTexture(s.TEXTURE_2D,ht.__webglTexture),Dt(s.TEXTURE_2D,ee),k(H.__webglFramebuffer,I,ee,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),g(ee)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,K.__webglTexture),Dt(xt,R),R.mipmaps&&R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)k(H.__webglFramebuffer[Et],I,R,s.COLOR_ATTACHMENT0,xt,Et);else k(H.__webglFramebuffer,I,R,s.COLOR_ATTACHMENT0,xt,0);g(R)&&m(xt),e.unbindTexture()}I.depthBuffer&&pt(I)}function tt(I){const R=I.textures;for(let H=0,K=R.length;H<K;H++){const st=R[H];if(g(st)){const J=_(I),It=n.get(st).__webglTexture;e.bindTexture(J,It),m(J),e.unbindTexture()}}}const lt=[],D=[];function Pt(I){if(I.samples>0){if(At(I)===!1){const R=I.textures,H=I.width,K=I.height;let st=s.COLOR_BUFFER_BIT;const J=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(I),xt=R.length>1;if(xt)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);const ee=n.get(R[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,H,K,0,0,H,K,st,s.NEAREST),c===!0&&(lt.length=0,D.length=0,lt.push(s.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.resolveDepthBuffer===!1&&(lt.push(J),D.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);const ee=n.get(R[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function at(I){return Math.min(i.maxSamples,I.samples)}function At(I){const R=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(I){const R=o.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function kt(I,R){const H=I.colorSpace,K=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==As&&H!==li&&(ne.getTransfer(H)===le?(K!==hn||st!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),R}function Tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=bt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=At}function W1(s,t){function e(n,i=li){let r;const o=ne.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return s.BYTE;if(n===Wu)return s.SHORT;if(n===lr)return s.UNSIGNED_SHORT;if(n===Wc)return s.INT;if(n===Fi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===un)return s.HALF_FLOAT;if(n===qu)return s.ALPHA;if(n===Yu)return s.RGB;if(n===hn)return s.RGBA;if(n===$u)return s.LUMINANCE;if(n===ju)return s.LUMINANCE_ALPHA;if(n===ms)return s.DEPTH_COMPONENT;if(n===Ss)return s.DEPTH_STENCIL;if(n===Yc)return s.RED;if(n===$c)return s.RED_INTEGER;if(n===Zu)return s.RG;if(n===jc)return s.RG_INTEGER;if(n===Zc)return s.RGBA_INTEGER;if(n===vo||n===xo||n===yo||n===_o)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Ja||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===xc||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===_c||n===Mc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class X1 extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pe extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q1={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`;class j1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Le,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:Y1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z1 extends Cs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=new j1,g=e.getContextAttributes();let m=null,_=null;const x=[],y=[],b=new Q;let S=null;const E=new Qe;E.viewport=new de;const A=new Qe;A.viewport=new de;const M=[E,A],w=new X1;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=x[Z];return ot===void 0&&(ot=new xa,x[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=x[Z];return ot===void 0&&(ot=new xa,x[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=x[Z];return ot===void 0&&(ot=new xa,x[Z]=ot),ot.getHandSpace()};function z(Z){const ot=y.indexOf(Z.inputSource);if(ot===-1)return;const k=x[ot];k!==void 0&&(k.update(Z.inputSource,Z.frame,l||o),k.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",V);for(let Z=0;Z<x.length;Z++){const ot=y[Z];ot!==null&&(y[Z]=null,x[Z].disconnect(ot))}L=null,U=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,_=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",F),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0){const ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ye(d.framebufferWidth,d.framebufferHeight,{format:hn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,k=null,W=null;g.depth&&(W=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?Ss:ms,k=g.stencil?ws:Fi);const it={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(it),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ye(f.textureWidth,f.textureHeight,{format:hn,type:Un,depthTexture:new dd(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Z){for(let ot=0;ot<Z.removed.length;ot++){const k=Z.removed[ot],W=y.indexOf(k);W>=0&&(y[W]=null,x[W].disconnect(k))}for(let ot=0;ot<Z.added.length;ot++){const k=Z.added[ot];let W=y.indexOf(k);if(W===-1){for(let pt=0;pt<x.length;pt++)if(pt>=y.length){y.push(k),W=pt;break}else if(y[pt]===null){y[pt]=k,W=pt;break}if(W===-1)break}const it=x[W];it&&it.connect(k)}}const G=new T,j=new T;function X(Z,ot,k){G.setFromMatrixPosition(ot.matrixWorld),j.setFromMatrixPosition(k.matrixWorld);const W=G.distanceTo(j),it=ot.projectionMatrix.elements,pt=k.projectionMatrix.elements,bt=it[14]/(it[10]-1),$t=it[14]/(it[10]+1),tt=(it[9]+1)/it[5],lt=(it[9]-1)/it[5],D=(it[8]-1)/it[0],Pt=(pt[8]+1)/pt[0],at=bt*D,At=bt*Pt,mt=W/(-D+Pt),kt=mt*-D;if(ot.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),it[10]===-1)Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Tt=bt+mt,I=$t+mt,R=at-kt,H=At+(W-kt),K=tt*$t/I*Tt,st=lt*$t/I*Tt;Z.projectionMatrix.makePerspective(R,H,K,st,Tt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ct(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ot=Z.near,k=Z.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(k=v.depthFar)),w.near=A.near=E.near=ot,w.far=A.far=E.far=k,(L!==w.near||U!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,U=w.far),E.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,w.layers.mask=E.layers.mask|A.layers.mask;const W=Z.parent,it=w.cameras;ct(w,W);for(let pt=0;pt<it.length;pt++)ct(it[pt],W);it.length===2?X(w,E,A):w.projectionMatrix.copy(E.projectionMatrix),ut(Z,w,W)};function ut(Z,ot,k){k===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(k.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let gt=null;function Dt(Z,ot){if(h=ot.getViewerPose(l||o),p=ot,h!==null){const k=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let W=!1;k.length!==w.cameras.length&&(w.cameras.length=0,W=!0);for(let pt=0;pt<k.length;pt++){const bt=k[pt];let $t=null;if(d!==null)$t=d.getViewport(bt);else{const lt=u.getViewSubImage(f,bt);$t=lt.viewport,pt===0&&(t.setRenderTargetTextures(_,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(_))}let tt=M[pt];tt===void 0&&(tt=new Qe,tt.layers.enable(pt),tt.viewport=new de,M[pt]=tt),tt.matrix.fromArray(bt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(bt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set($t.x,$t.y,$t.width,$t.height),pt===0&&(w.matrix.copy(tt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),W===!0&&w.cameras.push(tt)}const it=i.enabledFeatures;if(it&&it.includes("depth-sensing")){const pt=u.getDepthInformation(k[0]);pt&&pt.isValid&&pt.texture&&v.init(t,pt,i.renderState)}}for(let k=0;k<x.length;k++){const W=y[k],it=x[k];W!==null&&it!==void 0&&it.update(W,ot,l||o)}gt&&gt(Z,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}const Yt=new ud;Yt.setAnimationLoop(Dt),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}}const Si=new dn,K1=new re;function J1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,od(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),x=_.envMap,y=_.envMapRotation;x&&(g.envMap.value=x,Si.copy(y),Si.x*=-1,Si.y*=-1,Si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(K1.makeRotationFromEuler(Si)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Q1(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function l(_,x){let y=i[_.id];y===void 0&&(p(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));const b=x.program;n.updateUBOMapping(_,b);const S=t.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){const x=u();_.__bindingPointIndex=x;const y=s.createBuffer(),b=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=i[_.id],y=_.uniforms,b=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){const A=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,w=A.length;M<w;M++){const L=A[M];if(d(L,S,M,b)===!0){const U=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let F=0;for(let V=0;V<z.length;V++){const G=z[V],j=v(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,U+F,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,x,y,b){const S=_.value,E=x+"_"+y;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{const A=b[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(_){const x=_.uniforms;let y=0;const b=16;for(let E=0,A=x.length;E<A;E++){const M=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,L=M.length;w<L;w++){const U=M[w],z=Array.isArray(U.value)?U.value:[U.value];for(let F=0,V=z.length;F<V;F++){const G=z[F],j=v(G),X=y%b,ct=X%j.boundary,ut=X+ct;y+=ct,ut!==0&&b-ut<j.storage&&(y+=b-ut),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=j.storage}}}const S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class tv{constructor(t={}){const{canvas:e=Xf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const _=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this.toneMapping=hi,this.toneMappingExposure=1;const y=this;let b=!1,S=0,E=0,A=null,M=-1,w=null;const L=new de,U=new de;let z=null;const F=new ft(0);let V=0,G=e.width,j=e.height,X=1,ct=null,ut=null;const gt=new de(0,0,G,j),Dt=new de(0,0,G,j);let Yt=!1;const Z=new tl;let ot=!1,k=!1;const W=new re,it=new re,pt=new T,bt=new de,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function lt(){return A===null?X:1}let D=n;function Pt(P,O){return e.getContext(P,O)}try{const P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),D===null){const O="webgl2";if(D=Pt(O,P),D===null)throw Pt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let at,At,mt,kt,Tt,I,R,H,K,st,J,It,xt,Et,ee,ht,Ct,Gt,Ht,Rt,se,Jt,ge,N;function yt(){at=new rg(D),at.init(),Jt=new W1(D,at),At=new Qm(D,at,t,Jt),mt=new G1(D,at),At.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),kt=new cg(D),Tt=new E1,I=new H1(D,at,mt,Tt,At,Jt,kt),R=new eg(y),H=new sg(y),K=new mp(D),ge=new Km(D,K),st=new og(D,K,kt,ge),J=new hg(D,st,K,kt),Ht=new lg(D,At,I),ht=new tg(Tt),It=new T1(y,R,H,at,At,ge,ht),xt=new J1(y,Tt),Et=new C1,ee=new U1(at),Gt=new Zm(y,R,H,mt,J,d,c),Ct=new B1(y,J,At),N=new Q1(D,kt,At,mt),Rt=new Jm(D,at,kt),se=new ag(D,at,kt),kt.programs=It.programs,y.capabilities=At,y.extensions=at,y.properties=Tt,y.renderLists=Et,y.shadowMap=Ct,y.state=mt,y.info=kt}yt();const $=new Z1(y,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=at.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=at.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(P){P!==void 0&&(X=P,this.setSize(G,j,!1))},this.getSize=function(P){return P.set(G,j)},this.setSize=function(P,O,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,j=O,e.width=Math.floor(P*X),e.height=Math.floor(O*X),q===!0&&(e.style.width=P+"px",e.style.height=O+"px"),this.setViewport(0,0,P,O)},this.getDrawingBufferSize=function(P){return P.set(G*X,j*X).floor()},this.setDrawingBufferSize=function(P,O,q){G=P,j=O,X=q,e.width=Math.floor(P*q),e.height=Math.floor(O*q),this.setViewport(0,0,P,O)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(gt)},this.setViewport=function(P,O,q,Y){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,O,q,Y),mt.viewport(L.copy(gt).multiplyScalar(X).round())},this.getScissor=function(P){return P.copy(Dt)},this.setScissor=function(P,O,q,Y){P.isVector4?Dt.set(P.x,P.y,P.z,P.w):Dt.set(P,O,q,Y),mt.scissor(U.copy(Dt).multiplyScalar(X).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(P){mt.setScissorTest(Yt=P)},this.setOpaqueSort=function(P){ct=P},this.setTransparentSort=function(P){ut=P},this.getClearColor=function(P){return P.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(P=!0,O=!0,q=!0){let Y=0;if(P){let B=!1;if(A!==null){const dt=A.texture.format;B=dt===Zc||dt===jc||dt===$c}if(B){const dt=A.texture.type,Mt=dt===Un||dt===Fi||dt===lr||dt===ws||dt===Xc||dt===qc,Ut=Gt.getClearColor(),zt=Gt.getClearAlpha(),qt=Ut.r,Zt=Ut.g,Nt=Ut.b;Mt?(p[0]=qt,p[1]=Zt,p[2]=Nt,p[3]=zt,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=qt,v[1]=Zt,v[2]=Nt,v[3]=zt,D.clearBufferiv(D.COLOR,0,v))}else Y|=D.COLOR_BUFFER_BIT}O&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Et.dispose(),ee.dispose(),Tt.dispose(),R.dispose(),H.dispose(),J.dispose(),ge.dispose(),N.dispose(),It.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ml),$.removeEventListener("sessionend",wl),vi.stop()};function et(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const P=kt.autoReset,O=Ct.enabled,q=Ct.autoUpdate,Y=Ct.needsUpdate,B=Ct.type;yt(),kt.autoReset=P,Ct.enabled=O,Ct.autoUpdate=q,Ct.needsUpdate=Y,Ct.type=B}function _t(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function jt(P){const O=P.target;O.removeEventListener("dispose",jt),be(O)}function be(P){Fe(P),Tt.remove(P)}function Fe(P){const O=Tt.get(P).programs;O!==void 0&&(O.forEach(function(q){It.releaseProgram(q)}),P.isShaderMaterial&&It.releaseShaderCache(P))}this.renderBufferDirect=function(P,O,q,Y,B,dt){O===null&&(O=$t);const Mt=B.isMesh&&B.matrixWorld.determinant()<0,Ut=Hd(P,O,q,Y,B);mt.setMaterial(Y,Mt);let zt=q.index,qt=1;if(Y.wireframe===!0){if(zt=st.getWireframeAttribute(q),zt===void 0)return;qt=2}const Zt=q.drawRange,Nt=q.attributes.position;let oe=Zt.start*qt,ve=(Zt.start+Zt.count)*qt;dt!==null&&(oe=Math.max(oe,dt.start*qt),ve=Math.min(ve,(dt.start+dt.count)*qt)),zt!==null?(oe=Math.max(oe,0),ve=Math.min(ve,zt.count)):Nt!=null&&(oe=Math.max(oe,0),ve=Math.min(ve,Nt.count));const xe=ve-oe;if(xe<0||xe===1/0)return;ge.setup(B,Y,Ut,q,zt);let qe,ae=Rt;if(zt!==null&&(qe=K.get(zt),ae=se,ae.setIndex(qe)),B.isMesh)Y.wireframe===!0?(mt.setLineWidth(Y.wireframeLinewidth*lt()),ae.setMode(D.LINES)):ae.setMode(D.TRIANGLES);else if(B.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),mt.setLineWidth(Ot*lt()),B.isLineSegments?ae.setMode(D.LINES):B.isLineLoop?ae.setMode(D.LINE_LOOP):ae.setMode(D.LINE_STRIP)}else B.isPoints?ae.setMode(D.POINTS):B.isSprite&&ae.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ae.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ot=B._multiDrawStarts,Fn=B._multiDrawCounts,ce=B._multiDrawCount,pn=zt?K.get(zt).bytesPerElement:1,Gi=Tt.get(Y).currentProgram.getUniforms();for(let $e=0;$e<ce;$e++)Gi.setValue(D,"_gl_DrawID",$e),ae.render(Ot[$e]/pn,Fn[$e])}else if(B.isInstancedMesh)ae.renderInstances(oe,xe,B.count);else if(q.isInstancedBufferGeometry){const Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Fn=Math.min(q.instanceCount,Ot);ae.renderInstances(oe,xe,Fn)}else ae.render(oe,xe)};function he(P,O,q){P.transparent===!0&&P.side===Bt&&P.forceSinglePass===!1?(P.side=Xe,P.needsUpdate=!0,yr(P,O,q),P.side=fi,P.needsUpdate=!0,yr(P,O,q),P.side=Bt):yr(P,O,q)}this.compile=function(P,O,q=null){q===null&&(q=P),m=ee.get(q),m.init(O),x.push(m),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),P!==q&&P.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const Y=new Set;return P.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const dt=B.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){const Ut=dt[Mt];he(Ut,q,B),Y.add(Ut)}else he(dt,q,B),Y.add(dt)}),x.pop(),m=null,Y},this.compileAsync=function(P,O,q=null){const Y=this.compile(P,O,q);return new Promise(B=>{function dt(){if(Y.forEach(function(Mt){Tt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){B(P);return}setTimeout(dt,10)}at.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let fn=null;function Nn(P){fn&&fn(P)}function Ml(){vi.stop()}function wl(){vi.start()}const vi=new ud;vi.setAnimationLoop(Nn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(P){fn=P,$.setAnimationLoop(P),P===null?vi.stop():vi.start()},$.addEventListener("sessionstart",Ml),$.addEventListener("sessionend",wl),this.render=function(P,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,O,A),m=ee.get(P,x.length),m.init(O),x.push(m),it.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(it),k=this.localClippingEnabled,ot=ht.init(this.clippingPlanes,k),g=Et.get(P,_.length),g.init(),_.push(g),$.enabled===!0&&$.isPresenting===!0){const dt=y.xr.getDepthSensingMesh();dt!==null&&Wo(dt,O,-1/0,y.sortObjects)}Wo(P,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ct,ut),tt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,tt&&Gt.addToRenderList(g,P),this.info.render.frame++,ot===!0&&ht.beginShadows();const q=m.state.shadowsArray;Ct.render(q,P,O),ot===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,B=g.transmissive;if(m.setupLights(),O.isArrayCamera){const dt=O.cameras;if(B.length>0)for(let Mt=0,Ut=dt.length;Mt<Ut;Mt++){const zt=dt[Mt];bl(Y,B,P,zt)}tt&&Gt.render(P);for(let Mt=0,Ut=dt.length;Mt<Ut;Mt++){const zt=dt[Mt];Sl(g,P,zt,zt.viewport)}}else B.length>0&&bl(Y,B,P,O),tt&&Gt.render(P),Sl(g,P,O);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(y,P,O),ge.resetDefaultState(),M=-1,w=null,x.pop(),x.length>0?(m=x[x.length-1],ot===!0&&ht.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Wo(P,O,q,Y){if(P.visible===!1)return;if(P.layers.test(O.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(O);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){Y&&bt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(it);const Mt=J.update(P),Ut=P.material;Ut.visible&&g.push(P,Mt,Ut,q,bt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){const Mt=J.update(P),Ut=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),bt.copy(P.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),bt.copy(Mt.boundingSphere.center)),bt.applyMatrix4(P.matrixWorld).applyMatrix4(it)),Array.isArray(Ut)){const zt=Mt.groups;for(let qt=0,Zt=zt.length;qt<Zt;qt++){const Nt=zt[qt],oe=Ut[Nt.materialIndex];oe&&oe.visible&&g.push(P,Mt,oe,q,bt.z,Nt)}}else Ut.visible&&g.push(P,Mt,Ut,q,bt.z,null)}}const dt=P.children;for(let Mt=0,Ut=dt.length;Mt<Ut;Mt++)Wo(dt[Mt],O,q,Y)}function Sl(P,O,q,Y){const B=P.opaque,dt=P.transmissive,Mt=P.transparent;m.setupLightsView(q),ot===!0&&ht.setGlobalState(y.clippingPlanes,q),Y&&mt.viewport(L.copy(Y)),B.length>0&&xr(B,O,q),dt.length>0&&xr(dt,O,q),Mt.length>0&&xr(Mt,O,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function bl(P,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Ye(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?un:Un,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const dt=m.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||L;dt.setSize(Mt.z,Mt.w);const Ut=y.getRenderTarget();y.setRenderTarget(dt),y.getClearColor(F),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),tt&&Gt.render(q);const zt=y.toneMapping;y.toneMapping=hi;const qt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),ot===!0&&ht.setGlobalState(y.clippingPlanes,Y),xr(P,q,Y),I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Nt=0,oe=O.length;Nt<oe;Nt++){const ve=O[Nt],xe=ve.object,qe=ve.geometry,ae=ve.material,Ot=ve.group;if(ae.side===Bt&&xe.layers.test(Y.layers)){const Fn=ae.side;ae.side=Xe,ae.needsUpdate=!0,Tl(xe,q,Y,qe,ae,Ot),ae.side=Fn,ae.needsUpdate=!0,Zt=!0}}Zt===!0&&(I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt))}y.setRenderTarget(Ut),y.setClearColor(F,V),qt!==void 0&&(Y.viewport=qt),y.toneMapping=zt}function xr(P,O,q){const Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,dt=P.length;B<dt;B++){const Mt=P[B],Ut=Mt.object,zt=Mt.geometry,qt=Y===null?Mt.material:Y,Zt=Mt.group;Ut.layers.test(q.layers)&&Tl(Ut,O,q,zt,qt,Zt)}}function Tl(P,O,q,Y,B,dt){P.onBeforeRender(y,O,q,Y,B,dt),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),B.onBeforeRender(y,O,q,Y,P,dt),B.transparent===!0&&B.side===Bt&&B.forceSinglePass===!1?(B.side=Xe,B.needsUpdate=!0,y.renderBufferDirect(q,O,Y,B,P,dt),B.side=fi,B.needsUpdate=!0,y.renderBufferDirect(q,O,Y,B,P,dt),B.side=Bt):y.renderBufferDirect(q,O,Y,B,P,dt),P.onAfterRender(y,O,q,Y,B,dt)}function yr(P,O,q){O.isScene!==!0&&(O=$t);const Y=Tt.get(P),B=m.state.lights,dt=m.state.shadowsArray,Mt=B.state.version,Ut=It.getParameters(P,B.state,dt,O,q),zt=It.getProgramCacheKey(Ut);let qt=Y.programs;Y.environment=P.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(P.isMeshStandardMaterial?H:R).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?O.environmentRotation:P.envMapRotation,qt===void 0&&(P.addEventListener("dispose",jt),qt=new Map,Y.programs=qt);let Zt=qt.get(zt);if(Zt!==void 0){if(Y.currentProgram===Zt&&Y.lightsStateVersion===Mt)return Al(P,Ut),Zt}else Ut.uniforms=It.getUniforms(P),P.onBeforeCompile(Ut,y),Zt=It.acquireProgram(Ut,zt),qt.set(zt,Zt),Y.uniforms=Ut.uniforms;const Nt=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Nt.clippingPlanes=ht.uniform),Al(P,Ut),Y.needsLights=Xd(P),Y.lightsStateVersion=Mt,Y.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Zt,Y.uniformsList=null,Zt}function El(P){if(P.uniformsList===null){const O=P.currentProgram.getUniforms();P.uniformsList=wo.seqWithValue(O.seq,P.uniforms)}return P.uniformsList}function Al(P,O){const q=Tt.get(P);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Hd(P,O,q,Y,B){O.isScene!==!0&&(O=$t),I.resetTextureUnits();const dt=O.fog,Mt=Y.isMeshStandardMaterial?O.environment:null,Ut=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:As,zt=(Y.isMeshStandardMaterial?H:R).get(Y.envMap||Mt),qt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Zt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,ve=!!q.morphAttributes.color;let xe=hi;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(xe=y.toneMapping);const qe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ae=qe!==void 0?qe.length:0,Ot=Tt.get(Y),Fn=m.state.lights;if(ot===!0&&(k===!0||P!==w)){const on=P===w&&Y.id===M;ht.setState(Y,P,on)}let ce=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Fn.state.version||Ot.outputColorSpace!==Ut||B.isBatchedMesh&&Ot.batching===!1||!B.isBatchedMesh&&Ot.batching===!0||B.isBatchedMesh&&Ot.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ot.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ot.instancing===!1||!B.isInstancedMesh&&Ot.instancing===!0||B.isSkinnedMesh&&Ot.skinning===!1||!B.isSkinnedMesh&&Ot.skinning===!0||B.isInstancedMesh&&Ot.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ot.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ot.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ot.instancingMorph===!1&&B.morphTexture!==null||Ot.envMap!==zt||Y.fog===!0&&Ot.fog!==dt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ht.numPlanes||Ot.numIntersection!==ht.numIntersection)||Ot.vertexAlphas!==qt||Ot.vertexTangents!==Zt||Ot.morphTargets!==Nt||Ot.morphNormals!==oe||Ot.morphColors!==ve||Ot.toneMapping!==xe||Ot.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,Ot.__version=Y.version);let pn=Ot.currentProgram;ce===!0&&(pn=yr(Y,O,B));let Gi=!1,$e=!1,Is=!1;const ye=pn.getUniforms(),wn=Ot.uniforms;if(mt.useProgram(pn.program)&&(Gi=!0,$e=!0,Is=!0),Y.id!==M&&(M=Y.id,$e=!0),Gi||w!==P){mt.buffers.depth.getReversed()?(W.copy(P.projectionMatrix),Yf(W),$f(W),ye.setValue(D,"projectionMatrix",W)):ye.setValue(D,"projectionMatrix",P.projectionMatrix),ye.setValue(D,"viewMatrix",P.matrixWorldInverse);const Qn=ye.map.cameraPosition;Qn!==void 0&&Qn.setValue(D,pt.setFromMatrixPosition(P.matrixWorld)),At.logarithmicDepthBuffer&&ye.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ye.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,$e=!0,Is=!0)}if(B.isSkinnedMesh){ye.setOptional(D,B,"bindMatrix"),ye.setOptional(D,B,"bindMatrixInverse");const on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),ye.setValue(D,"boneTexture",on.boneTexture,I))}B.isBatchedMesh&&(ye.setOptional(D,B,"batchingTexture"),ye.setValue(D,"batchingTexture",B._matricesTexture,I),ye.setOptional(D,B,"batchingIdTexture"),ye.setValue(D,"batchingIdTexture",B._indirectTexture,I),ye.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&ye.setValue(D,"batchingColorTexture",B._colorsTexture,I));const Ds=q.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&Ht.update(B,q,pn),($e||Ot.receiveShadow!==B.receiveShadow)&&(Ot.receiveShadow=B.receiveShadow,ye.setValue(D,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(wn.envMap.value=zt,wn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(wn.envMapIntensity.value=O.environmentIntensity),$e&&(ye.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&Wd(wn,Is),dt&&Y.fog===!0&&xt.refreshFogUniforms(wn,dt),xt.refreshMaterialUniforms(wn,Y,X,j,m.state.transmissionRenderTarget[P.id]),wo.upload(D,El(Ot),wn,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(wo.upload(D,El(Ot),wn,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ye.setValue(D,"center",B.center),ye.setValue(D,"modelViewMatrix",B.modelViewMatrix),ye.setValue(D,"normalMatrix",B.normalMatrix),ye.setValue(D,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const on=Y.uniformsGroups;for(let Qn=0,ti=on.length;Qn<ti;Qn++){const Cl=on[Qn];N.update(Cl,pn),N.bind(Cl,pn)}}return pn}function Wd(P,O){P.ambientLightColor.needsUpdate=O,P.lightProbe.needsUpdate=O,P.directionalLights.needsUpdate=O,P.directionalLightShadows.needsUpdate=O,P.pointLights.needsUpdate=O,P.pointLightShadows.needsUpdate=O,P.spotLights.needsUpdate=O,P.spotLightShadows.needsUpdate=O,P.rectAreaLights.needsUpdate=O,P.hemisphereLights.needsUpdate=O}function Xd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,O,q){Tt.get(P.texture).__webglTexture=O,Tt.get(P.depthTexture).__webglTexture=q;const Y=Tt.get(P);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,O){const q=Tt.get(P);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(P,O=0,q=0){A=P,S=O,E=q;let Y=!0,B=null,dt=!1,Mt=!1;if(P){const zt=Tt.get(P);if(zt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(zt.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(zt.__hasExternalTextures)I.rebindTextures(P,Tt.get(P.texture).__webglTexture,Tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Nt=P.depthTexture;if(zt.__boundDepthTexture!==Nt){if(Nt!==null&&Tt.has(Nt)&&(P.width!==Nt.image.width||P.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const qt=P.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Mt=!0);const Zt=Tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?B=Zt[O][q]:B=Zt[O],dt=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?B=Tt.get(P).__webglMultisampledFramebuffer:Array.isArray(Zt)?B=Zt[q]:B=Zt,L.copy(P.viewport),U.copy(P.scissor),z=P.scissorTest}else L.copy(gt).multiplyScalar(X).floor(),U.copy(Dt).multiplyScalar(X).floor(),z=Yt;if(mt.bindFramebuffer(D.FRAMEBUFFER,B)&&Y&&mt.drawBuffers(P,B),mt.viewport(L),mt.scissor(U),mt.setScissorTest(z),dt){const zt=Tt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,zt.__webglTexture,q)}else if(Mt){const zt=Tt.get(P.texture),qt=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,zt.__webglTexture,q||0,qt)}M=-1},this.readRenderTargetPixels=function(P,O,q,Y,B,dt,Mt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ut=Ut[Mt]),Ut){mt.bindFramebuffer(D.FRAMEBUFFER,Ut);try{const zt=P.texture,qt=zt.format,Zt=zt.type;if(!At.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=P.width-Y&&q>=0&&q<=P.height-B&&D.readPixels(O,q,Y,B,Jt.convert(qt),Jt.convert(Zt),dt)}finally{const zt=A!==null?Tt.get(A).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(P,O,q,Y,B,dt,Mt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ut=Ut[Mt]),Ut){const zt=P.texture,qt=zt.format,Zt=zt.type;if(!At.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=P.width-Y&&q>=0&&q<=P.height-B){mt.bindFramebuffer(D.FRAMEBUFFER,Ut);const Nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Nt),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),D.readPixels(O,q,Y,B,Jt.convert(qt),Jt.convert(Zt),0);const oe=A!==null?Tt.get(A).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,oe);const ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qf(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.deleteBuffer(Nt),D.deleteSync(ve),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,O=null,q=0){P.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,P=arguments[1]);const Y=Math.pow(2,-q),B=Math.floor(P.image.width*Y),dt=Math.floor(P.image.height*Y),Mt=O!==null?O.x:0,Ut=O!==null?O.y:0;I.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Mt,Ut,B,dt),mt.unbindTexture()},this.copyTextureToTexture=function(P,O,q=null,Y=null,B=0){P.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1],O=arguments[2],B=arguments[3]||0,q=null);let dt,Mt,Ut,zt,qt,Zt,Nt,oe,ve;const xe=P.isCompressedTexture?P.mipmaps[B]:P.image;q!==null?(dt=q.max.x-q.min.x,Mt=q.max.y-q.min.y,Ut=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,qt=q.min.y,Zt=q.isBox3?q.min.z:0):(dt=xe.width,Mt=xe.height,Ut=xe.depth||1,zt=0,qt=0,Zt=0),Y!==null?(Nt=Y.x,oe=Y.y,ve=Y.z):(Nt=0,oe=0,ve=0);const qe=Jt.convert(O.format),ae=Jt.convert(O.type);let Ot;O.isData3DTexture?(I.setTexture3D(O,0),Ot=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Ot=D.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Ot=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const Fn=D.getParameter(D.UNPACK_ROW_LENGTH),ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),pn=D.getParameter(D.UNPACK_SKIP_PIXELS),Gi=D.getParameter(D.UNPACK_SKIP_ROWS),$e=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Zt);const Is=P.isDataArrayTexture||P.isData3DTexture,ye=O.isDataArrayTexture||O.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const wn=Tt.get(P),Ds=Tt.get(O),on=Tt.get(wn.__renderTarget),Qn=Tt.get(Ds.__renderTarget);mt.bindFramebuffer(D.READ_FRAMEBUFFER,on.__webglFramebuffer),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Ut;ti++)Is&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(P).__webglTexture,B,Zt+ti),P.isDepthTexture?(ye&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(O).__webglTexture,B,ve+ti),D.blitFramebuffer(zt,qt,dt,Mt,Nt,oe,dt,Mt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ye?D.copyTexSubImage3D(Ot,B,Nt,oe,ve+ti,zt,qt,dt,Mt):D.copyTexSubImage2D(Ot,B,Nt,oe,ve+ti,zt,qt,dt,Mt);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ye?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(Ot,B,Nt,oe,ve,dt,Mt,Ut,qe,ae,xe.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ot,B,Nt,oe,ve,dt,Mt,Ut,qe,xe.data):D.texSubImage3D(Ot,B,Nt,oe,ve,dt,Mt,Ut,qe,ae,xe):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,B,Nt,oe,dt,Mt,qe,ae,xe.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,B,Nt,oe,xe.width,xe.height,qe,xe.data):D.texSubImage2D(D.TEXTURE_2D,B,Nt,oe,dt,Mt,qe,ae,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Fn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,pn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$e),B===0&&O.generateMipmaps&&D.generateMipmap(Ot),mt.unbindTexture()},this.copyTextureToTexture3D=function(P,O,q=null,Y=null,B=0){return P.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,P=arguments[2],O=arguments[3],B=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,O,q,Y,B)},this.initRenderTarget=function(P){Tt.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),mt.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,mt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class nl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=n}clone(){return new nl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class il extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ev{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new T;class Po{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Po(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $n extends Jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ns;const Os=new T,is=new T,ss=new T,rs=new Q,Bs=new Q,vd=new re,Gr=new T,ks=new T,Vr=new T,Th=new Q,ya=new Q,Eh=new Q;class Rn extends pe{constructor(t=new $n){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Vt;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ev(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new Po(n,3,0,!1)),ns.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new Q(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Hr(Gr.set(-.5,-.5,0),ss,o,is,i,r),Hr(ks.set(.5,-.5,0),ss,o,is,i,r),Hr(Vr.set(.5,.5,0),ss,o,is,i,r),Th.set(0,0),ya.set(1,0),Eh.set(1,1);let a=t.ray.intersectTriangle(Gr,ks,Vr,!1,Os);if(a===null&&(Hr(ks.set(-.5,.5,0),ss,o,is,i,r),ya.set(0,1),a=t.ray.intersectTriangle(Gr,Vr,ks,!1,Os),a===null))return;const c=t.ray.origin.distanceTo(Os);c<t.near||c>t.far||e.push({distance:c,point:Os.clone(),uv:nn.getInterpolation(Os,Gr,ks,Vr,Th,ya,Eh,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Hr(s,t,e,n,i,r){rs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Bs.x=r*rs.x-i*rs.y,Bs.y=i*rs.x+r*rs.y):Bs.copy(rs),s.copy(t),s.x+=Bs.x,s.y+=Bs.y,s.applyMatrix4(vd)}class nv extends Le{constructor(t=null,e=1,n=1,i,r,o,a,c,l=rn,h=rn,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ah extends Te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new re,Ch=new re,Wr=[],Rh=new Bi,iv=new re,Gs=new nt,Vs=new mi;class Ln extends nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ah(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,iv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Rh.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(Rh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Vs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,os),Ch.multiplyMatrices(n,os),Gs.matrixWorld=Ch,Gs.raycast(t,Wr);for(let o=0,a=Wr.length;o<a;o++){const c=Wr[o];c.instanceId=r,c.object=this,e.push(c)}Wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ah(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new nv(new Float32Array(i*this.count),i,this.count,Yc,Cn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Tc extends Jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lo=new T,Io=new T,Ph=new re,Hs=new Qc,Xr=new mi,_a=new T,Lh=new T;class sv extends pe{constructor(t=new Vt,e=new Tc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Lo.fromBufferAttribute(e,i-1),Io.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Lo.distanceTo(Io);t.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Ph.copy(i).invert(),Hs.copy(t.ray).applyMatrix4(Ph);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=h.getX(v),_=h.getX(v+1),x=qr(this,t,Hs,c,m,_);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=qr(this,t,Hs,c,v,g);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=qr(this,t,Hs,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=qr(this,t,Hs,c,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(Lo.fromBufferAttribute(o,i),Io.fromBufferAttribute(o,r),e.distanceSqToSegment(Lo,Io,_a,Lh)>n)return;_a.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(_a);if(!(c<t.near||c>t.far))return{distance:c,point:Lh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Ih=new T,Dh=new T;class Ma extends sv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ih.fromBufferAttribute(e,i),Dh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Dh);t.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rv extends Jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Uh=new re,Ec=new Qc,Yr=new mi,$r=new T;class zh extends pe{constructor(t=new Vt,e=new rv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;Uh.copy(i).invert(),Ec.copy(t.ray).applyMatrix4(Uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);$r.fromBufferAttribute(u,g),Nh($r,g,c,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)$r.fromBufferAttribute(u,p),Nh($r,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Nh(s,t,e,n,i,r,o){const a=Ec.distanceSqToPoint(s);if(a<e){const c=new T;Ec.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ie extends Le{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Q:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new T,i=[],r=[],o=[],a=new T,c=new re;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Re(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class sl extends zn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Q){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ov extends sl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function rl(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const jr=new T,wa=new rl,Sa=new rl,ba=new rl;class ol extends zn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new T){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(jr.subVectors(i[0],i[1]).add(i[0]),l=jr);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(jr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),wa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),Sa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),ba.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Sa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ba.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(wa.calc(c),Sa.calc(c),ba.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new T().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function av(s,t){const e=1-s;return e*e*t}function cv(s,t){return 2*(1-s)*s*t}function lv(s,t){return s*s*t}function rr(s,t,e,n){return av(s,t)+cv(s,e)+lv(s,n)}function hv(s,t){const e=1-s;return e*e*e*t}function uv(s,t){const e=1-s;return 3*e*e*s*t}function dv(s,t){return 3*(1-s)*s*s*t}function fv(s,t){return s*s*s*t}function or(s,t,e,n,i){return hv(s,t)+uv(s,e)+dv(s,n)+fv(s,i)}class xd extends zn{constructor(t=new Q,e=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Q){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,i.x,r.x,o.x,a.x),or(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pv extends zn{constructor(t=new T,e=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new T){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,i.x,r.x,o.x,a.x),or(t,i.y,r.y,o.y,a.y),or(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yd extends zn{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mv extends zn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _d extends zn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,i.x,r.x,o.x),rr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends zn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,i.x,r.x,o.x),rr(t,i.y,r.y,o.y),rr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wd extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Fh(a,c.x,l.x,h.x,u.x),Fh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Q().fromArray(i))}return this}}var Do=Object.freeze({__proto__:null,ArcCurve:ov,CatmullRomCurve3:ol,CubicBezierCurve:xd,CubicBezierCurve3:pv,EllipseCurve:sl,LineCurve:yd,LineCurve3:mv,QuadraticBezierCurve:_d,QuadraticBezierCurve3:Md,SplineCurve:wd});class gv extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Do[i.type]().fromJSON(i))}return this}}class Ac extends gv{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yd(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new _d(this.currentPoint.clone(),new Q(t,e),new Q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new xd(this.currentPoint.clone(),new Q(t,e),new Q(n,i),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new sl(t,e,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Go extends Vt{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Re(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new T,f=new Q,d=new T,p=new T,v=new T;let g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){const x=n+_*h*i,y=Math.sin(x),b=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),a.push(f.x,f.y);const E=c[3*S+0]*y,A=c[3*S+1],M=c[3*S+0]*b;l.push(E,A,M)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const y=x+_*t.length,b=y,S=y+t.length,E=y+t.length+1,A=y+1;r.push(b,S,A),r.push(E,A,S)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.points,t.segments,t.phiStart,t.phiLength)}}class al extends Go{constructor(t=1,e=1,n=4,i=8){const r=new Ac;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new al(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ts extends Vt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new T,h=new Q;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends Vt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function _(){const y=new T,b=new T;let S=0;const E=(e-t)/n;for(let A=0;A<=r;A++){const M=[],w=A/r,L=w*(e-t)+t;for(let U=0;U<=i;U++){const z=U/i,F=z*c+a,V=Math.sin(F),G=Math.cos(F);b.x=L*V,b.y=-w*n+g,b.z=L*G,u.push(b.x,b.y,b.z),y.set(V,E,G).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-w),M.push(p++)}v.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){const w=v[M][A],L=v[M+1][A],U=v[M+1][A+1],z=v[M][A+1];(t>0||M!==0)&&(h.push(w,L,z),S+=3),(e>0||M!==r-1)&&(h.push(L,U,z),S+=3)}l.addGroup(m,S,0),m+=S}function x(y){const b=p,S=new Q,E=new T;let A=0;const M=y===!0?t:e,w=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;const L=p;for(let U=0;U<=i;U++){const F=U/i*c+a,V=Math.cos(F),G=Math.sin(F);E.x=M*G,E.y=g*w,E.z=M*V,u.push(E.x,E.y,E.z),f.push(0,w,0),S.x=V*.5+.5,S.y=G*.5*w+.5,d.push(S.x,S.y),p++}for(let U=0;U<i;U++){const z=b+U,F=L+U;y===!0?h.push(F,F+1,z):h.push(F+1,F,z),A+=3}l.addGroup(m,A,y===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cl extends Vt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new T,y=new T,b=new T;for(let S=0;S<e.length;S+=3)d(e[S+0],x),d(e[S+1],y),d(e[S+2],b),c(x,y,b,_)}function c(_,x,y,b){const S=b+1,E=[];for(let A=0;A<=S;A++){E[A]=[];const M=_.clone().lerp(y,A/S),w=x.clone().lerp(y,A/S),L=S-A;for(let U=0;U<=L;U++)U===0&&A===S?E[A][U]=M:E[A][U]=M.clone().lerp(w,U/L)}for(let A=0;A<S;A++)for(let M=0;M<2*(S-A)-1;M++){const w=Math.floor(M/2);M%2===0?(f(E[A][w+1]),f(E[A+1][w]),f(E[A][w])):(f(E[A][w+1]),f(E[A+1][w+1]),f(E[A+1][w]))}}function l(_){const x=new T;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){const _=new T;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const y=g(_)/2/Math.PI+.5,b=m(_)/Math.PI+.5;o.push(y,1-b)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){const x=o[_+0],y=o[_+2],b=o[_+4],S=Math.max(x,y,b),E=Math.min(x,y,b);S>.9&&E<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function p(){const _=new T,x=new T,y=new T,b=new T,S=new Q,E=new Q,A=new Q;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),b.copy(_).add(x).add(y).divideScalar(3);const L=g(b);v(S,w+0,_,L),v(E,w+2,x,L),v(A,w+4,y,L)}}function v(_,x,y,b){b<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cl(t.vertices,t.indices,t.radius,t.details)}}const Zr=new T,Kr=new T,Ta=new T,Jr=new nn;class vv extends Vt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(gs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:v,b:g,c:m}=Jr;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Jr.getNormal(Ta),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){const x=(_+1)%3,y=u[_],b=u[x],S=Jr[h[_]],E=Jr[h[x]],A=`${y}_${b}`,M=`${b}_${y}`;M in f&&f[M]?(Ta.dot(f[M].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(E.x,E.y,E.z)),f[M]=null):A in f||(f[A]={index0:l[_],index1:l[x],normal:Ta.clone()})}}for(const p in f)if(f[p]){const{index0:v,index1:g}=f[p];Zr.fromBufferAttribute(a,v),Kr.fromBufferAttribute(a,g),d.push(Zr.x,Zr.y,Zr.z),d.push(Kr.x,Kr.y,Kr.z)}this.setAttribute("position",new rt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class gr extends Ac{constructor(t){super(t),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ac().fromJSON(i))}return this}}const xv={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Sd(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=Sv(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return dr(r,o,e,a,c,d,0),o}};function Sd(s,t,e,n,i){let r,o;if(i===Uv(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Oh(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Oh(r,s[r],s[r+1],o);return o&&Vo(o,o.next)&&(pr(o),o=o.next),o}function Oi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Vo(e,e.next)||Se(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Cv(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?_v(s,n,i,r):yv(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),pr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Mv(Oi(s),t,e),dr(s,t,e,n,i,r,2)):o===2&&wv(s,t,e,n,i,r):dr(Oi(s),t,e,n,i,r,1);break}}}function yv(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ds(i,a,r,c,o,l,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _v(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Se(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,m=Cc(d,p,t,e,n),_=Cc(v,g,t,e,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=m&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&ds(a,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&ds(a,h,c,u,l,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&ds(a,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&ds(a,h,c,u,l,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mv(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Vo(i,r)&&bd(i,n,n.next,r)&&fr(i,r)&&fr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),pr(n),pr(n.next),n=s=r),n=n.next}while(n!==s);return Oi(n)}function wv(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lv(o,a)){let c=Td(o,a);o=Oi(o,o.next),c=Oi(c,c.next),dr(o,t,e,n,i,r,0),dr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Sv(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Sd(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Pv(l));for(i.sort(bv),r=0;r<i.length;r++)e=Tv(i[r],e);return e}function bv(s,t){return s.x-t.x}function Tv(s,t){const e=Ev(s,t);if(!e)return t;const n=Td(e,s);return Oi(n,n.next),Oi(e,e.next)}function Ev(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&ds(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),fr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Av(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Av(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function Cv(s,t,e,n){let i=s;do i.z===0&&(i.z=Cc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Rv(i)}function Rv(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Cc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Pv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ds(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Lv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Iv(s,t)&&(fr(s,t)&&fr(t,s)&&Dv(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Vo(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vo(s,t){return s.x===t.x&&s.y===t.y}function bd(s,t,e,n){const i=to(Se(s,t,e)),r=to(Se(s,t,n)),o=to(Se(e,n,s)),a=to(Se(e,n,t));return!!(i!==r&&o!==a||i===0&&Qr(s,e,t)||r===0&&Qr(s,n,t)||o===0&&Qr(e,s,n)||a===0&&Qr(e,t,n))}function Qr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function to(s){return s>0?1:s<0?-1:0}function Iv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&bd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function fr(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function Dv(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Td(s,t){const e=new Rc(s.i,s.x,s.y),n=new Rc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Oh(s,t,e,n){const i=new Rc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Rc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Uv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ar{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ar.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Bh(t),kh(n,t);let o=t.length;e.forEach(Bh);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,kh(n,e[c]);const a=xv.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Bh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function kh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ps extends Vt{constructor(t=new gr([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new rt(i,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:zv;let x,y=!1,b,S,E,A;m&&(x=m.getSpacedPoints(h),y=!0,f=!1,b=m.computeFrenetFrames(h,!1),S=new T,E=new T,A=new T),f||(g=0,d=0,p=0,v=0);const M=a.extractPoints(l);let w=M.shape;const L=M.holes;if(!ar.isClockWise(w)){w=w.reverse();for(let tt=0,lt=L.length;tt<lt;tt++){const D=L[tt];ar.isClockWise(D)&&(L[tt]=D.reverse())}}const z=ar.triangulateShape(w,L),F=w;for(let tt=0,lt=L.length;tt<lt;tt++){const D=L[tt];w=w.concat(D)}function V(tt,lt,D){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(lt,D)}const G=w.length,j=z.length;function X(tt,lt,D){let Pt,at,At;const mt=tt.x-lt.x,kt=tt.y-lt.y,Tt=D.x-tt.x,I=D.y-tt.y,R=mt*mt+kt*kt,H=mt*I-kt*Tt;if(Math.abs(H)>Number.EPSILON){const K=Math.sqrt(R),st=Math.sqrt(Tt*Tt+I*I),J=lt.x-kt/K,It=lt.y+mt/K,xt=D.x-I/st,Et=D.y+Tt/st,ee=((xt-J)*I-(Et-It)*Tt)/(mt*I-kt*Tt);Pt=J+mt*ee-tt.x,at=It+kt*ee-tt.y;const ht=Pt*Pt+at*at;if(ht<=2)return new Q(Pt,at);At=Math.sqrt(ht/2)}else{let K=!1;mt>Number.EPSILON?Tt>Number.EPSILON&&(K=!0):mt<-Number.EPSILON?Tt<-Number.EPSILON&&(K=!0):Math.sign(kt)===Math.sign(I)&&(K=!0),K?(Pt=-kt,at=mt,At=Math.sqrt(R)):(Pt=mt,at=kt,At=Math.sqrt(R/2))}return new Q(Pt/At,at/At)}const ct=[];for(let tt=0,lt=F.length,D=lt-1,Pt=tt+1;tt<lt;tt++,D++,Pt++)D===lt&&(D=0),Pt===lt&&(Pt=0),ct[tt]=X(F[tt],F[D],F[Pt]);const ut=[];let gt,Dt=ct.concat();for(let tt=0,lt=L.length;tt<lt;tt++){const D=L[tt];gt=[];for(let Pt=0,at=D.length,At=at-1,mt=Pt+1;Pt<at;Pt++,At++,mt++)At===at&&(At=0),mt===at&&(mt=0),gt[Pt]=X(D[Pt],D[At],D[mt]);ut.push(gt),Dt=Dt.concat(gt)}for(let tt=0;tt<g;tt++){const lt=tt/g,D=d*Math.cos(lt*Math.PI/2),Pt=p*Math.sin(lt*Math.PI/2)+v;for(let at=0,At=F.length;at<At;at++){const mt=V(F[at],ct[at],Pt);W(mt.x,mt.y,-D)}for(let at=0,At=L.length;at<At;at++){const mt=L[at];gt=ut[at];for(let kt=0,Tt=mt.length;kt<Tt;kt++){const I=V(mt[kt],gt[kt],Pt);W(I.x,I.y,-D)}}}const Yt=p+v;for(let tt=0;tt<G;tt++){const lt=f?V(w[tt],Dt[tt],Yt):w[tt];y?(E.copy(b.normals[0]).multiplyScalar(lt.x),S.copy(b.binormals[0]).multiplyScalar(lt.y),A.copy(x[0]).add(E).add(S),W(A.x,A.y,A.z)):W(lt.x,lt.y,0)}for(let tt=1;tt<=h;tt++)for(let lt=0;lt<G;lt++){const D=f?V(w[lt],Dt[lt],Yt):w[lt];y?(E.copy(b.normals[tt]).multiplyScalar(D.x),S.copy(b.binormals[tt]).multiplyScalar(D.y),A.copy(x[tt]).add(E).add(S),W(A.x,A.y,A.z)):W(D.x,D.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){const lt=tt/g,D=d*Math.cos(lt*Math.PI/2),Pt=p*Math.sin(lt*Math.PI/2)+v;for(let at=0,At=F.length;at<At;at++){const mt=V(F[at],ct[at],Pt);W(mt.x,mt.y,u+D)}for(let at=0,At=L.length;at<At;at++){const mt=L[at];gt=ut[at];for(let kt=0,Tt=mt.length;kt<Tt;kt++){const I=V(mt[kt],gt[kt],Pt);y?W(I.x,I.y+x[h-1].y,x[h-1].x+D):W(I.x,I.y,u+D)}}}Z(),ot();function Z(){const tt=i.length/3;if(f){let lt=0,D=G*lt;for(let Pt=0;Pt<j;Pt++){const at=z[Pt];it(at[2]+D,at[1]+D,at[0]+D)}lt=h+g*2,D=G*lt;for(let Pt=0;Pt<j;Pt++){const at=z[Pt];it(at[0]+D,at[1]+D,at[2]+D)}}else{for(let lt=0;lt<j;lt++){const D=z[lt];it(D[2],D[1],D[0])}for(let lt=0;lt<j;lt++){const D=z[lt];it(D[0]+G*h,D[1]+G*h,D[2]+G*h)}}n.addGroup(tt,i.length/3-tt,0)}function ot(){const tt=i.length/3;let lt=0;k(F,lt),lt+=F.length;for(let D=0,Pt=L.length;D<Pt;D++){const at=L[D];k(at,lt),lt+=at.length}n.addGroup(tt,i.length/3-tt,1)}function k(tt,lt){let D=tt.length;for(;--D>=0;){const Pt=D;let at=D-1;at<0&&(at=tt.length-1);for(let At=0,mt=h+g*2;At<mt;At++){const kt=G*At,Tt=G*(At+1),I=lt+Pt+kt,R=lt+at+kt,H=lt+at+Tt,K=lt+Pt+Tt;pt(I,R,H,K)}}}function W(tt,lt,D){c.push(tt),c.push(lt),c.push(D)}function it(tt,lt,D){bt(tt),bt(lt),bt(D);const Pt=i.length/3,at=_.generateTopUV(n,i,Pt-3,Pt-2,Pt-1);$t(at[0]),$t(at[1]),$t(at[2])}function pt(tt,lt,D,Pt){bt(tt),bt(lt),bt(Pt),bt(lt),bt(D),bt(Pt);const at=i.length/3,At=_.generateSideWallUV(n,i,at-6,at-3,at-2,at-1);$t(At[0]),$t(At[1]),$t(At[3]),$t(At[1]),$t(At[2]),$t(At[3])}function bt(tt){i.push(c[tt*3+0]),i.push(c[tt*3+1]),i.push(c[tt*3+2])}function $t(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Nv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Do[i.type]().fromJSON(i)),new Ps(n,t.options)}}const zv={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Q(r,o),new Q(a,c),new Q(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Q(o,1-c),new Q(l,1-u),new Q(f,1-p),new Q(v,1-m)]:[new Q(a,1-c),new Q(h,1-u),new Q(d,1-p),new Q(g,1-m)]}};function Nv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ll extends cl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ll(t.radius,t.detail)}}class hl extends Vt{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/i,d=new T,p=new Q;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const _=m+g,x=_,y=_+n+1,b=_+n+2,S=_+1;a.push(x,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class tn extends Vt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new T,f=new T,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const _=[],x=m/n;let y=0;m===0&&o===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){const S=b/e;u.x=-t*Math.cos(i+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+S*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(S+y,1-x),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const x=h[m][_+1],y=h[m][_],b=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&d.push(x,y,S),(m!==n-1||c<Math.PI)&&d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mn extends Vt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new T,u=new T,f=new T;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,_=(i+1)*d+p;o.push(v,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ul extends Vt{constructor(t=new Md(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new T,c=new T,l=new Q;let h=new T;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),_(),m()}function g(x){h=t.getPointAt(x/e,h);const y=o.normals[x],b=o.binormals[x];for(let S=0;S<=i;S++){const E=S/i*Math.PI*2,A=Math.sin(E),M=-Math.cos(E);c.x=M*y.x+A*b.x,c.y=M*y.y+A*b.y,c.z=M*y.z+A*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){const b=(i+1)*(x-1)+(y-1),S=(i+1)*x+(y-1),E=(i+1)*x+y,A=(i+1)*(x-1)+y;p.push(b,S,A),p.push(S,E,A)}}function _(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)l.x=x/e,l.y=y/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ul(new Do[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Fv extends Ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class St extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wn extends St{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Pc extends Jn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vr extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ed extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ea=new re,Gh=new T,Vh=new T;class Ad{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hh=new re,Ws=new T,Aa=new T;class Ov extends Ad{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),Aa.copy(n.position),Aa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Aa),n.updateMatrixWorld(),i.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh)}}class Bv extends vr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ov}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kv extends Ad{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cd extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new kv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Rd extends vr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Gv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);const Pd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vv=new mr(-1,1,1,-1,0,1);class Hv extends Vt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}const Wv=new Hv;class dl{constructor(t){this._mesh=new nt(Wv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Vv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Xv extends Ls{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ur.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new dl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Xh extends Ls{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class qv extends Ls{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Yv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Q);this._width=n.width,this._height=n.height,e=new Ye(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xv(Pd),this.copyPass.material.blending=jn,this.clock=new Gv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xh!==void 0&&(o instanceof Xh?n=!0:o instanceof qv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $v extends Ls{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ft}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const jv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ui extends Ls{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Q(t.x,t.y):new Q(256,256),this.clearColor=new ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ye(r,o,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Ye(r,o,{type:un});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ye(r,o,{type:un});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=jv;this.highPassUniforms=ur.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Q(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Pd;this.copyUniforms=ur.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ge,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ft,this.oldClearAlpha=1,this.basic=new Ee,this.fsQuad=new dl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=ui.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ui.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ui.BlurDirectionX=new Q(1,0);ui.BlurDirectionY=new Q(0,1);const Zv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class qh extends Ls{constructor(){super();const t=Zv;this.uniforms=ur.clone(t.uniforms),this.material=new Fv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new dl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function gi(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Vt;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Yh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=Yh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Yh(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Te(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Kv(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let o=0;const a=Object.keys(s.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,x=a.length;_<x;_++){const y=a[_],b=s.attributes[y];c[y]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);const S=s.morphAttributes[y];S&&(l[y]||(l[y]=[]),S.forEach((E,A)=>{const M=new E.array.constructor(E.count*E.itemSize);l[y][A]=new E.constructor(M,E.itemSize,E.normalized)}))}const d=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),g=d*v;for(let _=0;_<r;_++){const x=n?n.getX(_):_;let y="";for(let b=0,S=a.length;b<S;b++){const E=a[b],A=s.getAttribute(E),M=A.itemSize;for(let w=0;w<M;w++)y+=`${~~(A[u[w]](x)*v+g)},`}if(y in e)h.push(e[y]);else{for(let b=0,S=a.length;b<S;b++){const E=a[b],A=s.getAttribute(E),M=s.morphAttributes[E],w=A.itemSize,L=c[E],U=l[E];for(let z=0;z<w;z++){const F=u[z],V=f[z];if(L[V](o,A[F](x)),M)for(let G=0,j=M.length;G<j;G++)U[G][V](o,M[G][F](x))}}e[y]=o,h.push(o),o++}}const m=s.clone();for(const _ in s.attributes){const x=c[_];if(m.setAttribute(_,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),_ in l)for(let y=0;y<l[_].length;y++){const b=l[_][y];m.morphAttributes[_][y]=new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return m.setIndex(h),m}const Lc=.9,Jv=new T(1.2,1,1.85),Ca=4;function Qv(s,t,e,n){let i=0,r=1;const o=["x","y","z"];for(const a of o){const c=s[a]-(a==="y"?e:0),l=t[a]-s[a],h=-n[a],u=n[a];if(Math.abs(l)<1e-9){if(c<h||c>u)return!1;continue}let f=(h-c)/l,d=(u-c)/l;if(f>d&&([f,d]=[d,f]),i=Math.max(i,f),r=Math.min(r,d),i>r)return!1}return!0}function $h(s,t,e,n){const i=n.getCollisionPosition(!0,new T),r=n.getCollisionPosition(!1,new T),o=n.getCollisionQuaternion(!0,new Ne),a=n.getCollisionQuaternion(!1,new Ne),c=Jv.clone().addScalar(e);for(let l=0;l<Ca;l+=1){const h=l/Ca,u=(l+1)/Ca,f=s.clone().lerp(t,h),d=s.clone().lerp(t,u),p=i.clone().lerp(r,h),v=i.clone().lerp(r,u),g=o.clone().slerp(a,h),m=o.clone().slerp(a,u),_=g.clone().slerp(m,.5).invert(),x=f.sub(p).applyQuaternion(_),y=d.sub(v).applyQuaternion(_);if(Qv(x,y,Lc,c))return!0}return!1}const eo=2.38/2,no=4.79/2,tx=1,jh=8;function Es(s,t){const e=s.getCollisionPosition(!0,new T).lerp(s.getCollisionPosition(!1,new T),t),n=s.getCollisionQuaternion(!0,new Ne).slerp(s.getCollisionQuaternion(!1,new Ne),t),i=new T(1,0,0).applyQuaternion(n),r=new T(0,0,1).applyQuaternion(n);return i.y=0,r.y=0,i.lengthSq()<1e-8&&i.set(1,0,0),r.lengthSq()<1e-8&&r.set(0,0,1),i.normalize(),r.normalize(),{position:e,quaternion:n,right:i,forward:r}}function fl(s,t,e){if(Math.abs(s.position.y-t.position.y)>=tx*2)return null;const n=t.position.clone().sub(s.position);if(n.y=0,e){const l=e.clone();if(l.y=0,l.lengthSq()<1e-8)return null;l.normalize();let h=Number.POSITIVE_INFINITY;const u=[l,s.right,s.forward,t.right,t.forward];for(const d of u){const p=d.clone().normalize(),v=eo*Math.abs(p.dot(s.right))+no*Math.abs(p.dot(s.forward)),g=eo*Math.abs(p.dot(t.right))+no*Math.abs(p.dot(t.forward)),m=v+g-Math.abs(n.dot(p));if(m<-.015)return null;d===l&&(h=m)}const f=s.position.clone().lerp(t.position,.5);return f.y=(s.position.y+t.position.y)*.5+Lc,{normal:l,depth:Math.max(0,h),point:f}}const i=[s.right,s.forward,t.right,t.forward];let r=Number.POSITIVE_INFINITY,o=null;for(const l of i){const h=l.clone().normalize(),u=eo*Math.abs(h.dot(s.right))+no*Math.abs(h.dot(s.forward)),f=eo*Math.abs(h.dot(t.right))+no*Math.abs(h.dot(t.forward)),d=n.dot(h),p=u+f-Math.abs(d);if(p<-.015)return null;p<r&&(r=p,o=h)}if(!o)return null;const a=o;n.dot(a)<0&&a.negate(),a.lengthSq()<1e-8&&a.set(1,0,0),a.y=0,a.normalize();const c=s.position.clone().lerp(t.position,.5);return c.y=(s.position.y+t.position.y)*.5+Lc,{normal:a,depth:Math.max(0,r),point:c}}function ex(s,t){return fl(Es(s,1),Es(t,1))}function nx(s,t){let e=null;for(let n=0;n<=jh;n+=1){const i=n/jh,r=fl(Es(s,i),Es(t,i));r&&(!e||r.depth>e.depth)&&(e=r)}return e}function ix(s,t,e){return fl(Es(s,1),Es(t,1),e)}function Ld(s){const t=new Ae({side:Xe,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{sunDirection:{value:s.clone().normalize()},zenithColor:{value:new ft(3111093)},horizonColor:{value:new ft(11127263)}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vDirection = worldPosition.xyz - cameraPosition;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position.z = gl_Position.w;
      }
    `,fragmentShader:`
      uniform vec3 sunDirection;
      uniform vec3 zenithColor;
      uniform vec3 horizonColor;
      varying vec3 vDirection;
      float hash21(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise21(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                   mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm21(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        for (int octave = 0; octave < 4; octave += 1) {
          value += amplitude * noise21(p);
          p = p * 2.03 + vec2(17.1, 9.2);
          amplitude *= 0.5;
        }
        return value;
      }
      void main() {
        vec3 direction = normalize(vDirection);
        float height = clamp(direction.y, 0.0, 1.0);
        vec3 color = mix(horizonColor, zenithColor, pow(height, 0.42));
        vec2 cloudPlane = direction.xz / max(direction.y + 0.22, 0.08);
        float cloudNoise = fbm21(cloudPlane * 1.4 + vec2(3.7, 8.2));
        float clouds = smoothstep(0.48, 0.72, cloudNoise);
        float cloudMask = smoothstep(0.015, 0.12, direction.y) * (1.0 - smoothstep(0.55, 0.9, direction.y));
        color = mix(color, vec3(0.92, 0.95, 0.97), clouds * cloudMask * 0.10);
        float sun = pow(max(dot(direction, normalize(sunDirection)), 0.0), 850.0);
        color += vec3(1.0, 0.72, 0.34) * sun * 1.4;
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),e=new nt(new tn(1,48,24),t);return e.scale.setScalar(4e3),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.isSky=!0,e}function Id(s,t=new T(-90,52,38)){const e=new il,n=Ld(t);e.add(n);const i=new Ro(s),r=i.fromScene(e,0,.1,5e3);return n.geometry.dispose(),n.material.dispose(),i.dispose(),r.texture}function sx(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć chmur");t.clearRect(0,0,256,128);const e=[[52,76,42,25],[91,57,48,34],[137,69,55,30],[181,78,43,22],[116,88,70,20]];for(const[i,r,o,a]of e){const c=t.createRadialGradient(i,r,2,i,r,o);c.addColorStop(0,"rgba(255,255,252,0.72)"),c.addColorStop(.55,"rgba(244,247,245,0.38)"),c.addColorStop(1,"rgba(235,241,241,0)"),t.fillStyle=c,t.save(),t.translate(i,r),t.scale(1,a/o),t.translate(-i,-r),t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill(),t.restore()}const n=new ie(s);return n.colorSpace=Xt,n}function ki(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function cr(s){const t=new T(s()*2-1,s()*2-1,s()*2-1);return t.lengthSq()<1e-4&&t.set(0,1,0),t.normalize()}function Zh(s,t=0,e=new T(1,1,1)){const n=new pe;return n.position.copy(s),n.rotation.y=t,n.scale.copy(e),n.updateMatrix(),n.matrix.clone()}function Kh(s,t,e){const n=t.clone().sub(s),i=n.length(),r=new pe;return r.position.copy(s).add(t).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new T(0,1,0),n.normalize()),r.scale.set(e,i,e),r.updateMatrix(),r.matrix.clone()}function Dd(s){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury liści");e.clearRect(0,0,512,512);const n=ki(7100+s*97),i=[["#355f32","#477239","#5b8542","#739b4e","#8eaa5c"],["#3c6235","#4e7a3d","#638e47","#7da253","#99b66a"],["#456b35","#5b8240","#729b49","#8cab55","#a8bd6b"]],r=i[s%i.length];e.lineCap="round";for(let a=0;a<6;a+=1){const c=-Math.PI*.88+a*(Math.PI*1.76/5)+(n()-.5)*.22,l=256+(n()-.5)*34,h=430+(n()-.5)*24,u=245+n()*90,f=l+Math.cos(c)*u,d=h+Math.sin(c)*u;e.strokeStyle="rgba(70, 82, 42, 0.72)",e.lineWidth=2,e.beginPath(),e.moveTo(l,h),e.quadraticCurveTo((l+f)*.5+8,(h+d)*.5,f,d),e.stroke();const p=Math.atan2(d-h,f-l);for(let v=0;v<13;v+=1){const g=.1+v*.068+n()*.018,m=l+(f-l)*g,_=h+(d-h)*g,x=v%2===0?-1:1,y=p+x*(.62+n()*.48),b=25+n()*27,S=11+n()*10;e.save(),e.translate(m,_),e.rotate(y),e.fillStyle=r[Math.floor(n()*r.length)],e.beginPath(),e.moveTo(0,0);for(let E=1;E<=7;E+=1){const A=b*E/7,M=Math.sin(E/7*Math.PI)*S*.52*(E%2===0?.82:1);e.lineTo(A,-M)}for(let E=6;E>=0;E-=1){const A=b*E/7,M=Math.sin(E/7*Math.PI)*S*.52*(E%2===0?.82:1);e.lineTo(A,M)}e.closePath(),e.fill(),e.strokeStyle="rgba(210, 222, 151, 0.30)",e.lineWidth=.65,e.beginPath(),e.moveTo(1,0),e.lineTo(b*.9,0),e.stroke(),e.strokeStyle="rgba(215, 225, 165, 0.16)",e.lineWidth=.45;for(let E=1;E<5;E+=1){const A=b*E/5,M=Math.sin(E/5*Math.PI)*S*.38;e.beginPath(),e.moveTo(A,0),e.lineTo(A+b*.1,-M),e.moveTo(A,0),e.lineTo(A+b*.1,M),e.stroke()}e.restore()}}const o=new ie(t);return o.colorSpace=Xt,o.anisotropy=8,o}function rx(s){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury igieł");e.clearRect(0,0,512,512);const n=ki(8100+s*113),i=[["#3b6542","#4f7d49","#668f53","#7fa363","#96b174"],["#416b43","#58834c","#709653","#8cab63","#a4bb76"]],r=i[s%i.length];e.lineCap="round";const o=[{startX:28,startY:256,endX:484,endY:250,bend:-7},{startX:66,startY:256,endX:408,endY:142,bend:-18},{startX:66,startY:256,endX:408,endY:370,bend:18},{startX:116,startY:256,endX:350,endY:198,bend:-10},{startX:116,startY:256,endX:350,endY:314,bend:10}];for(const c of o){const l=(c.startX+c.endX)*.5,h=(c.startY+c.endY)*.5+c.bend;e.strokeStyle="rgba(74, 60, 40, 0.72)",e.lineWidth=1,e.beginPath(),e.moveTo(c.startX,c.startY),e.quadraticCurveTo(l,h,c.endX,c.endY),e.stroke();for(let u=0;u<72;u+=1){const f=.045+u/72*.93+n()*.008,d=1-f,p=d*d*c.startX+2*d*f*l+f*f*c.endX,v=d*d*c.startY+2*d*f*h+f*f*c.endY,g=Math.atan2(c.endY-c.startY,c.endX-c.startX),m=n()<.5?-1:1,_=g+m*(.4+n()*.72),x=1-f*.42,y=(18+n()*34)*x;e.strokeStyle=r[Math.floor(n()*r.length)],e.lineWidth=.8+n()*1.5,e.beginPath(),e.moveTo(p,v),e.lineTo(p+Math.cos(_)*y,v+Math.sin(_)*y),e.stroke()}}const a=new ie(t);return a.colorSpace=Xt,a.anisotropy=8,a}function ox(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kory");t.fillStyle="#9a7956",t.fillRect(0,0,256,256);const e=ki(991);for(let i=0;i<9e3;i+=1){const r=Math.floor(60+e()*75);t.fillStyle=`rgba(${r+18}, ${r}, ${Math.max(25,r-22)}, ${.12+e()*.25})`,t.fillRect(e()*256,e()*256,1+e()*3,2+e()*9)}t.strokeStyle="rgba(40, 31, 22, 0.35)";for(let i=0;i<55;i+=1){const r=e()*256;t.lineWidth=1+e()*2,t.beginPath(),t.moveTo(r,0),t.bezierCurveTo(r+8,70,r-9,160,r+4,256),t.stroke()}const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.colorSpace=Xt,n.anisotropy=8,n}function pl(s,t=!1){const e=[],n=[],i=[],r=[],o=[],a=[];for(const l of s)if(a.push(l),t&&l.axisA&&l.axisB){const h=l.axisA.clone().normalize(),u=l.axisB.clone().normalize(),f=h.clone().applyAxisAngle(u,Math.PI/2).normalize();a.push({...l,axisA:f,axisB:u.clone()})}else if(t){const h=l.normal.clone().normalize(),u=Math.abs(h.y)>.92?new T(1,0,0):new T(0,1,0),f=new T().crossVectors(u,h).normalize(),d=new T().crossVectors(h,f).normalize(),p=f.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(d,Math.sin(l.rotation)),v=h.clone().applyAxisAngle(p,Math.PI/2).normalize();a.push({...l,normal:v,rotation:l.rotation+Math.PI/2})}for(const l of a){let h,u,f;if(l.axisA&&l.axisB)u=l.axisA.clone().normalize(),f=l.axisB.clone(),f.addScaledVector(u,-f.dot(u)),f.lengthSq()<1e-4&&f.set(0,1,0).addScaledVector(u,-u.y),f.normalize(),h=new T().crossVectors(u,f).normalize();else{h=l.normal.clone().normalize();const m=Math.abs(h.y)>.92?new T(1,0,0):new T(0,1,0),_=new T().crossVectors(m,h).normalize(),x=new T().crossVectors(h,_).normalize();u=_.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(x,Math.sin(l.rotation)),f=x.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(_,-Math.sin(l.rotation))}const d=h.clone();d.y=Math.abs(d.y)*.72+.62,d.normalize();const p=l.size*.5,v=[l.center.clone().addScaledVector(u,-p).addScaledVector(f,-p),l.center.clone().addScaledVector(u,p).addScaledVector(f,-p),l.center.clone().addScaledVector(u,p).addScaledVector(f,p),l.center.clone().addScaledVector(u,-p).addScaledVector(f,p)],g=e.length/3;v.forEach((m,_)=>{e.push(m.x,m.y,m.z),n.push(d.x,d.y,d.z),i.push(_===0||_===3?0:1,_<2?0:1);const x=Math.sqrt(l.center.x*l.center.x+l.center.z*l.center.z),y=Math.max(0,l.center.y-3),b=Math.min(1.08,.76+Math.min(1,x/3)*.22+Math.min(1,y/4)*.1),S=Math.sin(l.center.x*12.7+l.center.y*8.3+l.center.z*10.1)*.5+.5;r.push(l.tint*b*(.9+S*.16),l.tint*b,l.tint*b*(.82+(1-S)*.18))}),o.push(g,g+1,g+2,g,g+2,g+3)}const c=new Vt;return c.setAttribute("position",new rt(e,3)),c.setAttribute("normal",new rt(n,3)),c.setAttribute("uv",new rt(i,2)),c.setAttribute("color",new rt(r,3)),c.setIndex(o),c}function ml(s,t,e,n=!0){const i=[],r=[new T(0,0,0),new T(.035,t*.36,-.025),new T(-.025,t*.72,.025),new T(.02,t,0)];for(let a=0;a<3;a+=1){const c=e*(1-a*.18),l=e*(1-(a+1)*.18),h=new we(l/c,1,1,7,1,!1);h.applyMatrix4(Kh(r[a],r[a+1],c)),i.push(h)}for(const a of n?s:[]){const c=new we(.28,1,1,5,1,!0);c.applyMatrix4(Kh(a.from,a.to,a.radius)),i.push(c)}const o=gi(i,!1);if(i.forEach(a=>a.dispose()),!o)throw new Error("Nie udało się scalić gałęzi");return o}function ax(s,t){const e=ki(12e3+s*177),n=[],i=[],r=3.1+s*.22,o=new T(0,1,0),a=(d,p,v,g,m)=>{const _=p.clone().sub(d).normalize(),x=new T().crossVectors(o,_);x.lengthSq()<.001&&x.set(1,0,0).cross(_),x.normalize();for(let y=0;y<v;y+=1){const b=.18+e()*.82,S=d.clone().lerp(p,b),E=x.clone().applyAxisAngle(_,e()*Math.PI*2);S.addScaledVector(E,(e()-.5)*m),S.y+=(e()-.5)*m*.45;const A=g+e()*.3,M=.78+e()*.34;if(e()<.38){const w=_.clone().addScaledVector(E,(e()-.5)*.65).normalize(),L=new T().crossVectors(w,E).normalize();n.push({center:S,normal:new T().crossVectors(w,L).normalize(),size:A,rotation:0,tint:M,axisA:w,axisB:L})}else{const w=cr(e).multiplyScalar(.82).addScaledVector(o,.42).normalize();n.push({center:S,normal:w,size:A,rotation:e()*Math.PI*2,tint:M})}}},c=(d,p,v,g)=>{const m=p.clone().sub(d).normalize(),_=v===3?.034:v===2?.02:v===1?.011:.006;if(i.push({from:d,to:p,radius:_+e()*.004}),(v<=1||e()<.3)&&a(d,p,v===0?34:v===1?15:7,v===0?.52:.48,v===0?.34:.24),v===0){a(p,p.clone().addScaledVector(m,.2+e()*.2),12,.46,.26);return}const x=v===3?2:e()<.22?3:2;for(let y=0;y<x;y+=1){const b=d.clone().lerp(p,.28+e()*.48),S=cr(e);S.y*=.35,S.normalize();const E=m.clone().applyAxisAngle(S,(y%2===0?-1:1)*(.28+e()*.48));E.y=Math.max(.08,E.y+.08);const A=new T(p.x,0,p.z);A.lengthSq()<.001&&A.set(1,0,0),E.addScaledVector(A.normalize(),.1).normalize();const M=g*(.5+e()*.2),w=b.clone().addScaledVector(E,M);w.y=Math.max(r*.62,w.y),c(b,w,v-1,M)}},l=6+s%2;for(let d=0;d<l;d+=1){const p=d/l*Math.PI*2+(e()-.5)*.55,v=new T(Math.cos(p),0,Math.sin(p)),g=new T((e()-.5)*.12,r*(.7+e()*.27),(e()-.5)*.12),m=v.clone().multiplyScalar(.78).addScaledVector(o,.46+e()*.34).normalize(),_=1.45+e()*.85,x=g.clone().addScaledVector(m,_);c(g,x,3,_)}for(let d=0;d<2;d+=1){const p=new T(0,r*.82,0),v=new T((e()-.5)*.45,1,(e()-.5)*.45).normalize(),g=1.35+e()*.55;c(p,p.clone().addScaledVector(v,g),2,g)}const h=Dd(s),u=new St({color:16777215,map:h,alphaTest:.14,side:Bt,roughness:.94,metalness:0,vertexColors:!0,envMapIntensity:.7,emissive:2176282,emissiveIntensity:.3});u.shadowSide=Bt;const f=new St({color:16777215,map:t,roughness:1});return{kind:"broadleaf",leafGeometry:pl(n),branchGeometry:ml(i,r,.14+s*.01),leafMaterial:u,branchMaterial:f,lodTexture:null,lodTarget:null,width:5.8+s*.35,height:r+3.65+s*.2}}function cx(s,t){const e=ki(15e3+s*191),n=[],i=[],r=6.4+s*.6,o=s===0?15:12,a=s===0?.94:1.12,c=new T(0,1,0),l=(d,p,v,g,m)=>{const _=p.clone().normalize();let x=new T().crossVectors(_,v);x.lengthSq()<1e-4&&(x=new T().crossVectors(_,c)),x.lengthSq()<1e-4&&x.set(1,0,0),x.normalize();const y=new T().crossVectors(_,x).normalize();n.push({center:d,normal:y,size:g,rotation:0,tint:m,axisA:_,axisB:x})};for(let d=0;d<o;d+=1){const p=d/(o-1),v=.85+p*(r-1.05),g=2.15*a*Math.pow(1-p,.82)*(.68+e()*.52)+.04,m=7+(d%3===0?1:0);for(let _=0;_<m;_+=1){if(e()<.11)continue;const x=_/m*Math.PI*2+d*.37+(e()-.5)*.52,y=v+(e()-.5)*.3,b=new T(0,y,0),S=new T(Math.cos(x)*g,Math.max(.48,y-.18-e()*.38-g*.055),Math.sin(x)*g),E=b.clone().lerp(S,.55);E.y+=.07,i.push({from:b,to:E,radius:.012}),i.push({from:E,to:S,radius:.006});const A=S.clone().sub(b).normalize();let M=new T().crossVectors(c,A);M.lengthSq()<.001&&(M=new T(1,0,0).cross(A)),M.normalize();for(let w=0;w<28;w+=1){const L=.08+w%5*.18+e()*.07,U=b.clone().lerp(S,L),z=w%5*(Math.PI*2/5)+e()*.48,F=M.clone().applyAxisAngle(A,z);U.addScaledVector(F,(e()-.5)*.22),U.y+=(e()-.5)*.12,U.y=Math.max(.42,U.y);const V=A.clone().addScaledVector(F,(e()-.5)*.28).normalize();l(U,V,F,.54+e()*.38,.82+e()*.26)}for(let w=0;w<8;w+=1){const L=S.clone().add(new T((e()-.5)*.22,(e()-.5)*.16,(e()-.5)*.22)),U=M.clone().applyAxisAngle(A,e()*Math.PI*2);l(L,A,U,.4+e()*.26,.8+e()*.25)}if(e()<.72){const w=b.clone().lerp(S,.42+e()*.28),L=A.clone().applyAxisAngle(M,(e()-.5)*1.1).addScaledVector(c,.1).normalize(),U=w.clone().addScaledVector(L,.35+e()*.52);i.push({from:w,to:U,radius:.005});for(let z=0;z<10;z+=1){const F=w.clone().lerp(U,.12+e()*.88),V=M.clone().applyAxisAngle(L,e()*Math.PI*2);l(F,L,V,.38+e()*.24,.82+e()*.22)}}}}for(let d=0;d<240;d+=1){const p=e(),v=e()*Math.PI*2,g=new T(Math.cos(v),0,Math.sin(v)),m=.05+(1-p)*.42,_=new T(g.x*m,.7+p*(r-.75),g.z*m),x=g.clone().addScaledVector(c,.12+e()*.38).normalize();l(_,x,g,.24+(1-p)*.42+e()*.12,.84+e()*.22)}for(let d=0;d<100;d+=1){const p=e(),v=e()*Math.PI*2,g=new T(Math.cos(v),0,Math.sin(v)),m=.025+(1-p)*.28,_=new T(g.x*m,r-.85+p*.85,g.z*m),x=g.clone().addScaledVector(c,.38).normalize();l(_,x,g,.16+(1-p)*.24+e()*.08,.86+e()*.18)}const h=rx(s),u=new St({color:16777215,map:h,alphaTest:.09,side:Bt,roughness:.96,metalness:0,vertexColors:!0,envMapIntensity:.75,emissive:2176282,emissiveIntensity:.34});u.shadowSide=Bt;const f=new St({color:16777215,map:t,roughness:1});return{kind:"conifer",leafGeometry:pl(n),branchGeometry:ml(i,r-.35,.1+s*.008),leafMaterial:u,branchMaterial:f,lodTexture:null,lodTarget:null,width:4.8+s*.35,height:r+.2}}function lx(s,t){const e=ki(18e3+s*211),n=[],i=[],r=9+s*2;for(let c=0;c<r;c+=1){const l=c/r*Math.PI*2+e()*.4,h=.45+e()*.55,u=new T(0,.06,0),f=new T(Math.cos(l)*h,.45+e()*.55,Math.sin(l)*h);i.push({from:u,to:f,radius:.008});for(let d=0;d<45;d+=1){const p=u.clone().lerp(f,.25+e()*.75);p.add(new T((e()-.5)*.34,(e()-.5)*.26,(e()-.5)*.34)),p.y=Math.max(.2,p.y);const v=p.clone().sub(new T(0,.6,0));v.lengthSq()<.01&&v.set(0,1,0);const g=cr(e).multiplyScalar(.85).add(v.normalize().multiplyScalar(.2)).normalize();n.push({center:p,normal:g,size:.32+e()*.24,rotation:e()*Math.PI*2,tint:.84+e()*.26})}}for(let c=0;c<160;c+=1){const l=cr(e),h=Math.cbrt(e()),u=new T(l.x*.78*h,.66+l.y*.5*h,l.z*.78*h);u.y=Math.max(.2,u.y);const f=cr(e).multiplyScalar(.85).add(l.clone().multiplyScalar(.2)).normalize();n.push({center:u,normal:f,size:.3+e()*.24,rotation:e()*Math.PI*2,tint:.84+e()*.26})}const o=Dd(s+1),a=new St({color:16777215,map:o,alphaTest:.18,side:Bt,roughness:.9,metalness:0,vertexColors:!0,envMapIntensity:.3,emissive:1319695,emissiveIntensity:.28});return a.shadowSide=Bt,{kind:"shrub",leafGeometry:pl(n),branchGeometry:ml(i,.25,.025),leafMaterial:a,branchMaterial:new St({color:16777215,map:t,roughness:1}),lodTexture:null,lodTarget:null,width:2+s*.25,height:1.45+s*.15}}function hx(s,t,e){const n=new Ye(256,256,{format:hn,type:Un,minFilter:sn,magFilter:sn,generateMipmaps:!1,depthBuffer:!0}),i=new il;i.environment=e,i.environmentIntensity=.62,i.add(new Ed(12900584,4937272,.62));const r=new Cd(16766886,2.7);r.position.set(-65,220,45),i.add(r),i.add(r.target),i.add(new Rd(16777215,.05));const o=new nt(t.leafGeometry,t.leafMaterial),a=new nt(t.branchGeometry,t.branchMaterial);o.frustumCulled=!1,a.frustumCulled=!1,i.add(o,a);const c=t.height*.62,l=t.width*.66,h=new mr(-l,l,c,-c,.1,100);h.position.set(t.width*1.5,t.height*.82,t.width*2.1),h.lookAt(0,t.height*.46,0);const u=s.getRenderTarget(),f=s.getClearColor(new ft),d=s.getClearAlpha(),p=s.shadowMap.enabled;s.shadowMap.enabled=!1,s.setClearColor(0,0),s.setRenderTarget(n),s.render(i,h),s.setRenderTarget(u),s.setClearColor(f,d),s.shadowMap.enabled=p,t.lodTarget=n,t.lodTexture=n.texture}function ux(){const s=[];for(const e of[0,Math.PI/2]){const n=new Me(1,1);n.translate(0,.5,0),n.applyMatrix4(new re().makeRotationY(e)),s.push(n)}const t=gi(s,!1);if(s.forEach(e=>e.dispose()),!t)throw new Error("Nie udało się utworzyć billboardów");return t}function dx(s){const t=ox(),e=[],n=[];for(let r=0;r<3;r+=1)e.push(ax(r,t));for(let r=0;r<2;r+=1)e.push(cx(r,t));for(let r=0;r<2;r+=1)n.push(lx(r,t));const i=Id(s);return[...e,...n].forEach(r=>hx(s,r,i)),{trees:e,shrubs:n}}class fx{constructor(t,e,n){C(this,"group",new Pe);C(this,"variants",[]);C(this,"shrubVariants",[]);C(this,"placements",[]);C(this,"shrubPlacements",[]);C(this,"meshSets",[]);C(this,"shrubMeshSets",[]);C(this,"crossedPlanes",ux());C(this,"lastCamera",new T(Number.POSITIVE_INFINITY,0,0));C(this,"lastElapsed",Number.NEGATIVE_INFINITY);C(this,"built",!1);this.renderer=t,this.track=e,this.isExcluded=n}get treeCount(){return this.placements.length}get shrubCount(){return this.shrubPlacements.length}buildTreesAndShrubs(){if(this.built)return;this.built=!0;const t=dx(this.renderer);this.variants.push(...t.trees),this.shrubVariants.push(...t.shrubs),this.createPlacements(),this.createMeshSets(),this.group.name="procedural-vegetation",this.update(new T(0,0,0),0,!0)}createPlacements(){const t=ki(42042),e=[];for(let i=0;i<36;i+=1)if(i<22){const r=t(),o=this.track.curve.getPointAt(r),a=this.track.tangentAt(r),c=new T(-a.z,0,a.x).normalize(),l=t()<.5?-1:1,h=30+t()*88;e.push({x:o.x+c.x*l*h,z:o.z+c.z*l*h,spread:11+t()*24})}else{const r=t()*Math.PI*2,o=150+t()*570;e.push({x:Math.cos(r)*o,z:Math.sin(r)*o,spread:16+t()*30})}let n=0;for(;this.placements.length<2400&&n<5e4;){n+=1;let i=0,r=0;if(this.placements.length<1700){const h=e[Math.floor(t()*e.length)];i=h.x+(t()+t()+t()-1.5)*h.spread*1.5,r=h.z+(t()+t()+t()-1.5)*h.spread*1.5}else{const h=t()*Math.PI*2,u=130+t()*610;i=Math.cos(h)*u,r=Math.sin(h)*u}if(this.track.distanceToTrack(i,r)<16||this.isExcluded(i,r))continue;const o=this.track.groundHeightAt(i,r),a=.72+t()*.82,c=t()*Math.PI*2,l=t()<.43?3+Math.floor(t()*2):Math.floor(t()*3);this.placements.push(this.makePlacement(i,r,o,a,c,l,this.variants[l]))}for(n=0;this.shrubPlacements.length<650&&n<18e3;){n+=1;let i=0,r=0;if(t()<.62){const h=t(),u=this.track.curve.getPointAt(h),f=this.track.tangentAt(h),d=new T(-f.z,0,f.x).normalize(),p=t()<.5?-1:1,v=13+t()*65;i=u.x+d.x*p*v+(t()-.5)*8,r=u.z+d.z*p*v+(t()-.5)*8}else{const h=t()*Math.PI*2,u=80+t()*650;i=Math.cos(h)*u,r=Math.sin(h)*u}if(this.track.distanceToTrack(i,r)<13||this.isExcluded(i,r))continue;const o=this.track.groundHeightAt(i,r),a=.55+t()*.85,c=t()*Math.PI*2,l=Math.floor(t()*this.shrubVariants.length);this.shrubPlacements.push(this.makePlacement(i,r,o,a,c,l,this.shrubVariants[l]))}}makePlacement(t,e,n,i,r,o,a){const c=new T(t,n,e);return{x:t,z:e,ground:n,scale:i,rotation:r,variant:o,nearMatrix:Zh(c,r,new T(i,i,i)),farMatrix:Zh(c,r,new T(a.width*i,a.height*i,a.width*i))}}createMeshSets(){const t=Math.max(1,this.placements.length),e=Math.max(1,this.shrubPlacements.length);for(const n of this.variants)this.meshSets.push(this.createMeshSet(n,t));for(const n of this.shrubVariants)this.shrubMeshSets.push(this.createMeshSet(n,e))}createMeshSet(t,e){const n=new Ln(t.leafGeometry,t.leafMaterial,e),i=new Ln(t.branchGeometry,t.branchMaterial,e),r=new Ee({map:t.lodTexture,alphaTest:.22,transparent:!1,depthWrite:!0,side:Bt,fog:!0}),o=new Ln(this.crossedPlanes,r,e);for(const a of[n,i,o])a.count=0,a.frustumCulled=!1,a.instanceMatrix.setUsage(ci),this.group.add(a);return n.castShadow=!0,n.receiveShadow=!1,i.castShadow=!0,i.receiveShadow=!0,o.castShadow=!1,o.receiveShadow=!1,{nearLeaves:n,nearBranches:i,far:o}}update(t,e,n=!1){this.built&&(!n&&this.lastCamera.distanceToSquared(t)<16&&e-this.lastElapsed<.25||(this.updateSet(this.placements,this.variants,this.meshSets,t,90),this.updateSet(this.shrubPlacements,this.shrubVariants,this.shrubMeshSets,t,58),this.lastCamera.copy(t),this.lastElapsed=e))}updateSet(t,e,n,i,r){const o=e.map(()=>[]),a=e.map(()=>[]),c=r*r;for(const l of t){const h=l.x-i.x,u=l.z-i.z;h*h+u*u<c?o[l.variant].push(l.nearMatrix):a[l.variant].push(l.farMatrix)}n.forEach((l,h)=>{this.writeInstances(l.nearLeaves,o[h]),this.writeInstances(l.nearBranches,o[h]),this.writeInstances(l.far,a[h])})}writeInstances(t,e){t.count=e.length,e.forEach((n,i)=>t.setMatrixAt(i,n)),t.instanceMatrix.needsUpdate=!0}}function gl(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function px(s,t,e){const n=new pe;return n.position.copy(s),n.rotation.y=t,n.scale.copy(e),n.updateMatrix(),n.matrix.clone()}function mx(){const s=document.createElement("canvas");s.width=64,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury pojedynczego źdźbła");const e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"#aebc96"),e.addColorStop(.42,"#e2e8cd"),e.addColorStop(.58,"#e2e8cd"),e.addColorStop(1,"#aebc96"),t.fillStyle=e,t.fillRect(0,0,64,256);const n=gl(7721);for(let r=0;r<90;r+=1){const o=n()*64;t.strokeStyle=n()<.5?"rgba(70,88,48,0.10)":"rgba(245,248,218,0.12)",t.lineWidth=.35+n()*.55,t.beginPath(),t.moveTo(o,0),t.lineTo(o+(n()-.5)*2,256),t.stroke()}t.strokeStyle="rgba(70, 88, 48, 0.28)",t.lineWidth=1.2,t.beginPath(),t.moveTo(32,256),t.lineTo(32,0),t.stroke();const i=new ie(s);return i.colorSpace=Xt,i.anisotropy=8,i}function Ra(s,t,e){const n=gl(e),i=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[],f=[],d=[],p=[],v=[],g=new ft(3233578),m=new ft(10863722),_=new ft(9072709),x=new ft(2044441),y=new ft;for(let S=0;S<s;S+=1){const E=n()*Math.PI*2,A=Math.sqrt(n())*.24,M=Math.cos(E)*A,w=Math.sin(E)*A,L=n()*Math.PI*2;let z=n()<.025?.32+n()*.18:.07+Math.pow(n(),1.35)*.25,F=.002+n()*.004;n()<.1&&(F*=1.25);let V=.05+n()*.16,G=.08+n()*.25;S%4===0&&(z=.025+n()*.055,F=.003+n()*.005,V=.025+n()*.07,G=.05+n()*.18);const X=n()<.08,ct=.78+n()*.3,ut=n(),gt=n()*2-1,Dt=(n()-.5)*2.2,Yt=(n()-.5)*.12,Z=i.length/3;for(let ot=0;ot<=t;ot+=1){const k=ot/t;y.copy(g).lerp(m,ut*.45+k*.48),y.lerp(x,(1-k)*.2),X&&y.lerp(_,.42*k),y.multiplyScalar(ct);for(const W of[-1,0,1])i.push(W*.5,k,0),r.push(0,1,0),c.push(M,-.035,w),l.push(Math.cos(L)*V,-z*G,Math.sin(L)*V),h.push(z),u.push(F),f.push(gt),d.push(Dt),p.push(Yt),o.push(y.r,y.g,y.b),a.push(W<0?0:W>0?1:.5,k)}for(let ot=0;ot<t;ot+=1){const k=Z+ot*3,W=k+3;v.push(k,k+1,W+1,k,W+1,W),v.push(k+1,k+2,W+2,k+1,W+2,W+1)}}const b=new Vt;return b.setAttribute("position",new rt(i,3)),b.setAttribute("normal",new rt(r,3)),b.setAttribute("aGrassColor",new rt(o,3)),b.setAttribute("uv",new rt(a,2)),b.setAttribute("aRoot",new rt(c,3)),b.setAttribute("aLean",new rt(l,3)),b.setAttribute("aHeight",new rt(h,1)),b.setAttribute("aWidth",new rt(u,1)),b.setAttribute("aFacing",new rt(f,1)),b.setAttribute("aTwist",new rt(d,1)),b.setAttribute("aCurve",new rt(p,1)),b.setIndex(v),b.boundingSphere=new mi(new T(0,.2,0),2),b}function gx(){const s=new Pc({color:16777215,map:mx(),alphaTest:0,depthWrite:!0,transparent:!1,vertexColors:!1,side:Bt,emissive:new ft(1515535),emissiveIntensity:.03});return s.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.vertexShader=`attribute vec3 aRoot;
attribute vec3 aLean;
attribute float aHeight;
attribute float aWidth;
attribute float aFacing;
attribute float aTwist;
attribute float aCurve;
attribute vec3 aGrassColor;
uniform float uTime;
vec4 grassWorldPosition;
varying vec3 grassColor;
${t.vertexShader}`,t.vertexShader=t.vertexShader.replace("#include <beginnormal_vertex>",`vec3 objectNormal = vec3(normal);
float normalT = clamp(position.y, 0.0, 1.0);
float normalAngle = aFacing + aTwist * normalT;
vec3 normalSide = vec3(cos(normalAngle), 0.0, sin(normalAngle));
vec3 normalTangent = normalize(vec3(aLean.x, aHeight + aLean.y, aLean.z));
vec3 bladeNormal = normalize(cross(normalSide, normalTangent));
objectNormal = normalize(mix(bladeNormal, vec3(0.0, 1.0, 0.0), 0.58) + normalSide * position.x * 0.30);`),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`float bladeT = clamp(position.y, 0.0, 1.0);
vec4 rootLocal = vec4(aRoot, 1.0);
vec4 leanLocal = vec4(aLean, 0.0);
vec4 upLocal = vec4(0.0, aHeight, 0.0, 0.0);
vec4 scaleLocal = vec4(1.0, 0.0, 0.0, 0.0);
#ifdef USE_INSTANCING
  rootLocal = instanceMatrix * rootLocal;
  leanLocal = instanceMatrix * leanLocal;
  upLocal = instanceMatrix * upLocal;
  scaleLocal = instanceMatrix * scaleLocal;
#endif
vec4 worldRoot = modelMatrix * rootLocal;
vec3 worldCenter = worldRoot.xyz
  + (modelMatrix * upLocal).xyz * bladeT
  + (modelMatrix * leanLocal).xyz * (bladeT * bladeT);
float phase = worldRoot.x * 0.37 + worldRoot.z * 0.29;
float windBend = bladeT * bladeT;
worldCenter.x += sin(uTime * 1.8 + phase + bladeT * 3.0) * windBend * 0.025;
worldCenter.z += cos(uTime * 1.3 + phase) * windBend * 0.015;
vec3 viewDirection = normalize(cameraPosition - worldCenter);
vec3 cameraSide = normalize(cross(vec3(0.0, 1.0, 0.0), viewDirection) + vec3(0.0001, 0.0, 0.0));
vec3 perpendicularSide = normalize(vec3(cameraSide.z, 0.0, -cameraSide.x));
float facingAngle = aFacing * 1.35 + aTwist * bladeT * 0.12;
vec3 bladeSide = normalize(cameraSide * cos(facingAngle) + perpendicularSide * sin(facingAngle));
vec3 curveDirection = vec3(-sin(aFacing), 0.0, cos(aFacing));
#ifdef USE_INSTANCING
  curveDirection = mat3(instanceMatrix) * curveDirection;
#endif
curveDirection = normalize(mat3(modelMatrix) * curveDirection);
worldCenter += curveDirection * (aCurve * sin(bladeT * 3.14159265));
float widthScale = length((modelMatrix * scaleLocal).xyz);
float rootTaper = 0.25 + 0.75 * smoothstep(0.0, 0.12, bladeT);
float tipTaper = pow(max(1.0 - bladeT, 0.0), 0.72);
float cameraDistance = distance(cameraPosition, worldCenter);
float distanceWidth = 1.0 + 10.0 * smoothstep(4.0, 30.0, cameraDistance);
float bladeWidth = aWidth * widthScale * distanceWidth * tipTaper * rootTaper;
vec3 grassPosition = worldCenter + bladeSide * (position.x * bladeWidth);
float centreRidge = (1.0 - abs(position.x) * 2.0) * bladeWidth * 0.16 * sin(bladeT * 3.14159265);
grassPosition.y += centreRidge;
vec4 mvPosition = viewMatrix * vec4(grassPosition, 1.0);
gl_Position = projectionMatrix * mvPosition;
grassWorldPosition = vec4(grassPosition, 1.0);
grassColor = aGrassColor;`),t.vertexShader=t.vertexShader.replace("#include <worldpos_vertex>","vec4 worldPosition = grassWorldPosition;"),t.fragmentShader=`varying vec3 grassColor;
${t.fragmentShader}`,t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= grassColor;`),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
#ifdef USE_MAP
      normal = normalize(vNormal + vec3((vMapUv.x - 0.5) * 0.35, 0.25, 0.0));
#else
      normal = normalize(vNormal + vec3(0.0, 0.25, 0.0));
#endif`),s.userData.shader=t},s.customProgramCacheKey=()=>"procedural-grass-player-billboard-v15-lambert",s}class vx{constructor(t,e){C(this,"group",new Pe);C(this,"material",gx());C(this,"nearGeometry",Ra(40,2,9101));C(this,"midGeometry",Ra(32,1,9151));C(this,"farGeometry",Ra(8,1,9201));C(this,"chunks",[]);C(this,"built",!1);C(this,"lastCamera",new T(Number.POSITIVE_INFINITY,0,0));C(this,"lastElapsed",Number.NEGATIVE_INFINITY);C(this,"clumps",0);this.track=t,this.isExcluded=e}get clumpCount(){return this.clumps}build(){if(this.built)return;this.built=!0;const t=gl(77123),e=32;for(let n=0;n<e;n+=1){const i=[],r=2800+Math.floor(t()*400),o=(d,p,v,g)=>{var M,w;const m=this.track.curve.getPointAt(d),_=this.track.curve.getTangentAt(d).normalize(),x=new T(-_.z,0,_.x).normalize(),y=m.x+x.x*p*v+_.x*g,b=m.z+x.z*p*v+_.z*g;if(this.track.distanceToTrack(y,b)<8.9||this.isExcluded(y,b)&&v>11)return;const E=((w=(M=this.track).sceneryGroundHeightAt)==null?void 0:w.call(M,y,b))??this.track.groundHeightAt(y,b),A=.9+t()*.9;i.push(px(new T(y,E+.015,b),t()*Math.PI*2,new T(A*(.9+t()*.3),A*(.95+t()*.45),A*(.9+t()*.3))))},a=Math.floor(r*.68);for(let d=0;d<a;d+=1){const p=(n+(d+.5)/a)/e,v=d%2===0?-1:1,g=9.15+t()*5.4,m=(t()-.5)*(this.track.length/e/a)*.65;o(p,v,g,m)}let c=0;for(;i.length<r&&c<r*12;){c+=1;const d=(n+t())/e,p=t()<.5?-1:1,v=t()<.45?9+t()*7:11+Math.pow(t(),2.8)*40,g=(t()-.5)*(this.track.length/e)*.92;o(d,p,v,g)}this.clumps+=i.length;const l=new Ln(this.nearGeometry,this.material,Math.max(1,i.length)),h=new Ln(this.midGeometry,this.material,Math.max(1,i.length)),u=new Ln(this.farGeometry,this.material,Math.max(1,i.length));for(const d of[l,h,u])d.count=i.length,d.frustumCulled=!1,d.receiveShadow=!0,d.castShadow=!1,i.forEach((p,v)=>d.setMatrixAt(v,p)),d.instanceMatrix.needsUpdate=!0,d.visible=!1,this.group.add(d);const f=this.track.curve.getPointAt((n+.5)/e);this.chunks.push({center:f,radius:this.track.length/e*.65+35,matrices:i,near:l,mid:h,far:u})}this.group.name="procedural-grass"}update(t,e,n=!1){var r;if(!this.built)return;const i=this.material.userData.shader;if((r=i==null?void 0:i.uniforms)!=null&&r.uTime&&(i.uniforms.uTime.value=e),!(!n&&this.lastCamera.distanceToSquared(t)<16&&e-this.lastElapsed<.2)){for(const o of this.chunks){const a=o.center.x-t.x,c=o.center.z-t.z,l=Math.hypot(a,c),h=l<40,u=!h&&l<68,f=!h&&!u&&l<245;if(o.near.visible=h,o.mid.visible=u,o.far.visible=f,u){const d=Lt.clamp(1-(l-40)/28*.5,.5,1);o.mid.count=Math.max(1,Math.floor(o.matrices.length*d))}if(f){const d=Lt.clamp(1-(l-68)/177*.68,.3,1);o.far.count=Math.max(1,Math.floor(o.matrices.length*d))}}this.lastCamera.copy(t),this.lastElapsed=e}}}const ke=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let s=0;s<256;s++)ke[256+s]=ke[s];function Pa(s){return s*s*s*(s*(s*6-15)+10)}function bi(s,t,e){return t+s*(e-t)}function ai(s,t,e,n){const i=s&15,r=i<8?t:e,o=i<4?e:i==12||i==14?t:n;return((i&1)==0?r:-r)+((i&2)==0?o:-o)}class xx{noise(t,e,n){const i=Math.floor(t),r=Math.floor(e),o=Math.floor(n),a=i&255,c=r&255,l=o&255;t-=i,e-=r,n-=o;const h=t-1,u=e-1,f=n-1,d=Pa(t),p=Pa(e),v=Pa(n),g=ke[a]+c,m=ke[g]+l,_=ke[g+1]+l,x=ke[a+1]+c,y=ke[x]+l,b=ke[x+1]+l;return bi(v,bi(p,bi(d,ai(ke[m],t,e,n),ai(ke[y],h,e,n)),bi(d,ai(ke[_],t,u,n),ai(ke[b],h,u,n))),bi(p,bi(d,ai(ke[m+1],t,e,f),ai(ke[y+1],h,e,f)),bi(d,ai(ke[_+1],t,u,f),ai(ke[b+1],h,u,f))))}}const En="Góry i horyzont…",An=60;function In(s){return Math.max(0,Math.min(1,s))}function ls(s,t,e){const n=In((s-t)/(e-t));return n*n*(3-2*n)}const yx=new xx;function vl(s,t,e){return In(yx.noise(s,t,e)*.5+.5)}function fs(s,t,e,n=5){let i=0,r=.5,o=1,a=0;for(let c=0;c<n;c+=1)i+=vl(s*o,t*o,e+c*19)*r,a+=r,r*=.5,o*=2.03;return i/a}function Jh(s,t,e,n=6){let i=0,r=.56,o=1,a=1,c=0;for(let l=0;l<n;l+=1){const h=vl(s*o,t*o,e+l*37),u=1-Math.abs(h*2-1);i+=u*u*r*a,c+=r,a=In(.25+u*1.15),r*=.5,o*=2.07}return In(i/c)}function _x(){const s=new St({vertexColors:!0,roughness:.94,metalness:0,side:Bt});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute float mountainElevation;
        attribute float mountainSlope;
        attribute float mountainSnow;
        varying float vMountainElevation;
        varying float vMountainSlope;
        varying float vMountainSnow;
        varying vec3 vMountainWorldPosition;
        varying vec3 vMountainWorldNormal;
      `).replace("#include <begin_vertex>",`#include <begin_vertex>
        vMountainElevation = mountainElevation;
        vMountainSlope = mountainSlope;
        vMountainSnow = mountainSnow;
        vMountainWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
        vMountainWorldNormal = normalize(mat3(modelMatrix) * normal);
      `),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying float vMountainElevation;
        varying float vMountainSlope;
        varying float vMountainSnow;
        varying vec3 vMountainWorldPosition;
        varying vec3 vMountainWorldNormal;

        float mountainHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float mountainNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mountainHash(i), mountainHash(i + vec2(1.0, 0.0)), f.x),
                     mix(mountainHash(i + vec2(0.0, 1.0)), mountainHash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float mountainFbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.5;
          for (int octave = 0; octave < 4; octave += 1) {
            value += amplitude * mountainNoise(p);
            p = p * 2.03 + vec2(13.7, 7.1);
            amplitude *= 0.5;
          }
          return value;
        }
      `).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 mountainPoint = vMountainWorldPosition;
        vec3 mountainNormal = normalize(vMountainWorldNormal);
        vec3 mountainWeights = abs(mountainNormal);
        mountainWeights /= max(0.0001, mountainWeights.x + mountainWeights.y + mountainWeights.z);
        float mountainRockX = mountainFbm(vec2(mountainPoint.z, mountainPoint.y) * 0.24);
        float mountainRockY = mountainFbm(mountainPoint.xz * 0.24);
        float mountainRockZ = mountainFbm(vec2(mountainPoint.x, mountainPoint.y) * 0.24);
        float mountainRockDetail = mountainRockX * mountainWeights.x
          + mountainRockY * mountainWeights.y + mountainRockZ * mountainWeights.z;
        float mountainBroad = mountainFbm(mountainPoint.xz * 0.018 + vec2(mountainPoint.y * 0.006));
        float mountainFine = mountainFbm(mountainPoint.xz * 0.19 + vec2(mountainPoint.y * 0.035));
        float mountainGrain = mountainNoise(mountainPoint.xz * 0.85 + vec2(mountainPoint.y * 0.21));
        float mountainCliff = smoothstep(0.16, 0.58, vMountainSlope);
        float mountainStrata = 0.5 + 0.5 * sin(mountainPoint.y * 0.52 + mountainBroad * 7.0 + mountainPoint.x * 0.012);
        vec3 mountainRock = mix(vec3(0.16, 0.18, 0.20), vec3(0.36, 0.38, 0.39),
                                clamp(mountainRockDetail * 1.20 + mountainStrata * 0.16, 0.0, 1.0));
        float mountainRockMask = smoothstep(0.26, 0.62,
          vMountainSlope + max(0.0, vMountainElevation - 0.50) * 0.45 + (mountainFine - 0.5) * 0.05);
        vec3 mountainColor = mix(diffuseColor.rgb, mountainRock, mountainRockMask * 0.52);
        mountainColor *= 0.72 + mountainBroad * 0.22 + mountainRockDetail * 0.22 + mountainGrain * 0.06;
        mountainColor = mix(mountainColor, mountainColor * vec3(0.48, 0.55, 0.62),
                            mountainCliff * (0.22 + mountainStrata * 0.32));
        float mountainSnowLine = 0.58 + (mountainBroad - 0.5) * 0.12;
        float mountainSnowMask = smoothstep(mountainSnowLine, mountainSnowLine + 0.10,
                                            vMountainElevation + (mountainFine - 0.5) * 0.045);
        mountainSnowMask *= 1.0 - smoothstep(0.12, 0.42, vMountainSlope);
        mountainSnowMask *= vMountainSnow * 0.92;
        mountainColor = mix(mountainColor, vec3(0.78, 0.84, 0.90) * (0.88 + mountainGrain * 0.12), mountainSnowMask);
        float mountainBumpHeight = (mountainRockDetail - 0.5) * 1.4 + (mountainGrain - 0.5) * 0.22;
        mountainBumpHeight *= 1.0 - mountainSnowMask * 0.82;
        diffuseColor.rgb = mountainColor;
      `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        {
          vec3 mountainN = normalize(vMountainWorldNormal);
          if (!gl_FrontFacing) mountainN = -mountainN;
          vec3 mountainDpdx = dFdx(vMountainWorldPosition);
          vec3 mountainDpdy = dFdy(vMountainWorldPosition);
          float mountainDhdx = dFdx(mountainBumpHeight);
          float mountainDhdy = dFdy(mountainBumpHeight);
          vec3 mountainR1 = cross(mountainDpdy, mountainN);
          vec3 mountainR2 = cross(mountainN, mountainDpdx);
          float mountainDet = dot(mountainDpdx, mountainR1);
          vec3 mountainGrad = sign(mountainDet) * (mountainDhdx * mountainR1 + mountainDhdy * mountainR2);
          mountainN = normalize(mountainN - mountainGrad * 0.16);
          normal = normalize((viewMatrix * vec4(mountainN, 0.0)).xyz);
        }
      `)},s.customProgramCacheKey=()=>"procedural-mountain-detail-v2",s}function Mx(s,t,e,n,i,r,o){const a=In(n/Math.max(1,r.base+r.peak)),c=fs(t*.025,e*.025,r.seed+80,3),l=fs(t*.11,e*.11,r.seed+91,2),h=new ft(5203269).lerp(new ft(7897187),c),u=new ft(2901557).lerp(new ft(4610883),c*.65),f=new ft(5265502).lerp(new ft(8225672),c*.72+l*.16),d=new ft(15660280);a<.2?s.copy(h).lerp(u,ls(a,.08,.2)*.65):a<.52?s.copy(u).lerp(f,ls(i,.18,.62)*.82):s.copy(f);const p=ls(i,.24,.62);s.lerp(f,p*(a>.2?.72:.16));const v=.5+.5*Math.sin(n*.32+c*5);s.lerp(new ft(3490638),p*v*.2);const g=.58+c*.12,m=r.snow*ls(a,g,g+.18)*(1-ls(i,.18,.5));s.lerp(d,m*.98),s.lerp(new ft(8557992),In(r.haze+o*.075))}function wx(s,t,e){const n=Math.hypot(t,e),i=In((n-s.inner)/Math.max(1,s.outer-s.inner)),r=Math.pow(Math.max(0,Math.sin(Math.PI*i)),.68),o=t+(fs(t*.003,e*.003,s.seed+4,3)-.5)*150,a=e+(fs(t*.003,e*.003,s.seed+9,3)-.5)*150,c=fs(o*.0018,a*.0018,s.seed,4),l=Jh(o*.0032,a*.0032,s.seed+17,6),h=Jh(o*.009,a*.009,s.seed+23,4),u=fs(o*.025,a*.025,s.seed+29,3),f=.78+.22*vl(Math.atan2(e,t)*3.2+s.seed,s.seed,s.seed+44),d=.3+c*1.1,p=Math.max(0,.035+Math.pow(l,1.35)*d+h*.075*(.35+c)+u*.025);return r*f*(s.base+s.peak*p)}function Sx(s,t,e,n){return wx(s,t,e)}function bx(){const s=document.createElement("canvas");s.width=128,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury lasu");t.clearRect(0,0,128,256);let e=991;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296);t.strokeStyle="#3b3028",t.lineWidth=5,t.beginPath(),t.moveTo(64,255),t.lineTo(64,25),t.stroke();for(let r=0;r<17;r+=1){const o=35+r*12,a=12+r*3.1;for(const c of[-1,1]){t.strokeStyle=r%3===0?"#355239":"#2d4934",t.lineWidth=3+n()*3,t.beginPath(),t.moveTo(64,o+12),t.lineTo(64+c*a,o),t.stroke();for(let l=0;l<9;l+=1){const h=l/8,u=64+c*a*h,f=o+12-12*h;t.strokeStyle=n()>.5?"#42603e":"#294632",t.lineWidth=1.2,t.beginPath(),t.moveTo(u,f),t.lineTo(u+c*(4+n()*7),f-5-n()*7),t.stroke()}}}const i=new ie(s);return i.colorSpace=Xt,i.anisotropy=4,i.generateMipmaps=!1,i.minFilter=sn,i}function Tx(){const s=[],t=[],e=[],n=[];for(const r of[0,Math.PI/2]){const o=Math.cos(r),a=Math.sin(r),c=s.length/3;for(const[l,h,u,f]of[[-.5,0,0,0],[.5,0,1,0],[-.5,1,0,1],[.5,1,1,1]])s.push(l*o,h,l*a),t.push(0,1,0),e.push(u,f);n.push(c,c+1,c+2,c+1,c+3,c+2)}const i=new Vt;return i.setAttribute("position",new rt(s,3)),i.setAttribute("normal",new rt(t,3)),i.setAttribute("uv",new rt(e,2)),i.setIndex(n),i}async function Ex(s,t,e,n,i,r,o,a){let c=o>>>0;const l=()=>(c=c*1664525+1013904223>>>0,c/4294967296),h=[],u=[],f=new pe;let d=performance.now();for(let v=0;v<3e4&&h.length<4e3;v+=1){v%128===0&&performance.now()-d>=An&&(await a(En),d=performance.now());const g=l()*Math.PI*2,m=.08+l()*.66,_=Lt.lerp(t.inner,t.outer,m),x=Math.cos(g)*_,y=Math.sin(g)*_,b=n(x,y,m),S=b/Math.max(1,t.base+t.peak),E=Math.abs(n(x+12,y,m)-b)/12,A=Math.abs(n(x,y+12,m)-b)/12;if(S<.07||S>.43||Math.hypot(E,A)>.72)continue;const M=e.groundHeightAt(x,y),w=7+l()*12;f.position.set(x,M-.5+b,y),f.rotation.set(0,l()*Math.PI*2,0),f.scale.set(w*(.45+l()*.3),w,w*(.45+l()*.3)),f.updateMatrix(),h.push(f.matrix.clone()),u.push(new ft(10466720).lerp(new ft(12636376),t.haze*.5+l()*.05))}if(h.length===0)return;const p=new Ln(r,i,h.length);h.forEach((v,g)=>{p.setMatrixAt(g,v),p.setColorAt(g,u[g])}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.frustumCulled=!1,p.castShadow=!1,p.receiveShadow=!1,s.add(p)}function So(s,t,e,n,i){const r=t-1,o=Math.max(0,Math.min(r-1,Math.floor(e))),a=Math.max(0,Math.min(r-1,Math.floor(n))),c=Lt.clamp(e-o,0,1),l=Lt.clamp(n-a,0,1),h=t+1,u=s[a*h+o],f=s[a*h+o+1],d=s[(a+1)*h+o],p=s[(a+1)*h+o+1],v=Lt.lerp(Lt.lerp(u,f,c),Lt.lerp(d,p,c),l),g=((f-u)*(1-l)+(p-d)*l)/i,m=((d-u)*(1-c)+(p-f)*c)/i;return{height:v,gradientX:g,gradientZ:m}}function Ax(s,t,e,n,i){const r=t-1,o=Math.max(0,Math.min(r-1,Math.floor(e))),a=Math.max(0,Math.min(r-1,Math.floor(n))),c=Lt.clamp(e-o,0,1),l=Lt.clamp(n-a,0,1),h=t+1;s[a*h+o]+=i*(1-c)*(1-l),s[a*h+o+1]+=i*c*(1-l),s[(a+1)*h+o]+=i*(1-c)*l,s[(a+1)*h+o+1]+=i*c*l}function*Cx(s,t,e,n,i,r=0,o=3){let a=i>>>0;const c=()=>(a=a*1664525+1013904223>>>0,a/4294967296),l=o,h=[];let u=0;for(let p=-l;p<=l;p+=1)for(let v=-l;v<=l;v+=1){const g=Math.hypot(v,p);if(g>l)continue;const m=1-g/l;h.push({x:v,z:p,weight:m}),u+=m}h.forEach(p=>{p.weight/=u});const f=t-2;let d=performance.now();for(let p=0;p<n;p+=1){let v=2+c()*(f-4),g=2+c()*(f-4);for(let S=0;S<24;S+=1){const E=2+c()*(f-4),A=2+c()*(f-4);if(v=E,g=A,So(s,t,v,g,e).height>=r)break}let m=c()*2-1,_=c()*2-1,x=1,y=1,b=0;for(let S=0;S<32;S+=1){const E=So(s,t,v,g,e);m=m*.08-E.gradientX*.92,_=_*.08-E.gradientZ*.92;const A=Math.hypot(m,_);if(A<1e-5)break;m/=A,_/=A;const M=v+m,w=g+_;if(M<1||M>f-1||w<1||w>f-1)break;const U=So(s,t,M,w,e).height-E.height,z=Math.max(-U,e*.012)*x*y*5;if(b>z||U>0){const F=U>0?Math.min(U,b):(b-z)*.28;b-=F,Ax(s,t,v,g,F)}else{const F=Math.min((z-b)*.32,Math.max(0,-U)*.5);let V=F;for(const G of h){const j=Math.round(v)+G.x,X=Math.round(g)+G.z;if(j<0||j>t||X<0||X>t)continue;const ct=X*(t+1)+j,ut=Math.min(s[ct],F*G.weight);s[ct]-=ut,V-=ut,b+=ut}V>0&&(b+=V*.15)}if(x=Math.sqrt(Math.max(.01,x*x+U*3.5)),y*=.985,v=M,g=w,y<.01)break}p%128===127&&performance.now()-d>=An&&(yield,d=performance.now())}for(let p=0;p<s.length;p+=1)s[p]=Math.max(0,s[p]),p%4096===4095&&performance.now()-d>=An&&(yield,d=performance.now())}async function Rx(s,t,e,n,i,r,o,a){const c=Cx(s,t,e,n,i,r,o);let l=c.next();for(;!l.done;)await a(En),l=c.next()}async function Px(s,t){const e=s.getAttribute("position"),n=s.getIndex();if(!n){s.computeVertexNormals();return}const i=new Te(new Float32Array(e.count*3),3);s.setAttribute("normal",i);const r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T,f=new T;let d=performance.now();for(let v=0;v<n.count;v+=3){const g=n.getX(v),m=n.getX(v+1),_=n.getX(v+2);r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),a.fromBufferAttribute(e,_),u.subVectors(a,o),f.subVectors(r,o),u.cross(f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),h.fromBufferAttribute(i,_),c.add(u),l.add(u),h.add(u),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,h.x,h.y,h.z),v%6144===6141&&performance.now()-d>=An&&(await t(En),d=performance.now())}const p=new T;for(let v=0;v<i.count;v+=1)p.fromBufferAttribute(i,v),p.normalize(),i.setXYZ(v,p.x,p.y,p.z),v%2048===2047&&performance.now()-d>=An&&(await t(En),d=performance.now());i.needsUpdate=!0}async function Lx(s,t){const e=[{inner:780,outer:1120,base:4,peak:48,seed:2.2,snow:0,haze:.04},{inner:1050,outer:1700,base:25,peak:310,seed:5.7,snow:.62,haze:.1},{inner:1600,outer:2300,base:35,peak:390,seed:9.1,snow:.92,haze:.2}],n=512,i=5200,r=i/n,o=n+1,a=new Float32Array(o*o);let c=performance.now();for(let S=0;S<=n;S+=1){const E=(S/n-.5)*i;for(let A=0;A<=n;A+=1){const M=(A/n-.5)*i,w=Math.hypot(M,E);let L=0;for(const U of e){const z=(w-U.inner)/(U.outer-U.inner);z<=0||z>=1||(L=Math.max(L,Sx(U,M,E)))}a[S*o+A]=L}S%4===3&&performance.now()-c>=An&&(await t(En),c=performance.now())}await Rx(a,n,r,8e4,1201,8,2,t),c=performance.now();for(let S=0;S<=n;S+=1){const E=(S/n-.5)*i;for(let A=0;A<=n;A+=1){const M=(A/n-.5)*i,w=S*o+A,L=Math.hypot(M,E),U=i/2-Math.max(Math.abs(M),Math.abs(E));a[w]=L<760?0:a[w]*ls(U,0,250)}S%4===3&&performance.now()-c>=An&&(await t(En),c=performance.now())}const l=(S,E)=>So(a,n,(S/i+.5)*n,(E/i+.5)*n,r).height,h=[],u=[],f=[],d=[];c=performance.now();for(let S=0;S<=n;S+=1){const E=(S/n-.5)*i;for(let A=0;A<=n;A+=1){const M=(A/n-.5)*i,w=a[S*o+A];h.push(M,s.groundHeightAt(M,E)-.8+w,E),d.push(w),u.push(M/90,E/90)}S%4===3&&performance.now()-c>=An&&(await t(En),c=performance.now())}c=performance.now();for(let S=0;S<n;S+=1){const E=(S/n-.5)*i;for(let A=0;A<n;A+=1){const M=(A/n-.5)*i;if(Math.hypot(M+r*.5,E+r*.5)<760)continue;const w=S*o+A,L=w+1,U=w+o,z=U+1;f.push(w,U,L,L,U,z)}S%8===7&&performance.now()-c>=An&&(await t(En),c=performance.now())}const p=new Vt;p.setAttribute("position",new rt(h,3)),p.setAttribute("uv",new rt(u,2)),p.setIndex(f),await Px(p,t);const v=p.getAttribute("normal"),g=[],m=[],_=[],x=[],y=new ft;c=performance.now();for(let S=0;S<h.length/3;S+=1){const E=h[S*3],A=h[S*3+2],M=Math.hypot(E,A);let w=e[0];for(const F of e)M>=F.inner&&(w=F);const L=In((M-w.inner)/(w.outer-w.inner)),U=1-In(v.getY(S)),z=In(d[S]/Math.max(1,w.base+w.peak));Mx(y,E,A,d[S],U,w,L),g.push(y.r,y.g,y.b),m.push(z),_.push(U),x.push(w.snow),S%1024===1023&&performance.now()-c>=An&&(await t(En),c=performance.now())}p.setAttribute("color",new rt(g,3)),p.setAttribute("mountainElevation",new rt(m,1)),p.setAttribute("mountainSlope",new rt(_,1)),p.setAttribute("mountainSnow",new rt(x,1)),p.computeBoundingSphere();const b=new nt(p,_x());return b.receiveShadow=!1,b.frustumCulled=!1,b.name="procedural-eroded-mountain-terrain",{mesh:b,heightAt:l,ranges:e}}class Ix{constructor(t){C(this,"group",new Pe);this.ground=t}async build(t){if(this.group.children.length>0)return;await t(En);const e=await Lx(this.ground,t);this.group.add(e.mesh);const n=new Ee({map:bx(),alphaTest:.08,side:Bt,color:16777215,fog:!0}),i=Tx();for(const[r,o]of e.ranges.entries())await Ex(this.group,o,this.ground,(a,c)=>e.heightAt(a,c),n,i,4100+r*97,t);this.group.name="procedural-mountains"}}const Wt=16,Xn=.03,yn=.04,Ti=1440,Qh=1600,Ke=520,Dx=2400,Ux=1,zx=[[305.15,95.57],[302.76,20.25],[302.4,-64.8],[302.4,-151.2],[226.8,-226.8],[118.8,-183.6],[0,0],[-54,75.6],[-111.93,139.9],[-180.14,143.77],[-241.53,167.96],[-313.2,118.8],[-324,32.4],[-280.8,-43.2],[-313.2,-129.6],[-226.8,-183.6],[-151.2,-97.2],[-69.13,-110.03],[0,0],[64.8,97.2],[140.4,172.8],[211.53,148.67],[267.92,171.21],[309.05,134.32]],Nx=6,Xs=18;function qs(s){return(s%1+1)%1}function Fx(s){return Math.atan2(Math.sin(s),Math.cos(s))}function Kn(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Pi(s,t=0,e=new T(1,1,1),n=0,i=0){const r=new pe;return r.position.copy(s),r.rotation.order="YXZ",r.rotation.y=t,r.rotation.x=n,r.rotation.z=i,r.scale.copy(e),r.updateMatrix(),r.matrix.clone()}function Ox(s,t,e){const n=t.clone().sub(s),i=n.length(),r=new pe;return r.position.copy(s).add(t).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new T(0,1,0),n.normalize()),r.scale.set(e,i,e),r.updateMatrix(),r.matrix.clone()}function as(s,t,e=0,n=0,i=new T(1,1,1)){const r=new T(-t.z,0,t.x).normalize(),o=s.clone().addScaledVector(r,e);return o.y+=n,Pi(o,Math.atan2(t.x,t.z),i,-Math.asin(Lt.clamp(t.y,-1,1)))}function La(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury betonu");t.fillStyle="#a2a7a8",t.fillRect(0,0,256,256);const e=Kn(377);for(let i=0;i<12e3;i+=1){const r=Math.floor(125+e()*75);t.fillStyle=`rgba(${r}, ${r+2}, ${r+3}, ${.08+e()*.18})`,t.fillRect(Math.floor(e()*256),Math.floor(e()*256),1+(i%7===0?1:0),1)}for(let i=0;i<24;i+=1)t.fillStyle=`rgba(120, 120, 120, ${.025+e()*.04})`,t.beginPath(),t.ellipse(e()*256,e()*256,5+e()*25,3+e()*14,e()*Math.PI,0,Math.PI*2),t.fill();const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.anisotropy=4,n.colorSpace=Xt,n}function Bx(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury skał");const e=Kn(614);t.fillStyle="#817e76",t.fillRect(0,0,256,256);for(let i=0;i<24e3;i+=1){const r=Math.floor(72+e()*92),o=Math.floor(e()*9);t.fillStyle=`rgba(${r+o}, ${r+o-2}, ${r-5}, ${.12+e()*.3})`;const a=e()>.97?3:e()>.8?2:1;t.fillRect(Math.floor(e()*256),Math.floor(e()*256),a,a)}t.lineCap="round";for(let i=0;i<34;i+=1){let r=e()*256,o=e()*256;const a=Math.floor(42+e()*20);t.strokeStyle=`rgba(${a}, ${a+1}, ${a}, 0.20)`,t.lineWidth=.5+e()*1.4,t.beginPath(),t.moveTo(r,o);for(let c=0;c<4;c+=1)r+=(e()-.5)*24,o+=5+e()*15,t.lineTo(r,o);t.stroke()}const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.repeat.set(2,2),n.anisotropy=4,n.colorSpace=Xt,n}function kx(){const s=Kv(new ll(1,2)),t=s.getAttribute("position"),e=new T;for(let n=0;n<t.count;n+=1){e.fromBufferAttribute(t,n);const i=e.x,r=e.y,o=e.z,a=.82+Math.sin(i*7.3+r*4.1)*.13+Math.sin(r*11.7+o*6.2)*.1+Math.cos(o*15.1-i*5.4)*.07;e.multiplyScalar(a),e.y*=.88,t.setXYZ(n,e.x,e.y,e.z)}return s.computeVertexNormals(),s.computeBoundingSphere(),s}function Gx(s,t){const e=s.getAttribute("position").count,n=new Float32Array(e*3);for(let i=0;i<e;i+=1)n[i*3]=t.r,n[i*3+1]=t.g,n[i*3+2]=t.b;return s.setAttribute("color",new Te(n,3)),s}function Vx(){const s=new we(.009,.014,.34,5);s.translate(0,.17,0);const t=[],e=[],n=[],i=[],r=new ft(5592405),o=new ft(16777215),a=.34;for(let u=0;u<5;u+=1){const f=u/5*Math.PI*2,d=Math.cos(f),p=Math.sin(f),v=-Math.sin(f),g=Math.cos(f),m=(y,b,S)=>new T(d*y+v*b,a+S,p*y+g*b),_=[{point:m(.025,0,0),color:r},{point:m(.045,.012,.004),color:r.clone().lerp(o,.25)},{point:m(.1,.024,.016),color:o},{point:m(.13,0,.025),color:o},{point:m(.1,-.024,.016),color:o},{point:m(.045,-.012,.004),color:r.clone().lerp(o,.25)}],x=t.length/3;for(const y of _)t.push(y.point.x,y.point.y,y.point.z),e.push(y.color.r,y.color.g,y.color.b),n.push(0,0);i.push(x,x+1,x+2,x,x+2,x+3,x,x+3,x+4,x,x+4,x+5)}const c=new Vt;c.setAttribute("position",new rt(t,3)),c.setAttribute("color",new rt(e,3)),c.setAttribute("uv",new rt(n,2)),c.setIndex(i),c.computeVertexNormals();const l=new Ts(.032,8);l.rotateX(-Math.PI/2),l.translate(0,.37,0),Gx(l,new ft(16761415));const h=gi([c,l],!1);if(c.dispose(),l.dispose(),!h)throw new Error("Nie można zbudować płatków kwiatów");return{stem:s,petals:h}}function Hx(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury asfaltu");t.fillStyle="#55585c",t.fillRect(0,0,512,512);const e=Kn(917);t.fillStyle="rgba(35, 38, 40, 0.075)",t.fillRect(92,0,62,512),t.fillRect(350,0,62,512),t.fillStyle="rgba(135, 139, 141, 0.045)",t.fillRect(170,0,18,512),t.fillRect(320,0,18,512);for(let i=0;i<42;i+=1){const r=e()>.52;t.fillStyle=r?`rgba(155, 158, 158, ${.025+e()*.055})`:`rgba(42, 44, 46, ${.025+e()*.055})`,t.beginPath(),t.ellipse(e()*512,e()*512,12+e()*75,8+e()*45,e()*Math.PI,0,Math.PI*2),t.fill()}for(let i=0;i<24e3;i+=1){const r=Math.floor(52+e()*82);t.fillStyle=`rgba(${r}, ${r}, ${r+2}, ${.24+e()*.32})`;const o=e()>.965?2:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),o,o)}t.strokeStyle="rgba(35, 38, 42, 0.07)",t.lineWidth=1;for(let i=0;i<22;i+=1){const r=e()*512,o=e()*512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*24,o+(e()-.5)*24),t.stroke()}const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.anisotropy=8,n.repeat.set(1,1),n.colorSpace=Xt,n}function tu(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury zużycia asfaltu");t.clearRect(0,0,256,256);const e=Kn(451);for(let i=0;i<38;i+=1)t.fillStyle=`rgba(24, 27, 29, ${.08+e()*.18})`,t.beginPath(),t.ellipse(e()*256,e()*256,5+e()*35,3+e()*18,e()*Math.PI,0,Math.PI*2),t.fill();t.lineCap="round";for(let i=0;i<100;i+=1){const r=e()*256,o=e()*256;t.strokeStyle=`rgba(18, 21, 23, ${.08+e()*.2})`,t.lineWidth=.5+e()*2.2,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*8,o+12+e()*65),t.stroke()}const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.colorSpace=Xt,n}function Wx(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury terenu");t.fillStyle="#71805c",t.fillRect(0,0,512,512);const e=Kn(1729);for(let i=0;i<52e3;i+=1){const r=Math.floor(82+e()*92),o=r-10+Math.floor(e()*12),a=r+Math.floor(e()*12),c=r-22+Math.floor(e()*8);t.fillStyle=`rgba(${o}, ${a}, ${c}, ${.15+e()*.25})`;const l=e()>.95?2:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),l,l+1)}for(let i=0;i<180;i+=1){const r=e()>.68;t.fillStyle=r?`rgba(145, 128, 86, ${.035+e()*.075})`:`rgba(${48+Math.floor(e()*24)}, 91, ${39+Math.floor(e()*20)}, ${.035+e()*.065})`,t.beginPath(),t.ellipse(e()*512,e()*512,8+e()*54,4+e()*30,e()*Math.PI,0,Math.PI*2),t.fill()}t.lineCap="round";for(let i=0;i<12e3;i+=1){const r=e()*512,o=e()*512;t.strokeStyle=`rgba(${54+Math.floor(e()*42)}, ${91+Math.floor(e()*38)}, ${38+Math.floor(e()*28)}, ${.25+e()*.3})`,t.lineWidth=.6+e()*.8,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*4,o-2-e()*5),t.stroke()}const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.anisotropy=16,n.colorSpace=Xt,n}function Xx(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury żwiru");t.fillStyle="#a79f8e",t.fillRect(0,0,256,256);const e=Kn(611);for(let i=0;i<6500;i+=1){const r=Math.floor(105+e()*105);t.fillStyle=`rgba(${r}, ${r-5}, ${r-14}, ${.25+e()*.35})`;const o=1+(i%4===0?1:0);t.fillRect(Math.floor(e()*256),Math.floor(e()*256),o,o)}const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.colorSpace=Xt,n}function qx(){const s=document.createElement("canvas");s.width=1024,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć banera startowego");t.fillStyle="#172554",t.fillRect(0,0,1024,128),t.strokeStyle="#f59e0b",t.lineWidth=10,t.strokeRect(5,5,1014,118),t.fillStyle="#f8fafc",t.font="bold 72px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("START  •  META",512,67);const e=new ie(s);return e.colorSpace=Xt,e}function Yx(){const s=document.createElement("canvas");s.width=1024,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tablicy pit lane");t.fillStyle="#162b46",t.fillRect(0,0,1024,128),t.fillStyle="#f4b942",t.fillRect(0,0,1024,10),t.fillRect(0,118,1024,10),t.fillStyle="#f8fafc";const e="PIT LANE  •  RACE CONTROL",n=s.width-48;t.font="bold 58px sans-serif";const i=t.measureText(e).width;i>n&&(t.font=`bold ${Math.floor(58*n/i)}px sans-serif`),t.textAlign="center",t.textBaseline="middle",t.fillText(e,s.width/2,66,n);const r=new ie(s);return r.colorSpace=Xt,r}function $x(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć znaku zakrętu");t.fillStyle="#075985",t.fillRect(0,0,256,128),t.strokeStyle="#f8fafc",t.lineWidth=18,t.lineCap="round";for(const n of[58,128,198])t.beginPath(),t.moveTo(n-22,25),t.lineTo(n+12,64),t.lineTo(n-22,103),t.stroke();const e=new ie(s);return e.colorSpace=Xt,e}function io(s,t,e){const n=Math.sin(s*127.1+t*311.7+e*17.17)*43758.5453123;return n-Math.floor(n)}function Ud(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=s-n,o=t-i,a=r*r*(3-2*r),c=o*o*(3-2*o),l=io(n,i,e),h=io(n+1,i,e),u=io(n,i+1,e),f=io(n+1,i+1,e);return Lt.lerp(Lt.lerp(l,h,a),Lt.lerp(u,f,a),c)}function Ia(s,t,e){let n=0,i=.5,r=1,o=0;for(let a=0;a<5;a+=1)n+=Ud(s*r,t*r,e+a*13)*i,o+=i,i*=.5,r*=2.03;return n/o}function jx(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury skały");t.fillStyle="#dedede",t.fillRect(0,0,512,512);const e=Kn(733);for(let i=0;i<18e3;i+=1){const r=Math.floor(145+e()*95);t.fillStyle=`rgba(${r}, ${r}, ${r}, ${.08+e()*.18})`;const o=e()>.94?3:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),o,o+1)}t.lineCap="round";for(let i=0;i<90;i+=1){const r=e()*512,o=e()*512;t.strokeStyle=`rgba(70, 70, 70, ${.04+e()*.08})`,t.lineWidth=.5+e()*1.5,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*35,o+10+e()*45),t.stroke()}const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.anisotropy=8,n.colorSpace=Xt,n}class Zx{constructor(t,e){C(this,"curve");C(this,"length");C(this,"group",new Pe);C(this,"overpass",{highU:0,lowU:0,verticalClearance:0});C(this,"samples",[]);C(this,"distanceGrid",new Map);C(this,"distanceCellSize",64);C(this,"lowSamples",[]);C(this,"elevatedSamples",[]);C(this,"exclusionZones",[]);C(this,"cornerSigns",[]);C(this,"vegetation",null);C(this,"grass",null);C(this,"innerGroundGeometry",null);this.scene=t,this.renderer=e;const n=zx.map(([i,r],o)=>{let a=.22+.12*Math.sin(o*1.7);return o===Nx&&(a=.22),o===Xs&&(a=9.5),(o===Xs-1||o===Xs+1)&&(a=5.4),(o===Xs-2||o===Xs+2)&&(a=.65),new T(i,a,r)});this.curve=new ol(n,!0,"centripetal"),this.curve.arcLengthDivisions=6e3,this.length=this.curve.getLength();for(let i=0;i<Qh;i+=1){const r=this.curve.getPointAt(i/Qh);this.samples.push(r),r.y<Ux?this.lowSamples.push(r):this.elevatedSamples.push(r)}for(const i of this.samples){const r=`${Math.floor(i.x/this.distanceCellSize)},${Math.floor(i.z/this.distanceCellSize)}`,o=this.distanceGrid.get(r);o?o.push(i):this.distanceGrid.set(r,[i])}this.findOverpass()}async build(t){await t("Teren i podłoże…"),this.buildGround(),await t("Nawierzchnia asfaltu…"),this.buildRoad(),await t("Krawężniki i pobocza…"),this.buildRoadSides(),await t("Szczegóły toru…"),this.buildTrackDetails(),await t("Zabudowa i znaki…"),this.buildLandmarks(),await t("Podpory mostu…"),this.buildBridgeSupports(),await this.buildScenery(t),this.scene.add(this.group)}positionAt(t,e=0,n=0){const i=qs(t),r=this.curve.getPointAt(i),o=this.curve.getTangentAt(i).normalize(),a=new T(-o.z,0,o.x).normalize();return r.addScaledVector(a,e),r.y+=n,r}tangentAt(t){return this.curve.getTangentAt(qs(t)).normalize()}groundHeightAt(t,e){return this.terrainHeightAt(t,e)}sceneryGroundHeightAt(t,e){const n=this.innerGroundGeometry;if(!n)return this.terrainHeightAt(t,e);const i=n.getAttribute("position"),r=220,o=1600,a=Lt.clamp((t/o+.5)*r,0,r-1e-5),c=Lt.clamp((e/o+.5)*r,0,r-1e-5),l=Math.floor(a),h=Math.floor(c),u=a-l,f=c-h,d=r+1,p=h*d+l,v=p+1,g=p+d,m=g+1,_=i.getY(p),x=i.getY(v),y=i.getY(g),b=i.getY(m);return u+f<=1?_+u*(x-_)+f*(y-_):(1-f)*x+(1-u)*y+(u+f-1)*b}roadSurfaceHeightAt(t,e,n=Number.POSITIVE_INFINITY){let i=Number.POSITIVE_INFINITY,r=null;for(const o of this.samples){if(o.y>n+.35)continue;const a=o.x-t,c=o.z-e,l=a*a+c*c;l<i&&l<=(Wt/2)**2&&(i=l,r=o.y+Xn)}return r}deltaU(t,e){let n=t-e;return n>.5&&(n-=1),n<-.5&&(n+=1),n}updateVegetation(t,e){var n,i;(n=this.vegetation)==null||n.update(t,e),(i=this.grass)==null||i.update(t,e)}updateSignOcclusion(t,e){const n=new T().subVectors(e,t),i=n.lengthSq();if(i<.001)return;const r=new T,o=new T;for(const a of this.cornerSigns){r.subVectors(a.center,t);const c=r.dot(n)/i;if(c<=0||c>=1){a.group.visible=!0;continue}o.copy(t).addScaledVector(n,c),a.group.visible=o.distanceTo(a.center)>1.8}}findOverpass(){const t=this.samples.map((o,a)=>({point:o,u:a/this.samples.length})).filter(({point:o})=>Math.hypot(o.x,o.z)<15);let e=Number.POSITIVE_INFINITY,n=0,i=0,r=0;for(let o=0;o<t.length;o+=1)for(let a=o+1;a<t.length;a+=1){const c=t[o],l=t[a];if(Math.abs(this.deltaU(c.u,l.u))<.1)continue;const h=Math.abs(c.point.y-l.point.y);if(h<4)continue;const u=Math.hypot(c.point.x-l.point.x,c.point.z-l.point.z);u<e&&(e=u,n=c.point.y>l.point.y?c.u:l.u,i=c.point.y>l.point.y?l.u:c.u,r=h)}r>0&&(this.overpass.highU=n,this.overpass.lowU=i,this.overpass.verticalClearance=r)}naturalTerrainHeightAt(t,e){const n=Math.sin(t*.011+e*.007)*3.6+Math.cos(e*.017-t*.005)*2.1+Math.sin((t+e)*.027)*.72,i=Math.sin(t*.0032+e*.0021)*5.4+Math.cos(e*.0027-t*.0018)*3.2,r=Math.sin(t*.21+e*.17)*.28+Math.cos(t*.31-e*.27)*.16+Math.sin(t*.083+e*.061)*.1;return-.32+n+i+r}terrainHeightAt(t,e){const n=this.naturalTerrainHeightAt(t,e);let i=Number.POSITIVE_INFINITY,r=0;for(const f of this.lowSamples){const d=f.x-t,p=f.z-e,v=d*d+p*p;v<i&&(i=v,r=f.y)}const o=Math.sqrt(i),a=Wt/2+3;let c=n;if(o<=a+45){const f=Lt.clamp((o-a)/45,0,1);c=Lt.lerp(r-.2,n,f)}let l=Number.POSITIVE_INFINITY,h=0;for(const f of this.elevatedSamples){const d=f.x-t,p=f.z-e,v=d*d+p*p;v<l&&(l=v,h=f.y)}const u=Math.sqrt(l);if(u<=a+45){const f=Lt.clamp((u-a)/45,0,1),d=h-2.8;c=Math.min(c,Lt.lerp(d,n,f))}return c}distanceToTrack(t,e){const n=Math.floor(t/this.distanceCellSize),i=Math.floor(e/this.distanceCellSize);let r=Number.POSITIVE_INFINITY;for(let o=-1;o<=1;o+=1)for(let a=-1;a<=1;a+=1){const c=this.distanceGrid.get(`${n+o},${i+a}`);if(c)for(const l of c){const h=l.x-t,u=l.z-e;r=Math.min(r,h*h+u*u)}}if(r<this.distanceCellSize*this.distanceCellSize)return Math.sqrt(r);for(const o of this.samples){const a=o.x-t,c=o.z-e;r=Math.min(r,a*a+c*c)}return Math.sqrt(r)}curvatureAt(t){const e=this.tangentAt(t-.002),n=this.tangentAt(t+.002),i=Math.atan2(e.x,e.z),r=Math.atan2(n.x,n.z);return Math.abs(Fx(r-i))}buildGround(){const t=Wx(),e=new Pc({vertexColors:!0,map:t,bumpMap:t,bumpScale:.16,side:Bt});e.onBeforeCompile=b=>{b.vertexShader=`varying vec3 vGroundWorld;
${b.vertexShader}`,b.vertexShader=b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGroundWorld = (modelMatrix * vec4(position, 1.0)).xyz;`),b.fragmentShader=`varying vec3 vGroundWorld;
      float groundHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float groundNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(groundHash(i), groundHash(i + vec2(1.0, 0.0)), f.x),
                   mix(groundHash(i + vec2(0.0, 1.0)), groundHash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
${b.fragmentShader}`,b.fragmentShader=b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float groundDistance = distance(cameraPosition, vGroundWorld);
        float groundDetailFade = 1.0 - smoothstep(35.0, 180.0, groundDistance);
        float groundBroad = groundNoise(vGroundWorld.xz * 0.32) - 0.5;
        float groundMedium = groundNoise(vGroundWorld.xz * 3.1) - 0.5;
        float groundFine = groundNoise(vGroundWorld.xz * 31.0) - 0.5;
        float groundMicro = groundNoise(vGroundWorld.xz * 117.0) - 0.5;
        float groundDetail = groundBroad * 0.20 + (groundMedium * 0.16 + groundFine * 0.13 + groundMicro * 0.07) * groundDetailFade;
        diffuseColor.rgb *= 1.0 + groundDetail;
        float dryPatch = smoothstep(0.57, 0.78, groundNoise(vGroundWorld.xz * 0.19));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.10, 1.02, 0.80), dryPatch * 0.22);`)},e.customProgramCacheKey=()=>"procedural-ground-detail-v1";const n=new ft,i=(b,S,E)=>{const A=Math.sin(S*.031)+Math.cos(E*.043)+Math.sin((S+E)*.017),M=Math.sin(S*.11+E*.07)*Math.cos(E*.09-S*.04),w=Math.sin(S*.37+E*.29)*Math.cos(E*.41-S*.23),L=Math.sin(S*1.17+E*.83)*Math.cos(E*1.31-S*.97),U=.88+A*.045+M*.035+w*.025+L*.012;n.setRGB(Lt.clamp(U*(.96+M*.04),.65,1),Lt.clamp(U*(1.02-M*.03),.65,1),Lt.clamp(U*(.9-M*.02),.65,1)),b.push(n.r,n.g,n.b)},r=220,o=1600,a=[],c=[],l=[],h=[];for(let b=0;b<=r;b+=1){const S=(b/r-.5)*o;for(let E=0;E<=r;E+=1){const A=(E/r-.5)*o;a.push(A,this.terrainHeightAt(A,S),S),c.push(A/5,S/5),i(l,A,S)}}for(let b=0;b<r;b+=1)for(let S=0;S<r;S+=1){const E=b*(r+1)+S,A=E+1,M=E+r+1,w=M+1;h.push(E,M,A,A,M,w)}const u=new Vt;u.setAttribute("position",new rt(a,3)),u.setAttribute("uv",new rt(c,2)),u.setAttribute("color",new rt(l,3)),u.setIndex(h),u.computeVertexNormals(),this.innerGroundGeometry=u;const f=new nt(u,e);f.receiveShadow=!0,this.group.add(f);const d=48,p=192,v=[],g=[],m=[],_=[];for(let b=0;b<=d;b+=1){const S=760+b/d*(Dx-760);for(let E=0;E<p;E+=1){const A=E/p*Math.PI*2,M=Math.cos(A)*S,w=Math.sin(A)*S;v.push(M,this.terrainHeightAt(M,w)-.04,w),g.push(M/5,w/5),i(m,M,w)}}for(let b=0;b<d;b+=1)for(let S=0;S<p;S+=1){const E=(S+1)%p,A=b*p+S,M=b*p+E,w=(b+1)*p+S,L=(b+1)*p+E;_.push(A,M,w,M,L,w)}const x=new Vt;x.setAttribute("position",new rt(v,3)),x.setAttribute("uv",new rt(g,2)),x.setAttribute("color",new rt(m,3)),x.setIndex(_),x.computeVertexNormals();const y=new nt(x,e);y.receiveShadow=!0,this.group.add(y)}buildRibbon(t,e,n,i,r=!1){const o=[],a=[],c=[];for(let u=0;u<=Ti;u+=1){const f=u/Ti,d=this.curve.getPointAt(f),p=this.curve.getTangentAt(f).normalize(),v=new T(-p.z,0,p.x).normalize(),g=d.clone().addScaledVector(v,t),m=g.clone().addScaledVector(v,e/2),_=g.clone().addScaledVector(v,-e/2);o.push(m.x,m.y+n,m.z,_.x,_.y+n,_.z);const x=f*this.length/7;if(a.push(0,x,1,x),u<Ti){const y=u*2,b=y+1,S=y+2,E=y+3;c.push(y,S,b,b,S,E)}}const l=new Vt;l.setAttribute("position",new rt(o,3)),l.setAttribute("uv",new rt(a,2)),l.setIndex(c),l.computeVertexNormals();const h=new nt(l,i);return h.receiveShadow=!0,h.castShadow=r,this.group.add(h),h}buildRibbonPatch(t,e,n,i,r,o){const c=[],l=[],h=[];for(let d=0;d<=18;d+=1){const p=Lt.lerp(t,e,d/18),v=this.curve.getPointAt(qs(p)),g=this.tangentAt(p),m=new T(-g.z,0,g.x).normalize(),_=v.clone().addScaledVector(m,n),x=_.clone().addScaledVector(m,i/2),y=_.clone().addScaledVector(m,-i/2);if(c.push(x.x,x.y+r,x.z,y.x,y.y+r,y.z),l.push(0,d/18*3,1,d/18*3),d<18){const b=d*2;h.push(b,b+2,b+1,b+1,b+2,b+3)}}const u=new Vt;u.setAttribute("position",new rt(c,3)),u.setAttribute("uv",new rt(l,2)),u.setIndex(h),u.computeVertexNormals();const f=new nt(u,o);f.receiveShadow=!0,this.group.add(f)}buildRoad(){const t=Hx(),e=new St({color:13158600,map:t,bumpMap:t,bumpScale:.018,roughness:.88,metalness:.02});this.buildRibbon(0,Wt,Xn,e,!0);const n=new St({color:15265264,roughness:.72});this.buildRibbon(Wt/2-.28,.16,.055,n),this.buildRibbon(-Wt/2+.28,.16,.055,n);const i=La(),r=new St({color:10134184,map:i,bumpMap:i,bumpScale:.025,emissive:4936796,emissiveIntensity:.32,roughness:.92,side:Bt});this.buildRibbon(0,Wt+.5,-.42,r,!0);const o=new St({color:9147031,map:i,bumpMap:i,bumpScale:.02,roughness:.9,side:Bt});this.buildRibbon(-4,.35,-.5,o,!0),this.buildRibbon(4,.35,-.5,o,!0)}buildRoadSides(){const t=new St({color:5857642,roughness:.9,side:Bt});for(const e of[-1,1]){const n=[],i=[];for(let a=0;a<=Ti;a+=1){const c=a/Ti,l=this.curve.getPointAt(c),h=this.curve.getTangentAt(c).normalize(),u=new T(-h.z,0,h.x).normalize(),f=l.clone().addScaledVector(u,e*(Wt/2+.05)),d=this.terrainHeightAt(f.x,f.z),v=l.y-d>1.1?f.y-.58:Math.min(f.y-.08,d+.02);if(n.push(f.x,f.y+.02,f.z,f.x,v,f.z),a<Ti){const g=a*2;i.push(g,g+1,g+2,g+1,g+3,g+2)}}const r=new Vt;r.setAttribute("position",new rt(n,3)),r.setIndex(i),r.computeVertexNormals();const o=new nt(r,t);o.receiveShadow=!0,o.castShadow=!0,this.group.add(o)}this.buildBridgeRailings()}addInstanced(t,e,n,i=!0,r){if(n.length===0)return;const o=new Ln(t,e,n.length);n.forEach((a,c)=>o.setMatrixAt(c,a)),r&&r.forEach((a,c)=>o.setColorAt(c,a)),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=i,o.receiveShadow=!0,o.computeBoundingSphere(),this.group.add(o)}buildRunoff(){const t=new St({map:Xx(),roughness:1,side:Bt}),e=new St({color:8750721,roughness:.95,side:Bt});[.07,.16,.31,.43,.57,.68,.82,.93].forEach((i,r)=>{if(this.curvatureAt(i)<.025||this.curve.getPointAt(i).y>1)return;this.tangentAt(i);const a=this.tangentAt(i-.003),c=this.tangentAt(i+.003),h=a.x*c.z-a.z*c.x>0?1:-1,u=13/this.length;this.buildRunoffPatch(i-u,i+u,h,r%3===0?e:t)})}buildTrackDetails(){this.buildCurbs(),this.buildRoadWear(),this.buildRunoff(),this.buildStartLine(),this.buildStartGate(),this.buildCornerSigns()}buildRunoffPatch(t,e,n,i){const a=[],c=[],l=[];for(let f=0;f<=28;f+=1){const d=f/28,p=Lt.lerp(t,e,d),v=this.curve.getPointAt(qs(p)),g=this.tangentAt(p),m=new T(-g.z,0,g.x).normalize(),_=Math.pow(Math.sin(Math.PI*d),.55),x=Ud(d*8,n*3.7,81)-.5,y=n*(Wt/2+.16),b=n*(Wt/2+.16+_*(5.2+x*2.4));for(let S=0;S<=4;S+=1){const E=S/4,A=Lt.lerp(y,b,E),M=v.x+m.x*A,w=v.z+m.z*A,L=this.terrainHeightAt(M,w),U=Lt.lerp(v.y+.012,L+.025,E*_);a.push(M,U,w),c.push(E,d*3)}if(f<28){const S=f*5,E=S+4+1;for(let A=0;A<4;A+=1)l.push(S+A,E+A,S+A+1,S+A+1,E+A,E+A+1)}}const h=new Vt;h.setAttribute("position",new rt(a,3)),h.setAttribute("uv",new rt(c,2)),h.setIndex(l),h.computeVertexNormals();const u=new nt(h,i);u.receiveShadow=!0,this.group.add(u)}buildRoadWear(){const t=new Ee({map:tu(),transparent:!0,opacity:.48,depthWrite:!1,side:Bt});[.055,.145,.275,.395,.515,.635,.765,.885].forEach((i,r)=>{const o=(5+r%3*5)/this.length;this.buildRibbonPatch(i-o,i+o,0,Wt-1.1,Xn+.009,t)});const n=new Ee({map:tu(),transparent:!0,opacity:.32,depthWrite:!1,side:Bt});for(const i of[.075,.29,.55,.79])for(let r=0;r<3;r+=1){const o=i+r*.0012;this.buildRibbonPatch(o-35e-5,o+35e-5,0,Wt-1.4,Xn+.012,n)}}buildCurbs(){const t=[],e=[],n=[],i=Array.from({length:Ke},(u,f)=>this.curvatureAt((f+.5)/Ke)>=.018),r=new Array(Ke+1).fill(0),o=i.findIndex(u=>!u);if(o<0)r.fill(1);else{const u=Array.from({length:Ke},(p,v)=>(o+1+v)%Ke),f=u.map(p=>i[p]);let d=0;for(;d<Ke;){for(;d<Ke&&!f[d];)d+=1;if(d>=Ke)break;const p=d;for(;d<Ke&&f[d];)d+=1;const g=d-1-p+1;if(g===1){r[u[p]]=1,r[u[p+1]]=1;continue}const m=Math.min(3,Math.max(1,Math.floor(g/2)));for(let _=0;_<=g;_+=1){const x=Math.min(_,g-_),y=Lt.clamp(x/m,0,1);r[u[p+_]]=y*y*(3-2*y)}}}r[Ke]=r[0];for(const u of[-1,1]){const f=t.length/3;for(let d=0;d<=Ke;d+=1){const p=d/Ke,v=this.curve.getPointAt(p),g=this.tangentAt(p),m=new T(-g.z,0,g.x).normalize(),_=r[d],x=u*(Wt/2-.03),y=u*(Wt/2+.82),b=v.clone().addScaledVector(m,x),S=v.clone().addScaledVector(m,y),E=v.clone().addScaledVector(m,x);E.y=v.y+Xn;const A=this.terrainHeightAt(b.x,b.z),M=this.terrainHeightAt(S.x,S.z),w=v.y-this.terrainHeightAt(v.x,v.z)>1.1,L=v.y+.075,U=w?v.y-.32:Math.min(v.y-.02,A+.01),z=w?v.y-.32:Math.min(v.y-.02,M+.01),F=E.clone().lerp(b,_),V=E.clone().lerp(S,_),G=Lt.lerp(E.y,L,_),j=Lt.lerp(E.y,U,_),X=Lt.lerp(E.y,z,_);t.push(F.x,G,F.z,V.x,G,V.z,V.x,X,V.z,F.x,j,F.z)}for(let d=0;d<Ke;d+=1){if(!i[d])continue;const p=f+d*4,v=p+4,g=d%2===0?e:n;g.push(p,p+1,v,p+1,v+1,v),g.push(p+1,p+2,v+1,p+2,v+2,v+1),g.push(p+3,p,v+3,p,v,v+3)}}const a=new Vt;a.setAttribute("position",new rt(t,3)),a.setIndex([...e,...n]),a.addGroup(0,e.length,0),a.addGroup(e.length,n.length,1),a.computeVertexNormals();const c=new St({color:13184821,roughness:.82,side:Bt}),l=new St({color:15856365,roughness:.82,side:Bt}),h=new nt(a,[c,l]);h.receiveShadow=!0,this.group.add(h)}buildStartLine(){const t=this.curve.getPointAt(0),e=this.tangentAt(0),n=new T(-e.z,0,e.x).normalize(),i=10,r=Wt/i,o=[],a=[];for(let l=0;l<2;l+=1)for(let h=0;h<i;h+=1){const u=(h-(i-1)/2)*r,f=(l-.5)*.42,d=t.clone().addScaledVector(n,u).addScaledVector(e,f),p=as(d,e,0,.065,new T(r,.035,.42));((l+h)%2===0?a:o).push(p)}const c=new te(1,1,1);this.addInstanced(c,new St({color:15856365,roughness:.8}),a,!1),this.addInstanced(c,new St({color:1513757,roughness:.8}),o,!1)}buildStartGate(){const t=this.curve.getPointAt(0),e=this.tangentAt(0);new T(-e.z,0,e.x).normalize();const n=new St({color:2438731,roughness:.58,metalness:.25}),i=new St({color:15047203,roughness:.5,metalness:.15}),r=[];for(const c of[-1,1])r.push(as(t,e,c*(Wt/2+1.4),3,new T(.65,6,.65)));const o=new te(1,1,1);this.addInstanced(o,n,r),this.addInstanced(o,n,[as(t,e,0,6.2,new T(Wt+4,.55,.65))]),this.addInstanced(o,i,[as(t,e,0,5.55,new T(Wt+2,1.35,.28))]);const a=new Ee({map:qx(),side:Bt});for(const c of[-1,1]){const l=new nt(new Me(Wt+1.6,1.15),a);l.position.copy(t).addScaledVector(e,c*.16),l.position.y=t.y+5.55,l.rotation.y=Math.atan2(e.x,e.z)+(c<0?Math.PI:0),this.group.add(l)}}buildCornerSigns(){const t=[];for(let a=0;a<160;a+=1){const c=a/160;t.push({u:c,value:this.curvatureAt(c)})}t.sort((a,c)=>c.value-a.value);const e=[];for(const a of t)if(a.value<.035||(e.every(c=>Math.abs(this.deltaU(c,a.u))>.045)&&e.push(a.u),e.length>=9))break;const n=new te(.18,2.7,.18),i=new te(2.5,1.15,.18),r=new St({color:3359061,roughness:.8}),o=new St({map:$x(),roughness:.65,side:Bt});for(const a of e){const c=this.curve.getPointAt(a),l=this.tangentAt(a),h=new T(-l.z,0,l.x).normalize(),u=this.tangentAt(a-.003),f=this.tangentAt(a+.003),p=u.x*f.z-u.z*f.x>0?-1:1,v=c.clone().addScaledVector(h,p*(Wt/2+3.2));v.y=c.y;const g=new Pe;g.position.copy(v),g.rotation.order="YXZ",g.rotation.y=Math.atan2(l.x,l.z),g.rotation.x=-Math.asin(Lt.clamp(l.y,-1,1));const m=new nt(n,r);m.position.y=1.35;const _=new nt(i,o);_.position.y=2.75;for(const x of[m,_])x.castShadow=!0,x.receiveShadow=!0,g.add(x);this.group.add(g),this.cornerSigns.push({group:g,center:v.clone().add(new T(0,2.2,0))})}}buildPitLane(){const n=[],i=[],r=[];for(let l=0;l<=36;l+=1){const h=l/36,u=h*.06,f=this.curve.getPointAt(u),d=this.tangentAt(u),p=new T(-d.z,0,d.x).normalize();for(let v=0;v<=4;v+=1){const g=v/4,m=15+(g-.5)*8,_=f.x+p.x*m,x=f.z+p.z*m;n.push(_,this.terrainHeightAt(_,x)+.035,x),i.push(g*2,h*8)}if(l<36){const v=l*5,g=v+4+1;for(let m=0;m<4;m+=1)r.push(v+m,g+m,v+m+1,v+m+1,g+m,g+m+1)}}const o=new Vt;o.setAttribute("position",new rt(n,3)),o.setAttribute("uv",new rt(i,2)),o.setIndex(r),o.computeVertexNormals();const a=new St({color:10921632,map:La(),roughness:.96,side:Bt}),c=new nt(o,a);c.receiveShadow=!0,this.group.add(c)}buildLandmarks(){this.buildPitLane();const t=new te(1,1,1),e=new St({color:10988976,roughness:.9}),n=new St({color:3359053,roughness:.72,metalness:.15}),i=new St({color:9422296,roughness:.22,metalness:.35}),r=new St({color:14251782,roughness:.65}),o=[12138038,15198692,14256936].map(x=>new St({color:x,roughness:.8})),a=[],c=[],l=[],h=[],u=[[],[],[]],f=[],d=(x,y,b,S,E,A,M,w,L=0)=>{const U=Pi(new T(b,S,E),0,new T(A,M,w),0,L);y.push(x.matrixWorld.clone().multiply(U))},p=(x,y,b)=>{const S=this.curve.getPointAt(x),E=this.tangentAt(x),A=new T(-E.z,0,E.x).normalize(),M=new Pe;return M.position.copy(S).addScaledVector(A,y*b),M.position.y=this.groundHeightAt(M.position.x,M.position.z),M.rotation.y=Math.atan2(E.x,E.z),M.updateMatrixWorld(!0),this.exclusionZones.push({x:M.position.x,z:M.position.z,radius:b+22}),M},v=p(.02,1,25);d(v,a,0,.25,0,12,.5,44),d(v,a,0,2.5,0,12,4.5,42),d(v,c,0,5,0,13,.35,44);for(const x of[-1,1]){d(v,h,x*6.15,4.35,0,.12,.35,42);for(let y=0;y<6;y+=1){const b=(y-2.5)*6.5;d(v,c,x*6.08,1.65,b,.14,2.7,5.2),d(v,l,x*6.16,3.85,b,.12,1,5.2)}}d(v,a,-13,.65,0,.5,1.3,44),d(v,h,-13,1.35,0,.58,.12,44),d(v,a,0,5.28,0,13.4,.28,45),d(v,h,0,5.48,0,13.7,.12,45);for(const x of[-1,1])for(let y=0;y<6;y+=1){const b=(y-2.5)*6.5;d(v,a,x*6.28,1.55,b-2.65,.22,3.1,.22),d(v,a,x*6.28,1.55,b+2.65,.22,3.1,.22),d(v,l,x*6.24,2,b,.14,2.1,4.8),d(v,c,x*6.34,.55,b,.16,.75,5),d(v,h,x*6.36,3.15,b,.18,.14,5.25)}d(v,a,-7.1,3.45,0,2,.18,44),d(v,c,-7.8,1.7,0,.14,3.4,44);for(let x=-20;x<=20;x+=4)d(v,c,-10,1.1,x,.12,2.2,.12),d(v,c,-10,1.85,x+2,.1,.1,4);for(const x of[-18,18])d(v,c,-8.5,4,x,.18,8,.18),d(v,l,-8.5,8.05,x,.65,.3,.65);const g=new nt(new Me(10,1.25),new Ee({map:Yx(),side:Bt}));g.position.set(6.38,4.3,0),g.rotation.y=Math.PI/2,v.add(g),this.group.add(v);const m=p(.88,-1,21);for(let x=0;x<4;x+=1){d(m,a,x*1.45,(.48+x*.42)/2,0,2.1,.48+x*.42,25);for(let y=0;y<12;y+=1)d(m,u[(x+y)%3],x*1.45,.62+x*.42,(y-5.5)*1.8,1.25,.18,.7),(x+y)%3!==0&&d(m,f,x*1.45,1.18+x*.42,(y-5.5)*1.8,.45,.8,.35)}d(m,c,2.2,5.1,0,9.5,.35,27,-.08);for(const x of[-11,11])for(const y of[-3.5,4.5])d(m,c,y,2.55,x,.22,5.1,.22);const _=p(.47,1,17);d(_,a,0,1.4,0,4.5,2.8,5.5),d(_,l,-2.28,1.8,0,.12,1,3.8),d(_,c,0,2.95,0,5.2,.3,6.2),this.addInstanced(t,e,a),this.addInstanced(t,n,c),this.addInstanced(t,i,l),this.addInstanced(t,r,h),o.forEach((x,y)=>this.addInstanced(t,x,u[y])),this.addInstanced(t,new St({color:8145466,roughness:.9}),f),this.buildTireBarriers(),this.buildFlags()}buildTireBarriers(){const t=new Mn(.58,.2,8,18);t.rotateX(Math.PI/2);const e=[new St({color:2106410,roughness:.95}),new St({color:11087410,roughness:.88}),new St({color:15264228,roughness:.88})],n=[[],[],[]];[.07,.16,.31,.43,.57,.68,.82,.93].forEach((r,o)=>{if(this.curvatureAt(r)<.02)return;const a=this.curve.getPointAt(r),c=this.tangentAt(r),l=new T(-c.z,0,c.x).normalize();for(const h of[-1,1]){const u=a.clone().addScaledVector(l,h*(Wt/2+2.6)),f=this.groundHeightAt(u.x,u.z);for(let d=0;d<3;d+=1){const p=new pe;p.position.set(u.x,f+.2+d*.38,u.z),p.rotation.y=Math.atan2(c.x,c.z),p.updateMatrix(),n[(o+d)%3].push(p.matrix.clone())}}}),e.forEach((r,o)=>this.addInstanced(t,r,n[o]))}buildFlags(){const t=new St({color:13358561,metalness:.65,roughness:.3}),e=[12138038,15856365,14256936].map(o=>new St({color:o,side:Bt,roughness:.75})),n=this.curve.getPointAt(0),i=this.tangentAt(0),r=new T(-i.z,0,i.x).normalize();for(const o of[-1,1]){const a=new nt(new we(.07,.09,3.2,8),t);a.position.copy(n).addScaledVector(r,o*(Wt/2+1.4)),a.position.y=n.y+7.4,this.group.add(a);const c=new nt(new Me(1.5,.85),e[o<0?0:2]);c.position.copy(a.position).addScaledVector(i,.78),c.position.y+=1.05,c.rotation.y=Math.atan2(i.x,i.z)+Math.PI/2,this.group.add(c)}}buildBridgeRailings(){const t=Ti,e=Wt/2+1.25,n=.82,i=.12,r=.14,o=[];for(let m=0;m<=t;m+=1){const _=m/t,x=this.curve.getPointAt(_),y=this.tangentAt(_),b=new T(-y.z,0,y.x).normalize(),S=this.terrainHeightAt(x.x,x.z),E=[-1,1].map(U=>{const z=x.clone().addScaledVector(b,U*e);return this.terrainHeightAt(z.x,z.z)}),A=Lt.smoothstep(x.y-S,.15,1.5),M=Lt.smoothstep(_,.673,.681)*(1-Lt.smoothstep(_,.9,.908)),w=Math.max(A,M),L=x.clone().addScaledVector(b,e);L.y=Lt.lerp(S,x.y,w)+n,o.push({point:x,tangent:y,normal:b,center:L,ground:S,sideGround:E,active:M>.001||A>.08})}const a=(m,_)=>{const x=m.sideGround[_===-1?0:1];return Math.max(m.center.y,x+n)},c=[],l=new te(1,1,1),h=new Set,u=(m,_)=>{const x=o[_];if(!x.active)return;const y=`${m}:${_%t}`;if(h.has(y))return;h.add(y);const b=x.point.clone().addScaledVector(x.normal,m*e),S=x.sideGround[m===-1?0:1],E=x.point.y-x.ground>.6,A=E?x.point.y-.35:S-.05,M=a(x,m)-r/2+.025,w=Math.max(.18,M-A),L=Pi(new T(b.x,A+w/2,b.z),Math.atan2(x.tangent.x,x.tangent.z),new T(.12,w,.12)),U=l.clone();if(U.applyMatrix4(L),c.push(U),E){const z=Wt/2+.25,F=x.point.y-.36,V=x.point.clone().addScaledVector(x.normal,m*z);V.y=F;const G=b.clone();G.y=F;const j=l.clone();j.applyMatrix4(Ox(V,G,.12)),c.push(j)}},f=m=>{const _=[],x=[],y=[],b=new Array(t+1).fill(-1);for(let E=0;E<=t;E+=1){const A=o[E];if(!A.active)continue;const M=A.normal.clone().multiplyScalar(m),w=A.point.clone().addScaledVector(M,e);w.y=a(A,m),b[E]=_.length/3;for(let L=0;L<4;L+=1){const U=(L===1||L===2?1:-1)*i/2,z=(L<2?1:-1)*r/2;_.push(w.x+M.x*U,w.y+z,w.z+M.z*U),x.push(E/t*24,L/4)}}for(let E=0;E<t;E+=1){const A=E+1;if(!o[E].active||!o[A].active)continue;const M=b[E],w=b[A];for(let L=0;L<4;L+=1){const U=(L+1)%4;y.push(M+L,w+L,M+U),y.push(M+U,w+L,w+U)}}for(let E=0;E<t;E+=1){const A=E+1;if(o[E].active&&!o[A].active&&b[E]>=0){const M=b[E];y.push(M,M+1,M+2,M,M+2,M+3),u(m,E)}else if(!o[E].active&&o[A].active&&b[A]>=0){const M=b[A];y.push(M,M+1,M+2,M,M+2,M+3),u(m,A)}o[E].active&&E%2===0&&u(m,E)}const S=new Vt;S.setAttribute("position",new rt(_,3)),S.setAttribute("uv",new rt(x,2)),S.setIndex(y),S.computeVertexNormals(),c.push(S)};f(1),f(-1),l.dispose();const d=new St({color:12107973,roughness:.65,metalness:.35,side:Bt}),p=c.map(m=>m.index?m.toNonIndexed():m),v=gi(p,!1);for(const m of p)m.dispose();for(const m of c)m.dispose();if(!v)return;v.computeBoundingSphere();const g=new nt(v,d);g.castShadow=!0,g.receiveShadow=!0,this.group.add(g)}buildBridgeSupports(){const t=[],e=[],n=[],i=this.samples.map((c,l)=>({u:l/this.samples.length,point:c})).filter((c,l)=>l%4===0);for(let c=0;c<64;c+=1){const l=c/64,h=this.curve.getPointAt(l),u=this.tangentAt(l),f=this.terrainHeightAt(h.x,h.z);if(h.y-f<2)continue;const d=new T(-u.z,0,u.x).normalize();for(const p of[-1,1]){const v=h.clone().addScaledVector(d,p*(Wt/2+1.5));if(i.some(({u:y,point:b})=>{if(Math.abs(this.deltaU(l,y))<.012)return!1;const S=v.x-b.x,E=v.z-b.z,A=S*S+E*E;return b.y<h.y-1.2?A<(Wt/2+3)**2:A<(Wt/2+1)**2&&Math.abs(b.y-h.y)<2}))continue;const m=this.terrainHeightAt(v.x,v.z),x=h.y-.48-m;x<.5||(t.push(Pi(new T(v.x,m+x/2,v.z),0,new T(1.1,x,1.1))),e.push(Pi(new T(v.x,m+.15,v.z),0,new T(1.8,.3,1.8))))}n.push(as(h,u,0,-.42,new T(Wt+2,.35,.55)))}for(let c=0;c<180;c+=1){const l=c/180,h=this.curve.getPointAt(l),u=this.tangentAt(l);h.y-this.terrainHeightAt(h.x,h.z)<1.5||n.push(as(h,u,0,-.52,new T(Wt+1,.22,.28)))}const r=new te(1,1,1),o=La(),a=new St({color:8358030,map:o,bumpMap:o,bumpScale:.025,roughness:.92});this.addInstanced(r,a,t),this.addInstanced(r,a,e),this.addInstanced(r,a,n)}async buildScenery(t){const e=Kn(42),n=(g,m)=>this.exclusionZones.some(_=>Math.hypot(g-_.x,m-_.z)<_.radius);await t("Drzewa i krzewy…"),this.vegetation=new fx(this.renderer,this,n),this.vegetation.buildTreesAndShrubs(),this.group.add(this.vegetation.group),await t("Trawa i roślinność…"),this.grass=new vx(this,n),this.grass.build(),this.group.add(this.grass.group),await t("Kamienie i kwiaty…");const i=kx(),r=Bx(),o=new St({color:14210252,map:r,bumpMap:r,bumpScale:.085,roughness:1}),a=[];for(let g=0;g<140;g+=1){let m=0,_=0,x=!1;for(let M=0;M<100;M+=1){const w=e()*Math.PI*2,L=80+e()*650;if(m=Math.cos(w)*L,_=Math.sin(w)*L,this.distanceToTrack(m,_)>Wt/2+6&&!n(m,_)){x=!0;break}}if(!x)continue;const y=this.terrainHeightAt(m,_),b=.28+e()*e()*2.6,S=b*(.75+e()*.65),E=b*(.65+e()*.65),A=b*(.75+e()*.65);a.push(Pi(new T(m,y+E*.18,_),e()*Math.PI*2,new T(S,E,A),(e()-.5)*.35,(e()-.5)*.35))}this.addInstanced(i,o,a);const c=Vx(),l=new St({color:4160821,roughness:.9,side:Bt}),h=new St({color:16777215,vertexColors:!0,roughness:.82,side:Bt}),u=[15911244,11037633,16052712].map(g=>new ft(g)),f=[],d=[],p=60+Math.floor(e()*31);let v=0;for(let g=0;g<p*30&&v<p;g+=1){const m=qs((g%p+e()*.8)/p),_=this.curve.getPointAt(m),x=this.tangentAt(m),y=new T(-x.z,0,x.x).normalize(),b=e()<.5?-1:1,S=Wt/2+2+e()*8,E=_.x+y.x*b*S,A=_.z+y.z*b*S;if(this.distanceToTrack(E,A)<Wt/2+1.5||n(E,A))continue;const M=.5+e()*.7,w=u[Math.floor(e()*u.length)],L=7+Math.floor(e()*10),U=[];let z=!0;for(let F=0;F<L;F+=1){let V=!1;for(let G=0;G<12;G+=1){const j=e()*Math.PI*2,X=Math.sqrt(e())*M,ct=E+Math.cos(j)*X,ut=A+Math.sin(j)*X;if(this.distanceToTrack(ct,ut)<Wt/2+1.5||n(ct,ut))continue;const gt=this.terrainHeightAt(ct,ut),Dt=.9+e()*.15,Yt=.8+e()*.45;U.push(Pi(new T(ct,gt,ut),e()*Math.PI*2,new T(Dt,Yt,Dt),(e()-.5)*.18,(e()-.5)*.18)),V=!0;break}if(!V){z=!1;break}}if(z){f.push(...U);for(let F=0;F<L;F+=1)d.push(w);v+=1}}this.addInstanced(c.stem,l,f,!1),this.addInstanced(c.petals,h,f,!1,d),await this.buildMountainSystem(t),await t("Chmury…"),this.buildClouds()}async buildMountainSystem(t){const e=new Ix(this);await e.build(t),this.group.add(e.group)}buildMountainsLegacy(){const t=[{inner:780,outer:1120,base:4,peak:25,seed:2.2,snow:0,haze:.06},{inner:1050,outer:1700,base:30,peak:220,seed:5.7,snow:.58,haze:.08},{inner:1600,outer:2300,base:40,peak:280,seed:9.1,snow:.85,haze:.16}],e=new ft(12109006);t.forEach((n,i)=>{const a=[],c=[],l=[],h=[],u=new ft,f=new ft,d=new ft(14541794);for(let m=0;m<=24;m+=1){const _=m/24,x=Lt.lerp(n.inner,n.outer,_);for(let y=0;y<=320;y+=1){const b=y/320*Math.PI*2,S=Math.cos(b)*x,E=Math.sin(b)*x,A=Ia(Math.cos(b)*2.4+n.seed,Math.sin(b)*2.4+n.seed,n.seed+i*3),M=Ia(S*.035,E*.035,n.seed+4),w=Ia(Math.cos(b)*8+n.seed,Math.sin(b)*8+n.seed,n.seed+8),L=1-Math.abs(A*2-1),U=Math.pow(Lt.clamp(A*1.35,0,1),1.6),F=Math.pow(Math.sin(Math.PI*_),.72)*(n.base+n.peak*(.06+U*.78+L*.12+M*.1+w*.08))*(.55+A*.75);a.push(S,this.naturalTerrainHeightAt(S,E)-.8+F,E),l.push(y/320*8,_*3);const V=Lt.clamp(F/(n.base+n.peak),0,1);f.setHSL(.56+M*.035,.09,.27+V*.22),u.copy(f),V<.22&&u.lerp(new ft(5465163),(1-V/.22)*.65);const G=Lt.smoothstep(V,.48,.8)*n.snow;u.lerp(d,G),u.lerp(e,n.haze+_*.05),c.push(u.r,u.g,u.b)}}for(let m=0;m<24;m+=1)for(let _=0;_<320;_+=1){const x=m*321+_,y=x+1,b=x+320+1,S=b+1;h.push(x,y,b,y,S,b)}const p=new Vt;p.setAttribute("position",new rt(a,3)),p.setAttribute("color",new rt(c,3)),p.setAttribute("uv",new rt(l,2)),p.setIndex(h),p.computeVertexNormals();const v=new Pc({vertexColors:!0,map:jx(),side:Bt}),g=new nt(p,v);g.receiveShadow=!1,this.group.add(g)})}buildClouds(){const t=Kn(731),e=new $n({map:sx(),transparent:!0,opacity:.38,depthWrite:!1,fog:!1});for(let n=0;n<14;n+=1){const i=n/14*Math.PI*2+t()*.25,r=450+t()*750,o=new Rn(e);o.position.set(Math.cos(i)*r,135+t()*85,Math.sin(i)*r),o.scale.set(120+t()*90,48+t()*32,1),this.group.add(o)}}}function xs(s){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury efektu");if(e.clearRect(0,0,128,128),s==="smoke"){const i=[[64,66,54,.48],[43,70,35,.28],[86,78,38,.24]];for(const[r,o,a,c]of i){const l=e.createRadialGradient(r,o,2,r,o,a);l.addColorStop(0,`rgba(176, 184, 194, ${c})`),l.addColorStop(.45,`rgba(128, 138, 150, ${c*.65})`),l.addColorStop(1,"rgba(80, 90, 102, 0)"),e.fillStyle=l,e.fillRect(0,0,128,128)}}else if(s==="ring"){const i=e.createRadialGradient(64,64,34,64,64,62);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.55,"rgba(255,255,255,0)"),i.addColorStop(.72,"rgba(255,255,255,0.85)"),i.addColorStop(.82,"rgba(255,255,255,0.28)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128)}else{const i=e.createRadialGradient(64,64,1,64,64,62);i.addColorStop(0,"rgba(255,255,255,0.98)"),i.addColorStop(.18,"rgba(255,244,190,0.82)"),i.addColorStop(.48,"rgba(255,190,70,0.30)"),i.addColorStop(1,"rgba(255,150,40,0)"),e.fillStyle=i,e.fillRect(0,0,128,128)}const n=new ie(t);return n.colorSpace=Xt,n}function Kx(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć efektu TURBO");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(224,248,255,0.98)"),e.addColorStop(.48,"rgba(96,181,255,0.65)"),e.addColorStop(1,"rgba(37,99,235,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new ie(s);return n.colorSpace=Xt,n}function Jx(){const s=new Me(.28,1.15,4,1);s.rotateX(Math.PI/2);const t=s.clone();t.rotateZ(Math.PI/2);for(const n of[s,t]){const i=n.getAttribute("uv"),r=new Float32Array(n.getAttribute("position").count*3);for(let o=0;o<i.count;o+=1){const a=i.getY(o),c=Math.sin(Math.PI*i.getX(o)),l=a*c;r[o*3]=l*.72,r[o*3+1]=l*.9,r[o*3+2]=l}n.setAttribute("color",new Te(r,3))}const e=gi([s,t],!1);if(s.dispose(),t.dispose(),!e)throw new Error("Nie można połączyć smugi TURBO");return e}function Qx(){const s=[[2.65,.035,.46],[1.9,.62,.66],[1.1,.98,.86],[.3,1.24,1.12],[-.45,1.3,1.48],[-1.25,1.08,1.22],[-2.05,.62,.86],[-3,.025,.52]],t=32,e=48,n=[],i=[],r=[],o=c=>{const l=c*(s.length-1),h=Math.min(s.length-2,Math.floor(l)),u=l-h,f=u*u*(3-2*u),d=s[h],p=s[h+1];return[Lt.lerp(d[0],p[0],f),Lt.lerp(d[1],p[1],f),Lt.lerp(d[2],p[2],f)]};for(let c=0;c<=t;c+=1){const l=c/t,[h,u,f]=o(l),d=.065,p=(f+d)*.5,v=Math.max(.015,(f-d)*.5);for(let g=0;g<=e;g+=1){const m=g/e*Math.PI*2;n.push(Math.cos(m)*u,p+Math.sin(m)*v,h),i.push(g/e,l)}}for(let c=0;c<t;c+=1)for(let l=0;l<e;l+=1){const h=c*(e+1)+l,u=h+e+1;r.push(h,u,h+1,u,u+1,h+1)}const a=new Vt;return a.setAttribute("position",new rt(n,3)),a.setAttribute("uv",new rt(i,2)),a.setIndex(r),a.computeVertexNormals(),a.computeBoundingSphere(),a}function ty(){return new Ae({uniforms:{uTime:{value:0},uOpacity:{value:.34},uReveal:{value:1},uColor:{value:new ft(12186623)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPosition;
      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorldPosition = world.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform float uReveal;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPosition;
      void main() {
        if (vUv.y > uReveal) discard;
        vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
        float facing = abs(dot(normalize(vNormalW), viewDirection));
        float fresnel = pow(1.0 - facing, 3.0);
        float flow = fract(vUv.y * 3.0 - uTime * 1.35 + vUv.x * 2.0);
        float streak = smoothstep(0.90, 1.0, 1.0 - abs(flow - 0.5) * 2.0);
        const float edgeBoost = 1.4;
        float alpha = (fresnel * 0.24 * edgeBoost + streak * 0.012) * uOpacity;
        if (uReveal < 0.999) {
          float edge = 1.0 - smoothstep(uReveal - 0.12, uReveal, vUv.y);
          alpha *= edge;
        }
        vec3 color = uColor * (0.48 + fresnel * 0.95 * edgeBoost + streak * 0.85);
        gl_FragColor = vec4(color, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:Bt,blending:Ge})}function ey(){return new Ae({uniforms:{uOpacity:{value:.72}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float fade = pow(max(0.0, 1.0 - vUv.y), 1.65);
        float core = 0.85 + 0.15 * sin(vUv.x * 3.14159265);
        vec3 color = mix(vec3(0.03, 0.35, 0.65), vec3(0.25, 0.85, 1.0), fade) * fade * core;
        gl_FragColor = vec4(color * 1.25, fade * uOpacity);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,side:Bt,blending:Ge})}function ny(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury wylotu");t.clearRect(0,0,128,128);const e=t.createLinearGradient(0,92,0,2);e.addColorStop(0,"rgba(255,248,210,0.72)"),e.addColorStop(.45,"rgba(103,232,249,0.24)"),e.addColorStop(1,"rgba(103,232,249,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(48,88),t.lineTo(80,88),t.lineTo(108,4),t.lineTo(20,4),t.closePath(),t.fill();const n=t.createRadialGradient(64,88,2,64,88,54);n.addColorStop(0,"rgba(255,255,240,0.95)"),n.addColorStop(.28,"rgba(255,238,170,0.58)"),n.addColorStop(1,"rgba(255,190,70,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new ie(s);return i.colorSpace=Xt,i}const iy=42,sy=.45,eu=4,nu=2,ry=.9,iu=.18,su=.35,oy=5,ay=1,ru=Xn+.025;function Ic(s){return(s%1+1)%1}function Dc(s,t,e){return Math.max(t,Math.min(e,s))}function xl(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ou(s="ERS"){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury skrzynki");const n=s==="TURBO",i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,n?"#bfdbfe":"#fde68a"),i.addColorStop(.45,n?"#60a5fa":"#fbbf24"),i.addColorStop(1,n?"#1d4ed8":"#d97706"),e.fillStyle=i,e.fillRect(0,0,256,256),e.fillStyle=n?"#172554":"#3f3a32";for(const[a,c]of[[0,0],[204,0],[0,204],[204,204]])e.fillRect(a,c,52,52),e.fillStyle="#f8fafc",e.fillRect(a+8,c+8,36,5),e.fillStyle=n?"#172554":"#3f3a32";if(e.fillStyle=n?"#eff6ff":"#422006",e.font="bold 54px sans-serif",e.textAlign="center",e.fillText(s,128,n?82:112),!n)e.font="bold 20px sans-serif",e.fillText("PIT / 07",128,148);else{e.strokeStyle="#ffffff",e.lineWidth=12,e.lineCap="round",e.lineJoin="round";for(const a of[154,184])e.beginPath(),e.moveTo(88,a+20),e.lineTo(128,a),e.lineTo(168,a+20),e.stroke();e.lineCap="butt"}if(!n){e.fillStyle="#fef3c7";for(let a=54;a<202;a+=24)e.fillRect(a,166,12,7)}const r=xl(7107);e.strokeStyle=n?"rgba(23, 37, 84, 0.28)":"rgba(66, 32, 6, 0.28)",e.lineWidth=1;for(let a=0;a<24;a+=1){const c=r()*256,l=r()*256;e.beginPath(),e.moveTo(c,l),e.lineTo(c+r()*18-9,l+r()*5),e.stroke()}const o=new ie(t);return o.colorSpace=Xt,o}function cy(){const r=new gr;r.moveTo(-.725+.16,-.725),r.lineTo(-.725+1.45-.16,-.725),r.quadraticCurveTo(-.725+1.45,-.725,-.725+1.45,-.725+.16),r.lineTo(-.725+1.45,-.725+1.45-.16),r.quadraticCurveTo(-.725+1.45,-.725+1.45,-.725+1.45-.16,-.725+1.45),r.lineTo(-.725+.16,-.725+1.45),r.quadraticCurveTo(-.725,-.725+1.45,-.725,-.725+1.45-.16),r.lineTo(-.725,-.725+.16),r.quadraticCurveTo(-.725,-.725,-.725+.16,-.725);const o=new Ps(r,{depth:1.35,steps:1,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2,curveSegments:3});o.center(),o.computeBoundingBox();const a=o.boundingBox;if(!a)throw new Error("Nie można zmierzyć skrzynki");const c=o.getAttribute("position"),l=o.getAttribute("uv"),h=new T,u=new T,f=new T,d=new T,p=new T,v=new T,g=a.max.x-a.min.x,m=a.max.y-a.min.y,_=a.max.z-a.min.z;for(let x=0;x<c.count;x+=3){h.fromBufferAttribute(c,x),u.fromBufferAttribute(c,x+1),f.fromBufferAttribute(c,x+2),d.subVectors(u,h),p.subVectors(f,h),v.crossVectors(d,p).normalize();const y=Math.abs(v.z)>.5;for(let b=0;b<3;b+=1){const S=x+b,E=c.getX(S),A=c.getY(S),M=c.getZ(S);let w=y||Math.abs(v.x)>Math.abs(v.y)?(E-a.min.x)/g:(A-a.min.y)/m;const L=y?(A-a.min.y)/m:(M-a.min.z)/_;y&&v.z<0&&(w=1-w),l.setXY(S,w,L)}}return l.needsUpdate=!0,o}function ly(){const s=[],t=(n,i)=>{const r=new te(...n);r.translate(...i),s.push(r)};for(const n of[-.7,.7])for(const i of[-.7,.7])for(const r of[-.7,.7])t([.18,.18,.18],[n,i,r]);for(const n of[-.38,.38])t([.28,.12,.09],[n,0,.79]),t([.28,.12,.09],[n,0,-.79]);t([1.25,.09,.1],[0,.73,0]),t([1.25,.09,.1],[0,-.73,0]);const e=gi(s,!1);for(const n of s)n.dispose();if(!e)throw new Error("Nie można połączyć okuć skrzynki");return e}function au(s="ERS"){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć poświaty skrzynki");const n=s==="TURBO",i=e.createRadialGradient(64,64,4,64,64,62);return i.addColorStop(0,n?"rgba(191, 219, 254, 0.78)":"rgba(253, 230, 138, 0.72)"),i.addColorStop(.35,n?"rgba(59, 130, 246, 0.34)":"rgba(251, 191, 36, 0.30)"),i.addColorStop(1,n?"rgba(37, 99, 235, 0)":"rgba(251, 191, 36, 0)"),e.fillStyle=i,e.fillRect(0,0,128,128),new ie(t)}function hy(){const s=[[.88,.018],[.58,.105],[.18,.17],[-.35,.155],[-.62,.09]],t=16,e=[],n=[],i=[];for(let c=0;c<s.length;c+=1){const[l,h]=s[c];for(let u=0;u<=t;u+=1){const f=u/t*Math.PI*2;e.push(Math.cos(f)*h,Math.sin(f)*h,l),n.push(u/t,c/(s.length-1))}}for(let c=0;c<s.length-1;c+=1)for(let l=0;l<t;l+=1){const h=c*(t+1)+l,u=h+t+1;i.push(h,u,h+1,u,u+1,h+1)}const r=new Vt;r.setAttribute("position",new rt(e,3)),r.setAttribute("uv",new rt(n,2)),r.setIndex(i),r.computeVertexNormals();const o=[r];for(const[c,l]of[[-1,0],[1,0],[0,-1],[0,1]]){const h=new te(.045,.2,.42);h.translate(c*.17,l*.17,-.34),o.push(h)}const a=gi(o,!1);for(const c of o)c.dispose();if(!a)throw new Error("Nie można połączyć geometry pocisku");return a}function uy(){const s=new Mn(.17,.022,6,20);return s.translate(0,0,.08),s}function dy(){const e=[],n=[],i=[];for(let o=0;o<=14;o+=1){const a=o/14,c=-.55-a*4,l=.14*(1-a)+.003;for(let h=0;h<=12;h+=1){const u=h/12*Math.PI*2;e.push(Math.cos(u)*l,Math.sin(u)*l,c),n.push(h/12,a)}}for(let o=0;o<14;o+=1)for(let a=0;a<12;a+=1){const c=o*13+a,l=c+12+1;i.push(c,l,c+1,l,l+1,c+1)}const r=new Vt;return r.setAttribute("position",new rt(e,3)),r.setAttribute("uv",new rt(n,2)),r.setIndex(i),r.computeVertexNormals(),r}function so(s,t,e){return(t.x-s.x)*(e.y-s.y)-(t.y-s.y)*(e.x-s.x)}function ro(s,t,e){return e.x>=Math.min(s.x,t.x)-1e-8&&e.x<=Math.max(s.x,t.x)+1e-8&&e.y>=Math.min(s.y,t.y)-1e-8&&e.y<=Math.max(s.y,t.y)+1e-8}function fy(s,t,e,n){const i=so(s,t,e),r=so(s,t,n),o=so(e,n,s),a=so(e,n,t);return!!((i>0&&r<0||i<0&&r>0)&&(o>0&&a<0||o<0&&a>0)||Math.abs(i)<1e-8&&ro(s,t,e)||Math.abs(r)<1e-8&&ro(s,t,n)||Math.abs(o)<1e-8&&ro(e,n,s)||Math.abs(a)<1e-8&&ro(e,n,t))}function oo(s,t,e){const n=e.x-t.x,i=e.y-t.y,r=n*n+i*i;if(r<1e-12)return Math.hypot(s.x-t.x,s.y-t.y);const o=Dc(((s.x-t.x)*n+(s.y-t.y)*i)/r,0,1);return Math.hypot(s.x-(t.x+n*o),s.y-(t.y+i*o))}function py(s,t,e,n){return fy(s,t,e,n)?0:Math.min(oo(s,e,n),oo(t,e,n),oo(e,s,t),oo(n,s,t))}function cu(s,t){let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n,n+=1){const r=t[i],o=t[n];if(r.y>s.y!=o.y>s.y){const a=(o.x-r.x)*(s.y-r.y)/(o.y-r.y)+r.x;s.x<a&&(e=!e)}}return e}function my(s,t,e,n){if(cu(s,n)||cu(t,n))return!0;for(let i=0,r=n.length-1;i<n.length;r=i,i+=1)if(py(s,t,n[r],n[i])<=e)return!0;return!1}function gy(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury oleju");t.clearRect(0,0,256,256);const e=t.createRadialGradient(112,104,8,128,128,126);e.addColorStop(0,"rgba(55, 65, 78, 0.98)"),e.addColorStop(.55,"rgba(40, 50, 62, 0.96)"),e.addColorStop(1,"rgba(28, 36, 46, 0.90)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=xl(90210);for(let r=0;r<34;r+=1){const o=n()*256,a=n()*256;t.strokeStyle=`rgba(145, 177, 195, ${.025+n()*.075})`,t.lineWidth=1+n()*4,t.beginPath(),t.ellipse(o,a,8+n()*40,1+n()*5,n()*Math.PI,0,Math.PI*2),t.stroke()}const i=new ie(s);return i.colorSpace=Xt,i}function lu(s,t,e,n){const r=[.42,.74,1],o=s.positionAt(t,e,ru),a=s.tangentAt(t);a.y=0,a.normalize();const c=new T(-a.z,0,a.x).normalize(),l=[0,0,0],h=[.5,.5],u=[],f=[],p=xl(n)()*Math.PI*2,v=3.5,g=2.05,m=(x,y)=>{const b=1+.17*Math.sin(x*3+p)+.1*Math.sin(x*7-p*.7)+.055*Math.cos(x*11+p*1.4);return{x:Math.cos(x)*v*b*y+.22*y,y:Math.sin(x)*g*(1+.1*Math.cos(x*5+p))*y}};for(let x=0;x<r.length;x+=1){const y=r[x];for(let b=0;b<64;b+=1){const S=b/64*Math.PI*2,E=m(S,y),A=s.positionAt(Ic(t+E.x/s.length),e+E.y,ru),M=new T(o.x+a.x*E.x+c.x*E.y,A.y,o.z+a.z*E.x+c.z*E.y);l.push(M.x-o.x,M.y-o.y,M.z-o.z),h.push(.5+.5*Math.cos(S)*y,.5+.5*Math.sin(S)*y),x===r.length-1&&f.push(E)}}for(let x=0;x<64;x+=1){const y=(x+1)%64;u.push(0,1+y,1+x)}for(let x=0;x<r.length-1;x+=1){const y=1+x*64,b=y+64;for(let S=0;S<64;S+=1){const E=(S+1)%64;u.push(y+S,y+E,b+S),u.push(y+E,b+E,b+S)}}const _=new Vt;return _.setAttribute("position",new rt(l,3)),_.setAttribute("uv",new rt(h,2)),_.setIndex(u),_.computeVertexNormals(),_.computeBoundingSphere(),{geometry:_,outline:f,center:o}}class vy{constructor(t,e,n,i,r=()=>{}){C(this,"boxes",[]);C(this,"projectiles",[]);C(this,"hazards",[]);C(this,"transformStates",new Map);C(this,"projectileForward",new T);C(this,"projectileDelta",new T);C(this,"oilTexture",gy());C(this,"boxGeometry",cy());C(this,"boxHardwareGeometry",ly());C(this,"boxEdgeGeometry",new vv(this.boxGeometry,25));C(this,"boxMaterial",new St({map:ou(),color:16777215,emissive:9584654,emissiveIntensity:.35,metalness:.3,roughness:.3,transparent:!0,opacity:.74}));C(this,"boxHardwareMaterial",new St({color:3621201,metalness:.82,roughness:.24}));C(this,"boxEdgeMaterial",new Tc({color:16708551,transparent:!0,opacity:.68}));C(this,"boxGlowGeometry",new Me(1,1));C(this,"boxGlowMaterial",new Ee({map:au(),transparent:!0,opacity:.34,depthWrite:!1,blending:Ge,side:Bt}));C(this,"turboBoxMaterial",new St({map:ou("TURBO"),color:16777215,emissive:1920728,emissiveIntensity:.48,metalness:.3,roughness:.3,transparent:!0,opacity:.82}));C(this,"turboBoxEdgeMaterial",new Tc({color:12573694,transparent:!0,opacity:.9}));C(this,"turboBoxGlowMaterial",new Ee({map:au("TURBO"),transparent:!0,opacity:.48,depthWrite:!1,blending:Ge,side:Bt}));C(this,"projectileGeometry",hy());C(this,"projectileMaterial",new St({color:1119773,emissive:132875,emissiveIntensity:.12,metalness:.78,roughness:.27}));C(this,"projectileRingGeometry",uy());C(this,"projectileRingMaterial",new St({color:16096779,emissive:9584654,emissiveIntensity:.12,metalness:.86,roughness:.2}));C(this,"projectileTrailGeometry",dy());C(this,"projectileTrailMaterial",ey());C(this,"projectileGlowTexture",xs("flash"));C(this,"projectileExhaustMaterial",new $n({map:this.projectileGlowTexture,color:6809849,transparent:!0,opacity:.52,depthWrite:!1,blending:Ge}));C(this,"muzzleFlashGeometry",new Me(1.35,1.35).rotateX(Math.PI/2));C(this,"muzzleFlashMaterial",new Ee({map:ny(),color:16777215,transparent:!0,opacity:.65,depthWrite:!1,blending:Ge,side:Bt}));C(this,"muzzleFlashes",[]);C(this,"projectileLights",[]);C(this,"projectileLightUsers",new Map);C(this,"hazardMaterial",new Ee({color:16777215,map:this.oilTexture,transparent:!1,opacity:1,depthWrite:!0,side:Bt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));C(this,"hazardGlossMaterial",new Wn({color:1120295,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.5,transparent:!0,opacity:.28,depthWrite:!1,side:Bt,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));this.scene=t,this.track=e,this.karts=n,this.onHit=i,this.onEvent=r,this.createBoxes();for(let o=0;o<eu;o+=1){const a=new Bv(6809849,0,8);a.visible=!0,this.scene.add(a),this.projectileLights.push(a)}for(let o=0;o<eu;o+=1){const a=new nt(this.muzzleFlashGeometry,this.muzzleFlashMaterial);a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,a.frustumCulled=!1,this.scene.add(a),this.muzzleFlashes.push({mesh:a,life:0,maxLife:.08})}}createProjectileMesh(){const t=new nt(this.projectileGeometry,this.projectileMaterial),e=new nt(this.projectileRingGeometry,this.projectileRingMaterial);e.castShadow=!1,e.receiveShadow=!1,t.add(e);const n=new Rn(this.projectileExhaustMaterial);n.position.set(0,0,-.72),n.scale.set(.22,.22,1),t.add(n);const i=new nt(this.projectileTrailGeometry,this.projectileTrailMaterial);return i.name="projectileTrail",i.castShadow=!1,i.receiveShadow=!1,i.renderOrder=4,t.add(i),t}createWarmupGroup(){const t=new Pe,e=this.createProjectileMesh();e.castShadow=!1,t.add(e);const n=new nt(this.muzzleFlashGeometry,this.muzzleFlashMaterial);n.position.set(-3,0,0),n.scale.set(.75,.75,1),t.add(n);const i=new nt(this.boxGeometry,this.boxMaterial);i.position.set(3,0,0),i.add(new nt(this.boxHardwareGeometry,this.boxHardwareMaterial)),i.add(new Ma(this.boxEdgeGeometry,this.boxEdgeMaterial)),t.add(i);const r=new nt(this.boxGlowGeometry,this.boxGlowMaterial);r.position.set(3,-1.1,0),r.rotation.x=-Math.PI/2,r.scale.set(5.5,5.5,1),t.add(r);const o=new nt(this.boxGeometry,this.turboBoxMaterial);o.position.set(-3,0,0),o.add(new nt(this.boxHardwareGeometry,this.boxHardwareMaterial)),o.add(new Ma(this.boxEdgeGeometry,this.turboBoxEdgeMaterial)),t.add(o);const a=new nt(this.boxGlowGeometry,this.turboBoxGlowMaterial);a.position.set(-3,-1.1,0),a.rotation.x=-Math.PI/2,a.scale.set(5.5,5.5,1),t.add(a);const{geometry:c,center:l}=lu(this.track,.055,0,1),h=new nt(c,this.hazardMaterial);h.position.copy(l),h.castShadow=!1,h.receiveShadow=!0,h.renderOrder=3;const u=c.clone(),f=new nt(u,this.hazardGlossMaterial);return f.position.set(0,.003,0),f.castShadow=!1,f.receiveShadow=!0,f.renderOrder=4,h.add(f),t.add(h),{group:t,place:d=>{var p;e.position.copy(d),h.position.copy(d).sub(l),(p=this.projectileLights[0])==null||p.position.copy(d)},setLightCount:d=>{this.projectileLights.forEach((p,v)=>{p.visible=v<d,p.intensity=v===0&&d>0?nu:0})},dispose:()=>{c.dispose(),u.dispose();for(const d of this.projectileLights)d.visible=!0,d.intensity=0}}}registerTransform(t){this.transformStates.set(t,{previousPosition:t.position.clone(),currentPosition:t.position.clone(),previousQuaternion:t.quaternion.clone(),currentQuaternion:t.quaternion.clone(),currentEuler:t.rotation.clone()})}beginTransform(t){const e=this.transformStates.get(t);e&&(e.previousPosition.copy(e.currentPosition),e.previousQuaternion.copy(e.currentQuaternion),t.rotation.copy(e.currentEuler))}endTransform(t){const e=this.transformStates.get(t);e&&(e.currentPosition.copy(t.position),e.currentQuaternion.copy(t.quaternion),e.currentEuler.copy(t.rotation))}previousPosition(t,e){const n=this.transformStates.get(t);return e.copy((n==null?void 0:n.previousPosition)??t.position)}interpolate(t){const e=Lt.clamp(t,0,1);for(const[n,i]of this.transformStates)n.position.lerpVectors(i.previousPosition,i.currentPosition,e),n.quaternion.slerpQuaternions(i.previousQuaternion,i.currentQuaternion,e);for(const n of this.projectiles)n.light.position.copy(n.mesh.position)}reset(){for(const t of this.muzzleFlashes)t.life=0,t.mesh.visible=!1;for(const t of this.projectiles)this.releaseProjectileLight(t.light),this.scene.remove(t.mesh),this.transformStates.delete(t.mesh);for(const t of this.hazards)this.scene.remove(t.mesh),this.transformStates.delete(t.mesh),this.disposeHazard(t.mesh);this.projectiles.length=0,this.hazards.length=0;for(const t of this.boxes)t.active=!0,t.respawnIn=0,t.spawnTime=0,t.pickupTime=0,t.pickupStartScale=1,t.mesh.scale.setScalar(1),t.glow.scale.set(5.5,5.5,1),t.mesh.visible=!0,t.glow.visible=!0,t.mesh.position.copy(this.track.positionAt(t.u,t.lane,1.15)),t.glow.position.copy(this.track.positionAt(t.u,t.lane,Xn+.025)),this.registerTransform(t.mesh);this.interpolate(1)}update(t,e){this.updateBoxes(t,e),this.updateProjectiles(t),this.updateHazards(t)}orientProjectile(t,e){const n=this.track.tangentAt(e);t.rotation.set(-Math.asin(Dc(n.y,-1,1)),Math.atan2(n.x,n.z),0,"YXZ")}fireMuzzleFlash(t){const e=this.muzzleFlashes.find(n=>n.life<=0)??this.muzzleFlashes[0];e&&(e.mesh.position.set(0,.85,2).applyQuaternion(t.group.quaternion).add(t.group.position),e.mesh.quaternion.copy(t.group.quaternion),e.mesh.scale.set(.75,.75,1),e.mesh.visible=!0,e.life=e.maxLife)}useItem(t){if(!t.item||t.finished||t.falling||t.fallen)return!1;const e=t.item;if(t.item=null,e==="shield")return t.activateShield(),this.onEvent(t,"shield"),!0;if(e==="turbo")return t.activateTurbo()?(this.onEvent(t,"turbo"),!0):(t.item=e,!1);if(e==="projectile"){const u=this.createProjectileMesh();u.position.copy(this.track.positionAt(t.u,t.lane,.85)),this.orientProjectile(u,t.u),u.castShadow=!1,u.visible=!1,this.registerTransform(u),this.fireMuzzleFlash(t);const f=this.acquireProjectileLight(u.position),d=u.getObjectByName("projectileTrail");if(!(d instanceof nt))throw new Error("Brak smugi pocisku");return this.scene.add(u),this.projectiles.push({mesh:u,trail:d,light:f,u:t.u,lane:t.lane,owner:t,life:3.5}),this.onEvent(t,"projectile"),!0}const n=Ic(t.u-oy/this.track.length),i=Dc(t.lane,-Wt/2+2.5,Wt/2-2.5),r=1e3+t.id*97+this.hazards.length*31,{geometry:o,outline:a,center:c}=lu(this.track,n,i,r),l=new nt(o,this.hazardMaterial);l.position.copy(c),l.castShadow=!1,l.receiveShadow=!0,l.renderOrder=3;const h=new nt(o.clone(),this.hazardGlossMaterial);return h.position.set(0,.003,0),h.castShadow=!1,h.receiveShadow=!0,h.renderOrder=4,l.add(h),this.registerTransform(l),this.scene.add(l),this.hazards.push({mesh:l,u:n,lane:i,owner:t,life:16,outline:a,contact:new Set}),this.onEvent(t,"hazard"),!0}createBoxes(){const t=[[.055,-4,"ERS"],[.055,4,"ERS"],[.14,0,"ERS"],[.22,-4,"ERS"],[.22,4,"ERS"],[.3,0,"ERS"],[.38,-4,"ERS"],[.38,4,"ERS"],[.46,0,"ERS"],[.54,-4,"ERS"],[.54,4,"ERS"],[.62,0,"ERS"],[.7,-4,"ERS"],[.7,4,"ERS"],[.78,0,"ERS"],[.86,-4,"ERS"],[.86,4,"ERS"],[.94,0,"ERS"],[.04,0,"TURBO"],[.176,-4,"TURBO"],[.238,4,"TURBO"],[.82,0,"TURBO"]];for(const[e,n,i]of t)this.addBox(e,n,i)}addBox(t,e,n){const i=n==="TURBO",r=new nt(this.boxGeometry,i?this.turboBoxMaterial:this.boxMaterial);r.position.copy(this.track.positionAt(t,e,1.15)),r.rotation.set(.2,.4,.1),r.castShadow=!0,r.receiveShadow=!0,this.registerTransform(r),r.add(new nt(this.boxHardwareGeometry,this.boxHardwareMaterial)),r.add(new Ma(this.boxEdgeGeometry,i?this.turboBoxEdgeMaterial:this.boxEdgeMaterial)),this.scene.add(r);const o=new nt(this.boxGlowGeometry,i?this.turboBoxGlowMaterial:this.boxGlowMaterial);o.position.copy(this.track.positionAt(t,e,Xn+.025)),o.rotation.x=-Math.PI/2,o.scale.set(5.5,5.5,1),o.renderOrder=2,this.scene.add(o),this.boxes.push({mesh:r,glow:o,kind:n,u:t,lane:e,active:!0,respawnIn:0,phase:Math.random()*Math.PI*2,spawnTime:0,pickupTime:0,pickupStartScale:1})}updateBoxes(t,e){for(const n of this.boxes){if(this.beginTransform(n.mesh),!n.active){if(n.respawnIn-=t,n.pickupTime>0){n.pickupTime=Math.max(0,n.pickupTime-t);const o=n.pickupTime/iu;n.mesh.scale.setScalar(Math.max(.001,n.pickupStartScale*o));const a=5.5*(1+(1-o)*.9);n.glow.scale.set(a,a,1),n.mesh.rotation.y+=t*10,n.pickupTime===0&&(n.mesh.visible=!1,n.glow.visible=!1),this.endTransform(n.mesh);continue}n.respawnIn<=0&&(n.active=!0,n.spawnTime=su,n.mesh.visible=!0,n.glow.visible=!0,n.mesh.scale.setScalar(.2),n.glow.scale.set(3.3,3.3,1),n.mesh.position.copy(this.track.positionAt(n.u,n.lane,1.15)),this.registerTransform(n.mesh)),this.endTransform(n.mesh);continue}if(n.spawnTime>0){n.spawnTime=Math.max(0,n.spawnTime-t);const o=1-n.spawnTime/su,c=.2+(1-Math.pow(1-o,3))*.8;n.mesh.scale.setScalar(c);const l=5.5*(.6+c*.4);n.glow.scale.set(l,l,1)}n.mesh.rotation.y+=t*1.8,n.mesh.rotation.x=Math.sin(e*2+n.phase)*.15;const i=1.15+Math.sin(e*3+n.phase)*.18;n.mesh.position.copy(this.track.positionAt(n.u,n.lane,i));const r=this.previousPosition(n.mesh,new T);for(const o of this.karts)if(!(o.item||o.finished||o.falling||o.fallen)&&$h(r,n.mesh.position,ry,o)){o.item=n.kind==="TURBO"?"turbo":this.randomItem(),this.onEvent(o,"pickup"),o.aiItemTimer=1.5+Math.random()*3,n.active=!1,n.respawnIn=5,n.spawnTime=0,n.pickupStartScale=Math.max(.001,n.mesh.scale.x),n.pickupTime=iu,this.registerTransform(n.mesh);break}this.endTransform(n.mesh)}}updateProjectiles(t){for(const e of this.muzzleFlashes){if(e.life<=0)continue;e.life=Math.max(0,e.life-t);const i=(1+(1-e.life/e.maxLife)*.35)*.75;e.mesh.scale.set(i,i,1),e.life===0&&(e.mesh.visible=!1)}for(let e=this.projectiles.length-1;e>=0;e-=1){const n=this.projectiles[e];if(this.beginTransform(n.mesh),n.life-=t,n.life<=0){this.removeProjectile(e);continue}const i=this.previousPosition(n.mesh,new T);n.u=Ic(n.u+iy*t/this.track.length),n.mesh.position.copy(this.track.positionAt(n.u,n.lane,.85)),n.light.position.copy(n.mesh.position),this.orientProjectile(n.mesh,n.u),this.projectileForward.set(0,0,1).applyQuaternion(n.owner.group.quaternion),this.projectileDelta.copy(n.mesh.position).sub(n.owner.group.position);const r=this.projectileDelta.dot(this.projectileForward),o=Math.max(0,r-2.65);n.mesh.visible=r>2.55,n.trail.visible=o>.08,n.trail.scale.z=Math.max(.001,Math.min(1,o/4.55));let a=!1;for(const c of this.karts)if(!(c===n.owner||c.finished||c.falling||c.fallen)&&$h(i,n.mesh.position,sy,c)){const l=i.clone().sub(c.group.position);l.y=0,l.lengthSq()<.001&&l.copy(i).sub(n.mesh.position),l.y=0,l.lengthSq()<.001?l.set(0,0,1):l.normalize();const h=l.clone().applyQuaternion(c.group.quaternion.clone().invert()),u=h.z,f=h.x,d=Math.min(1,Math.abs(u)),p=new T(Math.sign(f||1)*.9*(1-d),0,Math.sign(u||1)*2*d),v=c.group.position.clone().add(p.applyQuaternion(c.group.quaternion));v.y=c.group.position.y+.6,this.onHit(c,n.owner,"projectile",v),a=!0;break}a?this.removeProjectile(e):this.endTransform(n.mesh)}}updateHazards(t){for(let e=this.hazards.length-1;e>=0;e-=1){const n=this.hazards[e];if(n.life-=t,n.life<=0){this.removeHazard(e);continue}const i=new Set;for(const r of this.karts)r===n.owner||r.finished||r.falling||r.fallen||this.isKartOverHazard(r,n)&&(i.add(r.id),!n.contact.has(r.id)&&(n.contact.add(r.id),this.onHit(r,n.owner,"hazard")));for(const r of n.contact)i.has(r)||n.contact.delete(r)}}isKartOverHazard(t,e){const n=this.track.positionAt(e.u,e.lane,0),i=this.track.tangentAt(e.u);i.y=0,i.normalize();const r=new T(-i.z,0,i.x).normalize(),o=t.getCollisionPosition(!0,new T),a=t.getCollisionPosition(!1,new T),c=t.getCollisionQuaternion(!0,new Ne),l=t.getCollisionQuaternion(!1,new Ne),h=(u,f)=>{const d=u.clone().sub(n);return d.y=0,f.x=d.dot(i),f.y=d.dot(r),f};for(const u of[-1.15,0,1.15]){const f=new T(0,0,u).applyQuaternion(c),d=new T(0,0,u).applyQuaternion(l),p=o.clone().add(f),v=a.clone().add(d);if(Math.abs((p.y+v.y)*.5-n.y)>2)continue;const g=h(p,{x:0,y:0}),m=h(v,{x:0,y:0});if(my(g,m,ay,e.outline))return!0}return!1}randomItem(){const t=Math.random();return t<.45?"projectile":t<.8?"hazard":"shield"}acquireProjectileLight(t){let e=this.projectileLights.find(n=>(this.projectileLightUsers.get(n)??0)===0);return e??(e=this.projectileLights[0]),e.position.copy(t),e.intensity=nu,e.visible=!0,this.projectileLightUsers.set(e,(this.projectileLightUsers.get(e)??0)+1),e}releaseProjectileLight(t){const e=Math.max(0,(this.projectileLightUsers.get(t)??1)-1);e===0?(this.projectileLightUsers.delete(t),t.intensity=0):this.projectileLightUsers.set(t,e)}removeProjectile(t){const e=this.projectiles[t];this.releaseProjectileLight(e.light),this.scene.remove(e.mesh),this.transformStates.delete(e.mesh),this.projectiles.splice(t,1)}removeHazard(t){const e=this.hazards[t];this.scene.remove(e.mesh),this.transformStates.delete(e.mesh),this.disposeHazard(e.mesh),this.hazards.splice(t,1)}disposeHazard(t){t.traverse(e=>{e instanceof nt&&e.geometry.dispose()})}}class xy{constructor(t){C(this,"geometry",new we(.002,.006,1,6,1,!0));C(this,"material",new Ae({vertexShader:`
      varying vec2 vUv;
      varying vec3 vSparkColor;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING_COLOR
          vSparkColor = instanceColor;
        #else
          vSparkColor = vec3(1.0);
        #endif
        vec4 localPosition = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          localPosition = instanceMatrix * localPosition;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * localPosition;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vSparkColor;
      void main() {
        // Cylinder UV y is one at the leading tip and zero at the tail.
        // The bright tip and transparent tail read as a spark, not a stick.
        float along = pow(clamp(vUv.y, 0.0, 1.0), 1.65);
        vec3 color = vSparkColor * (0.65 + along * 1.35);
        gl_FragColor = vec4(color, along * 0.82);
      }
    `,transparent:!0,depthWrite:!1,blending:Ge,side:Bt}));C(this,"sparkMesh");C(this,"sparks",[]);C(this,"flashes",[]);C(this,"smoke",[]);C(this,"flashTexture",xs("flash"));C(this,"smokeTexture",xs("smoke"));C(this,"up",new T(0,1,0));C(this,"direction",new T);C(this,"matrix",new re);C(this,"quaternion",new Ne);C(this,"scale",new T);C(this,"color",new ft);C(this,"cursor",0);C(this,"flashCursor",0);C(this,"smokeCursor",0);C(this,"seed",20903);this.sparkMesh=new Ln(this.geometry,this.material,40),this.sparkMesh.instanceMatrix.setUsage(ci),this.sparkMesh.frustumCulled=!1,this.sparkMesh.castShadow=!1,this.sparkMesh.receiveShadow=!1;for(let e=0;e<40;e+=1)this.sparks.push({position:new T,velocity:new T,life:0,maxLife:1,width:1,length:1}),this.sparkMesh.setColorAt(e,new ft(0,0,0)),this.writeSpark(e);t.add(this.sparkMesh);for(let e=0;e<2;e+=1){const n=new $n({map:this.flashTexture,color:16774084,transparent:!0,opacity:.2,depthWrite:!1,blending:Ge}),i=new Rn(n);i.visible=!1,i.frustumCulled=!1,t.add(i),this.flashes.push({sprite:i,life:0,maxLife:1,scale:1})}for(let e=0;e<4;e+=1){const n=new $n({map:this.smokeTexture,color:9081758,transparent:!0,opacity:.2,depthWrite:!1}),i=new Rn(n);i.visible=!1,i.frustumCulled=!1,t.add(i),this.smoke.push({sprite:i,velocity:new T,life:0,maxLife:1,scale:1})}}random(){this.seed|=0,this.seed=this.seed+1831565813|0;let t=Math.imul(this.seed^this.seed>>>15,1|this.seed);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}writeSpark(t){const e=this.sparks[t];if(e.life<=0)this.matrix.makeScale(0,0,0),this.color.setRGB(0,0,0);else{this.direction.copy(e.velocity).normalize(),this.quaternion.setFromUnitVectors(this.up,this.direction);const n=e.life/e.maxLife;this.scale.set(e.width*(.35+n*.65),e.length*(.45+n*.55),e.width*(.35+n*.65)),this.matrix.compose(e.position,this.quaternion,this.scale);const i=Math.min(1,n*1.35)*.92;this.color.setRGB(i,i*.58,i*.14)}this.sparkMesh.setMatrixAt(t,this.matrix),this.sparkMesh.setColorAt(t,this.color)}createWarmupMesh(){const t=new Ln(this.geometry,this.material,1);return t.setColorAt(0,new ft(1,1,1)),t.frustumCulled=!1,t}createWarmupFlashMesh(){const t=new Pe;for(const e of this.flashes){const n=new Rn(e.sprite.material);n.scale.set(1,1,1),t.add(n)}for(const e of this.smoke){const n=new Rn(e.sprite.material);n.scale.set(1,1,1),t.add(n)}return t}burst(t,e,n,i=1){const r=Lt.clamp(n,0,1);if(r<=.01)return;const o=r>=.55?Math.min(40,28+Math.floor(r*12)):Math.min(24,8+Math.floor(r*20)),a=new T(-e.z,0,e.x).normalize();for(let c=0;c<o;c+=1){const l=this.cursor;this.cursor=(this.cursor+1)%this.sparks.length;const h=this.sparks[l],u=.22+r*.25+this.random()*.07;h.life=u,h.maxLife=u,h.width=.65+r*.35+this.random()*.18,h.length=.28+r*.48+this.random()*.2,h.position.copy(t),h.position.addScaledVector(e,(this.random()-.5)*1.1),h.position.addScaledVector(a,(this.random()-.5)*1.7),h.position.y+=(.45+this.random()*.55)*i;const f=this.random()<.5?-1:1;h.velocity.copy(e).multiplyScalar(f*(.6+r*3.2)),h.velocity.addScaledVector(a,(this.random()-.5)*(2.4+r*5)),h.velocity.y=.8+r*2.8+this.random()*1.8,this.writeSpark(l)}if(r>=.25){const c=this.flashes[this.flashCursor];this.flashCursor=(this.flashCursor+1)%this.flashes.length,c.life=.1+r*.07,c.maxLife=c.life,c.scale=.65+r*.85,c.sprite.position.copy(t).addScaledVector(e,.18),c.sprite.position.y+=.65*i,c.sprite.scale.set(c.scale,c.scale,1),c.sprite.material.opacity=.52,c.sprite.visible=!0}if(r>=.35){const c=this.smoke[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%this.smoke.length,c.life=.8,c.maxLife=.8,c.scale=.85+r*.55,c.sprite.position.copy(t).addScaledVector(e,.15),c.sprite.position.y+=.55*i,c.velocity.copy(e).multiplyScalar(.35),c.velocity.y=.45+this.random()*.25,c.sprite.scale.set(c.scale,c.scale*.8,1),c.sprite.material.opacity=.58,c.sprite.visible=!0}this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}update(t){for(const e of this.flashes){if(e.life<=0)continue;e.life=Math.max(0,e.life-t);const n=e.life/e.maxLife,i=e.scale*(1+(1-n)*.65);e.sprite.scale.set(i,i,1),e.sprite.material.opacity=.52*n*n,e.life===0&&(e.sprite.visible=!1)}for(const e of this.smoke){if(e.life<=0)continue;e.life=Math.max(0,e.life-t);const n=e.life/e.maxLife;e.sprite.position.addScaledVector(e.velocity,t),e.velocity.y+=.18*t;const i=e.scale*(1+(1-n)*1.35);e.sprite.scale.set(i,i*.82,1),e.sprite.material.opacity=.58*n,e.life===0&&(e.sprite.visible=!1)}for(let e=0;e<this.sparks.length;e+=1){const n=this.sparks[e];n.life<=0||(n.life=Math.max(0,n.life-t),n.velocity.y-=9*t,n.position.addScaledVector(n.velocity,t),this.writeSpark(e))}this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}reset(){for(let t=0;t<this.sparks.length;t+=1)this.sparks[t].life=0,this.writeSpark(t);for(const t of this.flashes)t.life=0,t.sprite.visible=!1;for(const t of this.smoke)t.life=0,t.sprite.visible=!1;this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0),this.cursor=0,this.flashCursor=0,this.smokeCursor=0,this.seed=20903}}const ao=2,Ei=400,Ys=6,yy=2,_y=.4,hu=.32,Ai=72,co=.9,My=.35;function uu(s,t,e){return Math.max(t,Math.min(e,s))}function cs(s,t){return t*Math.min(1,Math.max(0,s)/yy)}function wy(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury dymu opon");t.clearRect(0,0,128,128);const e=[[35,43,36,.68],[79,45,34,.62],[53,78,40,.66],[96,82,27,.52],[25,88,25,.48],[70,103,25,.44]];for(const[i,r,o,a]of e){const c=t.createRadialGradient(i,r,1,i,r,o);c.addColorStop(0,`rgba(255,255,255,${a})`),c.addColorStop(.42,`rgba(255,255,255,${a})`),c.addColorStop(.72,`rgba(255,255,255,${a*.32})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(i-o,r-o,o*2,o*2)}const n=new ie(s);return n.colorSpace=Xt,n}class Sy{constructor(t){C(this,"ribbonPositions",new Float32Array(ao*Ei*4*3));C(this,"ribbonAlphas",new Float32Array(ao*Ei*4));C(this,"ribbonPositionAttribute",new Te(this.ribbonPositions,3));C(this,"ribbonAlphaAttribute",new Te(this.ribbonAlphas,1));C(this,"ribbonGeometry",new Vt);C(this,"ribbonMaterial",new Ae({vertexShader:`
      attribute float aAlpha;
      varying float vAlpha;
      void main() {
        vAlpha = aAlpha;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying float vAlpha;
      void main() {
        if (vAlpha < 0.001) discard;
        gl_FragColor = vec4(0.012, 0.014, 0.016, vAlpha);
      }
    `,transparent:!0,depthWrite:!1,side:Bt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));C(this,"marksMesh");C(this,"ribbonSegments",[[],[]]);C(this,"ribbonEdges",[null,null]);C(this,"ribbonCursors",[0,0]);C(this,"lastWheelPositions",[null,null]);C(this,"lastSmokePositions",[null,null]);C(this,"puffPositions",new Float32Array(Ai*3));C(this,"puffSizes",new Float32Array(Ai));C(this,"puffAlphas",new Float32Array(Ai));C(this,"puffRotations",new Float32Array(Ai));C(this,"puffPositionAttribute",new Te(this.puffPositions,3));C(this,"puffSizeAttribute",new Te(this.puffSizes,1));C(this,"puffAlphaAttribute",new Te(this.puffAlphas,1));C(this,"puffRotationAttribute",new Te(this.puffRotations,1));C(this,"puffGeometry",new Vt);C(this,"puffMaterial",new Ae({uniforms:{uMap:{value:wy()},uColor:{value:new ft(12172996)},uScale:{value:600}},vertexShader:`
      attribute float aSize;
      attribute float aAlpha;
      attribute float aRotation;
      uniform float uScale;
      varying float vAlpha;
      varying float vRotation;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = min(256.0, aSize * uScale / max(0.1, -mvPosition.z));
        vAlpha = aAlpha;
        vRotation = aRotation;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uColor;
      varying float vAlpha;
      varying float vRotation;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float c = cos(vRotation);
        float s = sin(vRotation);
        p = mat2(c, -s, s, c) * p;
        vec2 uv = p + 0.5;
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
        float alpha = texture2D(uMap, uv).a * vAlpha;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(uColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0}));C(this,"puffsMesh");C(this,"puffs",[]);C(this,"puffCursor",0);C(this,"seed",20903);this.ribbonPositionAttribute.setUsage(ci),this.ribbonAlphaAttribute.setUsage(ci),this.ribbonGeometry.setAttribute("position",this.ribbonPositionAttribute),this.ribbonGeometry.setAttribute("aAlpha",this.ribbonAlphaAttribute);const e=[];for(let n=0;n<ao;n+=1)for(let i=0;i<Ei;i+=1){const r=(n*Ei+i)*4;e.push(r,r+1,r+2,r+2,r+1,r+3),this.ribbonSegments[n].push({active:!1,rearLife:0,frontLife:0,rearAlpha:0,frontAlpha:0})}this.ribbonGeometry.setIndex(e),this.marksMesh=new nt(this.ribbonGeometry,this.ribbonMaterial),this.marksMesh.frustumCulled=!1,this.marksMesh.renderOrder=1,t.add(this.marksMesh),this.puffPositionAttribute.setUsage(ci),this.puffSizeAttribute.setUsage(ci),this.puffAlphaAttribute.setUsage(ci),this.puffRotationAttribute.setUsage(ci),this.puffGeometry.setAttribute("position",this.puffPositionAttribute),this.puffGeometry.setAttribute("aSize",this.puffSizeAttribute),this.puffGeometry.setAttribute("aAlpha",this.puffAlphaAttribute),this.puffGeometry.setAttribute("aRotation",this.puffRotationAttribute),this.puffsMesh=new zh(this.puffGeometry,this.puffMaterial),this.puffsMesh.frustumCulled=!1,this.puffsMesh.renderOrder=0,t.add(this.puffsMesh);for(let n=0;n<Ai;n+=1)this.puffs.push({position:new T,velocity:new T,life:0,maxLife:co,size:1,rotation:0})}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223|0,(this.seed>>>0)/4294967296}createWarmupGroup(){const t=new Pe,e=new nt(this.ribbonGeometry,this.ribbonMaterial);e.frustumCulled=!1;const n=new zh(this.puffGeometry,this.puffMaterial);return n.frustumCulled=!1,t.add(e,n),t}reset(){for(const t of this.ribbonSegments)for(const e of t)e.active=!1,e.rearLife=0,e.frontLife=0;this.ribbonEdges[0]=null,this.ribbonEdges[1]=null,this.ribbonCursors[0]=0,this.ribbonCursors[1]=0,this.lastWheelPositions[0]=null,this.lastWheelPositions[1]=null,this.lastSmokePositions[0]=null,this.lastSmokePositions[1]=null,this.ribbonAlphas.fill(0),this.ribbonAlphaAttribute.needsUpdate=!0;for(const t of this.puffs)t.life=0;this.puffAlphas.fill(0),this.puffSizes.fill(0),this.puffAlphaAttribute.needsUpdate=!0,this.puffSizeAttribute.needsUpdate=!0,this.puffCursor=0}writeRibbonVertex(t,e,n,i,r){const o=(t*Ei+e)*4+n;this.ribbonPositions[o*3]=i.x,this.ribbonPositions[o*3+1]=i.y,this.ribbonPositions[o*3+2]=i.z,this.ribbonAlphas[o]=r}addRibbonSegment(t,e,n,i){const r=this.ribbonEdges[t];if(!r)return;const o=new T(-n.z,0,n.x).normalize().multiplyScalar(hu/2),a=e.clone().sub(o),c=e.clone().add(o),l=this.ribbonCursors[t],h=this.ribbonSegments[t][l];h.active=!0,h.rearLife=r.life,h.frontLife=Ys,h.rearAlpha=r.alpha,h.frontAlpha=i,this.writeRibbonVertex(t,l,0,r.left,cs(r.life,r.alpha)),this.writeRibbonVertex(t,l,1,r.right,cs(r.life,r.alpha)),this.writeRibbonVertex(t,l,2,a,cs(Ys,i)),this.writeRibbonVertex(t,l,3,c,cs(Ys,i)),r.center.copy(e),r.left.copy(a),r.right.copy(c),r.life=Ys,r.alpha=i,this.ribbonCursors[t]=(l+1)%Ei,this.ribbonPositionAttribute.needsUpdate=!0,this.ribbonAlphaAttribute.needsUpdate=!0}startRibbonEdge(t,e,n,i){const r=n.clone().normalize().multiplyScalar(hu/2);this.ribbonEdges[t]={center:e.clone(),left:e.clone().sub(r),right:e.clone().add(r),life:Ys,alpha:i}}spawnPuff(t){const e=this.puffCursor,n=this.puffs[e];this.puffCursor=(e+1)%Ai;const i=this.random()*Math.PI*2,r=this.random()*.25;n.position.copy(t),n.position.x+=Math.cos(i)*r,n.position.z+=Math.sin(i)*r,n.position.y+=.12+this.random()*.08,n.velocity.set((this.random()-.5)*.12,.6,(this.random()-.5)*.12),n.life=co,n.maxLife=co,n.size=.85+this.random()*.3,n.rotation=this.random()*Math.PI*2,this.puffPositions[e*3]=n.position.x,this.puffPositions[e*3+1]=n.position.y,this.puffPositions[e*3+2]=n.position.z,this.puffSizes[e]=.5*n.size,this.puffAlphas[e]=0,this.puffRotations[e]=n.rotation,this.puffPositionAttribute.needsUpdate=!0,this.puffSizeAttribute.needsUpdate=!0,this.puffAlphaAttribute.needsUpdate=!0,this.puffRotationAttribute.needsUpdate=!0}update(t){for(const i of this.ribbonEdges)i&&(i.life=Math.max(0,i.life-t));for(let i=0;i<ao;i+=1){const r=this.ribbonSegments[i];for(let o=0;o<r.length;o+=1){const a=r[o];if(!a.active)continue;a.rearLife=Math.max(0,a.rearLife-t),a.frontLife=Math.max(0,a.frontLife-t);const c=cs(a.rearLife,a.rearAlpha),l=cs(a.frontLife,a.frontAlpha),h=(i*Ei+o)*4;this.ribbonAlphas[h]=c,this.ribbonAlphas[h+1]=c,this.ribbonAlphas[h+2]=l,this.ribbonAlphas[h+3]=l,a.rearLife<=0&&a.frontLife<=0&&(a.active=!1)}}this.ribbonAlphaAttribute.needsUpdate=!0;const e=Math.min(typeof window>"u"?1:window.devicePixelRatio||1,2),n=typeof window>"u"?720:window.innerHeight;this.puffMaterial.uniforms.uScale.value=n*e/(2*Math.tan(Math.PI/6));for(let i=0;i<Ai;i+=1){const r=this.puffs[i];if(r.life<=0){this.puffAlphas[i]=0,this.puffSizes[i]=0;continue}if(r.life=Math.max(0,r.life-t),r.life<=0){this.puffAlphas[i]=0,this.puffSizes[i]=0;continue}const o=r.life/r.maxLife,a=1-o;r.position.addScaledVector(r.velocity,t),r.velocity.y=Math.max(0,r.velocity.y-.6/co*t),r.velocity.x*=Math.exp(-2*t),r.velocity.z*=Math.exp(-2*t);const c=(.5+1.9*a)*r.size,h=.16*Math.min(1,a/.08)*Math.pow(o,.8);this.puffPositions[i*3]=r.position.x,this.puffPositions[i*3+1]=r.position.y,this.puffPositions[i*3+2]=r.position.z,this.puffSizes[i]=c,this.puffAlphas[i]=h,this.puffRotations[i]=r.rotation}this.puffPositionAttribute.needsUpdate=!0,this.puffSizeAttribute.needsUpdate=!0,this.puffAlphaAttribute.needsUpdate=!0,this.puffRotationAttribute.needsUpdate=!0}emit(t,e){if(t.falling||t.fallen||t.finished||Math.hypot(t.speed,t.w)<3){this.ribbonEdges[0]=null,this.ribbonEdges[1]=null,this.lastWheelPositions[0]=null,this.lastWheelPositions[1]=null,this.lastSmokePositions[0]=null,this.lastSmokePositions[1]=null;return}const n=Math.abs(t.slipAngle);if(!(n>8*Math.PI/180||t.handbrake)){this.ribbonEdges[0]=null,this.ribbonEdges[1]=null,this.lastWheelPositions[0]=null,this.lastWheelPositions[1]=null,this.lastSmokePositions[0]=null,this.lastSmokePositions[1]=null;return}const r=uu((n-8*Math.PI/180)/(32*Math.PI/180),0,1),o=uu(.25+r*.3+(t.handbrake?.05:0),.25,.55);t.group.updateMatrixWorld(!0);const a=new T(1,0,0).transformDirection(t.group.matrixWorld);a.y=0,a.normalize();for(let c=0;c<2;c+=1){const l=c===0?-1:1,h=new T(l*1.15,.035,-1.05).applyMatrix4(t.group.matrixWorld),u=h.clone();if(u.y+=.1,!this.ribbonEdges[c])this.startRibbonEdge(c,u,a,o),this.lastWheelPositions[c]=h.clone();else{const d=this.lastWheelPositions[c];if(d&&d.distanceTo(h)>=_y){const p=h.clone().sub(d);p.y=0,p.lengthSq()>1e-6&&(p.normalize(),this.addRibbonSegment(c,u,p,o),this.lastWheelPositions[c]=h.clone())}}const f=this.lastSmokePositions[c];f?f.distanceTo(h)>=My&&(this.spawnPuff(h),this.lastSmokePositions[c]=h.clone()):this.lastSmokePositions[c]=h.clone()}}}const $s=new T;function cn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;$s.copy(t),$s[n]=0,$s.normalize();const l=.5*o/(o+a),h=1-$s.angleTo(s)/c;return Math.sign($s[e])===1?h*l:a/(o+a)+l+l*(1-h)}class by extends te{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new T,c=new T,l=new T(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new T,v=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=cn(p,c,"z","y",r,n),f[m+1]=1-cn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-cn(p,c,"z","y",r,n),f[m+1]=1-cn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-cn(p,c,"x","z",r,t),f[m+1]=cn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[m+0]=1-cn(p,c,"x","z",r,t),f[m+1]=1-cn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[m+0]=1-cn(p,c,"x","y",r,t),f[m+1]=1-cn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=cn(p,c,"x","y",r,t),f[m+1]=1-cn(p,c,"y","x",r,e);break}}}class Uc{constructor(){C(this,"batches",new Map)}add(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const o=new Ne().setFromEuler(new dn(i[0],i[1],i[2])),a=new re().compose(new T(...n),o,new T(...r));this.addMatrix(t,e,a)}addMatrix(t,e,n){const i=e.uuid,r=this.batches.get(i)??{material:e,parts:[]};r.parts.push({geometry:t,matrix:n.clone()}),this.batches.set(i,r)}finalize(){const t=new Pe;for(const{material:e,parts:n}of this.batches.values()){const i=n.map(({geometry:a,matrix:c})=>{const l=a.index?a.toNonIndexed():a.clone();l.applyMatrix4(c);for(const h of Object.keys(l.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&l.deleteAttribute(h);if(l.getAttribute("normal")||l.computeVertexNormals(),!l.getAttribute("uv")){const h=l.getAttribute("position").count;l.setAttribute("uv",new rt(new Float32Array(h*2),2))}return l}),r=gi(i,!1);for(const a of i)a.dispose();if(!r)continue;r.computeBoundingSphere();const o=new nt(r,e);o.castShadow=!e.transparent,o.receiveShadow=!0,t.add(o)}return t}}function pi(s,t){return Math.sign(s)*Math.pow(Math.abs(s),t)}function du(s,t){const e=[],n=(i,r,o)=>i+(r-i)*o;for(let i=0;i<s.length-1;i+=1){const r=s[i],o=s[i+1];for(let a=0;a<t;a+=1){const c=a/t;e.push({z:n(r.z,o.z,c),width:n(r.width,o.width,c),bottomWidth:n(r.bottomWidth??r.width,o.bottomWidth??o.width,c),bottom:n(r.bottom,o.bottom,c),top:n(r.top,o.top,c),exponent:n(r.exponent??3.2,o.exponent??3.2,c)})}}return e.push(s[s.length-1]),e}function Da(s,t=20,e,n){const i=[],r=[],o=[],a=s[0].z,c=s[s.length-1].z;for(let v=0;v<s.length;v+=1){const g=s[v],m=g.exponent??3.2,_=(g.bottom+g.top)/2,x=(g.top-g.bottom)/2;for(let y=0;y<t;y+=1){const b=y/t*Math.PI*2,S=pi(Math.sin(b),2/m),E=g.bottomWidth??g.width,A=S<0?1-(1-E/g.width)*-S:1,M=g.width*A*pi(Math.cos(b),2/m),w=_+x*S;i.push(M,w,g.z),r.push(y/t,(g.z-a)/(c-a))}}for(let v=0;v<s.length-1;v+=1){const g=(s[v].z+s[v+1].z)/2;for(let m=0;m<t;m+=1){const _=(m+1)%t;if(e&&g>e.startZ&&g<e.endZ){const E=(m+.5)/t*Math.PI*2-Math.PI/2;if(Math.abs(Math.atan2(Math.sin(E),Math.cos(E)))<e.halfAngle)continue}if(n&&g>n.startZ&&g<n.endZ){const E=(m+.5)/t*Math.PI*2,A=n.side>0?0:Math.PI;if(Math.abs(Math.atan2(Math.sin(E-A),Math.cos(E-A)))<n.halfAngle)continue}const x=v*t+m,y=v*t+_,b=(v+1)*t+m,S=(v+1)*t+_;o.push(x,y,b,y,S,b)}}const l=i.length/3,h=s[0];i.push(0,(h.bottom+h.top)/2,h.z),r.push(.5,.5);for(let v=0;v<t;v+=1)o.push(l,(v+1)%t,v);const u=i.length/3,f=s[s.length-1];i.push(0,(f.bottom+f.top)/2,f.z),r.push(.5,.5);const d=(s.length-1)*t;for(let v=0;v<t;v+=1)o.push(u,d+v,d+(v+1)%t);const p=new Vt;return p.setAttribute("position",new rt(i,3)),p.setAttribute("uv",new rt(r,2)),p.setIndex(o),p.computeVertexNormals(),p}function Ty(s,t,e,n){const i=[],r=[],o=[],a=e/2;for(let l=0;l<s.length;l+=1){const h=s[l],u=h.exponent??3.2,f=(h.bottom+h.top)/2,d=(h.top-h.bottom)/2,p=h.bottomWidth??h.width;for(const v of[-1,1]){const g=t+v*a,m=pi(Math.sin(g),2/u),_=m<0?1-(1-p/h.width)*-m:1,x=h.width*_*pi(Math.cos(g),2/u),y=f+d*m;i.push(x*1.006,f+(y-f)*1.006,h.z),r.push(v<0?0:1,l/(s.length-1))}}for(let l=0;l<s.length-1;l+=1){const h=(s[l].z+s[l+1].z)/2;if(n&&h>n.startZ&&h<n.endZ&&Math.abs(Math.cos(t))>.65)continue;const u=l*2,f=u+1,d=u+2,p=u+3;o.push(u,f,d,f,p,d)}const c=new Vt;return c.setAttribute("position",new rt(i,3)),c.setAttribute("uv",new rt(r,2)),c.setIndex(o),c.computeVertexNormals(),c}function Ft(s,t,e,n=.06,i=2){return new by(s,t,e,i,n)}function js(s,t,e){const n=new gr;n.moveTo(-t/2,0),n.quadraticCurveTo(0,e,t/2,0),n.quadraticCurveTo(0,-e*.38,-t/2,0);const i=new Ps(n,{depth:s,steps:1,bevelEnabled:!1,curveSegments:8});return i.rotateY(-Math.PI/2),i.translate(s/2,0,0),i}function fu(s,t){const e=new gr;e.moveTo(s[0][0],s[0][1]);for(const i of s.slice(1))e.lineTo(i[0],i[1]);e.closePath();const n=new Ps(e,{depth:t,steps:1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});return n.rotateY(-Math.PI/2),n.translate(t/2,0,0),n}function pu(s){const t=[],e=[],n=[],c=(h,u)=>{const f=.86*h*pi(Math.cos(u),.82),d=.38*h*pi(Math.sin(u),.82),p=Math.PI/2+f,v=Math.PI/2-d,g=Math.sin(v);let m=-s*Math.cos(p)*g*.94,_=s*Math.cos(v),x=s*Math.sin(p)*g*1.04;const y=Math.max(0,x/s),b=Math.max(0,-_/s),S=y*b;return m*=1-.1*y*(1-.1*b),_-=s*.18*S,x*=1+.42*S,[m,_,x]};t.push(...c(0,0)),e.push(.5,.5);for(let h=1;h<=10;h+=1){const u=h/10;for(let f=0;f<40;f+=1){const d=f/40*Math.PI*2;t.push(...c(u,d)),e.push(.5+.5*u*Math.cos(d),.5+.5*u*Math.sin(d))}}for(let h=0;h<40;h+=1)n.push(0,1+h,1+(h+1)%40);for(let h=1;h<10;h+=1){const u=1+(h-1)*40,f=1+h*40;for(let d=0;d<40;d+=1){const p=(d+1)%40;n.push(u+d,f+d,f+p),n.push(u+d,f+p,u+p)}}const l=new Vt;return l.setAttribute("position",new rt(t,3)),l.setAttribute("uv",new rt(e,2)),l.setIndex(n),l.computeVertexNormals(),l}function Ey(s){const t=[];for(let i=0;i<64;i+=1){const r=i/64*Math.PI*2,o=.86*pi(Math.cos(r),.82),a=.38*pi(Math.sin(r),.82),c=Math.PI/2+o,l=Math.PI/2-a,h=Math.sin(l);let u=-s*Math.cos(c)*h*.94,f=s*Math.cos(l),d=s*Math.sin(c)*h*1.04;const p=Math.max(0,d/s),v=Math.max(0,-f/s),g=p*v;u*=1-.1*p*(1-.1*v),f-=s*.18*g,d*=1+.42*g,t.push([u,f,d])}return nr(t,.005,!0,64)}function Ay(s){const t=new tn(s,40,24),e=t.getAttribute("position");for(let n=0;n<e.count;n+=1){const i=e.getX(n),r=e.getY(n),o=e.getZ(n),a=Math.max(0,o/s),c=Math.max(0,-o/s),l=Math.max(0,-r/s),h=a*l;e.setXYZ(n,i*(1-.1*a)*(1-.1*l)*(1-.1*c*l),r*(1-.08*l)-s*.18*h-s*.05*c*l,o*(1+.42*h)*(1-.04*c))}return t.computeVertexNormals(),t}function He(s,t,e,n,i,r=8){const o=new T(...t),a=new T(...e),c=a.clone().sub(o),l=c.length(),h=new we(n,n,l,r,1,!1),u=new Ne().setFromUnitVectors(new T(0,1,0),c.normalize()),f=new re().compose(o.add(a).multiplyScalar(.5),u,new T(1,1,1));s.addMatrix(h,i,f)}function Cy(s,t,e,n,i,r){const[o,a,c]=t,l=.035,h=.065;s.add(Ft(e+l*2,l,h,.01,1),i,[o,a+n/2,c]),s.add(Ft(e+l*2,l,h,.01,1),i,[o,a-n/2,c]),s.add(Ft(l,n,h,.01,1),i,[o-e/2,a,c]),s.add(Ft(l,n,h,.01,1),i,[o+e/2,a,c]),s.add(new Me(e-.025,n-.025),r,[o,a,c-.018])}function Ry(s,t,e,n,i,r,o){const[a,c,l]=t,h=.032,u=a+i*.012,f=a-i*.105;s.add(new Me(e-.02,n-.02),o,[f,c,l],[0,i*Math.PI/2,0]),s.add(Ft(.105,.018,e,.005,1),o,[a-i*.05,c+n/2,l]),s.add(Ft(.105,.018,e,.005,1),o,[a-i*.05,c-n/2,l]),s.add(Ft(.105,n,.018,.005,1),o,[a-i*.05,c,l-e/2]),s.add(Ft(.105,n,.018,.005,1),o,[a-i*.05,c,l+e/2]),s.add(Ft(.04,h,e+h*2,.008,1),r,[u,c+n/2,l]),s.add(Ft(.04,h,e+h*2,.008,1),r,[u,c-n/2,l]),s.add(Ft(.04,n,h,.008,1),r,[u,c,l-e/2]),s.add(Ft(.04,n,h,.008,1),r,[u,c,l+e/2])}function Py(s,t,e,n,i,r,o){const[a,c,l]=t,h=.026,u=.035,f=l+i*u/2;s.add(new Me(e,n),o,[a,c,l+i*(u+.003)],[0,0,0]),s.add(Ft(e+h*2,h,u,.008,1),r,[a,c+n/2,f]),s.add(Ft(e+h*2,h,u,.008,1),r,[a,c-n/2,f]),s.add(Ft(h,n,u,.008,1),r,[a-e/2,c,f]),s.add(Ft(h,n,u,.008,1),r,[a+e/2,c,f])}function nr(s,t,e=!1,n=40){const i=new ol(s.map(r=>new T(...r)),e,"centripetal");return new ul(i,n,t,6,e)}const ir=[7,11,23,42],Ly=[[[1.15,.14,!1],[1.99,.14,!1],[1.32,.04,!0],[1.82,.04,!0],[.08,.1,!1]],[[1.3,.22,!1],[1.58,.06,!0],[.12,.12,!1],[2.75,.08,!0]],[[1.05,.07,!1],[1.57,.07,!1],[2.09,.07,!1],[1.31,.035,!0],[1.83,.035,!0],[.08,.14,!1]],[[1.57,.26,!1],[1.3,.045,!0],[1.84,.045,!0],[.08,.12,!1],[.28,.05,!0]]];function Ho(s,t){const e=[{base:t,secondary:16054267,accent:16756768,sponsor:"APEX",number:ir[0]},{base:t,secondary:16773590,accent:2106411,sponsor:"VOLT",number:ir[1]},{base:t,secondary:15267295,accent:12186730,sponsor:"NORD",number:ir[2]},{base:t,secondary:2106411,accent:16774358,sponsor:"NOVA",number:ir[3]}];return e[s]??e[0]}function di(s){return`#${s.toString(16).padStart(6,"0")}`}function Iy(s,t){const e=Ho(t,s),n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć malowania pojazdu");let r=1200+t*977;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);i.fillStyle=di(e.base),i.fillRect(0,0,512,512);const a=[[[92,26],[164,26],[0,18],[494,18]],[[104,32],[300,28],[410,14]],[[72,14],[128,14],[184,14],[310,28]],[[120,34],[0,18],[494,18]]],c=[[[134,6],[206,6],[24,5],[483,5]],[[190,8],[370,6]],[[100,6],[156,6],[212,6],[336,6]],[[164,8],[230,8],[38,6],[466,6]]];i.fillStyle=di(e.secondary);for(const[h,u]of a[t%4])i.fillRect(h,0,u,512);i.fillStyle=di(e.accent);for(const[h,u]of c[t%4])i.fillRect(h,0,u,512);i.strokeStyle="rgba(10,18,25,0.16)",i.lineWidth=1.5;for(const h of[92,286,446])i.beginPath(),i.moveTo(0,h),i.lineTo(512,h),i.stroke();for(let h=24;h<512;h+=48)i.fillStyle="rgba(225,235,240,0.42)",i.beginPath(),i.arc(h,292,2.2,0,Math.PI*2),i.fill();for(let h=0;h<20;h+=1){i.strokeStyle=`rgba(235,240,235,${.015+o()*.025})`,i.lineWidth=.6+o();const u=o()*512,f=o()*512;i.beginPath(),i.moveTo(u,f),i.lineTo(u+8+o()*28,f+o()*3),i.stroke()}i.fillStyle="rgba(15,22,28,0.72)",i.font="bold 42px sans-serif",i.textAlign="center",i.fillText(e.sponsor,256,270),i.font="bold 15px sans-serif",i.fillText("PROCEDURAL RACING",256,294);const l=new ie(n);return l.colorSpace=Xt,l.anisotropy=8,l}function Dy(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć mapy nierówności");t.fillStyle="#808080",t.fillRect(0,0,256,256);let e=8128;for(let i=0;i<1800;i+=1){e=e*1664525+1013904223>>>0;const r=120+e%16;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(e%256,(e>>>8)%256,1,1)}t.strokeStyle="#4c4c4c",t.lineWidth=2;for(const i of[52,128,204])t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+3),t.stroke();t.fillStyle="#c8c8c8";for(let i=18;i<256;i+=32)for(const r of[52,128,204])t.beginPath(),t.arc(i,r,2,0,Math.PI*2),t.fill();const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.repeat.set(2,3),n}function Uy(s,t){const e=Ho(s,t),n=document.createElement("canvas");n.width=512,n.height=128;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć napisu sponsora");i.clearRect(0,0,512,128),i.fillStyle=di(e.secondary),i.font="bold 68px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e.sponsor,256,58),i.fillStyle=di(e.accent),i.font="bold 18px sans-serif",i.fillText("RACE SYSTEMS",256,105);const r=new ie(n);return r.colorSpace=Xt,r.anisotropy=8,r}function zy(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury brudu");t.clearRect(0,0,256,128);let e=4421;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296);for(let r=0;r<420;r+=1)t.fillStyle=`rgba(70, 52, 34, ${.025+n()*.12})`,t.beginPath(),t.ellipse(n()*256,35+n()*93,1+n()*8,1+n()*4,n()*Math.PI,0,Math.PI*2),t.fill();const i=new ie(s);return i.colorSpace=Xt,i}function Ny(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury gumy");t.fillStyle="#1b1d20",t.fillRect(0,0,256,256);let e=991;for(let i=0;i<12e3;i+=1){e=e*1664525+1013904223>>>0;const r=20+e%24;t.fillStyle=`rgb(${r},${r+1},${r+2})`,t.fillRect(e%256,(e>>>8)%256,1,1)}t.strokeStyle="rgba(5,7,9,0.65)",t.lineWidth=3;for(let i=18;i<256;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+7),t.stroke();t.strokeStyle="rgba(105,110,112,0.16)",t.lineWidth=1;for(let i=22;i<256;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+7),t.stroke();const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.repeat.set(3,2),n.colorSpace=Xt,n.anisotropy=8,n}function Fy(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kombinezonu");t.fillStyle="#a0a0a0",t.fillRect(0,0,128,128);let e=771;for(let i=0;i<5e3;i+=1){e=e*1664525+1013904223>>>0;const r=125+e%70;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(e%128,(e>>>8)%128,1,1)}const n=new ie(s);return n.wrapS=me,n.wrapT=me,n.repeat.set(3,3),n}function Oy(s,t){const e=Ho(s,t),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć malowania kasku");i.fillStyle=di(e.secondary),i.fillRect(0,0,256,256),i.fillStyle=di(e.base),i.beginPath(),i.moveTo(0,40),i.lineTo(256,0),i.lineTo(256,62),i.lineTo(0,102),i.closePath(),i.fill(),i.fillStyle=di(e.accent),i.fillRect(0,154,256,18),i.fillStyle="rgba(20,28,36,0.75)",i.font="bold 24px sans-serif",i.textAlign="center",i.fillText(e.sponsor,128,210);const r=new ie(n);return r.colorSpace=Xt,r.anisotropy=8,r}function By(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć numeru pojazdu");e.clearRect(0,0,256,256),e.fillStyle="#f8fafc",e.beginPath(),e.arc(128,128,112,0,Math.PI*2),e.fill(),e.strokeStyle="#111827",e.lineWidth=10,e.stroke(),e.fillStyle="#111827",e.font="bold 154px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(ir[s]??s+1),128,137);const n=new ie(t);return n.colorSpace=Xt,n.anisotropy=4,n}function ky(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury carbon");t.fillStyle="#20262d",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let i=0;i<128;i+=8){const r=(i/8+n/8)%2===0;t.fillStyle=r?"#2b333c":"#171d24",t.fillRect(i,n,8,8),t.strokeStyle=r?"rgba(190,210,225,0.12)":"rgba(0,0,0,0.22)",t.lineWidth=1,t.beginPath(),t.moveTo(i+1,n+4),t.lineTo(i+7,n+4),t.stroke()}const e=new ie(s);return e.wrapS=me,e.wrapT=me,e.repeat.set(5,5),e.colorSpace=Xt,e.anisotropy=4,e}function Gy(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć etykiety opony");t.clearRect(0,0,512,512),t.translate(256,256),t.fillStyle="#d9dee3",t.font="bold 29px sans-serif",t.textAlign="center",t.textBaseline="middle";const e="RACE  •  SLICK  •  RACE  •  SLICK  •  ";for(let i=0;i<8;i+=1)t.save(),t.rotate(i/8*Math.PI*2),t.translate(0,-190),t.fillText(e.slice(i*4,i*4+4),0,0),t.restore();t.strokeStyle="rgba(220,226,230,0.55)",t.lineWidth=3,t.beginPath(),t.arc(0,0,218,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,157,0,Math.PI*2),t.stroke();const n=new ie(s);return n.colorSpace=Xt,n.anisotropy=8,n}function Vy(s,t,e,n){const i=new Uc,r=t/2,o=[new Q(s*.58,-r),new Q(s*.86,-r),new Q(s*.96,-r+.025),new Q(s,-r+.075),new Q(s,r-.075),new Q(s*.96,r-.025),new Q(s*.86,r),new Q(s*.58,r)],a=new Go(o,40);a.rotateZ(Math.PI/2),i.add(a,n.rubber);const c=new we(s*.58,s*.58,t*.92,32,1,!0);c.rotateZ(Math.PI/2),i.add(c,n.darkMetal);const l=e*(r+.012),h=new Mn(s*.58,.012,8,40);h.rotateY(Math.PI/2),i.add(h,n.rim,[l+e*.025,0,0]);const u=new Mn(s*.76,.009,6,40);u.rotateY(Math.PI/2),i.add(u,n.rubber,[l,0,0]);const f=new Ts(s*.84,64);f.rotateY(e*Math.PI/2),i.add(f,n.label,[l+e*.008,0,0]);for(const _ of[-1,1]){const x=new Mn(s*.965,.012,6,48);x.rotateY(Math.PI/2),i.add(x,n.rubber,[_*(r-.07),0,0])}const d=new we(s*.47,s*.47,.026,32);d.rotateZ(Math.PI/2),i.add(d,n.brake,[e*.02,0,0]);for(let _=0;_<10;_+=1){const x=_/10*Math.PI*2;i.add(Ft(.018,.024,s*.43,.006,1),n.rim,[e*(r+.045),Math.sin(x)*s*.27,Math.cos(x)*s*.27],[-x,0,0])}for(let _=0;_<12;_+=1){const x=_/12*Math.PI*2,y=new we(.011,.011,.008,8);y.rotateZ(Math.PI/2),i.add(y,n.rubber,[e*.036,Math.sin(x)*s*.34,Math.cos(x)*s*.34])}i.add(Ft(.045,.1,.075,.018,2),n.caliper,[e*.075,s*.28,s*.15],[.25,0,0]);const p=new we(s*.16,s*.16,t+.035,20);p.rotateZ(Math.PI/2),i.add(p,n.darkMetal);const v=new we(s*.2,s*.2,.025,24);v.rotateZ(Math.PI/2),i.add(v,n.rim,[e*(r+.058),0,0]);const g=new we(s*.075,s*.075,.03,6);g.rotateZ(Math.PI/2),i.add(g,n.darkMetal,[e*(r+.075),0,0]);const m=i.finalize();return m.rotation.order="YXZ",m}function Hy(s,t){const e=new Pe,n=new Pe;e.add(n);const i=new Uc,r=Ho(t,s),o=ky(),a=Dy(),c=Ny(),l=Fy(),h=new Wn({color:16777215,map:Iy(s,t),bumpMap:a,bumpScale:.0015,metalness:.22,roughness:.16,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.8}),u=h.clone();u.map=null,u.color.set(s),u.needsUpdate=!0;const f=new Wn({color:r.secondary,metalness:.18,roughness:.18,clearcoat:.95,clearcoatRoughness:.055,envMapIntensity:1.55}),d=new Wn({color:r.accent,metalness:.2,roughness:.18,clearcoat:.95,clearcoatRoughness:.055,envMapIntensity:1.55}),p=new St({color:16777215,map:o,metalness:.35,roughness:.48}),v=new St({color:10133670,map:o,metalness:.1,roughness:.78}),g=new St({color:197894,roughness:.96,metalness:0}),m=new St({color:1120028,roughness:.86,side:Bt}),_=new St({color:5858158,metalness:.82,roughness:.24}),x=new St({color:10134701,metalness:.45,roughness:.26}),y=new St({color:7041664,metalness:.65,roughness:.38}),b=new St({color:16777215,map:c,roughness:.86,metalness:.02}),S=new Wn({color:465708,metalness:.65,roughness:.06,clearcoat:1,clearcoatRoughness:.035,transparent:!0,opacity:.94,side:Bt,envMapIntensity:2}),E=new St({color:2701127,roughness:.72,bumpMap:l,bumpScale:.008}),A=new St({color:2108214,roughness:.72}),M=new St({color:2107956,roughness:.58}),w=new Wn({color:16777215,map:Oy(t,s),metalness:.24,roughness:.14,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.85}),L=new Ee({map:zy(),transparent:!0,opacity:.16,depthWrite:!1,side:Bt}),U=new St({color:16724016,emissive:9371648,emissiveIntensity:.75,roughness:.3}),z=new St({color:16096779,metalness:.35,roughness:.32}),F=new Ee({map:By(t),transparent:!0,side:Bt,depthWrite:!1}),V=new Ee({map:Gy(),transparent:!0,side:Bt,depthWrite:!1}),G=new Ee({map:Uy(t,s),transparent:!0,side:Bt,depthWrite:!1});i.add(Da([{z:-2.05,width:.4,bottomWidth:.3,bottom:.25,top:.62},{z:-1.65,width:.56,bottomWidth:.42,bottom:.2,top:.78},{z:-.95,width:.6,bottomWidth:.44,bottom:.18,top:.88,exponent:4.2},{z:-.35,width:.5,bottomWidth:.36,bottom:.18,top:.98,exponent:4.8},{z:.25,width:.46,bottomWidth:.34,bottom:.18,top:.88,exponent:4.8},{z:.95,width:.3,bottomWidth:.22,bottom:.2,top:.62,exponent:4},{z:1.65,width:.18,bottomWidth:.13,bottom:.22,top:.46,exponent:3.6},{z:2.28,width:.065,bottomWidth:.05,bottom:.25,top:.32,exponent:3}],28,{startZ:-.58,endZ:.48,halfAngle:.74}),h),i.add(Ft(1.18,.09,3.25,.035),p,[0,.17,-.1]),i.add(Ft(1.32,.055,.65,.025),v,[0,.15,-1.7]);const j=new Ts(.28,32);j.rotateX(-Math.PI/2),i.add(j,m,[0,.69,-.05],[0,0,0],[1,1,1.55]);const X=new we(.29,.25,.25,32,1,!0);i.add(X,m,[0,.8,-.05],[0,0,0],[1,1,1.55]);const ct=[];for(let k=0;k<48;k+=1){const W=k/48*Math.PI*2;ct.push([Math.cos(W)*.285,.955,-.05+Math.sin(W)*.49])}i.add(nr(ct,.022,!0,64),v),i.add(Ft(.13,.025,.48,.012),d,[0,.555,1.12],[-.1,0,0]),i.add(Ft(.18,.018,.64,.008),f,[0,.535,1.12],[-.1,0,0]),i.add(Ft(.13,.025,.2,.012),d,[0,.5,1.98],[-.1,0,0]),i.add(Ft(.24,.018,.34,.008),v,[0,.505,1.92],[-.08,0,0]);for(const k of[-1,1])i.add(Ft(.014,.014,.82,.005),v,[k*.17,.43,1.35],[-.1,0,0]),i.add(Ft(.018,.018,1.2,.005),p,[k*.5,.48,-.48]);i.add(nr([[-.25,.465,1.55],[0,.505,1.55],[.25,.465,1.55]],.004,!1,16),v);for(const k of[-.09,.09])for(const W of[1.82,2.02])i.add(new tn(.01,8,6),_,[k,.515,W]);for(const k of[-1,1]){const W=du([{z:-1.4,width:.2,bottomWidth:.12,bottom:.3,top:.52,exponent:4},{z:-1,width:.29,bottomWidth:.17,bottom:.24,top:.66,exponent:4.6},{z:-.2,width:.34,bottomWidth:.19,bottom:.19,top:.72,exponent:5},{z:.48,width:.27,bottomWidth:.15,bottom:.23,top:.6,exponent:4.6},{z:.82,width:.16,bottomWidth:.1,bottom:.28,top:.48,exponent:4}],8),it={startZ:-.04,endZ:.44,side:k,halfAngle:.24};i.add(Da(W,24,void 0,it),u,[k*.6,0,0]);for(const[pt,bt,$t]of Ly[t%4]){const tt=k>0?pt:Math.PI-pt;i.add(Ty(W,tt,bt,it),$t?d:f,[k*.6,0,0])}Cy(i,[k*.6,.47,.84],.27,.19,p,g),Ry(i,[k*.925,.46,.2],.48,.18,k,p,g),i.add(Ft(.025,.055,1.05,.008),d,[k*.935,.59,-.55]),i.add(Ft(.022,.022,1.3,.006),p,[k*.94,.43,-.3]),i.add(Ft(.24,.055,1.18,.018),v,[k*.6,.175,-.25]),i.add(Ft(.18,.035,1.05,.01),g,[k*.6,.145,-.25]);for(let pt=0;pt<3;pt+=1)i.add(Ft(.17,.022,.05,.007),p,[k*.68,.665,-.65-pt*.15]);He(i,[k*.6,.735,.42],[k*.62,.735,-.25],.005,v,6),He(i,[k*.62,.735,-.25],[k*.55,.68,-.9],.005,v,6);for(let pt=0;pt<4;pt+=1){const bt=.55-pt*.36;i.add(new tn(.012,8,6),_,[k*.91,.54,bt])}i.add(Ft(.025,.14,.28,.02),p,[k*.86,.43,-1.2]);for(let pt=0;pt<3;pt+=1)i.add(Ft(.012,.012,.2,.004),_,[k*.875,.39+pt*.04,-1.2]);i.add(new Me(.82,.24),L,[k*.946,.31,-.1],[0,k*Math.PI/2,0])}i.add(Da(du([{z:-1.95,width:.1,bottomWidth:.07,bottom:.42,top:.58,exponent:3.4},{z:-1.55,width:.22,bottomWidth:.14,bottom:.35,top:.82,exponent:4},{z:-1.05,width:.29,bottomWidth:.18,bottom:.38,top:1,exponent:4.4},{z:-.9,width:.31,bottomWidth:.18,bottom:.42,top:1.3,exponent:4.2},{z:-.72,width:.3,bottomWidth:.18,bottom:.52,top:1.34,exponent:4.2},{z:-.42,width:.25,bottomWidth:.16,bottom:.52,top:1.3,exponent:4}],3),24),h),Py(i,[0,1.25,-.42],.22,.14,1,h,g),i.add(Ft(.34,.1,.4,.04),v,[0,.79,-.32],[.12,0,0]),i.add(Ft(.3,.24,.055,.025),v,[0,.91,-.48],[-.12,0,0]),i.add(Ft(.045,.022,.36,.007),d,[-.1,.845,-.25],[.12,0,0]),i.add(Ft(.045,.022,.36,.007),d,[.1,.845,-.25],[.12,0,0]),i.add(Ft(.3,.3,.25,.07),E,[0,.98,-.25],[.18,0,0]);for(const k of[-1,1])i.add(Ft(.14,.13,.2,.05),E,[k*.15,1.075,-.25],[.12,0,k*.12]),i.add(Ft(.075,.018,.12,.008),f,[k*.15,1.145,-.25],[.12,0,0]);for(const k of[-1,1])i.add(Ft(.035,.24,.018,.006),A,[k*.09,1,-.105],[.18,0,k*.15]);i.add(Ft(.2,.035,.022,.007),A,[0,1,-.09],[.18,0,0]),i.add(Ft(.065,.055,.025,.008),_,[0,1,-.085],[.18,0,0]);const ut=Ay(.205);i.add(ut,w,[0,1.23,-.16],[0,0,0],[.82,.9,1.1]),i.add(nr([[0,1.385,-.36],[0,1.425,-.16],[0,1.385,.04]],.012,!1,16),d),i.add(Ft(.1,.02,.012,.005),v,[0,1.105,.035],[.12,0,0]),i.add(pu(.207),g,[0,1.23,-.163],[0,0,0],[.82,.9,1.1]),i.add(pu(.214),S,[0,1.23,-.16],[0,0,0],[.82,.9,1.1]),i.add(Ey(.216),_,[0,1.23,-.153],[0,0,0],[.82,.9,1.1]),He(i,[-.15,1.06,-.12],[-.17,.94,.02],.04,E,10),He(i,[.15,1.06,-.12],[.17,.94,.02],.04,E,10);const gt=new Pe;gt.position.set(0,.96,.2),gt.rotation.x=.18;const Dt=new Uc;Dt.add(new Mn(.12,.018,10,32),p),Dt.add(Ft(.18,.028,.034,.008),_),Dt.add(Ft(.075,.042,.021,.006),S,[0,.025,.02]);for(const k of[-1,1])Dt.add(new tn(.052,16,10),M,[k*.105,0,.01],[0,0,0],[1,.78,1.2]),Dt.add(Ft(.035,.025,.06,.008),M,[k*.105,-.035,.025]),He(Dt,[k*.105,0,.01],[k*.17,-.05,-.18],.032,E,10);gt.add(Dt.finalize()),i.add(nr([[-.3,.98,-.34],[-.33,1.055,-.1],[-.2,1.085,.2],[0,1.075,.32],[.2,1.085,.2],[.33,1.055,-.1],[.3,.98,-.34]],.012,!1,48),p),He(i,[0,1.075,.32],[0,.965,.43],.012,p,8);for(const k of[-1,1])He(i,[k*.3,.98,-.34],[k*.32,.91,-.4],.014,p,8),He(i,[k*.33,1.055,-.1],[k*.49,1.05,.27],.012,p,8),i.add(Ft(.13,.075,.055,.02),h,[k*.49,1.05,.3]),i.add(Ft(.09,.045,.01,.012),S,[k*.49,1.05,.33]);i.add(js(2,.43,.035),p,[0,.22,2.16],[-.08,0,0]),i.add(js(1.9,.18,.025),h,[0,.28,2.02],[-.18,0,0]),i.add(js(1.82,.14,.022),v,[0,.33,1.91],[-.22,0,0]);for(const k of[-1,1])i.add(fu([[-.27,-.1],[.23,-.1],[.3,.02],[.18,.12],[-.2,.12],[-.29,.01]],.035),p,[k*1,.32,2.1]),i.add(Ft(.042,.025,.3,.008),h,[k*1,.435,2.1]),He(i,[k*.25,.28,1.8],[k*.25,.43,2.08],.022,p,8);for(const k of[-.68,-.38,.38,.68])i.add(Ft(.018,.12,.28,.005),p,[k,.18,2.04],[-.08,0,0]);i.add(js(1.72,.4,.04),h,[0,.96,-2.13],[.08,0,0]),i.add(js(1.62,.16,.025),h,[0,1.02,-2],[.14,0,0]);for(const k of[-1,1]){i.add(fu([[-.23,-.16],[.2,-.16],[.26,.1],[.12,.18],[-.18,.15],[-.25,.02]],.035),p,[k*.86,.94,-2.12]),i.add(Ft(.042,.025,.28,.008),h,[k*.86,1.09,-2.12]),i.add(new Me(.24,.24),F,[k*.886,.96,-2.12],[0,k*Math.PI/2,0]),He(i,[k*.3,.63,-1.73],[k*.3,.93,-2.04],.026,p,8),i.add(Ft(.22,.085,.04,.014),p,[k*.5,.48,-2.075]),i.add(Ft(.18,.055,.025,.012),U,[k*.5,.48,-2.1]);const W=new we(.065,.065,.2,16);i.add(W,_,[k*.24,.34,-2.1],[Math.PI/2,0,0]),i.add(new Ts(.045,16),p,[k*.24,.34,-2.205],[0,Math.PI,0])}i.add(Ft(1.12,.025,.012,.006),d,[0,.55,-2.115]),i.add(Ft(.055,.035,.018,.008),U,[0,.4,-2.215]),i.add(Ft(1.12,.12,.58,.025),p,[0,.18,-1.94],[-.18,0,0]);for(const k of[-.42,-.21,0,.21,.42])i.add(Ft(.025,.18,.48,.006),v,[k,.2,-1.98],[-.18,0,0]);for(const k of[1.45,-1.45])for(const W of[-1,1]){const it=[W*.91,k>0?.34:.38,k];He(i,[W*.43,.34,k-.28],it,.023,p,8),He(i,[W*.43,.66,k-.28],it,.023,p,8),He(i,[W*.43,.34,k+.28],it,.023,p,8),He(i,[W*.43,.66,k+.28],it,.023,p,8),He(i,[W*.48,.48,k+.18],[W*.89,.42,k+.1],.016,_,8)}i.add(new Me(.46,.46),F,[0,.515,1.72],[-Math.PI/2,0,0]),i.add(new Me(.44,.44),F,[0,1.055,-2.13],[-Math.PI/2,0,Math.PI]),i.add(new Me(.42,.105),G,[0,.555,1.25],[-Math.PI/2,0,0]);for(const k of[-1,1])i.add(new Me(.42,.42),F,[k*.955,.59,-.62],[0,k*Math.PI/2,0]),i.add(new Me(.4,.1),G,[k*.948,.47,-1.05],[0,k*Math.PI/2,0]);n.add(i.finalize()),n.add(gt);const Yt=[],Z=[],ot={rubber:b,rim:x,darkMetal:_,brake:y,caliper:z,label:V};for(const k of[1.45,-1.45])for(const W of[-1,1]){const it=k>0?.34:.38,pt=k>0?.28:.32,bt=Vy(it,pt,W,ot);bt.position.set(W*.94,it,k),bt.userData.wheelRadius=it,e.add(bt),Yt.push(bt),k>0&&Z.push(bt)}return e.userData.carDimensions={length:4.78,width:2.38,height:1.44},{group:e,body:n,wheels:Yt,frontWheels:Z,steeringWheel:gt}}function Wy(s,t){const e=new Set;s.traverse(n=>{const i=n;if(!i.isMesh)return;const r=Array.isArray(i.material)?i.material:[i.material];for(const o of r)e.add(o)});for(const n of e)n instanceof Wn&&(n.envMap=t,n.needsUpdate=!0)}const mu=.42,ln=.05,Xy=2.4,zd=.4,qy=8,Yy=60;function $y(s){return(s%1+1)%1}function jy(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć cienia kontaktowego");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,5,64,64,62);e.addColorStop(0,"rgba(0,0,0,0.62)"),e.addColorStop(.45,"rgba(0,0,0,0.38)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,0.32)";for(const i of[31,97])for(const r of[31,97])t.beginPath(),t.ellipse(i,r,10,14,0,0,Math.PI*2),t.fill();const n=new ie(s);return n.colorSpace=Xt,n}function Zy(s){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć numeru pojazdu");e.fillStyle="#f8fafc",e.fillRect(0,0,128,128),e.fillStyle="#0f172a",e.font="bold 82px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(s),64,69),e.strokeStyle="#94a3b8",e.lineWidth=6,e.strokeRect(3,3,122,122);const n=new ie(t);return n.colorSpace=Xt,n}class gu{constructor(t,e,n){C(this,"id");C(this,"name");C(this,"isPlayer");C(this,"color");C(this,"track");C(this,"group");C(this,"shieldMesh");C(this,"shieldGroundMesh");C(this,"shieldWaveMesh");C(this,"contactShadow");C(this,"hitFlashMesh");C(this,"hitSmokeMesh");C(this,"hitFlashMaterial");C(this,"hitSmokeMaterial");C(this,"shieldMaterial");C(this,"shieldGroundMaterial");C(this,"shieldWaveMaterial");C(this,"hitAccentMaterials",[]);C(this,"startU");C(this,"maxSpeed");C(this,"acceleration",20);C(this,"launchAcceleration",36);C(this,"brake",32);C(this,"lane");C(this,"distance",0);C(this,"highestDistance",0);C(this,"speed",0);C(this,"w",0);C(this,"tuning",{power:1,grip:1});C(this,"gear",0);C(this,"shiftTimer",0);C(this,"slipAngle",0);C(this,"handbrake",!1);C(this,"handbrakeGrip",1);C(this,"longitudinalAcceleration",0);C(this,"surfaceGrip",1);C(this,"steer",0);C(this,"steerTarget",0);C(this,"steeringRate",0);C(this,"heading",0);C(this,"throttle",0);C(this,"reverseLocked",!1);C(this,"slowTime",0);C(this,"shieldTime",0);C(this,"shieldActivationTime",0);C(this,"shieldBlockTime",0);C(this,"turboTime",0);C(this,"item",null);C(this,"finished",!1);C(this,"finishTime",null);C(this,"falling",!1);C(this,"fallen",!1);C(this,"verticalVelocity",0);C(this,"fallY",0);C(this,"fallPosition",new T);C(this,"fallVelocity",new T);C(this,"aiTargetLane");C(this,"aiDecisionTimer",0);C(this,"aiItemTimer",2);C(this,"aiPace",1);C(this,"laneVelocity",0);C(this,"impactVelocity",new T);C(this,"velocity",new T);C(this,"headingVelocity",0);C(this,"collisionRecoveryTime",0);C(this,"collisionLaneActive",!1);C(this,"fallRecoveryTimer",0);C(this,"skidTime",0);C(this,"skidDirection",0);C(this,"hitFlashTime",0);C(this,"hitSmokeTime",0);C(this,"initialLane");C(this,"collisionDistanceOffset",0);C(this,"frontWheels",[]);C(this,"wheels",[]);C(this,"wheelSpin",0);C(this,"bodyGroup",null);C(this,"steeringWheel",null);C(this,"turboFlames",[]);C(this,"turboStreaks",[]);C(this,"turboFlameMaterial");C(this,"turboStreakMaterial");C(this,"bodyRoll",0);C(this,"bodyPitch",0);C(this,"previousGroupPosition",new T);C(this,"currentGroupPosition",new T);C(this,"previousGroupQuaternion",new Ne);C(this,"currentGroupQuaternion",new Ne);C(this,"previousBodyQuaternion",new Ne);C(this,"currentBodyQuaternion",new Ne);C(this,"previousWheelSpin",[]);C(this,"currentWheelSpin",[]);C(this,"visualSnapshotReady",!1);this.id=n.id,this.name=n.name,this.isPlayer=n.isPlayer,this.color=n.color,this.track=e,this.startU=n.startU,this.lane=n.lane,this.initialLane=n.lane,this.aiTargetLane=n.lane,this.maxSpeed=n.maxSpeed;const i=Hy(n.color,n.id);this.group=i.group,this.bodyGroup=i.body,this.steeringWheel=i.steeringWheel,this.wheels.push(...i.wheels),this.frontWheels.push(...i.frontWheels);const r=new Set;i.body.traverse(a=>{if(!(a instanceof nt))return;const c=Array.isArray(a.material)?a.material:[a.material];for(const l of c)l instanceof Wn&&!l.map&&!l.transparent&&r.add(l)});for(const a of r)this.hitAccentMaterials.push({material:a,color:a.color.clone()});this.shieldMaterial=ty(),this.shieldMesh=new nt(Qx(),this.shieldMaterial),this.shieldMesh.visible=!1,this.shieldMesh.renderOrder=6,this.group.add(this.shieldMesh),this.shieldGroundMaterial=new Ee({color:12186623,transparent:!0,opacity:.52,depthWrite:!1,blending:Ge,side:Bt}),this.shieldGroundMesh=new nt(new hl(.97,1,64).rotateX(-Math.PI/2),this.shieldGroundMaterial),this.shieldGroundMesh.position.y=.055,this.shieldGroundMesh.scale.set(1.34,2.42,1),this.shieldGroundMesh.visible=!1,this.shieldGroundMesh.renderOrder=5,this.group.add(this.shieldGroundMesh),this.shieldWaveMaterial=new $n({map:xs("ring"),color:16708551,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Ge}),this.shieldWaveMesh=new Rn(this.shieldWaveMaterial),this.shieldWaveMesh.renderOrder=8,this.shieldWaveMesh.position.set(0,.9,1.4),this.shieldWaveMesh.visible=!1,this.group.add(this.shieldWaveMesh),this.contactShadow=new nt(new Me(1,1),new Ee({color:0,map:jy(),transparent:!0,opacity:.52,alphaTest:.01,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Bt})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.contactShadow.scale.set(3.2,4.5,1),this.contactShadow.renderOrder=2,this.group.add(this.contactShadow),this.hitFlashMaterial=new $n({map:xs("flash"),color:16765286,transparent:!0,opacity:0,depthWrite:!1,blending:Ge}),this.hitFlashMesh=new Rn(this.hitFlashMaterial),this.hitFlashMesh.position.set(0,.95,.25),this.hitFlashMesh.scale.set(2.8,2.1,1),this.hitFlashMesh.visible=!1,this.hitFlashMesh.renderOrder=7,this.group.add(this.hitFlashMesh),this.hitSmokeMaterial=new $n({map:xs("smoke"),color:13095129,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),this.hitSmokeMesh=new Rn(this.hitSmokeMaterial),this.hitSmokeMesh.position.set(0,1.42,-.72),this.hitSmokeMesh.scale.set(1.5,1.2,1),this.hitSmokeMesh.visible=!1,this.hitSmokeMesh.renderOrder=7,this.group.add(this.hitSmokeMesh),this.turboFlameMaterial=new $n({map:Kx(),color:14743039,transparent:!0,opacity:0,depthWrite:!1,blending:Ge}),this.turboStreakMaterial=new Ee({color:14218495,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Ge,side:Bt});const o=Jx();for(const a of[-1,1]){const c=new Rn(this.turboFlameMaterial);c.position.set(a*.24,.34,-2.24),c.scale.set(.34,.34,1),c.visible=!1,c.renderOrder=7,this.group.add(c),this.turboFlames.push(c);const l=new nt(o,this.turboStreakMaterial);l.position.set(a*.24,.34,-2.72),l.visible=!1,l.renderOrder=6,this.group.add(l),this.turboStreaks.push(l)}t.add(this.group),this.updateVisual(0)}get routePosition(){return this.startU+this.distance/this.track.length}getCollisionPosition(t,e){return e.copy(t?this.previousGroupPosition:this.currentGroupPosition)}getCollisionQuaternion(t,e){return e.copy(t?this.previousGroupQuaternion:this.currentGroupQuaternion)}applyWorldImpulse(t){if(t.lengthSq()<1e-10)return;if(!this.isPlayer){const a=this.track.tangentAt(this.u);a.y=0,a.normalize();const c=new T(-a.z,0,a.x).normalize();this.laneVelocity+=t.dot(c),this.impactVelocity.add(t.clone().addScaledVector(a,-t.dot(a)));return}const e=this.track.tangentAt(this.u);e.y=0,e.normalize();const i=Math.atan2(e.x,e.z)-this.heading,r=new T(Math.sin(i),0,Math.cos(i)),o=new T(-Math.cos(i),0,Math.sin(i));this.speed+=t.dot(r),this.w+=t.dot(o)}triggerHit(t,e){this.hitSmokeTime=Math.max(this.hitSmokeTime,t==="projectile"?1.25:1);const n=this.track.tangentAt(this.u);n.y=0,n.normalize();const i=new T(-n.z,0,n.x).normalize();t==="projectile"?(this.hitFlashTime=mu,this.isPlayer?this.applyWorldImpulse(i.multiplyScalar(e*3)):this.laneVelocity+=e*3):(this.skidTime=.9,this.skidDirection=e,this.isPlayer?this.applyWorldImpulse(i.multiplyScalar(e*2)):this.laneVelocity+=e*2)}activateShield(){this.shieldTime=5,this.shieldActivationTime=.35,this.shieldBlockTime=0}activateTurbo(){return this.speed<=ln||this.falling||this.fallen||this.finished?!1:(this.turboTime=Xy,!0)}triggerShieldBlock(t){this.shieldBlockTime=.28,t?(this.group.updateMatrixWorld(!0),this.shieldWaveMesh.position.copy(this.group.worldToLocal(t.clone()))):this.shieldWaveMesh.position.set(0,.9,1.4),this.shieldWaveMesh.visible=!0}restoreHitAccent(){for(const t of this.hitAccentMaterials)t.material.color.copy(t.color)}get u(){return $y(this.routePosition)}get completedLaps(){const t=Math.max(this.highestDistance,this.distance-this.collisionDistanceOffset);return Math.max(0,Math.floor(this.startU+t/this.track.length))}recordProgress(){this.highestDistance=Math.max(this.highestDistance,this.distance-this.collisionDistanceOffset)}applyCollisionDisplacement(t,e){this.distance+=t,this.collisionDistanceOffset+=t,this.lane+=e}getVelocity(t){if(this.falling||this.fallen||this.finished)return t.set(0,0,0);const e=this.track.tangentAt(this.u);e.y=0,e.normalize();const n=new T(-e.z,0,e.x).normalize();if(this.isPlayer){const r=Math.atan2(e.x,e.z)-this.heading,o=new T(Math.sin(r),0,Math.cos(r)),a=new T(-Math.cos(r),0,Math.sin(r));t.copy(o).multiplyScalar(this.speed),t.addScaledVector(a,this.w),t.addScaledVector(n,this.laneVelocity)}else{const i=Lt.clamp(Math.abs(this.speed)/8,0,1),r=this.steer*5.5*i*(this.speed<-ln?-1:1);t.copy(e).multiplyScalar(this.speed),t.addScaledVector(n,r+this.laneVelocity)}return t.add(this.impactVelocity),t.y=0,t}reset(){this.distance=0,this.highestDistance=0,this.speed=0,this.w=0,this.gear=0,this.shiftTimer=0,this.slipAngle=0,this.handbrake=!1,this.handbrakeGrip=1,this.longitudinalAcceleration=0,this.surfaceGrip=1,this.steer=0,this.steerTarget=0,this.steeringRate=0,this.heading=0,this.throttle=0,this.reverseLocked=!1,this.lane=this.initialLane,this.aiTargetLane=this.initialLane,this.aiDecisionTimer=0,this.aiItemTimer=2,this.laneVelocity=0,this.impactVelocity.set(0,0,0),this.velocity.set(0,0,0),this.headingVelocity=0,this.collisionRecoveryTime=0,this.collisionLaneActive=!1,this.fallRecoveryTimer=0,this.collisionDistanceOffset=0,this.skidTime=0,this.skidDirection=0,this.hitFlashTime=0,this.hitSmokeTime=0,this.hitFlashMesh.visible=!1,this.hitFlashMaterial.opacity=0,this.hitSmokeMesh.visible=!1,this.hitSmokeMaterial.opacity=0,this.restoreHitAccent(),this.slowTime=0,this.shieldTime=0,this.shieldActivationTime=0,this.shieldBlockTime=0,this.turboTime=0,this.shieldMesh.visible=!1,this.shieldGroundMesh.visible=!1,this.shieldWaveMesh.visible=!1,this.item=null,this.finished=!1,this.finishTime=null,this.falling=!1,this.fallen=!1,this.verticalVelocity=0,this.fallY=0,this.fallPosition.copy(this.track.positionAt(this.u,this.lane,yn)),this.fallVelocity.set(0,0,0),this.wheelSpin=0,this.bodyRoll=0,this.bodyPitch=0,this.updateVisual(0)}updateVisual(t,e=!1){const n=this.turboTime>0&&this.speed>ln&&this.throttle>=0&&!this.handbrake&&!this.falling&&!this.fallen&&!this.finished?Math.min(1,this.turboTime/zd):0,i=1+Math.sin(performance.now()*.045+this.id*1.7)*.12;this.turboFlameMaterial.opacity=.82*n,this.turboStreakMaterial.opacity=.58*n;for(const b of this.turboFlames)b.visible=n>0,b.scale.set(.34+n*.12,.34+n*.12,1);for(const b of this.turboStreaks)b.visible=n>0,b.scale.set(1,1,(.35+n*.65)*i);this.hitFlashTime=Math.max(0,this.hitFlashTime-t),this.hitSmokeTime=Math.max(0,this.hitSmokeTime-t),this.skidTime=Math.max(0,this.skidTime-t),this.shieldActivationTime=Math.max(0,this.shieldActivationTime-t),this.shieldBlockTime=Math.max(0,this.shieldBlockTime-t);const r=t===0||!this.visualSnapshotReady;for(;this.currentWheelSpin.length<this.wheels.length;)this.currentWheelSpin.push(0),this.previousWheelSpin.push(0);if(!r){this.previousGroupPosition.copy(this.currentGroupPosition),this.previousGroupQuaternion.copy(this.currentGroupQuaternion),this.previousBodyQuaternion.copy(this.currentBodyQuaternion);for(let b=0;b<this.wheels.length;b+=1)this.previousWheelSpin[b]=this.currentWheelSpin[b]}const o=this.track.positionAt(this.u,this.lane,yn),a=Math.max(0,Math.abs(this.lane)-Wt/2),c=Lt.clamp(a/8,0,1),l=this.track.groundHeightAt(o.x,o.z)+yn,u=this.isPlayer&&a>0&&o.y-l>2.2?0:c;this.falling||this.fallen?(o.copy(this.fallPosition),o.y=this.fallY):o.y=Lt.lerp(o.y,l,u),this.group.position.copy(o);const f=this.track.tangentAt(this.u),d=-Math.asin(Lt.clamp(f.y,-1,1));this.group.rotation.order="YXZ",this.group.rotation.y=Math.atan2(f.x,f.z)-this.heading,(this.falling||this.fallen)&&this.fallVelocity.lengthSq()>.001&&(this.group.rotation.y=Math.atan2(this.fallVelocity.x,this.fallVelocity.z)),this.group.rotation.x=Lt.lerp(d,0,c),this.group.rotation.z=0;const p=Math.min(Math.hypot(this.speed,this.w)/this.maxSpeed,1),v=1-Math.exp(-8*t),g=this.skidTime>0?this.skidDirection*.09*(this.skidTime/.9):0;this.bodyRoll=Lt.lerp(this.bodyRoll,-this.steer*p*.09-Lt.clamp(this.w,-12,12)*.004+g,v);const m=Lt.clamp(-this.longitudinalAcceleration*.007,-.075,.1);this.bodyPitch=Lt.lerp(this.bodyPitch,m-this.throttle*p*.006,v),this.bodyGroup&&(this.bodyGroup.rotation.z=this.bodyRoll,this.bodyGroup.rotation.x=this.bodyPitch,this.bodyGroup.rotation.y=0);const _=this.steer*.35;this.steeringWheel&&this.steeringWheel.rotation.set(.18,0,_,"XYZ"),this.wheelSpin+=this.speed*t/.48;for(let b=0;b<this.wheels.length;b+=1){const S=this.wheels[b],E=S.userData.wheelRadius??.48,A=this.wheelSpin*(.48/E),M=this.frontWheels.includes(S)?-_:0;S.rotation.set(A,M,0,"YXZ"),this.currentWheelSpin[b]=A}this.contactShadow.visible=!this.falling,this.contactShadow.material.opacity=this.fallen?.28:.52;const x=this.shieldTime>0||this.shieldActivationTime>0;if(this.shieldMesh.visible=x,this.shieldGroundMesh.visible=x,this.shieldWaveMesh.visible=this.shieldBlockTime>0,x){const b=this.shieldActivationTime/.35,S=this.shieldTime>0&&this.shieldTime<=1,E=.5+.5*Math.sin(performance.now()*(S?.018:.008));this.shieldMaterial.uniforms.uTime.value=performance.now()*.001,this.shieldMaterial.uniforms.uReveal.value=1-b,this.shieldMaterial.uniforms.uOpacity.value=S?.1+E*.22:.34;const A=S?.22+E*.3:.62;this.shieldGroundMaterial.opacity=A}if(this.shieldWaveMesh.visible){const b=1-this.shieldBlockTime/.28,S=1.15+b*4.5;this.shieldWaveMesh.scale.set(S,S,1),this.shieldWaveMaterial.opacity=(1-b)*.95}if(this.hitFlashMesh.visible=this.hitFlashTime>0,this.hitFlashMesh.visible){const b=this.hitFlashTime/mu;this.hitFlashMaterial.opacity=.68*b*b;const S=1+(1-b)*.45;this.hitFlashMesh.scale.set(2.8*S,2.1*S,1)}const y=this.hitSmokeTime>0||this.skidTime>0;if(this.hitSmokeMesh.visible=y,y){const b=.5+.5*Math.sin(performance.now()*.021+this.id);this.hitSmokeMaterial.opacity=.62+b*.18;const S=1.65+b*.35;this.hitSmokeMesh.scale.set(S,S*.82,1)}else this.hitSmokeMaterial.opacity=0;if(this.hitSmokeTime>0){const S=.48+(.5+.5*Math.sin(performance.now()*.017+this.id))*.18;for(const E of this.hitAccentMaterials)E.material.color.copy(E.color).multiplyScalar(S)}else this.restoreHitAccent();if(this.currentGroupPosition.copy(this.group.position),this.currentGroupQuaternion.copy(this.group.quaternion),this.bodyGroup&&this.currentBodyQuaternion.copy(this.bodyGroup.quaternion),r&&!e){this.previousGroupPosition.copy(this.currentGroupPosition),this.previousGroupQuaternion.copy(this.currentGroupQuaternion),this.previousBodyQuaternion.copy(this.currentBodyQuaternion);for(let b=0;b<this.wheels.length;b+=1)this.previousWheelSpin[b]=this.currentWheelSpin[b]}this.visualSnapshotReady=!0}syncAfterCollision(){this.updateVisual(0,!0)}interpolateVisual(t){if(!this.visualSnapshotReady)return;const e=Lt.clamp(t,0,1);this.group.position.lerpVectors(this.previousGroupPosition,this.currentGroupPosition,e),this.group.quaternion.slerpQuaternions(this.previousGroupQuaternion,this.currentGroupQuaternion,e),this.bodyGroup&&this.bodyGroup.quaternion.slerpQuaternions(this.previousBodyQuaternion,this.currentBodyQuaternion,e);const n=this.steer*.35;this.steeringWheel&&this.steeringWheel.rotation.set(.18,0,n,"XYZ");for(let i=0;i<this.wheels.length;i+=1){const r=Lt.lerp(this.previousWheelSpin[i],this.currentWheelSpin[i],e),o=this.wheels[i],a=this.frontWheels.includes(o)?-n:0;this.wheels[i].rotation.set(r,a,0,"YXZ")}}beginFall(){if(this.falling||this.fallen)return;const t=this.track.tangentAt(this.u),e=Math.sign(this.lane)||Math.sign(this.heading)||1,n=new T(-t.z,0,t.x).normalize().multiplyScalar(e);this.fallPosition.copy(this.track.positionAt(this.u,this.lane,yn)),this.fallY=this.fallPosition.y,this.getVelocity(this.fallVelocity),this.fallRecoveryTimer=this.isPlayer?0:1.2;const i=Math.max(4,Math.abs(this.speed)*.3),r=this.fallVelocity.dot(n);r<i&&this.fallVelocity.addScaledVector(n,i-r);const o=new T(t.x,0,t.z).normalize();this.verticalVelocity=t.y*this.fallVelocity.dot(o),this.falling=!0,this.turboTime=0,this.speed=0,this.w=0,this.handbrake=!1,this.slipAngle=0,this.steeringRate=0,this.throttle=0,this.steer=0,this.steerTarget=0}recoverToTrack(){this.turboTime=0,this.falling=!1,this.fallen=!1,this.verticalVelocity=0,this.lane=0,this.heading=0,this.speed=0,this.w=0,this.gear=0,this.shiftTimer=0,this.slipAngle=0,this.handbrake=!1,this.handbrakeGrip=1,this.longitudinalAcceleration=0,this.surfaceGrip=1,this.throttle=0,this.reverseLocked=!1,this.steer=0,this.steerTarget=0,this.steeringRate=0,this.laneVelocity=0,this.impactVelocity.set(0,0,0),this.velocity.set(0,0,0),this.headingVelocity=0,this.collisionRecoveryTime=0,this.collisionLaneActive=!1,this.fallRecoveryTimer=0,this.skidTime=0,this.skidDirection=0,this.hitFlashTime=0,this.hitSmokeTime=0,this.hitFlashMesh.visible=!1,this.hitFlashMaterial.opacity=0,this.hitSmokeMesh.visible=!1,this.hitSmokeMaterial.opacity=0,this.restoreHitAccent(),this.fallVelocity.set(0,0,0),this.fallPosition.copy(this.track.positionAt(this.u,0,yn)),this.fallY=this.fallPosition.y,this.bodyRoll=0,this.bodyPitch=0,this.updateVisual(0)}createModel(t,e){this.frontWheels.length=0,this.wheels.length=0;const n=new Pe,i=new Wn({color:t,roughness:.28,metalness:.35,clearcoat:.65,clearcoatRoughness:.18}),r=new ft(t).multiplyScalar(.45),o=new St({color:r,roughness:.32,metalness:.35}),a=new St({color:1976635,roughness:.7}),c=new St({color:16317180,roughness:.3,metalness:.25}),l=new St({color:9741240,roughness:.24,metalness:.8}),h=new St({color:1120295,roughness:.88}),u=new St({color:16708551,emissive:16498468,emissiveIntensity:1.1}),f=new St({color:15680580,emissive:10033947,emissiveIntensity:.8}),d=new St({color:988970,roughness:.16,metalness:.65}),p=new St({color:14870768,roughness:.6}),v=new St({color:e%2===0?16317180:16639626,roughness:.5}),g=Zy(e),m=(W,it,pt,bt)=>{const $t=it.clone().sub(W),tt=new nt(new we(pt,pt,$t.length(),8),bt);tt.position.copy(W).add(it).multiplyScalar(.5),tt.quaternion.setFromUnitVectors(new T(0,1,0),$t.normalize()),n.add(tt)},_=new nt(new te(1.65,.22,3),a);_.position.y=.43,n.add(_);const x=new nt(new te(1.25,.12,2.5),l);x.position.y=.29,n.add(x);const y=new gr;y.moveTo(-.72,-1.5),y.lineTo(.72,-1.5),y.lineTo(.96,-.45),y.lineTo(.68,1.25),y.quadraticCurveTo(0,1.75,-.68,1.25),y.lineTo(-.96,-.45),y.closePath();const b=new Ps(y,{depth:.38,steps:1,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:3});b.rotateX(Math.PI/2),b.translate(0,1,0);const S=new nt(b,i);n.add(S);const E=new nt(new tn(.58,16,10),i);E.scale.set(1,.45,1.35),E.position.set(0,.78,1.05),n.add(E);const A=new nt(new te(.22,.04,1.25),c);A.position.set(0,1.04,.65),A.rotation.x=-.08,n.add(A);const M=new nt(new tn(.58,20,12),i);M.scale.set(.72,.28,1.35),M.position.set(0,.98,.35),n.add(M);for(const W of[-1,1]){const it=new nt(new al(.28,.95,5,10),i);it.rotation.x=Math.PI/2,it.position.set(W*.9,.68,-.1),n.add(it);const pt=new nt(new te(.05,.1,1.1),c);pt.position.set(W*1,.87,.05),n.add(pt);const bt=new nt(new te(.08,.24,.42),a);bt.position.set(W*.91,.76,.62),bt.rotation.y=W*.18,n.add(bt)}const w=new nt(new tn(.65,18,12),a);w.scale.set(1,.45,1.15),w.position.set(0,1.08,-.35),n.add(w);const L=new nt(new Mn(.58,.055,6,20),l);L.rotation.x=Math.PI/2,L.scale.z=1.15,L.position.set(0,1.18,-.35),n.add(L);const U=new nt(new we(.24,.31,.48,10),p);U.position.set(0,1.34,-.35),n.add(U),m(new T(-.23,1.48,-.25),new T(-.27,1.18,.25),.07,p),m(new T(.23,1.48,-.25),new T(.27,1.18,.25),.07,p);const z=new nt(new Mn(.25,.045,6,16),a);z.position.set(0,1.2,.28),n.add(z);const F=new nt(new tn(.38,18,14),i);F.position.set(0,1.76,-.28),F.scale.set(1,1.05,1),n.add(F);const V=new nt(new tn(.39,20,12),d);V.scale.set(.9,.38,.32),V.position.set(0,1.79,.25),V.rotation.x=-.12,n.add(V);const G=new nt(new tn(.395,16,8),new St({color:3718648,roughness:.12,metalness:.5,transparent:!0,opacity:.32}));G.scale.set(.72,.12,.2),G.position.set(0,1.86,.35),n.add(G);const j=new nt(new te(.08,.05,.52),c);j.position.set(0,2.14,-.28),n.add(j);for(const W of[-1,1]){m(new T(W*.48,1.12,.35),new T(W*.65,1.28,.42),.025,l);const it=new nt(new te(.25,.12,.18),c);it.position.set(W*.65,1.28,.42),n.add(it)}const X=new nt(new te(2.15,.1,.45),o);X.position.set(0,.52,1.62),n.add(X);const ct=new nt(new te(1.8,.04,.12),c);ct.position.set(0,.59,1.65),n.add(ct);const ut=new nt(new te(2,.055,.28),i);ut.position.set(0,.61,1.43),ut.rotation.x=-.18,n.add(ut);for(const W of[-1.08,1.08]){const it=new nt(new te(.08,.42,.55),c);it.position.set(W,.62,1.62),n.add(it)}for(const W of[-.62,.62]){const it=new nt(new te(.1,.65,.12),a);it.position.set(W,1.18,-1.35),n.add(it)}const gt=new nt(new te(1.95,.08,.48),i);gt.position.set(0,1.42,-1.42),gt.rotation.x=-.12,n.add(gt);const Dt=new nt(new te(1.45,.035,.14),c);Dt.position.set(0,1.49,-1.42),n.add(Dt);const Yt=new nt(new te(2.05,.055,.3),o);Yt.position.set(0,1.51,-1.58),Yt.rotation.x=-.2,n.add(Yt);for(const W of[-.98,.98]){const it=new nt(new te(.07,.32,.5),a);it.position.set(W,1.38,-1.42),n.add(it)}const Z=new nt(new te(1.3,.16,.45),a);Z.position.set(0,.42,-1.55),n.add(Z);for(const W of[-.45,0,.45]){const it=new nt(new te(.06,.28,.5),l);it.position.set(W,.42,-1.58),n.add(it)}for(const W of[-1,1])for(const it of[-1,1])m(new T(W*.55,.48,it*.75),new T(W*.98,.48,it),.045,l),m(new T(W*.55,.32,it*.75),new T(W*.98,.38,it),.035,a);for(const W of[-1.15,1.15])for(const it of[-1.05,1.05]){const pt=new Pe;pt.position.set(W,.48,it),pt.rotation.order="YXZ";const bt=new nt(new we(.48,.48,.38,20),h);bt.rotation.z=Math.PI/2,pt.add(bt);const $t=new nt(new Mn(.39,.075,6,20),h);$t.rotation.y=Math.PI/2,pt.add($t);const tt=new nt(new we(.27,.27,.4,16),l);tt.rotation.z=Math.PI/2,pt.add(tt);const lt=new nt(new we(.22,.22,.41,16),a);lt.rotation.z=Math.PI/2,pt.add(lt);const D=new nt(new we(.1,.1,.44,8),c);D.rotation.z=Math.PI/2,pt.add(D);for(let Pt=0;Pt<5;Pt+=1){const at=new nt(new te(.06,.42,.065),l);at.rotation.x=Pt/5*Math.PI*2,pt.add(at)}n.add(pt),this.wheels.push(pt),it>0&&this.frontWheels.push(pt)}for(const W of[-.48,.48]){const it=new nt(new te(.28,.14,.08),u);it.position.set(W,.76,1.78),n.add(it);const pt=new nt(new te(.32,.12,.07),f);pt.position.set(W,.72,-1.66),n.add(pt)}const ot=new nt(new te(.52,.26,.05),v);ot.position.set(0,.68,1.84),n.add(ot);const k=new nt(new Me(.46,.22),new Ee({map:g}));k.position.set(0,.68,1.87),n.add(k);for(const W of[-.35,.35]){const it=new nt(new we(.09,.12,.35,10),l);it.rotation.x=Math.PI/2,it.position.set(W,.48,-1.68),n.add(it)}return n.traverse(W=>{W instanceof nt&&(W.castShadow=!0,W.receiveShadow=!0)}),n}}const yl=["left","right","gas","brake","handbrake"],Ky=[...yl,"item","pause","restart","recovery"],lo=12;function vu(s){const t=document.querySelector(s);if(!t)throw new Error(`Brak elementu ${s}`);return t}function Zs(s){return yl.includes(s)}function xu(s){return s==="left"||s==="right"?"steering":"pedals"}class Jy{constructor(t){C(this,"root");C(this,"rotateScreen");C(this,"capable");C(this,"buttons",new Map);C(this,"pointers",new Map);C(this,"held",new Map);C(this,"portrait",null);C(this,"garage",!1);C(this,"releaseAll",()=>{var t;for(const e of[...this.pointers.keys()])this.releasePointer(e);for(const e of yl){const n=this.held.get(e);n&&n.size>0&&(n.clear(),this.callbacks.onHoldChange(e,!1)),(t=this.buttons.get(e))==null||t.classList.remove("active")}});C(this,"onRootPointerDown",t=>{if(t.pointerType==="mouse"&&t.button!==0||t.target instanceof Element&&t.target.closest('input[type="range"]')||t.target instanceof Element&&t.target.closest("[data-audio-toggle]"))return;const e=t.target instanceof Element?t.target.closest("[data-touch-action]"):null,n=e==null?void 0:e.dataset.touchAction;if(n&&!Zs(n))return;const i=n&&Zs(n)?[xu(n)]:["steering","pedals"],r=this.findHoldCandidate(t.clientX,t.clientY,i);r&&this.onPointerDown(t,r.action,r.button)});C(this,"onPointerMove",t=>{const e=this.pointers.get(t.pointerId);if(!e)return;t.preventDefault();const n=this.findHoldCandidate(t.clientX,t.clientY,[e.group]);this.setPointerAction(e,(n==null?void 0:n.action)??null,(n==null?void 0:n.button)??e.button)});C(this,"onPointerEnd",t=>{this.pointers.has(t.pointerId)&&(t.preventDefault(),this.releasePointer(t.pointerId))});C(this,"onVisibilityChange",()=>{document.hidden&&this.releaseAll()});C(this,"preventDefault",t=>{t.type==="touchmove"&&t.target instanceof Element&&t.target.closest('input[type="range"]')||t.preventDefault()});C(this,"refreshOrientation",()=>{if(!this.capable)return;const t=window.innerHeight>window.innerWidth;this.portrait!==t&&(this.portrait=t,document.documentElement.classList.toggle("touch-portrait",t),this.root.classList.toggle("hidden",!this.capable||this.garage||t),this.rotateScreen.classList.toggle("hidden",!t),t&&this.releaseAll(),this.callbacks.onPortraitChange(t))});if(this.callbacks=t,this.root=vu("#touch-controls"),this.rotateScreen=vu("#rotate-screen"),this.capable=navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(any-pointer: coarse)").matches,document.documentElement.classList.toggle("touch-capable",this.capable),this.capable){for(const e of document.querySelectorAll("[data-touch-action]")){const n=e.dataset.touchAction;Ky.includes(n)&&(this.buttons.set(n,e),Zs(n)&&this.held.set(n,new Set))}this.bindEvents()}this.refreshOrientation()}isHeld(t){var e;return(((e=this.held.get(t))==null?void 0:e.size)??0)>0}setRecoveryVisible(t){var e;(e=this.buttons.get("recovery"))==null||e.classList.toggle("hidden",!t)}setRaceControlsVisible(t){var e;for(const n of[".touch-steering",".touch-pedals",".touch-item"])(e=this.root.querySelector(n))==null||e.classList.toggle("hidden",!t)}setGarageMode(t){this.garage=t,this.root.classList.toggle("hidden",!this.capable||t||this.portrait===!0)}bindEvents(){var t;for(const[e,n]of this.buttons)Zs(e)||n.addEventListener("pointerdown",i=>{this.onPointerDown(i,e,n)}),n.addEventListener("lostpointercapture",i=>{const r=this.pointers.get(i.pointerId);(r==null?void 0:r.captureButton)===n&&this.releasePointer(i.pointerId)});window.addEventListener("pointerdown",this.onRootPointerDown,{capture:!0}),window.addEventListener("pointermove",this.onPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onPointerEnd),window.addEventListener("pointercancel",this.onPointerEnd),window.addEventListener("blur",this.releaseAll),window.addEventListener("pagehide",this.releaseAll),window.addEventListener("resize",this.refreshOrientation),window.addEventListener("orientationchange",this.refreshOrientation),(t=window.visualViewport)==null||t.addEventListener("resize",this.refreshOrientation),document.addEventListener("visibilitychange",this.onVisibilityChange),document.addEventListener("gesturestart",this.preventDefault),document.addEventListener("gesturechange",this.preventDefault),document.addEventListener("gestureend",this.preventDefault),document.addEventListener("dblclick",this.preventDefault),document.addEventListener("touchmove",this.preventDefault,{passive:!1}),document.addEventListener("contextmenu",this.preventDefault)}findHoldCandidate(t,e,n){const r=n.flatMap(a=>a==="steering"?["left","right"]:["gas","brake","handbrake"]).flatMap(a=>{const c=this.buttons.get(a);if(!c||c.classList.contains("hidden"))return[];const l=c.getBoundingClientRect();if(l.width===0||l.height===0)return[];const h={left:l.left-lo,right:l.right+lo,top:l.top-lo,bottom:l.bottom+lo};if(!(t>=h.left&&t<=h.right&&e>=h.top&&e<=h.bottom))return[];const f=t>=l.left&&t<=l.right&&e>=l.top&&e<=l.bottom,d=Math.hypot(t-(l.left+l.right)/2,e-(l.top+l.bottom)/2);return[{action:a,button:c,insideVisible:f,distance:d}]});r.sort((a,c)=>Number(c.insideVisible)-Number(a.insideVisible)||a.distance-c.distance);const o=r[0];return o?{action:o.action,button:o.button}:null}onPointerDown(t,e,n){if(t.pointerType==="mouse"&&t.button!==0)return;if(t.preventDefault(),t.stopPropagation(),!Zs(e)){this.callbacks.onAction(e);return}this.releasePointer(t.pointerId);const i={id:t.pointerId,group:xu(e),action:null,button:n,captureButton:n};this.pointers.set(t.pointerId,i),this.setPointerAction(i,e,n);try{n.setPointerCapture(t.pointerId)}catch{}}setPointerAction(t,e,n){t.action===e&&t.button===n||(t.action&&this.removeHeld(t,t.action),t.action=e,t.button=n,e&&this.addHeld(t,e,n))}addHeld(t,e,n){const i=this.held.get(e);i&&(i.size===0&&this.callbacks.onHoldChange(e,!0),i.add(t.id),n.classList.add("active"))}removeHeld(t,e){const n=this.held.get(e);n==null||n.delete(t.id),(n==null?void 0:n.size)===0&&this.callbacks.onHoldChange(e,!1),this.updateButton(t.button,e)}releasePointer(t){const e=this.pointers.get(t);if(e){this.pointers.delete(t),e.action&&this.removeHeld(e,e.action);try{e.captureButton.hasPointerCapture(t)&&e.captureButton.releasePointerCapture(t)}catch{}}}updateButton(t,e){var n;t.classList.toggle("active",(((n=this.held.get(e))==null?void 0:n.size)??0)>0)}}const Nd={"Światło, niebo i odbicia…":13,"Siatka i promienie trasy…":44,"Teren i podłoże…":150,"Nawierzchnia asfaltu…":42,"Krawężniki i pobocza…":26,"Szczegóły toru…":31,"Zabudowa i znaki…":31,"Podpory mostu…":38,"Drzewa i krzewy…":85,"Trawa i roślinność…":197,"Kamienie i kwiaty…":18,"Góry i horyzont…":894,"Chmury…":22,"Światła i cienie…":34,"Odbicia otoczenia…":119,"Postprocessing i bloomy…":31,"Samochód gracza…":63,"Samochód Czerwony…":33,"Samochód Zielony…":51,"Samochód Żółty…":49,"Odbicia aut i skrzynki…":37,"Sterowanie i interfejs…":33,"Przygotowuję impulsy wydechu…":180,"Wczytuję tekstury GPU…":34,"Kompiluję shadery sceny…":60,"Efekty i światła: 1/4…":58,"Efekty i światła: 2/4…":58,"Efekty i światła: 3/4…":58,"Efekty i światła: 4/4…":58,"Rozgrzewam postprocessing i efekty…":150,"Allokuję bufory GPU…":34,"Gotowe i zniknięcie…":516},zc={"Światło, niebo i odbicia…":53,"Siatka i promienie trasy…":37,"Teren i podłoże…":798,"Nawierzchnia asfaltu…":177,"Krawężniki i pobocza…":74,"Szczegóły toru…":97,"Zabudowa i znaki…":68,"Podpory mostu…":62,"Drzewa i krzewy…":333,"Trawa i roślinność…":1161,"Kamienie i kwiaty…":24,"Góry i horyzont…":5263,"Chmury…":23,"Światła i cienie…":34,"Odbicia otoczenia…":213,"Postprocessing i bloomy…":36,"Samochód gracza…":282,"Samochód Czerwony…":199,"Samochód Zielony…":193,"Samochód Żółty…":200,"Odbicia aut i skrzynki…":26,"Sterowanie i interfejs…":53,"Przygotowuję impulsy wydechu…":300,"Wczytuję tekstury GPU…":31,"Kompiluję shadery sceny…":105,"Efekty i światła: 1/4…":125,"Efekty i światła: 2/4…":125,"Efekty i światła: 3/4…":125,"Efekty i światła: 4/4…":125,"Rozgrzewam postprocessing i efekty…":132,"Allokuję bufory GPU…":16,"Gotowe i zniknięcie…":498},yu=100,Ua=.08,Qy=.995;function _u(s,t,e){return Math.max(t,Math.min(e,s))}function t_(){const s=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),t=window.matchMedia("(pointer: coarse)").matches;return s||t?zc:Nd}function e_(){return new Promise(s=>{requestAnimationFrame(()=>requestAnimationFrame(()=>s()))})}function n_(){return window.__turboLoader??null}class i_{constructor(t){C(this,"stageTimes",t_());C(this,"loadingStartedAt",performance.now());C(this,"totalPlanned",Object.values(Nd).reduce((t,e)=>t+e,0));C(this,"currentLabel",null);C(this,"stageStartedAt",0);C(this,"completedActual",0);C(this,"completedPlanned",0);C(this,"lastValue",Ua);C(this,"lastLabel","");C(this,"displayLabel","");C(this,"running",!0);C(this,"frame",0);C(this,"tick",()=>{this.running&&(this.render(),this.frame=requestAnimationFrame(this.tick))});this.loader=t,this.stageTimes===zc&&(this.totalPlanned=Object.values(zc).reduce((e,n)=>e+n,0)),this.frame=requestAnimationFrame(this.tick)}planned(t){return this.stageTimes[t]??yu}render(){var f;if(!this.currentLabel)return;const t=performance.now(),e=Math.max(0,t-this.loadingStartedAt),n=Math.max(0,t-this.stageStartedAt),i=this.planned(this.currentLabel),r=Math.max(0,this.totalPlanned-this.completedPlanned),o=Math.max(0,r-i),a=this.completedPlanned>0?_u(this.completedActual/this.completedPlanned,.25,8):1,c=Math.max(0,i*a-n),l=e+c+o*a,h=l>0?_u(e/l,0,1):0,u=Math.min(Qy,Ua+(1-Ua)*h);(u>this.lastValue+1e-4||this.lastLabel!==this.currentLabel)&&(this.lastValue=Math.max(this.lastValue,u),this.lastLabel=this.currentLabel,(f=this.loader)==null||f.update(this.lastValue,this.displayLabel||this.currentLabel))}async step(t,e=t){var i;const n=performance.now();t!==this.currentLabel&&(this.currentLabel&&(this.completedActual+=Math.max(0,n-this.stageStartedAt),this.completedPlanned+=this.planned(this.currentLabel)),t in this.stageTimes||(this.totalPlanned+=yu),this.currentLabel=t,this.displayLabel=e,this.stageStartedAt=n,this.lastLabel="",(i=this.loader)==null||i.update(this.lastValue,e)),this.render(),await e_()}stop(){this.running=!1,cancelAnimationFrame(this.frame)}finish(){var t;this.stop(),this.currentLabel=null,this.lastValue=1,(t=this.loader)==null||t.update(1,"Gotowe. Za chwilę start!")}}function s_(s,t){const e=new Set;t.environment instanceof Le&&e.add(t.environment),t.background instanceof Le&&e.add(t.background),t.traverse(n=>{const i="material"in n?Array.isArray(n.material)?n.material:[n.material]:[];for(const r of i)if(r)for(const o of Object.values(r))o instanceof Le&&e.add(o)});for(const n of e)s.initTexture(n)}const bo=24e3,qn=[1600,4e3,7200],Uo=[54,86.4,118.8,151.2],Mu=[1500,5e3,5700,6200,6500],wu=16,r_=.17,o_=["L","P","P","L","P","L","L","P"];function en(s,t,e){return Math.max(t,Math.min(e,s))}function zo(){var s;return((s=globalThis.performance)==null?void 0:s.now())??Date.now()}function Su(){return new Promise(s=>setTimeout(s,0))}function a_(s){let t=s|0;return()=>(t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function Fd(s){return Math.cbrt(en(s,.1,4))}function Od(s,t=1){const e=Math.abs(s),n=Fd(t),i=Uo.findIndex(r=>e<=r*n);return i<0?Uo.length:i}function bu(s,t,e=1){const n=Math.abs(s),i=Fd(e),r=en(Math.round(t??Od(n,e)),0,4),o=r===0?0:Uo[r-1]*i;if(r<4){const l=Uo[r]*i,h=en((n-o)/Math.max(1,l-o),0,1);return Mu[r]+(8400-Mu[r])*h}const a=180*i;return a<=180?6500+1500*en((n-o)/Math.max(1,a-o),0,1):n<=180?6500+1500*en((n-o)/Math.max(1,180-o),0,1):8e3+400*en((n-180)/Math.max(1,a-180),0,1)}async function c_(s,t){const e=Math.round(bo*120/s),n=e*wu,i=new Float32Array(n),r=a_(t),o=[],a=e/8;for(let d=0;d<wu;d+=1)for(let p=0;p<8;p+=1){const v=o_[p],g=(v==="P"?.55:1)*(.94+r()*.12),m=(r()*2-1)*a*.01/bo,_=v==="P"?.0012*Math.min(1,3e3/s):0;o.push({start:Math.round((d*8+p)*a+(_+m)*bo),amplitude:g})}const c=Math.max(3,Math.min(60,Math.floor(a*.55))),l=zo();for(let d=0;d<o.length;d+=1){const p=o[d];for(let v=0;v<c;v+=1){const g=v/(c-1),m=Math.sin(Math.PI*Math.pow(g,.6))*(1-g),_=(p.start+v)%n;i[_]+=p.amplitude*m}d%16===15&&zo()-l>12&&await Su()}let h=0;for(let d=0;d<n;d+=1)h+=i[d];h/=n;let u=0;for(let d=0;d<n;d+=1)i[d]-=h,u=Math.max(u,Math.abs(i[d]));const f=u>1e-5?.9/u:1;for(let d=0;d<n;d+=1)i[d]*=f;return await Su(),i}async function l_(){const s=zo(),t=[];for(let e=0;e<qn.length;e+=1)t.push(await c_(qn[e],20903+e*997));return zo()-s,t}let za=null,ho=null;function Bd(){return za?Promise.resolve(za):(ho||(ho=l_().then(s=>(za=s,s)).catch(s=>{throw ho=null,s})),ho)}async function h_(s){return(await Bd()).map(e=>{const n=s.createBuffer(1,e.length,bo);return n.getChannelData(0).set(e),n})}function u_(s){if(s<=qn[0])return[1,0,0];if(s>=qn[2])return[0,0,1];for(let t=0;t<qn.length-1;t+=1){const e=qn[t],n=qn[t+1];if(s<=n){const i=en((s-e)/(n-e),0,1),r=[0,0,0];return r[t]=Math.cos(i*Math.PI/2),r[t+1]=Math.sin(i*Math.PI/2),r}}return[0,0,1]}function d_(s){var e;const t=s;return((e=t.createStereoPanner)==null?void 0:e.call(t))??null}function f_(){const s=new Float32Array(2048),t=Math.tanh(.25);for(let e=0;e<s.length;e+=1){const n=e/(s.length-1)*2-1;s[e]=Math.tanh(2.2*n+.25)-t}return s}class Na{constructor(t,e,n,i,r,o){C(this,"sources",[]);C(this,"input");C(this,"driveGain");C(this,"voiceGain");C(this,"lowpass");C(this,"presence");C(this,"highshelf");C(this,"panner");C(this,"popSources",new Set);C(this,"rpm",1500);C(this,"shiftUntil",-1);this.context=t,this.noiseBuffer=i,this.variant=r;const a=t.currentTime;this.input=t.createGain(),this.input.gain.value=1,this.voiceGain=t.createGain(),this.voiceGain.gain.setValueAtTime(0,a);let c=this.input;const l=[[110,1,8],[230,1.1,3],[900,.9,5]];for(const[p,v,g]of l){const m=t.createBiquadFilter();m.type="peaking",m.frequency.value=p+r*2,m.Q.value=v,m.gain.value=g,c.connect(m),c=m}this.driveGain=t.createGain(),this.driveGain.gain.value=.35,c.connect(this.driveGain);const h=t.createWaveShaper();h.curve=f_(),h.oversample="4x",this.driveGain.connect(h),this.lowpass=t.createBiquadFilter(),this.lowpass.type="lowpass",this.lowpass.Q.value=.6,this.lowpass.frequency.value=781,h.connect(this.lowpass);const u=t.createBiquadFilter();u.type="highpass",u.frequency.value=45,u.Q.value=.7,this.lowpass.connect(u),this.presence=t.createBiquadFilter(),this.presence.type="peaking",this.presence.frequency.value=1500,this.presence.Q.value=.8,this.presence.gain.value=0,u.connect(this.presence),this.highshelf=t.createBiquadFilter(),this.highshelf.type="highshelf",this.highshelf.frequency.value=2200,this.highshelf.gain.value=0,this.presence.connect(this.highshelf);const f=t.createBiquadFilter();f.type="lowshelf",f.frequency.value=180,f.gain.value=5,this.highshelf.connect(f),f.connect(this.voiceGain),this.panner=o?d_(t):null,this.panner?(this.voiceGain.connect(this.panner),this.panner.connect(e)):this.voiceGain.connect(e);const d=[0,.137,.271];for(let p=0;p<qn.length;p+=1){const v=n[p];if(!v)continue;const g=t.createBufferSource(),m=t.createGain();g.buffer=v,g.loop=!0,g.playbackRate.value=1,m.gain.setValueAtTime(0,a),g.connect(m),m.connect(this.input),g.start(a,d[p]%v.duration),this.sources.push({source:g,gain:m,layer:p})}}loadValues(t){const e=en(this.rpm/8e3,0,1);return{drive:.35+3.2*t,lowpass:500+900*e+t*(2500+4e3*e),presence:9*t,highshelf:(11-4*e)*t}}applyLoad(t,e,n){const i=this.loadValues(t),r=(o,a)=>{n?(o.cancelScheduledValues(e),o.setValueAtTime(a,e)):o.setTargetAtTime(a,e,.015)};r(this.driveGain.gain,i.drive),r(this.lowpass.frequency,i.lowpass),r(this.presence.gain,i.presence),r(this.highshelf.gain,i.highshelf)}setShift(t,e,n){this.rpm=en(n,0,8400),this.shiftUntil=t+.2;const i=(r,o)=>{r.cancelScheduledValues(t),r.setValueAtTime(o(e),t),r.linearRampToValueAtTime(o(.1),t+.08),r.linearRampToValueAtTime(o(1.12),t+.2)};i(this.driveGain.gain,r=>this.loadValues(r).drive),i(this.lowpass.frequency,r=>this.loadValues(r).lowpass),i(this.presence.gain,r=>this.loadValues(r).presence),i(this.highshelf.gain,r=>this.loadValues(r).highshelf)}setState(t,e=!1,n=this.context.currentTime){var u;const i=e?.001:.015;this.rpm=en(t.rpm,0,8400);const r=u_(this.rpm),o=en(t.load??(t.handbrake?t.throttle>0?.5:0:t.throttle),0,1.12),a=(f,d)=>{e?(f.cancelScheduledValues(n),f.setValueAtTime(d,n)):f.setTargetAtTime(d,n,i)};(e||n>=this.shiftUntil)&&this.applyLoad(o,n,e);const c=this.rpm*t.pitchScale;for(const{source:f,gain:d,layer:p}of this.sources)a(f.playbackRate,en(c/qn[p],.6,1.6)),a(d.gain,r[p]);const l=1+this.variant*.025,h=.62+.03*o;a(this.voiceGain.gain,t.gain*r_*l*h*(t.braking?.82:1)),(u=this.panner)==null||u.pan.setTargetAtTime(en(t.pan,-1,1),n,.06)}exhaustPop(){const t=this.context.currentTime,e=this.context.createBufferSource(),n=this.context.createBiquadFilter(),i=this.context.createGain();e.buffer=this.noiseBuffer,n.type="bandpass",n.frequency.value=1250+this.variant*90,n.Q.value=1.4,i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.07,t+.003),i.gain.exponentialRampToValueAtTime(.001,t+.085),e.connect(n),n.connect(i),i.connect(this.voiceGain),e.start(t),e.stop(t+.1),this.popSources.add(e),e.addEventListener("ended",()=>this.popSources.delete(e),{once:!0})}dispose(){const t=this.context.currentTime;this.voiceGain.gain.setTargetAtTime(0,t,.01);for(const{source:e}of this.sources)try{e.stop(t+.04)}catch{}for(const e of this.popSources)try{e.stop(t+.04)}catch{}this.popSources.clear()}}const p_=1.02,m_=130,kd=60/m_/4,g_=36,To=g_*16;function ze(s,t,e){return Math.max(t,Math.min(e,s))}function v_(s,t=1){const e=Math.max(1,Math.floor(s.sampleRate*t)),n=s.createBuffer(1,e,s.sampleRate),i=n.getChannelData(0);let r=20903;for(let o=0;o<e;o+=1)r=Math.imul(r,1664525)+1013904223|0,i[o]=(r>>>0)/4294967296*2-1;return n}function _l(s){var e;const t=s;return((e=t.createStereoPanner)==null?void 0:e.call(t))??null}function Li(s,t,e){const n=s.createOscillator(),i=s.createGain(),r=Math.min(e.attack??.005,e.duration*.4),o=Math.min(e.release??.06,e.duration*.6);n.type=e.type??"sine",n.frequency.setValueAtTime(Math.max(1,e.frequency),e.when),n.detune.setValueAtTime(e.detune??0,e.when),e.endFrequency&&n.frequency.exponentialRampToValueAtTime(Math.max(1,e.endFrequency),e.when+e.duration),i.gain.setValueAtTime(0,e.when),i.gain.linearRampToValueAtTime(e.gain,e.when+r),i.gain.setValueAtTime(e.gain,e.when+Math.max(r,e.duration-o)),i.gain.linearRampToValueAtTime(0,e.when+e.duration),n.connect(i);let a=i;if(e.filterFrequency){const l=s.createBiquadFilter();l.type=e.filterType??"lowpass",l.frequency.setValueAtTime(e.filterFrequency,e.when),e.filterEndFrequency&&l.frequency.exponentialRampToValueAtTime(e.filterEndFrequency,e.when+e.duration),l.Q.value=e.filterQ??.7,a.connect(l),a=l}if(e.duck){const l=s.createGain();l.gain.setValueAtTime(1,e.when),l.gain.linearRampToValueAtTime(.38,e.when+.008),l.gain.linearRampToValueAtTime(1,e.when+.19),a.connect(l),a=l}const c=e.pan===void 0?null:_l(s);return c?(c.pan.setValueAtTime(ze(e.pan??0,-1,1),e.when),a.connect(c),c.connect(t)):a.connect(t),n.start(e.when),n.stop(e.when+e.duration+.02),{source:n,gain:i}}function Nc(s,t,e,n){const i=s.createBufferSource(),r=s.createBiquadFilter(),o=s.createGain(),a=Math.min(.004,n.duration*.3),c=Math.min(.08,n.duration*.6);i.buffer=e,i.loop=!0,i.playbackRate.value=n.playbackRate??1,r.type=n.filterType??"lowpass",r.frequency.setValueAtTime(n.frequency??1e3,n.when),r.Q.value=n.q??.7,o.gain.setValueAtTime(0,n.when),o.gain.linearRampToValueAtTime(n.gain,n.when+a),o.gain.setValueAtTime(n.gain,n.when+Math.max(a,n.duration-c)),o.gain.linearRampToValueAtTime(0,n.when+n.duration),i.connect(r),r.connect(o);const l=n.pan===void 0?null:_l(s);return l?(l.pan.setValueAtTime(ze(n.pan??0,-1,1),n.when),o.connect(l),l.connect(t)):o.connect(t),i.start(n.when),i.stop(n.when+n.duration+.02),{source:i,gain:o}}class x_{constructor(t,e,n){C(this,"rollingGain");C(this,"rollingFilter");C(this,"squealGain");C(this,"squealFilters",[]);C(this,"sources",[]);const i=t.createBufferSource();i.buffer=n,i.loop=!0,this.rollingFilter=t.createBiquadFilter(),this.rollingFilter.type="lowpass",this.rollingFilter.frequency.value=620,this.rollingFilter.Q.value=.55,this.rollingGain=t.createGain(),this.rollingGain.gain.value=0,i.connect(this.rollingFilter),this.rollingFilter.connect(this.rollingGain),this.rollingGain.connect(e),i.start(),this.sources.push(i);const r=t.createBufferSource();r.buffer=n,r.loop=!0,this.squealGain=t.createGain(),this.squealGain.gain.value=0,this.squealGain.connect(e);for(const[c,l]of[820,1160].entries()){const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=l,h.Q.value=13+c*3;const u=t.createGain();u.gain.value=c===0?.8:.45,r.connect(h),h.connect(u),u.connect(this.squealGain),this.squealFilters.push(h)}const o=t.createOscillator(),a=t.createGain();o.frequency.value=6.2,a.gain.value=95,o.connect(a);for(const c of this.squealFilters)a.connect(c.frequency);o.start(),this.sources.push(r),r.start()}setState(t){const e=this.sources[0].context.currentTime,n=ze(Math.abs(t.speedKmh)/100,0,1);let i=0,r=620,o=0;if(!t.falling){t.surface==="grass"?(i=n*.065*10**(-4/20),r=360):t.surface==="curb"?(i=n*.085*10**(-4/20),r=1450):i=n*.012;const a=t.slipAngle===void 0?Math.abs(t.slip??(t.skid?.3:0))*20:Math.abs(t.slipAngle)*180/Math.PI,c=ze((a-6)/24,0,1),l=t.handbrake?.9:0,h=Math.max(c,l);o=n*h*.19,t.surface==="grass"&&(o*=.25)}this.rollingGain.gain.setTargetAtTime(Math.min(.16,i),e,.06),this.rollingFilter.frequency.setTargetAtTime(r,e,.08),this.squealGain.gain.setTargetAtTime(Math.min(.16,o),e,.045),this.squealFilters.forEach((a,c)=>{a.frequency.setTargetAtTime((c===0?820:1160)+n*170,e,.08)})}dispose(){for(const t of this.sources)try{t.stop()}catch{}}}function y_(s,t,e,n,i,r,o,a){const c=s.createGain();c.gain.setValueAtTime(ze(o,0,1),i);const l=_l(s);l?(l.pan.setValueAtTime(ze(r,-1,1),i),c.connect(l),l.connect(t)):c.connect(t);const h=[],u=d=>{h.push(Li(s,c,d))},f=d=>{h.push(Nc(s,c,e,d))};switch(n){case"pickup":u({when:i,duration:.16,frequency:520,endFrequency:880,gain:.12}),u({when:i+.045,duration:.13,frequency:780,endFrequency:1170,gain:.065,type:"triangle"});break;case"fire":f({when:i,duration:.18,gain:.16,filterType:"bandpass",frequency:900}),u({when:i,duration:.22,frequency:150,endFrequency:55,gain:.16,type:"sawtooth"});break;case"hit":case"collision":f({when:i,duration:.25,gain:.22,frequency:520}),u({when:i,duration:.28,frequency:95,endFrequency:40,gain:.2,type:"triangle"});break;case"oil":case"oilHit":f({when:i,duration:.34,gain:.11,frequency:350,playbackRate:.65});break;case"shield":u({when:i,duration:.36,frequency:300,endFrequency:900,gain:.1,type:"sine"}),u({when:i+.04,duration:.3,frequency:600,endFrequency:1200,gain:.045,type:"triangle"});break;case"shieldBlock":u({when:i,duration:.26,frequency:880,gain:.1,type:"sine"}),u({when:i,duration:.22,frequency:1320,gain:.055,type:"sine"}),f({when:i,duration:.12,gain:.07,filterType:"highpass",frequency:1800});break;case"fall":u({when:i,duration:.72,frequency:220,endFrequency:55,gain:.13,type:"sawtooth"}),f({when:i,duration:.55,gain:.06,frequency:600,playbackRate:.7});break;case"recover":u({when:i,duration:.22,frequency:220,endFrequency:440,gain:.08,type:"triangle"});break;case"countdown":{const d=440+ze(a,0,3)*110;u({when:i,duration:.14,frequency:d,gain:.1,type:"square"});break}case"start":for(const[d,p]of[440,554.37,659.25].entries())u({when:i+d*.055,duration:.42,frequency:p,gain:.075,type:"triangle"});break;case"turbo":u({when:i,duration:2.4,frequency:850,endFrequency:2500,gain:.055,type:"sine",attack:.08,release:.4}),u({when:i,duration:2.4,frequency:1700,endFrequency:3700,gain:.025,type:"triangle",attack:.12,release:.4}),f({when:i,duration:2.4,gain:.025,filterType:"highpass",frequency:1400});break;case"finish":{[523.25,659.25,783.99,1046.5].forEach((p,v)=>u({when:i+v*.13,duration:.34,frequency:p,gain:.075,type:"triangle"}));break}}return{sources:h.map(d=>d.source),gains:h.map(d=>d.gain),output:c}}const Tu=[[50,53,57,60],[46,50,53,57],[48,52,55,59],[55,59,62,65],[53,57,60,64],[50,53,57,60],[48,52,55,59],[55,59,62,65]],Eu=[38,34,36,43,41,38,36,43],__=[62,null,65,64,62,null,69,67,65,null,64,62,60,null,57,null],uo=s=>440*2**((s-69)/12);function M_(s){return s<4?{name:"intro",gain:.75,drums:!1,melody:!1}:s<12?{name:"a",gain:.85,drums:!0,melody:!1}:s<20?{name:"b",gain:1,drums:!0,melody:!0}:s<24?{name:"breakdown",gain:.75,drums:!1,melody:!1}:s<28?{name:"build",gain:.72+(s-24)*.07,drums:!0,melody:!1}:{name:"final",gain:1,drums:!0,melody:!0}}function w_(s,t,e,n,i){const r=(n%To+To)%To,o=Math.floor(r/16),a=r%16,c=M_(o),l=Tu[o%Tu.length],h=Eu[o%Eu.length],u=c.gain;if(a===0)for(const[f,d]of l.entries())for(const p of[-1,1])Li(s,t,{when:i,duration:kd*16*1.04,frequency:uo(d+12),gain:.03*u,type:"sawtooth",attack:.16,release:.42,detune:p*(6+f),pan:p*.55,filterType:"lowpass",filterFrequency:900+u*300,filterEndFrequency:2800+u*1200,filterQ:.8,duck:!0});if(a%2===0&&Li(s,t,{when:i,duration:.22,frequency:uo(h),gain:.014*u,type:"sawtooth",release:.07,filterType:"lowpass",filterFrequency:700,filterEndFrequency:120,filterQ:2.2,duck:!0}),a%2===0){const f=[0,2,1,3,2,1,3,0],d=l[f[(a/2+Math.floor(o/4))%f.length]]+24;Li(s,t,{when:i,duration:.12,frequency:uo(d),gain:.045*u,type:"sawtooth",release:.045,pan:a%4===0?-.35:.35,filterType:"lowpass",filterFrequency:2200,filterEndFrequency:4e3})}if(c.melody&&a%2===0){const f=__[a];f!==null&&Li(s,t,{when:i,duration:.24,frequency:uo(f+(c.name==="final"?12:0)),gain:.05*u,type:"triangle",attack:.018,release:.09,filterType:"lowpass",filterFrequency:3200})}c.drums&&a%4===0&&Li(s,t,{when:i,duration:.19,frequency:150,endFrequency:43,gain:.045*u,type:"sine",release:.09}),c.drums&&(a===4||a===12)&&(Nc(s,t,e,{when:i,duration:.14,gain:.12*u,filterType:"bandpass",frequency:1800,q:.8}),Li(s,t,{when:i,duration:.1,frequency:185,endFrequency:120,gain:.025*u,type:"triangle",release:.05})),c.drums&&a%2===0&&Nc(s,t,e,{when:i,duration:.038,gain:.035*u,filterType:"highpass",frequency:6500,pan:a%4===0?-.2:.2})}class Au{constructor(t,e,n){C(this,"timer",null);C(this,"step",0);C(this,"nextStepTime",0);this.context=t,this.destination=e,this.buffer=n}start(){this.timer===null&&(this.nextStepTime=this.context.currentTime+.05,this.schedule(),this.timer=setInterval(()=>this.schedule(),100))}stop(){this.timer!==null&&clearInterval(this.timer),this.timer=null}schedule(){for(;this.nextStepTime<this.context.currentTime+.35;)w_(this.context,this.destination,this.buffer,this.step,this.nextStepTime),this.nextStepTime+=kd,this.step=(this.step+1)%To}}class S_{constructor(){C(this,"context",null);C(this,"master",null);C(this,"sfxBus",null);C(this,"musicBus",null);C(this,"buffer",null);C(this,"playerVoice",null);C(this,"opponentVoices",[]);C(this,"surfaceVoice",null);C(this,"music",null);C(this,"activeEffects",new Set);C(this,"opponentCount",3);C(this,"lastFrame",null);C(this,"paused",!1);C(this,"hidden",!1);C(this,"blurred",!1);C(this,"musicOn",this.readSetting("music",!0));C(this,"sfxOn",this.readSetting("sfx",!0));C(this,"engineBuffers",[]);C(this,"graphReady",!1);C(this,"graphBuilding",!1);C(this,"gesturesAttached",!1);C(this,"currentGear",-1);C(this,"currentRpm",1500);C(this,"shiftStarted",-1);C(this,"shiftFromLoad",0);C(this,"currentLoad",0);C(this,"lastLoadTime",null);C(this,"musicDuck",!1);C(this,"previousThrottle",0);C(this,"popBurstRemaining",0);C(this,"nextPopTime",0);C(this,"onVisibilityChange",()=>{var t,e;this.hidden=document.hidden,this.hidden?(this.stopEffects(),(t=this.music)==null||t.stop()):!this.paused&&!this.blurred&&(this.resumeContext(),this.musicOn&&((e=this.music)==null||e.start())),this.applyMaster()});C(this,"onBlur",()=>{var t;this.blurred=!0,this.stopEffects(),(t=this.music)==null||t.stop(),this.applyMaster()});C(this,"onFocus",()=>{var t;this.blurred=!1,!this.paused&&!this.hidden&&(this.resumeContext(),this.musicOn&&((t=this.music)==null||t.start())),this.applyMaster()});C(this,"onPageHide",()=>{var t;this.hidden=!0,this.stopEffects(),(t=this.music)==null||t.stop(),this.applyMaster()});C(this,"onPageShow",()=>{var t;this.hidden=!1,!this.paused&&!this.blurred&&(this.resumeContext(),this.musicOn&&((t=this.music)==null||t.start())),this.applyMaster()});C(this,"onContextStateChange",()=>{var t;((t=this.context)==null?void 0:t.state)==="running"?this.removeGestureListeners():(this.attachGestureListeners(),!this.paused&&!this.hidden&&!this.blurred&&this.resumeContext())});C(this,"onGesture",()=>{this.unlock(),this.resumeContext()});typeof window>"u"||(document.addEventListener("visibilitychange",this.onVisibilityChange),window.addEventListener("blur",this.onBlur),window.addEventListener("focus",this.onFocus),window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),this.attachGestureListeners())}get musicEnabled(){return this.musicOn}get sfxEnabled(){return this.sfxOn}get unlocked(){return this.context!==null}async prepare(t){t&&await t("Przygotowuję impulsy wydechu…"),await Bd()}setOpponentCount(t){if(this.opponentCount=Math.max(0,t),!(!this.context||!this.sfxBus||!this.buffer||!this.graphReady)){for(const e of this.opponentVoices)e.dispose();this.opponentVoices=Array.from({length:this.opponentCount},(e,n)=>new Na(this.context,this.sfxBus,this.engineBuffers,this.buffer,n+1,!0))}}unlock(){if(!(typeof window>"u")){if(!this.context){if(this.paused||this.hidden||this.blurred)return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t;this.context=e;const n=e.createDynamicsCompressor();n.threshold.value=-10,n.knee.value=8,n.ratio.value=4,n.attack.value=.003,n.release.value=.25,this.master=e.createGain(),this.master.gain.value=0;const i=e.createDynamicsCompressor();i.threshold.value=-1.5,i.knee.value=0,i.ratio.value=20,i.attack.value=.001,i.release.value=.1,n.connect(this.master),this.master.connect(i),i.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxOn?.75:0,this.sfxBus.connect(n),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicOn?1.1:0,this.musicBus.connect(n),this.buffer=v_(e),e.addEventListener("statechange",this.onContextStateChange)}this.resumeContext(),this.ensureGraph(),this.applyMaster()}}ensureGraph(){const t=this.context;!t||!this.sfxBus||!this.buffer||this.graphReady||this.graphBuilding||(this.graphBuilding=!0,h_(t).then(e=>{this.context!==t||!this.sfxBus||!this.buffer||(this.engineBuffers=e,this.playerVoice=new Na(t,this.sfxBus,e,this.buffer,0,!1),this.opponentVoices=Array.from({length:this.opponentCount},(n,i)=>new Na(t,this.sfxBus,e,this.buffer,i+1,!0)),this.surfaceVoice=new x_(t,this.sfxBus,this.buffer),this.graphReady=!0,this.graphBuilding=!1,this.musicOn&&!this.isSilent&&(this.music??(this.music=new Au(t,this.musicBus,this.buffer)),this.music.start()),this.applyMaster(),this.lastFrame&&this.update(this.lastFrame))}).catch(()=>{this.graphBuilding=!1}))}resumeContext(){const t=this.context;if(!t){this.attachGestureListeners();return}if(t.state==="running"){this.removeGestureListeners();return}t.resume().then(()=>{t.state==="running"&&this.removeGestureListeners()}).catch(()=>{this.attachGestureListeners()})}setMusicEnabled(t){var e;this.musicOn=t,this.writeSetting("music",t),!(!this.context||!this.musicBus)&&(this.updateMusicGain(),t&&!this.paused&&!this.hidden&&!this.blurred?(this.music??(this.music=new Au(this.context,this.musicBus,this.buffer)),this.music.start()):(e=this.music)==null||e.stop())}setSfxEnabled(t){this.sfxOn=t,this.writeSetting("sfx",t),this.context&&this.sfxBus&&this.sfxBus.gain.setTargetAtTime(t?.75:0,this.context.currentTime,.04),t||this.stopEffects()}setPaused(t){var e,n;this.paused=t,t?(this.stopEffects(),(e=this.music)==null||e.stop()):(this.resumeContext(),this.musicOn&&!this.hidden&&!this.blurred&&((n=this.music)==null||n.start())),this.applyMaster()}resetRace(){var t;this.stopEffects(),this.currentGear=-1,this.currentRpm=1500,this.currentLoad=0,this.lastLoadTime=((t=this.context)==null?void 0:t.currentTime)??null,this.shiftStarted=-1,this.shiftFromLoad=0,this.musicDuck=!1,this.updateMusicGain(),this.popBurstRemaining=0,this.previousThrottle=0,this.context&&this.playerVoice&&this.playerVoice.setState({rpm:1500,throttle:0,load:0,braking:!1,gain:.32,pan:0,pitchScale:1},!0)}update(t){if(this.lastFrame=t,!this.context||!this.playerVoice||!this.surfaceVoice||this.isSilent)return;const e=this.context.currentTime,n=t.player,i=n.countdown??!1,r=ze(n.countdownThrottle??0,0,1),o=n.handbrake??!1,a=n.power??1,c=ze(n.turbo??0,0,1),l=n.gear??Od(n.speedKmh,a),h=i?1500:bu(n.speedKmh,l,a);if(this.currentGear<0)this.currentGear=l,this.currentRpm=h,this.currentLoad=0,this.lastLoadTime=e;else if(l!==this.currentGear){const g=l>this.currentGear;this.currentGear=l,g&&!i&&(this.shiftStarted=e,this.shiftFromLoad=this.currentLoad,this.playerVoice.setShift(e,this.currentLoad,h))}let u=h,f=0;i?r>0&&(u=5e3,f=1):o?n.throttle>0&&(u+=600,f=.5):f=Math.max(ze(n.throttle,0,1),n.throttle>=0?c:0),i||(u*=1+Math.sin(e*.72)*.008);const d=this.lastLoadTime===null?0:ze(e-this.lastLoadTime,0,.25);if(this.lastLoadTime=e,this.shiftStarted>=0){const g=e-this.shiftStarted;g<.08?this.currentLoad=this.shiftFromLoad+(.1-this.shiftFromLoad)*(g/.08):g<.2?this.currentLoad=.1+(1.12-.1)*((g-.08)/.12):(this.shiftStarted=-1,this.currentLoad=f)}else if(d<=0)this.currentLoad=f;else{const g=f>this.currentLoad?.04:.09,m=d/g;this.currentLoad+=ze(f-this.currentLoad,-m,m)}this.currentRpm=u,this.previousThrottle>.55&&n.throttle<.08&&u>6e3&&!i&&(this.popBurstRemaining=2+Math.floor(Math.random()*3),this.nextPopTime=e+.06+Math.random()*.12),this.popBurstRemaining>0&&e>=this.nextPopTime&&(this.playerVoice.exhaustPop(),this.popBurstRemaining-=1,this.nextPopTime=e+.06+Math.random()*.12),this.previousThrottle=i?r:n.throttle,this.playerVoice.setState({rpm:u,throttle:i?r:n.throttle,load:this.currentLoad,handbrake:o,braking:n.braking,gain:n.falling?0:.32,pan:0,pitchScale:1},!1,e),this.surfaceVoice.setState(n);const p=this.currentLoad>.8;p!==this.musicDuck&&(this.musicDuck=p,this.updateMusicGain());const v=t.listener;t.opponents.forEach((g,m)=>{const _=this.opponentVoices[m];if(!_)return;const x=g.position.x-v.position.x,y=g.position.y-v.position.y,b=g.position.z-v.position.z,S=Math.max(.001,Math.hypot(x,y,b)),E=(x*v.right.x+y*v.right.y+b*v.right.z)/S,A=g.velocity.x-v.velocity.x,M=g.velocity.y-v.velocity.y,w=g.velocity.z-v.velocity.z,L=(x*A+y*M+b*w)/S,U=ze(1-L/343,.82,1.18),z=ze(g.throttle??.8,-1,1),F=g.handbrake??!1,V=!F&&z>=0?ze(g.turbo??0,0,1):0,G=F?z>0?.5:0:Math.max(ze(z,0,1),V),j=bu(g.speedKmh,g.gear,g.power??1)*(1+Math.sin(e*.65+m)*.008)+(F&&z>0?600:0);_.setState({rpm:j,throttle:z,load:G,handbrake:F,braking:!1,gain:g.active?.13/(1+(S/12)**2):0,pan:ze(E*.85,-1,1),pitchScale:U},!1,e)})}playEffect(t,e,n=0){if(!this.context||!this.sfxBus||!this.buffer||!this.sfxOn||this.isSilent)return;let i=0,r=1;if(e&&this.lastFrame){const c=this.lastFrame.listener,l=e.x-c.position.x,h=e.y-c.position.y,u=e.z-c.position.z,f=Math.max(.001,Math.hypot(l,h,u));i=(l*c.right.x+h*c.right.y+u*c.right.z)/f*.85,r=ze(1/(1+f/18),.12,1)}const o=y_(this.context,this.sfxBus,this.buffer,t,this.context.currentTime,i,r,n);this.activeEffects.add(o);let a=o.sources.length;for(const c of o.sources)c.addEventListener("ended",()=>{a-=1,a===0&&this.activeEffects.delete(o)},{once:!0})}get isSilent(){return this.paused||this.hidden||this.blurred}updateMusicGain(){if(!this.context||!this.musicBus)return;const t=this.musicDuck?10**(-2/20):1;this.musicBus.gain.setTargetAtTime(this.musicOn?1.1*t:0,this.context.currentTime,.015)}applyMaster(){!this.context||!this.master||this.master.gain.setTargetAtTime(this.isSilent?0:p_,this.context.currentTime,.025)}stopEffects(){if(!this.context)return;const t=this.context.currentTime;for(const e of this.activeEffects){e.output.gain.cancelScheduledValues(t),e.output.gain.setTargetAtTime(0,t,.01);for(const n of e.sources)try{n.stop(t+.04)}catch{}}this.activeEffects.clear()}attachGestureListeners(){if(this.gesturesAttached||typeof window>"u")return;const t=["pointerdown","pointerup","touchend","click","keydown"];for(const e of t)window.addEventListener(e,this.onGesture,{capture:!0,passive:!0});this.gesturesAttached=!0}removeGestureListeners(){if(!this.gesturesAttached||typeof window>"u")return;const t=["pointerdown","pointerup","touchend","click","keydown"];for(const e of t)window.removeEventListener(e,this.onGesture,{capture:!0});this.gesturesAttached=!1}readSetting(t,e){try{const n=localStorage.getItem(`race-game-audio-${t}`);return n===null?e:n==="1"}catch{return e}}writeSetting(t,e){try{localStorage.setItem(`race-game-audio-${t}`,e?"1":"0")}catch{}}}const Je=720,Cu=1/18,fo=7;function b_(s){return(s%Je+Je)%Je}class T_{constructor(t,e,n){C(this,"context");C(this,"staticCanvas");C(this,"staticContext");C(this,"points",new Float32Array((Je+1)*2));C(this,"rawPoints",new Float32Array((Je+1)*2));C(this,"karts");C(this,"colors");C(this,"forwardX");C(this,"forwardZ");C(this,"rightX");C(this,"rightZ");C(this,"highU");C(this,"minX");C(this,"minY");C(this,"mapScale");C(this,"offsetX");C(this,"offsetY");C(this,"startLine",new Float32Array(4));C(this,"size",150);C(this,"pixelRatio",1);C(this,"accumulator",0);const i=t.getContext("2d"),r=document.createElement("canvas"),o=r.getContext("2d");if(!i||!o)throw new Error("Nie można utworzyć mapki");this.context=i,this.staticCanvas=r,this.staticContext=o,this.karts=n,this.colors=n.map(p=>`#${p.color.toString(16).padStart(6,"0")}`);const a=e.tangentAt(0);a.y=0,a.normalize(),this.forwardX=a.x,this.forwardZ=a.z,this.rightX=-a.z,this.rightZ=a.x,this.highU=e.overpass.highU;let c=1/0,l=-1/0,h=1/0,u=-1/0;for(let p=0;p<=Je;p+=1){const v=e.curve.getPointAt(p/Je),g=v.x*this.rightX+v.z*this.rightZ,m=-(v.x*this.forwardX+v.z*this.forwardZ);this.rawPoints[p*2]=g,this.rawPoints[p*2+1]=m,c=Math.min(c,g),l=Math.max(l,g),h=Math.min(h,m),u=Math.max(u,m)}this.minX=c,this.minY=h,this.mapScale=1/Math.max(l-c,u-h,1),this.offsetX=(1-(l-c)*this.mapScale)*.5,this.offsetY=(1-(u-h)*this.mapScale)*.5;for(let p=0;p<=Je;p+=1)this.points[p*2]=(this.rawPoints[p*2]-c)*this.mapScale+this.offsetX,this.points[p*2+1]=(this.rawPoints[p*2+1]-h)*this.mapScale+this.offsetY;const f=e.positionAt(0,-Wt/2,0),d=e.positionAt(0,Wt/2,0);this.startLine[0]=this.normalizeX(f.x*this.rightX+f.z*this.rightZ),this.startLine[1]=this.normalizeY(-(f.x*this.forwardX+f.z*this.forwardZ)),this.startLine[2]=this.normalizeX(d.x*this.rightX+d.z*this.rightZ),this.startLine[3]=this.normalizeY(-(d.x*this.forwardX+d.z*this.forwardZ)),this.resize()}normalizeX(t){return(t-this.minX)*this.mapScale+this.offsetX}normalizeY(t){return(t-this.minY)*this.mapScale+this.offsetY}screenX(t){return fo+t*(this.size-fo*2)}screenY(t){return fo+t*(this.size-fo*2)}resize(){const t=this.context.canvas.getBoundingClientRect();this.size=Math.max(1,Math.round(t.width||150)),this.pixelRatio=Math.min(window.devicePixelRatio||1,2);const e=Math.round(this.size*this.pixelRatio);this.context.canvas.width=e,this.context.canvas.height=e,this.staticCanvas.width=e,this.staticCanvas.height=e,this.context.setTransform(this.pixelRatio,0,0,this.pixelRatio,0,0),this.staticContext.setTransform(this.pixelRatio,0,0,this.pixelRatio,0,0),this.drawStatic(),this.update(0,!0)}strokeTrack(t,e,n,i,r){t.beginPath();for(let o=e;o<=n;o+=1){const a=b_(o)*2,c=this.screenX(this.points[a]),l=this.screenY(this.points[a+1]);o===e?t.moveTo(c,l):t.lineTo(c,l)}t.lineWidth=i,t.strokeStyle=r,t.stroke()}drawStatic(){const t=this.staticContext;t.clearRect(0,0,this.size,this.size),t.lineCap="round",t.lineJoin="round",this.strokeTrack(t,0,Je,9,"rgba(2, 6, 23, 0.88)"),this.strokeTrack(t,0,Je,5,"rgba(148, 163, 184, 0.82)"),this.strokeTrack(t,0,Je,1,"rgba(226, 232, 240, 0.32)");const e=Math.floor((this.highU-.035)*Je),n=Math.ceil((this.highU+.035)*Je);this.strokeTrack(t,e,n,9,"rgba(2, 6, 23, 0.96)"),this.strokeTrack(t,e,n,5,"rgba(203, 213, 225, 0.95)"),this.strokeTrack(t,e,n,1,"rgba(248, 250, 252, 0.55)"),t.beginPath(),t.moveTo(this.screenX(this.startLine[0]),this.screenY(this.startLine[1])),t.lineTo(this.screenX(this.startLine[2]),this.screenY(this.startLine[3])),t.lineWidth=4,t.strokeStyle="rgba(2, 6, 23, 0.9)",t.stroke(),t.lineWidth=2,t.strokeStyle="#f8fafc",t.stroke()}update(t,e=!1){if(this.accumulator+=t,!e&&this.accumulator<Cu)return;this.accumulator=e?0:this.accumulator%Cu;const n=this.context;n.clearRect(0,0,this.size,this.size),n.drawImage(this.staticCanvas,0,0,this.size,this.size);for(let v=0;v<this.karts.length;v+=1){const g=this.karts[v];if(g.isPlayer)continue;const m=g.group.position,_=this.screenX(this.normalizeX(m.x*this.rightX+m.z*this.rightZ)),x=this.screenY(this.normalizeY(-(m.x*this.forwardX+m.z*this.forwardZ)));n.beginPath(),n.arc(_,x,this.size<120?2.4:3,0,Math.PI*2),n.fillStyle=this.colors[v]??"#f8fafc",n.fill(),n.lineWidth=1,n.strokeStyle="rgba(2, 6, 23, 0.85)",n.stroke()}const i=this.karts[0];if(!i)return;const r=i.group.position,o=this.screenX(this.normalizeX(r.x*this.rightX+r.z*this.rightZ)),a=this.screenY(this.normalizeY(-(r.x*this.forwardX+r.z*this.forwardZ))),c=i.group.quaternion,l=2*(c.x*c.z+c.w*c.y),h=1-2*(c.x*c.x+c.y*c.y),u=l*this.rightX+h*this.rightZ,f=-(l*this.forwardX+h*this.forwardZ),d=Math.atan2(f,u),p=this.size<120?3.8:4.8;n.save(),n.translate(o,a),n.rotate(d),n.beginPath(),n.moveTo(p+5,0),n.lineTo(-2,-4),n.lineTo(-2,4),n.closePath(),n.fillStyle="#2f80ed",n.fill(),n.lineWidth=1.4,n.strokeStyle="#f8fafc",n.stroke(),n.beginPath(),n.arc(0,0,p,0,Math.PI*2),n.fillStyle="#2f80ed",n.fill(),n.lineWidth=1.5,n.strokeStyle="#ffffff",n.stroke(),n.restore()}}const Gd="turbo-race-car-tuning-v1",E_={power:100,grip:100},A_=[80,85,90,95,100,105,110,115,120,125],C_=[80,85,90,95,100,105,110,115,120,125,130],R_=["Mała moc: wolniejsze przyspieszenie","Nieco mniejsza moc: spokojniejszy start","Mniejsza moc: łagodniejsze przyspieszenie","Lekko mniejsza moc: oszczędna jazda","Fabryczna moc: zbalansowane przyspieszenie","Większa moc: dynamiczniejszy start","Większa moc: szybsze przyspieszenie","Duża moc: szybszy start i wyższa prędkość","Bardzo duża moc: agresywne przyspieszenie","Maksymalna moc: najszybszy start"],P_=["Mała przyczepność: auto łatwo wpada w poślizg","Niska przyczepność: więcej poślizgów","Mniejsza przyczepność: łatwiej stracić tor","Lekko mniejsza przyczepność: luźniejszy tył","Fabryczna przyczepność: przewidywalna jazda","Większa przyczepność: pewniejsze wyjście z zakrętu","Dobra przyczepność: auto trzyma się drogi","Wysoka przyczepność: mniej poślizgów","Bardzo wysoka przyczepność: stabilny tył","Prawie maksymalna przyczepność: pewna jazda","Duża przyczepność: auto trzyma się drogi"];function Sn(s){const t=document.getElementById(s);if(!t)throw new Error(`Brak elementu #${s}`);return t}function po(){return{...E_}}function Ru(s,t,e){return typeof s=="number"&&Number.isFinite(s)&&s>=t&&s<=e}function No(s,t,e){return Math.max(t,Math.min(e,Math.round(s/5)*5))}function L_(){try{const s=window.localStorage.getItem(Gd);if(s===null)return po();const t=JSON.parse(s);if(typeof t!="object"||t===null)return po();const e=t;return!Ru(e.power,80,125)||!Ru(e.grip,80,130)?po():{power:No(e.power,80,125),grip:No(e.grip,80,130)}}catch{return po()}}function I_(s){try{window.localStorage.setItem(Gd,JSON.stringify(s))}catch{}}class D_{constructor(t,e,n){C(this,"root",Sn("garage-screen"));C(this,"powerSlider",Sn("power-slider"));C(this,"gripSlider",Sn("grip-slider"));C(this,"powerValue",Sn("power-value"));C(this,"gripValue",Sn("grip-value"));C(this,"powerDescription",Sn("power-description"));C(this,"gripDescription",Sn("grip-description"));C(this,"zeroHundred",Sn("zero-hundred"));C(this,"topSpeed",Sn("top-speed"));C(this,"startButton",Sn("garage-start-button"));C(this,"presetButtons",Array.from(document.querySelectorAll("[data-garage-preset]")));C(this,"rangePointers",new Map);C(this,"tuning",L_());this.estimate=t,this.onChange=e,this.powerSlider.addEventListener("input",()=>{this.tuning.power=Number(this.powerSlider.value),this.changed()}),this.gripSlider.addEventListener("input",()=>{this.tuning.grip=Number(this.gripSlider.value),this.changed()});for(const i of this.presetButtons)i.addEventListener("click",()=>{const r=i.dataset.garagePreset;r==="balanced"?this.setTuning({power:100,grip:100}):r==="drift"?this.setTuning({power:115,grip:80}):r==="race"&&this.setTuning({power:110,grip:120})});for(const i of[this.powerSlider,this.gripSlider])this.bindRangeTouch(i);this.startButton.addEventListener("click",n),this.sync()}getTuning(){return{...this.tuning}}setTuning(t){this.tuning={power:No(t.power,80,125),grip:No(t.grip,80,130)},this.changed()}setVisible(t){this.root.classList.toggle("hidden",!t),this.root.setAttribute("aria-hidden",String(!t))}focusStart(){this.startButton.focus({preventScroll:!0})}bindRangeTouch(t){t.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"){n.preventDefault(),n.stopPropagation(),this.rangePointers.set(n.pointerId,t),t.focus({preventScroll:!0}),this.setSliderFromClientX(t,n.clientX);try{t.setPointerCapture(n.pointerId)}catch{}}},{passive:!1}),t.addEventListener("pointermove",n=>{this.rangePointers.get(n.pointerId)===t&&(n.preventDefault(),this.setSliderFromClientX(t,n.clientX))},{passive:!1});const e=n=>{if(this.rangePointers.get(n.pointerId)===t){this.rangePointers.delete(n.pointerId);try{t.hasPointerCapture(n.pointerId)&&t.releasePointerCapture(n.pointerId)}catch{}}};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e)}setSliderFromClientX(t,e){const n=t.getBoundingClientRect();if(n.width<=0)return;const i=Number(t.min),r=Number(t.max),o=Number(t.step)||1,a=Math.max(0,Math.min(1,(e-n.left)/n.width)),c=i+a*(r-i),l=Math.max(i,Math.min(r,i+Math.round((c-i)/o)*o)),h=String(l);t.value!==h&&(t.value=h,this.updateRangeFill(t),t.dispatchEvent(new Event("input",{bubbles:!0})))}updateRangeFill(t){const e=Number(t.min),n=Number(t.max),i=n>e?(Number(t.value)-e)/(n-e):0;t.style.setProperty("--range-fill",`${Math.max(0,Math.min(1,i))*100}%`)}changed(){I_(this.tuning),this.sync(),this.onChange(this.getTuning())}sync(){this.powerSlider.value=String(this.tuning.power),this.gripSlider.value=String(this.tuning.grip),this.updateRangeFill(this.powerSlider),this.updateRangeFill(this.gripSlider),this.powerValue.textContent=`${this.tuning.power} %`,this.gripValue.textContent=`${this.tuning.grip} %`,this.powerDescription.textContent=R_[A_.indexOf(this.tuning.power)],this.gripDescription.textContent=P_[C_.indexOf(this.tuning.grip)];const t=this.estimate(this.getTuning());this.zeroHundred.textContent=`${t.zeroTo100.toFixed(2).replace(".",",")} s`,this.topSpeed.textContent=`${t.topSpeed} km/h`;for(const e of this.presetButtons){const n=e.dataset.garagePreset,i=n==="balanced"&&this.tuning.power===100&&this.tuning.grip===100||n==="drift"&&this.tuning.power===115&&this.tuning.grip===80||n==="race"&&this.tuning.power===110&&this.tuning.grip===120;e.setAttribute("aria-pressed",String(i))}}}const Ks=3,Pu=Wt/2+24,Js=Wt/2-1.5,mo=.8,Fa=[15,24,33,42],U_=3,z_=28,Lu=8,N_=24,Iu=10,Du=18,Uu=43,F_=12,O_=19,zu=2.2,B_=18,Qs=new T(-90,52,38),Nu=11127263,Ii=1/240,Vd=.25,Fu=Math.ceil(Vd/Ii),k_={projectile:"Pocisk",hazard:"Plama oleju",shield:"Tarcza",turbo:"TURBO"},G_={projectile:"Użyto pocisku!",hazard:"Użyto plamy oleju!",shield:"Użyto tarczy!",turbo:"Uruchomiono TURBO!"};function _e(s){const t=document.getElementById(s);if(!t)throw new Error(`Brak elementu #${s}`);return t}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function bn(s){return Math.atan2(Math.sin(s),Math.cos(s))}function xn(s,t,e,n){return Lt.lerp(s,t,1-Math.exp(-e*n))}function hs(s,t,e){return s<t?Math.min(t,s+e):Math.max(t,s-e)}function Oa(s,t){return hs(s,0,t)}function go(s,t){const e=.0026*s.speed*s.speed;if(!t)return-e;const n=Math.min(1,s.tuning.grip*s.surfaceGrip);return Math.min(17*n,325*s.tuning.power/Math.max(s.speed,1))-e}function V_(s,t){if(s.shiftTimer=Math.max(0,s.shiftTimer-t),s.shiftTimer>0)return;const e=Math.cbrt(s.tuning.power);s.gear<Fa.length&&s.speed>Fa[s.gear]*e?(s.gear+=1,s.shiftTimer=.08):s.gear>0&&s.speed<Fa[s.gear-1]*e*.82&&(s.gear-=1,s.shiftTimer=.08)}function Ou(s){const t=Math.floor(s/60),e=Math.floor(s%60),n=Math.floor(s%1*1e3);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}class H_{constructor(t){C(this,"renderer");C(this,"composer");C(this,"scene",new il);C(this,"camera");C(this,"track");C(this,"karts",[]);C(this,"player");C(this,"items");C(this,"impactEffects");C(this,"tireEffects");C(this,"audio",new S_);C(this,"audioUpdateAccumulator",0);C(this,"countdownTick",3);C(this,"lastCountdownSoundTick",null);C(this,"ui",{hud:_e("hud"),lap:_e("lap-counter"),position:_e("position-counter"),time:_e("time-counter"),speed:_e("speed-counter"),itemName:_e("item-name"),itemSlot:_e("item-slot"),countdown:_e("countdown"),countdownText:_e("countdown-text"),pause:_e("pause-screen"),results:_e("results-screen"),resultsTitle:_e("results-title"),resultsList:_e("results-list"),restartButton:_e("restart-button"),pauseGarageButton:_e("pause-garage-button"),resultsGarageButton:_e("results-garage-button"),toast:_e("toast"),recovery:_e("recovery-screen"),musicToggle:_e("music-toggle"),sfxToggle:_e("sfx-toggle")});C(this,"state","garage");C(this,"countdown",3);C(this,"startFlash",0);C(this,"raceTime",0);C(this,"lastFrame",performance.now());C(this,"raceAccumulator",0);C(this,"toastTimer",null);C(this,"keys",new Set);C(this,"touchControls",null);C(this,"garagePanel",null);C(this,"minimap",null);C(this,"portraitPaused",!1);C(this,"cameraDesired",new T);C(this,"cameraLook",new T);C(this,"cameraForward",new T);C(this,"cameraCarForward",new T);C(this,"cameraVelocityForward",new T);C(this,"cameraOffset",new T);C(this,"cameraDesiredOffset",new T);C(this,"cameraPreviousOffset",new T);C(this,"cameraLookOffset",new T);C(this,"cameraDesiredLookOffset",new T);C(this,"cameraPreviousLookOffset",new T);C(this,"cameraRenderOffset",new T);C(this,"cameraRenderLookOffset",new T);C(this,"cameraTrackOutward",new T);C(this,"cameraHeading",0);C(this,"cameraDistance",11.7);C(this,"cameraSpeed",0);C(this,"cameraInitialized",!1);C(this,"garageViewOffsetSize","");C(this,"cameraFallView",!1);C(this,"cameraTurboFov",0);C(this,"kartCollisionCooldowns",new Map);C(this,"kartContactPairs",new Set);C(this,"sun",null);C(this,"sky",null);C(this,"carReflectionTarget",null);C(this,"sunFocus",new T);C(this,"sunLightSpace",new T);C(this,"sunSnappedFocus",new T);C(this,"onAudioGesture",()=>{this.audio.unlock(),this.state==="countdown"&&this.playCountdown(this.countdownTick)});C(this,"onKeyDown",t=>{const e=t.code==="Space"||t.code==="Enter"||t.code==="NumpadEnter",n=document.activeElement instanceof HTMLButtonElement?document.activeElement:null,i=e&&n!==null&&n.getClientRects().length>0;if(this.onAudioGesture(),!i){if(this.state==="garage"){(t.code==="Enter"||t.code==="NumpadEnter")&&!t.repeat?(t.preventDefault(),this.startFromGarage()):t.code==="Space"?t.preventDefault():!t.repeat&&t.code==="KeyM"?this.toggleMusic():!t.repeat&&t.code==="KeyF"&&this.toggleSfx();return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),!t.repeat){if(t.code==="KeyM"){this.toggleMusic();return}if(t.code==="KeyF"){this.toggleSfx();return}if(t.code==="Space"&&this.usePlayerItem(),t.code==="KeyE"&&!this.portraitPaused&&this.state==="racing"&&(this.player.falling||this.player.fallen)){this.recoverPlayer();return}t.code==="KeyR"&&this.restart(),t.code==="KeyP"&&this.togglePause(),(t.code==="Enter"||t.code==="NumpadEnter")&&this.state==="finished"&&(t.preventDefault(),this.restart())}}});C(this,"onKeyUp",t=>{this.keys.delete(t.code),(t.code==="KeyS"||t.code==="ArrowDown")&&(this.player.reverseLocked=!1)});C(this,"animate",t=>{var i;const e=fe((t-this.lastFrame)/1e3,0,Vd);if(this.lastFrame=t,this.state==="garage"){for(const r of this.karts)r.updateVisual(0);this.portraitPaused||this.updateGarageCamera(t)}else if(this.portraitPaused)for(const r of this.karts)r.updateVisual(0);else if(this.state==="countdown"){this.countdown-=e;const r=Math.max(1,Math.ceil(this.countdown));r!==this.countdownTick&&(this.countdownTick=r,this.playCountdown(r)),this.countdown>0?this.ui.countdownText.textContent=String(r):(this.state="racing",this.startFlash=.8,this.ui.countdownText.textContent="START!",this.audio.playEffect("start"),this.lastCountdownSoundTick=null)}else if(this.state==="racing"){this.startFlash>0&&(this.startFlash-=e,this.startFlash<=0&&this.ui.countdown.classList.add("hidden")),this.raceAccumulator+=e;let r=0;for(;this.raceAccumulator+1e-9>=Ii&&this.state==="racing"&&r<Fu;)this.updateRace(Ii),this.raceAccumulator-=Ii,r+=1;(this.state!=="racing"||r===Fu)&&(this.raceAccumulator=0)}else for(const r of this.karts)r.updateVisual(this.state==="paused"?0:e);let n=1;if(this.state==="racing"&&!this.portraitPaused){n=fe(this.raceAccumulator/Ii,0,1);for(const r of this.karts)r.interpolateVisual(n);this.items.interpolate(n)}this.state!=="garage"&&((i=this.minimap)==null||i.update(e),this.interpolateCamera(n)),this.updateAudio(e),this.track.updateVegetation(this.camera.position,t/1e3),this.sky&&this.sky.position.copy(this.camera.position),this.renderFrame(e),requestAnimationFrame(this.animate)});this.renderer=new tv({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Gu,this.renderer.outputColorSpace=Xt,this.renderer.toneMapping=Eo,this.renderer.toneMappingExposure=1.15,this.camera=new Qe(60,window.innerWidth/window.innerHeight,.1,2600),this.impactEffects=new xy(this.scene),this.tireEffects=new Sy(this.scene)}async initialize(t){await t("Światło, niebo i odbicia…"),this.scene.environment=Id(this.renderer,Qs),this.scene.environmentIntensity=.65,this.scene.background=new ft(Nu),this.scene.fog=new nl(Nu,500,2600),await t("Siatka i promienie trasy…"),this.track=new Zx(this.scene,this.renderer),await this.track.build(t),await t("Światła i cienie…"),this.addLights(),await t("Odbicia otoczenia…"),this.captureCarReflections(),await t("Postprocessing i bloomy…"),this.composer=this.createComposer(),await t("Samochód gracza…");const e=new gu(this.scene,this.track,{id:0,name:"Gracz",isPlayer:!0,color:3113197,startU:.018,lane:0,maxSpeed:50});this.player=e,this.karts.push(e);const n=[{name:"Czerwony",color:15423319,startU:.002,lane:-3.5,maxSpeed:50,aiPace:.98},{name:"Zielony",color:2600544,startU:.01,lane:3.5,maxSpeed:50,aiPace:1},{name:"Żółty",color:15911244,startU:.026,lane:0,maxSpeed:50,aiPace:1.01}];for(const[i,r]of n.entries()){await t(`Samochód ${r.name}…`);const o=new gu(this.scene,this.track,{id:i+1,...r,isPlayer:!1});o.aiPace=r.aiPace,this.karts.push(o)}if(this.audio.setOpponentCount(this.karts.length-1),await t("Odbicia aut i skrzynki…"),this.carReflectionTarget)for(const i of this.karts)Wy(i.group,this.carReflectionTarget.texture);this.items=new vy(this.scene,this.track,this.karts,(i,r,o,a)=>{this.handleHit(i,r,o,a)},(i,r)=>{const o=r==="projectile"?"fire":r==="hazard"?"oil":r;this.audio.playEffect(o,i.group.position)}),this.minimap=new T_(_e("minimap"),this.track,this.karts),await t("Sterowanie i interfejs…"),this.touchControls=new Jy({onAction:i=>this.handleTouchAction(i),onHoldChange:(i,r)=>{i==="brake"&&!r&&(this.player.reverseLocked=!1)},onPortraitChange:i=>this.setPortraitPaused(i)}),this.onResize(),this.bindEvents(),this.updateCamera(0,!0),this.updateUI(),this.syncAudioButtons()}async prepare(t){await this.audio.prepare(t);const e=this.items.createWarmupGroup();e.group.add(this.impactEffects.createWarmupMesh()),e.group.add(this.impactEffects.createWarmupFlashMesh()),e.group.add(this.tireEffects.createWarmupGroup());const n=new Ye(64,64,{type:un,samples:4});this.scene.add(e.group);const i=this.karts.flatMap(d=>[d.shieldMesh,d.shieldGroundMesh,d.shieldWaveMesh,d.hitFlashMesh,d.hitSmokeMesh,...d.turboFlames,...d.turboStreaks]).filter(d=>!d.visible);i.forEach(d=>{d.visible=!0});const r=this.camera.getWorldDirection(new T);e.place(this.camera.position.clone().addScaledVector(r,8));const o=()=>{const d=this.renderer.getRenderTarget();this.renderer.setRenderTarget(n);try{this.renderer.render(this.scene,this.camera)}finally{this.renderer.setRenderTarget(d)}},a=()=>{const d=[],p=[];this.scene.traverse(m=>{m instanceof vr||(d.push({object:m,visible:m.visible}),m.visible=!0,m instanceof nt&&(p.push({mesh:m,frustumCulled:m.frustumCulled}),m.frustumCulled=!1))});const v=this.scene.overrideMaterial,g=new Ee({colorWrite:!1,depthWrite:!1});this.scene.overrideMaterial=g;try{o()}finally{this.scene.overrideMaterial=v,g.dispose();for(const{object:m,visible:_}of d)m.visible=_;for(const{mesh:m,frustumCulled:_}of p)m.frustumCulled=_}},c=this.renderer.getSize(new Q),l=this.renderer.getPixelRatio(),h=new Q(64,64);let u=!1;const f=()=>{u||(this.renderer.setPixelRatio(l),this.renderer.setSize(c.x,c.y),this.composer.setPixelRatio(l),this.composer.setSize(c.x,c.y),u=!0)};this.renderer.setPixelRatio(1),this.renderer.setSize(h.x,h.y),this.composer.setPixelRatio(1),this.composer.setSize(h.x,h.y);try{await t("Wczytuję tekstury GPU…"),s_(this.renderer,this.scene),e.setLightCount(this.karts.length),await t("Kompiluję shadery sceny…"),a(),e.setLightCount(0),await this.compileForComposer(),o();for(let d=1;d<=this.karts.length;d+=1)await t(`Efekty i światła: ${d}/${this.karts.length}…`),e.setLightCount(d),await this.compileForComposer(),o();await t("Rozgrzewam postprocessing i efekty…"),await this.compilePostprocessing(),e.setLightCount(0),this.composer.render(0),f(),await t("Allokuję bufory GPU…"),this.allocateComposerTargets()}finally{f(),this.scene.remove(e.group),e.dispose(),n.dispose(),i.forEach(d=>{d.visible=!1})}}async compileForComposer(){const t=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.composer.renderTarget1);try{await this.renderer.compileAsync(this.scene,this.camera)}finally{this.renderer.setRenderTarget(t)}}allocateComposerTargets(){const t=[this.composer.renderTarget1,this.composer.renderTarget2];for(const n of this.composer.passes)n instanceof ui&&t.push(n.renderTargetBright,...n.renderTargetsHorizontal,...n.renderTargetsVertical);const e=this.renderer.getRenderTarget();try{for(const n of t)this.renderer.setRenderTarget(n),this.renderer.clear();this.renderer.setRenderTarget(null),this.renderer.clear()}finally{this.renderer.setRenderTarget(e)}}async compilePostprocessing(){const t=this.composer.passes.find(o=>o instanceof ui),e=this.composer.passes.find(o=>o instanceof qh),n=new Me(2,2),i=new mr(-1,1,1,-1,0,1),r=async(o,a)=>{const c=new nt(n,o),l=this.renderer.getRenderTarget();this.renderer.setRenderTarget(a);try{await this.renderer.compileAsync(c,i)}finally{this.renderer.setRenderTarget(l)}};try{if(t){const o=[t.materialHighPassFilter,...t.separableBlurMaterials,t.compositeMaterial,t.blendMaterial];for(const a of o)await r(a,t.renderTargetBright)}if(e){const o=e;o._outputColorSpace=this.renderer.outputColorSpace,o._toneMapping=this.renderer.toneMapping,e.material.defines={},ne.getTransfer(this.renderer.outputColorSpace)===le&&(e.material.defines.SRGB_TRANSFER=""),this.renderer.toneMapping===Bc?e.material.defines.LINEAR_TONE_MAPPING="":this.renderer.toneMapping===kc?e.material.defines.REINHARD_TONE_MAPPING="":this.renderer.toneMapping===Gc?e.material.defines.CINEON_TONE_MAPPING="":this.renderer.toneMapping===Eo?e.material.defines.ACES_FILMIC_TONE_MAPPING="":this.renderer.toneMapping===Vc?e.material.defines.AGX_TONE_MAPPING="":this.renderer.toneMapping===Hc&&(e.material.defines.NEUTRAL_TONE_MAPPING=""),e.material.needsUpdate=!0,await r(e.material,null)}}finally{n.dispose()}}start(){if(!this.garagePanel){this.garagePanel=new D_(e=>this.estimateStraight(e),e=>{this.player.tuning={power:e.power/100,grip:e.grip/100}},()=>this.startFromGarage());const t=this.garagePanel.getTuning();this.player.tuning={power:t.power/100,grip:t.grip/100}}this.enterGarage(),this.lastFrame=performance.now(),requestAnimationFrame(this.animate)}startFromGarage(){var e,n,i;if(this.state!=="garage")return;const t=((e=this.garagePanel)==null?void 0:e.getTuning())??{power:100,grip:100};this.player.tuning={power:t.power/100,grip:t.grip/100},(n=this.garagePanel)==null||n.setVisible(!1),document.documentElement.classList.remove("garage-active"),this.ui.hud.classList.remove("hidden"),_e("minimap").classList.remove("hidden"),(i=this.touchControls)==null||i.setGarageMode(!1),this.restart()}enterGarage(){var t,e,n,i,r;this.state="garage",this.keys.clear(),this.raceAccumulator=0,this.raceTime=0,this.audio.resetRace(),this.audio.setPaused(!1);for(const o of this.karts)o.reset(),o.updateVisual(0);this.items.reset(),this.impactEffects.reset(),this.tireEffects.reset(),(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRaceControlsVisible(!1),(n=this.touchControls)==null||n.setGarageMode(!0),(i=this.garagePanel)==null||i.setVisible(!0),document.documentElement.classList.add("garage-active"),this.ui.hud.classList.add("hidden"),this.ui.countdown.classList.add("hidden"),this.ui.pause.classList.add("hidden"),this.ui.results.classList.add("hidden"),this.ui.recovery.classList.add("hidden"),_e("minimap").classList.add("hidden"),this.updateGarageCamera(performance.now()),(r=this.garagePanel)==null||r.focusStart()}updateGarageCamera(t){this.updateGarageViewOffset();const e=this.player.group.position,n=t*8e-5;this.camera.position.set(e.x+Math.sin(n)*8,e.y+3.2,e.z+Math.cos(n)*8),this.camera.lookAt(e.x,e.y+.8,e.z),this.updateSun(),this.sky&&this.sky.position.copy(this.camera.position)}updateGarageViewOffset(){const t=window.innerWidth,e=window.innerHeight,n=t>900&&e>500,i=`${t}x${e}`;if(!n){this.clearGarageViewOffset();return}this.garageViewOffsetSize!==i&&(this.camera.setViewOffset(t,e,-t*.18,0,t,e),this.garageViewOffsetSize=i)}clearGarageViewOffset(){this.garageViewOffsetSize&&(this.camera.clearViewOffset(),this.garageViewOffsetSize="")}addLights(){const t=new Ed(11127272,4608570,.65);this.scene.add(t);const e=new Cd(16765082,4);e.position.copy(Qs),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-55,e.shadow.camera.right=55,e.shadow.camera.top=55,e.shadow.camera.bottom=-55,e.shadow.camera.near=1,e.shadow.camera.far=300,e.shadow.bias=-12e-5,e.shadow.normalBias=.018,e.shadow.radius=1,e.target.position.set(0,0,0),this.scene.add(e.target),this.scene.add(e),this.sun=e,this.sky=Ld(Qs),this.scene.add(this.sky),this.scene.add(new Rd(9284041,.12))}captureCarReflections(){const t=new hd(128,{type:un}),e=new cd(.5,2600,t);e.position.set(0,8,0),this.scene.add(e),e.update(this.renderer,this.scene),this.scene.remove(e);const n=new Ro(this.renderer);this.carReflectionTarget=n.fromCubemap(t.texture),n.dispose(),t.dispose()}createComposer(){const t=this.renderer.getSize(new Q),e=this.renderer.getPixelRatio(),n=new Ye(t.x*e,t.y*e,{type:un,samples:4}),i=new Yv(this.renderer,n);i.addPass(new $v(this.scene,this.camera));const r=new ui(new Q(t.x,t.y),.1,.2,1.1);return i.addPass(r),i.addPass(new qh),i}updateSun(){if(!this.sun)return;const t=this.sun,e=this.sunFocus.copy(this.player.group.position);t.target.position.copy(e),t.position.copy(e).add(Qs),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.shadow.updateMatrices(t);const n=t.shadow.camera,i=(n.right-n.left)/t.shadow.mapSize.x,r=(n.top-n.bottom)/t.shadow.mapSize.y;this.sunLightSpace.copy(e).applyMatrix4(n.matrixWorldInverse),this.sunLightSpace.x=Math.round(this.sunLightSpace.x/i)*i,this.sunLightSpace.y=Math.round(this.sunLightSpace.y/r)*r,this.sunSnappedFocus.copy(this.sunLightSpace).applyMatrix4(n.matrixWorld),this.sunSnappedFocus.sub(e),t.target.position.copy(e).add(this.sunSnappedFocus),t.position.copy(e).add(Qs).add(this.sunSnappedFocus),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.shadow.updateMatrices(t),this.sky&&this.sky.position.copy(e)}renderFrame(t){this.composer.render(t)}bindEvents(){var t;window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>this.onResize()),(t=window.visualViewport)==null||t.addEventListener("resize",()=>this.onResize()),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",()=>this.keys.clear()),window.addEventListener("pointerdown",this.onAudioGesture,{capture:!0}),this.ui.restartButton.addEventListener("click",()=>this.restart()),this.ui.pauseGarageButton.addEventListener("click",()=>this.enterGarage()),this.ui.resultsGarageButton.addEventListener("click",()=>this.enterGarage()),this.ui.musicToggle.addEventListener("click",()=>this.toggleMusic()),this.ui.sfxToggle.addEventListener("click",()=>this.toggleSfx())}toggleMusic(){this.audio.unlock(),this.audio.setMusicEnabled(!this.audio.musicEnabled),this.syncAudioButtons()}toggleSfx(){this.audio.unlock(),this.audio.setSfxEnabled(!this.audio.sfxEnabled),this.syncAudioButtons()}syncAudioButtons(){const t=this.audio.musicEnabled,e=this.audio.sfxEnabled;this.ui.musicToggle.setAttribute("aria-pressed",String(t)),this.ui.sfxToggle.setAttribute("aria-pressed",String(e)),this.ui.musicToggle.setAttribute("aria-label",t?"Wyłącz muzykę (M)":"Włącz muzykę (M)"),this.ui.sfxToggle.setAttribute("aria-label",e?"Wyłącz dźwięk (F)":"Włącz dźwięk (F)")}playCountdown(t){!this.audio.unlocked||this.lastCountdownSoundTick===t||(this.audio.playEffect("countdown",void 0,fe(4-t,0,3)),this.lastCountdownSoundTick=t)}usePlayerItem(){if(this.state!=="racing"||this.portraitPaused)return;const t=this.player.item;t&&this.items.useItem(this.player)&&this.showToast(G_[t])}handleTouchAction(t){if(this.state!=="garage"){if(t==="restart"){this.restart();return}this.portraitPaused||(t==="item"?this.usePlayerItem():t==="pause"?this.togglePause():t==="recovery"&&this.state==="racing"&&(this.player.falling||this.player.fallen)&&this.recoverPlayer())}}onResize(){var i;const t=document.documentElement.classList.contains("touch-capable")?window.visualViewport:null,e=(t==null?void 0:t.width)??window.innerWidth,n=(t==null?void 0:t.height)??window.innerHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.state==="garage"?this.updateGarageViewOffset():this.clearGarageViewOffset(),this.renderer.setSize(e,n),this.composer.setSize(e,n),(i=this.minimap)==null||i.resize()}updateAudio(t){var _,x;if(this.audioUpdateAccumulator+=t,this.audioUpdateAccumulator<.05)return;this.audioUpdateAccumulator=0;const e=this.player.falling?this.player.fallPosition:this.player.group.position,n=this.camera.getWorldDirection(new T),i=new T().crossVectors(n,new T(0,1,0)).normalize(),r=y=>({x:y.x,y:y.y,z:y.z}),o=Math.abs(this.player.lane),a=o>Wt/2+mo?"grass":o>Wt/2-.65?"curb":"road",c=this.player.falling?this.player.fallVelocity:this.player.velocity,l=Math.hypot(this.player.speed,this.player.w)*3.6,h=this.player.throttle<0&&Math.abs(this.player.speed)>1,u=this.keys.has("KeyW")||this.keys.has("ArrowUp")||(((_=this.touchControls)==null?void 0:_.isHeld("gas"))??!1),f=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||(((x=this.touchControls)==null?void 0:x.isHeld("handbrake"))??!1),d=fe((l-65)/47,0,1),p=Math.abs(this.player.steer)*d*fe((Math.abs(this.player.laneVelocity)+Math.abs(this.player.headingVelocity)*2)/2,0,1),v=h?fe((l-45)/50,0,1)*fe(-this.player.throttle,0,1)*.75:0,g=Math.max(Math.abs(this.player.slipAngle)/.35,this.player.handbrake?.9:0,this.player.skidTime>0?.9:0,p,v),m={player:{speedKmh:l,gear:this.player.gear,throttle:this.player.throttle,braking:h,skid:g>.18,slip:g,steer:this.player.steer,slipAngle:this.player.slipAngle,handbrake:this.state==="countdown"?f:this.player.handbrake,power:this.player.tuning.power,countdown:this.state==="countdown",countdownThrottle:this.state==="countdown"&&u?1:0,surface:a,falling:this.player.falling||this.player.fallen,turbo:this.player.turboTime>0?1:0},listener:{position:r(e),forward:r(n),right:r(i),velocity:r(c)},opponents:this.karts.filter(y=>!y.isPlayer).map(y=>({id:y.id,speedKmh:Math.abs(y.speed)*3.6,gear:y.gear,position:r(y.group.position),velocity:r(y.velocity),active:!y.finished&&!y.falling&&!y.fallen,throttle:y.throttle,handbrake:y.handbrake,power:y.tuning.power,turbo:y.turboTime>0?1:0}))};this.audio.update(m)}updateRace(t){if(this.portraitPaused)return;this.updatePlayerControls();const e=Math.max(1,Math.ceil(t/Ii-1e-7)),n=t/e;for(let i=0;i<e;i+=1){this.raceTime+=n;for(const r of this.karts)this.updateKart(r,n);for(const r of this.karts)r.updateVisual(n);if(this.tireEffects.update(n),this.tireEffects.emit(this.player,n),this.resolveKartCollisions(n),this.items.update(n,this.raceTime),this.impactEffects.update(n),this.checkFinishes(),this.state==="finished")break}this.updateUI(),this.updateCamera(t)}updatePlayerControls(){var o,a,c,l,h;if(this.player.falling||this.player.fallen){this.player.steer=0,this.player.steerTarget=0,this.player.throttle=0,this.player.handbrake=!1;return}const t=this.keys.has("KeyA")||this.keys.has("ArrowLeft")||(((o=this.touchControls)==null?void 0:o.isHeld("left"))??!1),e=this.keys.has("KeyD")||this.keys.has("ArrowRight")||(((a=this.touchControls)==null?void 0:a.isHeld("right"))??!1),n=this.keys.has("KeyW")||this.keys.has("ArrowUp")||(((c=this.touchControls)==null?void 0:c.isHeld("gas"))??!1),i=this.keys.has("KeyS")||this.keys.has("ArrowDown")||(((l=this.touchControls)==null?void 0:l.isHeld("brake"))??!1),r=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||(((h=this.touchControls)==null?void 0:h.isHeld("handbrake"))??!1);this.player.steerTarget=(e?1:0)-(t?1:0),this.player.throttle=(n?1:0)-(i?1:0),this.player.handbrake=r}updateKart(t,e){if(t.slowTime=Math.max(0,t.slowTime-e),t.shieldTime=Math.max(0,t.shieldTime-e),t.collisionRecoveryTime=Math.max(0,t.collisionRecoveryTime-e),t.falling||t.fallen||t.finished?t.turboTime=0:t.turboTime=Math.max(0,t.turboTime-e),t.finished){t.throttle=0,t.steer=0,t.steerTarget=0,t.speed=xn(t.speed,0,5,e),t.w=xn(t.w,0,5,e),t.handbrake=!1,t.steeringRate=0,t.headingVelocity=0,t.slipAngle=0,t.velocity.set(0,0,0);return}if(t.falling||t.fallen){t.throttle=0,t.steer=0,t.speed=0,t.velocity.set(0,0,0),t.falling?this.updateFallingKart(t,e):t.isPlayer||(t.fallRecoveryTimer-=e,t.fallRecoveryTimer<=0&&(t.recoverToTrack(),t.aiTargetLane=0));return}const n=t.isPlayer||t.collisionLaneActive?Pu:Js;if(t.isPlayer){this.updatePlayerPhysics(t,e,n);return}this.updateAI(t,e);const i=fe(Math.abs(t.speed)/8,0,1);t.heading=xn(t.heading+t.headingVelocity*e,t.steer*.25,9,e),t.lane+=t.steer*e*5.5*i*(t.speed<-ln?-1:1),t.headingVelocity*=Math.exp(-7*e),Math.abs(t.headingVelocity)<.001&&(t.headingVelocity=0),t.lane+=t.laneVelocity*e,t.laneVelocity*=Math.exp(-4*e),Math.abs(t.laneVelocity)<.001&&(t.laneVelocity=0);const r=this.track.tangentAt(t.u);r.y=0,r.normalize();const o=new T(-r.z,0,r.x).normalize(),a=t.impactVelocity.dot(r),c=t.impactVelocity.dot(o);t.lane+=c*e,t.lane=fe(t.lane,-n,n);const l=Math.abs(t.lane)>Wt/2+mo;t.surfaceGrip=(l?.55:1)*(t.slowTime>0?.45:1),this.updateOpponentLongitudinal(t,e,l),t.distance+=(t.speed+a)*e,t.impactVelocity.multiplyScalar(Math.exp(-5*e)),t.impactVelocity.lengthSq()<1e-6&&t.impactVelocity.set(0,0,0),t.lane=fe(t.lane,-n,n),t.recordProgress(),this.updateKartSupport(t,e),t.getVelocity(t.velocity),!t.isPlayer&&t.collisionLaneActive&&t.collisionRecoveryTime<=0&&Math.abs(t.lane)<=Js&&(t.collisionLaneActive=!1)}updateLongitudinal(t,e,n=z_){const i=t.speed,r=Math.abs(i)<ln,o=Math.min(1,t.tuning.grip*t.surfaceGrip);V_(t,e);let a=i;if(r)if(t.throttle>0)if(t.reverseLocked=!1,t.handbrake)a=0;else{const c=t.shiftTimer<=0;if(i<0){const l=Math.min(e,-i/24),h=e-l;a=go(t,c)*h}else a=i+go(t,c)*e}else t.throttle<0?a=t.reverseLocked?0:i-9*e:(t.reverseLocked=!1,a=0);else if(i<0&&t.throttle>0)if(t.reverseLocked=!1,t.handbrake)a=hs(i,0,(Iu+Lu)*e);else{const c=Math.min(e,-i/24),l=e-c;a=l>0?go(t,t.shiftTimer<=0)*l:i+24*e}else if(i<-5){t.reverseLocked=!1;const c=t.throttle<0?18:Iu;a=hs(i,-5,c*e)}else if(t.throttle>0){t.reverseLocked=!1;const c=!t.handbrake&&t.shiftTimer<=0;a=i+go(t,c)*e}else t.throttle<0?i>0?(a=Oa(i,n*o*e),Math.abs(a)<ln&&(a=0,t.reverseLocked=!0)):(t.reverseLocked=!1,a=hs(i,-5,9*e)):(t.reverseLocked=!1,a=Oa(i,U_*e),Math.abs(a)<ln&&(a=0));if(t.handbrake&&i>0&&(a=Oa(a,Lu*e)),t.turboTime>0&&i>ln&&a>ln&&t.throttle>=0&&!t.handbrake&&!t.falling&&!t.fallen){const c=Math.min(1,t.turboTime/zd);a=Math.min(a+qy*c*e,Yy)}if(t.slowTime>0){const c=t.maxSpeed*.45;a>c&&(a=xn(a,c,3,e)),a=Math.min(a,c*1.2)}Math.abs(a)<1e-12&&(a=0),t.speed=a,t.longitudinalAcceleration=(t.speed-i)/e}estimateStraight(t){const e={speed:0,tuning:{power:t.power/100,grip:t.grip/100},surfaceGrip:1,gear:0,shiftTimer:0,throttle:1,handbrake:!1,reverseLocked:!1,turboTime:0,slowTime:0,maxSpeed:50,falling:!1,fallen:!1,longitudinalAcceleration:0},n=1/60;let i=null;for(let r=0;r<900;r+=1)this.updateLongitudinal(e,n),i===null&&e.speed>=100/3.6&&(i=(r+1)*n);return{zeroTo100:i??15,topSpeed:Math.round(e.speed*3.6)}}updateOpponentLongitudinal(t,e,n){t.surfaceGrip=(n?.55:1)*(t.slowTime>0?.45:1),t.handbrake=!1,this.updateLongitudinal(t,e,Du)}updatePlayerPhysics(t,e,n){const i=this.track.tangentAt(t.u);i.y=0,i.normalize();const r=new T(-i.z,0,i.x).normalize(),o=Math.atan2(i.x,i.z),a=o-t.heading,c=new T(Math.sin(a),0,Math.cos(a)),l=new T(-Math.cos(a),0,Math.sin(a)),h=c.clone().multiplyScalar(t.speed).addScaledVector(l,t.w).addScaledVector(r,t.laneVelocity).add(t.impactVelocity);t.laneVelocity=0,t.impactVelocity.set(0,0,0);const u=Math.abs(t.lane)>Wt/2+mo;t.surfaceGrip=(u?.55:1)*(t.slowTime>0?.45:1);const f=t.handbrake?.38:1;t.handbrakeGrip=hs(t.handbrakeGrip,f,(t.handbrake?8:(1-.38)/.35)*e),t.steer=hs(t.steer,t.steerTarget,9*e);const d=Math.hypot(t.speed,t.w),p=N_*t.tuning.grip*t.surfaceGrip;let v;if(t.speed<-ln)v=t.steer*t.speed/6;else{const U=fe(t.speed/7,0,1);if(v=t.handbrake?2.1*t.steer:t.steer*Math.min(2.4,1.5*p/Math.max(d,7))*U,t.speed>1){const z=Math.atan2(t.w,t.speed);v+=1.6*z*(t.handbrake?.25:1)}}t.steeringRate=xn(t.steeringRate,v,9,e),t.heading=bn(t.heading+(t.steeringRate+t.headingVelocity)*e),t.headingVelocity*=Math.exp(-7*e),Math.abs(t.headingVelocity)<.001&&(t.headingVelocity=0);const g=o-t.heading,m=new T(Math.sin(g),0,Math.cos(g)),_=new T(-Math.cos(g),0,Math.sin(g)),x=t.speed;this.updateLongitudinal(t,e),h.addScaledVector(m,t.speed-x);const y=h.dot(_),b=Math.max(.45*p,Math.sqrt(Math.max(0,p*p-(.55*t.longitudinalAcceleration)**2)))*t.handbrakeGrip,S=fe(-12*y,-b,b);h.addScaledVector(_,S*e),t.distance+=h.dot(i)*e,t.lane+=h.dot(r)*e,t.lane=fe(t.lane,-n,n);const E=this.track.tangentAt(t.u),A=Math.atan2(E.x,E.z);t.heading=bn(t.heading+bn(A-o));const M=A-t.heading,w=new T(Math.sin(M),0,Math.cos(M)),L=new T(-Math.cos(M),0,Math.sin(M));if(t.speed=h.dot(w),t.w=h.dot(L),t.slipAngle=Math.hypot(t.speed,t.w)<ln?0:t.speed<0?Math.atan2(-t.w,-t.speed):Math.atan2(t.w,t.speed),t.slowTime>0){const U=t.maxSpeed*.45;t.speed>U&&(t.speed=Math.min(xn(t.speed,U,3,e),U*1.2))}if(u){const U=this.track.positionAt(t.u,t.lane,yn),z=this.track.groundHeightAt(U.x,U.z)+yn;U.y-z<=zu&&(t.speed=xn(t.speed,0,.55,e),t.w=xn(t.w,0,.55,e))}(Math.abs(t.slipAngle)>8*Math.PI/180||t.handbrake)&&d>3&&(t.skidTime=Math.max(t.skidTime,.12),t.skidDirection=Math.sign(t.w)||Math.sign(t.steer)||1),t.recordProgress(),this.updateKartSupport(t,e),t.getVelocity(t.velocity)}updateKartSupport(t,e){var r,o;if(Math.abs(t.lane)<=Wt/2+mo)return;const n=this.track.positionAt(t.u,t.lane,yn),i=this.track.groundHeightAt(n.x,n.z)+yn;n.y-i<=zu||(t.beginFall(),this.audio.playEffect("fall",t.group.position),t.isPlayer&&((r=this.touchControls)==null||r.releaseAll(),(o=this.touchControls)==null||o.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden")),this.updateFallingKart(t,e))}updateFallingKart(t,e){var l;const n=t.fallPosition.y;t.fallPosition.x+=t.fallVelocity.x*e,t.fallPosition.z+=t.fallVelocity.z*e,t.verticalVelocity-=B_*e,t.fallPosition.y+=t.verticalVelocity*e,t.fallY=t.fallPosition.y;const i=this.track.groundHeightAt(t.fallPosition.x,t.fallPosition.z)+yn,r=this.track.roadSurfaceHeightAt(t.fallPosition.x,t.fallPosition.z,n),o=r===null?Number.NEGATIVE_INFINITY:r+yn-Xn,c=t.verticalVelocity<=0&&n>=o-.12&&t.fallPosition.y<=o?Math.max(i,o):i;t.fallPosition.y<=c&&(t.fallPosition.y=c,t.fallY=c,t.verticalVelocity=0,t.falling=!1,t.fallen=!0,t.speed=0,t.fallRecoveryTimer=t.isPlayer?0:1.2,t.isPlayer&&((l=this.touchControls)==null||l.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden")))}recoverPlayer(){var t,e;(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1),this.player.recoverToTrack(),this.audio.playEffect("recover",this.player.group.position),this.ui.recovery.classList.add("hidden"),this.updateCamera(0,!0),this.showToast("Wróciłeś na tor!")}canUseTurboOnStraight(t){for(let e=0;e<=100;e+=10){const n=t.u+e/this.track.length,i=this.track.tangentAt(n-2/this.track.length),r=this.track.tangentAt(n+2/this.track.length),o=Math.atan2(i.x,i.z),a=Math.atan2(r.x,r.z),c=Math.abs(bn(a-o));if(4/Math.max(c,1e-4)<=120)return!1}return!0}updateAI(t,e){t.aiDecisionTimer-=e,t.aiDecisionTimer<=0&&(t.aiTargetLane=(Math.random()-.5)*(Wt-4),t.aiDecisionTimer=2+Math.random()*3);for(const c of this.karts){if(c===t)continue;const l=(c.routePosition-t.routePosition)*this.track.length;l>0&&l<18&&Math.abs(c.lane-t.lane)<2.5&&(t.aiTargetLane=fe(c.lane+(c.lane>0?-3:3),-Js,Js))}t.collisionRecoveryTime>0&&(t.aiTargetLane=0),t.steer=fe((t.aiTargetLane-t.lane)*.8,-1,1),t.steerTarget=t.steer;const n=this.player.routePosition-t.routePosition,i=this.player.finished||this.player.falling||this.player.fallen?1:fe(1+n*1.2,.97,1.03),r=t.aiPace,o=Math.min(Uu,Uu*r)*i;let a=o;for(const c of[0,10,20,35,55,80]){const l=t.u+c/this.track.length,h=this.track.tangentAt(l-2/this.track.length),u=this.track.tangentAt(l+2/this.track.length),f=Math.atan2(h.x,h.z),d=Math.atan2(u.x,u.z),p=Math.abs(bn(d-f)),v=4/Math.max(p,1e-4),g=fe(Math.sqrt(F_*Math.max(4,v))*r,O_*r,o),m=Math.sqrt(g*g+2*Du*c);a=Math.min(a,m)}t.speed<a-.5?t.throttle=1:t.speed>a+1?t.throttle=-1:t.throttle=0,t.aiItemTimer-=e,t.item&&t.aiItemTimer<=0&&(t.item==="turbo"&&!this.canUseTurboOnStraight(t)?t.aiItemTimer=.25:(this.items.useItem(t),t.aiItemTimer=2+Math.random()*4))}resolveKartCollisions(t=Ii){const e=this.karts.filter(l=>!l.falling&&!l.fallen),n=new Set(this.kartContactPairs),i=new Set,r=new Map;for(let l=0;l<e.length;l+=1)for(let h=l+1;h<e.length;h+=1){const u=e[l],f=e[h];if(u.finished||f.finished)continue;const d=`${u.id}:${f.id}`,p=nx(u,f);p&&r.set(d,p)}const o=new Set,a=new Map(e.map(l=>[l,.4])),c=(l,h)=>{const u=a.get(l)??0,f=h.length();if(u<=0||f<1e-8)return;const d=Math.min(u,f);h.multiplyScalar(d/f),a.set(l,u-d),this.displaceKartAfterCollision(l,h)};for(let l=0;l<6;l+=1){let h=!1;for(let u=0;u<e.length;u+=1)for(let f=u+1;f<e.length;f+=1){const d=e[u],p=e[f];if(d.finished||p.finished)continue;const v=`${d.id}:${p.id}`,g=r.get(v);let m=ex(d,p);if(g&&(!m||m.normal.dot(g.normal)<-.25)){const S=ix(d,p,g.normal);S&&S.depth>.15&&g.depth>.05?m=S:m||(m=null)}if(!m)continue;const _=n.has(v);if(m.depth<=.001){_&&i.add(v);continue}h=!0,i.add(v);const x=!_;o.has(v)||(o.add(v),this.applyKartCollisionResponse(d,p,m,t,v,x));const y=Math.min(m.depth+.012,1),b=m.normal.clone().multiplyScalar(y*.5);d.finished?c(p,b):p.finished?c(d,b.clone().negate()):(c(d,b.clone().negate()),c(p,b)),d.syncAfterCollision(),p.syncAfterCollision()}if(!h)break}this.kartContactPairs.clear();for(const l of i)this.kartContactPairs.add(l);for(const l of this.karts){const h=l.isPlayer||l.collisionLaneActive?Pu:Js;l.lane=fe(l.lane,-h,h)}}displaceKartAfterCollision(t,e){const n=this.track.tangentAt(t.u);n.y=0,n.normalize();const i=new T(-n.z,0,n.x).normalize();t.applyCollisionDisplacement(e.dot(n),e.dot(i))}applyKartCollisionResponse(t,e,n,i,r,o){const a=n.normal,c=t.getVelocity(new T),l=e.getVelocity(new T),h=l.clone().sub(c),u=h.dot(a),f=fe(-u/18,0,1),d=t.finished?0:.5,p=e.finished?0:.5,v=d+p;if(o&&(t.collisionRecoveryTime=Math.max(t.collisionRecoveryTime,1.4),e.collisionRecoveryTime=Math.max(e.collisionRecoveryTime,1.4)),t.isPlayer||(t.collisionLaneActive=!0,t.aiTargetLane=0),e.isPlayer||(e.collisionLaneActive=!0,e.aiTargetLane=0),u<-.15&&v>0){const _=Math.min(18,-(1.16*u)/v),x=a.clone().multiplyScalar(_),y=new T(-a.z,0,a.x).normalize(),b=h.dot(y),S=_*(.12+f*.18),E=fe(-b/v,-S,S);x.addScaledVector(y,E);const A=x.clone().multiplyScalar(-d),M=x.clone().multiplyScalar(p);if(this.applyKartImpulse(t,A),this.applyKartImpulse(e,M),o){const w=(L,U)=>{if(L.finished||U<=.5)return;const z=Math.sign(L.speed)||1,F=Math.min(Math.abs(L.speed)*.065*f,2.8);L.speed-=z*F};if(w(t,c.dot(a)),w(e,l.dot(a.clone().negate())),f>.2){const L=(U,z)=>{if(U.finished)return;const F=n.point.clone().sub(U.group.position),V=F.z*z.x-F.x*z.z;U.headingVelocity=fe(U.headingVelocity+V*.022,-1.1,1.1)};L(t,A),L(e,M)}}}const g=Math.max(f,n.depth>.08?.12:0),m=this.kartCollisionCooldowns.get(r)??Number.NEGATIVE_INFINITY;o&&g>.08&&this.raceTime-m>=.08&&(this.impactEffects.burst(n.point,a,g),this.audio.playEffect("collision",n.point),this.kartCollisionCooldowns.set(r,this.raceTime))}applyKartImpulse(t,e){if(t.finished||e.lengthSq()<1e-8)return;if(t.isPlayer){t.applyWorldImpulse(e);return}const n=this.track.tangentAt(t.u);n.y=0,n.normalize();let i=n.clone();if(t.isPlayer){const a=Math.atan2(n.x,n.z);i.set(Math.sin(a-t.heading),0,Math.cos(a-t.heading))}const r=e.dot(i)*.72;t.speed+=r;const o=e.clone().addScaledVector(i,-r);t.impactVelocity.add(o),t.impactVelocity.length()>5&&t.impactVelocity.setLength(5)}checkFinishes(){for(const t of this.karts)!t.finished&&t.completedLaps>=Ks&&(t.finished=!0,t.finishTime=this.raceTime,t.speed=0,t.w=0,t.handbrake=!1,t.steeringRate=0,t.headingVelocity=0,t.slipAngle=0,t.isPlayer&&this.finishRace())}getSortedKarts(){return[...this.karts].sort((t,e)=>t.finished&&e.finished?(t.finishTime??1/0)-(e.finishTime??1/0):t.finished?-1:e.finished?1:e.routePosition-t.routePosition)}finishRace(){var n,i,r;this.audio.playEffect("finish"),this.state="finished",this.keys.clear(),(n=this.touchControls)==null||n.releaseAll(),(i=this.touchControls)==null||i.setRecoveryVisible(!1),this.ui.countdown.classList.add("hidden"),this.ui.pause.classList.add("hidden"),this.ui.results.classList.remove("hidden"),this.ui.recovery.classList.add("hidden"),(r=this.touchControls)==null||r.setRaceControlsVisible(!1);const t=this.getSortedKarts(),e=t.indexOf(this.player)+1;this.ui.resultsTitle.textContent=e===1?"Zwycięstwo!":`Meta — ${e}. miejsce`,this.ui.resultsList.innerHTML=t.map((o,a)=>{const c=o.finished&&o.finishTime!==null?Ou(o.finishTime):`${Math.min(Ks,o.completedLaps+1)} / ${Ks} okr.`;return`<div class="result-row${o.isPlayer?" player":""}"><span class="result-position">${a+1}</span><span>${o.name}</span><span class="result-time">${c}</span></div>`}).join("")}restart(){var t,e,n,i,r,o;this.audio.resetRace(),this.audio.setPaused(!1),this.countdownTick=3,this.lastCountdownSoundTick=null;for(const a of this.karts)a.reset();this.items.reset(),this.state="countdown",this.countdown=3,this.startFlash=0,this.raceTime=0,this.raceAccumulator=0,this.kartCollisionCooldowns.clear(),this.kartContactPairs.clear(),this.impactEffects.reset(),this.tireEffects.reset(),this.keys.clear(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1),(n=this.touchControls)==null||n.setGarageMode(!1),(i=this.garagePanel)==null||i.setVisible(!1),document.documentElement.classList.remove("garage-active"),this.ui.hud.classList.remove("hidden"),_e("minimap").classList.remove("hidden"),this.ui.countdown.classList.remove("hidden"),this.ui.countdownText.textContent="3",this.ui.pause.classList.add("hidden"),this.ui.results.classList.add("hidden"),this.ui.toast.classList.add("hidden"),this.ui.recovery.classList.add("hidden"),this.clearGarageViewOffset(),this.updateCamera(0,!0),this.updateUI(),(r=this.minimap)==null||r.resize(),(o=this.minimap)==null||o.update(0,!0),this.lastFrame=performance.now(),this.playCountdown(3)}togglePause(){var t,e,n,i,r;if(this.state!=="garage")if(this.state==="racing"){this.state="paused",this.audio.setPaused(!0),this.raceAccumulator=0,(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1);for(const o of this.karts)o.interpolateVisual(1);this.items.interpolate(1),this.updateCamera(0),this.ui.pause.classList.remove("hidden"),(n=this.touchControls)==null||n.setRaceControlsVisible(!1)}else this.state==="paused"&&(this.state="racing",this.audio.setPaused(!1),this.raceAccumulator=0,this.ui.pause.classList.add("hidden"),(i=this.touchControls)==null||i.setRaceControlsVisible(!0),(r=this.touchControls)==null||r.setRecoveryVisible(this.player.falling||this.player.fallen),this.lastFrame=performance.now())}setPortraitPaused(t){var e;this.portraitPaused!==t&&(this.portraitPaused=t,this.audio.setPaused(this.state!=="garage"&&(t||this.state==="paused")),this.raceAccumulator=0,t?(e=this.touchControls)==null||e.releaseAll():this.lastFrame=performance.now())}handleHit(t,e,n,i){const r=e.isPlayer?"Ty":e.name;if(t.shieldTime>0){t.shieldTime=0;const c=i?i.clone().sub(t.group.position):t.group.position.clone().sub(e.group.position);c.y=0,c.lengthSq()<.001?c.set(1,0,0):c.normalize();const l=(i==null?void 0:i.clone())??t.group.position.clone();i||(l.y=t.group.position.y+(n==="projectile"?.6:.95)),t.triggerShieldBlock(l),this.impactEffects.burst(l,c,.55,n==="projectile"?0:1),this.audio.playEffect("shieldBlock",l),t.isPlayer&&this.showToast(`Tarcza obroniła przed ${r}!`);return}const o=t.lane>=e.lane?1:-1;t.slowTime=n==="projectile"?2.2:1.5;const a=n==="projectile"?.42:.62;if(t.speed*=a,t.w*=a,t.triggerHit(n,o),this.audio.playEffect(n==="projectile"?"hit":"oilHit",t.group.position),n==="projectile"){const c=i?i.clone().sub(t.group.position):t.group.position.clone().sub(e.group.position);c.y=0,c.lengthSq()<.001?c.set(1,0,0):c.normalize();const l=(i==null?void 0:i.clone())??t.group.position.clone();i||(l.y=t.group.position.y+.6),this.impactEffects.burst(l,c,.8,0)}t.isPlayer?this.showToast(n==="projectile"?`Trafiony pociskiem od ${r}!`:`Plamą oleju od ${r} — krótki poślizg!`):e.isPlayer&&this.showToast(n==="projectile"?`Trafiłeś ${t.name} pociskiem!`:`Trafiłeś ${t.name} plamą oleju!`)}updateCamera(t,e=!1){const n=this.track.tangentAt(this.player.u);if(this.player.falling||this.player.fallen){const A=this.track.tangentAt(this.player.u),M=Math.sign(this.player.lane)||1;this.cameraTrackOutward.set(-A.z,0,A.x).normalize().multiplyScalar(M),this.cameraDesiredOffset.copy(this.cameraTrackOutward).multiplyScalar(8),this.cameraDesiredOffset.y=10,this.cameraDesiredLookOffset.copy(this.cameraTrackOutward).multiplyScalar(-4),this.cameraDesiredLookOffset.y=.8,e||!this.cameraInitialized||!this.cameraFallView?(this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset),this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset)):t>0&&(this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset),this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset)),this.cameraFallView=!0,this.cameraInitialized=!0,(t===0||e)&&this.interpolateCamera(1);return}this.cameraForward.copy(n),this.cameraForward.y=0,this.cameraForward.lengthSq()<.001?this.cameraForward.set(Math.sin(this.cameraHeading),0,Math.cos(this.cameraHeading)):this.cameraForward.normalize(),this.cameraCarForward.set(0,0,1).applyQuaternion(this.player.group.quaternion),this.cameraCarForward.y=0,this.cameraCarForward.lengthSq()<.001?this.cameraCarForward.copy(this.cameraForward):this.cameraCarForward.normalize(),this.cameraVelocityForward.copy(this.player.velocity),this.cameraVelocityForward.y=0;const i=Math.atan2(this.cameraForward.x,this.cameraForward.z),r=Math.atan2(this.cameraCarForward.x,this.cameraCarForward.z),o=this.cameraVelocityForward.lengthSq()>.01?Math.atan2(this.cameraVelocityForward.x,this.cameraVelocityForward.z):r,a=r+bn(o-r)*.5,c=bn(a-i),l=Lt.smoothstep(Math.abs(this.player.lane),5,9),h=Lt.smoothstep(Math.abs(c),45*Math.PI/180,70*Math.PI/180),u=Lt.smoothstep(Math.abs(this.player.slipAngle),8*Math.PI/180,24*Math.PI/180),f=Math.max(l,h,u),d=Lt.lerp(35*Math.PI/180,Math.PI,f),p=bn(i+fe(c,-d,d)),v=e||!this.cameraInitialized||this.cameraFallView;this.cameraFallView=!1;const g=this.player.turboTime>0&&this.player.speed>ln&&this.player.throttle>=0&&!this.player.handbrake&&!this.player.falling&&!this.player.fallen?7:0;this.cameraTurboFov=v?g:xn(this.cameraTurboFov,g,28,t);const m=60+this.cameraTurboFov;Math.abs(this.camera.fov-m)>.001&&(this.camera.fov=m,this.camera.updateProjectionMatrix());const _=Math.hypot(this.player.speed,this.player.w),x=11.7+5.3*fe(_/this.player.maxSpeed,0,1);if(v)this.cameraHeading=p,this.cameraSpeed=_,this.cameraDistance=x;else if(t>0){this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset),this.cameraSpeed=xn(this.cameraSpeed,_,4,t);const A=fe(this.cameraSpeed/this.player.maxSpeed,0,1);this.cameraDistance=xn(this.cameraDistance,11.7+5.3*A,2.8,t);const w=bn(p-this.cameraHeading)*(1-Math.exp(-12*t)),L=4*t;this.cameraHeading=bn(this.cameraHeading+fe(w,-L,L))}const y=fe(this.cameraSpeed/this.player.maxSpeed,0,1),b=this.cameraForward.set(Math.sin(this.cameraHeading),0,Math.cos(this.cameraHeading)),S=6+.8*y,E=Math.sqrt(Math.max(.01,this.cameraDistance*this.cameraDistance-S*S));this.cameraDesiredOffset.copy(b).multiplyScalar(-E),this.cameraDesiredOffset.y=S,this.cameraDesiredLookOffset.copy(b).multiplyScalar(5),this.cameraDesiredLookOffset.y=1,v?(this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset),this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset)):t>0&&(this.cameraOffset.lerp(this.cameraDesiredOffset,1-Math.exp(-5.5*t)),this.cameraLookOffset.copy(this.cameraDesiredLookOffset)),this.cameraInitialized=!0,(t===0||e)&&this.interpolateCamera(1)}interpolateCamera(t){this.updateSun();const e=fe(t,0,1);this.cameraRenderOffset.lerpVectors(this.cameraPreviousOffset,this.cameraOffset,e),this.cameraRenderLookOffset.lerpVectors(this.cameraPreviousLookOffset,this.cameraLookOffset,e);const n=this.player.group.position;this.cameraDesired.copy(n).add(this.cameraRenderOffset),this.camera.position.copy(this.cameraDesired),this.cameraLook.copy(n).add(this.cameraRenderLookOffset),this.camera.lookAt(this.cameraLook),this.track.updateSignOcclusion(this.camera.position,this.player.group.position)}updateUI(){var n,i;const t=Math.min(Ks,this.player.completedLaps+1),e=this.getSortedKarts().indexOf(this.player)+1;this.ui.lap.textContent=`${t} / ${Ks}`,this.ui.position.textContent=`${e} / ${this.karts.length}`,this.ui.time.textContent=Ou(this.raceTime),this.ui.speed.textContent=String(Math.round(Math.hypot(this.player.speed,this.player.w)*3.6)),this.ui.itemName.textContent=this.player.item?k_[this.player.item]:"PUSTY",this.ui.itemSlot.classList.toggle("has-item",!!this.player.item),(n=this.touchControls)==null||n.setRaceControlsVisible(this.state!=="paused"&&this.state!=="finished"),(i=this.touchControls)==null||i.setRecoveryVisible(this.state==="racing"&&(this.player.falling||this.player.fallen))}showToast(t){this.ui.toast.textContent=t,this.ui.toast.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.ui.toast.classList.add("hidden"),this.toastTimer=null},1800)}}const Dn=n_(),Fo=new i_(Dn);Dn==null||Dn.update(.08,"Kod pobrany. Przygotowuję renderer…");const Bu=s=>Fo.step(s);async function W_(){const s=document.querySelector("#game-canvas");if(!s)throw new Error("Nie znaleziono canvasa gry.");const t=new H_(s);await t.initialize(Bu),await t.prepare(Bu),await Fo.step("Gotowe i zniknięcie…","Gotowe. Za chwilę start!"),await(Dn==null?void 0:Dn.finish()),Fo.finish(),t.start()}W_().catch(s=>{Fo.stop(),console.error("Nie udało się uruchomić gry:",s),Dn==null||Dn.fail("Nie udało się uruchomić gry. Sprawdź WebGL i spróbuj ponownie.")});
