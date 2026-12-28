var xu=Object.defineProperty;var _u=(s,t,e)=>t in s?xu(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var B=(s,t,e)=>_u(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="170",Mu=0,Sc=1,yu=2,rh=1,oh=2,Pn=3,Kn=0,Ge=1,Gt=2,Ln=0,qi=1,Br=2,wc=3,bc=4,Su=5,li=100,wu=101,bu=102,Tu=103,Eu=104,Au=200,Cu=201,Ru=202,Pu=203,Yo=204,qo=205,Iu=206,Lu=207,Du=208,Uu=209,Nu=210,Fu=211,zu=212,Ou=213,Bu=214,$o=0,Zo=1,Ko=2,Ji=3,Jo=4,jo=5,Qo=6,ta=7,Oa=0,ku=1,Vu=2,qn=0,ah=1,ch=2,lh=3,Ba=4,Hu=5,hh=6,uh=7,dh=300,ji=301,Qi=302,ea=303,na=304,qr=306,xe=1e3,di=1001,ia=1002,je=1003,Gu=1004,$s=1005,Je=1006,io=1007,fi=1008,yn=1009,fh=1010,ph=1011,Os=1012,ka=1013,pi=1014,vn=1015,pn=1016,Va=1017,Ha=1018,ts=1020,mh=35902,gh=1021,vh=1022,rn=1023,xh=1024,_h=1025,$i=1026,es=1027,Ga=1028,Wa=1029,Mh=1030,Xa=1031,Ya=1033,Lr=33776,Dr=33777,Ur=33778,Nr=33779,sa=35840,ra=35841,oa=35842,aa=35843,ca=36196,la=37492,ha=37496,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,va=37814,xa=37815,_a=37816,Ma=37817,ya=37818,Sa=37819,wa=37820,ba=37821,Fr=36492,Ta=36494,Ea=36495,yh=36283,Aa=36284,Ca=36285,Ra=36286,Wu=3200,Xu=3201,qa=0,Yu=1,Xn="",Jt="srgb",rs="srgb-linear",$r="linear",le="srgb",Mi=7680,Tc=519,qu=512,$u=513,Zu=514,Sh=515,Ku=516,Ju=517,ju=518,Qu=519,Pa=35044,td=35048,Ec="300 es",In=2e3,kr=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ac=1234567;const Zi=Math.PI/180,Bs=180/Math.PI;function xn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[s&255]+Le[s>>8&255]+Le[s>>16&255]+Le[s>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function be(s,t,e){return Math.max(t,Math.min(e,s))}function $a(s,t){return(s%t+t)%t}function ed(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function nd(s,t,e){return s!==t?(e-s)/(t-s):0}function Ls(s,t,e){return(1-e)*s+e*t}function id(s,t,e,n){return Ls(s,t,1-Math.exp(-e*n))}function sd(s,t=1){return t-Math.abs($a(s,t*2)-t)}function rd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function od(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ad(s,t){return s+Math.floor(Math.random()*(t-s+1))}function cd(s,t){return s+Math.random()*(t-s)}function ld(s){return s*(.5-Math.random())}function hd(s){s!==void 0&&(Ac=s);let t=Ac+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ud(s){return s*Zi}function dd(s){return s*Bs}function fd(s){return(s&s-1)===0&&s!==0}function pd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function md(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gd(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*u,a*l);break;case"YXY":s.set(c*u,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function he(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const zt={DEG2RAD:Zi,RAD2DEG:Bs,generateUUID:xn,clamp:be,euclideanModulo:$a,mapLinear:ed,inverseLerp:nd,lerp:Ls,damp:id,pingpong:sd,smoothstep:rd,smootherstep:od,randInt:ad,randFloat:cd,randFloatSpread:ld,seededRandom:hd,degToRad:ud,radToDeg:dd,isPowerOfTwo:fd,ceilPowerOfTwo:pd,floorPowerOfTwo:md,setQuaternionFromProperEuler:gd,normalize:he,denormalize:fn};class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,i,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],v=i[0],g=i[3],m=i[6],M=i[1],_=i[4],x=i[7],E=i[2],b=i[5],T=i[8];return r[0]=o*v+a*M+c*E,r[3]=o*g+a*_+c*b,r[6]=o*m+a*x+c*T,r[1]=l*v+h*M+d*E,r[4]=l*g+h*_+d*b,r[7]=l*m+h*x+d*T,r[2]=f*v+u*M+p*E,r[5]=f*g+u*_+p*b,r[8]=f*m+u*x+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const so=new qt;function wh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vd(){const s=Vr("canvas");return s.style.display="block",s}const Cc={};function Cs(s){s in Cc||(Cc[s]=!0,console.warn(s))}function xd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _d(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Md(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?$r:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Rc=[.64,.33,.3,.6,.15,.06],Pc=[.2126,.7152,.0722],Ic=[.3127,.329],Lc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[rs]:{primaries:Rc,whitePoint:Ic,transfer:$r,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:Pc,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:Rc,whitePoint:Ic,transfer:le,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:Pc,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});let yi;class yd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yi===void 0&&(yi=Vr("canvas")),yi.width=t.width,yi.height=t.height;const n=yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sd=0;class bh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ro(i[o].image)):r.push(ro(i[o]))}else r=ro(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ro(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wd=0;class ze extends os{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=di,i=di,r=Je,o=fi,a=rn,c=yn,l=ze.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=xn(),this.name="",this.source=new bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xe:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xe:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=dh;ze.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,i=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(u+1)/2,E=(m+1)/2,b=(h+f)/4,T=(d+v)/4,C=(p+g)/4;return _>x&&_>E?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=T/n):x>E?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=C/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=T/r,i=C/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-v)/M,this.z=(f-h)/M,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bd extends os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new bh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qe extends bd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Th extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Td extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const f=r[o+0],u=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=p,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==p){let g=1-a;const m=c*f+l*u+h*p+d*v,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const E=Math.sqrt(_),b=Math.atan2(E,m*M);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}const x=a*M;if(c=c*g+f*x,l=l*g+u*x,h=h*g+p*x,d=d*g+v*x,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*u-l*f,t[e+1]=c*p+h*f+l*d-a*u,t[e+2]=l*p+h*u+a*f-c*d,t[e+3]=h*p-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),f=c(n/2),u=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"YZX":this._x=f*h*d+l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d-f*u*p;break;case"XZY":this._x=f*h*d-l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oo.copy(this).projectOnVector(t),this.sub(oo)}reflect(t){return this.sub(oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oo=new w,Uc=new Pe;class gi{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Ks.subVectors(this.max,us),Si.subVectors(t.a,us),wi.subVectors(t.b,us),bi.subVectors(t.c,us),Fn.subVectors(wi,Si),zn.subVectors(bi,wi),ti.subVectors(Si,bi);let e=[0,-Fn.z,Fn.y,0,-zn.z,zn.y,0,-ti.z,ti.y,Fn.z,0,-Fn.x,zn.z,0,-zn.x,ti.z,0,-ti.x,-Fn.y,Fn.x,0,-zn.y,zn.x,0,-ti.y,ti.x,0];return!ao(e,Si,wi,bi,Ks)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,Si,wi,bi,Ks))?!1:(Js.crossVectors(Fn,zn),e=[Js.x,Js.y,Js.z],ao(e,Si,wi,bi,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Tn=[new w,new w,new w,new w,new w,new w,new w,new w],ln=new w,Zs=new gi,Si=new w,wi=new w,bi=new w,Fn=new w,zn=new w,ti=new w,us=new w,Ks=new w,Js=new w,ei=new w;function ao(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ei.fromArray(s,r);const a=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),c=t.dot(ei),l=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ed=new gi,ds=new w,co=new w;class vi{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ed.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(co)),this.expandByPoint(ds.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new w,lo=new w,js=new w,On=new w,ho=new w,Qs=new w,uo=new w;class Eh{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lo.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),On.copy(this.origin).sub(lo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=On.dot(this.direction),c=-On.dot(js),l=On.lengthSq(),h=Math.abs(1-o*o);let d,f,u,p;if(h>0)if(d=o*c-a,f=o*a-c,p=r*h,d>=0)if(f>=-p)if(f<=p){const v=1/h;d*=v,f*=v,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(lo).addScaledVector(js,f),u}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),i=En.dot(En)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,i,r){ho.subVectors(e,t),Qs.subVectors(n,t),uo.crossVectors(ho,Qs);let o=this.direction.dot(uo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,t);const c=a*this.direction.dot(Qs.crossVectors(On,Qs));if(c<0)return null;const l=a*this.direction.dot(ho.cross(On));if(l<0||c+l>o)return null;const h=-a*On.dot(uo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,r,o,a,c,l,h,d,f,u,p,v,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,f,u,p,v,g)}set(t,e,n,i,r,o,a,c,l,h,d,f,u,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),o=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,p=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+u*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,p=l*h,v=l*d;e[0]=f+v*a,e[4]=p*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,p=l*h,v=l*d;e[0]=f-v*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,u=o*d,p=a*h,v=a*d;e[0]=c*h,e[4]=p*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,u=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+p,e[10]=f-v*d}else if(t.order==="XZY"){const f=o*c,u=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Cd)}lookAt(t,e,n){const i=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Bn.crossVectors(n,Ye),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Bn.crossVectors(n,Ye)),Bn.normalize(),tr.crossVectors(Ye,Bn),i[0]=Bn.x,i[4]=tr.x,i[8]=Ye.x,i[1]=Bn.y,i[5]=tr.y,i[9]=Ye.y,i[2]=Bn.z,i[6]=tr.z,i[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],_=n[7],x=n[11],E=n[15],b=i[0],T=i[4],C=i[8],S=i[12],y=i[1],I=i[5],z=i[9],O=i[13],V=i[2],G=i[6],H=i[10],j=i[14],Y=i[3],at=i[7],ft=i[11],_t=i[15];return r[0]=o*b+a*y+c*V+l*Y,r[4]=o*T+a*I+c*G+l*at,r[8]=o*C+a*z+c*H+l*ft,r[12]=o*S+a*O+c*j+l*_t,r[1]=h*b+d*y+f*V+u*Y,r[5]=h*T+d*I+f*G+u*at,r[9]=h*C+d*z+f*H+u*ft,r[13]=h*S+d*O+f*j+u*_t,r[2]=p*b+v*y+g*V+m*Y,r[6]=p*T+v*I+g*G+m*at,r[10]=p*C+v*z+g*H+m*ft,r[14]=p*S+v*O+g*j+m*_t,r[3]=M*b+_*y+x*V+E*Y,r[7]=M*T+_*I+x*G+E*at,r[11]=M*C+_*z+x*H+E*ft,r[15]=M*S+_*O+x*j+E*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*d-i*l*d-r*a*f+n*l*f+i*a*u-n*c*u)+v*(+e*c*u-e*l*f+r*o*f-i*o*u+i*l*h-r*c*h)+g*(+e*l*d-e*a*u-r*o*d+n*o*u+r*a*h-n*l*h)+m*(-i*a*h-e*c*d+e*a*f+i*o*d-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=d*g*l-v*f*l+v*c*u-a*g*u-d*c*m+a*f*m,_=p*f*l-h*g*l-p*c*u+o*g*u+h*c*m-o*f*m,x=h*v*l-p*d*l+p*a*u-o*v*u-h*a*m+o*d*m,E=p*d*c-h*v*c-p*a*f+o*v*f+h*a*g-o*d*g,b=e*M+n*_+i*x+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=M*T,t[1]=(v*f*r-d*g*r-v*i*u+n*g*u+d*i*m-n*f*m)*T,t[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*m+n*c*m)*T,t[3]=(d*c*r-a*f*r-d*i*l+n*f*l+a*i*u-n*c*u)*T,t[4]=_*T,t[5]=(h*g*r-p*f*r+p*i*u-e*g*u-h*i*m+e*f*m)*T,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*T,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*u+e*c*u)*T,t[8]=x*T,t[9]=(p*d*r-h*v*r-p*n*u+e*v*u+h*n*m-e*d*m)*T,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*u-e*a*u)*T,t[12]=E*T,t[13]=(h*v*i-p*d*i+p*n*f-e*v*f-h*n*g+e*d*g)*T,t[14]=(p*a*i-o*v*i-p*n*c+e*v*c+o*n*g-e*a*g)*T,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,p=r*d,v=o*h,g=o*d,m=a*d,M=c*l,_=c*h,x=c*d,E=n.x,b=n.y,T=n.z;return i[0]=(1-(v+m))*E,i[1]=(u+x)*E,i[2]=(p-_)*E,i[3]=0,i[4]=(u-x)*b,i[5]=(1-(f+m))*b,i[6]=(g+M)*b,i[7]=0,i[8]=(p+_)*T,i[9]=(g-M)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ti.set(i[0],i[1],i[2]).length();const o=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);const l=1/r,h=1/o,d=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=In){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let u,p;if(a===In)u=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===kr)u=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=In){const c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),f=(e+t)*l,u=(n+i)*h;let p,v;if(a===In)p=(o+r)*d,v=-2*d;else if(a===kr)p=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new w,hn=new re,Ad=new w(0,0,0),Cd=new w(1,1,1),Bn=new w,tr=new w,Ye=new w,Nc=new re,Fc=new Pe;class on{constructor(t=0,e=0,n=0,i=on.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rd=0;const zc=new w,Ei=new Pe,An=new re,er=new w,fs=new w,Pd=new w,Id=new Pe,Oc=new w(1,0,0),Bc=new w(0,1,0),kc=new w(0,0,1),Vc={type:"added"},Ld={type:"removed"},Ai={type:"childadded",child:null},fo={type:"childremoved",child:null};class ve extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new w,e=new on,n=new Pe,i=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(Oc,t)}rotateY(t){return this.rotateOnAxis(Bc,t)}rotateZ(t){return this.rotateOnAxis(kc,t)}translateOnAxis(t,e){return zc.copy(t).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oc,t)}translateY(t){return this.translateOnAxis(Bc,t)}translateZ(t){return this.translateOnAxis(kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(fs,er,this.up):An.lookAt(er,fs,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(An),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new w(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new w,Cn=new w,po=new w,Rn=new w,Ci=new w,Ri=new w,Hc=new w,mo=new w,go=new w,vo=new w,xo=new ue,_o=new ue,Mo=new ue;class Ke{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){un.subVectors(i,e),Cn.subVectors(n,e),po.subVectors(t,e);const o=un.dot(un),a=un.dot(Cn),c=un.dot(po),l=Cn.dot(Cn),h=Cn.dot(po),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(o,Rn.y),c.addScaledVector(a,Rn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return xo.setScalar(0),_o.setScalar(0),Mo.setScalar(0),xo.fromBufferAttribute(t,e),_o.fromBufferAttribute(t,n),Mo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xo,r.x),o.addScaledVector(_o,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Cn.subVectors(t,e),un.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),un.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ke.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ci.subVectors(i,n),Ri.subVectors(r,n),mo.subVectors(t,n);const c=Ci.dot(mo),l=Ri.dot(mo);if(c<=0&&l<=0)return e.copy(n);go.subVectors(t,i);const h=Ci.dot(go),d=Ri.dot(go);if(h>=0&&d<=h)return e.copy(i);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ci,o);vo.subVectors(t,r);const u=Ci.dot(vo),p=Ri.dot(vo);if(p>=0&&u<=p)return e.copy(r);const v=u*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ri,a);const g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return Hc.subVectors(r,i),a=(d-h)/(d-h+(u-p)),e.copy(i).addScaledVector(Hc,a);const m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Ci,o).addScaledVector(Ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=$a(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yo(o,r,t+1/3),this.g=yo(o,r,t),this.b=yo(o,r,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jt){const n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jt){return ie.fromWorkingColorSpace(De.copy(this),t),Math.round(be(De.r*255,0,255))*65536+Math.round(be(De.g*255,0,255))*256+Math.round(be(De.b*255,0,255))}getHexString(t=Jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(De.copy(this),e);const n=De.r,i=De.g,r=De.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Jt){ie.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,i=De.b;return t!==Jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(nr);const n=Ls(kn.h,nr.h,e),i=Ls(kn.s,nr.s,e),r=Ls(kn.l,nr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new vt;vt.NAMES=Ch;let Dd=0;class jn extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=xn(),this.name="",this.blending=qi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=qo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==qo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ce extends jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new w,ir=new tt;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}}class Rh extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ph extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class lt extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ud=0;const nn=new re,So=new ve,Pi=new w,qe=new gi,ps=new gi,Ae=new w;class ee extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Ph:Rh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(qe.min,ps.min),qe.expandByPoint(Ae),Ae.addVectors(qe.max,ps.max),qe.expandByPoint(Ae)):(qe.expandByPoint(ps.min),qe.expandByPoint(ps.max))}qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ae.fromBufferAttribute(a,l),c&&(Pi.fromBufferAttribute(t,l),Ae.add(Pi)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new w,c[C]=new w;const l=new w,h=new w,d=new w,f=new tt,u=new tt,p=new tt,v=new w,g=new w;function m(C,S,y){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,S),p.fromBufferAttribute(r,y),h.sub(l),d.sub(l),u.sub(f),p.sub(f);const I=1/(u.x*p.y-p.x*u.y);isFinite(I)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(I),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(I),a[C].add(v),a[S].add(v),a[y].add(v),c[C].add(g),c[S].add(g),c[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const y=M[C],I=y.start,z=y.count;for(let O=I,V=I+z;O<V;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new w,x=new w,E=new w,b=new w;function T(C){E.fromBufferAttribute(i,C),b.copy(E);const S=a[C];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(b,S);const I=x.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,S=M.length;C<S;++C){const y=M[C],I=y.start,z=y.count;for(let O=I,V=I+z;O<V;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new w,r=new w,o=new w,a=new w,c=new w,l=new w,h=new w,d=new w;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let u=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[u++]}return new tn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ee,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gc=new re,ni=new Eh,sr=new vi,Wc=new w,rr=new w,or=new w,ar=new w,wo=new w,cr=new w,Xc=new w,lr=new w;class ht extends ve{constructor(t=new ee,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){cr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(wo.fromBufferAttribute(d,t),o?cr.addScaledVector(wo,h):cr.addScaledVector(wo.sub(e),h))}e.add(cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(sr.containsPoint(ni.origin)===!1&&(ni.intersectSphere(sr,Wc)===null||ni.origin.distanceToSquared(Wc)>(t.far-t.near)**2))&&(Gc.copy(r).invert(),ni.copy(t.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],M=Math.max(g.start,u.start),_=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,E=_;x<E;x+=3){const b=a.getX(x),T=a.getX(x+1),C=a.getX(x+2);i=hr(this,m,t,n,l,h,d,b,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=p,m=v;g<m;g+=3){const M=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);i=hr(this,o,t,n,l,h,d,M,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],M=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,E=_;x<E;x+=3){const b=x,T=x+1,C=x+2;i=hr(this,m,t,n,l,h,d,b,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=p,m=v;g<m;g+=3){const M=g,_=g+1,x=g+2;i=hr(this,o,t,n,l,h,d,M,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Nd(s,t,e,n,i,r,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Kn,a),c===null)return null;lr.copy(a),lr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(lr);return l<e.near||l>e.far?null:{distance:l,point:lr.clone(),object:s}}function hr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,rr),s.getVertexPosition(c,or),s.getVertexPosition(l,ar);const h=Nd(s,t,e,n,rr,or,ar,Xc);if(h){const d=new w;Ke.getBarycoord(Xc,rr,or,ar,d),i&&(h.uv=Ke.getInterpolatedAttribute(i,a,c,l,d,new tt)),r&&(h.uv1=Ke.getInterpolatedAttribute(r,a,c,l,d,new tt)),o&&(h.normal=Ke.getInterpolatedAttribute(o,a,c,l,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new w,materialIndex:0};Ke.getNormal(rr,or,ar,f.normal),h.face=f,h.barycoord=d}return h}class te extends ee{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function p(v,g,m,M,_,x,E,b,T,C,S){const y=x/T,I=E/C,z=x/2,O=E/2,V=b/2,G=T+1,H=C+1;let j=0,Y=0;const at=new w;for(let ft=0;ft<H;ft++){const _t=ft*I-O;for(let Ft=0;Ft<G;Ft++){const jt=Ft*y-z;at[v]=jt*M,at[g]=_t*_,at[m]=V,l.push(at.x,at.y,at.z),at[v]=0,at[g]=0,at[m]=b>0?1:-1,h.push(at.x,at.y,at.z),d.push(Ft/T),d.push(1-ft/C),j+=1}}for(let ft=0;ft<C;ft++)for(let _t=0;_t<T;_t++){const Ft=f+_t+G*ft,jt=f+_t+G*(ft+1),$=f+(_t+1)+G*(ft+1),it=f+(_t+1)+G*ft;c.push(Ft,jt,it),c.push(jt,$,it),Y+=6}a.addGroup(u,Y,S),u+=Y,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const n=ns(s[e]);for(const i in n)t[i]=n[i]}return t}function Fd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ih(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const ks={clone:ns,merge:Ve};var zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Lh extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new w,Yc=new tt,qc=new tt;class Ze extends Lh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,Yc,qc),e.subVectors(qc,Yc)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Li=1;class Dh extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Ii,Li,t,e);i.layers=this.layers,this.add(i);const r=new Ze(Ii,Li,t,e);r.layers=this.layers,this.add(r);const o=new Ze(Ii,Li,t,e);o.layers=this.layers,this.add(o);const a=new Ze(Ii,Li,t,e);a.layers=this.layers,this.add(a);const c=new Ze(Ii,Li,t,e);c.layers=this.layers,this.add(c);const l=new Ze(Ii,Li,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Uh extends ze{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ji,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nh extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Uh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Ln});r.uniforms.tEquirect.value=e;const o=new ht(i,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Je),new Dh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const bo=new w,Bd=new w,kd=new qt;class ai{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=bo.subVectors(n,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(bo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kd.getNormalMatrix(t),i=this.coplanarPoint(bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new vi,ur=new w;class Za{constructor(t=new ai,e=new ai,n=new ai,i=new ai,r=new ai,o=new ai){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],f=i[7],u=i[8],p=i[9],v=i[10],g=i[11],m=i[12],M=i[13],_=i[14],x=i[15];if(n[0].setComponents(c-r,f-l,g-u,x-m).normalize(),n[1].setComponents(c+r,f+l,g+u,x+m).normalize(),n[2].setComponents(c+o,f+h,g+p,x+M).normalize(),n[3].setComponents(c-o,f-h,g-p,x-M).normalize(),n[4].setComponents(c-a,f-d,g-v,x-_).normalize(),e===In)n[5].setComponents(c+a,f+d,g+v,x+_).normalize();else if(e===kr)n[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ur.x=i.normal.x>0?t.max.x:t.min.x,ur.y=i.normal.y>0?t.max.y:t.min.y,ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vd(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],v=d[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const v=d[u];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class we extends ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,f=e/c,u=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const M=m*f-o;for(let _=0;_<l;_++){const x=_*d-r;p.push(x,-M,0),v.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const _=M+l*m,x=M+l*(m+1),E=M+1+l*(m+1),b=M+1+l*m;u.push(_,x,b),u.push(x,E,b)}this.setIndex(u),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,df=`#define PI 3.141592653589793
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
} // validated`,ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pf=`vec3 transformedNormal = objectNormal;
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
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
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
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kf=`PhysicalMaterial material;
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
#endif`,Vf=`struct PhysicalMaterial {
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
}`,Hf=`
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,Kp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,hm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,dm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Hd,alphahash_pars_fragment:Gd,alphamap_fragment:Wd,alphamap_pars_fragment:Xd,alphatest_fragment:Yd,alphatest_pars_fragment:qd,aomap_fragment:$d,aomap_pars_fragment:Zd,batching_pars_vertex:Kd,batching_vertex:Jd,begin_vertex:jd,beginnormal_vertex:Qd,bsdfs:tf,iridescence_fragment:ef,bumpmap_pars_fragment:nf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:of,clipping_planes_vertex:af,color_fragment:cf,color_pars_fragment:lf,color_pars_vertex:hf,color_vertex:uf,common:df,cube_uv_reflection_fragment:ff,defaultnormal_vertex:pf,displacementmap_pars_vertex:mf,displacementmap_vertex:gf,emissivemap_fragment:vf,emissivemap_pars_fragment:xf,colorspace_fragment:_f,colorspace_pars_fragment:Mf,envmap_fragment:yf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:wf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Nf,envmap_vertex:Tf,fog_vertex:Ef,fog_pars_vertex:Af,fog_fragment:Cf,fog_pars_fragment:Rf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:If,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:Df,lights_pars_begin:Uf,lights_toon_fragment:Ff,lights_toon_pars_fragment:zf,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:kf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Hf,lights_fragment_maps:Gf,lights_fragment_end:Wf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:$f,map_fragment:Zf,map_pars_fragment:Kf,map_particle_fragment:Jf,map_particle_pars_fragment:jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:tp,morphinstance_vertex:ep,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:rp,normal_fragment_begin:op,normal_fragment_maps:ap,normal_pars_fragment:cp,normal_pars_vertex:lp,normal_vertex:hp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:vp,premultiplied_alpha_fragment:xp,project_vertex:_p,dithering_fragment:Mp,dithering_pars_fragment:yp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Ap,skinbase_vertex:Cp,skinning_pars_vertex:Rp,skinning_vertex:Pp,skinnormal_vertex:Ip,specularmap_fragment:Lp,specularmap_pars_fragment:Dp,tonemapping_fragment:Up,tonemapping_pars_fragment:Np,transmission_fragment:Fp,transmission_pars_fragment:zp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:kp,worldpos_vertex:Vp,background_vert:Hp,background_frag:Gp,backgroundCube_vert:Wp,backgroundCube_frag:Xp,cube_vert:Yp,cube_frag:qp,depth_vert:$p,depth_frag:Zp,distanceRGBA_vert:Kp,distanceRGBA_frag:Jp,equirect_vert:jp,equirect_frag:Qp,linedashed_vert:tm,linedashed_frag:em,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:om,meshmatcap_frag:am,meshnormal_vert:cm,meshnormal_frag:lm,meshphong_vert:hm,meshphong_frag:um,meshphysical_vert:dm,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:vm,shadow_vert:xm,shadow_frag:_m,sprite_vert:Mm,sprite_frag:ym},mt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},gn={basic:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ve([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ve([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ve([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ve([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ve([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ve([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ve([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ve([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ve([mt.common,mt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ve([mt.lights,mt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};gn.physical={uniforms:Ve([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const dr={r:0,b:0,g:0},si=new on,Sm=new re;function wm(s,t,e,n,i,r,o){const a=new vt(0);let c=r===!0?0:1,l,h,d=null,f=0,u=null;function p(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const x=p(M);x===null?m(a,c):x&&x.isColor&&(m(x,1),_=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,_){const x=p(_);x&&(x.isCubeTexture||x.mapping===qr)?(h===void 0&&(h=new ht(new te(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:ns(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),si.copy(_.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(si)),h.material.toneMapped=ie.getTransfer(x.colorSpace)!==le,(d!==x||f!==x.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,u=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new we(2,2),new Fe({name:"BackgroundMaterial",uniforms:ns(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ie.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,_){M.getRGB(dr,Ih(s)),n.buffers.color.setClear(dr.r,dr.g,dr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:v,addToRenderList:g}}function bm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(y,I,z,O,V){let G=!1;const H=d(O,z,I);r!==H&&(r=H,l(r.object)),G=u(y,O,z,V),G&&p(y,O,z,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(y,I,z,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,I,z){const O=z.wireframe===!0;let V=n[y.id];V===void 0&&(V={},n[y.id]=V);let G=V[I.id];G===void 0&&(G={},V[I.id]=G);let H=G[O];return H===void 0&&(H=f(c()),G[O]=H),H}function f(y){const I=[],z=[],O=[];for(let V=0;V<e;V++)I[V]=0,z[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:O,object:y,attributes:{},index:null}}function u(y,I,z,O){const V=r.attributes,G=I.attributes;let H=0;const j=z.getAttributes();for(const Y in j)if(j[Y].location>=0){const ft=V[Y];let _t=G[Y];if(_t===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),ft===void 0||ft.attribute!==_t||_t&&ft.data!==_t.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function p(y,I,z,O){const V={},G=I.attributes;let H=0;const j=z.getAttributes();for(const Y in j)if(j[Y].location>=0){let ft=G[Y];ft===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor));const _t={};_t.attribute=ft,ft&&ft.data&&(_t.data=ft.data),V[Y]=_t,H++}r.attributes=V,r.attributesNum=H,r.index=O}function v(){const y=r.newAttributes;for(let I=0,z=y.length;I<z;I++)y[I]=0}function g(y){m(y,0)}function m(y,I){const z=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;z[y]=1,O[y]===0&&(s.enableVertexAttribArray(y),O[y]=1),V[y]!==I&&(s.vertexAttribDivisor(y,I),V[y]=I)}function M(){const y=r.newAttributes,I=r.enabledAttributes;for(let z=0,O=I.length;z<O;z++)I[z]!==y[z]&&(s.disableVertexAttribArray(z),I[z]=0)}function _(y,I,z,O,V,G,H){H===!0?s.vertexAttribIPointer(y,I,z,V,G):s.vertexAttribPointer(y,I,z,O,V,G)}function x(y,I,z,O){v();const V=O.attributes,G=z.getAttributes(),H=I.defaultAttributeValues;for(const j in G){const Y=G[j];if(Y.location>=0){let at=V[j];if(at===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const ft=at.normalized,_t=at.itemSize,Ft=t.get(at);if(Ft===void 0)continue;const jt=Ft.buffer,$=Ft.type,it=Ft.bytesPerElement,ut=$===s.INT||$===s.UNSIGNED_INT||at.gpuType===ka;if(at.isInterleavedBufferAttribute){const D=at.data,Z=D.stride,pt=at.offset;if(D.isInstancedInterleavedBuffer){for(let It=0;It<Y.locationSize;It++)m(Y.location+It,D.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let It=0;It<Y.locationSize;It++)g(Y.location+It);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let It=0;It<Y.locationSize;It++)_(Y.location+It,_t/Y.locationSize,$,ft,Z*it,(pt+_t/Y.locationSize*It)*it,ut)}else{if(at.isInstancedBufferAttribute){for(let D=0;D<Y.locationSize;D++)m(Y.location+D,at.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let D=0;D<Y.locationSize;D++)g(Y.location+D);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let D=0;D<Y.locationSize;D++)_(Y.location+D,_t/Y.locationSize,$,ft,_t*it,_t/Y.locationSize*D*it,ut)}}else if(H!==void 0){const ft=H[j];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(Y.location,ft);break;case 3:s.vertexAttrib3fv(Y.location,ft);break;case 4:s.vertexAttrib4fv(Y.location,ft);break;default:s.vertexAttrib1fv(Y.location,ft)}}}}M()}function E(){C();for(const y in n){const I=n[y];for(const z in I){const O=I[z];for(const V in O)h(O[V].object),delete O[V];delete I[z]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const z in I){const O=I[z];for(const V in O)h(O[V].object),delete O[V];delete I[z]}delete n[y.id]}function T(y){for(const I in n){const z=n[I];if(z[y.id]===void 0)continue;const O=z[y.id];for(const V in O)h(O[V].object),delete O[V];delete z[y.id]}}function C(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Tm(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let p=0;p<d;p++)u+=h[p];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Em(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==rn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==yn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==vn&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:b}}function Am(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ai,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,_=M*4;let x=m.clippingState||null;c.value=x,x=h(p,f,_,u);for(let E=0;E!==_;++E)x[E]=e[E];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=u+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=u;_!==v;++_,x+=4)o.copy(d[_]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Cm(s){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=ji:a===na&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ea||a===na)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Nh(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Zr extends Lh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Wi=4,$c=[.125,.215,.35,.446,.526,.582],hi=20,To=new Zr,Zc=new vt;let Eo=null,Ao=0,Co=0,Ro=!1;const ci=(1+Math.sqrt(5))/2,Di=1/ci,Kc=[new w(-ci,Di,0),new w(ci,Di,0),new w(-Di,0,ci),new w(Di,0,ci),new w(0,ci,-Di),new w(0,ci,Di),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class Hr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Eo=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eo,Ao,Co),this._renderer.xr.enabled=Ro,t.scissorTest=!1,fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eo=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:pn,format:rn,colorSpace:rs,depthBuffer:!1},i=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(r)),this._blurMaterial=Pm(r,t,e)}return i}_compileMaterial(t){const e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,To)}_sceneToCubeUV(t,e,n,i){const a=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Zc),h.toneMapping=qn,h.autoClear=!1;const u=new Ce({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),p=new ht(new te,u);let v=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,v=!0):(u.color.copy(Zc),v=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const _=this._cubeSize;fr(i,M*_,m>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ji||t.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;fr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,To)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kc[(i-r-1)%Kc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ht(this._lodPlanes[i],l),f=l.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*hi-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):hi;g>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hi}`);const m=[];let M=0;for(let T=0;T<hi;++T){const C=T/v,S=Math.exp(-C*C/2);m.push(S),T===0?M+=S:T<g&&(M+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;const x=this._sizeLods[i],E=3*x*(i>_-Wi?i-_+Wi:0),b=4*(this._cubeSize-x);fr(e,E,b,3*x,2*x),c.setRenderTarget(e),c.render(d,To)}}function Rm(s){const t=[],e=[],n=[];let i=s;const r=s-Wi+1+$c.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Wi?c=$c[o-s+Wi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,p=6,v=3,g=2,m=1,M=new Float32Array(v*p*u),_=new Float32Array(g*p*u),x=new Float32Array(m*p*u);for(let b=0;b<u;b++){const T=b%3*2/3-1,C=b>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(S,v*p*b),_.set(f,g*p*b);const y=[b,b,b,b,b,b];x.set(y,m*p*b)}const E=new ee;E.setAttribute("position",new tn(M,v)),E.setAttribute("uv",new tn(_,g)),E.setAttribute("faceIndex",new tn(x,m)),t.push(E),i>Wi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(s,t,e){const n=new Qe(s,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Pm(s,t,e){const n=new Float32Array(hi),i=new w(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function jc(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Qc(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function Im(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ea||c===na,h=c===ji||c===Qi;if(l||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hr(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Hr(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Lm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Dm(s,t,e,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete i[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER);const u=d.morphAttributes;for(const p in u){const v=u[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(d){const f=[],u=d.index,p=d.attributes.position;let v=0;if(u!==null){const M=u.array;v=u.version;for(let _=0,x=M.length;_<x;_+=3){const E=M[_+0],b=M[_+1],T=M[_+2];f.push(E,b,b,T,T,E)}}else if(p!==void 0){const M=p.array;v=p.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const E=_+0,b=_+1,T=_+2;f.push(E,b,b,T,T,E)}}else return;const g=new(wh(f)?Ph:Rh)(f,1);g.version=v;const m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Um(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){s.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,n,1)}function d(f,u,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,u[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,p);let m=0;for(let M=0;M<p;M++)m+=u[M]*v[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Nm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fm(s,t,e){const n=new WeakMap,i=new ue;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var u=y;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let E=a.attributes.position.count*x,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const T=new Float32Array(E*b*4*d),C=new Th(T,E,b,d);C.type=vn,C.needsUpdate=!0;const S=x*4;for(let I=0;I<d;I++){const z=m[I],O=M[I],V=_[I],G=E*b*4*I;for(let H=0;H<z.count;H++){const j=H*S;p===!0&&(i.fromBufferAttribute(z,H),T[G+j+0]=i.x,T[G+j+1]=i.y,T[G+j+2]=i.z,T[G+j+3]=0),v===!0&&(i.fromBufferAttribute(O,H),T[G+j+4]=i.x,T[G+j+5]=i.y,T[G+j+6]=i.z,T[G+j+7]=0),g===!0&&(i.fromBufferAttribute(V,H),T[G+j+8]=i.x,T[G+j+9]=i.y,T[G+j+10]=i.z,T[G+j+11]=V.itemSize===4?i.w:1)}}f={count:d,texture:C,size:new tt(E,b)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function zm(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class zh extends ze{constructor(t,e,n,i,r,o,a,c,l,h=$i){if(h!==$i&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=pi),n===void 0&&h===es&&(n=ts),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=c!==void 0?c:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Oh=new ze,tl=new zh(1,1),Bh=new Th,kh=new Td,Vh=new Uh,el=[],nl=[],il=new Float32Array(16),sl=new Float32Array(9),rl=new Float32Array(4);function as(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=el[i];if(r===void 0&&(r=new Float32Array(i),el[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Te(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ee(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Kr(s,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Om(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2fv(this.addr,t),Ee(e,t)}}function km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;s.uniform3fv(this.addr,t),Ee(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4fv(this.addr,t),Ee(e,t)}}function Hm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;rl.set(n),s.uniformMatrix2fv(this.addr,!1,rl),Ee(e,n)}}function Gm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;sl.set(n),s.uniformMatrix3fv(this.addr,!1,sl),Ee(e,n)}}function Wm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;il.set(n),s.uniformMatrix4fv(this.addr,!1,il),Ee(e,n)}}function Xm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2iv(this.addr,t),Ee(e,t)}}function qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3iv(this.addr,t),Ee(e,t)}}function $m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4iv(this.addr,t),Ee(e,t)}}function Zm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2uiv(this.addr,t),Ee(e,t)}}function Jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3uiv(this.addr,t),Ee(e,t)}}function jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4uiv(this.addr,t),Ee(e,t)}}function Qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(tl.compareFunction=Sh,r=tl):r=Oh,e.setTexture2D(t||r,i)}function t0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||kh,i)}function e0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Vh,i)}function n0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bh,i)}function i0(s){switch(s){case 5126:return Om;case 35664:return Bm;case 35665:return km;case 35666:return Vm;case 35674:return Hm;case 35675:return Gm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return Ym;case 35668:case 35672:return qm;case 35669:case 35673:return $m;case 5125:return Zm;case 36294:return Km;case 36295:return Jm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return n0}}function s0(s,t){s.uniform1fv(this.addr,t)}function r0(s,t){const e=as(t,this.size,2);s.uniform2fv(this.addr,e)}function o0(s,t){const e=as(t,this.size,3);s.uniform3fv(this.addr,e)}function a0(s,t){const e=as(t,this.size,4);s.uniform4fv(this.addr,e)}function c0(s,t){const e=as(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function l0(s,t){const e=as(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function h0(s,t){const e=as(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function u0(s,t){s.uniform1iv(this.addr,t)}function d0(s,t){s.uniform2iv(this.addr,t)}function f0(s,t){s.uniform3iv(this.addr,t)}function p0(s,t){s.uniform4iv(this.addr,t)}function m0(s,t){s.uniform1uiv(this.addr,t)}function g0(s,t){s.uniform2uiv(this.addr,t)}function v0(s,t){s.uniform3uiv(this.addr,t)}function x0(s,t){s.uniform4uiv(this.addr,t)}function _0(s,t,e){const n=this.cache,i=t.length,r=Kr(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Oh,r[o])}function M0(s,t,e){const n=this.cache,i=t.length,r=Kr(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||kh,r[o])}function y0(s,t,e){const n=this.cache,i=t.length,r=Kr(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Vh,r[o])}function S0(s,t,e){const n=this.cache,i=t.length,r=Kr(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bh,r[o])}function w0(s){switch(s){case 5126:return s0;case 35664:return r0;case 35665:return o0;case 35666:return a0;case 35674:return c0;case 35675:return l0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return d0;case 35668:case 35672:return f0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return v0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return S0}}class b0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i0(e.type)}}class T0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w0(e.type)}}class E0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Po=/(\w+)(\])?(\[|\.)?/g;function ol(s,t){s.seq.push(t),s.map[t.id]=t}function A0(s,t,e){const n=s.name,i=n.length;for(Po.lastIndex=0;;){const r=Po.exec(n),o=Po.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ol(e,l===void 0?new b0(a,s,t):new T0(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new E0(a),ol(e,d)),e=d}}}class zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);A0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function al(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const C0=37297;let R0=0;function P0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const cl=new qt;function I0(s){ie._getMatrix(cl,ie.workingColorSpace,s);const t=`mat3( ${cl.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case $r:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ll(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+P0(s.getShaderSource(t),o)}else return i}function L0(s,t){const e=I0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D0(s,t){let e;switch(t){case ah:e="Linear";break;case ch:e="Reinhard";break;case lh:e="Cineon";break;case Ba:e="ACESFilmic";break;case hh:e="AgX";break;case uh:e="Neutral";break;case Hu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pr=new w;function U0(){ie.getLuminanceCoefficients(pr);const s=pr.x.toFixed(4),t=pr.y.toFixed(4),e=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function F0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Rs(s){return s!==""}function hl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ul(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ia(s){return s.replace(O0,k0)}const B0=new Map;function k0(s,t){let e=Zt[t];if(e===void 0){const n=B0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ia(e)}const V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dl(s){return s.replace(V0,H0)}function H0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function G0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function W0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Y0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Oa:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case Vu:t="ENVMAP_BLENDING_ADD";break}return t}function q0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $0(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=G0(e),l=W0(e),h=X0(e),d=Y0(e),f=q0(e),u=N0(e),p=F0(r),v=i.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rs).join(`
`),m.length>0&&(m+=`
`)):(g=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),m=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==qn?D0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,L0("linearToOutputTexel",e.outputColorSpace),U0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),o=Ia(o),o=hl(o,e),o=ul(o,e),a=Ia(a),a=hl(a,e),a=ul(a,e),o=dl(o),a=dl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=M+g+o,x=M+m+a,E=al(i,i.VERTEX_SHADER,_),b=al(i,i.FRAGMENT_SHADER,x);i.attachShader(v,E),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(I){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(E).trim(),V=i.getShaderInfoLog(b).trim();let G=!0,H=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,b);else{const j=ll(i,E,"vertex"),Y=ll(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+j+`
`+Y)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||V==="")&&(H=!1);H&&(I.diagnostics={runnable:G,programLog:z,vertexShader:{log:O,prefix:g},fragmentShader:{log:V,prefix:m}})}i.deleteShader(E),i.deleteShader(b),C=new zr(i,v),S=z0(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,C0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}let Z0=0;class K0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new J0(t),e.set(t,n)),n}}class J0{constructor(t){this.id=Z0++,this.code=t,this.usedTimes=0}}function j0(s,t,e,n,i,r,o){const a=new Ah,c=new K0,l=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,y,I,z,O){const V=z.fog,G=O.geometry,H=S.isMeshStandardMaterial?z.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),Y=j&&j.mapping===qr?j.image.height:null,at=p[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=ft!==void 0?ft.length:0;let Ft=0;G.morphAttributes.position!==void 0&&(Ft=1),G.morphAttributes.normal!==void 0&&(Ft=2),G.morphAttributes.color!==void 0&&(Ft=3);let jt,$,it,ut;if(at){const ce=gn[at];jt=ce.vertexShader,$=ce.fragmentShader}else jt=S.vertexShader,$=S.fragmentShader,c.update(S),it=c.getVertexShaderID(S),ut=c.getFragmentShaderID(S);const D=s.getRenderTarget(),Z=s.state.buffers.depth.getReversed(),pt=O.isInstancedMesh===!0,It=O.isBatchedMesh===!0,Vt=!!S.map,Q=!!S.matcap,rt=!!j,L=!!S.aoMap,Rt=!!S.lightMap,st=!!S.bumpMap,Tt=!!S.normalMap,dt=!!S.displacementMap,Ot=!!S.emissiveMap,wt=!!S.metalnessMap,P=!!S.roughnessMap,A=S.anisotropy>0,k=S.clearcoat>0,K=S.dispersion>0,nt=S.iridescence>0,J=S.sheen>0,Pt=S.transmission>0,gt=A&&!!S.anisotropyMap,bt=k&&!!S.clearcoatMap,Qt=k&&!!S.clearcoatNormalMap,ot=k&&!!S.clearcoatRoughnessMap,At=nt&&!!S.iridescenceMap,Bt=nt&&!!S.iridescenceThicknessMap,Ht=J&&!!S.sheenColorMap,Ct=J&&!!S.sheenRoughnessMap,ne=!!S.specularMap,$t=!!S.specularColorMap,fe=!!S.specularIntensityMap,U=Pt&&!!S.transmissionMap,xt=Pt&&!!S.thicknessMap,q=!!S.gradientMap,et=!!S.alphaMap,St=S.alphaTest>0,Mt=!!S.alphaHash,Xt=!!S.extensions;let Me=qn;S.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Me=s.toneMapping);const Ie={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:jt,fragmentShader:$,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:It,batchingColor:It&&O._colorsTexture!==null,instancing:pt,instancingColor:pt&&O.instanceColor!==null,instancingMorph:pt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:D===null?s.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:Vt,matcap:Q,envMap:rt,envMapMode:rt&&j.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:Rt,bumpMap:st,normalMap:Tt,displacementMap:f&&dt,emissiveMap:Ot,normalMapObjectSpace:Tt&&S.normalMapType===Yu,normalMapTangentSpace:Tt&&S.normalMapType===qa,metalnessMap:wt,roughnessMap:P,anisotropy:A,anisotropyMap:gt,clearcoat:k,clearcoatMap:bt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ot,dispersion:K,iridescence:nt,iridescenceMap:At,iridescenceThicknessMap:Bt,sheen:J,sheenColorMap:Ht,sheenRoughnessMap:Ct,specularMap:ne,specularColorMap:$t,specularIntensityMap:fe,transmission:Pt,transmissionMap:U,thicknessMap:xt,gradientMap:q,opaque:S.transparent===!1&&S.blending===qi&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:Mt,combine:S.combine,mapUv:Vt&&v(S.map.channel),aoMapUv:L&&v(S.aoMap.channel),lightMapUv:Rt&&v(S.lightMap.channel),bumpMapUv:st&&v(S.bumpMap.channel),normalMapUv:Tt&&v(S.normalMap.channel),displacementMapUv:dt&&v(S.displacementMap.channel),emissiveMapUv:Ot&&v(S.emissiveMap.channel),metalnessMapUv:wt&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:gt&&v(S.anisotropyMap.channel),clearcoatMapUv:bt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(S.sheenRoughnessMap.channel),specularMapUv:ne&&v(S.specularMap.channel),specularColorMapUv:$t&&v(S.specularColorMap.channel),specularIntensityMapUv:fe&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:xt&&v(S.thicknessMap.channel),alphaMapUv:et&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Tt||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Vt||et),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Z,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:Vt&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Ot&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Gt,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function m(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)y.push(I),y.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(M(y,S),_(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const y=p[S.type];let I;if(y){const z=gn[y];I=ks.clone(z.uniforms)}else I=S.uniforms;return I}function E(S,y){let I;for(let z=0,O=h.length;z<O;z++){const V=h[z];if(V.cacheKey===y){I=V,++I.usedTimes;break}}return I===void 0&&(I=new $0(s,y,S,r),h.push(I)),I}function b(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:C}}function Q0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function tg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function pl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ml(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,f,u,p,v,g){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:u,groupOrder:p,renderOrder:d.renderOrder,z:v,group:g},s[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=u,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=v,m.group=g),t++,m}function a(d,f,u,p,v,g){const m=o(d,f,u,p,v,g);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):e.push(m)}function c(d,f,u,p,v,g){const m=o(d,f,u,p,v,g);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):e.unshift(m)}function l(d,f){e.length>1&&e.sort(d||tg),n.length>1&&n.sort(f||pl),i.length>1&&i.sort(f||pl)}function h(){for(let d=t,f=s.length;d<f;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function eg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new ml,s.set(n,[o])):i>=r.length?(o=new ml,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ng(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new vt};break;case"SpotLight":e={position:new w,direction:new w,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new w,halfWidth:new w,halfHeight:new w};break}return s[t.id]=e,e}}}function ig(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let sg=0;function rg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function og(s){const t=new ng,e=ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);const i=new w,r=new re,o=new re;function a(l){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,p=0,v=0,g=0,m=0,M=0,_=0,x=0,E=0,b=0,T=0;l.sort(rg);for(let S=0,y=l.length;S<y;S++){const I=l[S],z=I.color,O=I.intensity,V=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*O,d+=z.g*O,f+=z.b*O;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],O);T++}else if(I.isDirectionalLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,Y=e.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,n.directionalShadow[u]=Y,n.directionalShadowMap[u]=G,n.directionalShadowMatrix[u]=I.shadow.matrix,M++}n.directional[u]=H,u++}else if(I.isSpotLight){const H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(z).multiplyScalar(O),H.distance=V,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[v]=H;const j=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,j.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[v]=j.matrix,I.castShadow){const Y=e.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=G,x++}v++}else if(I.isRectAreaLight){const H=t.get(I);H.color.copy(z).multiplyScalar(O),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=H,g++}else if(I.isPointLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){const j=I.shadow,Y=e.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=I.shadow.matrix,_++}n.point[p]=H,p++}else if(I.isHemisphereLight){const H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(O),H.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[m]=H,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==u||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=u,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=T,n.version=sg++)}function c(l,h){let d=0,f=0,u=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const _=l[m];if(_.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(_.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(_.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function gl(s){const t=new og(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ag(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new gl(s),t.set(i,[a])):r>=o.length?(a=new gl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class cg extends jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lg extends jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function dg(s,t,e){let n=new Za;const i=new tt,r=new tt,o=new ue,a=new cg({depthPacking:Xu}),c=new lg,l={},h=e.maxTextureSize,d={[Kn]:Ge,[Ge]:Kn,[Gt]:Gt},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new ee;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let m=this.type;this.render=function(b,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Ln),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=m!==Pn&&this.type===Pn,V=m===Pn&&this.type!==Pn;for(let G=0,H=b.length;G<H;G++){const j=b[G],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const at=Y.getFrameExtents();if(i.multiply(at),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,Y.mapSize.y=r.y)),Y.map===null||O===!0||V===!0){const _t=this.type!==Pn?{minFilter:je,magFilter:je}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Qe(i.x,i.y,_t),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();const ft=Y.getViewportCount();for(let _t=0;_t<ft;_t++){const Ft=Y.getViewport(_t);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),z.viewport(o),Y.updateMatrices(j,_t),n=Y.getFrustum(),x(T,C,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===Pn&&M(Y,C),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,y,I)};function M(b,T){const C=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qe(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,C,f,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,C,u,v,null)}function _(b,T,C,S){let y=null;const I=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)y=I;else if(y=C.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=y.uuid,O=T.uuid;let V=l[z];V===void 0&&(V={},l[z]=V);let G=V[O];G===void 0&&(G=y.clone(),V[O]=G,T.addEventListener("dispose",E)),y=G}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Pn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=C}return y}function x(b,T,C,S,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Pn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const O=t.update(b),V=b.material;if(Array.isArray(V)){const G=O.groups;for(let H=0,j=G.length;H<j;H++){const Y=G[H],at=V[Y.materialIndex];if(at&&at.visible){const ft=_(b,at,S,y);b.onBeforeShadow(s,b,T,C,O,ft,Y),s.renderBufferDirect(C,null,O,ft,b,Y),b.onAfterShadow(s,b,T,C,O,ft,Y)}}}else if(V.visible){const G=_(b,V,S,y);b.onBeforeShadow(s,b,T,C,O,G,null),s.renderBufferDirect(C,null,O,G,b,null),b.onAfterShadow(s,b,T,C,O,G,null)}}const z=b.children;for(let O=0,V=z.length;O<V;O++)x(z[O],T,C,S,y)}function E(b){b.target.removeEventListener("dispose",E);for(const C in l){const S=l[C],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const fg={[$o]:Zo,[Ko]:Qo,[Jo]:ta,[Ji]:jo,[Zo]:$o,[Qo]:Ko,[ta]:Jo,[jo]:Ji};function pg(s,t){function e(){let U=!1;const xt=new ue;let q=null;const et=new ue(0,0,0,0);return{setMask:function(St){q!==St&&!U&&(s.colorMask(St,St,St,St),q=St)},setLocked:function(St){U=St},setClear:function(St,Mt,Xt,Me,Ie){Ie===!0&&(St*=Me,Mt*=Me,Xt*=Me),xt.set(St,Mt,Xt,Me),et.equals(xt)===!1&&(s.clearColor(St,Mt,Xt,Me),et.copy(xt))},reset:function(){U=!1,q=null,et.set(-1,0,0,0)}}}function n(){let U=!1,xt=!1,q=null,et=null,St=null;return{setReversed:function(Mt){if(xt!==Mt){const Xt=t.get("EXT_clip_control");xt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Me=St;St=null,this.setClear(Me)}xt=Mt},getReversed:function(){return xt},setTest:function(Mt){Mt?D(s.DEPTH_TEST):Z(s.DEPTH_TEST)},setMask:function(Mt){q!==Mt&&!U&&(s.depthMask(Mt),q=Mt)},setFunc:function(Mt){if(xt&&(Mt=fg[Mt]),et!==Mt){switch(Mt){case $o:s.depthFunc(s.NEVER);break;case Zo:s.depthFunc(s.ALWAYS);break;case Ko:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case Jo:s.depthFunc(s.EQUAL);break;case jo:s.depthFunc(s.GEQUAL);break;case Qo:s.depthFunc(s.GREATER);break;case ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){St!==Mt&&(xt&&(Mt=1-Mt),s.clearDepth(Mt),St=Mt)},reset:function(){U=!1,q=null,et=null,St=null,xt=!1}}}function i(){let U=!1,xt=null,q=null,et=null,St=null,Mt=null,Xt=null,Me=null,Ie=null;return{setTest:function(ce){U||(ce?D(s.STENCIL_TEST):Z(s.STENCIL_TEST))},setMask:function(ce){xt!==ce&&!U&&(s.stencilMask(ce),xt=ce)},setFunc:function(ce,an,wn){(q!==ce||et!==an||St!==wn)&&(s.stencilFunc(ce,an,wn),q=ce,et=an,St=wn)},setOp:function(ce,an,wn){(Mt!==ce||Xt!==an||Me!==wn)&&(s.stencilOp(ce,an,wn),Mt=ce,Xt=an,Me=wn)},setLocked:function(ce){U=ce},setClear:function(ce){Ie!==ce&&(s.clearStencil(ce),Ie=ce)},reset:function(){U=!1,xt=null,q=null,et=null,St=null,Mt=null,Xt=null,Me=null,Ie=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],p=null,v=!1,g=null,m=null,M=null,_=null,x=null,E=null,b=null,T=new vt(0,0,0),C=0,S=!1,y=null,I=null,z=null,O=null,V=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,j=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=j>=2);let at=null,ft={};const _t=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),jt=new ue().fromArray(_t),$=new ue().fromArray(Ft);function it(U,xt,q,et){const St=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(U,Mt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<q;Xt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(xt+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return Mt}const ut={};ut[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(s.DEPTH_TEST),o.setFunc(Ji),st(!1),Tt(Sc),D(s.CULL_FACE),L(Ln);function D(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Z(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function pt(U,xt){return d[U]!==xt?(s.bindFramebuffer(U,xt),d[U]=xt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=xt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function It(U,xt){let q=u,et=!1;if(U){q=f.get(xt),q===void 0&&(q=[],f.set(xt,q));const St=U.textures;if(q.length!==St.length||q[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Xt=St.length;Mt<Xt;Mt++)q[Mt]=s.COLOR_ATTACHMENT0+Mt;q.length=St.length,et=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,et=!0);et&&s.drawBuffers(q)}function Vt(U){return p!==U?(s.useProgram(U),p=U,!0):!1}const Q={[li]:s.FUNC_ADD,[wu]:s.FUNC_SUBTRACT,[bu]:s.FUNC_REVERSE_SUBTRACT};Q[Tu]=s.MIN,Q[Eu]=s.MAX;const rt={[Au]:s.ZERO,[Cu]:s.ONE,[Ru]:s.SRC_COLOR,[Yo]:s.SRC_ALPHA,[Nu]:s.SRC_ALPHA_SATURATE,[Du]:s.DST_COLOR,[Iu]:s.DST_ALPHA,[Pu]:s.ONE_MINUS_SRC_COLOR,[qo]:s.ONE_MINUS_SRC_ALPHA,[Uu]:s.ONE_MINUS_DST_COLOR,[Lu]:s.ONE_MINUS_DST_ALPHA,[Fu]:s.CONSTANT_COLOR,[zu]:s.ONE_MINUS_CONSTANT_COLOR,[Ou]:s.CONSTANT_ALPHA,[Bu]:s.ONE_MINUS_CONSTANT_ALPHA};function L(U,xt,q,et,St,Mt,Xt,Me,Ie,ce){if(U===Ln){v===!0&&(Z(s.BLEND),v=!1);return}if(v===!1&&(D(s.BLEND),v=!0),U!==Su){if(U!==g||ce!==S){if((m!==li||x!==li)&&(s.blendEquation(s.FUNC_ADD),m=li,x=li),ce)switch(U){case qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Br:s.blendFunc(s.ONE,s.ONE);break;case wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Br:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,_=null,E=null,b=null,T.set(0,0,0),C=0,g=U,S=ce}return}St=St||xt,Mt=Mt||q,Xt=Xt||et,(xt!==m||St!==x)&&(s.blendEquationSeparate(Q[xt],Q[St]),m=xt,x=St),(q!==M||et!==_||Mt!==E||Xt!==b)&&(s.blendFuncSeparate(rt[q],rt[et],rt[Mt],rt[Xt]),M=q,_=et,E=Mt,b=Xt),(Me.equals(T)===!1||Ie!==C)&&(s.blendColor(Me.r,Me.g,Me.b,Ie),T.copy(Me),C=Ie),g=U,S=!1}function Rt(U,xt){U.side===Gt?Z(s.CULL_FACE):D(s.CULL_FACE);let q=U.side===Ge;xt&&(q=!q),st(q),U.blending===qi&&U.transparent===!1?L(Ln):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const et=U.stencilWrite;a.setTest(et),et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?D(s.SAMPLE_ALPHA_TO_COVERAGE):Z(s.SAMPLE_ALPHA_TO_COVERAGE)}function st(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function Tt(U){U!==Mu?(D(s.CULL_FACE),U!==I&&(U===Sc?s.cullFace(s.BACK):U===yu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Z(s.CULL_FACE),I=U}function dt(U){U!==z&&(H&&s.lineWidth(U),z=U)}function Ot(U,xt,q){U?(D(s.POLYGON_OFFSET_FILL),(O!==xt||V!==q)&&(s.polygonOffset(xt,q),O=xt,V=q)):Z(s.POLYGON_OFFSET_FILL)}function wt(U){U?D(s.SCISSOR_TEST):Z(s.SCISSOR_TEST)}function P(U){U===void 0&&(U=s.TEXTURE0+G-1),at!==U&&(s.activeTexture(U),at=U)}function A(U,xt,q){q===void 0&&(at===null?q=s.TEXTURE0+G-1:q=at);let et=ft[q];et===void 0&&(et={type:void 0,texture:void 0},ft[q]=et),(et.type!==U||et.texture!==xt)&&(at!==q&&(s.activeTexture(q),at=q),s.bindTexture(U,xt||ut[U]),et.type=U,et.texture=xt)}function k(){const U=ft[at];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){jt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),jt.copy(U))}function Ct(U){$.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function ne(U,xt){let q=l.get(xt);q===void 0&&(q=new WeakMap,l.set(xt,q));let et=q.get(U);et===void 0&&(et=s.getUniformBlockIndex(xt,U.name),q.set(U,et))}function $t(U,xt){const et=l.get(xt).get(U);c.get(xt)!==et&&(s.uniformBlockBinding(xt,et,U.__bindingPointIndex),c.set(xt,et))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},at=null,ft={},d={},f=new WeakMap,u=[],p=null,v=!1,g=null,m=null,M=null,_=null,x=null,E=null,b=null,T=new vt(0,0,0),C=0,S=!1,y=null,I=null,z=null,O=null,V=null,jt.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:Z,bindFramebuffer:pt,drawBuffers:It,useProgram:Vt,setBlending:L,setMaterial:Rt,setFlipSided:st,setCullFace:Tt,setLineWidth:dt,setPolygonOffset:Ot,setScissorTest:wt,activeTexture:P,bindTexture:A,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:nt,texImage2D:At,texImage3D:Bt,updateUBOMapping:ne,uniformBlockBinding:$t,texStorage2D:Qt,texStorage3D:ot,texSubImage2D:J,texSubImage3D:Pt,compressedTexSubImage2D:gt,compressedTexSubImage3D:bt,scissor:Ht,viewport:Ct,reset:fe}}function vl(s,t,e,n){const i=mg(n);switch(e){case gh:return s*t;case xh:return s*t;case _h:return s*t*2;case Ga:return s*t/i.components*i.byteLength;case Wa:return s*t/i.components*i.byteLength;case Mh:return s*t*2/i.components*i.byteLength;case Xa:return s*t*2/i.components*i.byteLength;case vh:return s*t*3/i.components*i.byteLength;case rn:return s*t*4/i.components*i.byteLength;case Ya:return s*t*4/i.components*i.byteLength;case Lr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:case aa:return Math.max(s,16)*Math.max(t,8)/4;case sa:case oa:return Math.max(s,8)*Math.max(t,8)/2;case ca:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ya:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fr:case Ta:case Ea:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yh:case Aa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ca:case Ra:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mg(s){switch(s){case yn:case fh:return{byteLength:1,components:1};case Os:case ph:case pn:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case pi:case ka:case vn:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function gg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return u?new OffscreenCanvas(P,A):Vr("canvas")}function v(P,A,k){let K=1;const nt=wt(P);if((nt.width>k||nt.height>k)&&(K=k/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(K*nt.width),Pt=Math.floor(K*nt.height);d===void 0&&(d=p(J,Pt));const gt=A?p(J,Pt):d;return gt.width=J,gt.height=Pt,gt.getContext("2d").drawImage(P,0,0,J,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Pt+")."),gt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,A,k,K,nt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=A;if(A===s.RED&&(k===s.FLOAT&&(J=s.R32F),k===s.HALF_FLOAT&&(J=s.R16F),k===s.UNSIGNED_BYTE&&(J=s.R8)),A===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.R8UI),k===s.UNSIGNED_SHORT&&(J=s.R16UI),k===s.UNSIGNED_INT&&(J=s.R32UI),k===s.BYTE&&(J=s.R8I),k===s.SHORT&&(J=s.R16I),k===s.INT&&(J=s.R32I)),A===s.RG&&(k===s.FLOAT&&(J=s.RG32F),k===s.HALF_FLOAT&&(J=s.RG16F),k===s.UNSIGNED_BYTE&&(J=s.RG8)),A===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RG8UI),k===s.UNSIGNED_SHORT&&(J=s.RG16UI),k===s.UNSIGNED_INT&&(J=s.RG32UI),k===s.BYTE&&(J=s.RG8I),k===s.SHORT&&(J=s.RG16I),k===s.INT&&(J=s.RG32I)),A===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGB8UI),k===s.UNSIGNED_SHORT&&(J=s.RGB16UI),k===s.UNSIGNED_INT&&(J=s.RGB32UI),k===s.BYTE&&(J=s.RGB8I),k===s.SHORT&&(J=s.RGB16I),k===s.INT&&(J=s.RGB32I)),A===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),k===s.UNSIGNED_INT&&(J=s.RGBA32UI),k===s.BYTE&&(J=s.RGBA8I),k===s.SHORT&&(J=s.RGBA16I),k===s.INT&&(J=s.RGBA32I)),A===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),A===s.RGBA){const Pt=nt?$r:ie.getTransfer(K);k===s.FLOAT&&(J=s.RGBA32F),k===s.HALF_FLOAT&&(J=s.RGBA16F),k===s.UNSIGNED_BYTE&&(J=Pt===le?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(P,A){let k;return P?A===null||A===pi||A===ts?k=s.DEPTH24_STENCIL8:A===vn?k=s.DEPTH32F_STENCIL8:A===Os&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===pi||A===ts?k=s.DEPTH_COMPONENT24:A===vn?k=s.DEPTH_COMPONENT32F:A===Os&&(k=s.DEPTH_COMPONENT16),k}function E(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==je&&P.minFilter!==Je?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function b(P){const A=P.target;A.removeEventListener("dispose",b),C(A),A.isVideoTexture&&h.delete(A)}function T(P){const A=P.target;A.removeEventListener("dispose",T),y(A)}function C(P){const A=n.get(P);if(A.__webglInit===void 0)return;const k=P.source,K=f.get(k);if(K){const nt=K[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(P),Object.keys(K).length===0&&f.delete(k)}n.remove(P)}function S(P){const A=n.get(P);s.deleteTexture(A.__webglTexture);const k=P.source,K=f.get(k);delete K[A.__cacheKey],o.memory.textures--}function y(P){const A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let nt=0;nt<A.__webglFramebuffer[K].length;nt++)s.deleteFramebuffer(A.__webglFramebuffer[K][nt]);else s.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)s.deleteFramebuffer(A.__webglFramebuffer[K]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const k=P.textures;for(let K=0,nt=k.length;K<nt;K++){const J=n.get(k[K]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(k[K])}n.remove(P)}let I=0;function z(){I=0}function O(){const P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function V(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function G(P,A){const k=n.get(P);if(P.isVideoTexture&&dt(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,P,A);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+A)}function H(P,A){const k=n.get(P);if(P.version>0&&k.__version!==P.version){$(k,P,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+A)}function j(P,A){const k=n.get(P);if(P.version>0&&k.__version!==P.version){$(k,P,A);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+A)}function Y(P,A){const k=n.get(P);if(P.version>0&&k.__version!==P.version){it(k,P,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+A)}const at={[xe]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[ia]:s.MIRRORED_REPEAT},ft={[je]:s.NEAREST,[Gu]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[io]:s.LINEAR_MIPMAP_NEAREST,[fi]:s.LINEAR_MIPMAP_LINEAR},_t={[qu]:s.NEVER,[Qu]:s.ALWAYS,[$u]:s.LESS,[Sh]:s.LEQUAL,[Zu]:s.EQUAL,[ju]:s.GEQUAL,[Ku]:s.GREATER,[Ju]:s.NOTEQUAL};function Ft(P,A){if(A.type===vn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Je||A.magFilter===io||A.magFilter===$s||A.magFilter===fi||A.minFilter===Je||A.minFilter===io||A.minFilter===$s||A.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,at[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,at[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,at[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ft[A.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ft[A.minFilter]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,_t[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===je||A.minFilter!==$s&&A.minFilter!==fi||A.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function jt(P,A){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",b));const K=A.source;let nt=f.get(K);nt===void 0&&(nt={},f.set(K,nt));const J=V(A);if(J!==P.__cacheKey){nt[J]===void 0&&(nt[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),nt[J].usedTimes++;const Pt=nt[P.__cacheKey];Pt!==void 0&&(nt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(A)),P.__cacheKey=J,P.__webglTexture=nt[J].texture}return k}function $(P,A,k){let K=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=s.TEXTURE_3D);const nt=jt(P,A),J=A.source;e.bindTexture(K,P.__webglTexture,s.TEXTURE0+k);const Pt=n.get(J);if(J.version!==Pt.__version||nt===!0){e.activeTexture(s.TEXTURE0+k);const gt=ie.getPrimaries(ie.workingColorSpace),bt=A.colorSpace===Xn?null:ie.getPrimaries(A.colorSpace),Qt=A.colorSpace===Xn||gt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ot=v(A.image,!1,i.maxTextureSize);ot=Ot(A,ot);const At=r.convert(A.format,A.colorSpace),Bt=r.convert(A.type);let Ht=_(A.internalFormat,At,Bt,A.colorSpace,A.isVideoTexture);Ft(K,A);let Ct;const ne=A.mipmaps,$t=A.isVideoTexture!==!0,fe=Pt.__version===void 0||nt===!0,U=J.dataReady,xt=E(A,ot);if(A.isDepthTexture)Ht=x(A.format===es,A.type),fe&&($t?e.texStorage2D(s.TEXTURE_2D,1,Ht,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Ht,ot.width,ot.height,0,At,Bt,null));else if(A.isDataTexture)if(ne.length>0){$t&&fe&&e.texStorage2D(s.TEXTURE_2D,xt,Ht,ne[0].width,ne[0].height);for(let q=0,et=ne.length;q<et;q++)Ct=ne[q],$t?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Bt,Ct.data):e.texImage2D(s.TEXTURE_2D,q,Ht,Ct.width,Ct.height,0,At,Bt,Ct.data);A.generateMipmaps=!1}else $t?(fe&&e.texStorage2D(s.TEXTURE_2D,xt,Ht,ot.width,ot.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,At,Bt,ot.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,ot.width,ot.height,0,At,Bt,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$t&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Ht,ne[0].width,ne[0].height,ot.depth);for(let q=0,et=ne.length;q<et;q++)if(Ct=ne[q],A.format!==rn)if(At!==null)if($t){if(U)if(A.layerUpdates.size>0){const St=vl(Ct.width,Ct.height,A.format,A.type);for(const Mt of A.layerUpdates){const Xt=Ct.data.subarray(Mt*St/Ct.data.BYTES_PER_ELEMENT,(Mt+1)*St/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,Mt,Ct.width,Ct.height,1,At,Xt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Ct.width,Ct.height,ot.depth,At,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Ht,Ct.width,Ct.height,ot.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Ct.width,Ct.height,ot.depth,At,Bt,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Ht,Ct.width,Ct.height,ot.depth,0,At,Bt,Ct.data)}else{$t&&fe&&e.texStorage2D(s.TEXTURE_2D,xt,Ht,ne[0].width,ne[0].height);for(let q=0,et=ne.length;q<et;q++)Ct=ne[q],A.format!==rn?At!==null?$t?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Ht,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Bt,Ct.data):e.texImage2D(s.TEXTURE_2D,q,Ht,Ct.width,Ct.height,0,At,Bt,Ct.data)}else if(A.isDataArrayTexture)if($t){if(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Ht,ot.width,ot.height,ot.depth),U)if(A.layerUpdates.size>0){const q=vl(ot.width,ot.height,A.format,A.type);for(const et of A.layerUpdates){const St=ot.data.subarray(et*q/ot.data.BYTES_PER_ELEMENT,(et+1)*q/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,At,Bt,St)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,Bt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,ot.width,ot.height,ot.depth,0,At,Bt,ot.data);else if(A.isData3DTexture)$t?(fe&&e.texStorage3D(s.TEXTURE_3D,xt,Ht,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,Bt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,ot.width,ot.height,ot.depth,0,At,Bt,ot.data);else if(A.isFramebufferTexture){if(fe)if($t)e.texStorage2D(s.TEXTURE_2D,xt,Ht,ot.width,ot.height);else{let q=ot.width,et=ot.height;for(let St=0;St<xt;St++)e.texImage2D(s.TEXTURE_2D,St,Ht,q,et,0,At,Bt,null),q>>=1,et>>=1}}else if(ne.length>0){if($t&&fe){const q=wt(ne[0]);e.texStorage2D(s.TEXTURE_2D,xt,Ht,q.width,q.height)}for(let q=0,et=ne.length;q<et;q++)Ct=ne[q],$t?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,At,Bt,Ct):e.texImage2D(s.TEXTURE_2D,q,Ht,At,Bt,Ct);A.generateMipmaps=!1}else if($t){if(fe){const q=wt(ot);e.texStorage2D(s.TEXTURE_2D,xt,Ht,q.width,q.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Bt,ot)}else e.texImage2D(s.TEXTURE_2D,0,Ht,At,Bt,ot);g(A)&&m(K),Pt.__version=J.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function it(P,A,k){if(A.image.length!==6)return;const K=jt(P,A),nt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);const J=n.get(nt);if(nt.version!==J.__version||K===!0){e.activeTexture(s.TEXTURE0+k);const Pt=ie.getPrimaries(ie.workingColorSpace),gt=A.colorSpace===Xn?null:ie.getPrimaries(A.colorSpace),bt=A.colorSpace===Xn||Pt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Qt=A.isCompressedTexture||A.image[0].isCompressedTexture,ot=A.image[0]&&A.image[0].isDataTexture,At=[];for(let et=0;et<6;et++)!Qt&&!ot?At[et]=v(A.image[et],!0,i.maxCubemapSize):At[et]=ot?A.image[et].image:A.image[et],At[et]=Ot(A,At[et]);const Bt=At[0],Ht=r.convert(A.format,A.colorSpace),Ct=r.convert(A.type),ne=_(A.internalFormat,Ht,Ct,A.colorSpace),$t=A.isVideoTexture!==!0,fe=J.__version===void 0||K===!0,U=nt.dataReady;let xt=E(A,Bt);Ft(s.TEXTURE_CUBE_MAP,A);let q;if(Qt){$t&&fe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,ne,Bt.width,Bt.height);for(let et=0;et<6;et++){q=At[et].mipmaps;for(let St=0;St<q.length;St++){const Mt=q[St];A.format!==rn?Ht!==null?$t?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,Mt.width,Mt.height,Ht,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,ne,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,Mt.width,Mt.height,Ht,Ct,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,ne,Mt.width,Mt.height,0,Ht,Ct,Mt.data)}}}else{if(q=A.mipmaps,$t&&fe){q.length>0&&xt++;const et=wt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,ne,et.width,et.height)}for(let et=0;et<6;et++)if(ot){$t?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,At[et].width,At[et].height,Ht,Ct,At[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,At[et].width,At[et].height,0,Ht,Ct,At[et].data);for(let St=0;St<q.length;St++){const Xt=q[St].image[et].image;$t?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Xt.width,Xt.height,Ht,Ct,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,ne,Xt.width,Xt.height,0,Ht,Ct,Xt.data)}}else{$t?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ht,Ct,At[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,Ht,Ct,At[et]);for(let St=0;St<q.length;St++){const Mt=q[St];$t?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Ht,Ct,Mt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,ne,Ht,Ct,Mt.image[et])}}}g(A)&&m(s.TEXTURE_CUBE_MAP),J.__version=nt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ut(P,A,k,K,nt,J){const Pt=r.convert(k.format,k.colorSpace),gt=r.convert(k.type),bt=_(k.internalFormat,Pt,gt,k.colorSpace),Qt=n.get(A),ot=n.get(k);if(ot.__renderTarget=A,!Qt.__hasExternalTextures){const At=Math.max(1,A.width>>J),Bt=Math.max(1,A.height>>J);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,bt,At,Bt,A.depth,0,Pt,gt,null):e.texImage2D(nt,J,bt,At,Bt,0,Pt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Tt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,nt,ot.__webglTexture,0,st(A)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,nt,ot.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function D(P,A,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){const K=A.depthTexture,nt=K&&K.isDepthTexture?K.type:null,J=x(A.stencilBuffer,nt),Pt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=st(A);Tt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,J,A.width,A.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,J,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,J,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,P)}else{const K=A.textures;for(let nt=0;nt<K.length;nt++){const J=K[nt],Pt=r.convert(J.format,J.colorSpace),gt=r.convert(J.type),bt=_(J.internalFormat,Pt,gt,J.colorSpace),Qt=st(A);k&&Tt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,bt,A.width,A.height):Tt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,bt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,bt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Z(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);const nt=K.__webglTexture,J=st(A);if(A.depthTexture.format===$i)Tt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(A.depthTexture.format===es)Tt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function pt(P){const A=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){const nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=K}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Z(A.__webglFramebuffer,P)}else if(k){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=s.createRenderbuffer(),D(A.__webglDepthbuffer[K],P,!1);else{const nt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),D(A.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(P,A,k){const K=n.get(P);A!==void 0&&ut(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&pt(P)}function Vt(P){const A=P.texture,k=n.get(P),K=n.get(A);P.addEventListener("dispose",T);const nt=P.textures,J=P.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=A.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[gt]=[];for(let bt=0;bt<A.mipmaps.length;bt++)k.__webglFramebuffer[gt][bt]=s.createFramebuffer()}else k.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)k.__webglFramebuffer[gt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let gt=0,bt=nt.length;gt<bt;gt++){const Qt=n.get(nt[gt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Tt(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let gt=0;gt<nt.length;gt++){const bt=nt[gt];k.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[gt]);const Qt=r.convert(bt.format,bt.colorSpace),ot=r.convert(bt.type),At=_(bt.internalFormat,Qt,ot,bt.colorSpace,P.isXRRenderTarget===!0),Bt=st(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,At,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,k.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),D(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)ut(k.__webglFramebuffer[gt][bt],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,bt);else ut(k.__webglFramebuffer[gt],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(A)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let gt=0,bt=nt.length;gt<bt;gt++){const Qt=nt[gt],ot=n.get(Qt);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),Ft(s.TEXTURE_2D,Qt),ut(k.__webglFramebuffer,P,Qt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),g(Qt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,K.__webglTexture),Ft(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)ut(k.__webglFramebuffer[bt],P,A,s.COLOR_ATTACHMENT0,gt,bt);else ut(k.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,gt,0);g(A)&&m(gt),e.unbindTexture()}P.depthBuffer&&pt(P)}function Q(P){const A=P.textures;for(let k=0,K=A.length;k<K;k++){const nt=A[k];if(g(nt)){const J=M(P),Pt=n.get(nt).__webglTexture;e.bindTexture(J,Pt),m(J),e.unbindTexture()}}}const rt=[],L=[];function Rt(P){if(P.samples>0){if(Tt(P)===!1){const A=P.textures,k=P.width,K=P.height;let nt=s.COLOR_BUFFER_BIT;const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(P),gt=A.length>1;if(gt)for(let bt=0;bt<A.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let bt=0;bt<A.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Qt=n.get(A[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,k,K,0,0,k,K,nt,s.NEAREST),c===!0&&(rt.length=0,L.length=0,rt.push(s.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(rt.push(J),L.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let bt=0;bt<A.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Qt=n.get(A[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function st(P){return Math.min(i.maxSamples,P.samples)}function Tt(P){const A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function dt(P){const A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Ot(P,A){const k=P.colorSpace,K=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==rs&&k!==Xn&&(ie.getTransfer(k)===le?(K!==rn||nt!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=It,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Tt}function vg(s,t){function e(n,i=Xn){let r;const o=ie.getTransfer(i);if(n===yn)return s.UNSIGNED_BYTE;if(n===Va)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return s.BYTE;if(n===ph)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===ka)return s.INT;if(n===pi)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===pn)return s.HALF_FLOAT;if(n===gh)return s.ALPHA;if(n===vh)return s.RGB;if(n===rn)return s.RGBA;if(n===xh)return s.LUMINANCE;if(n===_h)return s.LUMINANCE_ALPHA;if(n===$i)return s.DEPTH_COMPONENT;if(n===es)return s.DEPTH_STENCIL;if(n===Ga)return s.RED;if(n===Wa)return s.RED_INTEGER;if(n===Mh)return s.RG;if(n===Xa)return s.RG_INTEGER;if(n===Ya)return s.RGBA_INTEGER;if(n===Lr||n===Dr||n===Ur||n===Nr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===la||n===ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===la)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===xa||n===_a||n===Ma||n===ya||n===Sa||n===wa||n===ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===Ta||n===Ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yh||n===Aa||n===Ca||n===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class xg extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class He extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _g={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;l.inputState.pinching&&f>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`;class Sg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ze,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:Mg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wg extends os{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,p=null;const v=new Sg,g=e.getContextAttributes();let m=null,M=null;const _=[],x=[],E=new tt;let b=null;const T=new Ze;T.viewport=new ue;const C=new Ze;C.viewport=new ue;const S=[T,C],y=new xg;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=_[$];return it===void 0&&(it=new Io,_[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=_[$];return it===void 0&&(it=new Io,_[$]=it),it.getGripSpace()},this.getHand=function($){let it=_[$];return it===void 0&&(it=new Io,_[$]=it),it.getHandSpace()};function O($){const it=x.indexOf($.inputSource);if(it===-1)return;const ut=_[it];ut!==void 0&&(ut.update($.inputSource,$.frame,l||o),ut.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",G);for(let $=0;$<_.length;$++){const it=x[$];it!==null&&(x[$]=null,_[$].disconnect(it))}I=null,z=null,v.reset(),t.setRenderTarget(m),u=null,f=null,d=null,i=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",V),i.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){const it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Qe(u.framebufferWidth,u.framebufferHeight,{format:rn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,ut=null,D=null;g.depth&&(D=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?es:$i,ut=g.stencil?ts:pi);const Z={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:r};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(Z),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Qe(f.textureWidth,f.textureHeight,{format:rn,type:yn,depthTexture:new zh(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G($){for(let it=0;it<$.removed.length;it++){const ut=$.removed[it],D=x.indexOf(ut);D>=0&&(x[D]=null,_[D].disconnect(ut))}for(let it=0;it<$.added.length;it++){const ut=$.added[it];let D=x.indexOf(ut);if(D===-1){for(let pt=0;pt<_.length;pt++)if(pt>=x.length){x.push(ut),D=pt;break}else if(x[pt]===null){x[pt]=ut,D=pt;break}if(D===-1)break}const Z=_[D];Z&&Z.connect(ut)}}const H=new w,j=new w;function Y($,it,ut){H.setFromMatrixPosition(it.matrixWorld),j.setFromMatrixPosition(ut.matrixWorld);const D=H.distanceTo(j),Z=it.projectionMatrix.elements,pt=ut.projectionMatrix.elements,It=Z[14]/(Z[10]-1),Vt=Z[14]/(Z[10]+1),Q=(Z[9]+1)/Z[5],rt=(Z[9]-1)/Z[5],L=(Z[8]-1)/Z[0],Rt=(pt[8]+1)/pt[0],st=It*L,Tt=It*Rt,dt=D/(-L+Rt),Ot=dt*-L;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ot),$.translateZ(dt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Z[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const wt=It+dt,P=Vt+dt,A=st-Ot,k=Tt+(D-Ot),K=Q*Vt/P*wt,nt=rt*Vt/P*wt;$.projectionMatrix.makePerspective(A,k,K,nt,wt,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function at($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let it=$.near,ut=$.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(ut=v.depthFar)),y.near=C.near=T.near=it,y.far=C.far=T.far=ut,(I!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,z=y.far),T.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,y.layers.mask=T.layers.mask|C.layers.mask;const D=$.parent,Z=y.cameras;at(y,D);for(let pt=0;pt<Z.length;pt++)at(Z[pt],D);Z.length===2?Y(y,T,C):y.projectionMatrix.copy(T.projectionMatrix),ft($,y,D)};function ft($,it,ut){ut===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(ut.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let _t=null;function Ft($,it){if(h=it.getViewerPose(l||o),p=it,h!==null){const ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let D=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,D=!0);for(let pt=0;pt<ut.length;pt++){const It=ut[pt];let Vt=null;if(u!==null)Vt=u.getViewport(It);else{const rt=d.getViewSubImage(f,It);Vt=rt.viewport,pt===0&&(t.setRenderTargetTextures(M,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(M))}let Q=S[pt];Q===void 0&&(Q=new Ze,Q.layers.enable(pt),Q.viewport=new ue,S[pt]=Q),Q.matrix.fromArray(It.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(It.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),pt===0&&(y.matrix.copy(Q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),D===!0&&y.cameras.push(Q)}const Z=i.enabledFeatures;if(Z&&Z.includes("depth-sensing")){const pt=d.getDepthInformation(ut[0]);pt&&pt.isValid&&pt.texture&&v.init(t,pt,i.renderState)}}for(let ut=0;ut<_.length;ut++){const D=x[ut],Z=_[ut];D!==null&&Z!==void 0&&Z.update(D,it,l||o)}_t&&_t($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}const jt=new Fh;jt.setAnimationLoop(Ft),this.setAnimationLoop=function($){_t=$},this.dispose=function(){}}}const ri=new on,bg=new re;function Tg(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ih(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ge&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ge&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),_=M.envMap,x=M.envMapRotation;_&&(g.envMap.value=_,ri.copy(x),ri.x*=-1,ri.y*=-1,ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),g.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(ri)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ge&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Eg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const x=_.program;n.uniformBlockBinding(M,x)}function l(M,_){let x=i[M.id];x===void 0&&(p(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",g));const E=_.program;n.updateUBOMapping(M,E);const b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function h(M){const _=d();M.__bindingPointIndex=_;const x=s.createBuffer(),E=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,E,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=i[M.id],x=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,T=x.length;b<T;b++){const C=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,y=C.length;S<y;S++){const I=C[S];if(u(I,b,S,E)===!0){const z=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let V=0;for(let G=0;G<O.length;G++){const H=O[G],j=v(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,z+V,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,_,x,E){const b=M.value,T=_+"_"+x;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{const C=E[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(M){const _=M.uniforms;let x=0;const E=16;for(let T=0,C=_.length;T<C;T++){const S=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,I=S.length;y<I;y++){const z=S[y],O=Array.isArray(z.value)?z.value:[z.value];for(let V=0,G=O.length;V<G;V++){const H=O[V],j=v(H),Y=x%E,at=Y%j.boundary,ft=Y+at;x+=at,ft!==0&&E-ft<j.storage&&(x+=E-ft),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=j.storage}}}const b=x%E;return b>0&&(x+=E-b),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class Ag{constructor(t={}){const{canvas:e=vd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=qn,this.toneMappingExposure=1;const x=this;let E=!1,b=0,T=0,C=null,S=-1,y=null;const I=new ue,z=new ue;let O=null;const V=new vt(0);let G=0,H=e.width,j=e.height,Y=1,at=null,ft=null;const _t=new ue(0,0,H,j),Ft=new ue(0,0,H,j);let jt=!1;const $=new Za;let it=!1,ut=!1;const D=new re,Z=new re,pt=new w,It=new ue,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function rt(){return C===null?Y:1}let L=n;function Rt(R,N){return e.getContext(R,N)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),L===null){const N="webgl2";if(L=Rt(N,R),L===null)throw Rt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let st,Tt,dt,Ot,wt,P,A,k,K,nt,J,Pt,gt,bt,Qt,ot,At,Bt,Ht,Ct,ne,$t,fe,U;function xt(){st=new Lm(L),st.init(),$t=new vg(L,st),Tt=new Em(L,st,t,$t),dt=new pg(L,st),Tt.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),Ot=new Nm(L),wt=new Q0,P=new gg(L,st,dt,wt,Tt,$t,Ot),A=new Cm(x),k=new Im(x),K=new Vd(L),fe=new bm(L,K),nt=new Dm(L,K,Ot,fe),J=new zm(L,nt,K,Ot),Ht=new Fm(L,Tt,P),ot=new Am(wt),Pt=new j0(x,A,k,st,Tt,fe,ot),gt=new Tg(x,wt),bt=new eg,Qt=new ag(st),Bt=new wm(x,A,k,dt,J,u,c),At=new dg(x,J,Tt),U=new Eg(L,Ot,Tt,dt),Ct=new Tm(L,st,Ot),ne=new Um(L,st,Ot),Ot.programs=Pt.programs,x.capabilities=Tt,x.extensions=st,x.properties=wt,x.renderLists=bt,x.shadowMap=At,x.state=dt,x.info=Ot}xt();const q=new wg(x,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(H,j,!1))},this.getSize=function(R){return R.set(H,j)},this.setSize=function(R,N,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,j=N,e.width=Math.floor(R*Y),e.height=Math.floor(N*Y),W===!0&&(e.style.width=R+"px",e.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(H*Y,j*Y).floor()},this.setDrawingBufferSize=function(R,N,W){H=R,j=N,Y=W,e.width=Math.floor(R*W),e.height=Math.floor(N*W),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(_t)},this.setViewport=function(R,N,W,X){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,N,W,X),dt.viewport(I.copy(_t).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(Ft)},this.setScissor=function(R,N,W,X){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,N,W,X),dt.scissor(z.copy(Ft).multiplyScalar(Y).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){dt.setScissorTest(jt=R)},this.setOpaqueSort=function(R){at=R},this.setTransparentSort=function(R){ft=R},this.getClearColor=function(R){return R.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(R=!0,N=!0,W=!0){let X=0;if(R){let F=!1;if(C!==null){const ct=C.texture.format;F=ct===Ya||ct===Xa||ct===Wa}if(F){const ct=C.texture.type,yt=ct===yn||ct===pi||ct===Os||ct===ts||ct===Va||ct===Ha,Lt=Bt.getClearColor(),Dt=Bt.getClearAlpha(),Wt=Lt.r,Yt=Lt.g,Ut=Lt.b;yt?(p[0]=Wt,p[1]=Yt,p[2]=Ut,p[3]=Dt,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=Wt,v[1]=Yt,v[2]=Ut,v[3]=Dt,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}N&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),bt.dispose(),Qt.dispose(),wt.dispose(),A.dispose(),k.dispose(),J.dispose(),fe.dispose(),U.dispose(),Pt.dispose(),q.dispose(),q.removeEventListener("sessionstart",pc),q.removeEventListener("sessionend",mc),Qn.stop()};function et(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=Ot.autoReset,N=At.enabled,W=At.autoUpdate,X=At.needsUpdate,F=At.type;xt(),Ot.autoReset=R,At.enabled=N,At.autoUpdate=W,At.needsUpdate=X,At.type=F}function Mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Xt(R){const N=R.target;N.removeEventListener("dispose",Xt),Me(N)}function Me(R){Ie(R),wt.remove(R)}function Ie(R){const N=wt.get(R).programs;N!==void 0&&(N.forEach(function(W){Pt.releaseProgram(W)}),R.isShaderMaterial&&Pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,W,X,F,ct){N===null&&(N=Vt);const yt=F.isMesh&&F.matrixWorld.determinant()<0,Lt=mu(R,N,W,X,F);dt.setMaterial(X,yt);let Dt=W.index,Wt=1;if(X.wireframe===!0){if(Dt=nt.getWireframeAttribute(W),Dt===void 0)return;Wt=2}const Yt=W.drawRange,Ut=W.attributes.position;let se=Yt.start*Wt,pe=(Yt.start+Yt.count)*Wt;ct!==null&&(se=Math.max(se,ct.start*Wt),pe=Math.min(pe,(ct.start+ct.count)*Wt)),Dt!==null?(se=Math.max(se,0),pe=Math.min(pe,Dt.count)):Ut!=null&&(se=Math.max(se,0),pe=Math.min(pe,Ut.count));const me=pe-se;if(me<0||me===1/0)return;fe.setup(F,X,Lt,W,Dt);let We,oe=Ct;if(Dt!==null&&(We=K.get(Dt),oe=ne,oe.setIndex(We)),F.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*rt()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(F.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),dt.setLineWidth(Nt*rt()),F.isLineSegments?oe.setMode(L.LINES):F.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else F.isPoints?oe.setMode(L.POINTS):F.isSprite&&oe.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)oe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))oe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Nt=F._multiDrawStarts,bn=F._multiDrawCounts,ae=F._multiDrawCount,cn=Dt?K.get(Dt).bytesPerElement:1,_i=wt.get(X).currentProgram.getUniforms();for(let Xe=0;Xe<ae;Xe++)_i.setValue(L,"_gl_DrawID",Xe),oe.render(Nt[Xe]/cn,bn[Xe])}else if(F.isInstancedMesh)oe.renderInstances(se,me,F.count);else if(W.isInstancedBufferGeometry){const Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,bn=Math.min(W.instanceCount,Nt);oe.renderInstances(se,me,bn)}else oe.render(se,me)};function ce(R,N,W){R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=Ge,R.needsUpdate=!0,qs(R,N,W),R.side=Kn,R.needsUpdate=!0,qs(R,N,W),R.side=Gt):qs(R,N,W)}this.compile=function(R,N,W=null){W===null&&(W=R),m=Qt.get(W),m.init(N),_.push(m),W.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),R!==W&&R.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const X=new Set;return R.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ct=F.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){const Lt=ct[yt];ce(Lt,W,F),X.add(Lt)}else ce(ct,W,F),X.add(ct)}),_.pop(),m=null,X},this.compileAsync=function(R,N,W=null){const X=this.compile(R,N,W);return new Promise(F=>{function ct(){if(X.forEach(function(yt){wt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){F(R);return}setTimeout(ct,10)}st.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let an=null;function wn(R){an&&an(R)}function pc(){Qn.stop()}function mc(){Qn.start()}const Qn=new Fh;Qn.setAnimationLoop(wn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(R){an=R,q.setAnimationLoop(R),R===null?Qn.stop():Qn.start()},q.addEventListener("sessionstart",pc),q.addEventListener("sessionend",mc),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,N,C),m=Qt.get(R,_.length),m.init(N),_.push(m),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Z),ut=this.localClippingEnabled,it=ot.init(this.clippingPlanes,ut),g=bt.get(R,M.length),g.init(),M.push(g),q.enabled===!0&&q.isPresenting===!0){const ct=x.xr.getDepthSensingMesh();ct!==null&&no(ct,N,-1/0,x.sortObjects)}no(R,N,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(at,ft),Q=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Q&&Bt.addToRenderList(g,R),this.info.render.frame++,it===!0&&ot.beginShadows();const W=m.state.shadowsArray;At.render(W,R,N),it===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,F=g.transmissive;if(m.setupLights(),N.isArrayCamera){const ct=N.cameras;if(F.length>0)for(let yt=0,Lt=ct.length;yt<Lt;yt++){const Dt=ct[yt];vc(X,F,R,Dt)}Q&&Bt.render(R);for(let yt=0,Lt=ct.length;yt<Lt;yt++){const Dt=ct[yt];gc(g,R,Dt,Dt.viewport)}}else F.length>0&&vc(X,F,R,N),Q&&Bt.render(R),gc(g,R,N);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,N),fe.resetDefaultState(),S=-1,y=null,_.pop(),_.length>0?(m=_[_.length-1],it===!0&&ot.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function no(R,N,W,X){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){X&&It.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);const yt=J.update(R),Lt=R.material;Lt.visible&&g.push(R,yt,Lt,W,It.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){const yt=J.update(R),Lt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),It.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),It.copy(yt.boundingSphere.center)),It.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(Lt)){const Dt=yt.groups;for(let Wt=0,Yt=Dt.length;Wt<Yt;Wt++){const Ut=Dt[Wt],se=Lt[Ut.materialIndex];se&&se.visible&&g.push(R,yt,se,W,It.z,Ut)}}else Lt.visible&&g.push(R,yt,Lt,W,It.z,null)}}const ct=R.children;for(let yt=0,Lt=ct.length;yt<Lt;yt++)no(ct[yt],N,W,X)}function gc(R,N,W,X){const F=R.opaque,ct=R.transmissive,yt=R.transparent;m.setupLightsView(W),it===!0&&ot.setGlobalState(x.clippingPlanes,W),X&&dt.viewport(I.copy(X)),F.length>0&&Ys(F,N,W),ct.length>0&&Ys(ct,N,W),yt.length>0&&Ys(yt,N,W),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function vc(R,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Qe(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?pn:yn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ct=m.state.transmissionRenderTarget[X.id],yt=X.viewport||I;ct.setSize(yt.z,yt.w);const Lt=x.getRenderTarget();x.setRenderTarget(ct),x.getClearColor(V),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),Q&&Bt.render(W);const Dt=x.toneMapping;x.toneMapping=qn;const Wt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),it===!0&&ot.setGlobalState(x.clippingPlanes,X),Ys(R,W,X),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),st.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ut=0,se=N.length;Ut<se;Ut++){const pe=N[Ut],me=pe.object,We=pe.geometry,oe=pe.material,Nt=pe.group;if(oe.side===Gt&&me.layers.test(X.layers)){const bn=oe.side;oe.side=Ge,oe.needsUpdate=!0,xc(me,W,X,We,oe,Nt),oe.side=bn,oe.needsUpdate=!0,Yt=!0}}Yt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}x.setRenderTarget(Lt),x.setClearColor(V,G),Wt!==void 0&&(X.viewport=Wt),x.toneMapping=Dt}function Ys(R,N,W){const X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ct=R.length;F<ct;F++){const yt=R[F],Lt=yt.object,Dt=yt.geometry,Wt=X===null?yt.material:X,Yt=yt.group;Lt.layers.test(W.layers)&&xc(Lt,N,W,Dt,Wt,Yt)}}function xc(R,N,W,X,F,ct){R.onBeforeRender(x,N,W,X,F,ct),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),F.onBeforeRender(x,N,W,X,R,ct),F.transparent===!0&&F.side===Gt&&F.forceSinglePass===!1?(F.side=Ge,F.needsUpdate=!0,x.renderBufferDirect(W,N,X,F,R,ct),F.side=Kn,F.needsUpdate=!0,x.renderBufferDirect(W,N,X,F,R,ct),F.side=Gt):x.renderBufferDirect(W,N,X,F,R,ct),R.onAfterRender(x,N,W,X,F,ct)}function qs(R,N,W){N.isScene!==!0&&(N=Vt);const X=wt.get(R),F=m.state.lights,ct=m.state.shadowsArray,yt=F.state.version,Lt=Pt.getParameters(R,F.state,ct,N,W),Dt=Pt.getProgramCacheKey(Lt);let Wt=X.programs;X.environment=R.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(R.isMeshStandardMaterial?k:A).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",Xt),Wt=new Map,X.programs=Wt);let Yt=Wt.get(Dt);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===yt)return Mc(R,Lt),Yt}else Lt.uniforms=Pt.getUniforms(R),R.onBeforeCompile(Lt,x),Yt=Pt.acquireProgram(Lt,Dt),Wt.set(Dt,Yt),X.uniforms=Lt.uniforms;const Ut=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=ot.uniform),Mc(R,Lt),X.needsLights=vu(R),X.lightsStateVersion=yt,X.needsLights&&(Ut.ambientLightColor.value=F.state.ambient,Ut.lightProbe.value=F.state.probe,Ut.directionalLights.value=F.state.directional,Ut.directionalLightShadows.value=F.state.directionalShadow,Ut.spotLights.value=F.state.spot,Ut.spotLightShadows.value=F.state.spotShadow,Ut.rectAreaLights.value=F.state.rectArea,Ut.ltc_1.value=F.state.rectAreaLTC1,Ut.ltc_2.value=F.state.rectAreaLTC2,Ut.pointLights.value=F.state.point,Ut.pointLightShadows.value=F.state.pointShadow,Ut.hemisphereLights.value=F.state.hemi,Ut.directionalShadowMap.value=F.state.directionalShadowMap,Ut.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ut.spotShadowMap.value=F.state.spotShadowMap,Ut.spotLightMatrix.value=F.state.spotLightMatrix,Ut.spotLightMap.value=F.state.spotLightMap,Ut.pointShadowMap.value=F.state.pointShadowMap,Ut.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function _c(R){if(R.uniformsList===null){const N=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function Mc(R,N){const W=wt.get(R);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function mu(R,N,W,X,F){N.isScene!==!0&&(N=Vt),P.resetTextureUnits();const ct=N.fog,yt=X.isMeshStandardMaterial?N.environment:null,Lt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rs,Dt=(X.isMeshStandardMaterial?k:A).get(X.envMap||yt),Wt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,pe=!!W.morphAttributes.color;let me=qn;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=x.toneMapping);const We=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oe=We!==void 0?We.length:0,Nt=wt.get(X),bn=m.state.lights;if(it===!0&&(ut===!0||R!==y)){const en=R===y&&X.id===S;ot.setState(X,R,en)}let ae=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==bn.state.version||Nt.outputColorSpace!==Lt||F.isBatchedMesh&&Nt.batching===!1||!F.isBatchedMesh&&Nt.batching===!0||F.isBatchedMesh&&Nt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Nt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Nt.instancing===!1||!F.isInstancedMesh&&Nt.instancing===!0||F.isSkinnedMesh&&Nt.skinning===!1||!F.isSkinnedMesh&&Nt.skinning===!0||F.isInstancedMesh&&Nt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Nt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Nt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Nt.instancingMorph===!1&&F.morphTexture!==null||Nt.envMap!==Dt||X.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Wt||Nt.vertexTangents!==Yt||Nt.morphTargets!==Ut||Nt.morphNormals!==se||Nt.morphColors!==pe||Nt.toneMapping!==me||Nt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Nt.__version=X.version);let cn=Nt.currentProgram;ae===!0&&(cn=qs(X,N,F));let _i=!1,Xe=!1,ls=!1;const ge=cn.getUniforms(),mn=Nt.uniforms;if(dt.useProgram(cn.program)&&(_i=!0,Xe=!0,ls=!0),X.id!==S&&(S=X.id,Xe=!0),_i||y!==R){dt.buffers.depth.getReversed()?(D.copy(R.projectionMatrix),_d(D),Md(D),ge.setValue(L,"projectionMatrix",D)):ge.setValue(L,"projectionMatrix",R.projectionMatrix),ge.setValue(L,"viewMatrix",R.matrixWorldInverse);const Un=ge.map.cameraPosition;Un!==void 0&&Un.setValue(L,pt.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&ge.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ge.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Xe=!0,ls=!0)}if(F.isSkinnedMesh){ge.setOptional(L,F,"bindMatrix"),ge.setOptional(L,F,"bindMatrixInverse");const en=F.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ge.setValue(L,"boneTexture",en.boneTexture,P))}F.isBatchedMesh&&(ge.setOptional(L,F,"batchingTexture"),ge.setValue(L,"batchingTexture",F._matricesTexture,P),ge.setOptional(L,F,"batchingIdTexture"),ge.setValue(L,"batchingIdTexture",F._indirectTexture,P),ge.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&ge.setValue(L,"batchingColorTexture",F._colorsTexture,P));const hs=W.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&Ht.update(F,W,cn),(Xe||Nt.receiveShadow!==F.receiveShadow)&&(Nt.receiveShadow=F.receiveShadow,ge.setValue(L,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(mn.envMap.value=Dt,mn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),Xe&&(ge.setValue(L,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&gu(mn,ls),ct&&X.fog===!0&&gt.refreshFogUniforms(mn,ct),gt.refreshMaterialUniforms(mn,X,Y,j,m.state.transmissionRenderTarget[R.id]),zr.upload(L,_c(Nt),mn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(zr.upload(L,_c(Nt),mn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ge.setValue(L,"center",F.center),ge.setValue(L,"modelViewMatrix",F.modelViewMatrix),ge.setValue(L,"normalMatrix",F.normalMatrix),ge.setValue(L,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const en=X.uniformsGroups;for(let Un=0,Nn=en.length;Un<Nn;Un++){const yc=en[Un];U.update(yc,cn),U.bind(yc,cn)}}return cn}function gu(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function vu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,N,W){wt.get(R.texture).__webglTexture=N,wt.get(R.depthTexture).__webglTexture=W;const X=wt.get(R);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,N){const W=wt.get(R);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(R,N=0,W=0){C=R,b=N,T=W;let X=!0,F=null,ct=!1,yt=!1;if(R){const Dt=wt.get(R);if(Dt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Dt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Dt.__hasExternalTextures)P.rebindTextures(R,wt.get(R.texture).__webglTexture,wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ut=R.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&wt.has(Ut)&&(R.width!==Ut.image.width||R.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);const Yt=wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[N])?F=Yt[N][W]:F=Yt[N],ct=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?F=wt.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?F=Yt[W]:F=Yt,I.copy(R.viewport),z.copy(R.scissor),O=R.scissorTest}else I.copy(_t).multiplyScalar(Y).floor(),z.copy(Ft).multiplyScalar(Y).floor(),O=jt;if(dt.bindFramebuffer(L.FRAMEBUFFER,F)&&X&&dt.drawBuffers(R,F),dt.viewport(I),dt.scissor(z),dt.setScissorTest(O),ct){const Dt=wt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Dt.__webglTexture,W)}else if(yt){const Dt=wt.get(R.texture),Wt=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.__webglTexture,W||0,Wt)}S=-1},this.readRenderTargetPixels=function(R,N,W,X,F,ct,yt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Lt=Lt[yt]),Lt){dt.bindFramebuffer(L.FRAMEBUFFER,Lt);try{const Dt=R.texture,Wt=Dt.format,Yt=Dt.type;if(!Tt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-X&&W>=0&&W<=R.height-F&&L.readPixels(N,W,X,F,$t.convert(Wt),$t.convert(Yt),ct)}finally{const Dt=C!==null?wt.get(C).__webglFramebuffer:null;dt.bindFramebuffer(L.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(R,N,W,X,F,ct,yt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Lt=Lt[yt]),Lt){const Dt=R.texture,Wt=Dt.format,Yt=Dt.type;if(!Tt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=R.width-X&&W>=0&&W<=R.height-F){dt.bindFramebuffer(L.FRAMEBUFFER,Lt);const Ut=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(N,W,X,F,$t.convert(Wt),$t.convert(Yt),0);const se=C!==null?wt.get(C).__webglFramebuffer:null;dt.bindFramebuffer(L.FRAMEBUFFER,se);const pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xd(L,pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(Ut),L.deleteSync(pe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,N=null,W=0){R.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,R=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(R.image.width*X),ct=Math.floor(R.image.height*X),yt=N!==null?N.x:0,Lt=N!==null?N.y:0;P.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,yt,Lt,F,ct),dt.unbindTexture()},this.copyTextureToTexture=function(R,N,W=null,X=null,F=0){R.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1],N=arguments[2],F=arguments[3]||0,W=null);let ct,yt,Lt,Dt,Wt,Yt,Ut,se,pe;const me=R.isCompressedTexture?R.mipmaps[F]:R.image;W!==null?(ct=W.max.x-W.min.x,yt=W.max.y-W.min.y,Lt=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,Wt=W.min.y,Yt=W.isBox3?W.min.z:0):(ct=me.width,yt=me.height,Lt=me.depth||1,Dt=0,Wt=0,Yt=0),X!==null?(Ut=X.x,se=X.y,pe=X.z):(Ut=0,se=0,pe=0);const We=$t.convert(N.format),oe=$t.convert(N.type);let Nt;N.isData3DTexture?(P.setTexture3D(N,0),Nt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Nt=L.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Nt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const bn=L.getParameter(L.UNPACK_ROW_LENGTH),ae=L.getParameter(L.UNPACK_IMAGE_HEIGHT),cn=L.getParameter(L.UNPACK_SKIP_PIXELS),_i=L.getParameter(L.UNPACK_SKIP_ROWS),Xe=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Yt);const ls=R.isDataArrayTexture||R.isData3DTexture,ge=N.isDataArrayTexture||N.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const mn=wt.get(R),hs=wt.get(N),en=wt.get(mn.__renderTarget),Un=wt.get(hs.__renderTarget);dt.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),dt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Nn=0;Nn<Lt;Nn++)ls&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(R).__webglTexture,F,Yt+Nn),R.isDepthTexture?(ge&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(N).__webglTexture,F,pe+Nn),L.blitFramebuffer(Dt,Wt,ct,yt,Ut,se,ct,yt,L.DEPTH_BUFFER_BIT,L.NEAREST)):ge?L.copyTexSubImage3D(Nt,F,Ut,se,pe+Nn,Dt,Wt,ct,yt):L.copyTexSubImage2D(Nt,F,Ut,se,pe+Nn,Dt,Wt,ct,yt);dt.bindFramebuffer(L.READ_FRAMEBUFFER,null),dt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ge?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Nt,F,Ut,se,pe,ct,yt,Lt,We,oe,me.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Nt,F,Ut,se,pe,ct,yt,Lt,We,me.data):L.texSubImage3D(Nt,F,Ut,se,pe,ct,yt,Lt,We,oe,me):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,Ut,se,ct,yt,We,oe,me.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,Ut,se,me.width,me.height,We,me.data):L.texSubImage2D(L.TEXTURE_2D,F,Ut,se,ct,yt,We,oe,me);L.pixelStorei(L.UNPACK_ROW_LENGTH,bn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),L.pixelStorei(L.UNPACK_SKIP_PIXELS,cn),L.pixelStorei(L.UNPACK_SKIP_ROWS,_i),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe),F===0&&N.generateMipmaps&&L.generateMipmap(Nt),dt.unbindTexture()},this.copyTextureToTexture3D=function(R,N,W=null,X=null,F=0){return R.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,R=arguments[2],N=arguments[3],F=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,N,W,X,F)},this.initRenderTarget=function(R){wt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,dt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class Ja{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=n}clone(){return new Ja(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ja extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new w;class Gr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Gr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hh extends jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const ms=new w,Ni=new w,Fi=new w,zi=new tt,gs=new tt,Gh=new re,mr=new w,vs=new w,gr=new w,xl=new tt,Lo=new tt,_l=new tt;class Rg extends ve{constructor(t=new Hh){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cg(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Gr(n,3,0,!1)),Ui.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),Gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;vr(mr.set(-.5,-.5,0),Fi,o,Ni,i,r),vr(vs.set(.5,-.5,0),Fi,o,Ni,i,r),vr(gr.set(.5,.5,0),Fi,o,Ni,i,r),xl.set(0,0),Lo.set(1,0),_l.set(1,1);let a=t.ray.intersectTriangle(mr,vs,gr,!1,ms);if(a===null&&(vr(vs.set(-.5,.5,0),Fi,o,Ni,i,r),Lo.set(0,1),a=t.ray.intersectTriangle(mr,gr,vs,!1,ms),a===null))return;const c=t.ray.origin.distanceTo(ms);c<t.near||c>t.far||e.push({distance:c,point:ms.clone(),uv:Ke.getInterpolation(ms,mr,vs,gr,xl,Lo,_l,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function vr(s,t,e,n,i,r){zi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(gs.x=r*zi.x-i*zi.y,gs.y=i*zi.x+r*zi.y):gs.copy(zi),s.copy(t),s.x+=gs.x,s.y+=gs.y,s.applyMatrix4(Gh)}class Pg extends ze{constructor(t=null,e=1,n=1,i,r,o,a,c,l=je,h=je,d,f){super(null,o,a,c,l,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ml extends tn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Oi=new re,yl=new re,xr=[],Sl=new gi,Ig=new re,xs=new ht,_s=new vi;class $n extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ml(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ig)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),Sl.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(Sl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),_s.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Oi),yl.multiplyMatrices(n,Oi),xs.matrixWorld=yl,xs.raycast(t,xr);for(let o=0,a=xr.length;o<a;o++){const c=xr[o];c.instanceId=r,c.object=this,e.push(c)}xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pg(new Float32Array(i*this.count),i,this.count,Ga,vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Wh extends jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wr=new w,Xr=new w,wl=new re,Ms=new Eh,_r=new vi,Do=new w,bl=new w;class Lg extends ve{constructor(t=new ee,e=new Wh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Wr.fromBufferAttribute(e,i-1),Xr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Wr.distanceTo(Xr);t.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(i),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;wl.copy(i).invert(),Ms.copy(t.ray).applyMatrix4(wl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=u,g=p-1;v<g;v+=l){const m=h.getX(v),M=h.getX(v+1),_=Mr(this,t,Ms,c,m,M);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(u),m=Mr(this,t,Ms,c,v,g);m&&e.push(m)}}else{const u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=u,g=p-1;v<g;v+=l){const m=Mr(this,t,Ms,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=Mr(this,t,Ms,c,p-1,u);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Mr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(Wr.fromBufferAttribute(o,i),Xr.fromBufferAttribute(o,r),e.distanceSqToSegment(Wr,Xr,Do,bl)>n)return;Do.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Do);if(!(c<t.near||c>t.far))return{distance:c,point:bl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Tl=new w,El=new w;class Dg extends Lg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Tl.fromBufferAttribute(e,i),El.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Tl.distanceTo(El);t.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class de extends ze{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new tt:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new w,i=[],r=[],o=[],a=new w,c=new re;for(let u=0;u<=t;u++){const p=u/t;i[u]=this.getTangentAt(p,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(be(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(be(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qa extends Sn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new tt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ug extends Qa{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const yr=new w,Uo=new tc,No=new tc,Fo=new tc;class ec extends Sn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new w){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(yr.subVectors(i[0],i[1]).add(i[0]),l=yr);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(yr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Uo.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,p,v,g),No.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,p,v,g),Fo.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),No.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Fo.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(Uo.calc(c),No.calc(c),Fo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new w().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Al(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Ng(s,t){const e=1-s;return e*e*t}function Fg(s,t){return 2*(1-s)*s*t}function zg(s,t){return s*s*t}function Ds(s,t,e,n){return Ng(s,t)+Fg(s,e)+zg(s,n)}function Og(s,t){const e=1-s;return e*e*e*t}function Bg(s,t){const e=1-s;return 3*e*e*s*t}function kg(s,t){return 3*(1-s)*s*s*t}function Vg(s,t){return s*s*s*t}function Us(s,t,e,n,i){return Og(s,t)+Bg(s,e)+kg(s,n)+Vg(s,i)}class Xh extends Sn{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,i.x,r.x,o.x,a.x),Us(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hg extends Sn{constructor(t=new w,e=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new w){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,i.x,r.x,o.x,a.x),Us(t,i.y,r.y,o.y,a.y),Us(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yh extends Sn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gg extends Sn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends Sn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,i.x,r.x,o.x),Ds(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $h extends Sn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,i.x,r.x,o.x),Ds(t,i.y,r.y,o.y),Ds(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zh extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Al(a,c.x,l.x,h.x,d.x),Al(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new tt().fromArray(i))}return this}}var Yr=Object.freeze({__proto__:null,ArcCurve:Ug,CatmullRomCurve3:ec,CubicBezierCurve:Xh,CubicBezierCurve3:Hg,EllipseCurve:Qa,LineCurve:Yh,LineCurve3:Gg,QuadraticBezierCurve:qh,QuadraticBezierCurve3:$h,SplineCurve:Zh});class Wg extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Yr[i.type]().fromJSON(i))}return this}}class La extends Wg{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yh(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new qh(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Xh(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new Qa(t,e,n,i,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Jr extends ee{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=be(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new w,f=new tt,u=new w,p=new w,v=new w;let g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-g,u.z=m*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(p)}for(let M=0;M<=e;M++){const _=n+M*h*i,x=Math.sin(_),E=Math.cos(_);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*x,d.y=t[b].y,d.z=t[b].x*E,o.push(d.x,d.y,d.z),f.x=M/e,f.y=b/(t.length-1),a.push(f.x,f.y);const T=c[3*b+0]*x,C=c[3*b+1],S=c[3*b+0]*E;l.push(T,C,S)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const x=_+M*t.length,E=x,b=x+t.length,T=x+t.length+1,C=x+1;r.push(E,b,C),r.push(T,C,b)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.points,t.segments,t.phiStart,t.phiLength)}}class nc extends Jr{constructor(t=1,e=1,n=4,i=8){const r=new La;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new nc(t.radius,t.length,t.capSegments,t.radialSegments)}}class Vs extends ee{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new w,h=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ye extends ee{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],u=[];let p=0;const v=[],g=n/2;let m=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(u,2));function M(){const x=new w,E=new w;let b=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const S=[],y=C/r,I=y*(e-t)+t;for(let z=0;z<=i;z++){const O=z/i,V=O*c+a,G=Math.sin(V),H=Math.cos(V);E.x=I*G,E.y=-y*n+g,E.z=I*H,d.push(E.x,E.y,E.z),x.set(G,T,H).normalize(),f.push(x.x,x.y,x.z),u.push(O,1-y),S.push(p++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const y=v[S][C],I=v[S+1][C],z=v[S+1][C+1],O=v[S][C+1];(t>0||S!==0)&&(h.push(y,I,O),b+=3),(e>0||S!==r-1)&&(h.push(I,z,O),b+=3)}l.addGroup(m,b,0),m+=b}function _(x){const E=p,b=new tt,T=new w;let C=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,g*y,0),f.push(0,y,0),u.push(.5,.5),p++;const I=p;for(let z=0;z<=i;z++){const V=z/i*c+a,G=Math.cos(V),H=Math.sin(V);T.x=S*H,T.y=g*y,T.z=S*G,d.push(T.x,T.y,T.z),f.push(0,y,0),b.x=G*.5+.5,b.y=H*.5*y+.5,u.push(b.x,b.y),p++}for(let z=0;z<i;z++){const O=E+z,V=I+z;x===!0?h.push(V,V+1,O):h.push(V+1,V,O),C+=3}l.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ic extends ye{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ic(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sc extends ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new w,x=new w,E=new w;for(let b=0;b<e.length;b+=3)u(e[b+0],_),u(e[b+1],x),u(e[b+2],E),c(_,x,E,M)}function c(M,_,x,E){const b=E+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const S=M.clone().lerp(x,C/b),y=_.clone().lerp(x,C/b),I=b-C;for(let z=0;z<=I;z++)z===0&&C===b?T[C][z]=S:T[C][z]=S.clone().lerp(y,z/I)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const y=Math.floor(S/2);S%2===0?(f(T[C][y+1]),f(T[C+1][y]),f(T[C][y])):(f(T[C][y+1]),f(T[C+1][y+1]),f(T[C+1][y]))}}function l(M){const _=new w;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(M),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const M=new w;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const x=g(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;o.push(x,1-E)}p(),d()}function d(){for(let M=0;M<o.length;M+=6){const _=o[M+0],x=o[M+2],E=o[M+4],b=Math.max(_,x,E),T=Math.min(_,x,E);b>.9&&T<.1&&(_<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function u(M,_){const x=M*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function p(){const M=new w,_=new w,x=new w,E=new w,b=new tt,T=new tt,C=new tt;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),b.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),E.copy(M).add(_).add(x).divideScalar(3);const I=g(E);v(b,y+0,M,I),v(T,y+2,_,I),v(C,y+4,x,I)}}function v(M,_,x,E){E<0&&M.x===1&&(o[_]=M.x-1),x.x===0&&x.z===0&&(o[_]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.vertices,t.indices,t.radius,t.details)}}class rc extends sc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rc(t.radius,t.detail)}}const Sr=new w,wr=new w,zo=new w,br=new Ke;class Xg extends ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(Zi*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),f={},u=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:v,b:g,c:m}=br;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),br.getNormal(zo),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){const _=(M+1)%3,x=d[M],E=d[_],b=br[h[M]],T=br[h[_]],C=`${x}_${E}`,S=`${E}_${x}`;S in f&&f[S]?(zo.dot(f[S].normal)<=r&&(u.push(b.x,b.y,b.z),u.push(T.x,T.y,T.z)),f[S]=null):C in f||(f[C]={index0:l[M],index1:l[_],normal:zo.clone()})}}for(const p in f)if(f[p]){const{index0:v,index1:g}=f[p];Sr.fromBufferAttribute(a,v),wr.fromBufferAttribute(a,g),u.push(Sr.x,Sr.y,Sr.z),u.push(wr.x,wr.y,wr.z)}this.setAttribute("position",new lt(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class jr extends La{constructor(t){super(t),this.uuid=xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new La().fromJSON(i))}return this}}const Yg={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Kh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,f,u;if(n&&(r=Jg(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let p=e;p<i;p+=e)d=s[p],f=s[p+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Hs(r,o,e,a,c,u,0),o}};function Kh(s,t,e,n,i){let r,o;if(i===cv(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Cl(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Cl(r,s[r],s[r+1],o);return o&&Qr(o,o.next)&&(Ws(o),o=o.next),o}function mi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||_e(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hs(s,t,e,n,i,r,o){if(!s)return;!o&&r&&nv(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?$g(s,n,i,r):qg(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Ws(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Zg(mi(s),t,e),Hs(s,t,e,n,i,r,2)):o===2&&Kg(s,t,e,n,i,r):Hs(mi(s),t,e,n,i,r,1);break}}}function qg(s){const t=s.prev,e=s,n=s.next;if(_e(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Xi(i,a,r,c,o,l,p.x,p.y)&&_e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $g(s,t,e,n){const i=s.prev,r=s,o=s.next;if(_e(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,f=o.y,u=a<c?a<l?a:l:c<l?c:l,p=h<d?h<f?h:f:d<f?d:f,v=a>c?a>l?a:l:c>l?c:l,g=h>d?h>f?h:f:d>f?d:f,m=Da(u,p,t,e,n),M=Da(v,g,t,e,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=m&&x&&x.z<=M;){if(_.x>=u&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Xi(a,h,c,d,l,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=u&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Xi(a,h,c,d,l,f,x.x,x.y)&&_e(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Xi(a,h,c,d,l,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Xi(a,h,c,d,l,f,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Zg(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Qr(i,r)&&Jh(i,n,n.next,r)&&Gs(i,r)&&Gs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ws(n),Ws(n.next),n=s=r),n=n.next}while(n!==s);return mi(n)}function Kg(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rv(o,a)){let c=jh(o,a);o=mi(o,o.next),c=mi(c,c.next),Hs(o,t,e,n,i,r,0),Hs(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Jg(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Kh(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(sv(l));for(i.sort(jg),r=0;r<i.length;r++)e=Qg(i[r],e);return e}function jg(s,t){return s.x-t.x}function Qg(s,t){const e=tv(s,t);if(!e)return t;const n=jh(e,s);return mi(n,n.next),mi(e,e.next)}function tv(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,d;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Xi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Gs(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&ev(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function ev(s,t){return _e(s.prev,s,t.prev)<0&&_e(t.next,s,s.next)<0}function nv(s,t,e,n){let i=s;do i.z===0&&(i.z=Da(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,iv(i)}function iv(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Da(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function sv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Xi(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function rv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ov(s,t)&&(Gs(s,t)&&Gs(t,s)&&av(s,t)&&(_e(s.prev,s,t.prev)||_e(s,t.prev,t))||Qr(s,t)&&_e(s.prev,s,s.next)>0&&_e(t.prev,t,t.next)>0)}function _e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Qr(s,t){return s.x===t.x&&s.y===t.y}function Jh(s,t,e,n){const i=Er(_e(s,t,e)),r=Er(_e(s,t,n)),o=Er(_e(e,n,s)),a=Er(_e(e,n,t));return!!(i!==r&&o!==a||i===0&&Tr(s,e,t)||r===0&&Tr(s,n,t)||o===0&&Tr(e,s,n)||a===0&&Tr(e,t,n))}function Tr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Er(s){return s>0?1:s<0?-1:0}function ov(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Jh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Gs(s,t){return _e(s.prev,s,s.next)<0?_e(s,t,s.next)>=0&&_e(s,s.prev,t)>=0:_e(s,t,s.prev)<0||_e(s,s.next,t)<0}function av(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function jh(s,t){const e=new Ua(s.i,s.x,s.y),n=new Ua(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cl(s,t,e,n){const i=new Ua(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ws(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ua(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Ns{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ns.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Rl(t),Pl(n,t);let o=t.length;e.forEach(Rl);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Pl(n,e[c]);const a=Yg.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Rl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Pl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Xs extends ee{constructor(t=new jr([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:lv;let _,x=!1,E,b,T,C;m&&(_=m.getSpacedPoints(h),x=!0,f=!1,E=m.computeFrenetFrames(h,!1),b=new w,T=new w,C=new w),f||(g=0,u=0,p=0,v=0);const S=a.extractPoints(l);let y=S.shape;const I=S.holes;if(!Ns.isClockWise(y)){y=y.reverse();for(let Q=0,rt=I.length;Q<rt;Q++){const L=I[Q];Ns.isClockWise(L)&&(I[Q]=L.reverse())}}const O=Ns.triangulateShape(y,I),V=y;for(let Q=0,rt=I.length;Q<rt;Q++){const L=I[Q];y=y.concat(L)}function G(Q,rt,L){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(rt,L)}const H=y.length,j=O.length;function Y(Q,rt,L){let Rt,st,Tt;const dt=Q.x-rt.x,Ot=Q.y-rt.y,wt=L.x-Q.x,P=L.y-Q.y,A=dt*dt+Ot*Ot,k=dt*P-Ot*wt;if(Math.abs(k)>Number.EPSILON){const K=Math.sqrt(A),nt=Math.sqrt(wt*wt+P*P),J=rt.x-Ot/K,Pt=rt.y+dt/K,gt=L.x-P/nt,bt=L.y+wt/nt,Qt=((gt-J)*P-(bt-Pt)*wt)/(dt*P-Ot*wt);Rt=J+dt*Qt-Q.x,st=Pt+Ot*Qt-Q.y;const ot=Rt*Rt+st*st;if(ot<=2)return new tt(Rt,st);Tt=Math.sqrt(ot/2)}else{let K=!1;dt>Number.EPSILON?wt>Number.EPSILON&&(K=!0):dt<-Number.EPSILON?wt<-Number.EPSILON&&(K=!0):Math.sign(Ot)===Math.sign(P)&&(K=!0),K?(Rt=-Ot,st=dt,Tt=Math.sqrt(A)):(Rt=dt,st=Ot,Tt=Math.sqrt(A/2))}return new tt(Rt/Tt,st/Tt)}const at=[];for(let Q=0,rt=V.length,L=rt-1,Rt=Q+1;Q<rt;Q++,L++,Rt++)L===rt&&(L=0),Rt===rt&&(Rt=0),at[Q]=Y(V[Q],V[L],V[Rt]);const ft=[];let _t,Ft=at.concat();for(let Q=0,rt=I.length;Q<rt;Q++){const L=I[Q];_t=[];for(let Rt=0,st=L.length,Tt=st-1,dt=Rt+1;Rt<st;Rt++,Tt++,dt++)Tt===st&&(Tt=0),dt===st&&(dt=0),_t[Rt]=Y(L[Rt],L[Tt],L[dt]);ft.push(_t),Ft=Ft.concat(_t)}for(let Q=0;Q<g;Q++){const rt=Q/g,L=u*Math.cos(rt*Math.PI/2),Rt=p*Math.sin(rt*Math.PI/2)+v;for(let st=0,Tt=V.length;st<Tt;st++){const dt=G(V[st],at[st],Rt);D(dt.x,dt.y,-L)}for(let st=0,Tt=I.length;st<Tt;st++){const dt=I[st];_t=ft[st];for(let Ot=0,wt=dt.length;Ot<wt;Ot++){const P=G(dt[Ot],_t[Ot],Rt);D(P.x,P.y,-L)}}}const jt=p+v;for(let Q=0;Q<H;Q++){const rt=f?G(y[Q],Ft[Q],jt):y[Q];x?(T.copy(E.normals[0]).multiplyScalar(rt.x),b.copy(E.binormals[0]).multiplyScalar(rt.y),C.copy(_[0]).add(T).add(b),D(C.x,C.y,C.z)):D(rt.x,rt.y,0)}for(let Q=1;Q<=h;Q++)for(let rt=0;rt<H;rt++){const L=f?G(y[rt],Ft[rt],jt):y[rt];x?(T.copy(E.normals[Q]).multiplyScalar(L.x),b.copy(E.binormals[Q]).multiplyScalar(L.y),C.copy(_[Q]).add(T).add(b),D(C.x,C.y,C.z)):D(L.x,L.y,d/h*Q)}for(let Q=g-1;Q>=0;Q--){const rt=Q/g,L=u*Math.cos(rt*Math.PI/2),Rt=p*Math.sin(rt*Math.PI/2)+v;for(let st=0,Tt=V.length;st<Tt;st++){const dt=G(V[st],at[st],Rt);D(dt.x,dt.y,d+L)}for(let st=0,Tt=I.length;st<Tt;st++){const dt=I[st];_t=ft[st];for(let Ot=0,wt=dt.length;Ot<wt;Ot++){const P=G(dt[Ot],_t[Ot],Rt);x?D(P.x,P.y+_[h-1].y,_[h-1].x+L):D(P.x,P.y,d+L)}}}$(),it();function $(){const Q=i.length/3;if(f){let rt=0,L=H*rt;for(let Rt=0;Rt<j;Rt++){const st=O[Rt];Z(st[2]+L,st[1]+L,st[0]+L)}rt=h+g*2,L=H*rt;for(let Rt=0;Rt<j;Rt++){const st=O[Rt];Z(st[0]+L,st[1]+L,st[2]+L)}}else{for(let rt=0;rt<j;rt++){const L=O[rt];Z(L[2],L[1],L[0])}for(let rt=0;rt<j;rt++){const L=O[rt];Z(L[0]+H*h,L[1]+H*h,L[2]+H*h)}}n.addGroup(Q,i.length/3-Q,0)}function it(){const Q=i.length/3;let rt=0;ut(V,rt),rt+=V.length;for(let L=0,Rt=I.length;L<Rt;L++){const st=I[L];ut(st,rt),rt+=st.length}n.addGroup(Q,i.length/3-Q,1)}function ut(Q,rt){let L=Q.length;for(;--L>=0;){const Rt=L;let st=L-1;st<0&&(st=Q.length-1);for(let Tt=0,dt=h+g*2;Tt<dt;Tt++){const Ot=H*Tt,wt=H*(Tt+1),P=rt+Rt+Ot,A=rt+st+Ot,k=rt+st+wt,K=rt+Rt+wt;pt(P,A,k,K)}}}function D(Q,rt,L){c.push(Q),c.push(rt),c.push(L)}function Z(Q,rt,L){It(Q),It(rt),It(L);const Rt=i.length/3,st=M.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);Vt(st[0]),Vt(st[1]),Vt(st[2])}function pt(Q,rt,L,Rt){It(Q),It(rt),It(Rt),It(rt),It(L),It(Rt);const st=i.length/3,Tt=M.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);Vt(Tt[0]),Vt(Tt[1]),Vt(Tt[3]),Vt(Tt[1]),Vt(Tt[2]),Vt(Tt[3])}function It(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function Vt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Yr[i.type]().fromJSON(i)),new Xs(n,t.options)}}const lv={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new tt(r,o),new tt(a,c),new tt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new tt(o,1-c),new tt(l,1-d),new tt(f,1-p),new tt(v,1-m)]:[new tt(a,1-c),new tt(h,1-d),new tt(u,1-p),new tt(g,1-m)]}};function hv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ne extends ee{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new w,f=new w,u=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const M=[],_=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const b=E/e;d.x=-t*Math.cos(i+b*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(i+b*r)*Math.sin(o+_*a),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(b+x,1-_),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const _=h[m][M+1],x=h[m][M],E=h[m+1][M],b=h[m+1][M+1];(m!==0||o>0)&&u.push(_,x,b),(m!==n-1||c<Math.PI)&&u.push(x,E,b)}this.setIndex(u),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends ee{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new w,d=new w,f=new w;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){const v=p/i*r,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){const v=(i+1)*u+p-1,g=(i+1)*(u-1)+p-1,m=(i+1)*(u-1)+p,M=(i+1)*u+p;o.push(v,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class oc extends ee{constructor(t=new $h(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new w,c=new w,l=new tt;let h=new w;const d=[],f=[],u=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(u,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),m()}function g(_){h=t.getPointAt(_/e,h);const x=o.normals[_],E=o.binormals[_];for(let b=0;b<=i;b++){const T=b/i*Math.PI*2,C=Math.sin(T),S=-Math.cos(T);c.x=S*x.x+C*E.x,c.y=S*x.y+C*E.y,c.z=S*x.z+C*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let x=1;x<=i;x++){const E=(i+1)*(_-1)+(x-1),b=(i+1)*_+(x-1),T=(i+1)*_+x,C=(i+1)*(_-1)+x;p.push(E,b,C),p.push(b,T,C)}}function M(){for(let _=0;_<=e;_++)for(let x=0;x<=i;x++)l.x=_/e,l.y=x/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new oc(new Yr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class uv extends Fe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Et extends jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yn extends Et{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Na extends jn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class to extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qh extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oo=new re,Il=new w,Ll=new w;class tu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Il.setFromMatrixPosition(t.matrixWorld),e.position.copy(Il),Ll.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ll),e.updateMatrixWorld(),Oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Dl=new re,ys=new w,Bo=new w;class dv extends tu{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(ys),Bo.copy(n.position),Bo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bo),n.updateMatrixWorld(),i.makeTranslation(-ys.x,-ys.y,-ys.z),Dl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl)}}class fv extends to{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new dv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pv extends tu{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eu extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new pv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nu extends to{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class mv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ul(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ul();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ul(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);const iu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gv=new Zr(-1,1,1,-1,0,1);class vv extends ee{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const xv=new vv;class ac{constructor(t){this._mesh=new ht(xv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class _v extends cs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ks.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ac(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Nl extends cs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Mv extends cs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class yv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _v(iu),this.copyPass.material.blending=Ln,this.clock=new mv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nl!==void 0&&(o instanceof Nl?n=!0:o instanceof Mv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Sv extends cs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const wv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class is extends cs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,o,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Qe(r,o,{type:pn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Qe(r,o,{type:pn});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=wv;this.highPassUniforms=ks.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=iu;this.copyUniforms=ks.clone(h.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Br,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new vt,this.oldClearAlpha=1,this.basic=new Ce,this.fsQuad=new ac(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}is.BlurDirectionX=new tt(1,0);is.BlurDirectionY=new tt(0,1);const bv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Tv extends cs{constructor(){super();const t=bv;this.uniforms=ks.clone(t.uniforms),this.material=new uv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ac(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ah?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const su=.9,ru=new w(1.2,1,1.85),Fs=4;function Ev(s,t,e,n){let i=0,r=1;const o=["x","y","z"];for(const a of o){const c=s[a]-(a==="y"?e:0),l=t[a]-s[a],h=-n[a],d=n[a];if(Math.abs(l)<1e-9){if(c<h||c>d)return!1;continue}let f=(h-c)/l,u=(d-c)/l;if(f>u&&([f,u]=[u,f]),i=Math.max(i,f),r=Math.min(r,u),i>r)return!1}return!0}function Fl(s,t,e,n){const i=n.getCollisionPosition(!0,new w),r=n.getCollisionPosition(!1,new w),o=n.getCollisionQuaternion(!0,new Pe),a=n.getCollisionQuaternion(!1,new Pe),c=ru.clone().addScalar(e);for(let l=0;l<Fs;l+=1){const h=l/Fs,d=(l+1)/Fs,f=s.clone().lerp(t,h),u=s.clone().lerp(t,d),p=i.clone().lerp(r,h),v=i.clone().lerp(r,d),g=o.clone().slerp(a,h),m=o.clone().slerp(a,d),M=g.clone().slerp(m,.5).invert(),_=f.sub(p).applyQuaternion(M),x=u.sub(v).applyQuaternion(M);if(Ev(_,x,su,c))return!0}return!1}function zl(s,t){const e=s.getCollisionPosition(!0,new w).lerp(s.getCollisionPosition(!1,new w),t),n=s.getCollisionQuaternion(!0,new Pe).slerp(s.getCollisionQuaternion(!1,new Pe),t);return{center:new w(0,su,0).applyQuaternion(n).add(e),axes:[new w(1,0,0).applyQuaternion(n),new w(0,1,0).applyQuaternion(n),new w(0,0,1).applyQuaternion(n)],halfExtents:ru}}function Av(s,t){const e=t.center.clone().sub(s.center),n=i=>{if(i.lengthSq()<1e-10)return!0;i.normalize();let r=0,o=0;for(let a=0;a<3;a+=1)r+=s.halfExtents.getComponent(a)*Math.abs(i.dot(s.axes[a])),o+=t.halfExtents.getComponent(a)*Math.abs(i.dot(t.axes[a]));return Math.abs(e.dot(i))<=r+o+1e-6};for(const i of[...s.axes,...t.axes])if(!n(i.clone()))return!1;for(const i of s.axes)for(const r of t.axes)if(!n(new w().crossVectors(i,r)))return!1;return!0}function Cv(s,t){for(let e=0;e<=Fs;e+=1){const n=e/Fs;if(Av(zl(s,n),zl(t,n)))return!0}return!1}function ou(s){const t=new Fe({side:Ge,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{sunDirection:{value:s.clone().normalize()},zenithColor:{value:new vt(3111093)},horizonColor:{value:new vt(11127263)}},vertexShader:`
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
    `}),e=new ht(new Ne(1,48,24),t);return e.scale.setScalar(4e3),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.isSky=!0,e}function au(s,t=new w(-90,52,38)){const e=new ja,n=ou(t);e.add(n);const i=new Hr(s),r=i.fromScene(e,0,.1,5e3);return n.geometry.dispose(),n.material.dispose(),i.dispose(),r.texture}function Rv(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć chmur");t.clearRect(0,0,256,128);const e=[[52,76,42,25],[91,57,48,34],[137,69,55,30],[181,78,43,22],[116,88,70,20]];for(const[i,r,o,a]of e){const c=t.createRadialGradient(i,r,2,i,r,o);c.addColorStop(0,"rgba(255,255,252,0.72)"),c.addColorStop(.55,"rgba(244,247,245,0.38)"),c.addColorStop(1,"rgba(235,241,241,0)"),t.fillStyle=c,t.save(),t.translate(i,r),t.scale(1,a/o),t.translate(-i,-r),t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill(),t.restore()}const n=new de(s);return n.colorSpace=Jt,n}function cc(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ee;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let f=0;f<s.length;++f){const u=s[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Ol(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][f]);const p=Ol(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Ol(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new tn(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+d,p,v)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function xi(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function zs(s){const t=new w(s()*2-1,s()*2-1,s()*2-1);return t.lengthSq()<1e-4&&t.set(0,1,0),t.normalize()}function Bl(s,t=0,e=new w(1,1,1)){const n=new ve;return n.position.copy(s),n.rotation.y=t,n.scale.copy(e),n.updateMatrix(),n.matrix.clone()}function kl(s,t,e){const n=t.clone().sub(s),i=n.length(),r=new ve;return r.position.copy(s).add(t).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new w(0,1,0),n.normalize()),r.scale.set(e,i,e),r.updateMatrix(),r.matrix.clone()}function cu(s){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury liści");e.clearRect(0,0,512,512);const n=xi(7100+s*97),i=[["#355f32","#477239","#5b8542","#739b4e","#8eaa5c"],["#3c6235","#4e7a3d","#638e47","#7da253","#99b66a"],["#456b35","#5b8240","#729b49","#8cab55","#a8bd6b"]],r=i[s%i.length];e.lineCap="round";for(let a=0;a<6;a+=1){const c=-Math.PI*.88+a*(Math.PI*1.76/5)+(n()-.5)*.22,l=256+(n()-.5)*34,h=430+(n()-.5)*24,d=245+n()*90,f=l+Math.cos(c)*d,u=h+Math.sin(c)*d;e.strokeStyle="rgba(70, 82, 42, 0.72)",e.lineWidth=2,e.beginPath(),e.moveTo(l,h),e.quadraticCurveTo((l+f)*.5+8,(h+u)*.5,f,u),e.stroke();const p=Math.atan2(u-h,f-l);for(let v=0;v<13;v+=1){const g=.1+v*.068+n()*.018,m=l+(f-l)*g,M=h+(u-h)*g,_=v%2===0?-1:1,x=p+_*(.62+n()*.48),E=25+n()*27,b=11+n()*10;e.save(),e.translate(m,M),e.rotate(x),e.fillStyle=r[Math.floor(n()*r.length)],e.beginPath(),e.moveTo(0,0);for(let T=1;T<=7;T+=1){const C=E*T/7,S=Math.sin(T/7*Math.PI)*b*.52*(T%2===0?.82:1);e.lineTo(C,-S)}for(let T=6;T>=0;T-=1){const C=E*T/7,S=Math.sin(T/7*Math.PI)*b*.52*(T%2===0?.82:1);e.lineTo(C,S)}e.closePath(),e.fill(),e.strokeStyle="rgba(210, 222, 151, 0.30)",e.lineWidth=.65,e.beginPath(),e.moveTo(1,0),e.lineTo(E*.9,0),e.stroke(),e.strokeStyle="rgba(215, 225, 165, 0.16)",e.lineWidth=.45;for(let T=1;T<5;T+=1){const C=E*T/5,S=Math.sin(T/5*Math.PI)*b*.38;e.beginPath(),e.moveTo(C,0),e.lineTo(C+E*.1,-S),e.moveTo(C,0),e.lineTo(C+E*.1,S),e.stroke()}e.restore()}}const o=new de(t);return o.colorSpace=Jt,o.anisotropy=8,o}function Pv(s){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury igieł");e.clearRect(0,0,512,512);const n=xi(8100+s*113),i=[["#3b6542","#4f7d49","#668f53","#7fa363","#96b174"],["#416b43","#58834c","#709653","#8cab63","#a4bb76"]],r=i[s%i.length];e.lineCap="round";const o=[{startX:28,startY:256,endX:484,endY:250,bend:-7},{startX:66,startY:256,endX:408,endY:142,bend:-18},{startX:66,startY:256,endX:408,endY:370,bend:18},{startX:116,startY:256,endX:350,endY:198,bend:-10},{startX:116,startY:256,endX:350,endY:314,bend:10}];for(const c of o){const l=(c.startX+c.endX)*.5,h=(c.startY+c.endY)*.5+c.bend;e.strokeStyle="rgba(74, 60, 40, 0.72)",e.lineWidth=1,e.beginPath(),e.moveTo(c.startX,c.startY),e.quadraticCurveTo(l,h,c.endX,c.endY),e.stroke();for(let d=0;d<72;d+=1){const f=.045+d/72*.93+n()*.008,u=1-f,p=u*u*c.startX+2*u*f*l+f*f*c.endX,v=u*u*c.startY+2*u*f*h+f*f*c.endY,g=Math.atan2(c.endY-c.startY,c.endX-c.startX),m=n()<.5?-1:1,M=g+m*(.4+n()*.72),_=1-f*.42,x=(18+n()*34)*_;e.strokeStyle=r[Math.floor(n()*r.length)],e.lineWidth=.8+n()*1.5,e.beginPath(),e.moveTo(p,v),e.lineTo(p+Math.cos(M)*x,v+Math.sin(M)*x),e.stroke()}}const a=new de(t);return a.colorSpace=Jt,a.anisotropy=8,a}function Iv(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kory");t.fillStyle="#9a7956",t.fillRect(0,0,256,256);const e=xi(991);for(let i=0;i<9e3;i+=1){const r=Math.floor(60+e()*75);t.fillStyle=`rgba(${r+18}, ${r}, ${Math.max(25,r-22)}, ${.12+e()*.25})`,t.fillRect(e()*256,e()*256,1+e()*3,2+e()*9)}t.strokeStyle="rgba(40, 31, 22, 0.35)";for(let i=0;i<55;i+=1){const r=e()*256;t.lineWidth=1+e()*2,t.beginPath(),t.moveTo(r,0),t.bezierCurveTo(r+8,70,r-9,160,r+4,256),t.stroke()}const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.colorSpace=Jt,n.anisotropy=8,n}function lc(s,t=!1){const e=[],n=[],i=[],r=[],o=[],a=[];for(const l of s)if(a.push(l),t&&l.axisA&&l.axisB){const h=l.axisA.clone().normalize(),d=l.axisB.clone().normalize(),f=h.clone().applyAxisAngle(d,Math.PI/2).normalize();a.push({...l,axisA:f,axisB:d.clone()})}else if(t){const h=l.normal.clone().normalize(),d=Math.abs(h.y)>.92?new w(1,0,0):new w(0,1,0),f=new w().crossVectors(d,h).normalize(),u=new w().crossVectors(h,f).normalize(),p=f.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(u,Math.sin(l.rotation)),v=h.clone().applyAxisAngle(p,Math.PI/2).normalize();a.push({...l,normal:v,rotation:l.rotation+Math.PI/2})}for(const l of a){let h,d,f;if(l.axisA&&l.axisB)d=l.axisA.clone().normalize(),f=l.axisB.clone(),f.addScaledVector(d,-f.dot(d)),f.lengthSq()<1e-4&&f.set(0,1,0).addScaledVector(d,-d.y),f.normalize(),h=new w().crossVectors(d,f).normalize();else{h=l.normal.clone().normalize();const m=Math.abs(h.y)>.92?new w(1,0,0):new w(0,1,0),M=new w().crossVectors(m,h).normalize(),_=new w().crossVectors(h,M).normalize();d=M.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(_,Math.sin(l.rotation)),f=_.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(M,-Math.sin(l.rotation))}const u=h.clone();u.y=Math.abs(u.y)*.72+.62,u.normalize();const p=l.size*.5,v=[l.center.clone().addScaledVector(d,-p).addScaledVector(f,-p),l.center.clone().addScaledVector(d,p).addScaledVector(f,-p),l.center.clone().addScaledVector(d,p).addScaledVector(f,p),l.center.clone().addScaledVector(d,-p).addScaledVector(f,p)],g=e.length/3;v.forEach((m,M)=>{e.push(m.x,m.y,m.z),n.push(u.x,u.y,u.z),i.push(M===0||M===3?0:1,M<2?0:1);const _=Math.sqrt(l.center.x*l.center.x+l.center.z*l.center.z),x=Math.max(0,l.center.y-3),E=Math.min(1.08,.76+Math.min(1,_/3)*.22+Math.min(1,x/4)*.1),b=Math.sin(l.center.x*12.7+l.center.y*8.3+l.center.z*10.1)*.5+.5;r.push(l.tint*E*(.9+b*.16),l.tint*E,l.tint*E*(.82+(1-b)*.18))}),o.push(g,g+1,g+2,g,g+2,g+3)}const c=new ee;return c.setAttribute("position",new lt(e,3)),c.setAttribute("normal",new lt(n,3)),c.setAttribute("uv",new lt(i,2)),c.setAttribute("color",new lt(r,3)),c.setIndex(o),c}function hc(s,t,e,n=!0){const i=[],r=[new w(0,0,0),new w(.035,t*.36,-.025),new w(-.025,t*.72,.025),new w(.02,t,0)];for(let a=0;a<3;a+=1){const c=e*(1-a*.18),l=e*(1-(a+1)*.18),h=new ye(l/c,1,1,7,1,!1);h.applyMatrix4(kl(r[a],r[a+1],c)),i.push(h)}for(const a of n?s:[]){const c=new ye(.28,1,1,5,1,!0);c.applyMatrix4(kl(a.from,a.to,a.radius)),i.push(c)}const o=cc(i,!1);if(i.forEach(a=>a.dispose()),!o)throw new Error("Nie udało się scalić gałęzi");return o}function Lv(s,t){const e=xi(12e3+s*177),n=[],i=[],r=3.1+s*.22,o=new w(0,1,0),a=(u,p,v,g,m)=>{const M=p.clone().sub(u).normalize(),_=new w().crossVectors(o,M);_.lengthSq()<.001&&_.set(1,0,0).cross(M),_.normalize();for(let x=0;x<v;x+=1){const E=.18+e()*.82,b=u.clone().lerp(p,E),T=_.clone().applyAxisAngle(M,e()*Math.PI*2);b.addScaledVector(T,(e()-.5)*m),b.y+=(e()-.5)*m*.45;const C=g+e()*.3,S=.78+e()*.34;if(e()<.38){const y=M.clone().addScaledVector(T,(e()-.5)*.65).normalize(),I=new w().crossVectors(y,T).normalize();n.push({center:b,normal:new w().crossVectors(y,I).normalize(),size:C,rotation:0,tint:S,axisA:y,axisB:I})}else{const y=zs(e).multiplyScalar(.82).addScaledVector(o,.42).normalize();n.push({center:b,normal:y,size:C,rotation:e()*Math.PI*2,tint:S})}}},c=(u,p,v,g)=>{const m=p.clone().sub(u).normalize(),M=v===3?.034:v===2?.02:v===1?.011:.006;if(i.push({from:u,to:p,radius:M+e()*.004}),(v<=1||e()<.3)&&a(u,p,v===0?34:v===1?15:7,v===0?.52:.48,v===0?.34:.24),v===0){a(p,p.clone().addScaledVector(m,.2+e()*.2),12,.46,.26);return}const _=v===3?2:e()<.22?3:2;for(let x=0;x<_;x+=1){const E=u.clone().lerp(p,.28+e()*.48),b=zs(e);b.y*=.35,b.normalize();const T=m.clone().applyAxisAngle(b,(x%2===0?-1:1)*(.28+e()*.48));T.y=Math.max(.08,T.y+.08);const C=new w(p.x,0,p.z);C.lengthSq()<.001&&C.set(1,0,0),T.addScaledVector(C.normalize(),.1).normalize();const S=g*(.5+e()*.2),y=E.clone().addScaledVector(T,S);y.y=Math.max(r*.62,y.y),c(E,y,v-1,S)}},l=6+s%2;for(let u=0;u<l;u+=1){const p=u/l*Math.PI*2+(e()-.5)*.55,v=new w(Math.cos(p),0,Math.sin(p)),g=new w((e()-.5)*.12,r*(.7+e()*.27),(e()-.5)*.12),m=v.clone().multiplyScalar(.78).addScaledVector(o,.46+e()*.34).normalize(),M=1.45+e()*.85,_=g.clone().addScaledVector(m,M);c(g,_,3,M)}for(let u=0;u<2;u+=1){const p=new w(0,r*.82,0),v=new w((e()-.5)*.45,1,(e()-.5)*.45).normalize(),g=1.35+e()*.55;c(p,p.clone().addScaledVector(v,g),2,g)}const h=cu(s),d=new Et({color:16777215,map:h,alphaTest:.14,side:Gt,roughness:.94,metalness:0,vertexColors:!0,envMapIntensity:.7,emissive:2176282,emissiveIntensity:.3});d.shadowSide=Gt;const f=new Et({color:16777215,map:t,roughness:1});return{kind:"broadleaf",leafGeometry:lc(n),branchGeometry:hc(i,r,.14+s*.01),leafMaterial:d,branchMaterial:f,lodTexture:null,lodTarget:null,width:5.8+s*.35,height:r+3.65+s*.2}}function Dv(s,t){const e=xi(15e3+s*191),n=[],i=[],r=6.4+s*.6,o=s===0?15:12,a=s===0?.94:1.12,c=new w(0,1,0),l=(u,p,v,g,m)=>{const M=p.clone().normalize();let _=new w().crossVectors(M,v);_.lengthSq()<1e-4&&(_=new w().crossVectors(M,c)),_.lengthSq()<1e-4&&_.set(1,0,0),_.normalize();const x=new w().crossVectors(M,_).normalize();n.push({center:u,normal:x,size:g,rotation:0,tint:m,axisA:M,axisB:_})};for(let u=0;u<o;u+=1){const p=u/(o-1),v=.85+p*(r-1.05),g=2.15*a*Math.pow(1-p,.82)*(.68+e()*.52)+.04,m=7+(u%3===0?1:0);for(let M=0;M<m;M+=1){if(e()<.11)continue;const _=M/m*Math.PI*2+u*.37+(e()-.5)*.52,x=v+(e()-.5)*.3,E=new w(0,x,0),b=new w(Math.cos(_)*g,Math.max(.48,x-.18-e()*.38-g*.055),Math.sin(_)*g),T=E.clone().lerp(b,.55);T.y+=.07,i.push({from:E,to:T,radius:.012}),i.push({from:T,to:b,radius:.006});const C=b.clone().sub(E).normalize();let S=new w().crossVectors(c,C);S.lengthSq()<.001&&(S=new w(1,0,0).cross(C)),S.normalize();for(let y=0;y<28;y+=1){const I=.08+y%5*.18+e()*.07,z=E.clone().lerp(b,I),O=y%5*(Math.PI*2/5)+e()*.48,V=S.clone().applyAxisAngle(C,O);z.addScaledVector(V,(e()-.5)*.22),z.y+=(e()-.5)*.12,z.y=Math.max(.42,z.y);const G=C.clone().addScaledVector(V,(e()-.5)*.28).normalize();l(z,G,V,.54+e()*.38,.82+e()*.26)}for(let y=0;y<8;y+=1){const I=b.clone().add(new w((e()-.5)*.22,(e()-.5)*.16,(e()-.5)*.22)),z=S.clone().applyAxisAngle(C,e()*Math.PI*2);l(I,C,z,.4+e()*.26,.8+e()*.25)}if(e()<.72){const y=E.clone().lerp(b,.42+e()*.28),I=C.clone().applyAxisAngle(S,(e()-.5)*1.1).addScaledVector(c,.1).normalize(),z=y.clone().addScaledVector(I,.35+e()*.52);i.push({from:y,to:z,radius:.005});for(let O=0;O<10;O+=1){const V=y.clone().lerp(z,.12+e()*.88),G=S.clone().applyAxisAngle(I,e()*Math.PI*2);l(V,I,G,.38+e()*.24,.82+e()*.22)}}}}for(let u=0;u<240;u+=1){const p=e(),v=e()*Math.PI*2,g=new w(Math.cos(v),0,Math.sin(v)),m=.05+(1-p)*.42,M=new w(g.x*m,.7+p*(r-.75),g.z*m),_=g.clone().addScaledVector(c,.12+e()*.38).normalize();l(M,_,g,.24+(1-p)*.42+e()*.12,.84+e()*.22)}for(let u=0;u<100;u+=1){const p=e(),v=e()*Math.PI*2,g=new w(Math.cos(v),0,Math.sin(v)),m=.025+(1-p)*.28,M=new w(g.x*m,r-.85+p*.85,g.z*m),_=g.clone().addScaledVector(c,.38).normalize();l(M,_,g,.16+(1-p)*.24+e()*.08,.86+e()*.18)}const h=Pv(s),d=new Et({color:16777215,map:h,alphaTest:.09,side:Gt,roughness:.96,metalness:0,vertexColors:!0,envMapIntensity:.75,emissive:2176282,emissiveIntensity:.34});d.shadowSide=Gt;const f=new Et({color:16777215,map:t,roughness:1});return{kind:"conifer",leafGeometry:lc(n),branchGeometry:hc(i,r-.35,.1+s*.008),leafMaterial:d,branchMaterial:f,lodTexture:null,lodTarget:null,width:4.8+s*.35,height:r+.2}}function Uv(s,t){const e=xi(18e3+s*211),n=[],i=[],r=9+s*2;for(let c=0;c<r;c+=1){const l=c/r*Math.PI*2+e()*.4,h=.45+e()*.55,d=new w(0,.06,0),f=new w(Math.cos(l)*h,.45+e()*.55,Math.sin(l)*h);i.push({from:d,to:f,radius:.008});for(let u=0;u<45;u+=1){const p=d.clone().lerp(f,.25+e()*.75);p.add(new w((e()-.5)*.34,(e()-.5)*.26,(e()-.5)*.34)),p.y=Math.max(.2,p.y);const v=p.clone().sub(new w(0,.6,0));v.lengthSq()<.01&&v.set(0,1,0);const g=zs(e).multiplyScalar(.85).add(v.normalize().multiplyScalar(.2)).normalize();n.push({center:p,normal:g,size:.32+e()*.24,rotation:e()*Math.PI*2,tint:.84+e()*.26})}}for(let c=0;c<160;c+=1){const l=zs(e),h=Math.cbrt(e()),d=new w(l.x*.78*h,.66+l.y*.5*h,l.z*.78*h);d.y=Math.max(.2,d.y);const f=zs(e).multiplyScalar(.85).add(l.clone().multiplyScalar(.2)).normalize();n.push({center:d,normal:f,size:.3+e()*.24,rotation:e()*Math.PI*2,tint:.84+e()*.26})}const o=cu(s+1),a=new Et({color:16777215,map:o,alphaTest:.18,side:Gt,roughness:.9,metalness:0,vertexColors:!0,envMapIntensity:.3,emissive:1319695,emissiveIntensity:.28});return a.shadowSide=Gt,{kind:"shrub",leafGeometry:lc(n),branchGeometry:hc(i,.25,.025),leafMaterial:a,branchMaterial:new Et({color:16777215,map:t,roughness:1}),lodTexture:null,lodTarget:null,width:2+s*.25,height:1.45+s*.15}}function Nv(s,t,e){const n=new Qe(256,256,{format:rn,type:yn,minFilter:Je,magFilter:Je,generateMipmaps:!1,depthBuffer:!0}),i=new ja;i.environment=e,i.environmentIntensity=.62,i.add(new Qh(12900584,4937272,.62));const r=new eu(16766886,2.7);r.position.set(-65,220,45),i.add(r),i.add(r.target),i.add(new nu(16777215,.05));const o=new ht(t.leafGeometry,t.leafMaterial),a=new ht(t.branchGeometry,t.branchMaterial);o.frustumCulled=!1,a.frustumCulled=!1,i.add(o,a);const c=t.height*.62,l=t.width*.66,h=new Zr(-l,l,c,-c,.1,100);h.position.set(t.width*1.5,t.height*.82,t.width*2.1),h.lookAt(0,t.height*.46,0);const d=s.getRenderTarget(),f=s.getClearColor(new vt),u=s.getClearAlpha(),p=s.shadowMap.enabled;s.shadowMap.enabled=!1,s.setClearColor(0,0),s.setRenderTarget(n),s.render(i,h),s.setRenderTarget(d),s.setClearColor(f,u),s.shadowMap.enabled=p,t.lodTarget=n,t.lodTexture=n.texture}function Fv(){const s=[];for(const e of[0,Math.PI/2]){const n=new we(1,1);n.translate(0,.5,0),n.applyMatrix4(new re().makeRotationY(e)),s.push(n)}const t=cc(s,!1);if(s.forEach(e=>e.dispose()),!t)throw new Error("Nie udało się utworzyć billboardów");return t}function zv(s){const t=Iv(),e=[],n=[];for(let r=0;r<3;r+=1)e.push(Lv(r,t));for(let r=0;r<2;r+=1)e.push(Dv(r,t));for(let r=0;r<2;r+=1)n.push(Uv(r,t));const i=au(s);return[...e,...n].forEach(r=>Nv(s,r,i)),{trees:e,shrubs:n}}class Ov{constructor(t,e,n){B(this,"group",new He);B(this,"variants",[]);B(this,"shrubVariants",[]);B(this,"placements",[]);B(this,"shrubPlacements",[]);B(this,"meshSets",[]);B(this,"shrubMeshSets",[]);B(this,"crossedPlanes",Fv());B(this,"lastCamera",new w(Number.POSITIVE_INFINITY,0,0));B(this,"lastElapsed",Number.NEGATIVE_INFINITY);B(this,"built",!1);this.renderer=t,this.track=e,this.isExcluded=n}get treeCount(){return this.placements.length}get shrubCount(){return this.shrubPlacements.length}buildTreesAndShrubs(){if(this.built)return;this.built=!0;const t=zv(this.renderer);this.variants.push(...t.trees),this.shrubVariants.push(...t.shrubs),this.createPlacements(),this.createMeshSets(),this.group.name="procedural-vegetation",this.update(new w(0,0,0),0,!0)}createPlacements(){const t=xi(42042),e=[];for(let i=0;i<36;i+=1)if(i<22){const r=t(),o=this.track.curve.getPointAt(r),a=this.track.tangentAt(r),c=new w(-a.z,0,a.x).normalize(),l=t()<.5?-1:1,h=30+t()*88;e.push({x:o.x+c.x*l*h,z:o.z+c.z*l*h,spread:11+t()*24})}else{const r=t()*Math.PI*2,o=150+t()*570;e.push({x:Math.cos(r)*o,z:Math.sin(r)*o,spread:16+t()*30})}let n=0;for(;this.placements.length<2400&&n<5e4;){n+=1;let i=0,r=0;if(this.placements.length<1700){const h=e[Math.floor(t()*e.length)];i=h.x+(t()+t()+t()-1.5)*h.spread*1.5,r=h.z+(t()+t()+t()-1.5)*h.spread*1.5}else{const h=t()*Math.PI*2,d=130+t()*610;i=Math.cos(h)*d,r=Math.sin(h)*d}if(this.track.distanceToTrack(i,r)<16||this.isExcluded(i,r))continue;const o=this.track.groundHeightAt(i,r),a=.72+t()*.82,c=t()*Math.PI*2,l=t()<.43?3+Math.floor(t()*2):Math.floor(t()*3);this.placements.push(this.makePlacement(i,r,o,a,c,l,this.variants[l]))}for(n=0;this.shrubPlacements.length<650&&n<18e3;){n+=1;let i=0,r=0;if(t()<.62){const h=t(),d=this.track.curve.getPointAt(h),f=this.track.tangentAt(h),u=new w(-f.z,0,f.x).normalize(),p=t()<.5?-1:1,v=13+t()*65;i=d.x+u.x*p*v+(t()-.5)*8,r=d.z+u.z*p*v+(t()-.5)*8}else{const h=t()*Math.PI*2,d=80+t()*650;i=Math.cos(h)*d,r=Math.sin(h)*d}if(this.track.distanceToTrack(i,r)<13||this.isExcluded(i,r))continue;const o=this.track.groundHeightAt(i,r),a=.55+t()*.85,c=t()*Math.PI*2,l=Math.floor(t()*this.shrubVariants.length);this.shrubPlacements.push(this.makePlacement(i,r,o,a,c,l,this.shrubVariants[l]))}}makePlacement(t,e,n,i,r,o,a){const c=new w(t,n,e);return{x:t,z:e,ground:n,scale:i,rotation:r,variant:o,nearMatrix:Bl(c,r,new w(i,i,i)),farMatrix:Bl(c,r,new w(a.width*i,a.height*i,a.width*i))}}createMeshSets(){const t=Math.max(1,this.placements.length),e=Math.max(1,this.shrubPlacements.length);for(const n of this.variants)this.meshSets.push(this.createMeshSet(n,t));for(const n of this.shrubVariants)this.shrubMeshSets.push(this.createMeshSet(n,e))}createMeshSet(t,e){const n=new $n(t.leafGeometry,t.leafMaterial,e),i=new $n(t.branchGeometry,t.branchMaterial,e),r=new Ce({map:t.lodTexture,alphaTest:.22,transparent:!1,depthWrite:!0,side:Gt,fog:!0}),o=new $n(this.crossedPlanes,r,e);for(const a of[n,i,o])a.count=0,a.frustumCulled=!1,a.instanceMatrix.setUsage(td),this.group.add(a);return n.castShadow=!0,n.receiveShadow=!1,i.castShadow=!0,i.receiveShadow=!0,o.castShadow=!1,o.receiveShadow=!1,{nearLeaves:n,nearBranches:i,far:o}}update(t,e,n=!1){this.built&&(!n&&this.lastCamera.distanceToSquared(t)<16&&e-this.lastElapsed<.25||(this.updateSet(this.placements,this.variants,this.meshSets,t,90),this.updateSet(this.shrubPlacements,this.shrubVariants,this.shrubMeshSets,t,58),this.lastCamera.copy(t),this.lastElapsed=e))}updateSet(t,e,n,i,r){const o=e.map(()=>[]),a=e.map(()=>[]),c=r*r;for(const l of t){const h=l.x-i.x,d=l.z-i.z;h*h+d*d<c?o[l.variant].push(l.nearMatrix):a[l.variant].push(l.farMatrix)}n.forEach((l,h)=>{this.writeInstances(l.nearLeaves,o[h]),this.writeInstances(l.nearBranches,o[h]),this.writeInstances(l.far,a[h])})}writeInstances(t,e){t.count=e.length,e.forEach((n,i)=>t.setMatrixAt(i,n)),t.instanceMatrix.needsUpdate=!0}}function uc(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Bv(s,t,e){const n=new ve;return n.position.copy(s),n.rotation.y=t,n.scale.copy(e),n.updateMatrix(),n.matrix.clone()}function kv(){const s=document.createElement("canvas");s.width=64,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury pojedynczego źdźbła");const e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"#aebc96"),e.addColorStop(.42,"#e2e8cd"),e.addColorStop(.58,"#e2e8cd"),e.addColorStop(1,"#aebc96"),t.fillStyle=e,t.fillRect(0,0,64,256);const n=uc(7721);for(let r=0;r<90;r+=1){const o=n()*64;t.strokeStyle=n()<.5?"rgba(70,88,48,0.10)":"rgba(245,248,218,0.12)",t.lineWidth=.35+n()*.55,t.beginPath(),t.moveTo(o,0),t.lineTo(o+(n()-.5)*2,256),t.stroke()}t.strokeStyle="rgba(70, 88, 48, 0.28)",t.lineWidth=1.2,t.beginPath(),t.moveTo(32,256),t.lineTo(32,0),t.stroke();const i=new de(s);return i.colorSpace=Jt,i.anisotropy=8,i}function ko(s,t,e){const n=uc(e),i=[],r=[],o=[],a=[],c=[],l=[],h=[],d=[],f=[],u=[],p=[],v=[],g=new vt(3233578),m=new vt(10863722),M=new vt(9072709),_=new vt(2044441),x=new vt;for(let b=0;b<s;b+=1){const T=n()*Math.PI*2,C=Math.sqrt(n())*.24,S=Math.cos(T)*C,y=Math.sin(T)*C,I=n()*Math.PI*2;let O=n()<.025?.32+n()*.18:.07+Math.pow(n(),1.35)*.25,V=.002+n()*.004;n()<.1&&(V*=1.25);let G=.05+n()*.16,H=.08+n()*.25;b%4===0&&(O=.025+n()*.055,V=.003+n()*.005,G=.025+n()*.07,H=.05+n()*.18);const Y=n()<.08,at=.78+n()*.3,ft=n(),_t=n()*2-1,Ft=(n()-.5)*2.2,jt=(n()-.5)*.12,$=i.length/3;for(let it=0;it<=t;it+=1){const ut=it/t;x.copy(g).lerp(m,ft*.45+ut*.48),x.lerp(_,(1-ut)*.2),Y&&x.lerp(M,.42*ut),x.multiplyScalar(at);for(const D of[-1,0,1])i.push(D*.5,ut,0),r.push(0,1,0),c.push(S,-.035,y),l.push(Math.cos(I)*G,-O*H,Math.sin(I)*G),h.push(O),d.push(V),f.push(_t),u.push(Ft),p.push(jt),o.push(x.r,x.g,x.b),a.push(D<0?0:D>0?1:.5,ut)}for(let it=0;it<t;it+=1){const ut=$+it*3,D=ut+3;v.push(ut,ut+1,D+1,ut,D+1,D),v.push(ut+1,ut+2,D+2,ut+1,D+2,D+1)}}const E=new ee;return E.setAttribute("position",new lt(i,3)),E.setAttribute("normal",new lt(r,3)),E.setAttribute("aGrassColor",new lt(o,3)),E.setAttribute("uv",new lt(a,2)),E.setAttribute("aRoot",new lt(c,3)),E.setAttribute("aLean",new lt(l,3)),E.setAttribute("aHeight",new lt(h,1)),E.setAttribute("aWidth",new lt(d,1)),E.setAttribute("aFacing",new lt(f,1)),E.setAttribute("aTwist",new lt(u,1)),E.setAttribute("aCurve",new lt(p,1)),E.setIndex(v),E.boundingSphere=new vi(new w(0,.2,0),2),E}function Vv(){const s=new Na({color:16777215,map:kv(),alphaTest:0,depthWrite:!0,transparent:!1,vertexColors:!1,side:Gt,emissive:new vt(1515535),emissiveIntensity:.03});return s.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.vertexShader=`attribute vec3 aRoot;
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
#endif`),s.userData.shader=t},s.customProgramCacheKey=()=>"procedural-grass-player-billboard-v15-lambert",s}class Hv{constructor(t,e){B(this,"group",new He);B(this,"material",Vv());B(this,"nearGeometry",ko(40,2,9101));B(this,"midGeometry",ko(32,1,9151));B(this,"farGeometry",ko(8,1,9201));B(this,"chunks",[]);B(this,"built",!1);B(this,"lastCamera",new w(Number.POSITIVE_INFINITY,0,0));B(this,"lastElapsed",Number.NEGATIVE_INFINITY);B(this,"clumps",0);this.track=t,this.isExcluded=e}get clumpCount(){return this.clumps}build(){if(this.built)return;this.built=!0;const t=uc(77123),e=32;for(let n=0;n<e;n+=1){const i=[],r=2800+Math.floor(t()*400),o=(u,p,v,g)=>{var S,y;const m=this.track.curve.getPointAt(u),M=this.track.curve.getTangentAt(u).normalize(),_=new w(-M.z,0,M.x).normalize(),x=m.x+_.x*p*v+M.x*g,E=m.z+_.z*p*v+M.z*g;if(this.track.distanceToTrack(x,E)<8.9||this.isExcluded(x,E)&&v>11)return;const T=((y=(S=this.track).sceneryGroundHeightAt)==null?void 0:y.call(S,x,E))??this.track.groundHeightAt(x,E),C=.9+t()*.9;i.push(Bv(new w(x,T+.015,E),t()*Math.PI*2,new w(C*(.9+t()*.3),C*(.95+t()*.45),C*(.9+t()*.3))))},a=Math.floor(r*.68);for(let u=0;u<a;u+=1){const p=(n+(u+.5)/a)/e,v=u%2===0?-1:1,g=9.15+t()*5.4,m=(t()-.5)*(this.track.length/e/a)*.65;o(p,v,g,m)}let c=0;for(;i.length<r&&c<r*12;){c+=1;const u=(n+t())/e,p=t()<.5?-1:1,v=t()<.45?9+t()*7:11+Math.pow(t(),2.8)*40,g=(t()-.5)*(this.track.length/e)*.92;o(u,p,v,g)}this.clumps+=i.length;const l=new $n(this.nearGeometry,this.material,Math.max(1,i.length)),h=new $n(this.midGeometry,this.material,Math.max(1,i.length)),d=new $n(this.farGeometry,this.material,Math.max(1,i.length));for(const u of[l,h,d])u.count=i.length,u.frustumCulled=!1,u.receiveShadow=!0,u.castShadow=!1,i.forEach((p,v)=>u.setMatrixAt(v,p)),u.instanceMatrix.needsUpdate=!0,u.visible=!1,this.group.add(u);const f=this.track.curve.getPointAt((n+.5)/e);this.chunks.push({center:f,radius:this.track.length/e*.65+35,matrices:i,near:l,mid:h,far:d})}this.group.name="procedural-grass"}update(t,e,n=!1){var r;if(!this.built)return;const i=this.material.userData.shader;if((r=i==null?void 0:i.uniforms)!=null&&r.uTime&&(i.uniforms.uTime.value=e),!(!n&&this.lastCamera.distanceToSquared(t)<16&&e-this.lastElapsed<.2)){for(const o of this.chunks){const a=o.center.x-t.x,c=o.center.z-t.z,l=Math.hypot(a,c),h=l<40,d=!h&&l<68,f=!h&&!d&&l<245;if(o.near.visible=h,o.mid.visible=d,o.far.visible=f,d){const u=zt.clamp(1-(l-40)/28*.5,.5,1);o.mid.count=Math.max(1,Math.floor(o.matrices.length*u))}if(f){const u=zt.clamp(1-(l-68)/177*.68,.3,1);o.far.count=Math.max(1,Math.floor(o.matrices.length*u))}}this.lastCamera.copy(t),this.lastElapsed=e}}}const Ue=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let s=0;s<256;s++)Ue[256+s]=Ue[s];function Vo(s){return s*s*s*(s*(s*6-15)+10)}function oi(s,t,e){return t+s*(e-t)}function Hn(s,t,e,n){const i=s&15,r=i<8?t:e,o=i<4?e:i==12||i==14?t:n;return((i&1)==0?r:-r)+((i&2)==0?o:-o)}class Gv{noise(t,e,n){const i=Math.floor(t),r=Math.floor(e),o=Math.floor(n),a=i&255,c=r&255,l=o&255;t-=i,e-=r,n-=o;const h=t-1,d=e-1,f=n-1,u=Vo(t),p=Vo(e),v=Vo(n),g=Ue[a]+c,m=Ue[g]+l,M=Ue[g+1]+l,_=Ue[a+1]+c,x=Ue[_]+l,E=Ue[_+1]+l;return oi(v,oi(p,oi(u,Hn(Ue[m],t,e,n),Hn(Ue[x],h,e,n)),oi(u,Hn(Ue[M],t,d,n),Hn(Ue[E],h,d,n))),oi(p,oi(u,Hn(Ue[m+1],t,e,f),Hn(Ue[x+1],h,e,f)),oi(u,Hn(Ue[M+1],t,d,f),Hn(Ue[E+1],h,d,f))))}}function Mn(s){return Math.max(0,Math.min(1,s))}function Vi(s,t,e){const n=Mn((s-t)/(e-t));return n*n*(3-2*n)}const Wv=new Gv;function dc(s,t,e){return Mn(Wv.noise(s,t,e)*.5+.5)}function Yi(s,t,e,n=5){let i=0,r=.5,o=1,a=0;for(let c=0;c<n;c+=1)i+=dc(s*o,t*o,e+c*19)*r,a+=r,r*=.5,o*=2.03;return i/a}function Vl(s,t,e,n=6){let i=0,r=.56,o=1,a=1,c=0;for(let l=0;l<n;l+=1){const h=dc(s*o,t*o,e+l*37),d=1-Math.abs(h*2-1);i+=d*d*r*a,c+=r,a=Mn(.25+d*1.15),r*=.5,o*=2.07}return Mn(i/c)}function Xv(){const s=new Et({vertexColors:!0,roughness:.94,metalness:0,side:Gt});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      `)},s.customProgramCacheKey=()=>"procedural-mountain-detail-v2",s}function Yv(s,t,e,n,i,r,o){const a=Mn(n/Math.max(1,r.base+r.peak)),c=Yi(t*.025,e*.025,r.seed+80,3),l=Yi(t*.11,e*.11,r.seed+91,2),h=new vt(5203269).lerp(new vt(7897187),c),d=new vt(2901557).lerp(new vt(4610883),c*.65),f=new vt(5265502).lerp(new vt(8225672),c*.72+l*.16),u=new vt(15660280);a<.2?s.copy(h).lerp(d,Vi(a,.08,.2)*.65):a<.52?s.copy(d).lerp(f,Vi(i,.18,.62)*.82):s.copy(f);const p=Vi(i,.24,.62);s.lerp(f,p*(a>.2?.72:.16));const v=.5+.5*Math.sin(n*.32+c*5);s.lerp(new vt(3490638),p*v*.2);const g=.58+c*.12,m=r.snow*Vi(a,g,g+.18)*(1-Vi(i,.18,.5));s.lerp(u,m*.98),s.lerp(new vt(8557992),Mn(r.haze+o*.075))}function qv(s,t,e){const n=Math.hypot(t,e),i=Mn((n-s.inner)/Math.max(1,s.outer-s.inner)),r=Math.pow(Math.max(0,Math.sin(Math.PI*i)),.68),o=t+(Yi(t*.003,e*.003,s.seed+4,3)-.5)*150,a=e+(Yi(t*.003,e*.003,s.seed+9,3)-.5)*150,c=Yi(o*.0018,a*.0018,s.seed,4),l=Vl(o*.0032,a*.0032,s.seed+17,6),h=Vl(o*.009,a*.009,s.seed+23,4),d=Yi(o*.025,a*.025,s.seed+29,3),f=.78+.22*dc(Math.atan2(e,t)*3.2+s.seed,s.seed,s.seed+44),u=.3+c*1.1,p=Math.max(0,.035+Math.pow(l,1.35)*u+h*.075*(.35+c)+d*.025);return r*f*(s.base+s.peak*p)}function $v(s,t,e,n){return qv(s,t,e)}function Zv(){const s=document.createElement("canvas");s.width=128,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury lasu");t.clearRect(0,0,128,256);let e=991;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296);t.strokeStyle="#3b3028",t.lineWidth=5,t.beginPath(),t.moveTo(64,255),t.lineTo(64,25),t.stroke();for(let r=0;r<17;r+=1){const o=35+r*12,a=12+r*3.1;for(const c of[-1,1]){t.strokeStyle=r%3===0?"#355239":"#2d4934",t.lineWidth=3+n()*3,t.beginPath(),t.moveTo(64,o+12),t.lineTo(64+c*a,o),t.stroke();for(let l=0;l<9;l+=1){const h=l/8,d=64+c*a*h,f=o+12-12*h;t.strokeStyle=n()>.5?"#42603e":"#294632",t.lineWidth=1.2,t.beginPath(),t.moveTo(d,f),t.lineTo(d+c*(4+n()*7),f-5-n()*7),t.stroke()}}}const i=new de(s);return i.colorSpace=Jt,i.anisotropy=4,i.generateMipmaps=!1,i.minFilter=Je,i}function Kv(){const s=[],t=[],e=[],n=[];for(const r of[0,Math.PI/2]){const o=Math.cos(r),a=Math.sin(r),c=s.length/3;for(const[l,h,d,f]of[[-.5,0,0,0],[.5,0,1,0],[-.5,1,0,1],[.5,1,1,1]])s.push(l*o,h,l*a),t.push(0,1,0),e.push(d,f);n.push(c,c+1,c+2,c+1,c+3,c+2)}const i=new ee;return i.setAttribute("position",new lt(s,3)),i.setAttribute("normal",new lt(t,3)),i.setAttribute("uv",new lt(e,2)),i.setIndex(n),i}function Jv(s,t,e,n,i,r,o){let a=o>>>0;const c=()=>(a=a*1664525+1013904223>>>0,a/4294967296),l=[],h=[],d=new ve;for(let u=0;u<3e4&&l.length<4e3;u+=1){const p=c()*Math.PI*2,v=.08+c()*.66,g=zt.lerp(t.inner,t.outer,v),m=Math.cos(p)*g,M=Math.sin(p)*g,_=n(m,M,v),x=_/Math.max(1,t.base+t.peak),E=Math.abs(n(m+12,M,v)-_)/12,b=Math.abs(n(m,M+12,v)-_)/12;if(x<.07||x>.43||Math.hypot(E,b)>.72)continue;const T=e.groundHeightAt(m,M),C=7+c()*12;d.position.set(m,T-.5+_,M),d.rotation.set(0,c()*Math.PI*2,0),d.scale.set(C*(.45+c()*.3),C,C*(.45+c()*.3)),d.updateMatrix(),l.push(d.matrix.clone()),h.push(new vt(10466720).lerp(new vt(12636376),t.haze*.5+c()*.05))}if(l.length===0)return;const f=new $n(r,i,l.length);l.forEach((u,p)=>{f.setMatrixAt(p,u),f.setColorAt(p,h[p])}),f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!1,s.add(f)}function Or(s,t,e,n,i){const r=t-1,o=Math.max(0,Math.min(r-1,Math.floor(e))),a=Math.max(0,Math.min(r-1,Math.floor(n))),c=zt.clamp(e-o,0,1),l=zt.clamp(n-a,0,1),h=t+1,d=s[a*h+o],f=s[a*h+o+1],u=s[(a+1)*h+o],p=s[(a+1)*h+o+1],v=zt.lerp(zt.lerp(d,f,c),zt.lerp(u,p,c),l),g=((f-d)*(1-l)+(p-u)*l)/i,m=((u-d)*(1-c)+(p-f)*c)/i;return{height:v,gradientX:g,gradientZ:m}}function jv(s,t,e,n,i){const r=t-1,o=Math.max(0,Math.min(r-1,Math.floor(e))),a=Math.max(0,Math.min(r-1,Math.floor(n))),c=zt.clamp(e-o,0,1),l=zt.clamp(n-a,0,1),h=t+1;s[a*h+o]+=i*(1-c)*(1-l),s[a*h+o+1]+=i*c*(1-l),s[(a+1)*h+o]+=i*(1-c)*l,s[(a+1)*h+o+1]+=i*c*l}function Qv(s,t,e,n,i,r=0,o=3){let a=i>>>0;const c=()=>(a=a*1664525+1013904223>>>0,a/4294967296),l=o,h=[];let d=0;for(let u=-l;u<=l;u+=1)for(let p=-l;p<=l;p+=1){const v=Math.hypot(p,u);if(v>l)continue;const g=1-v/l;h.push({x:p,z:u,weight:g}),d+=g}h.forEach(u=>{u.weight/=d});const f=t-2;for(let u=0;u<n;u+=1){let p=2+c()*(f-4),v=2+c()*(f-4);for(let E=0;E<24;E+=1){const b=2+c()*(f-4),T=2+c()*(f-4);if(p=b,v=T,Or(s,t,p,v,e).height>=r)break}let g=c()*2-1,m=c()*2-1,M=1,_=1,x=0;for(let E=0;E<32;E+=1){const b=Or(s,t,p,v,e);g=g*.08-b.gradientX*.92,m=m*.08-b.gradientZ*.92;const T=Math.hypot(g,m);if(T<1e-5)break;g/=T,m/=T;const C=p+g,S=v+m;if(C<1||C>f-1||S<1||S>f-1)break;const I=Or(s,t,C,S,e).height-b.height,z=Math.max(-I,e*.012)*M*_*5;if(x>z||I>0){const O=I>0?Math.min(I,x):(x-z)*.28;x-=O,jv(s,t,p,v,O)}else{const O=Math.min((z-x)*.32,Math.max(0,-I)*.5);let V=O;for(const G of h){const H=Math.round(p)+G.x,j=Math.round(v)+G.z;if(H<0||H>t||j<0||j>t)continue;const Y=j*(t+1)+H,at=Math.min(s[Y],O*G.weight);s[Y]-=at,V-=at,x+=at}V>0&&(x+=V*.15)}if(M=Math.sqrt(Math.max(.01,M*M+I*3.5)),_*=.985,p=C,v=S,_<.01)break}}for(let u=0;u<s.length;u+=1)s[u]=Math.max(0,s[u])}function tx(s){const t=[{inner:780,outer:1120,base:4,peak:48,seed:2.2,snow:0,haze:.04},{inner:1050,outer:1700,base:25,peak:310,seed:5.7,snow:.62,haze:.1},{inner:1600,outer:2300,base:35,peak:390,seed:9.1,snow:.92,haze:.2}],e=512,n=5200,i=n/e,r=e+1,o=new Float32Array(r*r);for(let x=0;x<=e;x+=1){const E=(x/e-.5)*n;for(let b=0;b<=e;b+=1){const T=(b/e-.5)*n,C=Math.hypot(T,E);let S=0;for(const y of t){const I=(C-y.inner)/(y.outer-y.inner);I<=0||I>=1||(S=Math.max(S,$v(y,T,E)))}o[x*r+b]=S}}Qv(o,e,i,8e4,1201,8,2);for(let x=0;x<=e;x+=1){const E=(x/e-.5)*n;for(let b=0;b<=e;b+=1){const T=(b/e-.5)*n,C=x*r+b,S=Math.hypot(T,E),y=n/2-Math.max(Math.abs(T),Math.abs(E));o[C]=S<760?0:o[C]*Vi(y,0,250)}}const a=(x,E)=>Or(o,e,(x/n+.5)*e,(E/n+.5)*e,i).height,c=[],l=[],h=[],d=[];for(let x=0;x<=e;x+=1){const E=(x/e-.5)*n;for(let b=0;b<=e;b+=1){const T=(b/e-.5)*n,C=o[x*r+b];c.push(T,s.groundHeightAt(T,E)-.8+C,E),d.push(C),l.push(T/90,E/90)}}for(let x=0;x<e;x+=1){const E=(x/e-.5)*n;for(let b=0;b<e;b+=1){const T=(b/e-.5)*n;if(Math.hypot(T+i*.5,E+i*.5)<760)continue;const C=x*r+b,S=C+1,y=C+r,I=y+1;h.push(C,y,S,S,y,I)}}const f=new ee;f.setAttribute("position",new lt(c,3)),f.setAttribute("uv",new lt(l,2)),f.setIndex(h),f.computeVertexNormals();const u=f.getAttribute("normal"),p=[],v=[],g=[],m=[],M=new vt;for(let x=0;x<c.length/3;x+=1){const E=c[x*3],b=c[x*3+2],T=Math.hypot(E,b);let C=t[0];for(const z of t)T>=z.inner&&(C=z);const S=Mn((T-C.inner)/(C.outer-C.inner)),y=1-Mn(u.getY(x)),I=Mn(d[x]/Math.max(1,C.base+C.peak));Yv(M,E,b,d[x],y,C,S),p.push(M.r,M.g,M.b),v.push(I),g.push(y),m.push(C.snow)}f.setAttribute("color",new lt(p,3)),f.setAttribute("mountainElevation",new lt(v,1)),f.setAttribute("mountainSlope",new lt(g,1)),f.setAttribute("mountainSnow",new lt(m,1)),f.computeBoundingSphere();const _=new ht(f,Xv());return _.receiveShadow=!1,_.frustumCulled=!1,_.name="procedural-eroded-mountain-terrain",{mesh:_,heightAt:a,ranges:t}}class ex{constructor(t){B(this,"group",new He);this.ground=t}build(){if(this.group.children.length>0)return;const t=tx(this.ground);this.group.add(t.mesh);const e=new Ce({map:Zv(),alphaTest:.08,side:Gt,color:16777215,fog:!0}),n=Kv();t.ranges.forEach((i,r)=>{Jv(this.group,i,this.ground,(o,a)=>t.heightAt(o,a),e,n,4100+r*97)}),this.group.name="procedural-mountains"}}const Kt=16,ui=.03,dn=.04,Bi=1440,Hl=1600,$e=520,nx=2400,ix=1,sx=[[305.15,95.57],[302.76,20.25],[302.4,-64.8],[302.4,-151.2],[226.8,-226.8],[118.8,-183.6],[0,0],[-54,75.6],[-111.93,139.9],[-180.14,143.77],[-241.53,167.96],[-313.2,118.8],[-324,32.4],[-280.8,-43.2],[-313.2,-129.6],[-226.8,-183.6],[-151.2,-97.2],[-69.13,-110.03],[0,0],[64.8,97.2],[140.4,172.8],[211.53,148.67],[267.92,171.21],[309.05,134.32]],rx=6,Ss=18;function Ar(s){return(s%1+1)%1}function ox(s){return Math.atan2(Math.sin(s),Math.cos(s))}function Jn(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Hi(s,t=0,e=new w(1,1,1),n=0,i=0){const r=new ve;return r.position.copy(s),r.rotation.order="YXZ",r.rotation.y=t,r.rotation.x=n,r.rotation.z=i,r.scale.copy(e),r.updateMatrix(),r.matrix.clone()}function Gn(s,t,e=0,n=0,i=new w(1,1,1)){const r=new w(-t.z,0,t.x).normalize(),o=s.clone().addScaledVector(r,e);return o.y+=n,Hi(o,Math.atan2(t.x,t.z),i,-Math.asin(zt.clamp(t.y,-1,1)))}function Ho(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury betonu");t.fillStyle="#a2a7a8",t.fillRect(0,0,256,256);const e=Jn(377);for(let i=0;i<12e3;i+=1){const r=Math.floor(125+e()*75);t.fillStyle=`rgba(${r}, ${r+2}, ${r+3}, ${.08+e()*.18})`,t.fillRect(Math.floor(e()*256),Math.floor(e()*256),1+(i%7===0?1:0),1)}for(let i=0;i<24;i+=1)t.fillStyle=`rgba(120, 120, 120, ${.025+e()*.04})`,t.beginPath(),t.ellipse(e()*256,e()*256,5+e()*25,3+e()*14,e()*Math.PI,0,Math.PI*2),t.fill();const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.anisotropy=4,n.colorSpace=Jt,n}function ax(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury asfaltu");t.fillStyle="#55585c",t.fillRect(0,0,512,512);const e=Jn(917);t.fillStyle="rgba(35, 38, 40, 0.075)",t.fillRect(92,0,62,512),t.fillRect(350,0,62,512),t.fillStyle="rgba(135, 139, 141, 0.045)",t.fillRect(170,0,18,512),t.fillRect(320,0,18,512);for(let i=0;i<42;i+=1){const r=e()>.52;t.fillStyle=r?`rgba(155, 158, 158, ${.025+e()*.055})`:`rgba(42, 44, 46, ${.025+e()*.055})`,t.beginPath(),t.ellipse(e()*512,e()*512,12+e()*75,8+e()*45,e()*Math.PI,0,Math.PI*2),t.fill()}for(let i=0;i<24e3;i+=1){const r=Math.floor(52+e()*82);t.fillStyle=`rgba(${r}, ${r}, ${r+2}, ${.24+e()*.32})`;const o=e()>.965?2:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),o,o)}t.strokeStyle="rgba(35, 38, 42, 0.07)",t.lineWidth=1;for(let i=0;i<22;i+=1){const r=e()*512,o=e()*512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*24,o+(e()-.5)*24),t.stroke()}const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.anisotropy=8,n.repeat.set(1,1),n.colorSpace=Jt,n}function Gl(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury zużycia asfaltu");t.clearRect(0,0,256,256);const e=Jn(451);for(let i=0;i<38;i+=1)t.fillStyle=`rgba(24, 27, 29, ${.08+e()*.18})`,t.beginPath(),t.ellipse(e()*256,e()*256,5+e()*35,3+e()*18,e()*Math.PI,0,Math.PI*2),t.fill();t.lineCap="round";for(let i=0;i<100;i+=1){const r=e()*256,o=e()*256;t.strokeStyle=`rgba(18, 21, 23, ${.08+e()*.2})`,t.lineWidth=.5+e()*2.2,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*8,o+12+e()*65),t.stroke()}const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.colorSpace=Jt,n}function cx(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury terenu");t.fillStyle="#71805c",t.fillRect(0,0,512,512);const e=Jn(1729);for(let i=0;i<52e3;i+=1){const r=Math.floor(82+e()*92),o=r-10+Math.floor(e()*12),a=r+Math.floor(e()*12),c=r-22+Math.floor(e()*8);t.fillStyle=`rgba(${o}, ${a}, ${c}, ${.15+e()*.25})`;const l=e()>.95?2:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),l,l+1)}for(let i=0;i<180;i+=1){const r=e()>.68;t.fillStyle=r?`rgba(145, 128, 86, ${.035+e()*.075})`:`rgba(${48+Math.floor(e()*24)}, 91, ${39+Math.floor(e()*20)}, ${.035+e()*.065})`,t.beginPath(),t.ellipse(e()*512,e()*512,8+e()*54,4+e()*30,e()*Math.PI,0,Math.PI*2),t.fill()}t.lineCap="round";for(let i=0;i<12e3;i+=1){const r=e()*512,o=e()*512;t.strokeStyle=`rgba(${54+Math.floor(e()*42)}, ${91+Math.floor(e()*38)}, ${38+Math.floor(e()*28)}, ${.25+e()*.3})`,t.lineWidth=.6+e()*.8,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*4,o-2-e()*5),t.stroke()}const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.anisotropy=16,n.colorSpace=Jt,n}function lx(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury żwiru");t.fillStyle="#a79f8e",t.fillRect(0,0,256,256);const e=Jn(611);for(let i=0;i<6500;i+=1){const r=Math.floor(105+e()*105);t.fillStyle=`rgba(${r}, ${r-5}, ${r-14}, ${.25+e()*.35})`;const o=1+(i%4===0?1:0);t.fillRect(Math.floor(e()*256),Math.floor(e()*256),o,o)}const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.colorSpace=Jt,n}function hx(){const s=document.createElement("canvas");s.width=1024,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć banera startowego");t.fillStyle="#172554",t.fillRect(0,0,1024,128),t.strokeStyle="#f59e0b",t.lineWidth=10,t.strokeRect(5,5,1014,118),t.fillStyle="#f8fafc",t.font="bold 72px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("START  •  META",512,67);const e=new de(s);return e.colorSpace=Jt,e}function ux(){const s=document.createElement("canvas");s.width=1024,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tablicy pit lane");t.fillStyle="#162b46",t.fillRect(0,0,1024,128),t.fillStyle="#f4b942",t.fillRect(0,0,1024,10),t.fillRect(0,118,1024,10),t.fillStyle="#f8fafc";const e="PIT LANE  •  RACE CONTROL",n=s.width-48;t.font="bold 58px sans-serif";const i=t.measureText(e).width;i>n&&(t.font=`bold ${Math.floor(58*n/i)}px sans-serif`),t.textAlign="center",t.textBaseline="middle",t.fillText(e,s.width/2,66,n);const r=new de(s);return r.colorSpace=Jt,r}function dx(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć znaku zakrętu");t.fillStyle="#075985",t.fillRect(0,0,256,128),t.strokeStyle="#f8fafc",t.lineWidth=18,t.lineCap="round";for(const n of[58,128,198])t.beginPath(),t.moveTo(n-22,25),t.lineTo(n+12,64),t.lineTo(n-22,103),t.stroke();const e=new de(s);return e.colorSpace=Jt,e}function Cr(s,t,e){const n=Math.sin(s*127.1+t*311.7+e*17.17)*43758.5453123;return n-Math.floor(n)}function lu(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=s-n,o=t-i,a=r*r*(3-2*r),c=o*o*(3-2*o),l=Cr(n,i,e),h=Cr(n+1,i,e),d=Cr(n,i+1,e),f=Cr(n+1,i+1,e);return zt.lerp(zt.lerp(l,h,a),zt.lerp(d,f,a),c)}function Go(s,t,e){let n=0,i=.5,r=1,o=0;for(let a=0;a<5;a+=1)n+=lu(s*r,t*r,e+a*13)*i,o+=i,i*=.5,r*=2.03;return n/o}function fx(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury skały");t.fillStyle="#dedede",t.fillRect(0,0,512,512);const e=Jn(733);for(let i=0;i<18e3;i+=1){const r=Math.floor(145+e()*95);t.fillStyle=`rgba(${r}, ${r}, ${r}, ${.08+e()*.18})`;const o=e()>.94?3:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),o,o+1)}t.lineCap="round";for(let i=0;i<90;i+=1){const r=e()*512,o=e()*512;t.strokeStyle=`rgba(70, 70, 70, ${.04+e()*.08})`,t.lineWidth=.5+e()*1.5,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*35,o+10+e()*45),t.stroke()}const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.anisotropy=8,n.colorSpace=Jt,n}class px{constructor(t,e){B(this,"curve");B(this,"length");B(this,"group",new He);B(this,"overpass",{highU:0,lowU:0,verticalClearance:0});B(this,"samples",[]);B(this,"distanceGrid",new Map);B(this,"distanceCellSize",64);B(this,"lowSamples",[]);B(this,"elevatedSamples",[]);B(this,"exclusionZones",[]);B(this,"cornerSigns",[]);B(this,"vegetation",null);B(this,"grass",null);B(this,"innerGroundGeometry",null);this.renderer=e;const n=sx.map(([i,r],o)=>{let a=.22+.12*Math.sin(o*1.7);return o===rx&&(a=.22),o===Ss&&(a=9.5),(o===Ss-1||o===Ss+1)&&(a=5.4),(o===Ss-2||o===Ss+2)&&(a=.65),new w(i,a,r)});this.curve=new ec(n,!0,"centripetal"),this.curve.arcLengthDivisions=6e3,this.length=this.curve.getLength();for(let i=0;i<Hl;i+=1){const r=this.curve.getPointAt(i/Hl);this.samples.push(r),r.y<ix?this.lowSamples.push(r):this.elevatedSamples.push(r)}for(const i of this.samples){const r=`${Math.floor(i.x/this.distanceCellSize)},${Math.floor(i.z/this.distanceCellSize)}`,o=this.distanceGrid.get(r);o?o.push(i):this.distanceGrid.set(r,[i])}this.findOverpass(),this.buildGround(),this.buildRoad(),this.buildRoadSides(),this.buildTrackDetails(),this.buildLandmarks(),this.buildBridgeSupports(),this.buildScenery(),t.add(this.group)}positionAt(t,e=0,n=0){const i=Ar(t),r=this.curve.getPointAt(i),o=this.curve.getTangentAt(i).normalize(),a=new w(-o.z,0,o.x).normalize();return r.addScaledVector(a,e),r.y+=n,r}tangentAt(t){return this.curve.getTangentAt(Ar(t)).normalize()}groundHeightAt(t,e){return this.terrainHeightAt(t,e)}sceneryGroundHeightAt(t,e){const n=this.innerGroundGeometry;if(!n)return this.terrainHeightAt(t,e);const i=n.getAttribute("position"),r=220,o=1600,a=zt.clamp((t/o+.5)*r,0,r-1e-5),c=zt.clamp((e/o+.5)*r,0,r-1e-5),l=Math.floor(a),h=Math.floor(c),d=a-l,f=c-h,u=r+1,p=h*u+l,v=p+1,g=p+u,m=g+1,M=i.getY(p),_=i.getY(v),x=i.getY(g),E=i.getY(m);return d+f<=1?M+d*(_-M)+f*(x-M):(1-f)*_+(1-d)*x+(d+f-1)*E}roadSurfaceHeightAt(t,e,n=Number.POSITIVE_INFINITY){let i=Number.POSITIVE_INFINITY,r=null;for(const o of this.samples){if(o.y>n+.35)continue;const a=o.x-t,c=o.z-e,l=a*a+c*c;l<i&&l<=(Kt/2)**2&&(i=l,r=o.y+ui)}return r}deltaU(t,e){let n=t-e;return n>.5&&(n-=1),n<-.5&&(n+=1),n}updateVegetation(t,e){var n,i;(n=this.vegetation)==null||n.update(t,e),(i=this.grass)==null||i.update(t,e)}updateSignOcclusion(t,e){const n=new w().subVectors(e,t),i=n.lengthSq();if(i<.001)return;const r=new w,o=new w;for(const a of this.cornerSigns){r.subVectors(a.center,t);const c=r.dot(n)/i;if(c<=0||c>=1){a.group.visible=!0;continue}o.copy(t).addScaledVector(n,c),a.group.visible=o.distanceTo(a.center)>1.8}}findOverpass(){const t=this.samples.map((o,a)=>({point:o,u:a/this.samples.length})).filter(({point:o})=>Math.hypot(o.x,o.z)<15);let e=Number.POSITIVE_INFINITY,n=0,i=0,r=0;for(let o=0;o<t.length;o+=1)for(let a=o+1;a<t.length;a+=1){const c=t[o],l=t[a];if(Math.abs(this.deltaU(c.u,l.u))<.1)continue;const h=Math.abs(c.point.y-l.point.y);if(h<4)continue;const d=Math.hypot(c.point.x-l.point.x,c.point.z-l.point.z);d<e&&(e=d,n=c.point.y>l.point.y?c.u:l.u,i=c.point.y>l.point.y?l.u:c.u,r=h)}r>0&&(this.overpass.highU=n,this.overpass.lowU=i,this.overpass.verticalClearance=r)}naturalTerrainHeightAt(t,e){const n=Math.sin(t*.011+e*.007)*3.6+Math.cos(e*.017-t*.005)*2.1+Math.sin((t+e)*.027)*.72,i=Math.sin(t*.0032+e*.0021)*5.4+Math.cos(e*.0027-t*.0018)*3.2,r=Math.sin(t*.21+e*.17)*.28+Math.cos(t*.31-e*.27)*.16+Math.sin(t*.083+e*.061)*.1;return-.32+n+i+r}terrainHeightAt(t,e){const n=this.naturalTerrainHeightAt(t,e);let i=Number.POSITIVE_INFINITY,r=0;for(const f of this.lowSamples){const u=f.x-t,p=f.z-e,v=u*u+p*p;v<i&&(i=v,r=f.y)}const o=Math.sqrt(i),a=Kt/2+3;let c=n;if(o<=a+45){const f=zt.clamp((o-a)/45,0,1);c=zt.lerp(r-.2,n,f)}let l=Number.POSITIVE_INFINITY,h=0;for(const f of this.elevatedSamples){const u=f.x-t,p=f.z-e,v=u*u+p*p;v<l&&(l=v,h=f.y)}const d=Math.sqrt(l);if(d<=a+45){const f=zt.clamp((d-a)/45,0,1),u=h-2.8;c=Math.min(c,zt.lerp(u,n,f))}return c}distanceToTrack(t,e){const n=Math.floor(t/this.distanceCellSize),i=Math.floor(e/this.distanceCellSize);let r=Number.POSITIVE_INFINITY;for(let o=-1;o<=1;o+=1)for(let a=-1;a<=1;a+=1){const c=this.distanceGrid.get(`${n+o},${i+a}`);if(c)for(const l of c){const h=l.x-t,d=l.z-e;r=Math.min(r,h*h+d*d)}}if(r<this.distanceCellSize*this.distanceCellSize)return Math.sqrt(r);for(const o of this.samples){const a=o.x-t,c=o.z-e;r=Math.min(r,a*a+c*c)}return Math.sqrt(r)}curvatureAt(t){const e=this.tangentAt(t-.002),n=this.tangentAt(t+.002),i=Math.atan2(e.x,e.z),r=Math.atan2(n.x,n.z);return Math.abs(ox(r-i))}buildGround(){const t=cx(),e=new Na({vertexColors:!0,map:t,bumpMap:t,bumpScale:.16,side:Gt});e.onBeforeCompile=E=>{E.vertexShader=`varying vec3 vGroundWorld;
${E.vertexShader}`,E.vertexShader=E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGroundWorld = (modelMatrix * vec4(position, 1.0)).xyz;`),E.fragmentShader=`varying vec3 vGroundWorld;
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
${E.fragmentShader}`,E.fragmentShader=E.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float groundDistance = distance(cameraPosition, vGroundWorld);
        float groundDetailFade = 1.0 - smoothstep(35.0, 180.0, groundDistance);
        float groundBroad = groundNoise(vGroundWorld.xz * 0.32) - 0.5;
        float groundMedium = groundNoise(vGroundWorld.xz * 3.1) - 0.5;
        float groundFine = groundNoise(vGroundWorld.xz * 31.0) - 0.5;
        float groundMicro = groundNoise(vGroundWorld.xz * 117.0) - 0.5;
        float groundDetail = groundBroad * 0.20 + (groundMedium * 0.16 + groundFine * 0.13 + groundMicro * 0.07) * groundDetailFade;
        diffuseColor.rgb *= 1.0 + groundDetail;
        float dryPatch = smoothstep(0.57, 0.78, groundNoise(vGroundWorld.xz * 0.19));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.10, 1.02, 0.80), dryPatch * 0.22);`)},e.customProgramCacheKey=()=>"procedural-ground-detail-v1";const n=new vt,i=(E,b,T)=>{const C=Math.sin(b*.031)+Math.cos(T*.043)+Math.sin((b+T)*.017),S=Math.sin(b*.11+T*.07)*Math.cos(T*.09-b*.04),y=Math.sin(b*.37+T*.29)*Math.cos(T*.41-b*.23),I=Math.sin(b*1.17+T*.83)*Math.cos(T*1.31-b*.97),z=.88+C*.045+S*.035+y*.025+I*.012;n.setRGB(zt.clamp(z*(.96+S*.04),.65,1),zt.clamp(z*(1.02-S*.03),.65,1),zt.clamp(z*(.9-S*.02),.65,1)),E.push(n.r,n.g,n.b)},r=220,o=1600,a=[],c=[],l=[],h=[];for(let E=0;E<=r;E+=1){const b=(E/r-.5)*o;for(let T=0;T<=r;T+=1){const C=(T/r-.5)*o;a.push(C,this.terrainHeightAt(C,b),b),c.push(C/5,b/5),i(l,C,b)}}for(let E=0;E<r;E+=1)for(let b=0;b<r;b+=1){const T=E*(r+1)+b,C=T+1,S=T+r+1,y=S+1;h.push(T,S,C,C,S,y)}const d=new ee;d.setAttribute("position",new lt(a,3)),d.setAttribute("uv",new lt(c,2)),d.setAttribute("color",new lt(l,3)),d.setIndex(h),d.computeVertexNormals(),this.innerGroundGeometry=d;const f=new ht(d,e);f.receiveShadow=!0,this.group.add(f);const u=48,p=192,v=[],g=[],m=[],M=[];for(let E=0;E<=u;E+=1){const b=760+E/u*(nx-760);for(let T=0;T<p;T+=1){const C=T/p*Math.PI*2,S=Math.cos(C)*b,y=Math.sin(C)*b;v.push(S,this.terrainHeightAt(S,y)-.04,y),g.push(S/5,y/5),i(m,S,y)}}for(let E=0;E<u;E+=1)for(let b=0;b<p;b+=1){const T=(b+1)%p,C=E*p+b,S=E*p+T,y=(E+1)*p+b,I=(E+1)*p+T;M.push(C,S,y,S,I,y)}const _=new ee;_.setAttribute("position",new lt(v,3)),_.setAttribute("uv",new lt(g,2)),_.setAttribute("color",new lt(m,3)),_.setIndex(M),_.computeVertexNormals();const x=new ht(_,e);x.receiveShadow=!0,this.group.add(x)}buildRibbon(t,e,n,i,r=!1){const o=[],a=[],c=[];for(let d=0;d<=Bi;d+=1){const f=d/Bi,u=this.curve.getPointAt(f),p=this.curve.getTangentAt(f).normalize(),v=new w(-p.z,0,p.x).normalize(),g=u.clone().addScaledVector(v,t),m=g.clone().addScaledVector(v,e/2),M=g.clone().addScaledVector(v,-e/2);o.push(m.x,m.y+n,m.z,M.x,M.y+n,M.z);const _=f*this.length/7;if(a.push(0,_,1,_),d<Bi){const x=d*2,E=x+1,b=x+2,T=x+3;c.push(x,b,E,E,b,T)}}const l=new ee;l.setAttribute("position",new lt(o,3)),l.setAttribute("uv",new lt(a,2)),l.setIndex(c),l.computeVertexNormals();const h=new ht(l,i);return h.receiveShadow=!0,h.castShadow=r,this.group.add(h),h}buildRibbonPatch(t,e,n,i,r,o){const c=[],l=[],h=[];for(let u=0;u<=18;u+=1){const p=zt.lerp(t,e,u/18),v=this.curve.getPointAt(Ar(p)),g=this.tangentAt(p),m=new w(-g.z,0,g.x).normalize(),M=v.clone().addScaledVector(m,n),_=M.clone().addScaledVector(m,i/2),x=M.clone().addScaledVector(m,-i/2);if(c.push(_.x,_.y+r,_.z,x.x,x.y+r,x.z),l.push(0,u/18*3,1,u/18*3),u<18){const E=u*2;h.push(E,E+2,E+1,E+1,E+2,E+3)}}const d=new ee;d.setAttribute("position",new lt(c,3)),d.setAttribute("uv",new lt(l,2)),d.setIndex(h),d.computeVertexNormals();const f=new ht(d,o);f.receiveShadow=!0,this.group.add(f)}buildRoad(){const t=ax(),e=new Et({color:13158600,map:t,bumpMap:t,bumpScale:.018,roughness:.88,metalness:.02});this.buildRibbon(0,Kt,ui,e,!0);const n=new Et({color:15265264,roughness:.72});this.buildRibbon(Kt/2-.28,.16,.055,n),this.buildRibbon(-Kt/2+.28,.16,.055,n);const i=Ho(),r=new Et({color:10134184,map:i,bumpMap:i,bumpScale:.025,emissive:4936796,emissiveIntensity:.32,roughness:.92,side:Gt});this.buildRibbon(0,Kt+.5,-.42,r,!0);const o=new Et({color:9147031,map:i,bumpMap:i,bumpScale:.02,roughness:.9,side:Gt});this.buildRibbon(-4,.35,-.5,o,!0),this.buildRibbon(4,.35,-.5,o,!0)}buildRoadSides(){const t=new Et({color:5857642,roughness:.9,side:Gt});for(const e of[-1,1]){const n=[],i=[];for(let a=0;a<=Bi;a+=1){const c=a/Bi,l=this.curve.getPointAt(c),h=this.curve.getTangentAt(c).normalize(),d=new w(-h.z,0,h.x).normalize(),f=l.clone().addScaledVector(d,e*(Kt/2+.05)),u=this.terrainHeightAt(f.x,f.z),v=l.y-u>1.1?f.y-.58:Math.min(f.y-.08,u+.02);if(n.push(f.x,f.y+.02,f.z,f.x,v,f.z),a<Bi){const g=a*2;i.push(g,g+1,g+2,g+1,g+3,g+2)}}const r=new ee;r.setAttribute("position",new lt(n,3)),r.setIndex(i),r.computeVertexNormals();const o=new ht(r,t);o.receiveShadow=!0,o.castShadow=!0,this.group.add(o)}this.buildBridgeRailings()}addInstanced(t,e,n,i=!0){if(n.length===0)return;const r=new $n(t,e,n.length);n.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.castShadow=i,r.receiveShadow=!0,r.computeBoundingSphere(),this.group.add(r)}buildRunoff(){const t=new Et({map:lx(),roughness:1,side:Gt}),e=new Et({color:8750721,roughness:.95,side:Gt});[.07,.16,.31,.43,.57,.68,.82,.93].forEach((i,r)=>{if(this.curvatureAt(i)<.025||this.curve.getPointAt(i).y>1)return;this.tangentAt(i);const a=this.tangentAt(i-.003),c=this.tangentAt(i+.003),h=a.x*c.z-a.z*c.x>0?1:-1,d=13/this.length;this.buildRunoffPatch(i-d,i+d,h,r%3===0?e:t)})}buildTrackDetails(){this.buildCurbs(),this.buildRoadWear(),this.buildRunoff(),this.buildStartLine(),this.buildStartGate(),this.buildCornerSigns()}buildRunoffPatch(t,e,n,i){const a=[],c=[],l=[];for(let f=0;f<=28;f+=1){const u=f/28,p=zt.lerp(t,e,u),v=this.curve.getPointAt(Ar(p)),g=this.tangentAt(p),m=new w(-g.z,0,g.x).normalize(),M=Math.pow(Math.sin(Math.PI*u),.55),_=lu(u*8,n*3.7,81)-.5,x=n*(Kt/2+.16),E=n*(Kt/2+.16+M*(5.2+_*2.4));for(let b=0;b<=4;b+=1){const T=b/4,C=zt.lerp(x,E,T),S=v.x+m.x*C,y=v.z+m.z*C,I=this.terrainHeightAt(S,y),z=zt.lerp(v.y+.012,I+.025,T*M);a.push(S,z,y),c.push(T,u*3)}if(f<28){const b=f*5,T=b+4+1;for(let C=0;C<4;C+=1)l.push(b+C,T+C,b+C+1,b+C+1,T+C,T+C+1)}}const h=new ee;h.setAttribute("position",new lt(a,3)),h.setAttribute("uv",new lt(c,2)),h.setIndex(l),h.computeVertexNormals();const d=new ht(h,i);d.receiveShadow=!0,this.group.add(d)}buildRoadWear(){const t=new Ce({map:Gl(),transparent:!0,opacity:.48,depthWrite:!1,side:Gt});[.055,.145,.275,.395,.515,.635,.765,.885].forEach((i,r)=>{const o=(5+r%3*5)/this.length;this.buildRibbonPatch(i-o,i+o,0,Kt-1.1,ui+.009,t)});const n=new Ce({map:Gl(),transparent:!0,opacity:.32,depthWrite:!1,side:Gt});for(const i of[.075,.29,.55,.79])for(let r=0;r<3;r+=1){const o=i+r*.0012;this.buildRibbonPatch(o-35e-5,o+35e-5,0,Kt-1.4,ui+.012,n)}}buildCurbs(){const t=[],e=[],n=[],i=Array.from({length:$e},(d,f)=>this.curvatureAt((f+.5)/$e)>=.018),r=new Array($e+1).fill(0),o=i.findIndex(d=>!d);if(o<0)r.fill(1);else{const d=Array.from({length:$e},(p,v)=>(o+1+v)%$e),f=d.map(p=>i[p]);let u=0;for(;u<$e;){for(;u<$e&&!f[u];)u+=1;if(u>=$e)break;const p=u;for(;u<$e&&f[u];)u+=1;const g=u-1-p+1;if(g===1){r[d[p]]=1,r[d[p+1]]=1;continue}const m=Math.min(3,Math.max(1,Math.floor(g/2)));for(let M=0;M<=g;M+=1){const _=Math.min(M,g-M),x=zt.clamp(_/m,0,1);r[d[p+M]]=x*x*(3-2*x)}}}r[$e]=r[0];for(const d of[-1,1]){const f=t.length/3;for(let u=0;u<=$e;u+=1){const p=u/$e,v=this.curve.getPointAt(p),g=this.tangentAt(p),m=new w(-g.z,0,g.x).normalize(),M=r[u],_=d*(Kt/2-.03),x=d*(Kt/2+.82),E=v.clone().addScaledVector(m,_),b=v.clone().addScaledVector(m,x),T=v.clone().addScaledVector(m,_);T.y=v.y+ui;const C=this.terrainHeightAt(E.x,E.z),S=this.terrainHeightAt(b.x,b.z),y=v.y-this.terrainHeightAt(v.x,v.z)>1.1,I=v.y+.075,z=y?v.y-.32:Math.min(v.y-.02,C+.01),O=y?v.y-.32:Math.min(v.y-.02,S+.01),V=T.clone().lerp(E,M),G=T.clone().lerp(b,M),H=zt.lerp(T.y,I,M),j=zt.lerp(T.y,z,M),Y=zt.lerp(T.y,O,M);t.push(V.x,H,V.z,G.x,H,G.z,G.x,Y,G.z,V.x,j,V.z)}for(let u=0;u<$e;u+=1){if(!i[u])continue;const p=f+u*4,v=p+4,g=u%2===0?e:n;g.push(p,p+1,v,p+1,v+1,v),g.push(p+1,p+2,v+1,p+2,v+2,v+1),g.push(p+3,p,v+3,p,v,v+3)}}const a=new ee;a.setAttribute("position",new lt(t,3)),a.setIndex([...e,...n]),a.addGroup(0,e.length,0),a.addGroup(e.length,n.length,1),a.computeVertexNormals();const c=new Et({color:13184821,roughness:.82,side:Gt}),l=new Et({color:15856365,roughness:.82,side:Gt}),h=new ht(a,[c,l]);h.receiveShadow=!0,this.group.add(h)}buildStartLine(){const t=this.curve.getPointAt(0),e=this.tangentAt(0),n=new w(-e.z,0,e.x).normalize(),i=10,r=Kt/i,o=[],a=[];for(let l=0;l<2;l+=1)for(let h=0;h<i;h+=1){const d=(h-(i-1)/2)*r,f=(l-.5)*.42,u=t.clone().addScaledVector(n,d).addScaledVector(e,f),p=Gn(u,e,0,.065,new w(r,.035,.42));((l+h)%2===0?a:o).push(p)}const c=new te(1,1,1);this.addInstanced(c,new Et({color:15856365,roughness:.8}),a,!1),this.addInstanced(c,new Et({color:1513757,roughness:.8}),o,!1)}buildStartGate(){const t=this.curve.getPointAt(0),e=this.tangentAt(0);new w(-e.z,0,e.x).normalize();const n=new Et({color:2438731,roughness:.58,metalness:.25}),i=new Et({color:15047203,roughness:.5,metalness:.15}),r=[];for(const c of[-1,1])r.push(Gn(t,e,c*(Kt/2+1.4),3,new w(.65,6,.65)));const o=new te(1,1,1);this.addInstanced(o,n,r),this.addInstanced(o,n,[Gn(t,e,0,6.2,new w(Kt+4,.55,.65))]),this.addInstanced(o,i,[Gn(t,e,0,5.55,new w(Kt+2,1.35,.28))]);const a=new Ce({map:hx(),side:Gt});for(const c of[-1,1]){const l=new ht(new we(Kt+1.6,1.15),a);l.position.copy(t).addScaledVector(e,c*.16),l.position.y=t.y+5.55,l.rotation.y=Math.atan2(e.x,e.z)+(c<0?Math.PI:0),this.group.add(l)}}buildCornerSigns(){const t=[];for(let a=0;a<160;a+=1){const c=a/160;t.push({u:c,value:this.curvatureAt(c)})}t.sort((a,c)=>c.value-a.value);const e=[];for(const a of t)if(a.value<.035||(e.every(c=>Math.abs(this.deltaU(c,a.u))>.045)&&e.push(a.u),e.length>=9))break;const n=new te(.18,2.7,.18),i=new te(2.5,1.15,.18),r=new Et({color:3359061,roughness:.8}),o=new Et({map:dx(),roughness:.65,side:Gt});for(const a of e){const c=this.curve.getPointAt(a),l=this.tangentAt(a),h=new w(-l.z,0,l.x).normalize(),d=this.tangentAt(a-.003),f=this.tangentAt(a+.003),p=d.x*f.z-d.z*f.x>0?-1:1,v=c.clone().addScaledVector(h,p*(Kt/2+3.2));v.y=c.y;const g=new He;g.position.copy(v),g.rotation.order="YXZ",g.rotation.y=Math.atan2(l.x,l.z),g.rotation.x=-Math.asin(zt.clamp(l.y,-1,1));const m=new ht(n,r);m.position.y=1.35;const M=new ht(i,o);M.position.y=2.75;for(const _ of[m,M])_.castShadow=!0,_.receiveShadow=!0,g.add(_);this.group.add(g),this.cornerSigns.push({group:g,center:v.clone().add(new w(0,2.2,0))})}}buildPitLane(){const n=[],i=[],r=[];for(let l=0;l<=36;l+=1){const h=l/36,d=h*.06,f=this.curve.getPointAt(d),u=this.tangentAt(d),p=new w(-u.z,0,u.x).normalize();for(let v=0;v<=4;v+=1){const g=v/4,m=15+(g-.5)*8,M=f.x+p.x*m,_=f.z+p.z*m;n.push(M,this.terrainHeightAt(M,_)+.035,_),i.push(g*2,h*8)}if(l<36){const v=l*5,g=v+4+1;for(let m=0;m<4;m+=1)r.push(v+m,g+m,v+m+1,v+m+1,g+m,g+m+1)}}const o=new ee;o.setAttribute("position",new lt(n,3)),o.setAttribute("uv",new lt(i,2)),o.setIndex(r),o.computeVertexNormals();const a=new Et({color:10921632,map:Ho(),roughness:.96,side:Gt}),c=new ht(o,a);c.receiveShadow=!0,this.group.add(c)}buildLandmarks(){this.buildPitLane();const t=new te(1,1,1),e=new Et({color:10988976,roughness:.9}),n=new Et({color:3359053,roughness:.72,metalness:.15}),i=new Et({color:9422296,roughness:.22,metalness:.35}),r=new Et({color:14251782,roughness:.65}),o=[12138038,15198692,14256936].map(_=>new Et({color:_,roughness:.8})),a=[],c=[],l=[],h=[],d=[[],[],[]],f=[],u=(_,x,E,b,T,C,S,y,I=0)=>{const z=Hi(new w(E,b,T),0,new w(C,S,y),0,I);x.push(_.matrixWorld.clone().multiply(z))},p=(_,x,E)=>{const b=this.curve.getPointAt(_),T=this.tangentAt(_),C=new w(-T.z,0,T.x).normalize(),S=new He;return S.position.copy(b).addScaledVector(C,x*E),S.position.y=this.groundHeightAt(S.position.x,S.position.z),S.rotation.y=Math.atan2(T.x,T.z),S.updateMatrixWorld(!0),this.exclusionZones.push({x:S.position.x,z:S.position.z,radius:E+22}),S},v=p(.02,1,25);u(v,a,0,.25,0,12,.5,44),u(v,a,0,2.5,0,12,4.5,42),u(v,c,0,5,0,13,.35,44);for(const _ of[-1,1]){u(v,h,_*6.15,4.35,0,.12,.35,42);for(let x=0;x<6;x+=1){const E=(x-2.5)*6.5;u(v,c,_*6.08,1.65,E,.14,2.7,5.2),u(v,l,_*6.16,3.85,E,.12,1,5.2)}}u(v,a,-13,.65,0,.5,1.3,44),u(v,h,-13,1.35,0,.58,.12,44),u(v,a,0,5.28,0,13.4,.28,45),u(v,h,0,5.48,0,13.7,.12,45);for(const _ of[-1,1])for(let x=0;x<6;x+=1){const E=(x-2.5)*6.5;u(v,a,_*6.28,1.55,E-2.65,.22,3.1,.22),u(v,a,_*6.28,1.55,E+2.65,.22,3.1,.22),u(v,l,_*6.24,2,E,.14,2.1,4.8),u(v,c,_*6.34,.55,E,.16,.75,5),u(v,h,_*6.36,3.15,E,.18,.14,5.25)}u(v,a,-7.1,3.45,0,2,.18,44),u(v,c,-7.8,1.7,0,.14,3.4,44);for(let _=-20;_<=20;_+=4)u(v,c,-10,1.1,_,.12,2.2,.12),u(v,c,-10,1.85,_+2,.1,.1,4);for(const _ of[-18,18])u(v,c,-8.5,4,_,.18,8,.18),u(v,l,-8.5,8.05,_,.65,.3,.65);const g=new ht(new we(10,1.25),new Ce({map:ux(),side:Gt}));g.position.set(6.38,4.3,0),g.rotation.y=Math.PI/2,v.add(g),this.group.add(v);const m=p(.88,-1,21);for(let _=0;_<4;_+=1){u(m,a,_*1.45,(.48+_*.42)/2,0,2.1,.48+_*.42,25);for(let x=0;x<12;x+=1)u(m,d[(_+x)%3],_*1.45,.62+_*.42,(x-5.5)*1.8,1.25,.18,.7),(_+x)%3!==0&&u(m,f,_*1.45,1.18+_*.42,(x-5.5)*1.8,.45,.8,.35)}u(m,c,2.2,5.1,0,9.5,.35,27,-.08);for(const _ of[-11,11])for(const x of[-3.5,4.5])u(m,c,x,2.55,_,.22,5.1,.22);const M=p(.47,1,17);u(M,a,0,1.4,0,4.5,2.8,5.5),u(M,l,-2.28,1.8,0,.12,1,3.8),u(M,c,0,2.95,0,5.2,.3,6.2),this.addInstanced(t,e,a),this.addInstanced(t,n,c),this.addInstanced(t,i,l),this.addInstanced(t,r,h),o.forEach((_,x)=>this.addInstanced(t,_,d[x])),this.addInstanced(t,new Et({color:8145466,roughness:.9}),f),this.buildTireBarriers(),this.buildFlags()}buildTireBarriers(){const t=new _n(.58,.2,8,18);t.rotateX(Math.PI/2);const e=[new Et({color:2106410,roughness:.95}),new Et({color:11087410,roughness:.88}),new Et({color:15264228,roughness:.88})],n=[[],[],[]];[.07,.16,.31,.43,.57,.68,.82,.93].forEach((r,o)=>{if(this.curvatureAt(r)<.02)return;const a=this.curve.getPointAt(r),c=this.tangentAt(r),l=new w(-c.z,0,c.x).normalize();for(const h of[-1,1]){const d=a.clone().addScaledVector(l,h*(Kt/2+2.6)),f=this.groundHeightAt(d.x,d.z);for(let u=0;u<3;u+=1){const p=new ve;p.position.set(d.x,f+.2+u*.38,d.z),p.rotation.y=Math.atan2(c.x,c.z),p.updateMatrix(),n[(o+u)%3].push(p.matrix.clone())}}}),e.forEach((r,o)=>this.addInstanced(t,r,n[o]))}buildFlags(){const t=new Et({color:13358561,metalness:.65,roughness:.3}),e=[12138038,15856365,14256936].map(o=>new Et({color:o,side:Gt,roughness:.75})),n=this.curve.getPointAt(0),i=this.tangentAt(0),r=new w(-i.z,0,i.x).normalize();for(const o of[-1,1]){const a=new ht(new ye(.07,.09,3.2,8),t);a.position.copy(n).addScaledVector(r,o*(Kt/2+1.4)),a.position.y=n.y+7.4,this.group.add(a);const c=new ht(new we(1.5,.85),e[o<0?0:2]);c.position.copy(a.position).addScaledVector(i,.78),c.position.y+=1.05,c.rotation.y=Math.atan2(i.x,i.z)+Math.PI/2,this.group.add(c)}}buildBridgeRailings(){const t=[],e=[];for(let o=0;o<360;o+=1){const a=o/360,c=this.curve.getPointAt(a),l=this.tangentAt(a),h=this.terrainHeightAt(c.x,c.z);if(!(c.y-h<1.5)){new w(-l.z,0,l.x).normalize();for(const d of[-1,1]){const f=d*(Kt/2+.38);t.push(Gn(c,l,f,.42,new w(.12,.84,.12))),e.push(Gn(c,l,f,.82,new w(.12,.12,this.length/360+.15)))}}}const i=new te(1,1,1),r=new Et({color:12107973,roughness:.65,metalness:.35});this.addInstanced(i,r,t),this.addInstanced(i,r,e)}buildBridgeSupports(){const t=[],e=[],n=[],i=this.samples.map((c,l)=>({u:l/this.samples.length,point:c})).filter((c,l)=>l%4===0);for(let c=0;c<64;c+=1){const l=c/64,h=this.curve.getPointAt(l),d=this.tangentAt(l),f=this.terrainHeightAt(h.x,h.z);if(h.y-f<2)continue;const u=new w(-d.z,0,d.x).normalize();for(const p of[-1,1]){const v=h.clone().addScaledVector(u,p*(Kt/2+1.5));if(i.some(({u:x,point:E})=>{if(Math.abs(this.deltaU(l,x))<.012)return!1;const b=v.x-E.x,T=v.z-E.z,C=b*b+T*T;return E.y<h.y-1.2?C<(Kt/2+3)**2:C<(Kt/2+1)**2&&Math.abs(E.y-h.y)<2}))continue;const m=this.terrainHeightAt(v.x,v.z),_=h.y-.48-m;_<.5||(t.push(Hi(new w(v.x,m+_/2,v.z),0,new w(1.1,_,1.1))),e.push(Hi(new w(v.x,m+.15,v.z),0,new w(1.8,.3,1.8))))}n.push(Gn(h,d,0,-.42,new w(Kt+2,.35,.55)))}for(let c=0;c<180;c+=1){const l=c/180,h=this.curve.getPointAt(l),d=this.tangentAt(l);h.y-this.terrainHeightAt(h.x,h.z)<1.5||n.push(Gn(h,d,0,-.52,new w(Kt+1,.22,.28)))}const r=new te(1,1,1),o=Ho(),a=new Et({color:8358030,map:o,bumpMap:o,bumpScale:.025,roughness:.92});this.addInstanced(r,a,t),this.addInstanced(r,a,e),this.addInstanced(r,a,n)}buildScenery(){const t=Jn(42),e=(l,h)=>this.exclusionZones.some(d=>Math.hypot(l-d.x,h-d.z)<d.radius);this.vegetation=new Ov(this.renderer,this,e),this.vegetation.buildTreesAndShrubs(),this.group.add(this.vegetation.group),this.grass=new Hv(this,e),this.grass.build(),this.group.add(this.grass.group);const n=new rc(1,0),i=new Et({color:7828845,roughness:1,flatShading:!0}),r=[];for(let l=0;l<120;l+=1){let h=0,d=0,f=!1;for(let m=0;m<100;m+=1){const M=t()*Math.PI*2,_=80+t()*650;if(h=Math.cos(M)*_,d=Math.sin(M)*_,this.distanceToTrack(h,d)>Kt/2+6&&!e(h,d)){f=!0;break}}if(!f)continue;const u=this.terrainHeightAt(h,d),p=.7+t()*1.8,v=.5+t()*1.2,g=.7+t()*1.8;r.push(Hi(new w(h,u+.45*v,d),t()*Math.PI*2,new w(p,v,g)))}this.addInstanced(n,i,r);const o=new ic(.12,.5,5),a=[14202942,10187440,15264228].map(l=>new Et({color:l,roughness:.85})),c=[[],[],[]];for(let l=0;l<240;l+=1){const h=t(),d=this.curve.getPointAt(h),f=this.tangentAt(h),u=new w(-f.z,0,f.x).normalize(),p=t()<.5?-1:1,v=Kt/2+5+t()*24,g=d.x+u.x*p*v,m=d.z+u.z*p*v;if(this.distanceToTrack(g,m)<Kt/2+4||e(g,m))continue;const M=this.terrainHeightAt(g,m),_=.7+t()*.8;c[l%3].push(Hi(new w(g,M+.25*_,m),t()*Math.PI*2,new w(_,_,_)))}a.forEach((l,h)=>this.addInstanced(o,l,c[h],!1)),this.buildMountainSystem(),this.buildClouds()}buildMountainSystem(){const t=new ex(this);t.build(),this.group.add(t.group)}buildMountainsLegacy(){const t=[{inner:780,outer:1120,base:4,peak:25,seed:2.2,snow:0,haze:.06},{inner:1050,outer:1700,base:30,peak:220,seed:5.7,snow:.58,haze:.08},{inner:1600,outer:2300,base:40,peak:280,seed:9.1,snow:.85,haze:.16}],e=new vt(12109006);t.forEach((n,i)=>{const a=[],c=[],l=[],h=[],d=new vt,f=new vt,u=new vt(14541794);for(let m=0;m<=24;m+=1){const M=m/24,_=zt.lerp(n.inner,n.outer,M);for(let x=0;x<=320;x+=1){const E=x/320*Math.PI*2,b=Math.cos(E)*_,T=Math.sin(E)*_,C=Go(Math.cos(E)*2.4+n.seed,Math.sin(E)*2.4+n.seed,n.seed+i*3),S=Go(b*.035,T*.035,n.seed+4),y=Go(Math.cos(E)*8+n.seed,Math.sin(E)*8+n.seed,n.seed+8),I=1-Math.abs(C*2-1),z=Math.pow(zt.clamp(C*1.35,0,1),1.6),V=Math.pow(Math.sin(Math.PI*M),.72)*(n.base+n.peak*(.06+z*.78+I*.12+S*.1+y*.08))*(.55+C*.75);a.push(b,this.naturalTerrainHeightAt(b,T)-.8+V,T),l.push(x/320*8,M*3);const G=zt.clamp(V/(n.base+n.peak),0,1);f.setHSL(.56+S*.035,.09,.27+G*.22),d.copy(f),G<.22&&d.lerp(new vt(5465163),(1-G/.22)*.65);const H=zt.smoothstep(G,.48,.8)*n.snow;d.lerp(u,H),d.lerp(e,n.haze+M*.05),c.push(d.r,d.g,d.b)}}for(let m=0;m<24;m+=1)for(let M=0;M<320;M+=1){const _=m*321+M,x=_+1,E=_+320+1,b=E+1;h.push(_,x,E,x,b,E)}const p=new ee;p.setAttribute("position",new lt(a,3)),p.setAttribute("color",new lt(c,3)),p.setAttribute("uv",new lt(l,2)),p.setIndex(h),p.computeVertexNormals();const v=new Na({vertexColors:!0,map:fx(),side:Gt}),g=new ht(p,v);g.receiveShadow=!1,this.group.add(g)})}buildClouds(){const t=Jn(731),e=new Hh({map:Rv(),transparent:!0,opacity:.38,depthWrite:!1,fog:!1});for(let n=0;n<14;n+=1){const i=n/14*Math.PI*2+t()*.25,r=450+t()*750,o=new Rg(e);o.position.set(Math.cos(i)*r,135+t()*85,Math.sin(i)*r),o.scale.set(120+t()*90,48+t()*32,1),this.group.add(o)}}}const mx=42,Wl=.45,gx=.9,vx=5,xx=1,Xl=ui+.025;function Fa(s){return(s%1+1)%1}function hu(s,t,e){return Math.max(t,Math.min(e,s))}function uu(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rr(s,t,e){return(t.x-s.x)*(e.y-s.y)-(t.y-s.y)*(e.x-s.x)}function Pr(s,t,e){return e.x>=Math.min(s.x,t.x)-1e-8&&e.x<=Math.max(s.x,t.x)+1e-8&&e.y>=Math.min(s.y,t.y)-1e-8&&e.y<=Math.max(s.y,t.y)+1e-8}function _x(s,t,e,n){const i=Rr(s,t,e),r=Rr(s,t,n),o=Rr(e,n,s),a=Rr(e,n,t);return!!((i>0&&r<0||i<0&&r>0)&&(o>0&&a<0||o<0&&a>0)||Math.abs(i)<1e-8&&Pr(s,t,e)||Math.abs(r)<1e-8&&Pr(s,t,n)||Math.abs(o)<1e-8&&Pr(e,n,s)||Math.abs(a)<1e-8&&Pr(e,n,t))}function Ir(s,t,e){const n=e.x-t.x,i=e.y-t.y,r=n*n+i*i;if(r<1e-12)return Math.hypot(s.x-t.x,s.y-t.y);const o=hu(((s.x-t.x)*n+(s.y-t.y)*i)/r,0,1);return Math.hypot(s.x-(t.x+n*o),s.y-(t.y+i*o))}function Mx(s,t,e,n){return _x(s,t,e,n)?0:Math.min(Ir(s,e,n),Ir(t,e,n),Ir(e,s,t),Ir(n,s,t))}function Yl(s,t){let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n,n+=1){const r=t[i],o=t[n];if(r.y>s.y!=o.y>s.y){const a=(o.x-r.x)*(s.y-r.y)/(o.y-r.y)+r.x;s.x<a&&(e=!e)}}return e}function yx(s,t,e,n){if(Yl(s,n)||Yl(t,n))return!0;for(let i=0,r=n.length-1;i<n.length;r=i,i+=1)if(Mx(s,t,n[r],n[i])<=e)return!0;return!1}function Sx(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury oleju");t.clearRect(0,0,256,256);const e=t.createRadialGradient(112,104,8,128,128,126);e.addColorStop(0,"rgba(55, 65, 78, 0.98)"),e.addColorStop(.55,"rgba(40, 50, 62, 0.96)"),e.addColorStop(1,"rgba(28, 36, 46, 0.90)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=uu(90210);for(let r=0;r<34;r+=1){const o=n()*256,a=n()*256;t.strokeStyle=`rgba(145, 177, 195, ${.025+n()*.075})`,t.lineWidth=1+n()*4,t.beginPath(),t.ellipse(o,a,8+n()*40,1+n()*5,n()*Math.PI,0,Math.PI*2),t.stroke()}const i=new de(s);return i.colorSpace=Jt,i}function wx(s,t,e,n){const r=[.42,.74,1],o=s.positionAt(t,e,Xl),a=s.tangentAt(t);a.y=0,a.normalize();const c=new w(-a.z,0,a.x).normalize(),l=[0,0,0],h=[.5,.5],d=[],f=[],p=uu(n)()*Math.PI*2,v=3.5,g=2.05,m=(_,x)=>{const E=1+.17*Math.sin(_*3+p)+.1*Math.sin(_*7-p*.7)+.055*Math.cos(_*11+p*1.4);return{x:Math.cos(_)*v*E*x+.22*x,y:Math.sin(_)*g*(1+.1*Math.cos(_*5+p))*x}};for(let _=0;_<r.length;_+=1){const x=r[_];for(let E=0;E<64;E+=1){const b=E/64*Math.PI*2,T=m(b,x),C=s.positionAt(Fa(t+T.x/s.length),e+T.y,Xl),S=new w(o.x+a.x*T.x+c.x*T.y,C.y,o.z+a.z*T.x+c.z*T.y);l.push(S.x-o.x,S.y-o.y,S.z-o.z),h.push(.5+.5*Math.cos(b)*x,.5+.5*Math.sin(b)*x),_===r.length-1&&f.push(T)}}for(let _=0;_<64;_+=1){const x=(_+1)%64;d.push(0,1+x,1+_)}for(let _=0;_<r.length-1;_+=1){const x=1+_*64,E=x+64;for(let b=0;b<64;b+=1){const T=(b+1)%64;d.push(x+b,x+T,E+b),d.push(x+T,E+T,E+b)}}const M=new ee;return M.setAttribute("position",new lt(l,3)),M.setAttribute("uv",new lt(h,2)),M.setIndex(d),M.computeVertexNormals(),M.computeBoundingSphere(),{geometry:M,outline:f,center:o}}class bx{constructor(t,e,n,i){B(this,"boxes",[]);B(this,"projectiles",[]);B(this,"hazards",[]);B(this,"transformStates",new Map);B(this,"oilTexture",Sx());this.scene=t,this.track=e,this.karts=n,this.onHit=i,this.createBoxes()}registerTransform(t){this.transformStates.set(t,{previousPosition:t.position.clone(),currentPosition:t.position.clone(),previousQuaternion:t.quaternion.clone(),currentQuaternion:t.quaternion.clone(),currentEuler:t.rotation.clone()})}beginTransform(t){const e=this.transformStates.get(t);e&&(e.previousPosition.copy(e.currentPosition),e.previousQuaternion.copy(e.currentQuaternion),t.rotation.copy(e.currentEuler))}endTransform(t){const e=this.transformStates.get(t);e&&(e.currentPosition.copy(t.position),e.currentQuaternion.copy(t.quaternion),e.currentEuler.copy(t.rotation))}previousPosition(t,e){const n=this.transformStates.get(t);return e.copy((n==null?void 0:n.previousPosition)??t.position)}interpolate(t){const e=zt.clamp(t,0,1);for(const[n,i]of this.transformStates)n.position.lerpVectors(i.previousPosition,i.currentPosition,e),n.quaternion.slerpQuaternions(i.previousQuaternion,i.currentQuaternion,e)}reset(){for(const t of this.projectiles)this.scene.remove(t.mesh),this.transformStates.delete(t.mesh),this.disposeMesh(t.mesh);for(const t of this.hazards)this.scene.remove(t.mesh),this.transformStates.delete(t.mesh),this.disposeMesh(t.mesh);this.projectiles.length=0,this.hazards.length=0;for(const t of this.boxes)t.active=!0,t.respawnIn=0,t.mesh.visible=!0,t.mesh.position.copy(this.track.positionAt(t.u,t.lane,1.15)),this.registerTransform(t.mesh);this.interpolate(1)}update(t,e){this.updateBoxes(t,e),this.updateProjectiles(t),this.updateHazards(t)}useItem(t){if(!t.item||t.finished||t.falling||t.fallen)return!1;const e=t.item;if(t.item=null,e==="shield")return t.shieldTime=5,!0;if(e==="projectile"){const f=new ht(new Ne(Wl,12,8),new Et({color:16486972,emissive:15357964,emissiveIntensity:1.2}));f.position.copy(this.track.positionAt(t.u,t.lane,.85)),this.registerTransform(f);const u=new fv(16486972,2,8);return f.add(u),this.scene.add(f),this.projectiles.push({mesh:f,u:t.u,lane:t.lane,owner:t,life:3.5}),!0}const n=Fa(t.u-vx/this.track.length),i=hu(t.lane,-Kt/2+2.5,Kt/2-2.5),r=1e3+t.id*97+this.hazards.length*31,{geometry:o,outline:a,center:c}=wx(this.track,n,i,r),l=new Ce({color:16777215,map:this.oilTexture,transparent:!1,opacity:1,depthWrite:!0,side:Gt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=new ht(o,l);h.position.copy(c),h.receiveShadow=!0,h.renderOrder=3;const d=new ht(o.clone(),new Yn({color:1120295,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.5,transparent:!0,opacity:.28,depthWrite:!1,side:Gt,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));return d.position.set(0,.003,0),d.receiveShadow=!0,d.renderOrder=4,h.add(d),this.registerTransform(h),this.scene.add(h),this.hazards.push({mesh:h,u:n,lane:i,owner:t,life:16,outline:a,contact:new Set}),!0}createBoxes(){const t=[[.055,-4],[.055,4],[.14,0],[.22,-4],[.22,4],[.3,0],[.38,-4],[.38,4],[.46,0],[.54,-4],[.54,4],[.62,0],[.7,-4],[.7,4],[.78,0],[.86,-4],[.86,4],[.94,0]],e=new te(1.7,1.7,1.7),n=new Et({color:16498468,emissive:9584654,emissiveIntensity:.35,transparent:!0,opacity:.82}),i=new Wh({color:16708551});for(const[r,o]of t){const a=new ht(e,n);a.position.copy(this.track.positionAt(r,o,1.15)),a.rotation.set(.2,.4,.1),this.registerTransform(a),a.add(new Dg(new Xg(e),i)),this.scene.add(a),this.boxes.push({mesh:a,u:r,lane:o,active:!0,respawnIn:0,phase:Math.random()*Math.PI*2})}}updateBoxes(t,e){for(const n of this.boxes){if(this.beginTransform(n.mesh),!n.active){n.respawnIn-=t,n.respawnIn<=0&&(n.active=!0,n.mesh.visible=!0,n.mesh.position.copy(this.track.positionAt(n.u,n.lane,1.15)),this.registerTransform(n.mesh)),this.endTransform(n.mesh);continue}n.mesh.rotation.y+=t*1.8,n.mesh.rotation.x=Math.sin(e*2+n.phase)*.15;const i=1.15+Math.sin(e*3+n.phase)*.18;n.mesh.position.copy(this.track.positionAt(n.u,n.lane,i));const r=this.previousPosition(n.mesh,new w);for(const o of this.karts)if(!(o.item||o.finished||o.falling||o.fallen)&&Fl(r,n.mesh.position,gx,o)){o.item=this.randomItem(),o.aiItemTimer=1.5+Math.random()*3,n.active=!1,n.respawnIn=5,n.mesh.visible=!1,this.registerTransform(n.mesh);break}this.endTransform(n.mesh)}}updateProjectiles(t){for(let e=this.projectiles.length-1;e>=0;e-=1){const n=this.projectiles[e];if(this.beginTransform(n.mesh),n.life-=t,n.life<=0){this.removeProjectile(e);continue}const i=this.previousPosition(n.mesh,new w);n.u=Fa(n.u+mx*t/this.track.length),n.mesh.position.copy(this.track.positionAt(n.u,n.lane,.85)),n.mesh.rotation.x+=t*8,n.mesh.rotation.y+=t*8;let r=!1;for(const o of this.karts)if(!(o===n.owner||o.finished||o.falling||o.fallen)&&Fl(i,n.mesh.position,Wl,o)){this.onHit(o,n.owner,"projectile"),r=!0;break}r?this.removeProjectile(e):this.endTransform(n.mesh)}}updateHazards(t){for(let e=this.hazards.length-1;e>=0;e-=1){const n=this.hazards[e];if(n.life-=t,n.life<=0){this.removeHazard(e);continue}const i=new Set;for(const r of this.karts)r===n.owner||r.finished||r.falling||r.fallen||this.isKartOverHazard(r,n)&&(i.add(r.id),!n.contact.has(r.id)&&(n.contact.add(r.id),this.onHit(r,n.owner,"hazard")));for(const r of n.contact)i.has(r)||n.contact.delete(r)}}isKartOverHazard(t,e){const n=this.track.positionAt(e.u,e.lane,0),i=this.track.tangentAt(e.u);i.y=0,i.normalize();const r=new w(-i.z,0,i.x).normalize(),o=t.getCollisionPosition(!0,new w),a=t.getCollisionPosition(!1,new w),c=t.getCollisionQuaternion(!0,new Pe),l=t.getCollisionQuaternion(!1,new Pe),h=(d,f)=>{const u=d.clone().sub(n);return u.y=0,f.x=u.dot(i),f.y=u.dot(r),f};for(const d of[-1.15,0,1.15]){const f=new w(0,0,d).applyQuaternion(c),u=new w(0,0,d).applyQuaternion(l),p=o.clone().add(f),v=a.clone().add(u);if(Math.abs((p.y+v.y)*.5-n.y)>2)continue;const g=h(p,{x:0,y:0}),m=h(v,{x:0,y:0});if(yx(g,m,xx,e.outline))return!0}return!1}randomItem(){const t=Math.random();return t<.45?"projectile":t<.8?"hazard":"shield"}removeProjectile(t){const e=this.projectiles[t];this.scene.remove(e.mesh),this.transformStates.delete(e.mesh),this.disposeMesh(e.mesh),this.projectiles.splice(t,1)}removeHazard(t){const e=this.hazards[t];this.scene.remove(e.mesh),this.transformStates.delete(e.mesh),this.disposeMesh(e.mesh),this.hazards.splice(t,1)}disposeMesh(t){t.traverse(e=>{if(!(e instanceof ht))return;e.geometry.dispose();const n=Array.isArray(e.material)?e.material:[e.material];for(const i of n)i.dispose()})}}const ws=new w;function sn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;ws.copy(t),ws[n]=0,ws.normalize();const l=.5*o/(o+a),h=1-ws.angleTo(s)/c;return Math.sign(ws[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Tx extends te{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new w,c=new w,l=new w(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,u=h.length/6,p=new w,v=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/u)){case 0:p.set(1,0,0),f[m+0]=sn(p,c,"z","y",r,n),f[m+1]=1-sn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-sn(p,c,"z","y",r,n),f[m+1]=1-sn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-sn(p,c,"x","z",r,t),f[m+1]=sn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[m+0]=1-sn(p,c,"x","z",r,t),f[m+1]=1-sn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[m+0]=1-sn(p,c,"x","y",r,t),f[m+1]=1-sn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=sn(p,c,"x","y",r,t),f[m+1]=1-sn(p,c,"y","x",r,e);break}}}class du{constructor(){B(this,"batches",new Map)}add(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const o=new Pe().setFromEuler(new on(i[0],i[1],i[2])),a=new re().compose(new w(...n),o,new w(...r));this.addMatrix(t,e,a)}addMatrix(t,e,n){const i=e.uuid,r=this.batches.get(i)??{material:e,parts:[]};r.parts.push({geometry:t,matrix:n.clone()}),this.batches.set(i,r)}finalize(){const t=new He;for(const{material:e,parts:n}of this.batches.values()){const i=n.map(({geometry:a,matrix:c})=>{const l=a.index?a.toNonIndexed():a.clone();l.applyMatrix4(c);for(const h of Object.keys(l.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&l.deleteAttribute(h);if(l.getAttribute("normal")||l.computeVertexNormals(),!l.getAttribute("uv")){const h=l.getAttribute("position").count;l.setAttribute("uv",new lt(new Float32Array(h*2),2))}return l}),r=cc(i,!1);for(const a of i)a.dispose();if(!r)continue;r.computeBoundingSphere();const o=new ht(r,e);o.castShadow=!e.transparent,o.receiveShadow=!0,t.add(o)}return t}}function ss(s,t){return Math.sign(s)*Math.pow(Math.abs(s),t)}function Ex(s,t=20,e){const n=[],i=[],r=[],o=s[0].z,a=s[s.length-1].z;for(let p=0;p<s.length;p+=1){const v=s[p],g=v.exponent??3.2,m=(v.bottom+v.top)/2,M=(v.top-v.bottom)/2;for(let _=0;_<t;_+=1){const x=_/t*Math.PI*2,E=v.width*ss(Math.cos(x),2/g),b=m+M*ss(Math.sin(x),2/g);n.push(E,b,v.z),i.push(_/t,(v.z-o)/(a-o))}}for(let p=0;p<s.length-1;p+=1){const v=(s[p].z+s[p+1].z)/2;for(let g=0;g<t;g+=1){const m=(g+1)%t;if(e&&v>e.startZ&&v<e.endZ){const b=(g+.5)/t*Math.PI*2-Math.PI/2;if(Math.abs(Math.atan2(Math.sin(b),Math.cos(b)))<e.halfAngle)continue}const M=p*t+g,_=p*t+m,x=(p+1)*t+g,E=(p+1)*t+m;r.push(M,_,x,_,E,x)}}const c=n.length/3,l=s[0];n.push(0,(l.bottom+l.top)/2,l.z),i.push(.5,.5);for(let p=0;p<t;p+=1)r.push(c,(p+1)%t,p);const h=n.length/3,d=s[s.length-1];n.push(0,(d.bottom+d.top)/2,d.z),i.push(.5,.5);const f=(s.length-1)*t;for(let p=0;p<t;p+=1)r.push(h,f+p,f+(p+1)%t);const u=new ee;return u.setAttribute("position",new lt(n,3)),u.setAttribute("uv",new lt(i,2)),u.setIndex(r),u.computeVertexNormals(),u}function Wo(s,t,e){const n=Ex(s,t,e),i=n.toNonIndexed();return n.dispose(),i.computeVertexNormals(),i}function kt(s,t,e,n=.06,i=2){return new Tx(s,t,e,i,n)}function bs(s,t,e){const n=new jr;n.moveTo(-t/2,0),n.quadraticCurveTo(0,e,t/2,0),n.quadraticCurveTo(0,-e*.38,-t/2,0);const i=new Xs(n,{depth:s,steps:1,bevelEnabled:!1,curveSegments:8});return i.rotateY(-Math.PI/2),i.translate(s/2,0,0),i}function ql(s,t){const e=new jr;e.moveTo(s[0][0],s[0][1]);for(const i of s.slice(1))e.lineTo(i[0],i[1]);e.closePath();const n=new Xs(e,{depth:t,steps:1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});return n.rotateY(-Math.PI/2),n.translate(t/2,0,0),n}function $l(s){const t=[],e=[],n=[],c=(h,d)=>{const f=.72*h*ss(Math.cos(d),.82),u=.25*h*ss(Math.sin(d),.82),p=Math.PI/2+f,v=Math.PI/2-u,g=Math.sin(v);let m=-s*Math.cos(p)*g*.94,M=s*Math.cos(v),_=s*Math.sin(p)*g*1.04;const x=Math.max(0,_/s),E=Math.max(0,-M/s),b=x*E;return m*=1-.08*x,M-=s*.14*b,_*=1+.3*b,[m,M,_]};t.push(...c(0,0)),e.push(.5,.5);for(let h=1;h<=8;h+=1){const d=h/8;for(let f=0;f<32;f+=1){const u=f/32*Math.PI*2;t.push(...c(d,u)),e.push(.5+.5*d*Math.cos(u),.5+.5*d*Math.sin(u))}}for(let h=0;h<32;h+=1)n.push(0,1+h,1+(h+1)%32);for(let h=1;h<8;h+=1){const d=1+(h-1)*32,f=1+h*32;for(let u=0;u<32;u+=1){const p=(u+1)%32;n.push(d+u,f+u,f+p),n.push(d+u,f+p,d+p)}}const l=new ee;return l.setAttribute("position",new lt(t,3)),l.setAttribute("uv",new lt(e,2)),l.setIndex(n),l.computeVertexNormals(),l}function Ax(s){const t=[];for(let i=0;i<64;i+=1){const r=i/64*Math.PI*2,o=.72*ss(Math.cos(r),.82),a=.25*ss(Math.sin(r),.82),c=Math.PI/2+o,l=Math.PI/2-a,h=Math.sin(l);let d=-s*Math.cos(c)*h*.94,f=s*Math.cos(l),u=s*Math.sin(c)*h*1.04;const p=Math.max(0,u/s),v=Math.max(0,-f/s),g=p*v;d*=1-.08*p,f-=s*.14*g,u*=1+.3*g,t.push([d,f,u])}return Ps(t,.005,!0,64)}function Cx(s){const t=new Ne(s,32,20),e=t.getAttribute("position");for(let n=0;n<e.count;n+=1){const i=e.getX(n),r=e.getY(n),o=e.getZ(n),a=Math.max(0,o/s),c=Math.max(0,-r/s),l=a*c;e.setXYZ(n,i*(1-.08*a)*(1-.04*l),r*(1-.04*c)-s*.14*l,o*(1+.3*l))}return t.computeVertexNormals(),t}function Be(s,t,e,n,i,r=8){const o=new w(...t),a=new w(...e),c=a.clone().sub(o),l=c.length(),h=new ye(n,n,l,r,1,!1),d=new Pe().setFromUnitVectors(new w(0,1,0),c.normalize()),f=new re().compose(o.add(a).multiplyScalar(.5),d,new w(1,1,1));s.addMatrix(h,i,f)}function Zl(s,t,e,n,i,r){const[o,a,c]=t,l=.035,h=.065;s.add(kt(e+l*2,l,h,.01,1),i,[o,a+n/2,c]),s.add(kt(e+l*2,l,h,.01,1),i,[o,a-n/2,c]),s.add(kt(l,n,h,.01,1),i,[o-e/2,a,c]),s.add(kt(l,n,h,.01,1),i,[o+e/2,a,c]),s.add(new we(e-.025,n-.025),r,[o,a,c-.018])}function Rx(s,t,e,n,i,r,o){const[a,c,l]=t,h=.032;s.add(kt(.04,h,e+h*2,.008,1),r,[a,c+n/2,l]),s.add(kt(.04,h,e+h*2,.008,1),r,[a,c-n/2,l]),s.add(kt(.04,n,h,.008,1),r,[a,c,l-e/2]),s.add(kt(.04,n,h,.008,1),r,[a,c,l+e/2]),s.add(new we(e-.02,n-.02),o,[a-i*.022,c,l],[0,i*Math.PI/2,0])}function Ps(s,t,e=!1,n=40){const i=new ec(s.map(r=>new w(...r)),e,"centripetal");return new oc(i,n,t,6,e)}const Is=[7,11,23,42];function eo(s,t){const e=[{base:t,secondary:16054267,accent:16756768,sponsor:"APEX",number:Is[0]},{base:t,secondary:16773590,accent:2106411,sponsor:"VOLT",number:Is[1]},{base:t,secondary:15267295,accent:12186730,sponsor:"NORD",number:Is[2]},{base:t,secondary:2106411,accent:16774358,sponsor:"NOVA",number:Is[3]}];return e[s]??e[0]}function Zn(s){return`#${s.toString(16).padStart(6,"0")}`}function Px(s,t){const e=eo(t,s),n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć malowania pojazdu");let r=1200+t*977;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);i.fillStyle=Zn(e.base),i.fillRect(0,0,512,512);const a=[[[34,58],[212,30],[438,64]],[[80,26],[300,70],[470,24]],[[20,70],[150,34],[390,70]],[[110,50],[260,24],[450,50]]];i.fillStyle=Zn(e.secondary);for(const[h,d]of a[t%4])i.fillRect(h,0,d,512);i.fillStyle=Zn(e.accent);for(const[h,d]of a[t%4])i.fillRect(h+d+8,0,8,512);i.fillRect(248,0,8,512),i.strokeStyle="rgba(10,18,25,0.28)",i.lineWidth=2;for(const h of[92,286,446])i.beginPath(),i.moveTo(0,h),i.lineTo(512,h+8),i.stroke();for(let h=24;h<512;h+=48)i.fillStyle="rgba(225,235,240,0.42)",i.beginPath(),i.arc(h,292,2.2,0,Math.PI*2),i.fill();for(let h=0;h<90;h+=1){i.strokeStyle=`rgba(235,240,235,${.025+o()*.05})`,i.lineWidth=.6+o();const d=o()*512,f=o()*512;i.beginPath(),i.moveTo(d,f),i.lineTo(d+8+o()*28,f+o()*3),i.stroke()}i.fillStyle="rgba(15,22,28,0.72)",i.font="bold 42px sans-serif",i.textAlign="center",i.fillText(e.sponsor,256,270),i.font="bold 15px sans-serif",i.fillText("PROCEDURAL RACING",256,294);const c=i.createLinearGradient(0,390,0,512);c.addColorStop(0,"rgba(60, 45, 30, 0)"),c.addColorStop(1,"rgba(65, 48, 32, 0.42)"),i.fillStyle=c,i.fillRect(0,390,512,122);for(let h=0;h<150;h+=1)i.fillStyle=`rgba(70, 52, 34, ${.025+o()*.1})`,i.fillRect(o()*512,405+o()*107,1+o()*5,1+o()*3);const l=new de(n);return l.colorSpace=Jt,l.anisotropy=8,l}function Ix(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć mapy nierówności");t.fillStyle="#808080",t.fillRect(0,0,256,256);let e=8128;for(let i=0;i<9e3;i+=1){e=e*1664525+1013904223>>>0;const r=105+e%55;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(e%256,(e>>>8)%256,1,1)}t.strokeStyle="#4c4c4c",t.lineWidth=2;for(const i of[52,128,204])t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+3),t.stroke();t.fillStyle="#c8c8c8";for(let i=18;i<256;i+=32)for(const r of[52,128,204])t.beginPath(),t.arc(i,r,2,0,Math.PI*2),t.fill();const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.repeat.set(2,3),n}function Lx(s,t){const e=eo(s,t),n=document.createElement("canvas");n.width=512,n.height=128;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć napisu sponsora");i.clearRect(0,0,512,128),i.fillStyle=Zn(e.secondary),i.font="bold 68px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e.sponsor,256,58),i.fillStyle=Zn(e.accent),i.font="bold 18px sans-serif",i.fillText("RACE SYSTEMS",256,105);const r=new de(n);return r.colorSpace=Jt,r.anisotropy=8,r}function Dx(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury brudu");t.clearRect(0,0,256,128);let e=4421;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296);for(let r=0;r<420;r+=1)t.fillStyle=`rgba(70, 52, 34, ${.025+n()*.12})`,t.beginPath(),t.ellipse(n()*256,35+n()*93,1+n()*8,1+n()*4,n()*Math.PI,0,Math.PI*2),t.fill();const i=new de(s);return i.colorSpace=Jt,i}function Ux(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury gumy");t.fillStyle="#1b1d20",t.fillRect(0,0,256,256);let e=991;for(let i=0;i<12e3;i+=1){e=e*1664525+1013904223>>>0;const r=20+e%24;t.fillStyle=`rgb(${r},${r+1},${r+2})`,t.fillRect(e%256,(e>>>8)%256,1,1)}t.strokeStyle="rgba(5,7,9,0.65)",t.lineWidth=3;for(let i=18;i<256;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+7),t.stroke();t.strokeStyle="rgba(105,110,112,0.16)",t.lineWidth=1;for(let i=22;i<256;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+7),t.stroke();const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.repeat.set(3,2),n.colorSpace=Jt,n.anisotropy=8,n}function Nx(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kombinezonu");t.fillStyle="#a0a0a0",t.fillRect(0,0,128,128);let e=771;for(let i=0;i<5e3;i+=1){e=e*1664525+1013904223>>>0;const r=125+e%70;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(e%128,(e>>>8)%128,1,1)}const n=new de(s);return n.wrapS=xe,n.wrapT=xe,n.repeat.set(3,3),n}function Fx(s,t){const e=eo(s,t),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć malowania kasku");i.fillStyle=Zn(e.secondary),i.fillRect(0,0,256,256),i.fillStyle=Zn(e.base),i.beginPath(),i.moveTo(0,40),i.lineTo(256,0),i.lineTo(256,62),i.lineTo(0,102),i.closePath(),i.fill(),i.fillStyle=Zn(e.accent),i.fillRect(0,154,256,18),i.fillStyle="rgba(20,28,36,0.75)",i.font="bold 24px sans-serif",i.textAlign="center",i.fillText(e.sponsor,128,210);const r=new de(n);return r.colorSpace=Jt,r.anisotropy=8,r}function zx(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć numeru pojazdu");e.clearRect(0,0,256,256),e.fillStyle="#f8fafc",e.beginPath(),e.arc(128,128,112,0,Math.PI*2),e.fill(),e.strokeStyle="#111827",e.lineWidth=10,e.stroke(),e.fillStyle="#111827",e.font="bold 154px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(Is[s]??s+1),128,137);const n=new de(t);return n.colorSpace=Jt,n.anisotropy=4,n}function Ox(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury carbon");t.fillStyle="#20262d",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let i=0;i<128;i+=8){const r=(i/8+n/8)%2===0;t.fillStyle=r?"#2b333c":"#171d24",t.fillRect(i,n,8,8),t.strokeStyle=r?"rgba(190,210,225,0.12)":"rgba(0,0,0,0.22)",t.lineWidth=1,t.beginPath(),t.moveTo(i+1,n+4),t.lineTo(i+7,n+4),t.stroke()}const e=new de(s);return e.wrapS=xe,e.wrapT=xe,e.repeat.set(5,5),e.colorSpace=Jt,e.anisotropy=4,e}function Bx(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć etykiety opony");t.clearRect(0,0,512,512),t.translate(256,256),t.fillStyle="#d9dee3",t.font="bold 29px sans-serif",t.textAlign="center",t.textBaseline="middle";const e="RACE  •  SLICK  •  RACE  •  SLICK  •  ";for(let i=0;i<8;i+=1)t.save(),t.rotate(i/8*Math.PI*2),t.translate(0,-190),t.fillText(e.slice(i*4,i*4+4),0,0),t.restore();t.strokeStyle="rgba(220,226,230,0.55)",t.lineWidth=3,t.beginPath(),t.arc(0,0,218,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,157,0,Math.PI*2),t.stroke();const n=new de(s);return n.colorSpace=Jt,n.anisotropy=8,n}function kx(s,t,e,n){const i=new du,r=t/2,o=[new tt(s*.58,-r),new tt(s*.86,-r),new tt(s*.96,-r+.025),new tt(s,-r+.075),new tt(s,r-.075),new tt(s*.96,r-.025),new tt(s*.86,r),new tt(s*.58,r)],a=new Jr(o,40);a.rotateZ(Math.PI/2),i.add(a,n.rubber);const c=new ye(s*.58,s*.58,t*.92,32,1,!0);c.rotateZ(Math.PI/2),i.add(c,n.darkMetal);const l=e*(r+.012),h=new _n(s*.58,.012,8,40);h.rotateY(Math.PI/2),i.add(h,n.rim,[l+e*.025,0,0]);const d=new _n(s*.76,.009,6,40);d.rotateY(Math.PI/2),i.add(d,n.rubber,[l,0,0]);const f=new Vs(s*.84,64);f.rotateY(e*Math.PI/2),i.add(f,n.label,[l+e*.008,0,0]);for(const M of[-1,1]){const _=new _n(s*.965,.012,6,48);_.rotateY(Math.PI/2),i.add(_,n.rubber,[M*(r-.07),0,0])}const u=new ye(s*.47,s*.47,.026,32);u.rotateZ(Math.PI/2),i.add(u,n.brake,[e*.02,0,0]);for(let M=0;M<10;M+=1){const _=M/10*Math.PI*2;i.add(kt(.018,.024,s*.43,.006,1),n.rim,[e*(r+.045),Math.sin(_)*s*.27,Math.cos(_)*s*.27],[-_,0,0])}for(let M=0;M<12;M+=1){const _=M/12*Math.PI*2,x=new ye(.011,.011,.008,8);x.rotateZ(Math.PI/2),i.add(x,n.rubber,[e*.036,Math.sin(_)*s*.34,Math.cos(_)*s*.34])}i.add(kt(.045,.1,.075,.018,2),n.caliper,[e*.075,s*.28,s*.15],[.25,0,0]);const p=new ye(s*.16,s*.16,t+.035,20);p.rotateZ(Math.PI/2),i.add(p,n.darkMetal);const v=new ye(s*.2,s*.2,.025,24);v.rotateZ(Math.PI/2),i.add(v,n.rim,[e*(r+.058),0,0]);const g=new ye(s*.075,s*.075,.03,6);g.rotateZ(Math.PI/2),i.add(g,n.darkMetal,[e*(r+.075),0,0]);const m=i.finalize();return m.rotation.order="YXZ",m}function Vx(s,t){const e=new He,n=new He;e.add(n);const i=new du,r=eo(t,s),o=Ox(),a=Ix(),c=Ux(),l=Nx(),h=new Yn({color:16777215,map:Px(s,t),bumpMap:a,bumpScale:.006,metalness:.32,roughness:.23,clearcoat:1,clearcoatRoughness:.065,envMapIntensity:1.35}),d=new Yn({color:r.secondary,metalness:.2,roughness:.25,clearcoat:.85,clearcoatRoughness:.1}),f=new Yn({color:r.accent,metalness:.24,roughness:.24,clearcoat:.8,clearcoatRoughness:.1}),u=new Et({color:16777215,map:o,metalness:.35,roughness:.48}),p=new Et({color:10133670,map:o,metalness:.1,roughness:.78}),v=new Et({color:197894,roughness:.96,metalness:0}),g=new Et({color:1120028,roughness:.86,side:Gt}),m=new Et({color:5858158,metalness:.82,roughness:.24}),M=new Et({color:10134701,metalness:.45,roughness:.26}),_=new Et({color:7041664,metalness:.65,roughness:.38}),x=new Et({color:16777215,map:c,roughness:.86,metalness:.02}),E=new Yn({color:1586244,metalness:.48,roughness:.1,clearcoat:1,clearcoatRoughness:.045,transparent:!0,opacity:.9,side:Gt,envMapIntensity:1.6}),b=new Et({color:2701127,roughness:.72,bumpMap:l,bumpScale:.008}),T=new Et({color:1120543,roughness:.82}),C=new Et({color:1383460,roughness:.62}),S=new Yn({color:16777215,map:Fx(t,s),metalness:.28,roughness:.18,clearcoat:1,clearcoatRoughness:.055,envMapIntensity:1.45}),y=new Ce({map:Dx(),transparent:!0,opacity:.38,depthWrite:!1,side:Gt}),I=new Et({color:16724016,emissive:9371648,emissiveIntensity:.75,roughness:.3}),z=new Et({color:16096779,metalness:.35,roughness:.32}),O=new Ce({map:zx(t),transparent:!0,side:Gt,depthWrite:!1}),V=new Ce({map:Bx(),transparent:!0,side:Gt,depthWrite:!1}),G=new Ce({map:Lx(t,s),transparent:!0,side:Gt,depthWrite:!1});i.add(Wo([{z:-2.05,width:.4,bottom:.25,top:.62},{z:-1.65,width:.56,bottom:.2,top:.78},{z:-.95,width:.6,bottom:.18,top:.88,exponent:4.2},{z:-.35,width:.5,bottom:.18,top:.98,exponent:4.8},{z:.25,width:.46,bottom:.18,top:.88,exponent:4.8},{z:.95,width:.3,bottom:.2,top:.62,exponent:4},{z:1.65,width:.18,bottom:.22,top:.46,exponent:3.6},{z:2.28,width:.065,bottom:.25,top:.32,exponent:3}],20,{startZ:-.58,endZ:.48,halfAngle:.74}),h),i.add(kt(1.18,.09,3.25,.035),u,[0,.17,-.1]),i.add(kt(1.32,.055,.65,.025),p,[0,.15,-1.7]);const H=new Vs(.28,32);H.rotateX(-Math.PI/2),i.add(H,g,[0,.69,-.05],[0,0,0],[1,1,1.55]);const j=new ye(.29,.25,.25,32,1,!0);i.add(j,g,[0,.8,-.05],[0,0,0],[1,1,1.55]);const Y=[];for(let D=0;D<48;D+=1){const Z=D/48*Math.PI*2;Y.push([Math.cos(Z)*.285,.955,-.05+Math.sin(Z)*.49])}i.add(Ps(Y,.022,!0,64),p),i.add(kt(.13,.025,.48,.012),f,[0,.555,1.12],[-.1,0,0]),i.add(kt(.18,.018,.64,.008),d,[0,.535,1.12],[-.1,0,0]),i.add(kt(.13,.025,.2,.012),f,[0,.5,1.98],[-.1,0,0]),i.add(kt(.24,.018,.34,.008),p,[0,.505,1.92],[-.08,0,0]);for(const D of[-1,1])i.add(kt(.014,.014,.82,.005),p,[D*.17,.43,1.35],[-.1,0,0]),i.add(kt(.018,.018,1.2,.005),u,[D*.5,.48,-.48]);i.add(Ps([[-.25,.465,1.55],[0,.505,1.55],[.25,.465,1.55]],.004,!1,16),p);for(const D of[-.09,.09])for(const Z of[1.82,2.02])i.add(new Ne(.01,8,6),m,[D,.515,Z]);for(const D of[-1,1]){i.add(Wo([{z:-1.4,width:.2,bottom:.3,top:.52,exponent:4},{z:-1,width:.29,bottom:.24,top:.66,exponent:4.6},{z:-.2,width:.32,bottom:.19,top:.72,exponent:5},{z:.48,width:.26,bottom:.23,top:.6,exponent:4.6},{z:.82,width:.16,bottom:.28,top:.48,exponent:4}],16),h,[D*.6,0,0]),Zl(i,[D*.6,.47,.84],.27,.19,u,v),Rx(i,[D*.925,.46,.2],.48,.18,D,u,v),i.add(kt(.025,.055,1.05,.008),f,[D*.935,.59,-.55]),i.add(kt(.022,.022,1.3,.006),u,[D*.94,.43,-.3]),i.add(kt(.24,.055,1.18,.018),p,[D*.6,.175,-.25]),i.add(kt(.18,.035,1.05,.01),v,[D*.6,.145,-.25]);for(let Z=0;Z<3;Z+=1)i.add(kt(.17,.022,.05,.007),u,[D*.68,.665,-.65-Z*.15]);Be(i,[D*.6,.735,.42],[D*.62,.735,-.25],.005,p,6),Be(i,[D*.62,.735,-.25],[D*.55,.68,-.9],.005,p,6);for(let Z=0;Z<4;Z+=1){const pt=.55-Z*.36;i.add(new Ne(.012,8,6),m,[D*.91,.54,pt])}i.add(kt(.025,.14,.28,.02),u,[D*.86,.43,-1.2]);for(let Z=0;Z<3;Z+=1)i.add(kt(.012,.012,.2,.004),m,[D*.875,.39+Z*.04,-1.2]);i.add(new we(.82,.24),y,[D*.946,.31,-.1],[0,D*Math.PI/2,0])}i.add(Wo([{z:-1.88,width:.16,bottom:.48,top:.66,exponent:4},{z:-1.35,width:.28,bottom:.35,top:.9,exponent:4.6},{z:-.75,width:.25,bottom:.4,top:1,exponent:4.8},{z:-.35,width:.18,bottom:.45,top:.91,exponent:4.2}],16),h),Zl(i,[0,.97,-.54],.25,.16,u,v),Be(i,[-.13,.88,-.48],[-.13,.99,-.62],.018,u,8),Be(i,[.13,.88,-.48],[.13,.99,-.62],.018,u,8),i.add(kt(.34,.1,.4,.04),p,[0,.79,-.32],[.12,0,0]),i.add(kt(.3,.24,.055,.025),p,[0,.91,-.48],[-.12,0,0]),i.add(kt(.045,.022,.36,.007),f,[-.1,.845,-.25],[.12,0,0]),i.add(kt(.045,.022,.36,.007),f,[.1,.845,-.25],[.12,0,0]),i.add(kt(.3,.3,.25,.07),b,[0,.98,-.25],[.18,0,0]);for(const D of[-1,1])i.add(kt(.14,.13,.2,.05),b,[D*.15,1.075,-.25],[.12,0,D*.12]),i.add(kt(.075,.018,.12,.008),d,[D*.15,1.145,-.25],[.12,0,0]);for(const D of[-1,1])i.add(kt(.035,.24,.018,.006),T,[D*.09,1,-.105],[.18,0,D*.15]);i.add(kt(.065,.055,.025,.008),m,[0,1,-.085],[.18,0,0]);const at=Cx(.205);i.add(at,S,[0,1.23,-.16],[0,0,0],[.82,.9,1.1]),i.add(Ps([[0,1.385,-.36],[0,1.425,-.16],[0,1.385,.04]],.012,!1,16),f),i.add(kt(.1,.02,.012,.005),p,[0,1.105,.035],[.12,0,0]);const ft=$l(.214);i.add(ft,p,[0,1.23,-.163],[0,0,0],[.82,.9,1.1]);const _t=$l(.211);i.add(_t,E,[0,1.23,-.16],[0,0,0],[.82,.9,1.1]);const Ft=Ax(.213);i.add(Ft,m,[0,1.23,-.153],[0,0,0],[.82,.9,1.1]),Be(i,[-.15,1.06,-.12],[-.11,.96,.22],.04,b,10),Be(i,[.15,1.06,-.12],[.11,.96,.22],.04,b,10);const jt=new _n(.12,.018,8,24);i.add(jt,u,[0,.96,.2],[.18,0,0]),i.add(kt(.18,.028,.034,.008),m,[0,.96,.2],[.18,0,0]),i.add(kt(.075,.042,.021,.006),E,[0,.985,.22],[.18,0,0]);for(const D of[-1,1])i.add(new Ne(.052,12,8),C,[D*.105,.96,.21],[0,0,0],[1,.78,1.2]);i.add(Ps([[-.3,.98,-.34],[-.33,1.055,-.1],[-.2,1.085,.2],[0,1.075,.32],[.2,1.085,.2],[.33,1.055,-.1],[.3,.98,-.34]],.012,!1,48),u),Be(i,[0,1.075,.32],[0,.965,.43],.012,u,8);for(const D of[-1,1])Be(i,[D*.3,.98,-.34],[D*.32,.91,-.4],.014,u,8),i.add(kt(.13,.075,.055,.02),h,[D*.49,1.05,.3]),i.add(kt(.09,.045,.01,.012),E,[D*.49,1.05,.33]);i.add(bs(2,.43,.035),u,[0,.22,2.16],[-.08,0,0]),i.add(bs(1.9,.18,.025),h,[0,.28,2.02],[-.18,0,0]),i.add(bs(1.82,.14,.022),p,[0,.33,1.91],[-.22,0,0]);for(const D of[-1,1])i.add(ql([[-.27,-.1],[.23,-.1],[.3,.02],[.18,.12],[-.2,.12],[-.29,.01]],.035),u,[D*1,.32,2.1]),i.add(kt(.042,.025,.3,.008),h,[D*1,.435,2.1]),Be(i,[D*.25,.28,1.8],[D*.25,.43,2.08],.022,u,8);for(const D of[-.68,-.38,.38,.68])i.add(kt(.018,.12,.28,.005),u,[D,.18,2.04],[-.08,0,0]);i.add(bs(1.72,.4,.04),u,[0,.96,-2.13],[.08,0,0]),i.add(bs(1.62,.16,.025),h,[0,1.02,-2],[.14,0,0]);for(const D of[-1,1]){i.add(ql([[-.23,-.16],[.2,-.16],[.26,.1],[.12,.18],[-.18,.15],[-.25,.02]],.035),u,[D*.86,.94,-2.12]),i.add(kt(.042,.025,.28,.008),h,[D*.86,1.09,-2.12]),i.add(new we(.24,.24),O,[D*.886,.96,-2.12],[0,D*Math.PI/2,0]),Be(i,[D*.3,.63,-1.73],[D*.3,.93,-2.04],.026,u,8),i.add(kt(.22,.085,.04,.014),u,[D*.5,.48,-2.075]),i.add(kt(.18,.055,.025,.012),I,[D*.5,.48,-2.1]);const Z=new ye(.065,.065,.2,16);i.add(Z,m,[D*.24,.34,-2.1],[Math.PI/2,0,0]),i.add(new Vs(.045,16),u,[D*.24,.34,-2.205],[0,Math.PI,0])}i.add(kt(.055,.035,.018,.008),I,[0,.4,-2.215]),i.add(kt(1.12,.12,.58,.025),u,[0,.18,-1.94],[-.18,0,0]);for(const D of[-.42,-.21,0,.21,.42])i.add(kt(.025,.18,.48,.006),p,[D,.2,-1.98],[-.18,0,0]);for(const D of[1.45,-1.45])for(const Z of[-1,1]){const pt=[Z*.91,D>0?.34:.38,D];Be(i,[Z*.43,.34,D-.28],pt,.023,u,8),Be(i,[Z*.43,.66,D-.28],pt,.023,u,8),Be(i,[Z*.43,.34,D+.28],pt,.023,u,8),Be(i,[Z*.43,.66,D+.28],pt,.023,u,8),Be(i,[Z*.48,.48,D+.18],[Z*.89,.42,D+.1],.016,m,8)}i.add(new we(.46,.46),O,[0,.515,1.72],[-Math.PI/2,0,0]),i.add(new we(.44,.44),O,[0,1.055,-2.13],[-Math.PI/2,0,0]),i.add(new we(.42,.105),G,[0,.555,1.25],[-Math.PI/2,0,0]);for(const D of[-1,1])i.add(new we(.42,.42),O,[D*.955,.59,-.62],[0,D*Math.PI/2,0]),i.add(new we(.4,.1),G,[D*.948,.47,-1.05],[0,D*Math.PI/2,0]);n.add(i.finalize());const $=[],it=[],ut={rubber:x,rim:M,darkMetal:m,brake:_,caliper:z,label:V};for(const D of[1.45,-1.45])for(const Z of[-1,1]){const pt=D>0?.34:.38,It=D>0?.28:.32,Vt=kx(pt,It,Z,ut);Vt.position.set(Z*.94,pt,D),Vt.userData.wheelRadius=pt,e.add(Vt),$.push(Vt),D>0&&it.push(Vt)}return e.userData.carDimensions={length:4.78,width:2.38,height:1.44},{group:e,body:n,wheels:$,frontWheels:it}}function Hx(s,t){const e=new Set;s.traverse(n=>{const i=n;if(!i.isMesh)return;const r=Array.isArray(i.material)?i.material:[i.material];for(const o of r)e.add(o)});for(const n of e)n instanceof Yn&&(n.envMap=t,n.needsUpdate=!0)}function Gx(s){return(s%1+1)%1}function Wx(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć cienia kontaktowego");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,5,64,64,62);e.addColorStop(0,"rgba(0,0,0,0.62)"),e.addColorStop(.45,"rgba(0,0,0,0.38)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,0.32)";for(const i of[31,97])for(const r of[31,97])t.beginPath(),t.ellipse(i,r,10,14,0,0,Math.PI*2),t.fill();const n=new de(s);return n.colorSpace=Jt,n}function Xx(s){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć numeru pojazdu");e.fillStyle="#f8fafc",e.fillRect(0,0,128,128),e.fillStyle="#0f172a",e.font="bold 82px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(s),64,69),e.strokeStyle="#94a3b8",e.lineWidth=6,e.strokeRect(3,3,122,122);const n=new de(t);return n.colorSpace=Jt,n}class Kl{constructor(t,e,n){B(this,"id");B(this,"name");B(this,"isPlayer");B(this,"track");B(this,"group");B(this,"shieldMesh");B(this,"contactShadow");B(this,"hitFlashMesh");B(this,"hitFlashMaterial");B(this,"startU");B(this,"maxSpeed");B(this,"acceleration",20);B(this,"launchAcceleration",36);B(this,"brake",32);B(this,"lane");B(this,"distance",0);B(this,"highestDistance",0);B(this,"speed",0);B(this,"steer",0);B(this,"heading",0);B(this,"throttle",0);B(this,"reverseLocked",!1);B(this,"slowTime",0);B(this,"shieldTime",0);B(this,"item",null);B(this,"finished",!1);B(this,"finishTime",null);B(this,"falling",!1);B(this,"fallen",!1);B(this,"verticalVelocity",0);B(this,"fallY",0);B(this,"fallPosition",new w);B(this,"fallVelocity",new w);B(this,"aiTargetLane");B(this,"aiDecisionTimer",0);B(this,"aiItemTimer",2);B(this,"laneVelocity",0);B(this,"skidTime",0);B(this,"skidDirection",0);B(this,"hitFlashTime",0);B(this,"initialLane");B(this,"frontWheels",[]);B(this,"wheels",[]);B(this,"wheelSpin",0);B(this,"bodyGroup",null);B(this,"bodyRoll",0);B(this,"bodyPitch",0);B(this,"previousGroupPosition",new w);B(this,"currentGroupPosition",new w);B(this,"previousGroupQuaternion",new Pe);B(this,"currentGroupQuaternion",new Pe);B(this,"previousBodyQuaternion",new Pe);B(this,"currentBodyQuaternion",new Pe);B(this,"previousWheelSpin",[]);B(this,"currentWheelSpin",[]);B(this,"visualSnapshotReady",!1);this.id=n.id,this.name=n.name,this.isPlayer=n.isPlayer,this.track=e,this.startU=n.startU,this.lane=n.lane,this.initialLane=n.lane,this.aiTargetLane=n.lane,this.maxSpeed=n.maxSpeed;const i=Vx(n.color,n.id);this.group=i.group,this.bodyGroup=i.body,this.wheels.push(...i.wheels),this.frontWheels.push(...i.frontWheels),this.shieldMesh=new ht(new Ne(2.25,18,12),new Ce({color:6809849,transparent:!0,opacity:.2,depthWrite:!1,side:Gt})),this.shieldMesh.position.y=1.1,this.shieldMesh.visible=!1,this.group.add(this.shieldMesh),this.contactShadow=new ht(new we(1,1),new Ce({color:0,map:Wx(),transparent:!0,opacity:.52,alphaTest:.01,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Gt})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.contactShadow.scale.set(3.2,4.5,1),this.contactShadow.renderOrder=2,this.group.add(this.contactShadow),this.hitFlashMaterial=new Ce({color:16765286,transparent:!0,opacity:0,depthWrite:!1,blending:Br}),this.hitFlashMesh=new ht(new Ne(1.65,16,10),this.hitFlashMaterial),this.hitFlashMesh.position.y=1,this.hitFlashMesh.scale.set(1,.65,1.25),this.hitFlashMesh.visible=!1,this.hitFlashMesh.renderOrder=5,this.group.add(this.hitFlashMesh),t.add(this.group),this.updateVisual(0)}get routePosition(){return this.startU+this.distance/this.track.length}getCollisionPosition(t,e){return e.copy(t?this.previousGroupPosition:this.currentGroupPosition)}getCollisionQuaternion(t,e){return e.copy(t?this.previousGroupQuaternion:this.currentGroupQuaternion)}triggerHit(t,e){t==="projectile"?(this.hitFlashTime=.32,this.laneVelocity+=e*3):(this.skidTime=.9,this.skidDirection=e,this.laneVelocity+=e*2)}get u(){return Gx(this.routePosition)}get completedLaps(){const t=Math.max(this.highestDistance,this.distance);return Math.max(0,Math.floor(this.startU+t/this.track.length))}recordProgress(){this.highestDistance=Math.max(this.highestDistance,this.distance)}reset(){this.distance=0,this.highestDistance=0,this.speed=0,this.steer=0,this.heading=0,this.throttle=0,this.reverseLocked=!1,this.lane=this.initialLane,this.aiTargetLane=this.initialLane,this.aiDecisionTimer=0,this.aiItemTimer=2,this.laneVelocity=0,this.skidTime=0,this.skidDirection=0,this.hitFlashTime=0,this.hitFlashMesh.visible=!1,this.hitFlashMaterial.opacity=0,this.slowTime=0,this.shieldTime=0,this.item=null,this.finished=!1,this.finishTime=null,this.falling=!1,this.fallen=!1,this.verticalVelocity=0,this.fallY=0,this.fallPosition.copy(this.track.positionAt(this.u,this.lane,dn)),this.fallVelocity.set(0,0,0),this.wheelSpin=0,this.bodyRoll=0,this.bodyPitch=0,this.updateVisual(0)}updateVisual(t){this.hitFlashTime=Math.max(0,this.hitFlashTime-t),this.skidTime=Math.max(0,this.skidTime-t);const e=t===0||!this.visualSnapshotReady;for(;this.currentWheelSpin.length<this.wheels.length;)this.currentWheelSpin.push(0),this.previousWheelSpin.push(0);if(!e){this.previousGroupPosition.copy(this.currentGroupPosition),this.previousGroupQuaternion.copy(this.currentGroupQuaternion),this.previousBodyQuaternion.copy(this.currentBodyQuaternion);for(let p=0;p<this.wheels.length;p+=1)this.previousWheelSpin[p]=this.currentWheelSpin[p]}const n=this.track.positionAt(this.u,this.lane,dn),i=Math.max(0,Math.abs(this.lane)-Kt/2),r=zt.clamp(i/8,0,1),o=this.track.groundHeightAt(n.x,n.z)+dn,c=this.isPlayer&&i>0&&n.y-o>2.2?0:r;this.falling||this.fallen?(n.copy(this.fallPosition),n.y=this.fallY):n.y=zt.lerp(n.y,o,c),this.group.position.copy(n);const l=this.track.tangentAt(this.u),h=-Math.asin(zt.clamp(l.y,-1,1));this.group.rotation.order="YXZ",this.group.rotation.y=Math.atan2(l.x,l.z)-this.heading,(this.falling||this.fallen)&&this.fallVelocity.lengthSq()>.001&&(this.group.rotation.y=Math.atan2(this.fallVelocity.x,this.fallVelocity.z)),this.group.rotation.x=zt.lerp(h,0,r),this.group.rotation.z=0;const d=Math.min(Math.abs(this.speed)/this.maxSpeed,1),f=1-Math.exp(-8*t),u=this.skidTime>0?this.skidDirection*.09*(this.skidTime/.9):0;this.bodyRoll=zt.lerp(this.bodyRoll,-this.steer*d*.055+u,f),this.bodyPitch=zt.lerp(this.bodyPitch,-this.throttle*d*.012,f),this.bodyGroup&&(this.bodyGroup.rotation.z=this.bodyRoll,this.bodyGroup.rotation.x=this.bodyPitch,this.bodyGroup.rotation.y=0),this.wheelSpin+=this.speed*t/.48;for(let p=0;p<this.wheels.length;p+=1){const v=this.wheels[p],g=v.userData.wheelRadius??.48,m=this.wheelSpin*(.48/g),M=this.frontWheels.includes(v)?this.steer*.35:0;v.rotation.set(m,M,0,"YXZ"),this.currentWheelSpin[p]=m}if(this.contactShadow.visible=!this.falling,this.contactShadow.material.opacity=this.fallen?.28:.52,this.shieldMesh.visible=this.shieldTime>0,this.shieldMesh.visible){const p=1+Math.sin(performance.now()*.008)*.04;this.shieldMesh.scale.setScalar(p)}if(this.hitFlashMesh.visible=this.hitFlashTime>0,this.hitFlashMesh.visible){const p=this.hitFlashTime/.32;this.hitFlashMaterial.opacity=.34*p;const v=1+(1-p)*.22;this.hitFlashMesh.scale.set(v,.65*v,1.25*v)}if(this.currentGroupPosition.copy(this.group.position),this.currentGroupQuaternion.copy(this.group.quaternion),this.bodyGroup&&this.currentBodyQuaternion.copy(this.bodyGroup.quaternion),e){this.previousGroupPosition.copy(this.currentGroupPosition),this.previousGroupQuaternion.copy(this.currentGroupQuaternion),this.previousBodyQuaternion.copy(this.currentBodyQuaternion);for(let p=0;p<this.wheels.length;p+=1)this.previousWheelSpin[p]=this.currentWheelSpin[p]}this.visualSnapshotReady=!0}interpolateVisual(t){if(!this.visualSnapshotReady)return;const e=zt.clamp(t,0,1);this.group.position.lerpVectors(this.previousGroupPosition,this.currentGroupPosition,e),this.group.quaternion.slerpQuaternions(this.previousGroupQuaternion,this.currentGroupQuaternion,e),this.bodyGroup&&this.bodyGroup.quaternion.slerpQuaternions(this.previousBodyQuaternion,this.currentBodyQuaternion,e);for(let n=0;n<this.wheels.length;n+=1){const i=zt.lerp(this.previousWheelSpin[n],this.currentWheelSpin[n],e),r=this.wheels[n],o=this.frontWheels.includes(r)?this.steer*.35:0;this.wheels[n].rotation.set(i,o,0,"YXZ")}}beginFall(){if(!this.isPlayer||this.falling||this.fallen)return;const t=this.track.tangentAt(this.u),e=Math.sign(this.lane)||Math.sign(this.heading)||1,n=new w(-t.z,0,t.x).normalize().multiplyScalar(e),i=Math.atan2(t.x,t.z)-this.heading,r=new w(Math.sin(i),0,Math.cos(i));this.fallPosition.copy(this.track.positionAt(this.u,this.lane,dn)),this.fallY=this.fallPosition.y,this.fallVelocity.copy(r).multiplyScalar(this.speed);const o=Math.max(4,Math.abs(this.speed)*.3),a=this.fallVelocity.dot(n);a<o&&this.fallVelocity.addScaledVector(n,o-a),this.verticalVelocity=t.y*this.speed*Math.cos(this.heading),this.falling=!0,this.speed=0,this.throttle=0,this.steer=0}recoverToTrack(){this.falling=!1,this.fallen=!1,this.verticalVelocity=0,this.lane=0,this.heading=0,this.speed=0,this.throttle=0,this.reverseLocked=!1,this.steer=0,this.laneVelocity=0,this.skidTime=0,this.skidDirection=0,this.hitFlashTime=0,this.hitFlashMesh.visible=!1,this.hitFlashMaterial.opacity=0,this.fallVelocity.set(0,0,0),this.fallPosition.copy(this.track.positionAt(this.u,0,dn)),this.fallY=this.fallPosition.y,this.bodyRoll=0,this.bodyPitch=0,this.updateVisual(0)}createModel(t,e){this.frontWheels.length=0,this.wheels.length=0;const n=new He,i=new Yn({color:t,roughness:.28,metalness:.35,clearcoat:.65,clearcoatRoughness:.18}),r=new vt(t).multiplyScalar(.45),o=new Et({color:r,roughness:.32,metalness:.35}),a=new Et({color:1976635,roughness:.7}),c=new Et({color:16317180,roughness:.3,metalness:.25}),l=new Et({color:9741240,roughness:.24,metalness:.8}),h=new Et({color:1120295,roughness:.88}),d=new Et({color:16708551,emissive:16498468,emissiveIntensity:1.1}),f=new Et({color:15680580,emissive:10033947,emissiveIntensity:.8}),u=new Et({color:988970,roughness:.16,metalness:.65}),p=new Et({color:14870768,roughness:.6}),v=new Et({color:e%2===0?16317180:16639626,roughness:.5}),g=Xx(e),m=(D,Z,pt,It)=>{const Vt=Z.clone().sub(D),Q=new ht(new ye(pt,pt,Vt.length(),8),It);Q.position.copy(D).add(Z).multiplyScalar(.5),Q.quaternion.setFromUnitVectors(new w(0,1,0),Vt.normalize()),n.add(Q)},M=new ht(new te(1.65,.22,3),a);M.position.y=.43,n.add(M);const _=new ht(new te(1.25,.12,2.5),l);_.position.y=.29,n.add(_);const x=new jr;x.moveTo(-.72,-1.5),x.lineTo(.72,-1.5),x.lineTo(.96,-.45),x.lineTo(.68,1.25),x.quadraticCurveTo(0,1.75,-.68,1.25),x.lineTo(-.96,-.45),x.closePath();const E=new Xs(x,{depth:.38,steps:1,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:3});E.rotateX(Math.PI/2),E.translate(0,1,0);const b=new ht(E,i);n.add(b);const T=new ht(new Ne(.58,16,10),i);T.scale.set(1,.45,1.35),T.position.set(0,.78,1.05),n.add(T);const C=new ht(new te(.22,.04,1.25),c);C.position.set(0,1.04,.65),C.rotation.x=-.08,n.add(C);const S=new ht(new Ne(.58,20,12),i);S.scale.set(.72,.28,1.35),S.position.set(0,.98,.35),n.add(S);for(const D of[-1,1]){const Z=new ht(new nc(.28,.95,5,10),i);Z.rotation.x=Math.PI/2,Z.position.set(D*.9,.68,-.1),n.add(Z);const pt=new ht(new te(.05,.1,1.1),c);pt.position.set(D*1,.87,.05),n.add(pt);const It=new ht(new te(.08,.24,.42),a);It.position.set(D*.91,.76,.62),It.rotation.y=D*.18,n.add(It)}const y=new ht(new Ne(.65,18,12),a);y.scale.set(1,.45,1.15),y.position.set(0,1.08,-.35),n.add(y);const I=new ht(new _n(.58,.055,6,20),l);I.rotation.x=Math.PI/2,I.scale.z=1.15,I.position.set(0,1.18,-.35),n.add(I);const z=new ht(new ye(.24,.31,.48,10),p);z.position.set(0,1.34,-.35),n.add(z),m(new w(-.23,1.48,-.25),new w(-.27,1.18,.25),.07,p),m(new w(.23,1.48,-.25),new w(.27,1.18,.25),.07,p);const O=new ht(new _n(.25,.045,6,16),a);O.position.set(0,1.2,.28),n.add(O);const V=new ht(new Ne(.38,18,14),i);V.position.set(0,1.76,-.28),V.scale.set(1,1.05,1),n.add(V);const G=new ht(new Ne(.39,20,12),u);G.scale.set(.9,.38,.32),G.position.set(0,1.79,.25),G.rotation.x=-.12,n.add(G);const H=new ht(new Ne(.395,16,8),new Et({color:3718648,roughness:.12,metalness:.5,transparent:!0,opacity:.32}));H.scale.set(.72,.12,.2),H.position.set(0,1.86,.35),n.add(H);const j=new ht(new te(.08,.05,.52),c);j.position.set(0,2.14,-.28),n.add(j);for(const D of[-1,1]){m(new w(D*.48,1.12,.35),new w(D*.65,1.28,.42),.025,l);const Z=new ht(new te(.25,.12,.18),c);Z.position.set(D*.65,1.28,.42),n.add(Z)}const Y=new ht(new te(2.15,.1,.45),o);Y.position.set(0,.52,1.62),n.add(Y);const at=new ht(new te(1.8,.04,.12),c);at.position.set(0,.59,1.65),n.add(at);const ft=new ht(new te(2,.055,.28),i);ft.position.set(0,.61,1.43),ft.rotation.x=-.18,n.add(ft);for(const D of[-1.08,1.08]){const Z=new ht(new te(.08,.42,.55),c);Z.position.set(D,.62,1.62),n.add(Z)}for(const D of[-.62,.62]){const Z=new ht(new te(.1,.65,.12),a);Z.position.set(D,1.18,-1.35),n.add(Z)}const _t=new ht(new te(1.95,.08,.48),i);_t.position.set(0,1.42,-1.42),_t.rotation.x=-.12,n.add(_t);const Ft=new ht(new te(1.45,.035,.14),c);Ft.position.set(0,1.49,-1.42),n.add(Ft);const jt=new ht(new te(2.05,.055,.3),o);jt.position.set(0,1.51,-1.58),jt.rotation.x=-.2,n.add(jt);for(const D of[-.98,.98]){const Z=new ht(new te(.07,.32,.5),a);Z.position.set(D,1.38,-1.42),n.add(Z)}const $=new ht(new te(1.3,.16,.45),a);$.position.set(0,.42,-1.55),n.add($);for(const D of[-.45,0,.45]){const Z=new ht(new te(.06,.28,.5),l);Z.position.set(D,.42,-1.58),n.add(Z)}for(const D of[-1,1])for(const Z of[-1,1])m(new w(D*.55,.48,Z*.75),new w(D*.98,.48,Z),.045,l),m(new w(D*.55,.32,Z*.75),new w(D*.98,.38,Z),.035,a);for(const D of[-1.15,1.15])for(const Z of[-1.05,1.05]){const pt=new He;pt.position.set(D,.48,Z),pt.rotation.order="YXZ";const It=new ht(new ye(.48,.48,.38,20),h);It.rotation.z=Math.PI/2,pt.add(It);const Vt=new ht(new _n(.39,.075,6,20),h);Vt.rotation.y=Math.PI/2,pt.add(Vt);const Q=new ht(new ye(.27,.27,.4,16),l);Q.rotation.z=Math.PI/2,pt.add(Q);const rt=new ht(new ye(.22,.22,.41,16),a);rt.rotation.z=Math.PI/2,pt.add(rt);const L=new ht(new ye(.1,.1,.44,8),c);L.rotation.z=Math.PI/2,pt.add(L);for(let Rt=0;Rt<5;Rt+=1){const st=new ht(new te(.06,.42,.065),l);st.rotation.x=Rt/5*Math.PI*2,pt.add(st)}n.add(pt),this.wheels.push(pt),Z>0&&this.frontWheels.push(pt)}for(const D of[-.48,.48]){const Z=new ht(new te(.28,.14,.08),d);Z.position.set(D,.76,1.78),n.add(Z);const pt=new ht(new te(.32,.12,.07),f);pt.position.set(D,.72,-1.66),n.add(pt)}const it=new ht(new te(.52,.26,.05),v);it.position.set(0,.68,1.84),n.add(it);const ut=new ht(new we(.46,.22),new Ce({map:g}));ut.position.set(0,.68,1.87),n.add(ut);for(const D of[-.35,.35]){const Z=new ht(new ye(.09,.12,.35,10),l);Z.rotation.x=Math.PI/2,Z.position.set(D,.48,-1.68),n.add(Z)}return n.traverse(D=>{D instanceof ht&&(D.castShadow=!0,D.receiveShadow=!0)}),n}}const fc=["left","right","gas","brake"],Yx=[...fc,"item","pause","restart","recovery"];function Jl(s){const t=document.querySelector(s);if(!t)throw new Error(`Brak elementu ${s}`);return t}function jl(s){return fc.includes(s)}class qx{constructor(t){B(this,"root");B(this,"rotateScreen");B(this,"capable");B(this,"buttons",new Map);B(this,"pointers",new Map);B(this,"held",new Map);B(this,"portrait",null);B(this,"releaseAll",()=>{var t;for(const e of[...this.pointers.keys()])this.releasePointer(e);for(const e of fc){const n=this.held.get(e);n&&n.size>0&&(n.clear(),this.callbacks.onHoldChange(e,!1)),(t=this.buttons.get(e))==null||t.classList.remove("active")}});B(this,"onPointerMove",t=>{const e=this.pointers.get(t.pointerId);if(!e)return;t.preventDefault();const n=e.button.getBoundingClientRect();t.clientX>=n.left&&t.clientX<=n.right&&t.clientY>=n.top&&t.clientY<=n.bottom||this.releasePointer(t.pointerId)});B(this,"onPointerEnd",t=>{this.pointers.has(t.pointerId)&&(t.preventDefault(),this.releasePointer(t.pointerId))});B(this,"onVisibilityChange",()=>{document.hidden&&this.releaseAll()});B(this,"preventDefault",t=>{t.preventDefault()});B(this,"refreshOrientation",()=>{if(!this.capable)return;const t=window.innerHeight>window.innerWidth;this.portrait!==t&&(this.portrait=t,document.documentElement.classList.toggle("touch-portrait",t),this.root.classList.toggle("hidden",t),this.rotateScreen.classList.toggle("hidden",!t),t&&this.releaseAll(),this.callbacks.onPortraitChange(t))});if(this.callbacks=t,this.root=Jl("#touch-controls"),this.rotateScreen=Jl("#rotate-screen"),this.capable=navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(any-pointer: coarse)").matches,document.documentElement.classList.toggle("touch-capable",this.capable),this.capable){for(const e of document.querySelectorAll("[data-touch-action]")){const n=e.dataset.touchAction;Yx.includes(n)&&(this.buttons.set(n,e),jl(n)&&this.held.set(n,new Set))}this.bindEvents()}this.refreshOrientation()}isHeld(t){var e;return(((e=this.held.get(t))==null?void 0:e.size)??0)>0}setRecoveryVisible(t){var e;(e=this.buttons.get("recovery"))==null||e.classList.toggle("hidden",!t)}bindEvents(){var t;for(const[e,n]of this.buttons)n.addEventListener("pointerdown",i=>{this.onPointerDown(i,e,n)}),n.addEventListener("pointerleave",i=>{const r=this.pointers.get(i.pointerId);(r==null?void 0:r.button)===n&&this.releasePointer(i.pointerId)}),n.addEventListener("lostpointercapture",i=>{const r=this.pointers.get(i.pointerId);(r==null?void 0:r.button)===n&&this.releasePointer(i.pointerId)});window.addEventListener("pointermove",this.onPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onPointerEnd),window.addEventListener("pointercancel",this.onPointerEnd),window.addEventListener("blur",this.releaseAll),window.addEventListener("pagehide",this.releaseAll),window.addEventListener("resize",this.refreshOrientation),window.addEventListener("orientationchange",this.refreshOrientation),(t=window.visualViewport)==null||t.addEventListener("resize",this.refreshOrientation),document.addEventListener("visibilitychange",this.onVisibilityChange),document.addEventListener("gesturestart",this.preventDefault),document.addEventListener("gesturechange",this.preventDefault),document.addEventListener("gestureend",this.preventDefault),document.addEventListener("dblclick",this.preventDefault),document.addEventListener("touchmove",this.preventDefault,{passive:!1}),document.addEventListener("contextmenu",this.preventDefault)}onPointerDown(t,e,n){if(t.pointerType==="mouse"&&t.button!==0)return;if(t.preventDefault(),t.stopPropagation(),!jl(e)){this.callbacks.onAction(e);return}this.releasePointer(t.pointerId),this.pointers.set(t.pointerId,{action:e,button:n});const i=this.held.get(e);if(i){i.size===0&&this.callbacks.onHoldChange(e,!0),i.add(t.pointerId),n.classList.add("active");try{n.setPointerCapture(t.pointerId)}catch{}}}releasePointer(t){const e=this.pointers.get(t);if(!e)return;this.pointers.delete(t);const n=this.held.get(e.action);n==null||n.delete(t),(n==null?void 0:n.size)===0&&this.callbacks.onHoldChange(e.action,!1),this.updateButton(e.button,e.action);try{e.button.hasPointerCapture(t)&&e.button.releasePointerCapture(t)}catch{}}updateButton(t,e){var n;t.classList.toggle("active",(((n=this.held.get(e))==null?void 0:n.size)??0)>0)}}const Ts=3,$x=Kt/2+24,Es=Kt/2-1.5,Zx=2.4,Xo=.8,Ql=2.2,Kx=18,As=new w(-90,52,38),th=11127263,Jx=3.5,jx=.45,Qx=.45,t_=.55,Gi=1/120,fu=.25,eh=Math.ceil(fu/Gi),nh={projectile:"Pocisk",hazard:"Plamę oleju",shield:"Tarcza"};function ke(s){const t=document.getElementById(s);if(!t)throw new Error(`Brak elementu #${s}`);return t}function Re(s,t,e){return Math.max(t,Math.min(e,s))}function Wn(s){return Math.atan2(Math.sin(s),Math.cos(s))}function ki(s,t,e,n){return zt.lerp(s,t,1-Math.exp(-e*n))}function e_(s,t,e,n){const i=Math.max(1,t),r=Re(s/i,-.999999999,.999999999),o=e/i*n;return i*Math.tanh(Math.atanh(r)+o)}function ih(s,t,e,n){if(s===0)return 0;const i=Math.sign(s),o=(Math.abs(s)+e/n)*Math.exp(-n*t)-e/n;return o<=0?0:i*o}function sh(s){const t=Math.floor(s/60),e=Math.floor(s%60),n=Math.floor(s%1*1e3);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}class n_{constructor(t){B(this,"renderer");B(this,"composer");B(this,"scene",new ja);B(this,"camera");B(this,"track");B(this,"karts",[]);B(this,"player");B(this,"items");B(this,"ui",{lap:ke("lap-counter"),position:ke("position-counter"),time:ke("time-counter"),speed:ke("speed-counter"),itemName:ke("item-name"),itemSlot:ke("item-slot"),countdown:ke("countdown"),countdownText:ke("countdown-text"),pause:ke("pause-screen"),results:ke("results-screen"),resultsTitle:ke("results-title"),resultsList:ke("results-list"),restartButton:ke("restart-button"),toast:ke("toast"),recovery:ke("recovery-screen")});B(this,"state","countdown");B(this,"countdown",3);B(this,"startFlash",0);B(this,"raceTime",0);B(this,"lastFrame",performance.now());B(this,"raceAccumulator",0);B(this,"toastTimer",null);B(this,"keys",new Set);B(this,"touchControls",null);B(this,"portraitPaused",!1);B(this,"cameraDesired",new w);B(this,"cameraLook",new w);B(this,"cameraForward",new w);B(this,"cameraCarForward",new w);B(this,"cameraOffset",new w);B(this,"cameraDesiredOffset",new w);B(this,"cameraPreviousOffset",new w);B(this,"cameraLookOffset",new w);B(this,"cameraDesiredLookOffset",new w);B(this,"cameraPreviousLookOffset",new w);B(this,"cameraRenderOffset",new w);B(this,"cameraRenderLookOffset",new w);B(this,"cameraTrackOutward",new w);B(this,"cameraHeading",0);B(this,"cameraDistance",11.7);B(this,"cameraSpeed",0);B(this,"cameraInitialized",!1);B(this,"cameraFallView",!1);B(this,"kartCollisionCooldowns",new Map);B(this,"sun",null);B(this,"sky",null);B(this,"carReflectionTarget",null);B(this,"sunFocus",new w);B(this,"sunLightSpace",new w);B(this,"sunSnappedFocus",new w);B(this,"onKeyDown",t=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),!t.repeat){if(t.code==="Space"&&this.usePlayerItem(),t.code==="KeyE"&&!this.portraitPaused&&this.state==="racing"&&(this.player.falling||this.player.fallen)){this.recoverPlayer();return}t.code==="KeyR"&&this.restart(),t.code==="KeyP"&&this.togglePause(),t.code==="Enter"&&this.state==="finished"&&this.restart()}});B(this,"onKeyUp",t=>{this.keys.delete(t.code),(t.code==="KeyS"||t.code==="ArrowDown")&&(this.player.reverseLocked=!1)});B(this,"animate",t=>{const e=Re((t-this.lastFrame)/1e3,0,fu);if(this.lastFrame=t,this.portraitPaused)for(const i of this.karts)i.updateVisual(0);else if(this.state==="countdown")this.countdown-=e,this.countdown>0?this.ui.countdownText.textContent=String(Math.max(1,Math.ceil(this.countdown))):(this.state="racing",this.startFlash=.8,this.ui.countdownText.textContent="START!");else if(this.state==="racing"){this.startFlash>0&&(this.startFlash-=e,this.startFlash<=0&&this.ui.countdown.classList.add("hidden")),this.raceAccumulator+=e;let i=0;for(;this.raceAccumulator+1e-9>=Gi&&this.state==="racing"&&i<eh;)this.updateRace(Gi),this.raceAccumulator-=Gi,i+=1;(this.state!=="racing"||i===eh)&&(this.raceAccumulator=0)}else for(const i of this.karts)i.updateVisual(this.state==="paused"?0:e);let n=1;if(this.state==="racing"&&!this.portraitPaused){n=Re(this.raceAccumulator/Gi,0,1);for(const i of this.karts)i.interpolateVisual(n);this.items.interpolate(n)}this.interpolateCamera(n),this.track.updateVegetation(this.camera.position,t/1e3),this.sky&&this.sky.position.copy(this.camera.position),this.renderFrame(e),requestAnimationFrame(this.animate)});this.renderer=new Ag({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oh,this.renderer.outputColorSpace=Jt,this.renderer.toneMapping=Ba,this.renderer.toneMappingExposure=1.15,this.scene.environment=au(this.renderer,As),this.scene.environmentIntensity=.65,this.scene.background=new vt(th),this.scene.fog=new Ja(th,500,2600),this.camera=new Ze(60,window.innerWidth/window.innerHeight,.1,2600),this.track=new px(this.scene,this.renderer),this.addLights(),this.captureCarReflections(),this.composer=this.createComposer();const e=new Kl(this.scene,this.track,{id:0,name:"Gracz",isPlayer:!0,color:3113197,startU:.018,lane:0,maxSpeed:31});if(this.player=e,this.karts.push(e),[{name:"Czerwony",color:15423319,startU:.002,lane:-3.5,maxSpeed:29},{name:"Zielony",color:2600544,startU:.01,lane:3.5,maxSpeed:29},{name:"Żółty",color:15911244,startU:.026,lane:0,maxSpeed:28.5}].forEach((i,r)=>{this.karts.push(new Kl(this.scene,this.track,{id:r+1,...i,isPlayer:!1}))}),this.carReflectionTarget)for(const i of this.karts)Hx(i.group,this.carReflectionTarget.texture);this.items=new bx(this.scene,this.track,this.karts,(i,r,o)=>{this.handleHit(i,r,o)}),this.touchControls=new qx({onAction:i=>this.handleTouchAction(i),onHoldChange:(i,r)=>{i==="brake"&&!r&&(this.player.reverseLocked=!1)},onPortraitChange:i=>this.setPortraitPaused(i)}),this.onResize(),this.bindEvents(),this.updateCamera(0,!0),this.updateUI()}start(){this.lastFrame=performance.now(),requestAnimationFrame(this.animate)}addLights(){const t=new Qh(11127272,4608570,.65);this.scene.add(t);const e=new eu(16765082,4);e.position.copy(As),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-55,e.shadow.camera.right=55,e.shadow.camera.top=55,e.shadow.camera.bottom=-55,e.shadow.camera.near=1,e.shadow.camera.far=300,e.shadow.bias=-12e-5,e.shadow.normalBias=.018,e.shadow.radius=1,e.target.position.set(0,0,0),this.scene.add(e.target),this.scene.add(e),this.sun=e,this.sky=ou(As),this.scene.add(this.sky),this.scene.add(new nu(9284041,.12))}captureCarReflections(){const t=new Nh(128,{type:pn}),e=new Dh(.5,2600,t);e.position.set(0,8,0),this.scene.add(e),e.update(this.renderer,this.scene),this.scene.remove(e);const n=new Hr(this.renderer);this.carReflectionTarget=n.fromCubemap(t.texture),n.dispose(),t.dispose()}createComposer(){const t=this.renderer.getSize(new tt),e=this.renderer.getPixelRatio(),n=new Qe(t.x*e,t.y*e,{type:pn,samples:4}),i=new yv(this.renderer,n);i.addPass(new Sv(this.scene,this.camera));const r=new is(new tt(t.x,t.y),.1,.2,1.1);return i.addPass(r),i.addPass(new Tv),i}updateSun(){if(!this.sun)return;const t=this.sun,e=this.sunFocus.copy(this.player.group.position);t.target.position.copy(e),t.position.copy(e).add(As),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.shadow.updateMatrices(t);const n=t.shadow.camera,i=(n.right-n.left)/t.shadow.mapSize.x,r=(n.top-n.bottom)/t.shadow.mapSize.y;this.sunLightSpace.copy(e).applyMatrix4(n.matrixWorldInverse),this.sunLightSpace.x=Math.round(this.sunLightSpace.x/i)*i,this.sunLightSpace.y=Math.round(this.sunLightSpace.y/r)*r,this.sunSnappedFocus.copy(this.sunLightSpace).applyMatrix4(n.matrixWorld),this.sunSnappedFocus.sub(e),t.target.position.copy(e).add(this.sunSnappedFocus),t.position.copy(e).add(As).add(this.sunSnappedFocus),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.shadow.updateMatrices(t),this.sky&&this.sky.position.copy(e)}renderFrame(t){this.composer.render(t)}bindEvents(){var t;window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>this.onResize()),(t=window.visualViewport)==null||t.addEventListener("resize",()=>this.onResize()),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",()=>this.keys.clear()),this.ui.restartButton.addEventListener("click",()=>this.restart())}usePlayerItem(){if(this.state!=="racing"||this.portraitPaused)return;const t=this.player.item;t&&this.items.useItem(this.player)&&this.showToast(`${nh[t]} użyty!`)}handleTouchAction(t){if(t==="restart"){this.restart();return}this.portraitPaused||(t==="item"?this.usePlayerItem():t==="pause"?this.togglePause():t==="recovery"&&this.state==="racing"&&(this.player.falling||this.player.fallen)&&this.recoverPlayer())}onResize(){const t=document.documentElement.classList.contains("touch-capable")?window.visualViewport:null,e=(t==null?void 0:t.width)??window.innerWidth,n=(t==null?void 0:t.height)??window.innerHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n),this.composer.setSize(e,n)}updateRace(t){if(!this.portraitPaused){this.raceTime+=t,this.updatePlayerControls();for(const e of this.karts)this.updateKart(e,t);for(const e of this.karts)e.updateVisual(t);this.resolveKartCollisions(),this.items.update(t,this.raceTime),this.checkFinishes(),this.updateUI(),this.updateCamera(Gi)}}updatePlayerControls(){var r,o,a,c;if(this.player.falling||this.player.fallen){this.player.steer=0,this.player.throttle=0;return}const t=this.keys.has("KeyA")||this.keys.has("ArrowLeft")||(((r=this.touchControls)==null?void 0:r.isHeld("left"))??!1),e=this.keys.has("KeyD")||this.keys.has("ArrowRight")||(((o=this.touchControls)==null?void 0:o.isHeld("right"))??!1),n=this.keys.has("KeyW")||this.keys.has("ArrowUp")||(((a=this.touchControls)==null?void 0:a.isHeld("gas"))??!1),i=this.keys.has("KeyS")||this.keys.has("ArrowDown")||(((c=this.touchControls)==null?void 0:c.isHeld("brake"))??!1);this.player.steer=(e?1:0)-(t?1:0),this.player.throttle=(n?1:0)-(i?1:0)}updateKart(t,e){if(t.slowTime=Math.max(0,t.slowTime-e),t.shieldTime=Math.max(0,t.shieldTime-e),t.finished){t.throttle=0,t.steer=0,t.speed=ki(t.speed,0,5,e);return}if(t.isPlayer&&(t.falling||t.fallen)){t.throttle=0,t.steer=0,t.speed=0,t.falling&&this.updateFallingKart(t,e);return}t.isPlayer||this.updateAI(t,e);const n=t.isPlayer?$x:Es,i=Re(Math.abs(t.speed)/8,0,1);t.isPlayer?t.heading=Wn(t.heading+t.steer*Zx*i*e):(t.heading=ki(t.heading,t.steer*.25,9,e),t.lane+=t.steer*e*5.5*i*(t.speed<0?-1:1)),t.lane+=t.laneVelocity*e,t.laneVelocity*=Math.exp(-4*e),Math.abs(t.laneVelocity)<.001&&(t.laneVelocity=0),t.lane=Re(t.lane,-n,n);let r=Math.abs(t.lane)>Kt/2+Xo;const o=t.maxSpeed*(r?.65:1)*(t.slowTime>0?.45:1);if(t.throttle>0)t.reverseLocked=!1,t.speed<o&&(t.speed=e_(t.speed,o,t.launchAcceleration,e));else if(t.throttle<0)if(t.speed>0){const c=t.brake*Qx,l=t.brake*t_/Math.max(1,o);t.speed=ih(t.speed,e,c,l),t.speed===0&&(t.reverseLocked=!0)}else t.reverseLocked&&t.speed===0?t.speed=0:(t.reverseLocked=!1,t.speed-=t.acceleration*.45*e);else t.reverseLocked=!1,t.speed=ih(t.speed,e,Jx,jx);const a=t.maxSpeed*(t.slowTime>0?.45:1);if(t.speed>a&&(t.speed=ki(t.speed,a,3,e)),t.speed=Math.max(t.speed,-5),t.isPlayer){const c=this.track.tangentAt(t.u),l=Math.atan2(c.x,c.z);t.lane+=t.speed*Math.sin(t.heading)*e,t.distance+=t.speed*Math.cos(t.heading)*e;const h=this.track.tangentAt(t.u),d=Math.atan2(h.x,h.z);t.heading=Wn(t.heading+Wn(d-l))}else t.distance+=t.speed*e;if(t.lane=Re(t.lane,-n,n),r=Math.abs(t.lane)>Kt/2+Xo,r&&t.isPlayer){const c=this.track.positionAt(t.u,t.lane,dn),l=this.track.groundHeightAt(c.x,c.z)+dn;c.y-l<=Ql&&(t.speed=ki(t.speed,0,.55,e))}t.recordProgress(),t.isPlayer&&this.updatePlayerSupport(t,e)}updatePlayerSupport(t,e){var r,o;if(Math.abs(t.lane)<=Kt/2+Xo)return;const n=this.track.positionAt(t.u,t.lane,dn),i=this.track.groundHeightAt(n.x,n.z)+dn;n.y-i<=Ql||(t.beginFall(),(r=this.touchControls)==null||r.releaseAll(),(o=this.touchControls)==null||o.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden"),this.updateFallingKart(t,e))}updateFallingKart(t,e){var l;const n=t.fallPosition.y;t.fallPosition.x+=t.fallVelocity.x*e,t.fallPosition.z+=t.fallVelocity.z*e,t.verticalVelocity-=Kx*e,t.fallPosition.y+=t.verticalVelocity*e,t.fallY=t.fallPosition.y;const i=this.track.groundHeightAt(t.fallPosition.x,t.fallPosition.z)+dn,r=this.track.roadSurfaceHeightAt(t.fallPosition.x,t.fallPosition.z,n),o=r===null?Number.NEGATIVE_INFINITY:r+dn-ui,c=t.verticalVelocity<=0&&n>=o-.12&&t.fallPosition.y<=o?Math.max(i,o):i;t.fallPosition.y<=c&&(t.fallPosition.y=c,t.fallY=c,t.verticalVelocity=0,t.falling=!1,t.fallen=!0,t.speed=0,(l=this.touchControls)==null||l.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden"))}recoverPlayer(){var t,e;(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1),this.player.recoverToTrack(),this.ui.recovery.classList.add("hidden"),this.updateCamera(0,!0),this.showToast("Wróciłeś na tor!")}updateAI(t,e){t.aiDecisionTimer-=e,t.aiDecisionTimer<=0&&(t.aiTargetLane=(Math.random()-.5)*(Kt-4),t.aiDecisionTimer=2+Math.random()*3);for(const f of this.karts){if(f===t)continue;const u=(f.routePosition-t.routePosition)*this.track.length;u>0&&u<18&&Math.abs(f.lane-t.lane)<2.5&&(t.aiTargetLane=Re(f.lane+(f.lane>0?-3:3),-Es,Es))}const n=8+t.speed*.65,i=this.track.tangentAt(t.u),r=this.track.tangentAt(t.u+n/this.track.length),o=Math.atan2(i.x,i.z),a=Math.atan2(r.x,r.z),c=Math.abs(Wn(a-o));t.steer=Re((t.aiTargetLane-t.lane)*.8,-1,1);const l=this.player.routePosition-t.routePosition,h=this.player.finished||this.player.falling||this.player.fallen?1:Re(1+l*1.2,.97,1.03),d=t.maxSpeed*h*(1-.04*Re(c/.8,0,1));t.speed<d?t.throttle=1:t.speed>d+2?t.throttle=-1:t.throttle=0,t.aiItemTimer-=e,t.item&&t.aiItemTimer<=0&&(this.items.useItem(t),t.aiItemTimer=2+Math.random()*4)}resolveKartCollisions(){for(let t=0;t<this.karts.length;t+=1)for(let e=t+1;e<this.karts.length;e+=1){const n=this.karts[t],i=this.karts[e];if(n.finished||i.finished||n.falling||n.fallen||i.falling||i.fallen||!Cv(n,i))continue;const r=`${n.id}:${i.id}`,o=this.kartCollisionCooldowns.get(r)??Number.NEGATIVE_INFINITY;if(this.raceTime-o<.35)continue;this.kartCollisionCooldowns.set(r,this.raceTime);const a=n.lane===i.lane?n.id%2===0?1:-1:Math.sign(n.lane-i.lane);n.laneVelocity+=a*2.2,i.laneVelocity-=a*2.2,n.speed*=.985,i.speed*=.985}for(const t of this.karts)t.isPlayer||(t.lane=Re(t.lane,-Es,Es))}checkFinishes(){for(const t of this.karts)!t.finished&&t.completedLaps>=Ts&&(t.finished=!0,t.finishTime=this.raceTime,t.speed=0,t.isPlayer&&this.finishRace())}getSortedKarts(){return[...this.karts].sort((t,e)=>t.finished&&e.finished?(t.finishTime??1/0)-(e.finishTime??1/0):t.finished?-1:e.finished?1:e.routePosition-t.routePosition)}finishRace(){var n,i;this.state="finished",this.keys.clear(),(n=this.touchControls)==null||n.releaseAll(),(i=this.touchControls)==null||i.setRecoveryVisible(!1),this.ui.countdown.classList.add("hidden"),this.ui.pause.classList.add("hidden"),this.ui.results.classList.remove("hidden"),this.ui.recovery.classList.add("hidden");const t=this.getSortedKarts(),e=t.indexOf(this.player)+1;this.ui.resultsTitle.textContent=e===1?"Zwycięstwo!":`Meta — ${e}. miejsce`,this.ui.resultsList.innerHTML=t.map((r,o)=>{const a=r.finished&&r.finishTime!==null?sh(r.finishTime):`${Math.min(Ts,r.completedLaps+1)} / ${Ts} okr.`;return`<div class="result-row${r.isPlayer?" player":""}"><span class="result-position">${o+1}</span><span>${r.name}</span><span class="result-time">${a}</span></div>`}).join("")}restart(){var t,e;for(const n of this.karts)n.reset();this.items.reset(),this.state="countdown",this.countdown=3,this.startFlash=0,this.raceTime=0,this.raceAccumulator=0,this.kartCollisionCooldowns.clear(),this.keys.clear(),(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1),this.ui.countdown.classList.remove("hidden"),this.ui.countdownText.textContent="3",this.ui.pause.classList.add("hidden"),this.ui.results.classList.add("hidden"),this.ui.toast.classList.add("hidden"),this.ui.recovery.classList.add("hidden"),this.updateCamera(0,!0),this.updateUI()}togglePause(){var t,e,n;if(this.state==="racing"){this.state="paused",this.raceAccumulator=0,(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1);for(const i of this.karts)i.interpolateVisual(1);this.items.interpolate(1),this.updateCamera(0),this.ui.pause.classList.remove("hidden")}else this.state==="paused"&&(this.state="racing",this.raceAccumulator=0,this.ui.pause.classList.add("hidden"),(n=this.touchControls)==null||n.setRecoveryVisible(this.player.falling||this.player.fallen),this.lastFrame=performance.now())}setPortraitPaused(t){var e;this.portraitPaused!==t&&(this.portraitPaused=t,this.raceAccumulator=0,t?(e=this.touchControls)==null||e.releaseAll():this.lastFrame=performance.now())}handleHit(t,e,n){const i=e.isPlayer?"Ty":e.name;if(t.shieldTime>0){t.shieldTime=0,t.isPlayer&&this.showToast(`Tarcza obroniła przed ${i}!`);return}const r=t.lane>=e.lane?1:-1;t.slowTime=n==="projectile"?2.2:1.5,t.speed*=n==="projectile"?.42:.62,t.triggerHit(n,r),t.isPlayer?this.showToast(n==="projectile"?`Trafiony pociskiem od ${i}!`:`Plamą oleju od ${i} — krótki poślizg!`):e.isPlayer&&this.showToast(n==="projectile"?`Trafiłeś ${t.name} pociskiem!`:`Trafiłeś ${t.name} plamą oleju!`)}updateCamera(t,e=!1){const n=this.track.tangentAt(this.player.u);if(this.player.falling||this.player.fallen){const _=this.track.tangentAt(this.player.u),x=Math.sign(this.player.lane)||1;this.cameraTrackOutward.set(-_.z,0,_.x).normalize().multiplyScalar(x),this.cameraDesiredOffset.copy(this.cameraTrackOutward).multiplyScalar(8),this.cameraDesiredOffset.y=10,this.cameraDesiredLookOffset.copy(this.cameraTrackOutward).multiplyScalar(-4),this.cameraDesiredLookOffset.y=.8,e||!this.cameraInitialized||!this.cameraFallView?(this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset),this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset)):t>0&&(this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset),this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset)),this.cameraFallView=!0,this.cameraInitialized=!0,(t===0||e)&&this.interpolateCamera(1);return}this.cameraForward.copy(n),this.cameraForward.y=0,this.cameraForward.lengthSq()<.001?this.cameraForward.set(Math.sin(this.cameraHeading),0,Math.cos(this.cameraHeading)):this.cameraForward.normalize(),this.cameraCarForward.set(0,0,1).applyQuaternion(this.player.group.quaternion),this.cameraCarForward.y=0,this.cameraCarForward.lengthSq()<.001?this.cameraCarForward.copy(this.cameraForward):this.cameraCarForward.normalize();const i=Math.atan2(this.cameraForward.x,this.cameraForward.z),r=Math.atan2(this.cameraCarForward.x,this.cameraCarForward.z),o=Wn(r-i),a=zt.smoothstep(Math.abs(this.player.lane),5,9),c=zt.smoothstep(Math.abs(o),45*Math.PI/180,70*Math.PI/180),l=Math.max(a,c),h=zt.lerp(25*Math.PI/180,Math.PI,l),d=Wn(i+Re(o,-h,h)),f=e||!this.cameraInitialized||this.cameraFallView;this.cameraFallView=!1;const u=Math.abs(this.player.speed),p=11.7+5.3*Re(u/this.player.maxSpeed,0,1);if(f)this.cameraHeading=d,this.cameraSpeed=u,this.cameraDistance=p;else if(t>0){this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset),this.cameraSpeed=ki(this.cameraSpeed,u,4,t);const _=Re(this.cameraSpeed/this.player.maxSpeed,0,1);this.cameraDistance=ki(this.cameraDistance,11.7+5.3*_,2.8,t);const E=Wn(d-this.cameraHeading)*(1-Math.exp(-12*t)),b=4*t;this.cameraHeading=Wn(this.cameraHeading+Re(E,-b,b))}const v=Re(this.cameraSpeed/this.player.maxSpeed,0,1),g=this.cameraForward.set(Math.sin(this.cameraHeading),0,Math.cos(this.cameraHeading)),m=6+.8*v,M=Math.sqrt(Math.max(.01,this.cameraDistance*this.cameraDistance-m*m));this.cameraDesiredOffset.copy(g).multiplyScalar(-M),this.cameraDesiredOffset.y=m,this.cameraDesiredLookOffset.copy(g).multiplyScalar(5),this.cameraDesiredLookOffset.y=1,f?(this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset),this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset)):t>0&&(this.cameraOffset.lerp(this.cameraDesiredOffset,1-Math.exp(-5.5*t)),this.cameraLookOffset.copy(this.cameraDesiredLookOffset)),this.cameraInitialized=!0,(t===0||e)&&this.interpolateCamera(1)}interpolateCamera(t){this.updateSun();const e=Re(t,0,1);this.cameraRenderOffset.lerpVectors(this.cameraPreviousOffset,this.cameraOffset,e),this.cameraRenderLookOffset.lerpVectors(this.cameraPreviousLookOffset,this.cameraLookOffset,e);const n=this.player.group.position;this.cameraDesired.copy(n).add(this.cameraRenderOffset),this.camera.position.copy(this.cameraDesired),this.cameraLook.copy(n).add(this.cameraRenderLookOffset),this.camera.lookAt(this.cameraLook),this.track.updateSignOcclusion(this.camera.position,this.player.group.position)}updateUI(){var n;const t=Math.min(Ts,this.player.completedLaps+1),e=this.getSortedKarts().indexOf(this.player)+1;this.ui.lap.textContent=`${t} / ${Ts}`,this.ui.position.textContent=`${e} / ${this.karts.length}`,this.ui.time.textContent=sh(this.raceTime),this.ui.speed.textContent=String(Math.round(Math.abs(this.player.speed)*3.6)),this.ui.itemName.textContent=this.player.item?nh[this.player.item]:"PUSTY",this.ui.itemSlot.classList.toggle("has-item",!!this.player.item),(n=this.touchControls)==null||n.setRecoveryVisible(this.state==="racing"&&(this.player.falling||this.player.fallen))}showToast(t){this.ui.toast.textContent=t,this.ui.toast.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.ui.toast.classList.add("hidden"),this.toastTimer=null},1800)}}const pu=document.querySelector("#game-canvas");if(!pu)throw new Error("Nie znaleziono canvasa gry.");const i_=new n_(pu);i_.start();
